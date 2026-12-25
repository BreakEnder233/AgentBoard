(()=>{var Oi={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ye(e,t=14,n=""){let a=Oi[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var qi=1e3,Ui=10,Cs=new Map,At=[],is=new Map,_a=!1;function pa(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Va(){At.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(qi+t*Ui))})}function ji(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function za(){_a||(_a=!0,window.addEventListener("keydown",e=>{if(At.length===0)return;let t=At[At.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){At.pop();return}if(e.key==="Escape"){if(Cs.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Ls(t.id,"escape");return}if(e.key==="Tab"){let a=pa(n);if(a.length===0)return;let l=a[0],i=a[a.length-1],o=document.activeElement;!o||!n.contains(o)?(e.preventDefault(),(e.shiftKey?i:l).focus()):e.shiftKey&&o===l?(e.preventDefault(),i.focus()):!e.shiftKey&&o===i&&(e.preventDefault(),l.focus())}},!0))}function Ye(e){za(),Cs.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;is.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{is.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=is.get(e.id)===!0;is.set(e.id,!1),a&&n.target===t&&Ls(e.id,"backdrop")}))}function Ke(e,t){za(),Cs.has(e)||Ye({id:e});let n=document.getElementById(e);if(!n)return;let a=At.findIndex(o=>o.id===e),l=null;if(a>=0)l=At[a].openerEl,At.splice(a,1);else{let o=document.activeElement;o&&!n.contains(o)&&(l=o)}if(At.push({id:e,openerEl:l}),Va(),n.classList.remove("hidden"),t?.focusSelector){let o=n.querySelector(t.focusSelector);if(o){o.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let o=n.querySelector("[autofocus]")||pa(n)[0];o?o.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Fe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),is.delete(e);let n=At.findIndex(l=>l.id===e),a=null;if(n>=0&&(a=At[n].openerEl,At.splice(n,1)),Va(),a&&a.isConnected&&At.length===0)a.focus();else if(At.length>0){let l=document.getElementById(At[At.length-1].id);l&&!l.contains(document.activeElement)&&pa(l)[0]?.focus()}}function Ls(e,t="button"){let n=Cs.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(ji(a),x(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Fe(e)):Fe(e),!0)}function nn(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function rs(){for(let e=At.length-1;e>=0;e--){let t=At[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function wt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(a)return a;let l=e?.adapters?.[0]?.name?.trim();return l||"paseo"}var Mt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},Un={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Qa={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function As(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":Mt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function rn(e){return e?e.slice(0,10):""}function et(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Rs(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),l=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${l}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${l}`}function ma(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),l=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${l}:${i}:${o}`}function pt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let l=Math.floor(n/60),i=n%60;return i>0?`${l}h ${i}m`:`${l}h`}function ct(e){return e==null||!Number.isFinite(e)?"":pt(Math.max(0,e)/1e3)}function Hs(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${pt(t)}`}var Ka=4500,_i=1e4;function Vi(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function x(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Vi(e),l=t?.durationMs??(a?_i:Ka);n._duration=l;let i=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ka)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",a);let p=a?`<span class="toast-icon toast-icon-err">${ye("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ye("check",15)}</span>`;n.innerHTML=`${p}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ye("x",13)}</button>`;let f=n.querySelector(".toast-close-btn");f&&(f.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function vt(e,t="已复制"){if(!navigator.clipboard){x(e);return}navigator.clipboard.writeText(e).then(()=>x(`${t}：${e}`)).catch(()=>x(e))}function sn(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let p=o.parentId&&n.has(o.parentId)?o.parentId:null,f=t.get(p)||[];f.push(o),t.set(p,f)}for(let o of t.values())o.sort((p,f)=>p.sortOrder-f.sortOrder||p.id-f.id);let a=[],l=new Set,i=(o,p,f)=>{let u=t.get(o)||[];for(let d of u){if(l.has(d.id))continue;l.add(d.id);let g=f?`${f} / ${d.name}`:d.name;a.push({tag:d,depth:p,fullPath:g}),i(d.id,p+1,g)}};return i(null,0,""),a}function fa(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,l=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=i.toISOString(),n.toUtc=l}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=l;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=l;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var ls=null,Ga=!1;function tt(e,t="确认操作",n="确定",a=!1){let l=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),p=document.getElementById("confirmModalOkBtn"),f=document.getElementById("confirmModalCancelBtn"),u=document.getElementById("confirmModalCloseBtn");return!l||!i||!o||!p||!f||!u?Promise.resolve(!1):(ls&&ls(!1),Ga||(Ga=!0,Ye({id:"confirmModal",onClose:()=>{ls?.(!1)}})),i.textContent=t,o.textContent=e,p.textContent=n,p.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(d=>{let g=!1,m=h=>{g||(g=!0,ls=null,p.onclick=null,f.onclick=null,u.onclick=null,Fe("confirmModal"),d(h))};ls=m,p.onclick=()=>m(!0),f.onclick=()=>m(!1),u.onclick=()=>m(!1),Ke("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function ds(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function cs(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function zi(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let l=e[a];if(l==="'"&&!n)t=!t;else if(l==='"'&&!t)n=!n;else if(l==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function Ki(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,l=-1,i=-1,o=null;for(let p of t){let f=p.trim();if(!f||f.startsWith("#"))continue;let u=p.length-p.trimStart().length;if(!a){u===0&&/^inputs\s*:\s*(#.*)?$/.test(f)&&(a=!0,l=u);continue}if(u<=l)break;let d=zi(f),g=d.indexOf(":");if(g<=0)continue;let m=d.slice(0,g).trim(),h=d.slice(g+1).trim();o===null||u<=i?(o&&n.push(o),i=u,o={name:cs(m),type:"string",required:!1,defaultValue:h?cs(h):void 0}):o&&(m==="type"&&h?o.type=cs(h):m==="required"?o.required=h.toLowerCase()==="true":m==="default"&&h!=="null"&&h!=="~"?o.defaultValue=cs(h):m==="description"&&h&&(o.description=cs(h)))}return o&&n.push(o),n}function Gi(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function ln(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function dn(e,t,n="— 请选择工作流模板 —"){let a=e.filter(p=>!p.kind||p.kind==="Workflow"),l=a.length>0?a:e,i=[`<option value="">${s(n)}</option>`],o=!!(t&&l.some(p=>p.canonicalRef===t));t&&!o&&i.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let p of l)i.push(`<option value="${s(p.canonicalRef)}">${s(Gi(p))}</option>`);return i.join("")}function Sn(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let o=t[i.name]??i.defaultValue??"",p=i.required?' <span style="color:var(--err);">*</span>':"",f=i.description?`<span class="text-faint" style="font-size:11px;">${s(i.description)}</span>`:"",u=`${a}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(i.name)}${p} <code class="text-faint">(${s(i.type||"string")})</code></span>
        <input id="${s(u)}" type="text" data-wf-input="${s(i.name)}" value="${s(o)}" placeholder="${s(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${f}
      </label>
    `}).join("")}</div>`}function _t(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function Tn(e){let t={};for(let[n,a]of Object.entries(e)){let l=n.trim();l&&a!==""&&(t[l]=a)}return Object.keys(t).length>0?t:void 0}var ha=new Map,va=new Map;function jn(){ha.clear(),va.clear()}function ya(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function an(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function cn(e,t,n=!1){let a=t??"__global__";if(!n){let o=ha.get(a);if(o)return o}let l=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(l?.workflows)?l.workflows:[];return ha.set(a,i),i}async function un(e,t,n=!1){if(!t)return[];let a=n?void 0:va.get(t);if(a)return a;let l=await e.getWorkflow(t),i;return l.definition&&l.definition.inputs&&typeof l.definition.inputs=="object"?i=Object.entries(l.definition.inputs).map(([o,p])=>({name:o,type:p?.type||"string",required:!!p?.required,defaultValue:p?.default!=null?String(p.default):"",description:p?.description||""})):i=Ki(l.yamlContent),va.set(t,i),i}function $n(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function ga(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function Ya(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function Ja(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function Xa(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${Ja(e)}`,cls:n}}function Qi(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let a=e.metrics?.[n],l=e.metricDeltas?.[n],i=l!==void 0?Xa(l):null;return`<span class="wf-kpi-chip">${s(n)}=${s(Ja(a))}${i?` <span class="wf-kpi-delta ${i.cls}">(${s(i.text)})</span>`:""}</span>`}).join("")}function Yi(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,a])=>{if(a==null||!Number.isFinite(a))return`<span class="wf-kpi-chip">${s(n)}: —</span>`;let l=Xa(a);return`<span class="wf-kpi-chip">${s(n)}: <span class="wf-kpi-delta ${l.cls}">${s(l.text)}/1M</span></span>`}).join("")}function Ds(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${s(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
    `;let a=Array.isArray(e.rounds)?e.rounds:[],l=e.totalInputTokens>0?e.totalCachedTokens/e.totalInputTokens:null,i=(e.totalInputTokens||0)+(e.totalOutputTokens||0),o=`
    <div class="wf-analytics-summary">
      <span class="wf-analytics-stat" title="输入 ${e.totalInputTokens} / 输出 ${e.totalOutputTokens}">
        总 Token <strong>${s($n(i))}</strong>
        <span class="text-faint">(${s($n(e.totalInputTokens))} in / ${s($n(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${s(Ya(l))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${s($n(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${s(ga(e.totalEstimatedCostUsd))}</strong>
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
            ${a.map(u=>{let d=[u.startCheckpointId?`起:${u.startCheckpointId}`:"",u.endCheckpointId?`止:${u.endCheckpointId}`:""].filter(Boolean).join(" · "),g=u.durationSeconds!=null&&Number.isFinite(u.durationSeconds)?pt(u.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${s(d||`第 ${u.roundIndex} 轮`)}">
                    <strong>R${u.roundIndex}</strong>
                    ${d?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${u.stepExecutionCount}</td>
                  <td class="mono">${s(g)}</td>
                  <td class="mono" title="输入 ${u.inputTokens} / 输出 ${u.outputTokens}">${s($n(u.inputTokens))} / ${s($n(u.outputTokens))}</td>
                  <td class="mono" title="缓存 ${u.cachedTokens} / 总输入 ${u.inputTokens}">${s(Ya(u.cacheHitRate))}${u.cachedTokens>0?` <span class="text-faint">(${s($n(u.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${s(ga(u.estimatedCostUsd))}</td>
                  <td>${Qi(u)}</td>
                  <td>${Yi(u)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',f=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(u=>`<span class="tag mono" title="${s(`${u.adapterName}/${u.model} · ${u.stepExecutionCount} 步 · cache ${u.cachedTokens}`)}">${s(u.model)}: ${s($n(u.inputTokens+u.outputTokens))} · ${s(ga(u.estimatedCostUsd))}</span>`).join("")}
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
  `}var Vn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Cn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function us(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],l=wt(e),i=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:l,o=e?.adapters?.find(d=>d.name.toLowerCase()===i.toLowerCase()),p=a?.model?.trim()||t,u=(e?.modelsByAdapter?.[i]||[]).find(d=>d.modelId.toLowerCase()===p.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:i,adapterDisplayName:o?.displayName||i,model:p,modelDisplayName:u?.displayName||p}}function xn(e,t,n,a){let l=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),o=Cn(i),p=Vn.map(u=>{let d=us(t,u.key),g=d.isConfigured&&d.adapterName.toLowerCase()===l&&d.model.toLowerCase()===i,m=o===u.key&&(l==="auto"||l===""||!d.isConfigured),h=g||m,C=d.isConfigured?`${d.adapterDisplayName} · ${d.modelDisplayName}`:"未配置（点配置）",L=d.isConfigured?`${u.label} 档位 → ${d.adapterDisplayName} (${d.adapterName}) / ${d.modelDisplayName} (${d.model})`:`${u.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${u.badgeClass}${h?" is-active":""}${d.isConfigured?"":" is-unconfigured"}" data-tier-key="${u.key}" title="${s(L)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(u.label)}</span>
          ${h?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(C)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${p}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ye("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(u=>{u.onclick=()=>{let d=u.dataset.tierKey,g=us(t,d);a.onSelectTier(d,g)}});let f=e.querySelector(".tier-config-link");f&&a.onOpenTierConfig&&(f.onclick=()=>a.onOpenTierConfig?.())}var Ji={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Xi(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Zi(e){return Ji[e]||e||"模型"}var _n=null;function Ut(e,t){let n=t.boardState,a=t.adapterName||"",l=t.value??"",i=!!t.allowEmpty,o=t.emptyLabel||"（留空 / 跟随默认）",p=!!t.includeTierOptions,f=t.allowCustom!==!1,u=!!t.allowSaveCustom,d=t.placeholder||"选择模型...",g=!1,m=!1,h=!1,C=!1,L="",T=-1,P=null;e.classList.add("ms-host");let $=()=>a&&a!=="auto"&&a!=="tier"?a:wt(n),S=()=>{let r=$();return n?.adapters?.find(c=>c.name.toLowerCase()===r.toLowerCase())||null},j=()=>{let r=$();if(!n?.modelsByAdapter)return[];let c=n.modelsByAdapter[r];if(c)return c;let b=Object.keys(n.modelsByAdapter).find(E=>E.toLowerCase()===r.toLowerCase());return b?n.modelsByAdapter[b]:[]},K=()=>{let r=[],c=new Set;if(p)for(let E of Vn){let F=us(n,E.key),v=F.isConfigured?`→ ${F.adapterDisplayName} / ${F.modelDisplayName}`:`→ 跟随默认环境 (${F.adapterDisplayName})`;r.push({group:"tier",value:E.key,displayName:`${E.label} 档位`,subtitle:E.key,description:`${E.shortDesc} ${v}`,sourceLabel:"用户档位",tierKey:E.key}),c.add(E.key.toLowerCase())}let b=j();for(let E of b){let F=E.modelId.toLowerCase();p&&c.has(F)||(c.add(F),r.push({group:Xi(E),value:E.modelId,displayName:E.displayName||E.modelId,subtitle:E.displayName&&E.displayName!==E.modelId?E.modelId:"",description:E.description||"",sourceLabel:Zi(E.source)}))}return r},y=r=>{if(!r)return null;let c=K(),b=c.find(E=>E.value.toLowerCase()===r.toLowerCase());if(b)return b;if(p){let E=Cn(r);if(E)return c.find(F=>F.group==="tier"&&F.value===E)||null}return null},I=r=>r?y(r)!==null:i,B=()=>{t.onChange?.(l,{isCustom:g||!!l&&!I(l),saveCustom:m})},H=()=>{C&&(C=!1,L="",T=-1,P&&(P.remove(),P=null),document.removeEventListener("mousedown",U,!0),document.removeEventListener("keydown",X,!0),window.removeEventListener("resize",Z),_n===H&&(_n=null),q())},U=r=>{let c=r.target;c&&(e.contains(c)||P?.contains(c)||H())},X=r=>{C&&r.key==="Escape"&&(r.preventDefault(),r.stopPropagation(),H())},Z=()=>{if(!P)return;let r=e.querySelector(".ms-trigger");if(!r)return;let c=r.getBoundingClientRect(),b=Math.max(c.width,280),E=Math.min(b,window.innerWidth-20),F=Math.max(10,Math.min(c.left,window.innerWidth-E-10)),v=window.innerHeight-c.bottom-12,R=c.top-12,M=v<220&&R>v,Y=Math.max(160,Math.min(340,M?R:v));P.style.width=`${E}px`,P.style.left=`${F}px`,M?(P.style.top="auto",P.style.bottom=`${window.innerHeight-c.top+4}px`):(P.style.bottom="auto",P.style.top=`${c.bottom+4}px`);let te=P.querySelector(".ms-list");te&&(te.style.maxHeight=`${Math.max(120,Y-92)}px`)},w=(r,c=!1)=>{l=r,g=c,c||(m=!1),H(),q(),B(),c&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},D=async()=>{let r=$();if(!(!r||h)){h=!0,q(),C&&O();try{let c=await t.transport.refreshAdapterModels(r);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[c.adapterName||r]:c.models||[]}),t.onModelsRefreshed?.(c.adapterName||r,c.models||[]),x(`已刷新 ${r} 模型列表（${(c.models||[]).length} 个）`)}catch(c){x(`刷新模型失败：${c.message}`)}finally{h=!1,q(),C&&O()}}},N=()=>{let r=L.trim().toLowerCase(),c=[];i&&(!r||o.toLowerCase().includes(r)||"默认".includes(r)||"留空".includes(r))&&c.push({type:"empty"});for(let b of K())(!r||b.displayName.toLowerCase().includes(r)||b.value.toLowerCase().includes(r)||b.description.toLowerCase().includes(r)||b.sourceLabel.toLowerCase().includes(r))&&c.push({type:"entry",entry:b});return c},O=()=>{if(!P)return;let r=P.querySelector(".ms-list");if(!r)return;let c=N();if(c.length===0){r.innerHTML=`<div class="ms-empty">未找到匹配「${s(L)}」的模型${f?"，可在下方手动输入自定义 ID":""}</div>`;return}let b={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},E=[],F=0,v=null;for(let R of c){if(R.type==="empty"){let J=!g&&l==="",ae=F===T;E.push(`
          <button type="button" class="ms-option${J?" is-selected":""}${ae?" is-highlighted":""}" data-ms-idx="${F}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(o)}</span>
            </div>
            ${J?'<span class="ms-check">✓</span>':""}
          </button>
        `),F++;continue}let{entry:M}=R;M.group!==v&&(v=M.group,E.push(`<div class="ms-group-label">${s(b[M.group])}</div>`));let Y=!g&&l.toLowerCase()===M.value.toLowerCase(),te=F===T,W=M.tierKey?`<span class="ms-tier-tag tier-badge-${M.tierKey}">${s(M.tierKey.toUpperCase())}</span>`:"";E.push(`
        <button type="button" class="ms-option${Y?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${F}" data-ms-val="${s(M.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${W}
              <span class="ms-option-name">${s(M.displayName)}</span>
              ${M.subtitle?`<span class="ms-option-id mono">${s(M.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(M.sourceLabel)}</span>
            </div>
            ${M.description?`<div class="ms-option-desc">${s(M.description)}</div>`:""}
          </div>
          ${Y?'<span class="ms-check">✓</span>':""}
        </button>
      `),F++}r.innerHTML=E.join(""),r.querySelectorAll("[data-ms-val]").forEach(R=>{R.onclick=()=>{w(R.dataset.msVal??"",!1)}})},A=()=>{if(C){H();return}_n&&_n!==H&&_n(),_n=H,C=!0,L="",T=-1;let r=S(),c=!!r?.capabilities?.supportsDynamicModelSync,b=$();P=document.createElement("div"),P.className="ms-dropdown",P.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(r?.displayName||b||"")} 模型名称或 ID..." />
        ${c?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(r?.displayName||b)} 重新拉取模型列表">${ye("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${f?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(P),O(),Z(),q();let E=P.querySelector(".ms-search-input");E.oninput=()=>{L=E.value,T=0,O()},E.onkeydown=R=>{let M=N();if(R.key==="ArrowDown")R.preventDefault(),M.length>0&&(T=(T+1)%M.length,O(),P?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(R.key==="ArrowUp")R.preventDefault(),M.length>0&&(T=T<=0?M.length-1:T-1,O(),P?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(R.key==="Enter"){R.preventDefault();let Y=M[T>=0?T:0];Y?w(Y.type==="empty"?"":Y.entry.value,!1):f&&L.trim()&&w(L.trim(),!0)}};let F=P.querySelector(".ms-dropdown-refresh");F&&(F.onclick=()=>{D()});let v=P.querySelector(".ms-custom-trigger");v&&(v.onclick=()=>{let R=L.trim()||l;w(R,!0)}),window.setTimeout(()=>E.focus(),0),document.addEventListener("mousedown",U,!0),document.addEventListener("keydown",X,!0),window.addEventListener("resize",Z)},q=()=>{let c=!!S()?.capabilities?.supportsDynamicModelSync,b=y(l),E="";g?E=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(l||"手动输入中...")}</span></span>`:l?b?E=`
        <span class="ms-trigger-text">
          ${b.tierKey?`<span class="ms-tier-tag tier-badge-${b.tierKey}">${s(b.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(b.displayName)}</span>
          ${b.subtitle?`<span class="ms-trigger-id mono">${s(b.subtitle)}</span>`:""}
        </span>
      `:E=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(l)}</span><span class="ms-option-source">自定义</span></span>`:E=`<span class="ms-trigger-text ms-trigger-placeholder">${s(i?o:d)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${C?" is-open":""}" aria-expanded="${C?"true":"false"}">
          ${E}
          <span class="ms-chevron">▾</span>
        </button>
        ${c?`<button type="button" class="btn btn-sm ms-refresh-btn${h?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${h?"disabled":""}>${ye("refresh",13)}</button>`:""}
      </div>
      ${f&&g?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(l)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${u?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${m?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let F=e.querySelector(".ms-trigger");F.onclick=()=>A();let v=e.querySelector(".ms-refresh-btn");v&&(v.onclick=()=>{D()});let R=e.querySelector(".ms-custom-input");R&&(R.oninput=()=>{l=R.value.trim(),B()});let M=e.querySelector(".ms-save-custom-cb");M&&(M.onchange=()=>{m=M.checked,B()});let Y=e.querySelector(".ms-back-picker-btn");Y&&(Y.onclick=()=>{g=!1,m=!1,q(),A()})};return q(),{getValue:()=>l.trim(),isCustomValue:()=>g||!!l.trim()&&!I(l.trim()),shouldSaveCustom:()=>g&&m,setState(r){r.boardState!==void 0&&(n=r.boardState),r.adapterName!==void 0&&(a=r.adapterName),r.includeTierOptions!==void 0&&(p=r.includeTierOptions),r.allowEmpty!==void 0&&(i=r.allowEmpty),r.value!==void 0&&(l=r.value,g=!1,m=!1),q(),C&&O()},destroy(){H(),e.innerHTML=""}}}function Za(e,t,n){let a=document.getElementById("batchEditModal"),l=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),o=document.getElementById("batchEditNotice"),p=document.getElementById("batchEditForm"),f=document.getElementById("bePriority"),u=document.getElementById("bePriorityHint"),d=document.getElementById("beMode"),g=document.getElementById("beWorkflowWrap"),m=document.getElementById("beWorkflowId"),h=document.getElementById("beWorkflowMeta"),C=document.getElementById("beClearWorkflow"),L=document.getElementById("beWorkflowInputsHost"),T=document.getElementById("beAutoMerge"),P=document.getElementById("beRequireWalkthrough"),$=document.getElementById("bePreset"),S=document.getElementById("beParentTask"),j=document.getElementById("beModelMode"),K=document.getElementById("beTierShortcutHost"),y=document.getElementById("beModelCustomWrap"),I=document.getElementById("beAdapter"),B=document.getElementById("beModelSelectorHost"),H=document.getElementById("beModelHint"),U=document.getElementById("beTagMode"),X=document.getElementById("beTagPickerWrap"),Z=document.getElementById("beTagPicker"),w=document.getElementById("bePublishDraftsWrap"),D=document.getElementById("bePublishDrafts"),N=document.getElementById("bePublishDraftsLabel"),O=document.getElementById("beChangeSummary"),A=document.getElementById("submitBatchEditBtn"),q=null,r=[],c="keep",b=null,E=new Set,F=null,v=[],R=[],M=0,Y=()=>{let ie=W();return ie.length>0&&ie.every(oe=>!!oe.workflowRunId)},te=async ie=>{try{let de=W().some(Ae=>Ae.executionMode==="Workflow"||!!Ae.workflowId),pe=d.value==="Workflow"||d.value===""&&de;g.classList.toggle("hidden",!pe);let Se=Y();if(d.disabled=Se,m.disabled=Se||C.checked,C.disabled=Se||d.value==="Workflow",d.value==="Workflow"&&(C.checked=!1),!pe){h.textContent="",L.classList.add("hidden"),L.innerHTML="";return}let Te=++M,Ie=ie!==void 0?ie||"":m.value;try{v=await cn(e,q?.activeRepositoryId)}catch{v=[]}if(Te!==M)return;m.innerHTML=dn(v,Ie,"— 保持各工单原样 —"),m.value=Ie;let he=v.find(Ae=>Ae.canonicalRef===Ie);if(h.textContent=he?[he.description,he.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!Ie||C.checked){R=[],L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{R=await un(e,Ie)}catch{R=[]}if(Te!==M)return;L.innerHTML=Sn(R,{},Se,"be"),ue()}catch{}},W=()=>r.filter(ie=>ie.status!=="Done"&&ie.status!=="Cancelled"),J=(ie,oe)=>{let de=ie?.closest(".field");de&&de.classList.toggle("is-batch-modified",oe)},ae=()=>{if(j.value=c,y.classList.toggle("hidden",c!=="custom"),J(j,c!=="keep"),q){let oe=wt(q),de=q.config?.defaultModel||"pro";c==="keep"?H.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":c==="default"?H.textContent=`将重置为跟随默认配置（当前：${oe} / ${de}），后续默认模型变更时未开始工单会自动同步。`:c==="tier"&&b?H.textContent=`将绑定至用户级 ${b.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:H.textContent="将统一设为下方指定的具体运行环境与模型。"}xn(K,q,{adapterName:c==="custom"?I.value:"auto",model:c==="tier"?b||"":c==="custom"&&F?.getValue()||""},{onSelectTier:(oe,de)=>{c="tier",b=oe,de.isConfigured||x(`${oe.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),ae(),ue()},onOpenTierConfig:n?()=>n():void 0});let ie=K.querySelector(".tier-shortcut-bar");if(ie){let oe=document.createElement("button");oe.type="button",oe.className=`btn btn-xs${c==="keep"?" btn-primary":""}`,oe.textContent=c==="keep"?"✓ 保持原样":"保持原样",oe.onclick=()=>{c="keep",b=null,ae(),ue()},ie.prepend(oe);let de=document.createElement("button");de.type="button",de.className=`btn btn-xs${c==="default"?" btn-primary":""}`,de.textContent=c==="default"?"✓ 跟随默认":"跟随默认",de.onclick=()=>{c="default",b=null,ae(),ue()},ie.appendChild(de)}},z=(ie,oe)=>{if(!q)return;let de=q.modelsByAdapter?.[ie]||[],pe=oe||de[0]?.modelId||"";F?F.setState({boardState:q,adapterName:ie,value:pe}):F=Ut(B,{transport:e,boardState:q,adapterName:ie,value:pe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ue()}})},re=()=>{let ie=U.value;if(X.classList.toggle("hidden",!ie),J(U,!!ie),!ie||!q)return;let oe=sn(q.snapshot?.tags||[]);if(oe.length===0){Z.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}Z.innerHTML=oe.map(({tag:de,depth:pe})=>{let Se=E.has(de.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${pe*14+4}px;">
          <input type="checkbox" value="${de.id}" ${Se} />
          <span class="color-dot" style="background:${s(de.color)};"></span>
          <span>${s(de.name)}</span>
        </label>
      `}).join(""),Z.querySelectorAll('input[type="checkbox"]').forEach(de=>{de.onchange=()=>{let pe=Number(de.value);de.checked?E.add(pe):E.delete(pe),ue()}})},be=()=>{let oe={taskIds:W().map(Te=>Te.id)},de=[],pe=f.value.trim();if(pe!==""&&(oe.priority=Number(pe),de.push(`优先级 → P${pe}`)),J(f,pe!==""),d.value){oe.executionMode=d.value;let Te=d.value==="PlanOnly"?"仅制定方案":d.value==="Workflow"?"工作流编排":"自动开发";de.push(`执行模式 → ${Te}`)}if(J(d,!!d.value),C.checked&&!C.disabled)oe.clearWorkflowId=!0,oe.clearWorkflowInputs=!0,de.push("清空工作流绑定");else if(m.value&&!g.classList.contains("hidden")&&(oe.workflowId=m.value,de.push(`工作流 → ${m.value}`),!Y())){let Te=Tn(_t(L));Te&&(oe.workflowInputs=Te,de.push(`工作流参数 (${Object.keys(Te).length} 项)`))}if(J(m,!!(m.value||C.checked)),T.value&&(oe.autoMerge=T.value==="true",de.push(`交付方式 → ${oe.autoMerge?"验证合入主干":"仅保留分支"}`)),J(T,!!T.value),P.value&&(oe.requireWalkthrough=P.value==="true",de.push(`Walkthrough → ${oe.requireWalkthrough?"必须提交":"不强制"}`)),J(P,!!P.value),c==="default")oe.useDefaultModel=!0,de.push("模型 → 跟随默认");else if(c==="tier"&&b)oe.adapterName="auto",oe.model=b,de.push(`模型 → ${b.toUpperCase()} 档位`);else if(c==="custom"){let Te=F?.getValue()?.trim()||"";I.value&&Te&&(oe.adapterName=I.value,oe.model=Te,de.push(`模型 → ${I.value} / ${Te}`))}$.value&&(oe.verifyPreset=$.value,de.push(`验证预设 → ${$.value}`)),J($,!!$.value),S.value==="__clear__"?(oe.clearParentTaskId=!0,de.push("所属父工单 → 设为顶层")):S.value&&(oe.parentTaskId=Number(S.value),de.push(`所属父工单 → #${S.value}`)),J(S,!!S.value);let Se=U.value;return Se==="replace"?(oe.tagIds=[...E],de.push(`标签覆盖 (${E.size} 项)`)):Se==="add"&&E.size>0?(oe.addTagIds=[...E],de.push(`追加标签 (+${E.size})`)):Se==="remove"&&E.size>0&&(oe.removeTagIds=[...E],de.push(`移除标签 (-${E.size})`)),D.checked&&!w.classList.contains("hidden")&&(oe.publishDrafts=!0,de.push("同时发布草稿工单")),{payload:oe,labels:de}},ue=()=>{let ie=W(),{labels:oe}=be();if(ie.length===0){O.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",A.disabled=!0;return}if(oe.length===0){O.textContent=`尚未改动任何字段（共 ${ie.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,A.disabled=!0;return}O.textContent=`将更新 ${ie.length} 条工单的 ${oe.length} 项改动：${oe.join(" · ")}（其余字段维持各工单原样）。`,A.disabled=!1};f.oninput=ue,d.onchange=()=>{te(),ue()},m.onchange=()=>{te(m.value),ue()},C.onchange=()=>{te(),ue()},L.oninput=ue,T.onchange=ue,P.onchange=ue,$.onchange=ue,S.onchange=ue,D.onchange=ue,j.onchange=()=>{let ie=j.value;if(c=ie,ie==="tier"&&!b?b="pro":ie!=="tier"&&(b=null),ie==="custom"&&q){let oe=I.value||wt(q),de=q.modelsByAdapter?.[oe]||[];z(oe,F?.getValue()||de[0]?.modelId||q.config?.defaultModel||"pro")}ae(),ue()},I.onchange=()=>{let ie=I.value,oe=F?.getValue()||"",de=q?.modelsByAdapter?.[ie]||[],pe=de.some(Se=>Se.modelId.toLowerCase()===oe.toLowerCase());z(ie,pe?oe:de[0]?.modelId||oe),ue()},U.onchange=()=>{re(),ue()};let ne=(ie,oe)=>{q=ie,r=[...oe],c="keep",b=null,E=new Set;let de=W(),pe=r.length-de.length,Se=de.filter(We=>We.status==="Draft").length,Te=de.filter(We=>!!We.workflowRunId).length;l.textContent=`批量编辑工单（已选 ${r.length} 条）`;let Ie=r.slice(0,12).map(We=>`#${We.id}`).join("、");i.textContent=`${Ie}${r.length>12?` 等共 ${r.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let he=[];pe>0&&he.push(`包含 ${pe} 条已终结工单，提交时将自动跳过，仅更新其余 ${de.length} 条未终结工单。`),Te>0&&he.push(`其中 ${Te} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),he.length>0?(o.textContent=`提示：${he.join(" ")}`,o.classList.remove("hidden")):o.classList.add("hidden"),p.reset(),f.value="";let Ae=[...new Set(de.map(We=>We.priority))];Ae.length===1?u.textContent=`当前一致：P${Ae[0]}（留空保持原样）`:Ae.length>1?u.textContent=`当前混合：P${Math.min(...Ae)} ~ P${Math.max(...Ae)}（留空保持各自原样）`:u.textContent="留空保持各工单原样",d.value="",m.innerHTML='<option value="">— 保持各工单原样 —</option>',m.value="",C.checked=!1,R=[],T.value="",P.value="",I.innerHTML=(ie.adapters||[]).map(We=>`<option value="${s(We.name)}">${s(We.displayName||We.name)} (${We.isAvailable?"就绪":"未连"})</option>`).join(""),I.value=wt(ie);let Ce=[...new Set(["default",...ie.config?.verifyPresets||[],"skip"])];$.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Ce.map(We=>`<option value="${s(We)}">${We==="default"?"默认验证":We==="skip"?"跳过验证":s(We)}</option>`)].join(""),$.value="";let Ge=new Set(r.map(We=>We.id)),ot=(ie.snapshot?.tasks||[]).filter(We=>!We.isArchived&&!Ge.has(We.id)&&We.status!=="Cancelled");S.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...ot.map(We=>`<option value="${We.id}">#${We.id} [${s(Mt[We.status]||We.status)}] ${s(We.title)}</option>`)].join(""),S.value="",U.value="",X.classList.add("hidden"),Se>0?(w.classList.remove("hidden"),D.checked=!1,N.textContent=`同时发布其中 ${Se} 条草稿工单进入调度`):(w.classList.add("hidden"),D.checked=!1),ae(),te(""),ue(),Ke("batchEditModal")},me=()=>{F?.destroy(),F=null,r=[],Fe("batchEditModal")};return Ye({id:"batchEditModal",onClose:me}),document.getElementById("closeBatchEditModalBtn").onclick=me,document.getElementById("cancelBatchEditBtn").onclick=me,p.addEventListener("submit",ie=>{ie.preventDefault(),(async()=>{try{let{payload:oe,labels:de}=be();if(oe.taskIds.length===0){x("没有可编辑的未终结工单");return}if(de.length===0){x("请至少修改一个字段后再保存");return}if(c==="custom"){let Se=!!F?.isCustomValue(),Te=!!F?.shouldSaveCustom();Se&&Te&&oe.adapterName&&oe.model&&await e.saveModel(oe.adapterName,oe.model,oe.model,"批量编辑时保存的自定义模型")}A.disabled=!0,A.textContent="正在应用...";let pe=await e.batchUpdateTasks(oe);if(pe.failedTasks&&pe.failedTasks.length>0){let Se=pe.failedTasks[0];x(`${pe.message}（例如 #${Se.taskId}：${Se.error}）`)}else x(pe.message||`已批量更新 ${pe.updatedCount} 条工单`);me(),await t(pe.updatedCount>0)}catch(oe){x(`批量修改失败：${oe.message}`)}finally{A.disabled=!1,A.textContent="应用批量修改"}})()}),{open:ne,refresh:ie=>{q=ie,a.classList.contains("hidden")||(F?.setState({boardState:ie}),ae())},close:me}}function eo(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function to(e,t){if(e.length<=1)return{nodes:e.map(I=>({task:I,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(I.dependencyIds||[]).filter(B=>B!==I.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(I=>I.id)),a=new Map(e.map(I=>[I.id,I])),l=new Map,i=new Map,o=new Map,p=new Map,f=new Map;for(let I of e)l.set(I.id,[]),i.set(I.id,[]),o.set(I.id,[]),p.set(I.id,0),f.set(I.id,[]);let u=new Map,d=(I,B)=>{let H=u.get(I);if(H)return H;if(B.has(I))return new Set;B.add(I);let U=new Set,X=t?.get(I);if(X)for(let Z of X.dependencyIds||[])if(n.has(Z))U.add(Z);else for(let w of d(Z,B))U.add(w);return B.delete(I),u.set(I,U),U},g=!1;for(let I of e){let B=new Set,H=l.get(I.id),U=i.get(I.id),X=o.get(I.id);for(let Z of I.dependencyIds||[])if(Z!==I.id){if(n.has(Z))H.includes(Z)||H.push(Z),B.add(Z);else if(X.includes(Z)||X.push(Z),t){let w=d(Z,new Set);for(let D of w)D!==I.id&&!H.includes(D)&&!U.includes(D)&&(U.push(D),B.add(D))}}for(let Z of B)g=!0,f.get(Z).push(I.id),p.set(I.id,(p.get(I.id)||0)+1)}let m=new Map,h=[];for(let I of e)m.set(I.id,0),(p.get(I.id)||0)===0&&h.push(I);let C=()=>{h.sort((I,B)=>(m.get(I.id)||0)-(m.get(B.id)||0)||eo(I,B))};C();let L=[];for(;h.length>0;){let I=h.shift();L.push(I.id);let B=m.get(I.id)||0,H=!1;for(let U of f.get(I.id)||[]){let X=Math.max(m.get(U)||0,B+1);m.set(U,X);let Z=(p.get(U)||0)-1;p.set(U,Z),Z===0&&(h.push(a.get(U)),H=!0)}H&&C()}let T=new Set(L),P=L.reduce((I,B)=>Math.max(I,m.get(B)||0),0),$=e.filter(I=>!T.has(I.id)),S=$.length>0;S&&$.sort((I,B)=>(p.get(I.id)||0)-(p.get(B.id)||0)||eo(I,B));let j=[];for(let I of L)j.push({task:a.get(I),waveIndex:m.get(I)||0,inSiblingDeps:l.get(I)||[],indirectSiblingDeps:i.get(I)||[],externalDeps:o.get(I)||[],inCycle:!1});let K=L.length>0?P+1:0;for(let I of $)j.push({task:I,waveIndex:K,inSiblingDeps:l.get(I.id)||[],indirectSiblingDeps:i.get(I.id)||[],externalDeps:o.get(I.id)||[],inCycle:!0});let y=j.length>0?Math.max(...j.map(I=>I.waveIndex))+1:0;return{nodes:j,waveCount:y,hasInternalDeps:g,hasCycle:S}}function no(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let l=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);l.length>0&&l.pop();let i=a.startsWith("/")?a.slice(1).split("/"):[...l,...a.split("/")],o=[];for(let p of i)if(!(!p||p===".")){if(p===".."){if(o.length===0)return null;o.pop();continue}o.push(p)}return o.length>0?o.join("/"):null}function so(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Ln(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(i,o)=>{let p=n.length;return n.push(`<code>${s(o)}</code>`),`\0CODE${p}\0`}),l=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,p,f)=>{let u=l.length,d=no(t,p),g=s(o||""),m=f?` title="${s(f)}"`:"";return d?l.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(d)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):so(p)?l.push(`<span class="md-img-wrap"><img class="md-img" src="${s(p)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):l.push(`<span class="md-broken-ref">[图片: ${g||s(p)}]</span>`),`\0MEDIA${u}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,p,f)=>{let u=l.length,d=s(o),g=f?` title="${s(f)}"`:"",m=no(t,p);return m?l.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(m)}"${g}>${d}</a>`):so(p)?l.push(`<a href="${s(p)}" target="_blank" rel="noopener noreferrer"${g}>${d}</a>`):p.startsWith("#")?l.push(`<a href="${s(p)}"${g}>${d}</a>`):l.push(`<span class="md-file-ref"${g}>${d} <span class="text-faint mono">(${s(p)})</span></span>`),`\0MEDIA${u}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(i,o)=>l[Number(o)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(i,o)=>n[Number(o)]||""),a}function ba(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function ao(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=ba(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function zn(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),l=[],i=0;for(;i<a.length;){let o=a[i];if(!o.trim()){i++;continue}let p=o.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(p){let d=p[1],g=p[2]||"",m=[];for(i++;i<a.length&&!new RegExp(`^\\s*${d[0]}{${d.length},}\\s*$`).test(a[i]);)m.push(a[i]),i++;i<a.length&&i++;let h=g?`<div class="md-code-head"><span>${s(g)}</span></div>`:"";l.push(`<div class="md-code-block">${h}<pre><code>${s(m.join(`
`))}</code></pre></div>`);continue}let f=o.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(f){let d=f[1].length;l.push(`<h${d}>${Ln(f[2],n)}</h${d}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(o)){l.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(o)){let d=[];for(;i<a.length&&/^\s*>\s?/.test(a[i]);)d.push(a[i].replace(/^\s*>\s?/,"")),i++;let g=d[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(g){let m=g[1].toUpperCase(),h={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},C=[g[2],...d.slice(1)].filter(Boolean).join(`
`);l.push(`<div class="md-alert md-alert-${m.toLowerCase()}"><div class="md-alert-title">${h[m]||m}</div><div class="md-alert-body">${zn(C,t)}</div></div>`)}else l.push(`<blockquote>${zn(d.join(`
`),t)}</blockquote>`);continue}if(o.includes("|")&&i+1<a.length&&ao(a[i+1])){let d=ba(o);i+=2;let g=[];for(;i<a.length&&a[i].trim()&&a[i].includes("|");)g.push(ba(a[i])),i++;let m=d.map(C=>`<th>${Ln(C,n)}</th>`).join(""),h=g.map(C=>`<tr>${d.map((L,T)=>`<td>${Ln(C[T]??"",n)}</td>`).join("")}</tr>`).join("");l.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${m}</tr></thead><tbody>${h}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(o)){let d=[];for(;i<a.length&&/^\s*[-*+]\s+/.test(a[i]);){let g=a[i].replace(/^\s*[-*+]\s+/,""),m=g.match(/^\[( |x|X)\]\s+(.*)$/);if(m){let h=m[1].toLowerCase()==="x";d.push(`<li class="md-task-item"><input type="checkbox" disabled ${h?"checked":""} /> <span>${Ln(m[2],n)}</span></li>`)}else d.push(`<li>${Ln(g,n)}</li>`);i++}l.push(`<ul>${d.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(o)){let d=[];for(;i<a.length&&/^\s*\d+\.\s+/.test(a[i]);){let g=a[i].replace(/^\s*\d+\.\s+/,"");d.push(`<li>${Ln(g,n)}</li>`),i++}l.push(`<ol>${d.join("")}</ol>`);continue}let u=[];for(;i<a.length&&a[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[i])&&!/^#{1,6}\s+/.test(a[i])&&!/^\s*>\s?/.test(a[i])&&!/^\s*[-*+]\s+/.test(a[i])&&!/^\s*\d+\.\s+/.test(a[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[i])&&!(a[i].includes("|")&&i+1<a.length&&ao(a[i+1]));)u.push(a[i]),i++;l.push(`<p>${u.map(d=>Ln(d,n)).join("<br/>")}</p>`)}return l.join(`
`)}var er=25*1024*1024;function ps(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function ro(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function oo(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),l=tr(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${a}${l}`,{type:e.type||"application/octet-stream"})}function tr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function Kn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let l=a.getAsFile();l&&l.size>0&&t.push(oo(l))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(oo(a))}return t}function nr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function ms(e,t,n){let a=[],l=n?.maxCount??50,i=n?.currentCount??0;for(let o of e){if(i>=l){x(`最多可附带 ${l} 个附件，已忽略超出部分`,{isError:!0});break}if(o.size<=0){x(`已跳过空文件：${o.name}`,{isError:!0});continue}if(o.size>er){x(`文件 ${o.name} 超过 25 MB 上限`,{isError:!0});continue}let p=await t.uploadAttachment(o,{taskId:n?.taskId});a.push(p),i++}return a}function wa(e,t,n){if(!e||e.length===0)return"";let a=e.filter(u=>u.isImage),l=e.filter(u=>!u.isImage),i=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",p=a.length>0?`
      <div class="att-image-grid ${o}">
        ${a.map(u=>{let d=t.getCachedAttachmentPreviewUrl(u),g=d?`src="${s(d)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(u.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(u.id)}" title="点击放大预览 ${s(u.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(u.id)}" ${g} alt="${s(u.fileName)}" loading="lazy" />
                ${d?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(u.fileName)} (${ps(u.sizeBytes)})">${s(u.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(u.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(u.id)}" title="下载原图">⬇</button>
                  ${i?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(u.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",f=l.length>0?`
      <div class="att-file-list">
        ${l.map(u=>`
          <div class="att-file-row" data-att-id="${s(u.id)}">
            <span class="att-file-icon">${ro(u)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(u.fileName)}">${s(u.fileName)}</span>
              <span class="att-size">${ps(u.sizeBytes)} · ${s(u.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(u.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(u.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(u.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${p}${f}</div>`}function Ws(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,l=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${ro(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${ps(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${l}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${ps(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function sr(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(l=>[l.id,l]));e.querySelectorAll("img[data-att-img-id]").forEach(l=>{let i=l.dataset.attImgId;if(!i)return;let o=a.get(i);if(!o||!o.isImage)return;let p=n.getCachedAttachmentPreviewUrl(o);if(p){l.getAttribute("src")!==p&&(l.src=p),l.parentElement?.querySelector(".att-img-loading")?.remove();return}l.dataset.loading!=="1"&&(l.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(f=>{l.src=f,l.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let f=l.parentElement?.querySelector(".att-img-loading");f&&(f.textContent="预览失败")}))})}function Gn(e,t,n,a){let l=new Map(t.map(i=>[i.id,i]));sr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=l.get(i.dataset.attPreview||"");p&&(p.isImage?fs(p,n):n.downloadAttachment(p).catch(f=>x(`下载失败：${f.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=l.get(i.dataset.attCopyPath||"");p&&vt(p.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=l.get(i.dataset.attDownload||"");p&&n.downloadAttachment(p).catch(f=>x(`下载失败：${f.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=l.get(i.dataset.attDelete||"");p&&Promise.resolve(a.onDelete(p)).catch(f=>x(`删除失败：${f.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let p=l.get(i.dataset.attRemovePending||"");p&&Promise.resolve(a.onRemovePending(p)).catch(f=>x(`移除失败：${f.message}`))}})}var io=!1;function fs(e,t,n){let a=document.getElementById("imageLightbox"),l=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),p=document.getElementById("lightboxCopyPathBtn"),f=document.getElementById("lightboxDownloadBtn"),u=document.getElementById("closeLightboxBtn");if(!a||!l||!i||!o)return;i.textContent=`${e.fileName} (${ps(e.sizeBytes)})`,o.textContent=e.storagePath,l.alt=e.fileName;let d=n||t.getCachedAttachmentPreviewUrl(e);d?l.src=d:(l.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(m=>{l.src=m}).catch(m=>{x(`加载图片预览失败：${m.message}`)}));let g=()=>{Fe("imageLightbox")};io||(io=!0,Ye({id:"imageLightbox",onClose:g})),u&&(u.onclick=g),p&&(p.onclick=()=>vt(e.storagePath,"已复制图片本地路径")),f&&(f.onclick=()=>{t.downloadAttachment(e).catch(m=>x(`下载失败：${m.message}`))}),Ke("imageLightbox")}function Mn(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let l=nr(a.dataTransfer);l.length>0&&t(l)}}function Fs(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,l=0;for(let p of e)p.status==="Done"?t++:p.status==="Cancelled"?n++:p.status==="Failed"?a++:l++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:l,failedCount:a,completionPercent:o}}function Ns(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,l=e.failedCount>0,i=a?"subtask-progress-fill is-done":l?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&o.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&o.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&o.push(`已撤销 ${e.cancelledCount}`);let p=o.join(" · "),f=l?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",u=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(p)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(u)} (${n}%)</span>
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
        <span>子单 ${s(u)} ${f}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function lo(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function co(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function uo(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function po(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let l=a/n*100,i=1/n*100,p=t.find(u=>u.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&p>0&&e.currentStepStartedAtUtc){let u=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),d=Math.min(.95,Math.max(.08,u/p));return{pct:Math.min(97,Math.max(5,Math.round(l+i*d))),basePct:l,spanPct:i,currentStepEstMs:p}}let f=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(f/n*100))),basePct:l,spanPct:i,currentStepEstMs:p}}function gs(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return pt(Math.max(0,(a-n)/1e3))}function ar(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",l=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${ct(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ct(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(l)}${s(i)}</span>`}).join("")}
    </div>
  `}function Os(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),l=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(d,g)=>`<span class="merge-stage-seg ${g+1<l?"is-done":g+1===l?"is-active":""}"></span>`).join(""),o=gs(e.startedAtUtc),p=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ct(e.estimatedRemainingMs)}`:"",f=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",u=n&&n.status==="Running"?hs(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${l}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(p)}">${s(o)}${s(p)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${f}
      </div>
      ${u}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",l=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${ct(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${l}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function hs(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let l=uo(e);if(e.status==="Running"){let i=po(e),o=e.totalStepCount||e.plannedSteps?.length||0,p=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),f=o>0?`${p}/${o}`:"执行中",d=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,g=e.startedAtUtc||"",m=e.estimatedTotalMs||0,h=gs(g),C=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ct(e.estimatedRemainingMs)}`:"",L=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${l} ${f}
当前命令：${e.currentStepCommand||d}`)}">
        <div class="test-progress-head">
          <span>${s(l)} · <strong>${s(d)}</strong> (${s(f)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(g)}"
            data-live-est-ms="${m>0?m:""}">${s(h)}${s(C)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${L}"
            style="width:${i.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?ar(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${ct(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${l}排队 ${i}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(l)}排队 <strong>${s(i)}</strong></span>
          <span class="test-progress-meta">${s(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" · 合并可复用":"",o=gs(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"托管测试已通过")}">
        <div class="test-progress-head">
          <span>✓ ${s(l)}通过${s(i)}</span>
          <span class="test-progress-meta">${o?s(o):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${s(e.errorMessage||e.summary||"托管测试失败")}">
        <div class="test-progress-head">
          <span>✕ ${s(l)}失败</span>
          <span class="test-progress-meta">${s(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${s(e.errorMessage)}</div>`:""}
      </div>
    `:""}function mo(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),l=Array.from({length:n},(p,f)=>`<span class="merge-stage-seg ${f+1<a?"is-done":f+1===a?"is-active":""}"></span>`).join(""),i=gs(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ct(e.estimatedRemainingMs)}`:"";return`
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
          <div class="merge-stage-segs">${l}</div>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${ct(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function fo(e){if(!e)return"";let t=uo(e),n=po(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,l=e.completedStepCount||0,i=gs(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",p=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",f=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,u=f?`
      <div class="test-step-list">
        ${f.map(g=>{let m=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",h=g.status==="Succeeded"?"✓":g.status==="Running"?"⟳":g.status==="Failed"?"✕":"○",C="";if(g.actualDurationMs)C=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` · exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let L=g.estimatedDurationMs?` / 预计 ~${ct(g.estimatedDurationMs)}`:"";C=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(L)}">进行中${s(L)}</span>`}else g.estimatedDurationMs?C=`预计 ~${ct(g.estimatedDurationMs)}`:C=g.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${m}" title="${s(g.command)}">
              <span>${h} [${g.index}] <strong>${s(g.shortLabel)}</strong> <span class="text-faint mono">${s(g.command)}</span></span>
              <span class="test-progress-meta">${C}</span>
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
      `:"",d=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${ct(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${ct(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}进度（${s(o)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${i?` · ${s(i)}`:""}${s(d)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${s(e.verifyPreset)}</strong>${e.filter?` · Filter：<code>${s(e.filter)}</code>`:""}${a>0?` · 步骤 ${l}/${a}`:""}</span>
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
        ${u}
      </div>
    </div>
  `}function Jt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function Qn(e){return e==="$escalate"||e==="$fail"}function qs(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function go(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function ho(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function vo(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],l=new Set(a.map($=>$.id)),i=new Set((e.exits||[]).map($=>$.trim()).filter(Boolean)),o=new Map,p=new Map;for(let $ of t){if(!$.stepId)continue;let S=$.stepId.split("/")[0];$.isWarning?p.set(S,(p.get(S)||0)+1):o.set(S,(o.get(S)||0)+1)}let f=[],u=[],d=0,g=($,S,j,K,y,I,B,H=!1)=>{let U=(j||"").trim();if(!U)return;if(Qn(U)){$.escapeBadges.push({label:K==="onMaxIterations"?`超限→${U}`:`${qs(K,y,B)||K}→${U}`,target:U,kind:U==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(U)&&!l.has(U)){$.escapeBadges.push({label:`出口:${U}`,target:U,kind:"max_iter"});return}if(K==="onMaxIterations"){$.escapeBadges.push({label:`超限→${U}`,target:U,kind:"max_iter"});return}if(!l.has(U))return;let{isHappy:X,isFail:Z}=go(K,I);u.push({id:`e_${d++}_${S}_${U}`,from:S,to:U,kind:K,label:qs(K,y,B),branchName:y||null,exitName:B||null,isHappy:X,isFail:Z,isLoopEdge:!1,maxIterations:$.maxIterations,startsNewRound:H})};for(let $ of a){let S=Jt($.kind),j=($.mode||"").trim().toLowerCase(),K=S==="parallel"?($.parallelBranches||[]).map(I=>({id:I.id,compiledId:`${$.id}/${I.id}`,title:I.title||null,model:I.model||e.defaults?.model||null,adapter:I.adapter||e.defaults?.adapter||null,when:I.when||null})):void 0,y={id:$.id,label:$.title?.trim()||$.id,kind:S,isEntry:$.id===e.entry,isTerminal:S==="deliver",model:$.model||e.defaults?.model||null,workspace:$.workspace||e.defaults?.workspace||null,session:$.session||e.defaults?.session||null,skills:($.skills&&$.skills.length>0?$.skills:e.defaults?.skills)||[],exitCheckCount:ho($),verifyMode:S==="verify"?$.verifyMode||j||"test_queue":null,deliverMode:S==="deliver"?$.deliverMode||j||"auto":null,publishMode:S==="publish"?$.publishMode||j||"push_branch":null,targetBranch:$.targetBranch||null,when:$.when||null,uses:$.uses||null,joinMode:S==="parallel"?$.joinMode||"all":null,parallelBranches:K,parallelBranchIds:K?.map(I=>I.compiledId),checkpoint:$.checkpoint&&$.checkpoint.toLowerCase()!=="none"?$.checkpoint:null,includeDiff:$.includeDiff&&$.includeDiff.toLowerCase()!=="none"?$.includeDiff:null,resourceLock:$.resourceLock?.trim()||null,maxIterations:$.maxIterations??null,onMaxIterations:$.onMaxIterations||null,escapeBadges:[],danglingEdges:n[$.id]||[],errorCount:o.get($.id)||0,warningCount:p.get($.id)||0};if($.onMaxIterations&&g(y,$.id,$.onMaxIterations,"onMaxIterations"),S==="agent"||S==="parallel")g(y,$.id,$.next,"next");else if(S==="approval")g(y,$.id,$.onApprove,"onApprove"),g(y,$.id,$.onReject,"onReject");else if(S==="verify"||S==="publish")g(y,$.id,$.onPass,"onPass"),g(y,$.id,$.onFail,"onFail");else if(S==="decision")for(let I of $.branches||[])g(y,$.id,I.target,"decisionBranch",I.name,I.role,null,!!I.startsNewRound);else if(S==="deliver")g(y,$.id,$.onMergeFail,"onMergeFail");else if(S==="subflow"){for(let[I,B]of Object.entries($.exits||{}))g(y,$.id,B,"subflowExit",null,I==="fail"?"fail":"pass",I);$.next&&Object.keys($.exits||{}).length===0&&g(y,$.id,$.next,"next")}f.push(y)}let m=new Map;for(let $ of u){let S=m.get($.from)||[];S.push($),m.set($.from,S)}for(let $ of m.values())$.sort((S,j)=>S.isHappy===j.isHappy?0:S.isHappy?-1:1);let h=new Set,C=new Set,L=[],T=new Map,P=$=>{h.add($),C.add($),L.push($);for(let S of m.get($)||[])if(C.has(S.to)){S.isLoopEdge=!0,S.isBoundedLoopEdge=!!S.maxIterations;let j=L.indexOf(S.to);if(j>=0){let K=new Set(L.slice(j));for(let y of K){let I=T.get(y)||new Set;for(let B of K)I.add(B);T.set(y,I)}}}else h.has(S.to)||P(S.to);L.pop(),C.delete($)};e.entry&&l.has(e.entry)&&P(e.entry);for(let $ of f)h.has($.id)||P($.id);return{entryId:e.entry||f[0]?.id||"",nodes:f,edges:u,subflowDomains:[],loopCycleMap:T}}function An(e,t,n=[]){let a=new Map;for(let m of t?.steps||[])a.set(m.id,m);let l=new Map;for(let m of e.subflowDomains||[])l.set(m.domainId,m);let i=new Map,o=new Map;for(let m of n)m.stepId&&(m.isWarning?o.set(m.stepId,(o.get(m.stepId)||0)+1):i.set(m.stepId,(i.get(m.stepId)||0)+1));let p=new Map,f=[];for(let m of e.nodes||[]){let h=a.get(m.id)||(m.localStepId?a.get(m.localStepId):void 0),C=Jt(m.kind),L=m.subflowDomainId?l.get(m.subflowDomainId):void 0,T=new Map((h?.parallelBranches||[]).map(j=>[j.id,j])),P=m.parallelBranchIds&&m.parallelBranchIds.length>0?m.parallelBranchIds:(h?.parallelBranches||[]).map(j=>`${m.id}/${j.id}`),$=C==="parallel"?P.map(j=>{let K=j.includes("/")?j.slice(j.lastIndexOf("/")+1):j,y=T.get(K);return{id:K,compiledId:j,title:y?.title||null,model:y?.model||t?.defaults?.model||null,adapter:y?.adapter||t?.defaults?.adapter||null,when:y?.when||null}}):void 0,S={id:m.id,label:m.title||m.label||m.localStepId||m.id,kind:C,isEntry:m.isEntry||m.id===e.entryStepId,isTerminal:m.isTerminal||C==="deliver",model:h?.model||t?.defaults?.model||null,workspace:m.workspace||h?.workspace||null,session:m.session||h?.session||null,skills:h?.skills||[],exitCheckCount:ho(h),verifyMode:m.verifyMode||null,deliverMode:m.deliverMode||null,publishMode:m.publishMode||null,targetBranch:h?.targetBranch||null,when:m.when||h?.when||null,joinMode:C==="parallel"?m.joinMode||h?.joinMode||"all":null,parallelBranches:$,parallelBranchIds:C==="parallel"?P:void 0,checkpoint:m.checkpoint||(h?.checkpoint&&h.checkpoint.toLowerCase()!=="none"?h.checkpoint:null),includeDiff:m.includeDiff||(h?.includeDiff&&h.includeDiff.toLowerCase()!=="none"?h.includeDiff:null),resourceLock:m.resourceLock||h?.resourceLock||null,maxIterations:m.maxIterations??null,onMaxIterations:m.onMaxIterations||null,subflowDomainId:m.subflowDomainId||null,subflowRef:L?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(m.id)||0,warningCount:o.get(m.id)||0};f.push(S),p.set(S.id,S)}let u=[],d=0;for(let m of e.edges||[]){let h=p.get(m.fromStepId);if(!h)continue;let C=(m.kind||"").toLowerCase();if(C==="onmaxiterations"||C==="onbudgetexceeded"||Qn(m.toStepId)){let P=m.toStepId,$=C==="onmaxiterations"?`超限→${P}`:C==="onbudgetexceeded"?`超预算→${P}`:`${qs(m.kind,m.branchName,m.sourceSubflowExit)||m.kind}→${P}`;h.escapeBadges.some(S=>S.label===$)||h.escapeBadges.push({label:$,target:P,kind:P==="$escalate"?"escalate":P==="$fail"?"fail":"max_iter"});continue}if(!p.has(m.toStepId))continue;let{isHappy:L,isFail:T}=go(m.kind,m.decisionRole);u.push({id:`pe_${d++}_${m.fromStepId}_${m.toStepId}`,from:m.fromStepId,to:m.toStepId,kind:m.kind,label:qs(m.kind,m.branchName,m.sourceSubflowExit),branchName:m.branchName||null,exitName:m.sourceSubflowExit||null,isHappy:L,isFail:T,isLoopEdge:!!m.isLoopEdge,isBoundedLoopEdge:!!m.isBoundedLoopEdge,maxIterations:m.maxIterations??h.maxIterations,startsNewRound:!!m.startsNewRound})}let g=new Map;for(let m of e.loopBoundaries||[]){let h=new Set(m.cycleStepIds||[m.stepId]);for(let C of h){let L=g.get(C)||new Set;for(let T of h)L.add(T);g.set(C,L)}}return{entryId:e.entryStepId||f[0]?.id||"",nodes:f,edges:u,subflowDomains:e.subflowDomains||[],loopCycleMap:g}}function or(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let a=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);a>0&&(t+=a*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function yo(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,l=t==="TD"?42:34,i=36,o=36,p=e.nodes;if(p.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let f=e.edges.filter(M=>!M.isLoopEdge&&M.from!==M.to),u=e.edges.filter(M=>M.isLoopEdge||M.from===M.to),d=new Map,g=new Map;for(let M of p)d.set(M.id,[]),g.set(M.id,[]);for(let M of f)d.get(M.from)?.push(M),g.get(M.to)?.push(M);let m=new Map;for(let M of p)m.set(M.id,(g.get(M.id)||[]).length);let h=new Map,C=[];e.entryId&&m.get(e.entryId)===0&&(C.push(e.entryId),h.set(e.entryId,0));for(let M of p)M.id!==e.entryId&&(m.get(M.id)||0)===0&&(C.push(M.id),h.set(M.id,0));if(C.length===0){let M=e.entryId||p[0].id;C.push(M),h.set(M,0)}let L=new Set,T=0;for(;T<C.length;){let M=C[T++];if(L.has(M))continue;L.add(M);let Y=h.get(M)??0;for(let te of d.get(M)||[]){let W=h.get(te.to)??-1;Y+1>W&&h.set(te.to,Y+1);let J=(m.get(te.to)||1)-1;m.set(te.to,J),J<=0&&!L.has(te.to)&&C.push(te.to)}}for(let M of p)if(!h.has(M.id)){let Y=(g.get(M.id)||[]).map(te=>h.get(te.from)).filter(te=>te!==void 0);h.set(M.id,Y.length>0?Math.max(...Y)+1:0)}let P=new Set,$=e.entryId||p[0].id;for(;$&&!P.has($);){P.add($);let M=d.get($)||[];$=(M.find(te=>te.isHappy)||M[0])?.to}let S=Math.max(0,...h.values()),j=Array.from({length:S+1},()=>[]);for(let M of p)j[h.get(M.id)??0].push(M);let K=new Map;for(let M=0;M<=S;M++){let Y=j[M];Y.sort((te,W)=>{let J=P.has(te.id)?0:1,ae=P.has(W.id)?0:1;if(J!==ae)return J-ae;let z=be=>{let ue=(g.get(be)||[]).map(ne=>K.get(ne.from)).filter(ne=>ne!==void 0);return ue.length?ue.reduce((ne,me)=>ne+me,0)/ue.length:99},re=z(te.id)-z(W.id);return Math.abs(re)>.01?re:te.id.localeCompare(W.id)}),Y.forEach((te,W)=>K.set(te.id,W))}let y=new Map;for(let M of p)y.set(M.id,or(M));let I=j.map(M=>M.reduce((Y,te)=>Math.max(Y,t==="TD"?y.get(te.id)||88:n),88)),B=[],H=t==="TD"?o:i;for(let M=0;M<=S;M++)B.push(H),H+=I[M]+a;let U=Math.max(1,...j.map(M=>M.length)),X=Array.from({length:U},()=>t==="TD"?n:96);if(t==="LR")for(let M of p){let Y=K.get(M.id)||0;X[Y]=Math.max(X[Y],y.get(M.id)||92)}let Z=[],w=t==="TD"?i:o;for(let M=0;M<U;M++)Z.push(w),w+=X[M]+l;let D=[],N=new Map;for(let M of p){let Y=h.get(M.id)??0,te=K.get(M.id)??0,W=y.get(M.id)||88,J=t==="TD"?Z[te]:B[Y],ae=t==="TD"?B[Y]:Z[te],z={...M,x:J,y:ae,w:n,h:W,layer:Y,lane:te};D.push(z),N.set(z.id,z)}let O=[];for(let M of e.subflowDomains){let Y=M.stepIds.map(z=>N.get(z)).filter(z=>!!z);if(Y.length===0)continue;let te=Math.min(...Y.map(z=>z.x))-14,W=Math.min(...Y.map(z=>z.y))-26,J=Math.max(...Y.map(z=>z.x+z.w))+14,ae=Math.max(...Y.map(z=>z.y+z.h))+14;O.push({domainId:M.domainId,subflowRef:M.subflowRef,x:te,y:W,w:J-te,h:ae-W})}let A=[],q=new Map;for(let M of f){let Y=q.get(M.from)||[];Y.push(M),q.set(M.from,Y)}for(let M of f){let Y=N.get(M.from),te=N.get(M.to);if(!Y||!te)continue;let W=q.get(M.from)||[M],J=W.indexOf(M),ae=W.length>1?(J-(W.length-1)/2)*20:0;if(t==="TD"){let z=Y.x+Y.w/2+ae,re=Y.y+Y.h,be=te.x+te.w/2,ue=te.y,ne=Math.max(28,Math.abs(ue-re)*.48),me=`M ${z} ${re} C ${z} ${re+ne}, ${be} ${ue-ne}, ${be} ${ue}`;A.push({...M,path:me,labelX:(z+be)/2+(Math.abs(z-be)<12?0:be>z?8:-8),labelY:(re+ue)/2})}else{let z=Y.x+Y.w,re=Y.y+Y.h/2+ae*.7,be=te.x,ue=te.y+te.h/2,ne=Math.max(28,Math.abs(be-z)*.48),me=`M ${z} ${re} C ${z+ne} ${re}, ${be-ne} ${ue}, ${be} ${ue}`;A.push({...M,path:me,labelX:(z+be)/2,labelY:(re+ue)/2-8})}}let r=Math.max(...D.map(M=>M.x+M.w)),c=Math.max(...D.map(M=>M.y+M.h)),b=[],E=[...u].sort((M,Y)=>{let te=N.get(M.from),W=N.get(M.to),J=N.get(Y.from),ae=N.get(Y.to),z=te&&W?Math.abs(te.layer-W.layer):0,re=J&&ae?Math.abs(J.layer-ae.layer):0;return z-re}),F=t==="TD"?r:c;for(let M of E){let Y=N.get(M.from),te=N.get(M.to);if(!Y||!te)continue;let W=Math.min(Y.layer,te.layer),J=Math.max(Y.layer,te.layer),ae=0;for(;ae<b.length&&b[ae].some(([re,be])=>!(J<re||W>be));)ae++;if(b[ae]||(b[ae]=[]),b[ae].push([W,J]),t==="TD"){let z=r+36+ae*34;F=Math.max(F,z+34);let re=Y.x+Y.w,be=Y.y+Y.h*.62,ue=te.x+te.w,ne=te.y+te.h*.36,me=ne<be?-1:1,V=Math.min(12,Math.abs(ne-be)/2),ie=be===ne?`M ${re} ${be} C ${z} ${be-28}, ${z} ${ne+28}, ${ue} ${ne}`:`M ${re} ${be} L ${z-V} ${be} Q ${z} ${be} ${z} ${be+me*V} L ${z} ${ne-me*V} Q ${z} ${ne} ${z-V} ${ne} L ${ue} ${ne}`;A.push({...M,path:ie,labelX:z,labelY:(be+ne)/2,loopTrack:ae})}else{let z=c+34+ae*30;F=Math.max(F,z+26);let re=Y.x+Y.w*.62,be=Y.y+Y.h,ue=te.x+te.w*.36,ne=te.y+te.h,me=ue<re?-1:1,V=Math.min(12,Math.abs(ue-re)/2),ie=re===ue?`M ${re} ${be} C ${re-28} ${z}, ${ue+28} ${z}, ${ue} ${ne}`:`M ${re} ${be} L ${re} ${z-V} Q ${re} ${z} ${re+me*V} ${z} L ${ue-me*V} ${z} Q ${ue} ${z} ${ue} ${z-V} L ${ue} ${ne}`;A.push({...M,path:ie,labelX:(re+ue)/2,labelY:z-4,loopTrack:ae})}}let v=Math.max(360,(t==="TD"?F:r)+i+20),R=Math.max(240,(t==="TD"?c:F)+o+20);return{direction:t,width:v,height:R,nodes:D,edges:A,subflowBoxes:O,nodeMap:N,loopCycleMap:e.loopCycleMap}}var Us={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function ir(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function rr(e){if(!e)return"";let t=Cn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function bo(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function lr(e,t){let n=t.executions.filter(S=>S.stepId===e.id),a=e.kind==="parallel"?t.executions.filter(S=>S.stepId.startsWith(`${e.id}/`)):[],l=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),p=l?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?p="WaitingApproval":o&&i?.status==="WaitingVerify"?(!l||l.status==="Pending"||l.status==="Running"||l.status==="WaitingVerify")&&(p="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!l||l.status==="Pending"||l.status==="Running"||l.status==="WaitingMerge")&&(p="WaitingMerge"):o&&i?.status==="Running"&&(!l||l.status==="Pending"||l.status==="Running")&&(p="Running");let f="rt-pending",u="○",d="待执行";p==="Completed"||p==="Done"?(f="rt-done",u="✓",d="已完成"):p==="Running"?(f="rt-running",u="●",d="执行中"):p==="WaitingVerify"?(f="rt-running",u="🧪",d="验证中"):p==="WaitingMerge"?(f="rt-running",u="🔀",d="合入中"):p==="WaitingApproval"?(f="rt-approval",u="⏳",d="待审批"):p==="Skipped"?(f="rt-skipped",u="↷",d="已跳过"):p==="Failed"||p==="Escalated"?(f="rt-failed",u="✕",d=p==="Escalated"?"已升级":"失败"):p==="Cancelled"&&(f="rt-cancelled",u="⊘",d="已中止");let g,m;if(e.kind==="parallel"){let S=new Map((i?.activeParallelBranches||[]).map(y=>[y.compiledBranchId,y])),j=new Map;for(let y of a)j.set(y.stepId,y);let K=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...a.map(y=>y.stepId),...(i?.activeParallelBranches||[]).filter(y=>y.compiledBranchId.startsWith(`${e.id}/`)).map(y=>y.compiledBranchId)])].map(y=>({id:y.includes("/")?y.slice(y.lastIndexOf("/")+1):y,compiledId:y,title:null,model:null,adapter:null}));if(K.length>0){m=K.map(B=>{let H=S.get(B.compiledId),U=j.get(B.compiledId),X=H?.status||U?.status||"Pending",Z=an(X);return{branchId:B.id,compiledId:B.compiledId,title:B.title,status:X,icon:Z.icon,cls:Z.cls,model:H?.model||U?.model||B.model||null,adapter:H?.adapterName||U?.adapterName||B.adapter||null,sessionId:H?.sessionId||null,verdict:H?.verdict||U?.verdict||null}});let y=m.filter(B=>B.status==="Completed"||B.status==="Done"||B.status==="Skipped").length,I=m.filter(B=>B.status==="Running").length;g=I>0?`⑂ ${y}/${m.length} (运行:${I})`:`⑂ ${y}/${m.length}`}}let h=0;if(i?.loopDomainIterations)for(let[S,j]of Object.entries(i.loopDomainIterations))(S===e.id||S.endsWith(`::${e.id}`))&&(h=Math.max(h,j));let C=i?.stepGlobalAttempts?.[e.id]||n.length,L="";e.maxIterations&&(h>0||C>1)?L=`↺ ${Math.max(h,C)}/${e.maxIterations}`:C>1&&(L=`↺ ×${C}`);let T=[];if(l?.startedAtUtc){let S=new Date(l.startedAtUtc).getTime(),j=l.endedAtUtc?new Date(l.endedAtUtc).getTime():Date.now(),K=Math.max(0,(j-S)/1e3);Number.isFinite(K)&&T.push(pt(K))}let $=[...n,...a].reduce((S,j)=>S+(j.inputTokens||0)+(j.outputTokens||0),0);return $>0&&T.push(`${bo($)} tok`),{statusCls:f,statusIcon:u,statusLabel:d,loopText:L,telemetryText:T.join(" · "),isCurrent:o,parallelSummary:g,parallelBranches:m}}function Yn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",l=!!t.readOnly,i="pan",o=null,p=new Set,f=null,u=null,d=!!t.initialViewport,g=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let m=e.querySelector(".wf-dag-stage"),h=e.querySelector(".wf-canvas-world"),C=e.querySelector(".wf-svg-layer"),L=e.querySelector(".wf-html-layer"),T=e.querySelector(".wf-marquee-box"),P=e.querySelector(".wf-edge-floating-bar"),$=e.querySelector(".wf-runtime-step-detail"),S=null,j={x:0,y:0},K={tx:0,ty:0},y=null,I=null,B=!1,H=()=>{h.style.transform=`translate3d(${g.tx.toFixed(1)}px, ${g.ty.toFixed(1)}px, 0) scale(${g.scale.toFixed(3)})`,t.onViewportChange?.({...g})},U=(v,R)=>{let M=m.getBoundingClientRect();return{x:(v-M.left-g.tx)/g.scale,y:(R-M.top-g.ty)/g.scale}},X=()=>{if(!o||o.nodes.length===0)return;let v=m.getBoundingClientRect(),R=Math.max(240,v.width||m.clientWidth||640),M=Math.max(180,v.height||m.clientHeight||360),Y=24,te=(R-Y*2)/Math.max(1,o.width),W=(M-Y*2)/Math.max(1,o.height),J=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(te,W)));g={scale:J,tx:Math.max(Y,(R-o.width*J)/2),ty:Math.max(Y,(M-o.height*J)/2)},d=!0,H()},Z=(v,R)=>{let M=m.getBoundingClientRect(),Y=R?R.x-M.left:M.width/2,te=R?R.y-M.top:M.height/2,W=g.scale,J=Math.max(.25,Math.min(2.2,W*v)),ae=J/W;g={scale:J,tx:Y-(Y-g.tx)*ae,ty:te-(te-g.ty)*ae},H()},w=v=>{if(!o||v.length===0)return;let R=v.map(re=>o.nodeMap.get(re)).filter(re=>!!re);if(R.length===0)return;let M=Math.min(...R.map(re=>re.x)),Y=Math.min(...R.map(re=>re.y)),te=Math.max(...R.map(re=>re.x+re.w)),W=Math.max(...R.map(re=>re.y+re.h)),J=(M+te)/2,ae=(Y+W)/2,z=m.getBoundingClientRect();g.tx=z.width/2-J*g.scale,g.ty=z.height/2-ae*g.scale,H()},D=()=>{let v=f&&o&&o.edges.find(R=>R.id===f)||null;N(v),t.onSelectionChange?.([...p],v),t.mode==="runtime"&&q()},N=v=>{if(!v||t.mode!=="studio"||l||!t.onDeleteEdge){P.classList.add("hidden"),P.innerHTML="";return}P.classList.remove("hidden"),P.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(v.from)} → ${s(v.to)} (${s(v.label||v.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,P.querySelector(`#${n}_delEdge`)?.addEventListener("click",R=>{R.stopPropagation(),t.onDeleteEdge?.(v)})},O=()=>{if(!o)return;let v=L.querySelectorAll(".wf-node-card"),R=C.querySelectorAll("g[data-edge-id]");if(!I){v.forEach(W=>{W.classList.remove("is-related","is-dimmed","is-loop-member")}),R.forEach(W=>{W.classList.remove("is-related","is-dimmed")});return}let M=new Set([I]),Y=o.loopCycleMap.get(I)||new Set;for(let W of Y)M.add(W);let te=new Set;for(let W of o.edges)(W.from===I||W.to===I||Y.has(W.from)&&Y.has(W.to))&&(te.add(W.id),M.add(W.from),M.add(W.to));v.forEach(W=>{let J=W.dataset.stepId||"";W.classList.toggle("is-related",M.has(J)),W.classList.toggle("is-loop-member",Y.has(J)&&J!==I),W.classList.toggle("is-dimmed",!M.has(J))}),R.forEach(W=>{let J=W.dataset.edgeId||"";W.classList.toggle("is-related",te.has(J)),W.classList.toggle("is-dimmed",!te.has(J))})},A=()=>{L.querySelectorAll(".wf-node-card").forEach(v=>{v.classList.toggle("is-selected",p.has(v.dataset.stepId||""))}),C.querySelectorAll("g[data-edge-id]").forEach(v=>{v.classList.toggle("is-selected",v.dataset.edgeId===f)})},q=()=>{if(!$||t.mode!=="runtime")return;let v=[...p][0];if(!v||!o||!u){$.classList.add("hidden"),$.innerHTML="";return}let R=o.nodeMap.get(v);if(!R){$.classList.add("hidden");return}let M=u.executions.filter(z=>z.stepId===v||R.kind==="parallel"&&z.stepId.startsWith(`${v}/`)).slice().reverse(),Y=new Map((u.run?.activeParallelBranches||[]).map(z=>[z.executionId,z])),te=u.currentPrompt?.stepId===v&&!u.run?.isTerminal,W=Us[R.kind]||Us.agent,J=M.length>0?M.map(z=>{let re=z.startedAtUtc?pt(Math.max(0,((z.endedAtUtc?new Date(z.endedAtUtc).getTime():Date.now())-new Date(z.startedAtUtc).getTime())/1e3)):"-",be=(z.inputTokens||0)+(z.outputTokens||0),ne=z.stepId!==v&&z.stepId.startsWith(`${v}/`)?z.stepId.slice(v.length+1):z.parallelBranchId||"",me=Y.get(z.executionId),V=an(z.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${ne?`<span class="tag tag-wf mono">⑂ ${s(ne)}</span>`:""}
                <span class="tag">#${z.globalAttempt}${z.loopIteration>0?` / 环#${z.loopIteration}`:""}</span>
                <span class="tag ${V.cls}">${V.icon} ${s(V.label)}</span>
                ${z.adapterName?`<span class="tag">${s(z.adapterName)}</span>`:""}
                ${z.model?`<span class="tag mono">${s(z.model)}</span>`:""}
                ${me?.sessionId?`<span class="tag mono" title="会话 ID: ${s(me.sessionId)}">sess:${s(me.sessionId.slice(0,8))}</span>`:""}
                ${z.verdict?`<span class="tag tag-plan">结论: ${s(z.verdict)}</span>`:""}
                ${z.nextStepId?`<span class="tag">→ ${s(z.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(re)}${be>0?` · ${bo(be)} tok`:""} · ${s(et(z.startedAtUtc))}</span>
              </div>
              ${z.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${s(z.artifactPath)}">${s(z.artifactPath)}</button>
                </div>
              `:""}
              ${z.summary?`<div class="wf-rt-note">${s(z.summary)}</div>`:""}
              ${z.error?`<div class="wf-rt-note is-err">${s(z.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',ae=te&&(u.currentPrompt?.fullPrompt||u.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(u.currentPrompt.fullPrompt||u.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";$.classList.remove("hidden"),$.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${W.icon}</span>
          <strong>${s(R.label)}</strong>
          <code class="text-muted">${s(R.id)}</code>
          <span class="tag">${s(W.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${J}</div>
      ${ae}
    `,$.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{p.clear(),A(),$.classList.add("hidden")}),$.querySelectorAll("[data-open-artifact]").forEach(z=>{z.onclick=()=>{let re=z.dataset.openArtifact||"";re&&(u?.onOpenArtifact?u.onOpenArtifact(re):vt(re,"已复制产物路径"))}})},r=v=>{o=yo(v,a),C.setAttribute("width",String(o.width)),C.setAttribute("height",String(o.height)),C.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),h.style.width=`${o.width}px`,h.style.height=`${o.height}px`;let R=u?.run&&!u.run.isTerminal?u.run.currentStepId:null,M=u?.executions[u.executions.length-1],Y=o.subflowBoxes.map(W=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${W.x+10}" y="${W.y+16}">⧉ ${s(W.domainId)} (${s(W.subflowRef)})</text>
      </g>
    `).join(""),te=o.edges.map(W=>{let J=W.id===f,ae=!!(R&&(W.to===R&&M?.stepId===W.from||W.from===R)),z=W.isLoopEdge?`${n}_arr_loop`:W.isFail?`${n}_arr_fail`:W.isHappy?`${n}_arr_happy`:`${n}_arr_def`,re=["wf-edge-group",W.isLoopEdge?"is-loop":"",W.isFail?"is-fail":"",W.isHappy?"is-happy":"",J?"is-selected":"",ae?"is-runtime-active":""].filter(Boolean).join(" "),be=W.isLoopEdge&&W.maxIterations?`${W.label||"回环"} ≤${W.maxIterations}`:W.label,ue=W.startsNewRound?`${be?`${be} · `:""}↻新轮`:be,ne=ue?Math.max(32,ue.length*10+14):0,me=ue?`<g class="wf-edge-label-g" transform="translate(${W.labelX.toFixed(1)}, ${W.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-ne/2).toFixed(1)}" y="-9" width="${ne}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(ue)}</text>
           </g>`:"";return`
        <g class="${re}" data-edge-id="${s(W.id)}">
          <path class="wf-edge-path" d="${W.path}" marker-end="url(#${z})"></path>
          <path class="wf-edge-hit" d="${W.path}"></path>
          ${me}
        </g>
      `}).join("");C.innerHTML=`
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
    `,L.innerHTML=o.nodes.map(W=>{let J=Us[W.kind]||Us.agent,ae=p.has(W.id),z=u?lr(W,u):null,re=[];if(W.kind==="agent"&&W.model&&re.push(rr(W.model)),W.skills&&W.skills.length>0){let V=W.skills.slice(0,2).map(ie=>ie.replace(/^(repo|global|user|builtin):/i,""));for(let ie of V)re.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(ie)}">${s(ie)}</span>`);W.skills.length>2&&re.push(`<span class="wf-chip wf-chip-skill">+${W.skills.length-2}</span>`)}W.exitCheckCount&&W.exitCheckCount>0&&re.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${W.exitCheckCount}</span>`),W.verifyMode&&re.push(`<span class="wf-chip">${s(W.verifyMode)}</span>`),W.publishMode&&re.push(`<span class="wf-chip wf-chip-branch">${s(W.publishMode)}</span>`),W.deliverMode&&re.push(`<span class="wf-chip wf-chip-branch">${s(W.deliverMode)}</span>`),W.kind==="parallel"&&W.joinMode&&re.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${s(W.joinMode)}</span>`),z?.parallelSummary&&re.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${s(z.parallelSummary)}</span>`),W.checkpoint&&re.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${s(W.checkpoint)}">📌 ${s(W.checkpoint)}</span>`),W.includeDiff&&re.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${s(W.includeDiff)}">Δ ${s(W.includeDiff)}</span>`),W.resourceLock&&re.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${s(W.resourceLock)}">🔒 ${s(W.resourceLock)}</span>`),W.targetBranch&&re.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(W.targetBranch)}</span>`),W.uses&&re.push(`<span class="wf-chip wf-chip-subflow" title="${s(W.uses)}">uses:${s(W.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),W.when&&re.push(`<span class="wf-chip" title="when: ${s(W.when)}">when</span>`),W.maxIterations&&!z?.loopText&&re.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${W.maxIterations}</span>`),z?.loopText&&re.push(`<span class="wf-chip wf-chip-loop">${s(z.loopText)}</span>`),z?.telemetryText&&re.push(`<span class="wf-chip wf-chip-tel">${s(z.telemetryText)}</span>`);let be="";W.kind==="parallel"&&(z?.parallelBranches&&z.parallelBranches.length>0?be=`<div class="wf-parallel-branches">${z.parallelBranches.map(V=>`
            <div class="wf-parallel-branch-row ${V.cls}" title="${s(`${V.compiledId}${V.sessionId?` · 会话 ${V.sessionId}`:""}${V.verdict?` · 结论 ${V.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${V.icon}</span>
              <span class="wf-parallel-branch-name mono">${s(V.branchId)}</span>
              ${V.verdict?`<span class="wf-parallel-branch-meta">${s(V.verdict)}</span>`:V.model?`<span class="wf-parallel-branch-meta">${s(V.model.length>10?`${V.model.slice(0,9)}…`:V.model)}</span>`:""}
            </div>
          `).join("")}</div>`:W.parallelBranches&&W.parallelBranches.length>0&&(be=`<div class="wf-parallel-branches">${W.parallelBranches.map(V=>`
            <div class="wf-parallel-branch-row" title="${s(`${V.id}${V.title?` (${V.title})`:""}${V.model?` · ${V.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${s(V.id)}</span>
              ${V.model?`<span class="wf-parallel-branch-meta">${s(V.model.length>10?`${V.model.slice(0,9)}…`:V.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let ue=[];for(let V of W.escapeBadges)ue.push(`<span class="wf-esc-badge is-${V.kind}" title="${s(V.label)}">⚡ ${s(V.label)}</span>`);for(let V of W.danglingEdges)ue.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(V.originalTarget)})</span>`);let ne=t.mode==="studio"&&!l?`<div class="wf-node-ports">
             ${ir(W.kind).map(V=>`<button type="button" class="wf-port ${V.cls}" data-port-from="${s(W.id)}" data-port-kind="${s(V.portKind)}" title="拖拽连线：${s(V.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",J.cls,ae?"is-selected":"",W.isEntry?"is-entry":"",W.errorCount>0?"has-error":"",z?z.statusCls:"",z?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(W.id)}" style="left:${W.x}px;top:${W.y}px;width:${W.w}px;min-height:${W.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${z?z.statusIcon:J.icon}</span>
            <span class="wf-node-title" title="${s(W.label)}">${s(W.label)}</span>
            ${W.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${W.errorCount>0?`<span class="wf-node-err-dot" title="${W.errorCount} 个校验错误">!${W.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(W.id)} <span class="wf-node-kind-lbl">· ${s(J.label)}</span></div>
          ${re.length>0?`<div class="wf-node-chips">${re.join("")}</div>`:""}
          ${be}
          ${ue.length>0?`<div class="wf-node-alerts">${ue.join("")}</div>`:""}
          ${ne}
        </div>
      `}).join(""),L.querySelectorAll(".wf-node-card").forEach(W=>{let J=W.dataset.stepId||"";W.addEventListener("mouseenter",()=>{I=J,O()}),W.addEventListener("mouseleave",()=>{I===J&&(I=null,O())}),W.addEventListener("click",ae=>{ae.stopPropagation(),f=null,t.mode==="studio"&&(ae.shiftKey||ae.ctrlKey||ae.metaKey)?p.has(J)?p.delete(J):p.add(J):p=new Set([J]),A(),D()}),W.addEventListener("dblclick",ae=>{ae.stopPropagation(),t.onNodeDoubleClick?.(J)})}),L.querySelectorAll(".wf-port").forEach(W=>{W.addEventListener("pointerdown",J=>{J.stopPropagation(),J.preventDefault();let ae=W.dataset.portFrom||"",z=W.dataset.portKind||"next",re=U(J.clientX,J.clientY);S="connect",y={stepId:ae,portKind:z,x:re.x,y:re.y},m.classList.add("is-connecting")})}),C.querySelectorAll("g[data-edge-id]").forEach(W=>{W.addEventListener("click",J=>{J.stopPropagation();let ae=W.dataset.edgeId||null;p.clear(),f=f===ae?null:ae,A(),D()})}),H(),t.mode==="runtime"&&q()},c=v=>{v.preventDefault();let R=v.deltaY<0?1.12:1/1.12;Z(R,{x:v.clientX,y:v.clientY})},b=v=>{if(v.button!==0&&v.button!==1)return;let R=v.target;if(!(R?.closest(".wf-node-card")||R?.closest(".wf-runtime-mini-controls")||R?.closest(".wf-edge-floating-bar")))if(j={x:v.clientX,y:v.clientY},t.mode==="studio"&&(v.shiftKey||i==="select")&&v.button===0){S="marquee",T.classList.remove("hidden");let M=m.getBoundingClientRect();T.style.left=`${v.clientX-M.left}px`,T.style.top=`${v.clientY-M.top}px`,T.style.width="0px",T.style.height="0px"}else S="pan",K={tx:g.tx,ty:g.ty},m.classList.add("is-panning")},E=v=>{if(!(!S||B)){if(S==="pan")g.tx=K.tx+(v.clientX-j.x),g.ty=K.ty+(v.clientY-j.y),H();else if(S==="marquee"){let R=m.getBoundingClientRect(),M=Math.min(j.x,v.clientX)-R.left,Y=Math.min(j.y,v.clientY)-R.top,te=Math.abs(v.clientX-j.x),W=Math.abs(v.clientY-j.y);T.style.left=`${M}px`,T.style.top=`${Y}px`,T.style.width=`${te}px`,T.style.height=`${W}px`}else if(S==="connect"&&y){let R=U(v.clientX,v.clientY),M=C.querySelector(`#${n}_draftPath`);if(M){M.classList.remove("hidden");let Y=y.x,te=y.y,W=(R.x-Y)*.45,J=(R.y-te)*.45,ae=a==="TD"?`M ${Y} ${te} C ${Y} ${te+J}, ${R.x} ${R.y-J}, ${R.x} ${R.y}`:`M ${Y} ${te} C ${Y+W} ${te}, ${R.x-W} ${R.y}, ${R.x} ${R.y}`;M.setAttribute("d",ae)}}}},F=v=>{if(!S||B)return;let R=S;if(S=null,m.classList.remove("is-panning","is-connecting"),R==="pan")Math.hypot(v.clientX-j.x,v.clientY-j.y)<5&&(p.size>0||f)&&(p.clear(),f=null,A(),D());else if(R==="marquee"){if(T.classList.add("hidden"),o){let M=U(Math.min(j.x,v.clientX),Math.min(j.y,v.clientY)),Y=U(Math.max(j.x,v.clientX),Math.max(j.y,v.clientY)),te=v.shiftKey?new Set(p):new Set;for(let W of o.nodes)W.x<Y.x&&W.x+W.w>M.x&&W.y<Y.y&&W.y+W.h>M.y&&te.add(W.id);p=te,f=null,A(),D()}}else if(R==="connect"&&y){let M=C.querySelector(`#${n}_draftPath`);M&&M.classList.add("hidden");let te=document.elementFromPoint(v.clientX,v.clientY)?.closest(".wf-node-card")?.dataset.stepId;te&&te!==y.stepId&&t.onConnectPort?.(y.stepId,y.portKind,te),y=null}};return m.addEventListener("wheel",c,{passive:!1}),m.addEventListener("pointerdown",b),window.addEventListener("pointermove",E),window.addEventListener("pointerup",F),e.querySelectorAll("[data-rt-act]").forEach(v=>{v.onclick=R=>{R.stopPropagation();let M=v.dataset.rtAct;M==="fit"?X():M==="zoomIn"?Z(1.18):M==="zoomOut"&&Z(1/1.18)}}),{render(v,R={}){R.direction&&(a=R.direction),R.readOnly!==void 0&&(l=R.readOnly),R.selectedStepIds!==void 0&&(p=new Set(R.selectedStepIds)),R.selectedEdgeId!==void 0&&(f=R.selectedEdgeId),R.runtimeOverlay!==void 0&&(u=R.runtimeOverlay),r(v),R.fitIfFirst&&!d&&window.requestAnimationFrame(()=>{B||X()})},setInteractionTool(v){i=v,m.classList.toggle("is-select-tool",v==="select")},fitToView:X,zoomBy(v){Z(v)},centerOnNodes:w,getViewport(){return{...g}},setViewport(v){g={...v},d=!0,H()},getLayout(){return o},destroy(){B=!0,m.removeEventListener("wheel",c),m.removeEventListener("pointerdown",b),window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",F)}}}var pn=null,Vs=new Map,ks=new Set,Xn=new Map,fn=0,Zt=new Map,Ts=new Map,xs=new Map,Zn=new Map,Ms=new Map,zs=new Map,gn=new Map,hn=new Map,Xt=new Set,vs=new Map,Ks=new Map,ys=new Map,bs=new Map,ws=new Map,_s=new Map,Jn=new Set,In="",$s=null,js="graph";function Gs(){$s&&($s.destroy(),$s=null)}function Hn(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function Ss(e){let t=`${e}:`;for(let a of[...gn.keys()])(a===e||a.startsWith(t))&&gn.delete(a);for(let a of[...hn.keys()])(a===e||a.startsWith(t))&&hn.delete(a);let n=Zt.get(e);n&&n.pendingApproval&&Zt.set(e,{...n,pendingApproval:null})}function ko(){pn=null,fn=0,In="",Gs()}function $o(){Vs.clear(),ks.clear(),Xn.clear(),Zt.clear(),Ts.clear(),xs.clear(),Zn.clear(),Ms.clear(),zs.clear(),gn.clear(),hn.clear(),vs.clear(),Ks.clear(),ys.clear(),bs.clear(),ws.clear(),_s.clear(),Jn.clear(),In=""}function So(){if(pn===null)return!1;if(fn>0)return!0;let e=Xn.get(pn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function To(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:l,sessionOpenHint:i}=e,o=l.task,p=document.getElementById("detailBody"),f=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",u=o.status==="Waiting"&&o.waitKind==="HumanAction",d=o.status==="Waiting"&&o.waitKind==="UserPaused",g=document.getElementById("detailId");g.textContent=`#${o.id}`,g.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"||f||u?"task-key-warn":""}`,g.onclick=()=>vt(`#${o.id}`,"已复制工单编号");let m=document.getElementById("detailStatus");m.textContent=As(o.status,o.waitKind),m.className=`status-badge st-${d?"UserPaused":u?"HumanAction":o.status}`,document.getElementById("detailTitle").textContent=o.title;let h=pn===o.id&&!!p.querySelector("#detailSlotTop");if(!h){Gs(),In="",pn=o.id,p.innerHTML=`
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotHuman" class="stack-sm"></div>
      <div id="detailSlotWorkflow" class="stack-sm"></div>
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
    `;let $=Vs.get(o.id);if($){let S=document.getElementById("commitInspectArea");if(S)try{S.innerHTML=xo($)}catch{Vs.delete(o.id)}}try{ur(o.id,t,n)}catch(S){throw pn=null,S}}let C=p.scrollTop,L=document.getElementById("detailMsgList"),T=L.scrollTop;try{ka(e,t,n,a,i)}catch($){throw h||(pn=null),$}p.scrollTop=C,L.scrollTop=T,document.getElementById("detailDrawer").classList.contains("hidden")&&Ke("detailDrawer")}function ka(e,t,n,a,l){let{detail:i,liveSessionState:o,waiterConnected:p,collabWaiterConnected:f,mergeWaiterConnected:u,pendingMergeRetry:d,isStaleSession:g,sessionActivity:m}=e,h=i.task,C=Array.isArray(i.subtasks)?i.subtasks:[],L=Array.isArray(i.prerequisites)?i.prerequisites:[],T=Array.isArray(i.dependents)?i.dependents:[],P=Array.isArray(i.events)?i.events:[],$=Array.isArray(i.messages)?i.messages:[],S=Array.isArray(i.tags)?i.tags:[],j=Array.isArray(i.stageSpans)?i.stageSpans:[],K=Array.isArray(i.attachments)?i.attachments:[],y=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],I=Array.isArray(a.schedules)?a.schedules:[],B=h.executionMode==="Manual",H=h.status==="Waiting"&&h.waitKind==="HumanAction",U=h.executionMode==="Workflow"||!!(h.workflowId||h.workflowRunId),X=h.status==="Waiting"&&h.waitKind==="WorkflowApproval",Z=h.status==="Waiting"&&h.waitKind==="UserPaused",w=h.workflowRunId?Zt.get(h.workflowRunId):void 0,D=Array.isArray(w?.executions)?w.executions:[],O=(D.find(le=>le.stepId===w?.run?.currentStepId)||D[D.length-1])?.stepKind,A=U&&(w?.run?.status==="WaitingVerify"||m?.kind==="WaitingTest"||O==="Verify"),q=U&&(X||A||w?.run?.status==="WaitingApproval"||O==="Deliver"||O==="Approval"||h.status==="Running"&&!h.sessionId),r=q||Z?void 0:o,c=q||Z||B?!1:g,b=(q||Z||B)&&m&&(m.kind==="SuspectedStale"||m.kind==="SessionNotFound")?void 0:m,E=[];if(["Done","Cancelled"].includes(h.status)||E.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),h.status==="Draft"&&E.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),h.status==="Queued"&&!B){let le=L.filter(Yt=>Yt.status!=="Done"&&Yt.status!=="Cancelled"),$t=le.length>0,Ft=!!a.hibernateActive,jt=Ft?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":$t?`前置依赖 ${le.map(Yt=>`#${Yt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";E.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${$t||Ft?"disabled":""} title="${s(jt)}">▶ 立即开始执行</button>`)}h.status==="Waiting"&&!X&&!Z&&!H&&E.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!U&&!B&&h.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(h.status)&&E.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!U&&!B&&h.status==="PlanReady"&&E.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!U&&!B&&h.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(h.status)&&E.push(`<button type="button" class="btn btn-sm" id="actMerge">${h.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!U&&!B&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(h.status)&&E.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let F=!q&&!B&&h.executionMode!=="ExternalSession"&&["Running","Planning"].includes(h.status)&&!h.sessionId,v=r==="NotFound";if(!q&&!B&&h.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(h.status)&&(c||F||v)&&E.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),h.status==="Failed"||h.status==="Cancelled")if(U&&h.workflowRunId){let le=Ks.get(h.id)||"ResumeFailedStep";E.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${le==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${le==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else E.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');U&&!["Done","Cancelled"].includes(h.status)&&E.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),E.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),E.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let M=C.length>0;h.isArchived?(E.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),M&&E.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${C.length})</button>`)):(E.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),M&&E.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${C.length})</button>`));let Y=[];h.isArchived&&Y.push(`<div class="banner banner-warn">📦 该工单已于 ${et(h.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),d&&Y.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let te=I.filter(le=>le.hasOverlapWarning&&le.lastTaskId===h.id);for(let le of te)Y.push(`<div class="banner banner-err">⚠ ${s(le.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${le.name}」创建新工单。`)}</div>`);F?Y.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):v?Y.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):c&&Y.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),i.unreadMessageCount>0&&!f&&Y.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let W=a.activeMerge&&a.activeMerge.taskId===h.id?a.activeMerge:null,J=h.status==="MergeQueued"||W?mo(W,a.mergeQueueEntry):"",ae=fo(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${E.join("")}</div>
    ${Y.join("")}
    ${J}
    ${ae}
  `,$a(e,t,n,a,l),Rn(e,t,n,a,l);let z=S.length?S.map(le=>`<span class="tag tag-custom" style="border-color:${s(le.color)};color:${s(le.color)};">${s(le.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',re=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${s(Mt[i.parentTask.status]||i.parentTask.status)}] ${s(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',be=h.status==="Waiting"?Z?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${s(h.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:X?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${s(h.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:H?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${h.waitingForTaskIds?.length?h.waitingForTaskIds.map(le=>`#${le}`).join(", "):"等待信箱消息"}（${s(h.waitMode||"All")}）<br/>
              倒计时：<strong>${s(Hs(h.waitTimeoutAtUtc))}</strong>（监听：${f?"在线":"离线"}）
              ${h.waitReason?`<br/>原因：${s(h.waitReason)}`:""}
            </div>
          `:"",ue=h.scheduledTaskId?I.find(le=>le.id===h.scheduledTaskId):null,ne=h.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(ue?`${ue.name} (#${ue.id})`:`定时任务 #${h.scheduledTaskId}`)}</span>
        ${h.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(h.scheduledIssueKey)}</span>`:""}
        ${fr(ue)}
      </div>
    `:"",me=h.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${u?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",V=Array.from(new Set([...h.sessionIds||[],...h.sessionId?[h.sessionId]:[]].filter(Boolean))),ie=V.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${V.length} 个会话（归档时将一并归档）：${V.map(le=>`<code>${s(le)}</code>`).join("、")}</div>`:"",oe=cr(j),de=i.storageDirPath||"",pe=["Done","Cancelled"].includes(h.status),Se=!pe&&!h.isArchived,Te=h.walkthroughDocPath?y.find(le=>le.relativePath.toLowerCase()===h.walkthroughDocPath.toLowerCase()):y.find(le=>le.role==="walkthrough"),Ie=h.planDocPath?y.find(le=>le.relativePath.toLowerCase()===h.planDocPath.toLowerCase()):y.find(le=>le.role==="plan"),he=i.governance,Ae=C.some(le=>le.status!=="Cancelled"),Ce=he?.parentAuditRoundCount??0,Ge=he?.latestParentAuditVerdict==="Passed"&&!he?.parentAuditStale,ot=he?.latestParentAuditReportPath||null,Nt=Ae&&!!(he?.requireParentAuditRound||Ce>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ge?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ge?`✅ 父单独立审计已达成共识（第 ${Ce} 轮）`:Ce>0?he?.parentAuditStale?`⚠️ 第 ${Ce} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${Ce} 轮独立审计未达成共识（${s(he?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${he?.latestParentAuditorId?`最新审查：${s(he.latestParentAuditorId)}${ot?` · ${s(ot)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${ot?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!pe&&!h.isArchived&&!Ge?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",He=h.requireWalkthrough||Te?`
      <div class="section">
        <div class="wt-banner-card ${Te?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Te?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Te?`${s(Te.relativePath)} · ${(Te.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(et(Te.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${Te?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${Se?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${Te?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Oe=y.filter(le=>!le.isImage),_e=Oe.length>0?`
      <div class="ws-file-list">
        ${Oe.map(le=>{let $t=le.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':le.role==="plan"?'<span class="tag tag-warn">方案</span>':le.isMarkdown?'<span class="tag">MD</span>':le.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Ft=le.sizeBytes<1024?`${le.sizeBytes} B`:`${(le.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(le.relativePath)}" data-ws-istext="${le.isText?"1":"0"}" title="${s(le.storagePath)}">
                ${$t}
                <span class="ws-file-path">${s(le.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ft}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${le.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(le.relativePath)}">📖 阅读</button>`:""}
                ${le.isText&&Se?`<button type="button" class="btn btn-xs" data-ws-edit="${s(le.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(le.relativePath)}" title="下载">⬇</button>
                ${Se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(le.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",it=K.filter(le=>le.isImage),st=y.filter(le=>le.isImage&&!it.some($t=>$t.id===le.attachmentId)),je=K.filter(le=>!le.isImage&&!y.some($t=>$t.attachmentId===le.id)),lt=[...it,...je],kt=lt.length>0?wa(lt,t,{canDelete:Se}):"",xt=st.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${st.map(le=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(le.relativePath)}" title="${s(le.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${s(le.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(le.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(le.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(le.relativePath)}">⬇</button>
              ${Se?`<button type="button" class="btn btn-xs" data-ws-delete="${s(le.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Vt=Math.max(y.length,K.length),mt=Vt===0?`<div class="text-muted" style="font-size:12px;">${Se?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Bt=h.contextRefs||[],we=h.excludedScopes||[],fe=h.changedFiles||[],Me=i.parentContext,G=!!Me?.sharedContextDocRelativePath||Bt.length>0||we.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${Me?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${Me.parentTaskId}/${s(Me.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${Me?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Me.parentTaskId} / ${s(Me.sharedContextDocRelativePath)}${Me.sharedContextTotalBytes?` <span class="text-muted">（${(Me.sharedContextTotalBytes/1024).toFixed(1)} KB${Me.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${Bt.length>0?`<div class="kv-k">代码锚点（${Bt.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Bt.map(le=>s(le)).join(`
`)}</div>`:""}
          ${we.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${we.map(le=>`<span class="tag">${s(le)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",se=fe.length>0?`<div class="kv-k">实际改动文件（${fe.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${fe.map(le=>s(le)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${He}
    ${Nt}
    ${B?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${s(h.description||"（无详细描述）")}</div>
      </div>
    `}
    ${G}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${Vt}）</h3>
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
      ${de?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(de)}">📁 ${s(de)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${_e}
      <div id="detailTaskAttGallery">${kt}</div>
      ${xt}
      ${mt}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${z}</div>
        <div class="kv-k">所属父单</div><div>${re}</div>
        ${ne}
        <div class="kv-k">模式 / 交付</div><div>${h.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${h.executionMode==="PlanOnly"?"仅制定方案":h.executionMode==="ExternalSession"?"绑定现有会话":h.executionMode==="Workflow"?`工作流编排（${s(ln(h.workflowId)||h.workflowId||"默认")}）`:"自动开发"} · ${h.autoMerge?"验证合入主干":"仅分支交付"}`} · P${h.priority}${B?"":` · ${h.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
        <div class="kv-k">${B?"协助环境":"环境 / 模型"}</div><div>${B?h.sessionId?`${s(h.adapterName)} / <strong>${s(h.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${s(h.adapterName)} / <strong>${s(h.model)}</strong>${dr(h.modelSource)} · 验证：${s(h.verifyPreset)}`}</div>
        <div class="kv-k">派发方式</div><div>${h.dispatchMode==="WakeBoundSession"?`唤醒原会话（${p?"在线":"离线"}）`:"新开会话"}</div>
        ${me}
        ${be}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(h.sessionTitle||"-")}${r?` [${s(r)}]`:""}${mr(b)}<br/>
          ${b?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(et(b.lastUpdateTimeUtc))}</span><br/>`:""}
          ${l?`${s(l)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ie}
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
    ${oe}
  `,document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${$.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=$.some(le=>!le.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let ee=document.getElementById("detailMsgList"),Q=[];ee.innerHTML=$.length>0?$.map(le=>{let $t=le.senderRole==="User"?"用户":le.fromTaskId?`工单 #${le.fromTaskId}`:le.senderRole,Ft=le.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':le.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',jt=le.attachments||[];jt.length>0&&Q.push(...jt);let Yt=jt.length>0?`<div class="msg-attachments">${wa(jt,t,{canDelete:!1,compact:!0})}</div>`:"",Ot=le.content?`<div class="msg-body">${s(le.content)}</div>`:jt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${le.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s($t)}</strong> · <span class="tag">${s(Qa[le.kind]||le.kind)}</span> ${Ft}</span>
              <span class="text-muted">${et(le.createdAtUtc)}</span>
            </div>
            ${Ot}
            ${Yt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',Q.length>0&&Gn(ee,Q,t);let ge=new Map(a.allTasksById);for(let le of C)ge.set(le.id,le);let Be=C.filter(le=>!le.isArchived),Pe=C.filter(le=>le.isArchived),qe=i.subtaskProgress||Fs(C),rt=Ns(qe,"detail"),$e=le=>{if(le.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let $t=to(le,ge),Ft=$t.hasInternalDeps&&$t.waveCount>1,jt=new Map;for(let Kt of $t.nodes)jt.set(Kt.waveIndex,(jt.get(Kt.waveIndex)||0)+1);let Yt=-1,Ot=[];$t.hasCycle&&Ot.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let Kt of $t.nodes){if(Ft&&Kt.waveIndex!==Yt){Yt=Kt.waveIndex;let St=jt.get(Kt.waveIndex)||1,ia=Kt.inCycle?"依赖环兜底":`第 ${Kt.waveIndex+1} 批${St>1?` · 可并行 ×${St}`:""}`;Ot.push(`<div class="wave-group-head"><span class="wave-pill">${s(ia)}</span></div>`)}let qt=Kt.task,oa=[...Kt.inSiblingDeps.map(St=>wo(St,ge,!1)),...Kt.externalDeps.map(St=>wo(St,ge,!0))].join("");Ot.push(`
        <div class="subtask-row" data-jump-task="${qt.id}">
          <span class="task-key task-key-sm">#${qt.id}</span>
          <span class="status-badge st-${s(qt.status)}">${s(Mt[qt.status]||qt.status)}</span>
          <span style="flex:1;min-width:120px;">${s(qt.title)}</span>
          ${oa}
          ${qt.mergedCommitHash?`<span class="tag tag-hash">${s(rn(qt.mergedCommitHash))}</span>`:""}
          ${!qt.mergedCommitHash&&qt.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(rn(qt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Ot.join("")},Qe=ks.has(h.id),ft=Pe.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${Pe.length})</span>
        <span>${Qe?"▾":"▸"}</span>
      </button>
      ${Qe?`<div class="stack-sm">${$e(Pe)}</div>`:""}
    `:"",gt=L.length?L.map(le=>`
        <div class="subtask-row" data-jump-task="${le.taskId}">
          <span class="task-key task-key-sm">#${le.taskId}</span>
          <span class="status-badge st-${s(le.status)}">${s(Mt[le.status]||le.status)}</span>
          <span>${s(le.title)}</span>
          ${le.mergedCommitHash?`<span class="tag tag-hash">${s(rn(le.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',at=T.length?T.map(le=>`<button type="button" class="link-chip" data-jump-task="${le.id}">#${le.id} ${s(le.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${Be.length}${Pe.length>0?` · 已归档 ${Pe.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${rt}
      <div class="stack-sm">${$e(Be)}</div>
      ${ft}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${gt}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${at}</div>
    </div>
  `;let ze=h.status!=="Done"&&h.status!=="Cancelled",zt=document.getElementById("detailSlotCancel");ze&&!zt.querySelector("#actCancel")?zt.innerHTML=`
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
    `:ze||(zt.innerHTML="");let wn=P.slice().reverse().map(le=>`
    <div class="event-item">
      <div class="event-time">${et(le.createdAtUtc)} · ${s(le.kind)}</div>
      <div>${s(le.message)}</div>
      ${le.detail?`<pre class="event-detail">${s(le.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${P.length} 条）</h3>
      <div>${wn}</div>
    </div>
  `,pr(h,l,t,n,e,a),yr(e,t,n,a,l)}function dr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function wo(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let l=a.status==="Done",i=l?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=l?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${Mt[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function cr(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let p=new Date(o.startedAtUtc).getTime(),f=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(f-p)/1e3)}}),a=n.reduce((o,p)=>o+p.sec,0)||1,l=n.map(({span:o,sec:p})=>{let f=p/a*100,u=Un[o.status]||"#64748b",d=`${Mt[o.status]||o.status}（第${o.attempt}次）：${pt(p)}`;return`<div style="width:${f.toFixed(2)}%;background:${u};height:100%;" title="${s(d)}"></div>`}).join(""),i=n.map(({span:o,sec:p})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Un[o.status]||"#64748b"};margin-right:5px;"></i>${s(Mt[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${et(o.startedAtUtc)} → ${o.endedAtUtc?et(o.endedAtUtc):"进行中"}</span>
      <strong class="mono">${pt(p)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${pt(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${l}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function xo(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',l=n.length>0?n.map(i=>`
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
    <div style="margin-top:6px;">${l}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function ur(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let L=document.getElementById("commitInspectArea");L.textContent="正在读取 Git 提交信息...";try{let T=await t.inspectCommits(e),P=xo(T);Vs.set(e,T),L.innerHTML=P}catch(T){L.innerHTML=`<div class="banner banner-err">${s(T.message)}</div>`}})()});let l=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),p=document.getElementById("msgContent"),f=document.getElementById("msgAddImgBtn"),u=document.getElementById("msgAddFileBtn"),d=document.getElementById("msgAttImageInput"),g=document.getElementById("msgAttFileInput"),m=()=>Xn.get(e)||[],h=()=>{if(!o)return;let L=m();o.classList.toggle("hidden",L.length===0&&fn===0);let T=fn>0?`<span class="tag tag-wait">⏳ 正在上传 ${fn} 个附件...</span>`:"";o.innerHTML=Ws(L,t)+T,Gn(o,L,t,{onRemovePending:async P=>{let $=m().filter(S=>S.id!==P.id);Xn.set(e,$),h(),await t.deleteAttachment(P.id).catch(()=>{})}})},C=async L=>{if(L.length!==0){fn+=L.length,h();try{let T=m(),P=await ms(L,t,{maxCount:10,currentCount:T.length});P.length>0&&(Xn.set(e,[...T,...P]),x(`已附加 ${P.length} 个文件，点击发送即可发出`))}catch(T){x(`附件上传失败：${T.message}`)}finally{fn=Math.max(0,fn-L.length),h()}}};h(),f&&d&&(f.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let L=d.files?Array.from(d.files):[];L.length>0&&C(L)}),u&&g&&(u.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let L=g.files?Array.from(g.files):[];L.length>0&&C(L)}),i&&Mn(i,L=>{C(L)}),p&&p.addEventListener("paste",L=>{let T=Kn(L.clipboardData);T.length>0&&(L.preventDefault(),C(T))}),l&&(l.onsubmit=L=>{L.preventDefault(),(async()=>{try{if(fn>0){x("请等待附件上传完成后再发送");return}let T=document.getElementById("msgKind").value,P=document.getElementById("msgContent"),$=P.value.trim(),S=m();if(!$&&S.length===0){x("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,$,T,S.map(j=>j.id)),P.value="",Xn.delete(e),h(),x(S.length>0?`已发送消息（含 ${S.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(T){x(`发送失败：${T.message}`)}})()})}function pr(e,t,n,a,l,i){let o=(O,A)=>{let q=document.getElementById(O);q&&(q.onclick=()=>{A().catch(r=>x(r.message))})},p=document.getElementById("actEdit");p&&(p.onclick=()=>a.onEditTask(e,l.detail.attachments||[]));let f=document.getElementById("detailTaskAttSection"),u=document.getElementById("detailTaskAttGallery"),d=l.detail.attachments||[];u&&d.length>0&&Gn(u,d,n,{onDelete:async O=>{await n.deleteAttachment(O.id),x(`已移除附件：${O.fileName}`),await a.onRefresh()}});let m=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,h=l.detail.workspaceFiles||[],C=e.walkthroughDocPath?h.find(O=>O.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):h.find(O=>O.role==="walkthrough"),L=e.planDocPath?h.find(O=>O.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):h.find(O=>O.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(O=>{O.onclick=()=>{let A=O.dataset.openTestLog;A&&a.onOpenTestLogFile(A)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>a.onOpenTaskLogs(e.id));let P=async()=>{let O=await n.openTaskStorageFolder(e.id);x(O.message||`已打开工单 #${e.id} 文件空间`)};o("actOpenStorageDir",P),o("detailOpenStorageDirBtn",P);let $=document.getElementById("detailCopyStorageDirBtn");$&&l.detail.storageDirPath&&($.onclick=()=>vt(l.detail.storageDirPath,"已复制工单存储空间目录"));let S=document.getElementById("detailReadWalkthroughBtn");S&&C&&(S.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let j=document.getElementById("detailEditWalkthroughBtn");j&&(j.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let K=l.detail.governance?.latestParentAuditReportPath||null,y=document.getElementById("detailReadParentAuditBtn");y&&K&&(y.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:K,mode:"preview",readOnly:!0}));let I=document.getElementById("detailApproveParentAuditBtn");I&&(I.onclick=()=>{(async()=>{if(await tt(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){I.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),x(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(A){x(`记录父单审计失败：${A.message}`),I.disabled=!1}}})()});let B=document.getElementById("detailReadPlanBtn");B&&L&&(B.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let H=document.getElementById("detailReadParentContextBtn"),U=l.detail.parentContext;H&&U?.sharedContextDocRelativePath&&(H.onclick=()=>a.onOpenDocument({taskId:U.parentTaskId,taskTitle:U.parentTitle,relativePath:U.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let X=document.getElementById("detailNewDocBtn");if(X&&(X.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),f&&(f.querySelectorAll("[data-ws-open]").forEach(O=>{O.onclick=()=>{let A=O.dataset.wsOpen||"",q=O.dataset.wsIstext==="1";A&&(q?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"preview",readOnly:!m,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,A).catch(r=>x(`下载失败：${r.message}`)))}}),f.querySelectorAll("[data-ws-preview]").forEach(O=>{O.onclick=()=>{let A=O.dataset.wsPreview||"";A&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"preview",readOnly:!m,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-edit]").forEach(O=>{O.onclick=()=>{let A=O.dataset.wsEdit||"";A&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-open-img]").forEach(O=>{O.onclick=()=>{let A=O.dataset.wsOpenImg||"",q=h.find(r=>r.relativePath===A);!A||!q||n.getTaskFileUrl(e.id,A,q.mimeType).then(r=>{let c={id:q.attachmentId||`file:${e.id}:${A}`,taskId:e.id,ownerKind:"Task",fileName:q.fileName,mimeType:q.mimeType,sizeBytes:q.sizeBytes,isImage:!0,storagePath:q.storagePath,relativePath:q.relativePath,createdAtUtc:q.updatedAtUtc,downloadUrl:r};fs(c,n,r)}).catch(r=>x(`预览图片失败：${r.message}`))}}),f.querySelectorAll("[data-ws-download]").forEach(O=>{O.onclick=()=>{let A=O.dataset.wsDownload||"";A&&n.downloadTaskFile(e.id,A).catch(q=>x(`下载失败：${q.message}`))}}),f.querySelectorAll("[data-ws-delete]").forEach(O=>{O.onclick=()=>{let A=O.dataset.wsDelete||"";A&&n.deleteTaskFile(e.id,A).then(()=>(x(`已删除文件：${A}`),a.onRefresh())).catch(q=>x(`删除失败：${q.message}`))}})),m&&f){let O=async b=>{if(b.length!==0)try{let E=await ms(b,n,{taskId:e.id,maxCount:50,currentCount:d.length});E.length>0&&(x(`已为工单 #${e.id} 添加 ${E.length} 个附件`),await a.onRefresh())}catch(E){x(`上传附件失败：${E.message}`)}};Mn(f,b=>{O(b)});let A=document.getElementById("detailAddImgBtn"),q=document.getElementById("detailAddFileBtn"),r=document.getElementById("detailAttImgInput"),c=document.getElementById("detailAttFileInput");A&&r&&(A.onclick=()=>{r.value="",r.click()},r.onchange=()=>{let b=r.files?Array.from(r.files):[];b.length>0&&O(b)}),q&&c&&(q.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let b=c.files?Array.from(c.files):[];b.length>0&&O(b)})}let Z=document.getElementById("actCreateSub");Z&&(Z.onclick=()=>a.onCreateSubtask(e.id));let w=document.getElementById("copySessionBtn");w&&(w.onclick=()=>vt(t,"已复制会话标识"));let D=document.getElementById("toggleArchivedSubsBtn");D&&(D.onclick=()=>{ks.has(e.id)?ks.delete(e.id):ks.add(e.id),ka(l,n,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(O=>{O.onclick=()=>a.onSelectTask(Number(O.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(O=>{O.onclick=A=>{A.stopPropagation(),a.onSelectTask(Number(O.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),x(`工单 #${e.id} 已发布`),await a.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),x(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),x(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),x(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),o("actApprove",async()=>{await n.approvePlan(e.id,!0),x(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}),o("actMerge",async()=>{let O=await n.submitForMerge(e.id,"人工手动触发交付",!0);O?.blockedByMissingTestVerification||O?.blockedByUnreadMessages?x(String(O.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):x(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),x(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let N=document.getElementById("wfRetryMode");N&&(N.onchange=()=>{Ks.set(e.id,N.value)}),o("actRetry",async()=>{let O=N?.value||Ks.get(e.id);await n.retryTask(e.id,O),x(`工单 #${e.id} 已重新激活${O?` (${O})`:""}`),await a.onRefresh()}),o("actWorkflowAbort",async()=>{await tt(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),x(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),o("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),x(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),o("actArchive",async()=>{let O=await n.archiveTask(e.id,!0,!1);x(O.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let O=await n.archiveTask(e.id,!0,!0);x(O.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let O=await n.archiveTask(e.id,!1,!1);x(O.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let O=await n.archiveTask(e.id,!1,!0);x(O.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),o("actCancel",async()=>{let O=document.getElementById("cancelPolicy").value,A=document.getElementById("cancelCleanWt").checked,q=await n.cancelTask(e.id,O,A),r=Array.isArray(q?.cancelled)?q.cancelled.length:Array.isArray(q?.cancelledIds)?q.cancelledIds.length:1;x(r>1?`工单 #${e.id} 及关联的 ${r-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),x("已全部标为已确认"),await a.onRefresh()})}function mr(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function fr(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=ds(e.lastPrecheckOutcome),l=e.lastPrecheckAtUtc?` · ${et(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">健康跳过 ${e.healthySkipCount||0} 次</span>
        </span>
        <span class="text-muted">最近检查${s(l||"：-")}</span>
      </div>
      ${i}
    </div>
  `}function gr(e,t,n){let a=n?.preview,l=Array.isArray(t?.executions)?t.executions:[],i=new Map;for(let d of l)i.set(d.stepId,d);let o=[];if(a?.nodes?.length)for(let d of a.nodes)o.push({id:d.id,label:d.label||d.id,kind:d.kind||"step",parallelBranchIds:d.parallelBranchIds});else{let d=new Set;for(let g of l)g.stepId.includes("/")&&d.has(g.stepId.split("/")[0])||d.has(g.stepId)||(d.add(g.stepId),o.push({id:g.stepId,label:g.stepId,kind:g.stepKind}));t?.run?.currentStepId&&!d.has(t.run.currentStepId)&&o.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(o.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let p=t?.run?.currentStepId||"",f=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${o.map((d,g)=>{let m=i.get(d.id),h=p===d.id,C=m?.status||"Pending";h&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?C="WaitingApproval":h&&f==="WaitingVerify"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingVerify")&&(C="WaitingVerify"):h&&f==="WaitingMerge"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingMerge")&&(C="WaitingMerge"):h&&(f==="Running"||e.status==="Running")&&(!m||m.status==="Pending"||m.status==="Running")&&(C="Running");let L=an(C),T=m&&(m.globalAttempt>1||m.loopIteration>0)?`<span class="wf-step-iter">#${m.globalAttempt}${m.loopIteration>0?`/L${m.loopIteration}`:""}</span>`:"",P="";if(d.kind.toLowerCase()==="parallel"){let $=d.parallelBranchIds?.length?d.parallelBranchIds:[...new Set(l.filter(S=>S.stepId.startsWith(`${d.id}/`)).map(S=>S.stepId))];$.length>0&&(P=`<span class="wf-step-iter">⑂${$.filter(j=>{let K=i.get(j);return K&&(K.status==="Completed"||K.status==="Done"||K.status==="Skipped")}).length}/${$.length}</span>`)}return`
      ${g>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${L.cls}${h?" is-current":""}" title="${s(`${d.id} (${d.kind}) · ${L.label}`)}">
        <span class="wf-step-icon">${L.icon}</span>
        <span class="wf-step-name">${s(d.label)}</span>
        <span class="wf-step-kind">${s(d.kind)}</span>
        ${P}
        ${T}
      </div>
    `}).join("")}</div>`}function hr(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",a=Array.isArray(e.executions)?e.executions:[],l=n?a.filter(o=>o.stepId.startsWith(`${n}/`)):[];return t.length===0&&l.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(o=>{let p=an(o.status);return`<span class="tag ${p.cls}" title="${s(`${o.compiledBranchId}${o.sessionId?` · 会话 ${o.sessionId}`:""}${o.error?` · ${o.error}`:""}`)}">${p.icon} ⑂ ${s(o.branchId)}${o.model?` (${s(o.model)})`:""}${o.sessionId?` · ${s(o.sessionId.slice(0,6))}`:""}</span>`}):l.map(o=>{let p=an(o.status),f=o.stepId.slice(n.length+1);return`<span class="tag ${p.cls}" title="${s(`${o.stepId} · ${p.label}`)}">${p.icon} ⑂ ${s(f)}${o.model?` (${s(o.model)})`:""}${o.verdict?` · ${s(o.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function vr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],l=Array.isArray(e.executions)?e.executions:[],i=n.map(([p,f])=>{let u=a.find(g=>g.loopKey===p||g.subflowDomainId===p||g.stepId===p),d=u?` / ${u.maxIterations} (超限→${u.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(p)}">🔁 ${s(p)}: ${f}${s(d)}</span>`});if(i.length===0&&l.length===0)return"";let o=l.slice(-12).reverse().map(p=>{let f=an(p.status),u=p.transitionEdgeKind?`边:${p.transitionEdgeKind}`:"",d=p.verdict?`结论:${p.verdict}`:"",g=p.nextStepId?`→ ${p.nextStepId}`:"",m=p.loopIteration>0?`循环#${p.loopIteration}`:`第${p.globalAttempt}次`,h=p.error||p.summary||"",C=p.endedAtUtc?pt(Math.max(0,(new Date(p.endedAtUtc).getTime()-new Date(p.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${f.cls}">${f.icon} ${s(p.stepId)}</span>
        <span class="tag">${s(p.stepKind)}</span>
        <span class="tag">${s(m)}</span>
        ${u?`<span class="tag tag-plan">${s(u)}</span>`:""}
        ${d?`<span class="tag">${s(d)}</span>`:""}
        ${g?`<span class="tag">${s(g)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(C)}</span>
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
  `}function $a(e,t,n,a,l){let i=document.getElementById("detailSlotHuman");if(!i)return;let o=e.detail.task;if(o.executionMode!=="Manual"){i.innerHTML="",In="";return}let p=i.querySelector("#humanCompleteSummary");p&&ys.set(o.id,p.value);let f=i.querySelector("#humanCompleteCommit");f&&bs.set(o.id,f.value);let u=i.querySelector("#humanAssistInstruction");u&&ws.set(o.id,u.value);let d=i.querySelector("#humanAssistAdapter");d&&_s.set(o.id,d.value);let m=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(b=>b.status!=="Done"&&b.status!=="Cancelled"),h=o.status==="Done"||o.status==="Cancelled",C=o.status==="Waiting"&&o.waitKind==="HumanAction",L=!h&&(C||o.status==="Failed"),T=Jn.has(o.id),P=a.adapters||[],$=JSON.stringify({id:o.id,status:o.status,waitKind:o.waitKind,desc:o.description,sessionId:o.sessionId||"",sessionTitle:o.sessionTitle||"",openHint:l||"",unmetIds:m.map(b=>b.taskId),assistExpanded:T,adapters:P.map(b=>`${b.name}:${b.isAvailable?1:0}`)});if($===In&&i.children.length>0)return;In=$;let S=o.description?.trim()?zn(o.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',j=ys.get(o.id)??"",K=bs.get(o.id)??"",y=ws.get(o.id)??"",I=_s.get(o.id)??"",B=[`<option value=""${I?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...P.map(b=>{let E=b.displayName||b.name;return`<option value="${s(b.name)}"${I===b.name?" selected":""}>${s(E)}（${b.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=C?"👤 已就绪 · 等待您人工处理并确认完成":o.status==="Blocked"?`⏳ 等待前置完成（${m.map(b=>`#${b.taskId}`).join("、")||"前置未就绪"}）`:o.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":o.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",U=o.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${s(o.sessionTitle||o.sessionId)}</strong></span>
        ${l?`<code style="font-size:11px;">${s(l)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",X=h?"":`
      <div class="human-workbench-card ${o.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${s(H)}</div>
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
        ${U}
        ${L?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${s(j)}</textarea>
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
                <select id="humanAssistAdapter">${B}</select>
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
  `;let Z=i.querySelector("#humanGuideMarkdownBody");Z&&Z.querySelectorAll("a.md-rel-link").forEach(b=>{b.onclick=E=>{E.preventDefault();let F=b.dataset.mdRelLink;F&&n.onOpenDocument({taskId:o.id,relativePath:F,readOnly:h||!!o.isArchived})}});let w=i.querySelector("#humanCompleteSummary");w&&(w.oninput=()=>ys.set(o.id,w.value));let D=i.querySelector("#humanCompleteCommit");D&&(D.oninput=()=>bs.set(o.id,D.value));let N=i.querySelector("#humanAssistInstruction");N&&(N.oninput=()=>ws.set(o.id,N.value));let O=i.querySelector("#humanAssistAdapter");O&&(O.onchange=()=>_s.set(o.id,O.value));let A=i.querySelector("#humanCopyAssistSessionBtn");A&&l&&(A.onclick=()=>vt(l,"已复制协助会话标识"));let q=i.querySelector("#humanAssistToggleBtn");q&&(q.onclick=()=>{Jn.has(o.id)?Jn.delete(o.id):Jn.add(o.id),$a(e,t,n,a,l)});let r=i.querySelector("#humanCompleteBtn");r&&(r.onclick=()=>{(async()=>{let b=(w?.value||"").trim()||"人工确认完成",E=(D?.value||"").trim()||void 0;r.disabled=!0,r.textContent="提交中...";try{await t.completeTask(o.id,b,E),ys.delete(o.id),bs.delete(o.id),Jn.delete(o.id),In="",x(`人工参与工单 #${o.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(F){x(`确认完成失败：${F.message}`),r.disabled=!1,r.textContent="✓ 确认完成并解锁下游"}})()});let c=i.querySelector("#humanAssistLaunchBtn");c&&(c.onclick=()=>{(async()=>{let b=(N?.value||"").trim()||void 0,E=(O?.value||"").trim()||void 0;c.disabled=!0,c.textContent="正在拉起会话...";try{let F=await t.launchAssistSession(o.id,{instruction:b,adapterName:E});ws.delete(o.id),In="",x(`已拉起 AI 协助会话：${F.sessionTitle||F.sessionId}（${F.adapterName}）`),await n.onRefresh()}catch(F){x(`拉起 AI 协助会话失败：${F.message}`),c.disabled=!1,c.textContent="🚀 立即拉起 AI 协助会话"}})()})}function Rn(e,t,n,a,l){let i=document.getElementById("detailSlotWorkflow");if(!i)return;let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId))){Gs(),i.innerHTML="",delete i.dataset.wfSig;return}let f=o.workflowRunId||"",u=f?Zt.get(f):void 0,d=f?xs.get(f):void 0,g=f?Zn.get(f):void 0,m=Array.isArray(u?.executions)?u.executions:[],h=o.workflowId?zs.get(o.workflowId):void 0,C=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",L=f?Hn(f,u):"",P=(L?gn.get(L):void 0)||u?.pendingApproval||null,$=L?hn.get(L):void 0,S=u?.maxTotalSteps||h?.preview?.maxTotalSteps||50,j=JSON.stringify({taskId:o.id,status:o.status,waitKind:o.waitKind,waitReason:o.waitReason,workflowId:o.workflowId,runId:f,runStatus:u?.run?.status,currentStepId:u?.run?.currentStepId,currentExecutionId:u?.run?.currentExecutionId,currentRound:u?.run?.currentRound,budgetExceeded:u?.run?.budgetExceededTriggered,activeBranches:u?.run?.activeParallelBranches?.map(w=>`${w.branchId}:${w.status}:${w.sessionId||""}`),totalSteps:u?.run?.totalStepsExecuted,maxSteps:S,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!h?.preview?.nodes?.length,approvalStep:P?.stepId,approvalNonce:P?.approvalNonce||"",requireNoteOnReject:!!P?.requireNoteOnReject,approvalErr:$,analyticsRounds:d?.rounds?.length??-1,analyticsTokens:d?`${d.totalInputTokens}:${d.totalOutputTokens}:${d.totalCachedTokens}:${d.totalEstimatedCostUsd}`:"",analyticsErr:g||"",viewMode:js});if(i.dataset.wfSig===j)return;let K=document.getElementById("wfApprovalNote");K&&f&&vs.set(f,K.value),Gs(),i.dataset.wfSig=j;let y="";if(C&&f){let w=P?.approvalNonce||"",D=P?.prompt||o.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",N=vs.get(f)||"";y=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(P?.stepId||u?.run?.currentStepId||"approval")}</span>
            ${P?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(D)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${P?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(N)}</textarea>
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
    `}let I=u?.run?.totalStepsExecuted??0,B=u?.run?.status||(o.workflowRunId?"加载中…":"待启动"),H=u?.run?.currentRound??(d?.rounds?.length||0),U=!!h?.preview?.nodes?.length,X=U&&js==="graph",Z=f?Ds(d,{loading:!d&&!g,error:g,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:u?.run?.budgetExceededTriggered}):"";if(i.innerHTML=`
    ${y}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(o.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(B)}</strong>
            · 步数 ${I}/${S}
            ${H>0?` · 轮次 <strong>R${H}</strong>`:""}
            ${u?.run?.currentStepId?` · 当前 <code>${s(u.run.currentStepId)}</code>`:""}
          </span>
          ${U?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${X?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${X?'<div id="detailWfGraphHost"></div>':gr(o,u,h)}
      ${hr(u)}
      ${vr(u,h)}
      ${Z}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{js=js==="graph"?"strip":"graph",delete i.dataset.wfSig,Rn(e,t,n,a,l)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{f&&(Ms.delete(f),Zn.delete(f),t.getWorkflowAnalytics({runId:f,includeRounds:!0}).then(w=>{xs.set(f,w),Ms.set(f,Date.now()),pn===o.id&&(delete i.dataset.wfSig,Rn(e,t,n,a,l))}).catch(w=>{Zn.set(f,w.message),pn===o.id&&(delete i.dataset.wfSig,Rn(e,t,n,a,l))}))}),X&&h?.preview){let w=document.getElementById("detailWfGraphHost");w&&($s=Yn(w,{mode:"runtime",direction:"LR",readOnly:!0}),$s.render(An(h.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:u?.run,executions:m,currentPrompt:u?.currentPrompt,isApprovalWait:C,onOpenArtifact:D=>{n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:D,mode:"preview"})}}}))}if(C&&f){let w=document.getElementById("wfApprovalNote");w&&(w.oninput=()=>{vs.set(f,w.value)});let D=()=>{Ss(f);let r=Hn(f,Zt.get(f));t.getWorkflowApproval(f).then(c=>{gn.set(r,c),hn.delete(r);try{Rn(e,t,n,a,l)}catch(b){x(`刷新工作流视图失败：${b.message}`)}}).catch(c=>{hn.set(r,c.message);try{Rn(e,t,n,a,l)}catch{}})},N=document.getElementById("actWfRefreshApproval");N&&(N.onclick=D);let O=async r=>{let c=document.getElementById("actWfApprove"),b=document.getElementById("actWfReject");try{let E=Zt.get(f),F=Hn(f,E),v=gn.get(F)||E?.pendingApproval,R=v?.approvalNonce;if(!R){x("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let M=document.getElementById("wfApprovalNote"),Y=M?.value.trim()||void 0;if(!r&&v?.requireNoteOnReject&&!Y){x("该审批步骤要求驳回时必须填写原因说明"),M?.focus();return}c&&(c.disabled=!0),b&&(b.disabled=!0),await t.resolveWorkflowApproval(f,{approved:r,approvalNonce:R,note:Y}),vs.delete(f),Ss(f),Ts.delete(f),x(r?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(E){x(`工作流审批操作失败：${E.message}`),Ss(f),Ts.delete(f),D(),c&&(c.disabled=!1),b&&(b.disabled=!1)}},A=document.getElementById("actWfApprove");A&&(A.onclick=()=>{O(!0)});let q=document.getElementById("actWfReject");q&&(q.onclick=()=>{O(!1)})}}async function yr(e,t,n,a,l){let i=e.detail.task;if(!(i.executionMode==="Workflow"||!!(i.workflowId||i.workflowRunId)))return;let p=[];if(i.workflowId&&!zs.has(i.workflowId)){let u=`preview:${i.workflowId}`;Xt.has(u)||(Xt.add(u),p.push(t.validateWorkflow(i.workflowId).then(d=>(zs.set(i.workflowId,d),!0)).catch(()=>!1).finally(()=>{Xt.delete(u)})))}let f=!1;if(i.workflowRunId){let u=i.workflowRunId,d=Zt.get(u),g=Ts.get(u)||0,m=["Done","Cancelled"].includes(i.status);if(!d||!m&&Date.now()-g>3e3){let $=`run:${u}`;Xt.has($)||(Xt.add($),Ts.set(u,Date.now()),p.push(t.getWorkflowRun(u).then(S=>{if(!S?.run)return!1;if(Zt.set(u,S),S.run.status!=="WaitingApproval"&&!S.run.waitingApproval)Ss(u);else if(S.pendingApproval?.approvalNonce){let j=Hn(u,S);gn.set(j,S.pendingApproval),hn.delete(j)}return f=!0,!0}).catch(()=>!1).finally(()=>{Xt.delete($)})))}let C=xs.get(u),L=Ms.get(u)||0;if(!C||!m&&Date.now()-L>5e3){let $=`analytics:${u}`;Xt.has($)||(Xt.add($),Ms.set(u,Date.now()),p.push(t.getWorkflowAnalytics({runId:u,includeRounds:!0}).then(S=>(xs.set(u,S),Zn.delete(u),!0)).catch(S=>(Zn.set(u,S.message),!0)).finally(()=>{Xt.delete($)})))}if(i.status==="Waiting"&&i.waitKind==="WorkflowApproval"){let $=Zt.get(u),S=Hn(u,$),j=!!($?.pendingApproval?.approvalNonce||gn.get(S)?.approvalNonce),K=`approval:${S}`;!j&&!Xt.has(K)&&(Xt.add(K),p.push(t.getWorkflowApproval(u).then(y=>{let I=Hn(u,Zt.get(u));return gn.set(I,y),hn.delete(I),!0}).catch(y=>{let I=Hn(u,Zt.get(u));return hn.set(I,y.message),!0}).finally(()=>{Xt.delete(K)})))}else Ss(u)}if(p.length!==0)try{let u=await Promise.all(p);if(pn!==i.id)return;u.some(Boolean)&&(f?ka(e,t,n,a,l):($a(e,t,n,a,l),Rn(e,t,n,a,l)))}catch(u){x(`同步工作流详情失败：${u.message}`)}}var Qs=`# 改动总结（Walkthrough）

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
`,Mo=`# 实现方案（Plan）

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
`;function Io(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),l=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),o=document.getElementById("docModePreviewBtn"),p=document.getElementById("docModeEditBtn"),f=document.getElementById("docInsertWtTplBtn"),u=document.getElementById("docInsertImgBtn"),d=document.getElementById("docInsertImgInput"),g=document.getElementById("docMarkPlanCb"),m=document.getElementById("docMarkWtCb"),h=document.getElementById("docRoleFlagsWrap"),C=document.getElementById("docPreviewPane"),L=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),P=document.getElementById("docSaveBtn"),$=document.getElementById("docCopyPathBtn"),S=document.getElementById("docDownloadBtn"),j=document.getElementById("closeDocViewerBtn"),K=0,y="",I=null,B="preview",H=!1,U=!1,X="",Z="",w,D=()=>t.classList.contains("hidden")||H||B!=="edit"?!1:T.value!==Z||l.value.trim()!==X,N=async(v,R)=>{if(i)try{let Y=((await e.listTaskFiles(v)).files||[]).filter(te=>te.isText||te.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',...Y.map(te=>`<option value="${s(te.relativePath)}">${s(te.relativePath)}</option>`)].join(""),R&&Y.some(te=>te.relativePath.toLowerCase()===R.toLowerCase())){let te=Y.find(W=>W.relativePath.toLowerCase()===R.toLowerCase());i.value=te?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},O=(v,R)=>{v.querySelectorAll("img[data-md-rel-img]").forEach(M=>{let Y=M.dataset.mdRelImg||"";Y&&e.getTaskFileUrl(R,Y).then(te=>{M.src=te,M.style.cursor="zoom-in",M.onclick=()=>{let W={id:`file:${R}:${Y}`,ownerKind:"Task",fileName:Y.split("/").pop()||Y,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:Y,createdAtUtc:"",downloadUrl:te};fs(W,e,te)}}).catch(()=>{M.alt=`[图片未找到: ${Y}]`})}),v.querySelectorAll("a[data-md-rel-link]").forEach(M=>{M.onclick=Y=>{Y.preventDefault();let te=M.dataset.mdRelLink||"";if(!te)return;let W=te.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(W)?E({taskId:R,taskTitle:y,relativePath:te,mode:"preview",readOnly:H,onSaved:w}):e.downloadTaskFile(R,te).catch(ae=>x(`下载失败：${ae.message}`))}})},A=()=>{let v=(l.value||I?.relativePath||"").trim(),R=T.value;!v||/\.(md|markdown)$/i.test(v)?(C.innerHTML=R.trim()?`<article class="md-body">${zn(R,{currentRelativePath:v})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',O(C,K)):C.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(v)}</span></div><pre><code>${s(R)}</code></pre></div>`},q=()=>{let v=!H;p.classList.toggle("hidden",!v),P.classList.toggle("hidden",!v||B!=="edit"),f.classList.toggle("hidden",!v||B!=="edit"),u.classList.toggle("hidden",!v||B!=="edit"),h.classList.toggle("hidden",!v||B!=="edit"),o.classList.toggle("active",B==="preview"),p.classList.toggle("active",B==="edit"),l.readOnly=!v||!U&&B==="preview",B==="preview"?(C.classList.remove("hidden"),L.classList.add("hidden"),A()):(C.classList.add("hidden"),L.classList.remove("hidden"),T.focus())},r=v=>{let R=T.selectionStart??T.value.length,M=T.selectionEnd??T.value.length,Y=T.value.slice(0,R),te=T.value.slice(M);T.value=`${Y}${v}${te}`;let W=R+v.length;T.selectionStart=W,T.selectionEnd=W,T.focus()},c=async v=>{if(!K||H||v.length===0)return;let R=(l.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let M of v)try{let Y=(M.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),te=R?`${R}/assets/${Y}`:`assets/${Y}`,W=await e.uploadAttachment(M,{taskId:K,relativePath:te,overwrite:!0}),J=W.relativePath||te,ae=R&&J.startsWith(`${R}/`)?`./${J.slice(R.length+1)}`:`./${J}`,z=W.isImage?`
![${W.fileName}](${ae})
`:`
[${W.fileName}](${ae})
`;r(z),x(`已写入工单空间并插入相对路径：${J}`)}catch(Y){x(`上传资源失败：${Y.message}`)}},b=async()=>{let v=l.value.trim();if(!v){x("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),l.focus();return}P.disabled=!0;try{let R=await e.writeTaskTextFile(K,v,{content:T.value,markAsPlan:g.checked,markAsWalkthrough:m.checked});I=R.file,U=!1,l.value=R.file.relativePath,X=R.file.relativePath,Z=T.value,a.textContent=R.file.storagePath,x(`已保存 ${R.file.relativePath}`),N(K,R.file.relativePath),w&&await w(),B="preview",q()}catch(R){x(`保存文档失败：${R.message}`)}finally{P.disabled=!1}},E=async v=>{try{if(K=v.taskId,y=v.taskTitle,H=!!v.readOnly,w=v.onSaved,I=null,n.textContent=`工单 #${v.taskId} 文档工作台 · ${v.taskTitle}`,g.checked=!!v.defaultMarkAsPlan,m.checked=!!v.defaultMarkAsWalkthrough,N(v.taskId,v.relativePath),v.relativePath){l.value=v.relativePath,a.textContent="加载中...",C.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Ke("docViewerModal");try{let R=await e.readTaskTextFile(v.taskId,v.relativePath);if(!R?.file)throw new Error("文档元数据缺失");I=R.file,U=!1,l.value=R.file.relativePath,a.textContent=R.file.storagePath,T.value=R.content??"",X=R.file.relativePath,Z=R.content??"",g.checked=v.defaultMarkAsPlan||R.file.role==="plan",m.checked=v.defaultMarkAsWalkthrough||R.file.role==="walkthrough",B=H?"preview":v.mode||"preview"}catch(R){!H&&v.mode==="edit"?(U=!0,T.value=v.initialTemplate==="walkthrough"?Qs:v.initialTemplate==="plan"?Mo:"",X=l.value.trim(),Z=T.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",B="edit"):(C.innerHTML=`<div class="banner banner-err">读取文档失败：${s(R.message)}</div>`,B="preview")}}else U=!0,l.value=v.initialTemplate==="walkthrough"?"walkthrough.md":v.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=v.initialTemplate==="walkthrough"?Qs:v.initialTemplate==="plan"?Mo:`# 文档标题

`,X=l.value.trim(),Z=T.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",B=H?"preview":"edit",Ke("docViewerModal");q()}catch(R){x(`打开文档失败：${R.message}`)}},F=()=>{Fe("docViewerModal")};return Ye({id:"docViewerModal",onClose:F,hasUnsavedChanges:D,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let v=i.value;if(!(!v||!K)){if(D()){x("当前文档有未保存修改，请先保存后再切换文件"),i.value=I?.relativePath||"";return}E({taskId:K,taskTitle:y,relativePath:v,mode:"preview",readOnly:H,onSaved:w})}}),o.onclick=()=>{B="preview",q()},p.onclick=()=>{H||(B="edit",q())},f.onclick=()=>{T.value.trim()&&!T.value.includes("## 一、核心结论")?r(`

${Qs}`):T.value.trim()||(T.value=Qs),m.checked=!0,l.value.trim()||(l.value="walkthrough.md")},u.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let v=d.files?Array.from(d.files):[];v.length>0&&c(v)},Mn(T,v=>{c(v)}),T.addEventListener("paste",v=>{let R=Kn(v.clipboardData);R.length>0&&(v.preventDefault(),c(R))}),T.addEventListener("keydown",v=>{(v.ctrlKey||v.metaKey)&&v.key.toLowerCase()==="s"&&(v.preventDefault(),!H&&B==="edit"&&b())}),P.onclick=()=>{b()},$.onclick=()=>{let v=I?.storagePath||l.value.trim();v&&vt(v,"已复制文档路径")},S.onclick=()=>{let v=I?.relativePath||l.value.trim();!v||!K||e.downloadTaskFile(K,v).catch(R=>x(`下载失败：${R.message}`))},j.onclick=F,{openDocument:E,close:F}}var Bo=null;function Po(){Bo===null&&(Bo=window.setInterval(Dn,1e3))}function Dn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let l=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",p=Number(t.dataset.liveEstMs||0);if(p>0){let f=p/1e3,u=Math.max(0,f-l);l>f*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${pt(l)} · 高于平时(~${pt(f)})${o}`):u>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${pt(l)} · 约剩 ${pt(u)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${pt(l)} · 即将完成${o}`)}else t.textContent=`${i}${pt(l)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),l=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let p=Math.min(.95,Math.max(.08,(e-o)/a)),f=Math.min(97,Math.max(4,Math.round(l+i*p)));t.style.width=`${f}%`})}function Eo(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),l=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),o=document.getElementById("logLevelSelect"),p=document.getElementById("logTaskIdInput"),f=document.getElementById("logSearchInput"),u=document.getElementById("logAutoRefreshCb"),d=document.getElementById("logRefreshLiveBtn"),g=document.getElementById("logLiveMeta"),m=document.getElementById("logLiveList"),h=document.getElementById("logFileKindSelect"),C=document.getElementById("logFileSelect"),L=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),P=document.getElementById("logCopyPathBtn"),$=document.getElementById("logFileMeta"),S=document.getElementById("logFileContent"),j=document.getElementById("closeLogViewerBtn"),K="live",y=null,I=[],B="",H=()=>{y!==null&&(window.clearInterval(y),y=null)},U=()=>{H(),!t.classList.contains("hidden")&&K==="live"&&u.checked&&(y=window.setInterval(()=>{w()},3e3))},X=r=>{K=r,n.classList.toggle("active",r==="live"),a.classList.toggle("active",r==="files"),l.classList.toggle("hidden",r!=="live"),i.classList.toggle("hidden",r!=="files"),U()},Z=r=>{if(r.length===0){m.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let c=[...r].reverse();m.innerHTML=c.map(b=>{let E=(b.level||"Information").toLowerCase(),F=E==="error"||E==="critical"?"log-lvl-err":E==="warning"?"log-lvl-warn":E==="debug"||E==="trace"?"log-lvl-dbg":"log-lvl-inf",v=(b.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${F}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(et(b.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(b.level)}</span>
            <span class="mono text-muted" title="${s(b.category)}">${s(v)}</span>
            ${b.taskId?`<span class="tag tag-parent">#${b.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(b.message)}</div>
          ${b.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(b.exception)}</pre></details>`:""}
        </div>
      `}).join("")},w=async()=>{try{let r=p.value.trim().replace(/^#/,""),c=r&&/^\d+$/.test(r)?Number(r):void 0,b=await e.queryLogs({level:o.value||void 0,search:f.value.trim()||void 0,taskId:c,limit:300});g.textContent=`共 ${b.count} 条 · 服务端日志目录：${b.logsDirectory}`,Z(b.entries||[])}catch(r){g.textContent=`读取日志失败：${r.message}`}},D=async(r,c)=>{try{let b=h.value||"all",E=await e.listLogFiles(b);if(I=E.files||[],I.length===0){C.innerHTML='<option value="">（暂无日志文件）</option>',$.textContent=`服务端目录：${E.logsDirectory} · 测试日志目录：${E.testLogsDirectory}`,S.textContent="暂无可查看的日志文件。";return}if(C.innerHTML=I.map(F=>{let v=(F.sizeBytes/1024).toFixed(1),R=F.kind==="test"?"[测试]":"[服务]",M=`${F.kind}::${F.fileName}`;return`<option value="${s(M)}">${s(R)} ${s(F.fileName)} (${v} KB)</option>`}).join(""),r&&c){let F=`${r}::${c}`,v=I.find(R=>`${R.kind}::${R.fileName}`.toLowerCase()===F.toLowerCase());v&&(C.value=`${v.kind}::${v.fileName}`)}await N()}catch(b){$.textContent=`加载日志文件列表失败：${b.message}`}},N=async()=>{let r=C.value;if(!r||!r.includes("::"))return;let[c,b]=r.split("::"),E=Number(L.value)||400;S.textContent="正在读取日志...";try{let F=await e.readLogFileTail(c==="test"?"test":"server",b,E);B=F.file.fullPath,$.textContent=`${F.file.fullPath} · 共 ${F.totalLines} 行${F.truncated?`（仅展示最后 ${E} 行）`:""}`,S.textContent=F.content||"（日志文件为空）",S.scrollTop=S.scrollHeight}catch(F){S.textContent=`读取日志文件失败：${F.message}`}},O=async r=>{p.value=r?String(r):"",Ke("logViewerModal"),X("live"),await w()},A=async(r,c)=>{h.value=r,Ke("logViewerModal"),X("files"),await D(r,c)},q=()=>{H(),Fe("logViewerModal")};return Ye({id:"logViewerModal",onClose:q}),n.onclick=()=>{X("live"),w()},a.onclick=()=>{X("files"),D()},o.onchange=()=>{w()},d.onclick=()=>{w()},u.onchange=U,f.addEventListener("keydown",r=>{r.key==="Enter"&&w()}),p.addEventListener("keydown",r=>{r.key==="Enter"&&w()}),h.onchange=()=>{D()},C.onchange=()=>{N()},L.onchange=()=>{N()},T.onclick=()=>{N()},P.onclick=()=>{B?vt(B,"已复制日志路径"):x("当前没有选中的日志文件")},j.onclick=q,{openLiveLogs:O,openLogFile:A,close:q}}function Co(e,t,n){let a=document.getElementById("maintModal"),l=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),o=document.getElementById("maintOpenTierConfigBtn"),p=document.getElementById("maintModelList"),f=document.getElementById("maintModelForm"),u=document.getElementById("maintModelId"),d=document.getElementById("maintModelName"),g=document.getElementById("maintModelDesc"),m=document.getElementById("maintWorktreeList"),h=document.getElementById("scanWorktreesBtn"),C=document.getElementById("cleanAllWorktreesBtn"),L=document.getElementById("cleanDeleteBranches"),T=null,P=[],$=()=>{if(!T)return;let K=l.value||wt(T),y=T.adapters?.find(B=>B.name===K);if(i){let B=!!y?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!B)}let I=T.modelsByAdapter?.[K]||[];p.innerHTML=I.length>0?I.map(B=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(B.displayName)}</strong>
              <span class="tag mono">${s(B.modelId)}</span>
              <span class="tag">${s(B.source)}</span>
              ${B.description?`<span class="task-id">${s(B.description)}</span>`:""}
            </div>
            ${B.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(B.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',p.querySelectorAll("[data-del-model]").forEach(B=>{B.onclick=()=>{let H=B.dataset.delModel;(async()=>{try{await e.deleteModel(K,H),x(`已移除自定义模型 ${H}`),await t()}catch(U){x(`删除失败：${U.message}`)}})()}})},S=()=>{if(P.length===0){m.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}m.innerHTML=P.map((K,y)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(K.worktreePath)}</div>
          <div class="task-id">${s(K.branchName||"(无分支)")} · ${s(K.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${y}">清理</button>
      </div>
    `).join(""),m.querySelectorAll("[data-clean-idx]").forEach(K=>{K.onclick=()=>{let y=P[Number(K.dataset.cleanIdx)];y&&(async()=>{try{let I=await e.cleanupOrphanWorktrees([y.worktreePath],L.checked);x(`已清理 ${I.cleaned} 个工作树`),await j()}catch(I){x(`清理失败：${I.message}`)}})()}})},j=async()=>{m.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let K=await e.listOrphanWorktrees();P=Array.isArray(K)?K:[],S()}catch(K){m.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(K.message)}</div>`}};return Ye({id:"maintModal",onClose:()=>Fe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Fe("maintModal"),l.onchange=$,i&&(i.onclick=()=>{let K=l.value||wt(T);K&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let y=await e.refreshAdapterModels(K);x(`已刷新 ${K} 模型列表（${(y.models||[]).length} 个）`),await t()}catch(y){x(`刷新模型失败：${y.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),o&&n&&(o.onclick=()=>{Fe("maintModal"),n()}),h.onclick=()=>{j()},C.onclick=()=>{(async()=>{try{let K=await e.cleanupOrphanWorktrees([],L.checked);x(`共清理 ${K.cleaned} 个残留工作树`),await j()}catch(K){x(`批量清理失败：${K.message}`)}})()},f.addEventListener("submit",K=>{K.preventDefault(),(async()=>{try{let y=l.value||wt(T);await e.saveModel(y,u.value.trim(),d.value.trim(),g.value.trim()),f.reset(),x("模型选项已保存"),await t()}catch(y){x(`保存失败：${y.message}`)}})()}),{open(K){T=K;let y=wt(K);l.innerHTML=(K.adapters||[]).map(I=>`<option value="${s(I.name)}" ${I.name===y?"selected":""}>${s(I.displayName||I.name)}</option>`).join(""),$(),Ke("maintModal"),j()},refresh(K){T=K,a.classList.contains("hidden")||$()}}}var br=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],vn=null,es=!1,yn=null,ts=!1;function wr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((o,p)=>o-p),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let l=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return l.filter(o=>n.includes(o)).map(o=>i[o]).join("、")}function kr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ht(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let l=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${l} · ${i}`);let o=Array.isArray(e?.presets)?e.presets:[],p=Array.isArray(e?.rules)?e.rules:[],f=Array.isArray(e?.recentEvents)?e.recentEvents:[],u=vn&&o.find(w=>w.id===vn)||null,d=yn&&p.find(w=>w.id===yn)||null,g=o.length>0?o.map(w=>{let D=e.activePresetId===w.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${D?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(w.name)}</strong>
                ${D?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${w.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(w.description)}</div>`:""}
              <div class="card-meta">${kr(w)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(w.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(w.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(w.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',m=new Map(o.map(w=>[w.id,w])),h=p.length>0?p.map(w=>{let D=m.get(w.presetId),N=w.timeOfDay==="00:00"?"00:00 (午夜/24:00)":w.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${w.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(N)}</span>
                <span class="tag">${s(wr(w.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(D?D.name:w.presetId)}</strong>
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
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',C=f.length>0?f.slice(0,10).map(w=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${w.triggerSource==="schedule"?"tag-branch":""}">${w.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(w.presetName)}</strong>
            <span class="text-muted"> · ${s(w.summary)}</span>
            ${w.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(w.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${et(w.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',L=u?.dispatchPaused===!0?"pause":u?.dispatchPaused===!1?"resume":"keep",T=u?.suspendActiveSessions===!0?"suspend":u?.suspendActiveSessions===!1?"resume":"keep",P=es?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${u?`编辑预设：${s(u.name)}`:"新增性能预设"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>预设名称 *</span>
          <input id="perfPresetName" type="text" value="${s(u?.name||"")}" placeholder="如：夜间静音 75% / 白天满负荷" required />
        </label>
        <label class="field">
          <span>派发工单动作</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${L==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${L==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${L==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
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
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${u?.maxCpuPerformancePercent??""}" placeholder="如 75 或 100" />
        </label>
        <label class="field">
          <span>测试 CPU 核心数（0=满核，留空=不变）</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${u?.testMaxCpuCores??""}" placeholder="如 8 或 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI 会话并发槽（1~32，可选）</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${u?.maxConcurrency??""}" placeholder="留空保持不变" />
        </label>
        <label class="field">
          <span>测试并发数（1~16，可选）</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${u?.maxConcurrentTestRuns??""}" placeholder="留空保持不变" />
        </label>
      </div>
      <label class="field">
        <span>说明备注（可选）</span>
        <input id="perfPresetDesc" type="text" value="${s(u?.description||"")}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  `:"",$=d?.daysOfWeek||[1,2,3,4,5],S=ts?`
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
            ${o.map(w=>`<option value="${s(w.id)}" ${d?.presetId===w.id?"selected":""}>${s(w.name)}</option>`).join("")}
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
          ${br.map(w=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${w.value}" ${$.includes(w.value)?"checked":""} />
              <span>${w.label}</span>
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
        <span class="tag">当前最大 CPU：${s(l)}</span>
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
      ${P}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${o.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${h}
      ${S}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${C}
    </div>
  `;let j=n.querySelector("#perfPlanGlobalEnabled");j&&(j.onchange=()=>{t.onSetEnabled(j.checked).then(w=>{t.onShowToast(w.enabled?"已启用自动性能计划":"已暂停自动性能计划"),Ht(w,t)}).catch(w=>t.onShowToast(`切换失败：${w.message}`))});let K=n.querySelector("#perfApplyTemplateBtn");K&&(K.onclick=async()=>{try{let w=o.length>0||p.length>0,D=!1;if(w){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;D=!1}let N=await t.onApplyTemplate(D);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),Ht(N,t)}catch(w){t.onShowToast(`载入模板失败：${w.message}`)}});let y=n.querySelector("#perfAddPresetBtn");y&&(y.onclick=()=>{vn=null,es=!0,Ht(e,t)});let I=n.querySelector("#perfCancelPresetFormBtn");I&&(I.onclick=()=>{vn=null,es=!1,Ht(e,t)});let B=n.querySelector("#perfPresetForm");B&&(B.onsubmit=async w=>{w.preventDefault();let D=(n.querySelector("#perfPresetName")?.value||"").trim(),N=(n.querySelector("#perfPresetDesc")?.value||"").trim(),O=n.querySelector("#perfPresetDispatch")?.value||"keep",A=n.querySelector("#perfPresetSessions")?.value||"keep",q=(n.querySelector("#perfPresetCpu")?.value||"").trim(),r=(n.querySelector("#perfPresetCores")?.value||"").trim(),c=(n.querySelector("#perfPresetConc")?.value||"").trim(),b=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),E={id:vn||"",name:D,description:N,dispatchPaused:O==="pause"?!0:O==="resume"?!1:null,suspendActiveSessions:A==="suspend"?!0:A==="resume"?!1:null,maxCpuPerformancePercent:q!==""?Number(q):null,testMaxCpuCores:r!==""?Number(r):null,maxConcurrency:c!==""?Number(c):null,maxConcurrentTestRuns:b!==""?Number(b):null};try{let F=await t.onSavePreset(E);vn=null,es=!1,t.onShowToast(`已保存性能预设「${D}」`),Ht(F,t)}catch(F){t.onShowToast(`保存预设失败：${F.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(w=>{w.onclick=async()=>{let D=w.dataset.presetId||"";w.disabled=!0;try{let N=await t.onApplyPreset(D,!1);t.onShowToast(N.record.succeeded?`已应用预设「${N.record.presetName}」：${N.record.summary}`:`预设「${N.record.presetName}」部分失败：${N.record.errorMessage||N.record.summary}`),Ht(N.snapshot,t)}catch(N){t.onShowToast(`应用预设失败：${N.message}`)}finally{w.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(w=>{w.onclick=()=>{vn=w.dataset.presetId||null,es=!0,Ht(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(w=>{w.onclick=async()=>{try{let D=w.dataset.presetId||"",N=o.find(q=>q.id===D);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${N?.name||D}」吗？`,"删除",!0))return;let A=await t.onDeletePreset(D);vn===D&&(vn=null,es=!1),t.onShowToast("已删除性能预设"),Ht(A,t)}catch(D){t.onShowToast(`删除失败：${D.message}`)}}});let H=n.querySelector("#perfAddRuleBtn");H&&(H.onclick=()=>{yn=null,ts=!0,Ht(e,t)});let U=n.querySelector("#perfCancelRuleFormBtn");U&&(U.onclick=()=>{yn=null,ts=!1,Ht(e,t)});let X=w=>{n.querySelectorAll(".perf-rule-day-cb").forEach(D=>{D.checked=w.includes(Number(D.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>X([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>X([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>X([0,6]));let Z=n.querySelector("#perfRuleForm");Z&&(Z.onsubmit=async w=>{w.preventDefault();let D=(n.querySelector("#perfRuleTime")?.value||"").trim(),N=n.querySelector("#perfRulePreset")?.value||"",O=(n.querySelector("#perfRuleName")?.value||"").trim(),A=n.querySelector("#perfRuleNotify")?.checked??!0,q=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(r=>r.checked).map(r=>Number(r.value));try{let r=await t.onSaveRule({id:yn||"",name:O,enabled:d?.enabled??!0,presetId:N,daysOfWeek:q,timeOfDay:D,notifyOnTrigger:A});yn=null,ts=!1,t.onShowToast("已保存定时计划规则"),Ht(r,t)}catch(r){t.onShowToast(`保存规则失败：${r.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(w=>{w.onclick=async()=>{let D=w.dataset.ruleId||"",N=w.dataset.nextEnabled==="1";try{let O=await t.onToggleRule(D,N);t.onShowToast(N?"已启用定时规则":"已停用定时规则"),Ht(O,t)}catch(O){t.onShowToast(`操作失败：${O.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(w=>{w.onclick=()=>{yn=w.dataset.ruleId||null,ts=!0,Ht(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(w=>{w.onclick=async()=>{let D=w.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let O=await t.onDeleteRule(D);yn===D&&(yn=null,ts=!1),t.onShowToast("已删除定时规则"),Ht(O,t)}catch(O){t.onShowToast(`删除失败：${O.message}`)}}})}function Lo(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,o)=>{let p=i.name===t?1:0,f=o.name===t?1:0;if(p!==f)return f-p;let u=i.isAvailable?1:0,d=o.isAvailable?1:0;return u!==d?d-u:i.name.localeCompare(o.name)}).map(i=>{let o=i.displayName?.trim()||i.name,p=!!(t&&i.name===t),f=!!i.capabilities?.supportsLiveProbe,u=!!i.capabilities?.supportsDynamicModelSync,d=!!i.capabilities?.supportsConnectionConfig,g=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(i.transportKind)}</span>`:"",m=p?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",h=f||u||d?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${f?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(i.name)}" title="探活检查 ${s(o)} 连接状态">探活</button>`:""}
           ${u?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(i.name)}" title="刷新并同步 ${s(o)} 可用模型列表">刷新模型</button>`:""}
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
    `}).join("")}</div>`}function Ao(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function $r(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Sr(e){return`pwsh -File "${e}"`}function Tr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function Ro(e,t,n="auto"){let a=t.getBoundingClientRect(),l=window.innerWidth,i=window.innerHeight,o=10;e.style.left="0px",e.style.right="auto";let p=e.offsetWidth||320,f=e.offsetHeight||0,d=n==="left"||n==="auto"&&a.left+a.width/2<l/2?a.left:a.right-p,g=Math.max(o,l-p-o),m=Math.max(o,Math.min(d,g));e.style.left=`${Math.round(m)}px`,e.style.right="auto";let h=a.bottom+6,C=h;if(f>0&&h+f>i-o&&a.top-f-6>=o)C=a.top-f-6;else{let L=f>0?Math.min(f,i-o*2):Math.min(200,i-o*2),T=Math.max(o,i-L-o);C=Math.max(o,Math.min(h,T))}e.style.top=`${Math.round(C)}px`}function Sa(e,t,n){let a=t.mergeQueue,l=t.testQueue,i=a?.active,o=a?.queued||[],p=l?.running||[],f=l?.queued||[],u=l?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,d=!!(t.snapshot?.queuesPaused||a?.queuesPaused||l?.queuesPaused),g=!!t.snapshot?.hibernateActive,m=i?p.find(B=>B.taskId===i.taskId&&B.kind==="MergeVerify"):void 0,h=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${s(i.taskTitle)}</strong></span>
         </div>
         ${Os(i,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',C=o.length>0?o.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${B.queuePosition}</strong> <span class="task-key task-key-sm">#${B.taskId}</span> ${s(B.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${B.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${B.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${B.estimatedWaitMs?`<span class="text-muted">预计等 ~${ct(B.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${B.priority}</span>
          </div>
        </div>
      `).join(""):"",L=p.length>0?p.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${B.taskId}</span> <strong>${s(B.taskTitle)}</strong></span>
          </div>
          ${hs(B,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',T=f.length>0?f.map(B=>`
        <div class="queue-entry" data-pop-task="${B.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${B.queuePosition} 位</strong> <span class="task-key task-key-sm">#${B.taskId}</span> ${s(B.taskTitle)}</span>
            <span class="test-progress-meta">${B.estimatedRemainingMs?`约等 ~${ct(B.estimatedRemainingMs)}`:s(B.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",P=d&&!g?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",$=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",S=(l?.diagnostics||[]).filter(B=>B.severity==="Warning"||B.severity==="Error"),j=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${S.length} 项测试效能告警：${s(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${p.length}/${u}</span>
        <button type="button" class="btn btn-xs ${d?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${g?"disabled":""}>${d?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${P}
    ${$}
    ${j}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${h}
        ${C?`<div class="text-muted" style="margin-top:4px;">等待顺位（${o.length}）</div>${C}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${p.length}/${u} · 队 ${f.length}</span>
        </div>
        ${L}
        ${T?`<div class="text-muted" style="margin-top:4px;">排队名单（${f.length}）</div>${T}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(B=>{B.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(B.dataset.popTask))}});let K=e.querySelector("#popToggleQueuesPausedBtn");K&&!g&&(K.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!d)});let y=e.querySelector("#popResumeQueuesBtn");y&&(y.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let I=e.querySelector("#popUnlockMergeBtn");if(I&&a?.mergeLockTaskId){let B=a.mergeLockTaskId;I.onclick=()=>{(async()=>await tt(`确定手动解除工单 #${B} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let B of["popOpenProfilerBtn","popBannerProfilerBtn"]){let H=e.querySelector(`#${B}`);H&&n.onOpenTestProfilerModal&&(H.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Ys(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:l,adapters:i,testQueue:o}=t,p=t.hasActiveRepository!==!1&&!!l,f=l?.maxConcurrency??8,u=o?.maxConcurrentTestRuns??l?.maxConcurrentTestRuns??1,d=Math.max(1,l?.totalLogicalProcessors??16),g=l?.testMaxCpuCores??0,m=g>0&&g<d?`${g}/${d}`:`不限(${d})`,h=(i||[]).find(A=>A.name==="antigravity"),C=e.dataset.antigravityConnectOpen==="1",L=$r(t),T=Sr(L),P=Tr(L),$=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",S=Lo(i,$,C),j=p&&l?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${l.activeSlotCount} 个</div>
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
          <span class="stepper-val">${u}</span>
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
      <span class="text-muted">${p&&l?`${s(l.repositoryName)} (${s(l.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${j}
    ${xr(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${$?`<span class="text-muted" style="font-size:11px;">默认：${s($)}</span>`:""}
      </div>
      ${S}
      ${h?`
      <div id="resAntigravityForm" class="${C?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(P)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(T)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${s(L)}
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
  `;let K=e.querySelector("#resDecConc");K&&(K.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,f-1))});let y=e.querySelector("#resIncConc");y&&(y.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,f+1))});let I=e.querySelector("#resDecTest");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,u-1))});let B=e.querySelector("#resIncTest");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,u+1))});let H=e.querySelector("#resDecCores");H&&(H.onclick=()=>{if(d<=1)return;let A=g<=0||g>=d?d-1:Math.max(1,g-1);n.onUpdateRuntime(void 0,void 0,void 0,A)});let U=e.querySelector("#resIncCores");U&&(U.onclick=()=>{if(g<=0||g>=d)return;let A=g+1>=d?0:g+1;n.onUpdateRuntime(void 0,void 0,void 0,A)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(A=>{A.onclick=()=>{let q=A.dataset.presetId||"";!q||!n.onApplyPerformancePreset||(A.disabled=!0,n.onApplyPerformancePreset(q).finally(()=>{A.disabled=!1}))}});let X=e.querySelector("#resProbeAntigravityBtn");X&&(X.onclick=()=>{n.onProbeAntigravity&&(X.disabled=!0,X.textContent="检测中...",n.onProbeAntigravity().finally(()=>{X.disabled=!1,X.textContent="重连检测"}))});let Z=e.querySelector("#resToggleConnectBtn"),w=e.querySelector("#resAntigravityForm");Z&&w&&(Z.onclick=()=>{let A=w.classList.contains("hidden");e.dataset.antigravityConnectOpen=A?"1":"0",w.classList.toggle("hidden",!A),Z.textContent=A?"收起配置":"连接配置"});let D=e.querySelector("#resCopyChatPromptBtn");D&&(D.onclick=()=>{navigator.clipboard?.writeText(P).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${P}`)})});let N=e.querySelector("#resCopySyncCmdBtn");N&&(N.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${T}`)})});let O=e.querySelector("#resAgSubmitBtn");O&&(O.onclick=()=>{if(!n.onConnectAntigravity)return;let A=e.querySelector("#resAgAddress")?.value.trim()??"",q=e.querySelector("#resAgToken")?.value.trim()??"",r=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!A||!q){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}O.disabled=!0,O.textContent="连接中...",n.onConnectAntigravity({lsAddress:A,csrfToken:q,projectId:r||void 0}).then(c=>{c?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{O.disabled=!1,O.textContent="连接"})}),Ao(e,n)}function xr(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",l=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(i.id)}" title="${s(i.description||i.name)}">${s(i.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">性能计划 · 最大 CPU ${s(n)}</div>
          <div class="text-muted" style="font-size:11px;">${s(a)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">⚙ 管理计划</button>
      </div>
      ${l?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${l}</div>`:""}
    </div>
  `}var Ho=!1,De=null;function Is(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Js(e){if(!De)return;let t=De.resolve;De=null,Fe("pathPickerModal"),t(e)}async function on(e){if(!De)return;let t=Is();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await De.transport.browseFileSystem({path:e,mode:De.mode,includeHidden:De.includeHidden});if(!De)return;De.lastResult=n,De.currentPath=n.currentPath||"",De.mode==="directory"&&(De.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),xa()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function xa(){if(!De||!De.lastResult)return;let e=Is(),t=De.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!De.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let o=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(i.fullPath)}" title="${s(i.fullPath)}">${ye(o,12)}<span>${s(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{on(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ye("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,o,p)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${o===p.length-1?"is-active":""}" data-pp-crumb="${s(i.fullPath)}" title="${s(i.fullPath)}">${s(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let o=i.dataset.ppCrumb||"";on(o==="__roots__"?"__roots__":o)}});let a=De.filterText.trim().toLowerCase(),l=(t.entries||[]).filter(i=>!a||i.name.toLowerCase().includes(a));l.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=l.map(i=>{let o=!!(De?.selectedPath&&De.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),p=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",f=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",u=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",d=i.isDirectory||De?.mode==="all"?`<button type="button" class="btn btn-xs ${o?"btn-primary":""}" data-pp-select="${s(i.fullPath)}">选中</button>`:"",g=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${o?"is-selected":""}" data-pp-row="${s(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${ye(p,15)}</span>
              <span class="path-entry-name" title="${s(i.fullPath)}">${s(i.name)}</span>
              ${f}
            </div>
            <div class="path-entry-actions">
              ${u}
              ${g}
              ${d}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let o=i.dataset.ppRow||"",p=i.dataset.ppDir==="1";i.onclick=()=>{De&&(p?on(o):(De.selectedPath=o,Ta(),xa()))},i.ondblclick=()=>{De&&(!p||De.mode==="directory")&&Js(o)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=o=>{o.stopPropagation(),De&&(De.selectedPath=i.dataset.ppSelect||"",Ta(),e.listEl.querySelectorAll("[data-pp-row]").forEach(p=>{let f=(p.dataset.ppRow||"").toLowerCase()===De?.selectedPath.toLowerCase();p.classList.toggle("is-selected",f)}))}})),Ta()}function Ta(){if(!De)return;let e=Is(),t=De.selectedPath||De.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function Mr(){if(Ho)return;Ho=!0;let e=Is();Ye({id:"pathPickerModal",onClose:()=>{if(De){let n=De.resolve;De=null,n(null)}}}),e.closeBtn.onclick=()=>Js(null),e.cancelBtn.onclick=()=>Js(null),e.confirmBtn.onclick=()=>{let n=De?.selectedPath||De?.currentPath||"";n&&Js(n)},e.goBtn.onclick=()=>{on(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),on(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{De?.lastResult&&on(De.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{on("__roots__")},e.refreshBtn.onclick=()=>{De&&on(De.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{De&&(De.includeHidden=e.hiddenCb.checked,on(De.currentPath||"__roots__"))},e.filterInput.oninput=()=>{De&&(De.filterText=e.filterInput.value,xa())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!De||!De.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){x("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await De.transport.createDirectory(De.currentPath,n);e.newFolderWrap.classList.add("hidden"),x(`已创建目录：${a.name}`),await on(a.fullPath)}catch(a){x(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Ir(e,t={}){Mr(),De&&(De.resolve(null),De=null);let n=Is();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{De={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Ke("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),on(t.initialPath?.trim()||void 0)})}function Bs(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let l=e.parentElement;l&&(l.insertBefore(a,e),a.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${ye("folder",13)}<span>选择路径</span>`,i.onclick=()=>{Ir(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(o=>{o&&(e.value=o,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(i)}function Br(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function Do(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function Wo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function Xs(e,t,n){let a=t.repositories||[],l=t.activeRepositoryId||null,i=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(o=>{let p=!!(l&&o.id===l),f=o.exists?o.loadError?'<span class="tag tag-warn">加载异常</span>':o.runningTaskCount>0||o.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${o.runningTaskCount}${o.mergeQueuedCount>0?` · 合并 ${o.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${o.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${p?"is-active":""}" data-switch-repo="${s(o.id)}" title="${s(o.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${p?"✓ ":""}${s(o.name)} <span class="text-muted" style="font-weight:400;">· ${s(o.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${Do(o.vcsKind)}
              ${Wo(o)}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(o=>{o.onclick=()=>{let p=o.dataset.switchRepo||"";if(!p||p===l){e.classList.add("hidden");return}o.disabled=!0,n.onSwitchRepo(p).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Fo(e,t,n,a){let l=t.adapters||[],i=t.userConfig,o=i?.defaultAdapter||"auto",p=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",f=[`<option value="auto"${o==="auto"?" selected":""}>自动选择可用运行环境${p?`（当前：${s(p)}）`:""}</option>`,...l.map(T=>{let P=T.displayName||T.name,$=T.isAvailable?"就绪":"未连";return`<option value="${s(T.name)}"${o===T.name?" selected":""}>${s(P)} (${$})</option>`})].join(""),u=l.map(T=>`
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
          <div class="card-meta">${u||'<span class="text-muted">暂无适配器</span>'}</div>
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
  `,Bs(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),Bs(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let d=e.querySelector("#emptyAddRepoForm");d.onsubmit=T=>{T.preventDefault();let P=e.querySelector("#emptyAddRepoBtn"),$=e.querySelector("#emptyAddRepoPath").value.trim(),S=e.querySelector("#emptyAddRepoName").value.trim(),j=e.querySelector("#emptyAddRepoBranch").value.trim(),K=e.querySelector("#emptyAddInitGit").checked;$&&(P.disabled=!0,P.textContent="添加中...",n.addOrCreateRepository({path:$,name:S||void 0,baseBranch:j||void 0,createDirectory:!1,initializeGit:K,createInitialCommit:!0,activate:!0}).then(async y=>{x(`已添加仓库：${y.repository.name}`),await a.onRepositoryChanged()}).catch(y=>{x(`添加仓库失败：${y.message}`)}).finally(()=>{P.disabled=!1,P.textContent="添加并进入看板"}))};let g=e.querySelector("#emptyCreateRepoForm");g.onsubmit=T=>{T.preventDefault();let P=e.querySelector("#emptyCreateRepoBtn"),$=e.querySelector("#emptyCreateRepoPath").value.trim(),S=e.querySelector("#emptyCreateRepoName").value.trim(),j=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",K=e.querySelector("#emptyCreateInitCommit").checked;$&&(P.disabled=!0,P.textContent="创建中...",n.addOrCreateRepository({path:$,name:S||void 0,baseBranch:j,createDirectory:!0,initializeGit:!0,createInitialCommit:K,activate:!0}).then(async y=>{x(`已新建并切换到仓库：${y.repository.name}`),await a.onRepositoryChanged()}).catch(y=>{x(`新建仓库失败：${y.message}`)}).finally(()=>{P.disabled=!1,P.textContent="新建并进入看板"}))};let m=e.querySelector("#emptyUserPrefForm"),h=e.querySelector("#emptyPrefAdapter"),C=e.querySelector("#emptyPrefModelHost"),L=Ut(C,{transport:n,boardState:t,adapterName:h.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});h.onchange=()=>{L.setState({adapterName:h.value})},m.onsubmit=T=>{T.preventDefault();let P=h.value,$=L.getValue();n.updateUserConfig({defaultAdapter:P,defaultModel:$}).then(async()=>{x("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(S=>{x(`保存失败：${S.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function No(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),l=document.getElementById("repoMgrTabReposBtn"),i=document.getElementById("repoMgrTabUserBtn"),o="repos",p=null,f=[],u=null,d=null,g=[],m=()=>{for(let $ of g)$.destroy();g=[]},h=()=>{m(),Fe("repoManagerModal")};Ye({id:"repoManagerModal",onClose:h}),document.getElementById("closeRepoManagerBtn").onclick=h,l.onclick=()=>{o="repos";try{L()}catch($){x(`渲染仓库配置面板失败：${$.message}`)}},i.onclick=()=>{o="user";try{L()}catch($){x(`渲染仓库配置面板失败：${$.message}`)}};async function C($){p=$;try{let S=await e.listRepositories();f=S.repositories||[],u=S.activeRepositoryId||null,d=S.userConfig||$?.userConfig||null}catch{f=$?.repositories||[],u=$?.activeRepositoryId||null,d=$?.userConfig||null}try{L()}catch(S){x(`渲染仓库配置面板失败：${S.message}`)}}function L(){l.classList.toggle("active",o==="repos"),i.classList.toggle("active",o==="user"),o==="repos"?T():P()}function T(){m();let $=p?.adapters||[],S=f.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':f.map(y=>{let I=!!(u&&y.id===u),B=y.configuredDefaultAdapter||"",H=[`<option value=""${B?"":" selected"}>跟随用户默认${d?.effectiveDefaultAdapter?`（${s(d.effectiveDefaultAdapter)}）`:""}</option>`,...$.map(w=>{let D=w.displayName||w.name;return`<option value="${s(w.name)}"${B.toLowerCase()===w.name.toLowerCase()?" selected":""}>${s(D)}（${w.isAvailable?"就绪":"未连"}）</option>`})].join(""),U=!!(y.configuredDefaultAdapter||y.configuredDefaultModel),X=y.effectiveDefaultAdapter||d?.effectiveDefaultAdapter||"-",Z=y.effectiveDefaultModel||d?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${I?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(y.name)}</strong>
                <span class="tag">${s(y.baseBranch||"main")}</span>
                ${Do(y.vcsKind)}
                ${Wo(y)}
                ${U?`<span class="tag tag-plan" title="仓库级模型覆写：${s(X)} / ${s(Z)}">仓级模型</span>`:""}
                ${I?'<span class="tag tag-hash">当前活跃</span>':""}
                ${y.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${y.loadError?`<span class="tag tag-warn" title="${s(y.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${y.activeTaskCount} · 运行 ${y.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(y.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(y.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(y.id)}">${H}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(y.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(y.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${U?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(y.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(X)}</code> / <code>${s(Z)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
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
              ${I?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(y.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(y.id)}" data-mgr-name="${s(y.name)}">移除</button>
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
    `;for(let y of f){let I=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(y.id)}"]`),B=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(y.id)}"]`),H=a.querySelector(`[data-mgr-save-model="${CSS.escape(y.id)}"]`),U=a.querySelector(`[data-mgr-reset-model="${CSS.escape(y.id)}"]`);if(!I||!B||!H)continue;let X=Ut(B,{transport:e,boardState:p,adapterName:I.value||"auto",value:y.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});g.push(X),I.onchange=()=>{X.setState({adapterName:I.value||"auto"})},H.onclick=()=>{H.disabled=!0,H.textContent="保存中...",e.updateRepositorySettings(y.id,{defaultAdapter:I.value,defaultModel:X.getValue()}).then(async Z=>{f=Z.repositories||f;let w=Z.syncedTaskCount??0,D=w>0?`（已同步更新 ${w} 个未开始工单）`:"";x(`已保存「${Z.repository.name}」默认模型配置${D}`),await t.onUserConfigUpdated(),T()}).catch(Z=>{x(`保存仓库模型配置失败：${Z.message}`)}).finally(()=>{H.disabled=!1,H.textContent="保存模型"})},U&&(U.onclick=()=>{U.disabled=!0,e.updateRepositorySettings(y.id,{defaultAdapter:"",defaultModel:""}).then(async Z=>{f=Z.repositories||f;let w=Z.syncedTaskCount??0,D=w>0?`（已同步更新 ${w} 个未开始工单）`:"";x(`已恢复「${Z.repository.name}」跟随用户默认模型${D}`),await t.onUserConfigUpdated(),T()}).catch(Z=>{x(`恢复默认失败：${Z.message}`)}).finally(()=>{U.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(y=>{y.onchange=()=>{let I=y.dataset.mgrWtToggle||"";if(!I)return;let B=y.checked;y.disabled=!0,e.updateRepositorySettings(I,{requireWalkthrough:B}).then(async H=>{f=H.repositories||f,x(`已为仓库「${H.repository.name}」${B?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(H=>{y.checked=!B,x(`更新仓库 Walkthrough 开关失败：${H.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(y=>{y.onchange=()=>{let I=y.dataset.mgrAuditToggle||"";if(!I)return;let B=y.checked;y.disabled=!0,e.updateRepositorySettings(I,{requireParentAuditRound:B}).then(async H=>{f=H.repositories||f,x(`已为仓库「${H.repository.name}」${B?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(H=>{y.checked=!B,x(`更新父单独立审计开关失败：${H.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(y=>{let I=y.dataset.mgrReviewPolicy||"",B=y.value;y.dataset.prev=B,y.onchange=()=>{if(!I)return;let H=y.value,U=y.dataset.prev||"Agent";y.disabled=!0,e.updateRepositorySettings(I,{reviewPolicy:H}).then(async X=>{f=X.repositories||f,y.dataset.prev=H,x(`已将「${X.repository.name}」最低审阅策略设为 ${H}`),await t.onUserConfigUpdated()}).catch(X=>{y.value=U,x(`更新审阅策略失败：${X.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(y=>{let I=y.dataset.mgrScopeMode||"",B=y.value;y.dataset.prev=B,y.onchange=()=>{if(!I)return;let H=y.value,U=y.dataset.prev||"EnforceWhenDeclared";y.disabled=!0,e.updateRepositorySettings(I,{scopeEnforcement:H}).then(async X=>{f=X.repositories||f,y.dataset.prev=H,x(`已将「${X.repository.name}」范围校验模式设为 ${H}`),await t.onUserConfigUpdated()}).catch(X=>{y.value=U,x(`更新范围校验模式失败：${X.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(y=>{let I=y.dataset.mgrIsolationMode||"",B=y.value;y.dataset.prev=B,y.onchange=()=>{if(!I)return;let H=y.value,U=y.dataset.prev||"Auto";y.disabled=!0,e.updateRepositorySettings(I,{workspaceIsolationMode:H}).then(async X=>{f=X.repositories||f,y.dataset.prev=H,x(`已将「${X.repository.name}」隔离策略设为 ${H}`),await t.onUserConfigUpdated(),await C(p)}).catch(X=>{y.value=U,x(`更新隔离策略失败：${X.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(y=>{y.onchange=()=>{let I=y.dataset.mgrSelfExpand||"";if(!I)return;let B=y.checked;y.disabled=!0,e.updateRepositorySettings(I,{allowAgentSelfExpandScope:B}).then(async H=>{f=H.repositories||f,x(`已为「${H.repository.name}」${B?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(H=>{y.checked=!B,x(`更新自批扩范围开关失败：${H.message}`)}).finally(()=>{y.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(y=>{let I=y.dataset.mgrSaveScopes||"",B=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(I)}"]`),H=()=>{if(!I||!B)return;let U=Br(B.value);y.disabled=!0,y.textContent="保存中...",e.updateRepositorySettings(I,{defaultAllowedScopes:U}).then(async X=>{f=X.repositories||f;let Z=X.repository.defaultAllowedScopes||[];B.value=Z.join(", "),x(Z.length>0?`已保存「${X.repository.name}」默认允许范围（${Z.length} 条）`:`已清空「${X.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(X=>{x(`保存默认范围失败：${X.message}`)}).finally(()=>{y.disabled=!1,y.textContent="保存范围"})};y.onclick=H,B&&(B.onkeydown=U=>{U.key==="Enter"&&(U.preventDefault(),H())})}),a.querySelectorAll("[data-mgr-switch]").forEach(y=>{y.onclick=()=>{let I=y.dataset.mgrSwitch||"";I&&(y.disabled=!0,e.switchRepository(I).then(async B=>{x(`已切换仓库：${B.repository.name}`),h(),await t.onRepositoryChanged()}).catch(B=>{x(`切换失败：${B.message}`),y.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(y=>{y.onclick=()=>{let I=y.dataset.mgrRemove||"",B=y.dataset.mgrName||I;I&&(async()=>{if(await tt(`确定将仓库「${B}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(I,!1),x(`已移除仓库登记：${B}`),await t.onRepositoryChanged(),await C(p)}catch(U){let X=U.message;if(X.includes("force=true"))try{if(!await tt(`${X}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(I,!0),x(`已强制移除仓库登记：${B}`),await t.onRepositoryChanged(),await C(p)}catch(Z){x(`强制移除失败：${Z.message}`)}else x(`移除失败：${X}`)}})()}});let j=a.querySelector("#mgrRepoPath");Bs(j,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let K=a.querySelector("#mgrAddRepoForm");K.onsubmit=y=>{y.preventDefault();let I=a.querySelector("#mgrAddRepoSubmitBtn"),B=a.querySelector("#mgrRepoPath").value.trim(),H=a.querySelector("#mgrRepoName").value.trim(),U=a.querySelector("#mgrRepoBranch").value.trim(),X=a.querySelector("#mgrVcsKind")?.value||"Auto",Z=a.querySelector("#mgrIsolationMode")?.value||"Auto",w=a.querySelector("#mgrCreateDir").checked,D=a.querySelector("#mgrInitGit").checked||w&&(X==="Auto"||X==="Git"),N=a.querySelector("#mgrInitCommit").checked;B&&(I.disabled=!0,I.textContent="处理中...",e.addOrCreateRepository({path:B,name:H||void 0,baseBranch:U||void 0,vcsKind:X,workspaceIsolationMode:Z,createDirectory:w,initializeGit:D,createInitialCommit:N,activate:!0}).then(async O=>{x(`已登记并切换到仓库：${O.repository.name}`),h(),await t.onRepositoryChanged()}).catch(O=>{x(`登记仓库失败：${O.message}`)}).finally(()=>{I.disabled=!1,I.textContent="+ 登记并切换"}))}}function P(){m();let $=d,S=p?.adapters||[],j=$?.defaultAdapter||"auto",K=$?.effectiveDefaultAdapter||p?.config?.defaultAdapter||"",y=[`<option value="auto"${j==="auto"?" selected":""}>自动选择可用运行环境${K?`（当前生效：${s(K)}）`:""}</option>`,...S.map(D=>{let N=D.displayName||D.name;return`<option value="${s(D.name)}"${j===D.name?" selected":""}>${s(N)}（${D.isAvailable?"就绪":"未连"}）</option>`})].join(""),I=D=>[`<option value=""${!D||D==="auto"?" selected":""}>跟随默认执行环境${K?`（${s(K)}）`:""}</option>`,...S.map(N=>{let O=N.displayName||N.name;return`<option value="${s(N.name)}"${D.toLowerCase()===N.name.toLowerCase()?" selected":""}>${s(O)}（${N.isAvailable?"就绪":"未连"}）</option>`})].join(""),B=Vn.map(D=>{let O=$?.modelTiers?.[D.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${D.badgeClass}">${s(D.label.toUpperCase())}</span>
              <strong>${s(D.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${s(D.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${D.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${D.key}">${I(O)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${D.key}"></div>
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
          <div class="stack-sm">${B}</div>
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
    `;let H=a.querySelector("#ucDefaultAdapter"),U=Ut(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:p,adapterName:H.value,value:$?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});g.push(U);let X={};for(let D of Vn){let N=a.querySelector(`#ucTierAdapter_${D.key}`),O=a.querySelector(`#ucTierModelHost_${D.key}`),A=$?.modelTiers?.[D.key],q=N.value||H.value||"auto",r=Ut(O,{transport:e,boardState:p,adapterName:q,value:A?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${D.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});g.push(r),X[D.key]={adapterSelect:N,modelSelector:r},N.onchange=()=>{let b=N.value||H.value||"auto",E=b==="auto"?$?.effectiveDefaultAdapter||p?.config?.defaultAdapter||"":b,F=p?.modelsByAdapter?.[E]||[],v=r.getValue(),R=!v||F.some(M=>M.modelId.toLowerCase()===v.toLowerCase());r.setState({adapterName:b,value:R?v:F[0]?.modelId||""})};let c=a.querySelector(`[data-clear-tier="${D.key}"]`);c&&(c.onclick=()=>{N.value="",r.setState({adapterName:H.value||"auto",value:""})})}H.onchange=()=>{U.setState({adapterName:H.value});for(let D of Vn){let N=X[D.key];N.adapterSelect.value||N.modelSelector.setState({adapterName:H.value||"auto"})}};let Z=a.querySelector("#ucDefaultWorktreeRoot");Bs(Z,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let w=a.querySelector("#userConfigForm");w.onsubmit=D=>{D.preventDefault();let N=a.querySelector("#ucSaveBtn"),O=H.value,A=U.getValue(),q=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),r=a.querySelector("#ucServerHost").value.trim(),c=Number(a.querySelector("#ucServerPort").value)||18490,b=a.querySelector("#ucUpdateFeedUrl").value,E=a.querySelector("#ucNotifyHumanAction").checked,F={pro:{adapterName:X.pro.adapterSelect.value,model:X.pro.modelSelector.getValue()},flash:{adapterName:X.flash.adapterSelect.value,model:X.flash.modelSelector.getValue()},lite:{adapterName:X.lite.adapterSelect.value,model:X.lite.modelSelector.getValue()}};N.disabled=!0,e.updateUserConfig({defaultAdapter:O,defaultModel:A,modelTiers:F,defaultWorktreeRoot:q,serverHost:r,serverPort:c,updateFeedUrl:b.trim(),notifyOnHumanActionReady:E}).then(async v=>{d=v,p&&(p.userConfig=v);let R=v.syncedTaskCount??0,M=R>0?`（已同步更新 ${R} 个未开始工单）`:"";x(`逐用户配置与模型档位已保存${M}`),await t.onUserConfigUpdated(),P()}).catch(v=>{x(`保存失败：${v.message}`)}).finally(()=>{N.disabled=!1})}}return{open($,S="repos"){o=S,Ke("repoManagerModal"),C($)},close:h}}function Oo(e,t,n,a){let l=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),p=document.getElementById("scheduleFormTitle"),f=document.getElementById("schName"),u=document.getElementById("schKind"),d=document.getElementById("schIntervalWrap"),g=document.getElementById("schCronWrap"),m=document.getElementById("schIntervalMinutes"),h=document.getElementById("schCronExpr"),C=document.getElementById("schCronPreset"),L=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),P=document.getElementById("schTitleTemplate"),$=document.getElementById("schDesc"),S=document.getElementById("schPriority"),j=document.getElementById("schMode"),K=document.getElementById("schWorkflowWrap"),y=document.getElementById("schWorkflowId"),I=document.getElementById("schWorkflowMeta"),B=document.getElementById("schWorkflowInputsHost"),H=document.getElementById("schAutoMerge"),U=document.getElementById("schTierShortcutHost"),X=document.getElementById("schAdapter"),Z=document.getElementById("schModelSelectorHost"),w=document.getElementById("schPreset"),D=document.getElementById("schTagPicker"),N=document.getElementById("schEnabled"),O=document.getElementById("schPublish"),A=null,q=null,r=new Set,c=null,b=[],E=[],F={},v=0,R=()=>{let ne=u.value==="Cron";d.classList.toggle("hidden",ne),g.classList.toggle("hidden",!ne)},M=async(ne,me=!0)=>{try{let V=j.value==="Workflow";if(K.classList.toggle("hidden",!V),!V){I.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let ie=++v;F=me?{...F,..._t(B)}:{};let oe=ne!==void 0?ne||"":y.value;oe&&!Array.from(y.options).some(pe=>pe.value===oe)&&(y.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(oe)}">${s(oe)}</option>`,y.value=oe);try{b=await cn(e,A?.activeRepositoryId)}catch{b=[]}if(ie!==v)return;y.innerHTML=dn(b,oe),y.value=oe;let de=b.find(pe=>pe.canonicalRef===oe);if(I.textContent=de?[de.description,de.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!oe){E=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{E=await un(e,oe)}catch{E=[]}if(ie!==v)return;B.innerHTML=Sn(E,F,!1,"sch")}catch{}},Y=()=>{xn(U,A,{adapterName:X.value,model:c?.getValue()||""},{onSelectTier:(ne,me)=>{if(X.value==="auto")te("auto",ne);else if(me.isConfigured){let V=(A?.adapters||[]).find(ie=>ie.name.toLowerCase()===me.adapterName.toLowerCase());V&&(X.value=V.name),te(X.value,me.model)}else te(X.value,ne),x(`${ne.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);Y()},onOpenTierConfig:a})},te=(ne,me)=>{if(!A)return;let V=ne==="auto",ie=V?wt(A):ne,oe=A.modelsByAdapter?.[ie]||[],de=me??(V?"flash":A.config.defaultModel||oe[0]?.modelId||"pro");c?c.setState({boardState:A,adapterName:ne,value:de,includeTierOptions:V}):c=Ut(Z,{transport:e,boardState:A,adapterName:ne,value:de,allowEmpty:!1,includeTierOptions:V,allowCustom:!0,onChange:()=>Y()}),Y()},W=(ne,me,V)=>{if(!A)return;let ie=wt(A),oe=A.adapters||[],de=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(ie)}）</option>`,...oe.map(Ie=>`<option value="${s(Ie.name)}">${s(Ie.displayName||Ie.name)} (${Ie.isAvailable?"就绪":"未连"})</option>`)];ne&&ne!=="auto"&&!oe.some(Ie=>Ie.name===ne)&&de.push(`<option value="${s(ne)}">${s(ne)}</option>`),X.innerHTML=de.join("");let pe=ne||ie;X.value=pe,te(pe,me);let Se=[...new Set(["default",...A.config?.verifyPresets||[],"skip"])];w.innerHTML=Se.map(Ie=>`<option value="${s(Ie)}">${Ie==="default"?"默认验证":Ie==="skip"?"跳过验证":s(Ie)}</option>`).join(""),w.value=V||"default";let Te=sn(A.snapshot?.tags||[]);if(Te.length===0){D.innerHTML='<div class="empty-col">暂无标签</div>';return}D.innerHTML=Te.map(({tag:Ie,depth:he})=>`
      <label class="picker-row" style="padding-left:${he*14+4}px;">
        <input type="checkbox" data-sch-tag="${Ie.id}" ${r.has(Ie.id)?"checked":""} />
        <span class="color-dot" style="background:${s(Ie.color)};"></span>
        <span class="picker-text">${s(Ie.name)}</span>
      </label>
    `).join(""),D.querySelectorAll("[data-sch-tag]").forEach(Ie=>{Ie.onchange=()=>{let he=Number(Ie.dataset.schTag);Ie.checked?r.add(he):r.delete(he)}})},J=()=>{q=null,r=new Set,p.textContent="新建定时任务",o.reset(),u.value="Interval",m.value="60",h.value="0 9 * * *",C.value="",L.value="",T.value="0",S.value="50",j.value="AutoImplement",y.innerHTML='<option value="">— 请选择工作流模板 —</option>',y.value="",E=[],F={},H.value=A?.config.autoMergeByDefault===!1?"false":"true",N.checked=!0,O.checked=!0,R(),M("",!1),W()},ae=ne=>{if(q=ne.id,r=new Set(ne.tagIds||[]),p.textContent=`编辑定时任务 #${ne.id}：${ne.name}`,f.value=ne.name,u.value=ne.scheduleKind,m.value=String(ne.intervalMinutes||60),h.value=ne.cronExpression||"0 9 * * *",C.value="",L.value=ne.precheckCommand||"",T.value=String(typeof ne.precheckTimeoutSeconds=="number"&&ne.precheckTimeoutSeconds>=0?ne.precheckTimeoutSeconds:0),P.value=ne.taskTitleTemplate,$.value=ne.taskDescription||"",S.value=String(ne.priority),!Array.from(j.options).some(V=>V.value===ne.executionMode)&&ne.executionMode){let V=document.createElement("option");V.value=ne.executionMode,V.textContent=ne.executionMode,V.hidden=!0,j.appendChild(V)}j.value=ne.executionMode||"AutoImplement";let me=ne.workflowId||"";y.innerHTML=me?`<option value="">— 请选择工作流模板 —</option><option value="${s(me)}">${s(me)}</option>`:'<option value="">— 请选择工作流模板 —</option>',y.value=me,H.value=ne.autoMerge?"true":"false",N.checked=ne.enabled,O.checked=ne.publishImmediately,F=ne.workflowInputs?{...ne.workflowInputs}:{},R(),M(me,!0),W(ne.adapterName,ne.model,ne.verifyPreset)},z=ne=>{if(ne.scheduleKind==="Cron")return`Cron: ${ne.cronExpression||"-"}`;let me=ne.intervalMinutes;return me%1440===0?`每 ${me/1440} 天`:me%60===0?`每 ${me/60} 小时`:`每 ${me} 分钟`},re=ne=>{let me=!!(ne.precheckCommand&&ne.precheckCommand.trim()),V=ne.lastPrecheckOutcome&&ne.lastPrecheckOutcome!=="None";if(!me&&!V&&(ne.healthySkipCount||0)<=0)return"";let ie=ds(ne.lastPrecheckOutcome),oe=ne.precheckTimeoutSeconds>0?`${ne.precheckTimeoutSeconds}s`:"不限时",de=ne.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(et(ne.lastPrecheckAtUtc))}</span>`:"",pe=me?`<div class="schedule-precheck-cmd" title="${s(ne.precheckCommand)}">命令 (${oe})：${s(ne.precheckCommand)}</div>`:"",Se=ne.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(ne.lastPrecheckSummary)}">${s(ne.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${ie.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${ie.tagClass}">${s(ie.label)}</span>
            <span class="tag">健康跳过 ${ne.healthySkipCount||0} 次</span>
          </span>
          ${de}
        </div>
        ${pe}
        ${Se}
      </div>
    `},be=()=>{if(!A)return;let ne=A.snapshot?.scheduledTasks||[];if(ne.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=ne.map(V=>{let ie=V.lastTaskStatus?Mt[V.lastTaskStatus]||V.lastTaskStatus:"已移除",oe=!!(V.lastTaskId&&V.lastTaskStatus&&!["Done","Cancelled"].includes(V.lastTaskStatus)),de=!!(V.precheckCommand&&V.precheckCommand.trim()),pe=ds(V.lastPrecheckOutcome),Se=V.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${V.lastTaskId}">上次工单 #${V.lastTaskId} [${s(ie)}]</button>`:'<span class="task-id">尚未触发建单</span>',Te=re(V),Ie=V.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(V.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${V.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${V.lastTaskId}">查看阻塞工单 #${V.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${V.id}">消除警告</button>
            </div>
          </div>
        `:"",he=de||V.lastPrecheckOutcome&&V.lastPrecheckOutcome!=="None"?`<span class="tag ${pe.tagClass}">${s(pe.label)}</span>`:"",Ae=de||(V.healthySkipCount||0)>0?` · 健康跳过 ${V.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${V.hasOverlapWarning||V.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(V.name)}</strong>
              <span class="tag ${V.enabled?"tag-hash":""}">${V.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(z(V))}</span>
              ${V.executionMode==="Workflow"||V.workflowId?`<span class="tag tag-wf">WF:${s(ln(V.workflowId)||"Workflow")}</span>`:""}
              ${he}
              ${!de&&oe?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${V.id} · 建单 ${V.triggerCount} 次${Ae}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(V.taskTitleTemplate)} · ${s(V.model)} · P${V.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${V.enabled?s(et(V.nextRunAtUtc)):"已停用"}</strong>
            ${V.lastTriggeredAtUtc?` · 上次建单：${s(et(V.lastTriggeredAtUtc))}`:""}
          </div>
          ${Te}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${Se}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${V.id}" data-next-enabled="${V.enabled?"false":"true"}">${V.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${V.id}">${de?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${V.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${V.id}">删除</button>
            </div>
          </div>
          ${Ie}
        </div>
      `}).join("");let me=new Map(ne.map(V=>[V.id,V]));i.querySelectorAll("[data-jump-sch-task]").forEach(V=>{V.onclick=()=>{Fe("scheduleModal"),n(Number(V.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(V=>{V.onclick=()=>{let ie=Number(V.dataset.toggleSch),oe=V.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(ie,oe),x(oe?"定时任务已启用":"定时任务已停用"),await t()}catch(de){x(`切换失败：${de.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(V=>{V.onclick=()=>{let ie=Number(V.dataset.triggerSch),oe=V.textContent||"立即触发";V.disabled=!0,V.textContent="执行中…",(async()=>{try{let de=await e.triggerScheduleNow(ie);x(de.message||(de.created?"已触发创建工单":"检查完成")),await t()}catch(de){x(`触发失败：${de.message}`)}finally{V.disabled=!1,V.textContent=oe}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(V=>{V.onclick=()=>{let ie=Number(V.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(ie),x("警告标识已消除"),await t()}catch(oe){x(`消除失败：${oe.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(V=>{V.onclick=()=>{let ie=me.get(Number(V.dataset.editSch));ie&&ae(ie)}}),i.querySelectorAll("[data-del-sch]").forEach(V=>{V.onclick=()=>{let ie=Number(V.dataset.delSch);(async()=>{try{await e.deleteSchedule(ie),x("定时任务已删除"),q===ie&&J(),await t()}catch(oe){x(`删除失败：${oe.message}`)}})()}})};u.onchange=R,j.onchange=()=>{M(void 0,!0)},y.onchange=()=>{F={},M(y.value,!1)},X.onchange=()=>{let ne=X.value,me=c?.getValue()||"",V=ne==="auto"?wt(A):ne,ie=A?.modelsByAdapter?.[V]||[],oe=ne==="auto"||ie.some(de=>de.modelId.toLowerCase()===me.toLowerCase());te(ne,oe?me:ie[0]?.modelId||me)},C.onchange=()=>{C.value&&(h.value=C.value)};let ue=()=>{c?.destroy(),c=null,Fe("scheduleModal")};return Ye({id:"scheduleModal",onClose:ue}),document.getElementById("closeScheduleModalBtn").onclick=ue,document.getElementById("resetScheduleFormBtn").onclick=()=>J(),o.addEventListener("submit",ne=>{ne.preventDefault(),(async()=>{try{if(j.value==="Workflow"&&!y.value){x("选择工作流编排模式时请选择工作流模板");return}let me;if(j.value==="Workflow"&&y.value){let pe={...F,..._t(B)};for(let Se of E)if(Se.required&&!(pe[Se.name]??"").trim()){x(`请填写工作流必填参数：${Se.name}`);return}me=Tn(pe)}let V=L.value.trim(),ie=Number(T.value),oe=Number.isFinite(ie)&&T.value.trim()!==""?Math.max(0,Math.round(ie)):0,de={name:f.value.trim(),enabled:N.checked,scheduleKind:u.value,intervalMinutes:Number(m.value)||60,cronExpression:u.value==="Cron"?h.value.trim():null,taskTitleTemplate:P.value.trim(),taskDescription:$.value.trim(),priority:Number(S.value)||50,executionMode:j.value,workflowId:j.value==="Workflow"?y.value:null,clearWorkflowId:q!==null&&j.value!=="Workflow",...j.value==="Workflow"&&me?{workflowInputs:me}:{},clearWorkflowInputs:q!==null&&(j.value!=="Workflow"||!me),autoMerge:H.value==="true",adapterName:X.value,model:c?.getValue()||"pro",verifyPreset:w.value,tagIds:[...r],publishImmediately:O.checked,precheckCommand:V||null,clearPrecheckCommand:q!==null&&!V,precheckTimeoutSeconds:oe};q!==null?(await e.updateSchedule(q,de),x("定时任务已更新")):(await e.createSchedule(de),x("定时任务已创建")),J(),await t()}catch(me){x(`保存定时任务失败：${me.message}`)}})()}),{open(ne){A=ne,J(),be(),Ke("scheduleModal",{focusSelector:"#schName"})},refresh(ne){A=ne,l.classList.contains("hidden")||(c?.setState({boardState:ne}),Y(),be())}}}function Pr(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",l=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${l} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function qo(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),l=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),o=document.getElementById("wfLocalToggleLaunchBtn"),p=document.getElementById("wfLocalLaunchWrap"),f=document.getElementById("wfLocalLaunchForm"),u=document.getElementById("wfLocalLaunchWfId"),d=document.getElementById("wfLocalLaunchMeta"),g=document.getElementById("wfLocalLaunchInputsHost"),m=document.getElementById("wfLocalLaunchSubmitBtn"),h=document.getElementById("wfLocalRunList"),C=document.getElementById("wfLocalDetailHost"),L=[],T=null,P=null,$=new Map,S=new Map,j=new Map,K=new Map,y=new Map,I=new Map,B=[],H=[],U=0,X=null,Z="graph",w=()=>{X&&(X.destroy(),X=null)},D=(F,v)=>`${F}:${v?.run?.currentExecutionId||v?.run?.currentStepId||""}`,N=F=>{let v=`${F}:`;for(let R of[...$.keys()])(R===F||R.startsWith(v))&&$.delete(R);for(let R of[...S.keys()])(R===F||R.startsWith(v))&&S.delete(R)},O=F=>{let v=F.filter(M=>!M.isTerminal).length,R=F.filter(M=>M.waitingApproval||M.status==="WaitingApproval").length;t.onCountsChanged?.(v,R)},A=async F=>{let v=++U,R=F!==void 0?F:u.value;try{B=await cn(e,null)}catch{B=[]}if(v!==U)return;let M=B.filter(te=>(!te.kind||te.kind==="Workflow")&&!te.hasCommandVerify);u.innerHTML=dn(M,R,"— 选择可轻量运行的工作流 —"),u.value=R;let Y=M.find(te=>te.canonicalRef===R);if(d.textContent=Y?.description||"",!R){H=[],g.innerHTML="",g.classList.add("hidden");return}g.classList.remove("hidden"),g.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{H=await un(e,R)}catch{H=[]}v===U&&(g.innerHTML=Pr(H))},q=()=>{let F=i.checked?L.filter(v=>!v.isTerminal):L;if(F.length===0){h.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}h.innerHTML=F.map(v=>{let R=ya(v.status),M=T===v.runId,Y=v.waitingApproval||v.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${M?"is-selected":""}${Y?" is-approval-item":""}" data-local-run="${s(v.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(v.workflowName||ln(v.workflowId))}</strong>
            <span class="tag ${R.cls}">${s(R.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(v.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${v.totalStepsExecuted}</span>
            ${v.currentStepId?`<span class="tag tag-plan">当前: ${s(v.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(et(v.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),h.querySelectorAll("[data-local-run]").forEach(v=>{v.onclick=()=>{let R=v.dataset.localRun;R&&c(R)}})},r=()=>{let F=document.getElementById("wfLocalApprovalNote");if(F&&T&&j.set(T,F.value),!P?.run){C.dataset.wfLocalSig!=="__empty__"&&(w(),C.dataset.wfLocalSig="__empty__",C.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:v,currentPrompt:R}=P,M=Array.isArray(P.executions)?P.executions:[],Y=v.waitingApproval||v.status==="WaitingApproval",te=D(v.runId,P),W=P.pendingApproval||$.get(te)||null,J=S.get(te),ae=K.get(v.runId),z=y.get(v.runId),re=I.get(v.workflowId),be=ya(v.status),ue=P.maxTotalSteps||re?.preview?.maxTotalSteps||50,ne=JSON.stringify({runId:v.runId,status:v.status,isTerminal:v.isTerminal,waitingApproval:Y,currentStepId:v.currentStepId,currentExecutionId:v.currentExecutionId,totalStepsExecuted:v.totalStepsExecuted,maxSteps:ue,lastError:v.lastError,outcomeSummary:v.outcomeSummary,execLen:M.length,lastExecStatus:M[M.length-1]?.status,lastExecEnded:M[M.length-1]?.endedAtUtc,loopDomains:v.loopDomainIterations,hasPreview:!!re?.preview?.nodes?.length,approvalStep:W?.stepId,approvalNonce:W?.approvalNonce||"",requireNoteOnReject:!!W?.requireNoteOnReject,approvalErr:J,analyticsRounds:ae?.rounds?.length??-1,analyticsTokens:ae?`${ae.totalInputTokens}:${ae.totalOutputTokens}:${ae.totalCachedTokens}:${ae.totalEstimatedCostUsd}`:"",analyticsErr:z||"",promptStep:R?.stepId,promptText:R?.fullPrompt||R?.prompt||"",viewMode:Z});if(C.dataset.wfLocalSig===ne)return;w(),C.dataset.wfLocalSig=ne;let me="";if(Y){let he=W?.approvalNonce||"",Ae=W?.prompt||R?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Ce=j.get(v.runId)||"";me=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(W?.stepId||v.currentStepId||"approval")})</span>
            ${W?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(Ae)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${W?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(Ce)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${he?"审批凭证 (approvalNonce) 已就绪":J?`获取审批凭证失败：${s(J)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${he?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${he?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${he?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let V=new Map(M.map(he=>[he.stepId,he])),ie=re?.preview?.nodes?.length?re.preview.nodes.map(he=>({id:he.id,label:he.label||he.id,kind:he.kind,parallelBranchIds:he.parallelBranchIds})):M.reduce((he,Ae)=>(Ae.stepId.includes("/")&&he.some(Ce=>Ce.id===Ae.stepId.split("/")[0])||he.some(Ce=>Ce.id===Ae.stepId)||he.push({id:Ae.stepId,label:Ae.stepId,kind:Ae.stepKind}),he),[]),oe=ie.length>0?`<div class="wf-progress-strip">${ie.map((he,Ae)=>{let Ce=V.get(he.id),Ge=v.currentStepId===he.id,ot=Ce?.status||"Pending";Ge&&Y?ot="WaitingApproval":Ge&&v.status==="WaitingVerify"&&(!Ce||Ce.status==="Pending"||Ce.status==="Running")?ot="WaitingVerify":Ge&&v.status==="WaitingMerge"&&(!Ce||Ce.status==="Pending"||Ce.status==="Running")?ot="WaitingMerge":Ge&&v.status==="Running"&&(!Ce||Ce.status==="Pending")&&(ot="Running");let We=an(ot),Nt=Ce&&(Ce.globalAttempt>1||Ce.loopIteration>0)?`<span class="wf-step-iter">#${Ce.globalAttempt}${Ce.loopIteration>0?`/L${Ce.loopIteration}`:""}</span>`:"",He="";if(he.kind.toLowerCase()==="parallel"){let Oe=he.parallelBranchIds?.length?he.parallelBranchIds:[...new Set(M.filter(_e=>_e.stepId.startsWith(`${he.id}/`)).map(_e=>_e.stepId))];Oe.length>0&&(He=`<span class="wf-step-iter">⑂${Oe.filter(it=>{let st=V.get(it);return st&&(st.status==="Completed"||st.status==="Done"||st.status==="Skipped")}).length}/${Oe.length}</span>`)}return`
            ${Ae>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${We.cls}${Ge?" is-current":""}">
              <span>${We.icon}</span>
              <span class="wf-step-name">${s(he.label)}</span>
              <span class="wf-step-kind">${s(he.kind)}</span>
              ${He}
              ${Nt}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',pe=Object.entries(v.loopDomainIterations||{}).map(([he,Ae])=>`<span class="tag tag-wf">🔁 ${s(he)}: ${Ae}</span>`).join(" "),Se=M.slice(-15).reverse().map(he=>{let Ae=an(he.status),Ce=he.error||he.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${Ae.cls}">${Ae.icon} ${s(he.stepId)}</span>
          <span class="tag">${s(he.stepKind)}</span>
          <span class="tag">${he.loopIteration>0?`循环#${he.loopIteration}`:`第${he.globalAttempt}次`}</span>
          ${he.verdict?`<span class="tag">结论:${s(he.verdict)}</span>`:""}
          ${he.nextStepId?`<span class="tag">→ ${s(he.nextStepId)}</span>`:""}
          ${Ce?`<div class="wf-exec-note">${s(Ce)}</div>`:""}
        </div>
      `}).join(""),Te=!!re?.preview?.nodes?.length,Ie=Te&&Z==="graph";if(C.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(v.workflowName||v.workflowId)}</strong>
            <span class="tag ${be.cls}">${s(be.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(v.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(v.workflowId)}</code> · 步数 ${v.totalStepsExecuted}/${ue}
            ${v.storageDirPath?` · 存储: <code class="mono">${s(v.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${v.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${v.lastError?`<div class="banner banner-err">${s(v.lastError)}</div>`:""}
      ${v.outcomeSummary?`<div class="banner banner-info">${s(v.outcomeSummary)}</div>`:""}
      ${me}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${pe||'<span class="text-faint">无循环迭代</span>'}</div>
            ${Te?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${Ie?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${Ie?'<div id="wfLocalGraphHost"></div>':oe}
      </div>

      ${R&&!v.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${s(R.stepId||"")})</h3>
            ${R.effectiveSessionMode?`<span class="tag">${s(R.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(R.fullPrompt||R.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${M.length})</h3>
        </div>
        <div class="wf-exec-list">${Se||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${Ds(ae,{loading:!ae&&!z,error:z,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:v.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{Z=Z==="graph"?"strip":"graph",delete C.dataset.wfLocalSig,r()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:v.runId,includeRounds:!0}).then(he=>{K.set(v.runId,he),y.delete(v.runId),T===v.runId&&(delete C.dataset.wfLocalSig,r())}).catch(he=>{y.set(v.runId,he.message),T===v.runId&&(delete C.dataset.wfLocalSig,r())})}),Ie&&re?.preview){let he=document.getElementById("wfLocalGraphHost");he&&(X=Yn(he,{mode:"runtime",direction:"LR",readOnly:!0}),X.render(An(re.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:v,executions:M,currentPrompt:R,isApprovalWait:Y}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{vt(v.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{E(),t.onOpenLibrary?.(v.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await tt(`确定取消轻量流程 ${v.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(v.runId,"用户在轻量流程面板取消运行"),x(`已取消 ${v.runId}`),await b(v.runId)}catch(Ae){x(`取消失败：${Ae.message}`)}})()}),Y){let he=document.getElementById("wfLocalApprovalNote");he&&(he.oninput=()=>j.set(v.runId,he.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{N(v.runId),delete C.dataset.wfLocalSig,c(v.runId)});let Ae=async Ce=>{try{let Ge=P?.pendingApproval||$.get(D(v.runId,P)),ot=Ge?.approvalNonce;if(!ot){x("尚未获取到审批凭证 (approvalNonce)");return}let We=document.getElementById("wfLocalApprovalNote"),Nt=We?.value.trim()||void 0;if(!Ce&&Ge?.requireNoteOnReject&&!Nt){x("该审批步骤要求驳回时必须填写原因说明"),We?.focus();return}await e.resolveWorkflowApproval(v.runId,{approved:Ce,approvalNonce:ot,note:Nt}),j.delete(v.runId),N(v.runId),delete C.dataset.wfLocalSig,x(Ce?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await b(v.runId)}catch(Ge){x(`审批失败：${Ge.message}`),N(v.runId),delete C.dataset.wfLocalSig,await c(v.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{Ae(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{Ae(!1)})}},c=async F=>{try{T=F,q();let v=await e.getWorkflowRun(F);if(T!==F)return;if(!v?.run)throw new Error("工作流运行详情数据不完整");P=v;let R=v.run.waitingApproval||v.run.status==="WaitingApproval",M=D(F,v);if(!R)N(F);else if(v.pendingApproval?.approvalNonce)$.set(M,v.pendingApproval),S.delete(M);else if(!$.get(M)?.approvalNonce)try{let Y=await e.getWorkflowApproval(F);T===F&&($.set(M,Y),S.delete(M))}catch(Y){S.set(M,Y.message)}if(v.run.workflowId&&!I.has(v.run.workflowId))try{let Y=await e.validateWorkflow(v.run.workflowId);I.set(v.run.workflowId,Y)}catch{}try{let Y=await e.getWorkflowAnalytics({runId:F,includeRounds:!0});T===F&&(K.set(F,Y),y.delete(F))}catch(Y){T===F&&y.set(F,Y.message)}T===F&&r()}catch(v){w(),delete C.dataset.wfLocalSig,C.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(v.message)}</div>`}},b=async F=>{try{L=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],O(L),q();let R=F||(T&&L.some(M=>M.runId===T)?T:null)||L.find(M=>!M.isTerminal)?.runId||L[0]?.runId||null;R?await c(R):(T=null,P=null,r())}catch(v){h.innerHTML=`<div class="banner banner-err">${s(v.message)}</div>`}},E=()=>{w(),Fe("sessionLocalModal")};return Ye({id:"sessionLocalModal",onClose:E}),a.onclick=E,l.onclick=()=>{b()},i.onchange=q,o.onclick=()=>{let F=p.classList.contains("hidden");p.classList.toggle("hidden",!F),F&&A()},u.onchange=()=>{A(u.value)},f.addEventListener("submit",F=>{F.preventDefault(),(async()=>{let v=u.value;if(!v){x("请选择要启动的工作流模板");return}let R=_t(g);for(let M of H)if(M.required&&!(R[M.name]??"").trim()){x(`请填写必填参数：${M.name}`);return}m.disabled=!0,m.textContent="启动中…";try{let Y=(await e.startSessionLocalWorkflow({workflowId:v,inputs:Object.keys(R).length>0?R:void 0})).run?.runId;p.classList.add("hidden"),x(Y?`已启动轻量流程 ${Y}`:"已启动轻量流程"),await b(Y)}catch(M){x(`启动失败：${M.message}`)}finally{m.disabled=!1,m.textContent="启动 wfl_* 运行"}})()}),{async open(F){Ke("sessionLocalModal");try{F?(p.classList.remove("hidden"),await A(F)):p.classList.add("hidden"),await b()}catch(v){x(`打开轻量流程面板失败：${v.message}`)}},async refreshBadge(){try{let F=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});O(Array.isArray(F?.runs)?F.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await b()}catch{}},resetCaches(){w(),I.clear(),$.clear(),S.clear(),j.clear(),K.clear(),y.clear(),T=null,P=null,L=[],delete C.dataset.wfLocalSig},close:E}}var Er=600,Cr=18e4,Wn=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Lr=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function It(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Zs(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function Ar(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Zs(e)}/s`}function Rr(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Zs(e.downloadedBytes),l=e.totalBytes?` / ${Zs(e.totalBytes)}`:"",i=Ar(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${l}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Uo(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),l=null,i=!1,o=!1,p=!1,f=!1,u=!1,d=null,g=!1,m=null,h=null,C=!1,L=null,T=null,P,$=!1,S=!1,j=(r,c)=>{if(!r)return!1;if(c!==null&&r.finishedAtUtc){let b=Date.parse(r.finishedAtUtc);if(Number.isFinite(b)&&b<c-5e3)return!1}return!0},K=()=>{Fe("updateModal")};Ye({id:"updateModal",onClose:K}),a.onclick=K;let y=(r,c)=>{C===r&&!c||(C=r,r&&L===null?L=Date.now():r||(L=null),t.onReconnectingChange(r,c))},I=()=>{P!==void 0&&(window.clearTimeout(P),P=void 0)},B=()=>{I(),P=window.setTimeout(()=>{X()},Er)},H=r=>{l=r,d=null,t.onStatusLoaded?.(r)},U=r=>{let c=h,b=j(r.lastResult,c)?r.lastResult:null,E=b?r:{...r,lastResult:null};if(I(),g=!1,m=null,h=null,T=null,y(!1),H(E),q(),b&&(b.rolledBack||!b.succeeded)){let v=b.message||(b.rolledBack?`更新失败并已自动回滚至 ${It(b.fromVersion)}`:`更新未成功（${It(b.fromVersion)} → ${It(b.toVersion)}）`);x(v,{isError:!0,durationMs:12e3});return}let F=It(b?.toVersion||E.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),x(`已热更新至 ${F}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(E),x(`已更新至 ${F}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function X(){if(!$){$=!0;try{let r=await e.getUpdateStatus();if(g&&m&&r.bootId&&r.bootId!==m){U(r);return}if(H(r),r.state==="Switching"){g=!0,m||(m=r.bootId),h===null&&(h=Date.now()),y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),q(),B();return}if(Wn.has(r.state)){q(),B();return}I();let c=g;g=!1,m=null,h=null,y(!1),q(),c&&r.state==="Failed"&&r.errorMessage&&x(`更新失败：${r.errorMessage}`,{isError:!0})}catch{if(g||C||l?.state==="Switching"){if(C||y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(L?Date.now()-L:0)>=Cr){I(),g=!1,y(!1),T="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",q(),x(T,{isError:!0});return}q(),B()}else I()}finally{$=!1}}}function Z(){I(),B()}async function w(){i=!0,d=null,nn("updateModal")&&q();try{let r=await e.getUpdateStatus();return H(r),Wn.has(r.state)&&(r.state!=="Checking"&&(g=!0,m||(m=r.bootId),h===null&&(h=Date.now())),r.state==="Switching"&&y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Z()),r}catch(r){return d=r.message||"读取更新状态失败",null}finally{i=!1,nn("updateModal")&&q()}}async function D(){if(!(o||g||C)){o=!0,T=null,d=null,q();try{let r=await e.checkForUpdates();H(r),r.state==="Failed"&&r.errorMessage?x(`检查更新失败：${r.errorMessage}`,{isError:!0}):r.lastCheck&&(r.lastCheck.hasUpdate?x(`发现新版本 ${It(r.lastCheck.latestVersion)}`):x("当前已是最新版本"))}catch(r){let c=r.message||"检查更新失败";d=c,x(`检查更新失败：${c}`,{isError:!0})}finally{o=!1,q()}}}async function N(){if(!l||!l.lastCheck?.canApply||g||C)return;let r=l.activeMergeCount>0||l.activeTestCount>0;if(!(u&&r&&!await tt(`当前仍有 ${l.activeMergeCount} 个在途合并与 ${l.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){m=l.bootId,g=!0,h=Date.now(),T=null,d=null,q();try{let c=await e.applyUpdate(u);if(H(c),c.bootId&&m&&c.bootId!==m){U(c);return}c.state==="Switching"&&y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Wn.has(c.state)?(q(),Z()):(g=!1,m=null,h=null,q(),c.state==="Failed"&&c.errorMessage&&x(`启动热更新失败：${c.errorMessage}`,{isError:!0}))}catch(c){let b=c.message||"触发更新失败";g=!1,m=null,h=null,d=b,q(),x(`触发更新失败：${b}`,{isError:!0})}}}async function O(){if(!p){p=!0,q();try{let r=await e.cancelUpdate();H(r),Wn.has(r.state)||(I(),g=!1,m=null,h=null,y(!1)),x("已请求取消更新")}catch(r){x(`取消更新失败：${r.message}`,{isError:!0})}finally{p=!1,q()}}}async function A(){if(!f){f=!0,q();try{let r=await e.dismissUpdateResult();H(r)}catch(r){x(`关闭更新结果提示失败：${r.message}`,{isError:!0})}finally{f=!1,q()}}}function q(){if(!nn("updateModal"))return;if(i&&!l){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!l){n.innerHTML=`
        <div class="banner banner-err">${s(d||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let pe=n.querySelector("#updateRetryLoadBtn");pe&&(pe.onclick=()=>{w()});return}let r=l,c=r.installMode==="ReleaseBundle",b=c?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',E=rn(r.currentCommit),F=o||C||Wn.has(r.state),v=C||Wn.has(r.state),R=!C&&Lr.has(r.state),M=c?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(r.effectiveFeedUrl||r.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${F?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(r.gitBranch||"未知分支")}${r.gitUpstream?` → ${s(r.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,Y="";if(r.lastResult){let pe=r.lastResult,Te=pe.rolledBack||!pe.succeeded?"banner-err":"banner-ok",Ie=pe.rolledBack?`上次更新失败，已自动回滚至 ${It(pe.fromVersion)}`:pe.succeeded?`已成功更新：${It(pe.fromVersion)} → ${It(pe.toVersion)}`:`上次更新未成功（${It(pe.fromVersion)} → ${It(pe.toVersion)}）`;Y=`
        <div class="banner ${Te} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Ie)}</strong></div>
            ${pe.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(pe.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(et(pe.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${f?"disabled":""}>知道了</button>
        </div>
      `}let te=T||d||(r.state==="Failed"?r.errorMessage:null),W=te?`<div class="banner banner-err">${s(te)}</div>`:"",J="";if(v){let pe=Rr(r,C),Se=pe.percent!==null?`${Math.max(2,Math.min(100,pe.percent))}%`:"100%",Te=C||r.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Ie=C||r.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=C||r.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${r.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";J=`
        <div class="${Ie}">
          <div class="test-progress-head">
            <span><strong>${s(pe.title)}</strong></span>
            <span class="test-progress-meta">${s(pe.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Te}" style="width:${Se};"></span>
          </div>
          ${he}
          ${R?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${p?"disabled":""}>${p?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let ae="",z=r.lastCheck;if(z&&!C&&r.state!=="Switching")if(!z.hasUpdate)ae=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(It(z.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(et(z.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let pe=[];z.assetSizeBytes&&pe.push(`<span class="tag">包体积 ${s(Zs(z.assetSizeBytes))}</span>`),z.latestCommit&&pe.push(`<span class="tag mono">${s(rn(z.latestCommit))}</span>`),!c&&z.behindCount>0&&pe.push(`<span class="tag tag-hash">落后 ${z.behindCount} 提交</span>`),!c&&z.aheadCount>0&&pe.push(`<span class="tag tag-warn">领先 ${z.aheadCount} 提交</span>`),!c&&z.dirtyFileCount>0&&pe.push(`<span class="tag tag-warn">未提交改动 ${z.dirtyFileCount} 项</span>`),z.publishedAtUtc&&pe.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(et(z.publishedAtUtc))}</span>`);let Se=r.activeMergeCount>0||r.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${r.activeMergeCount}</strong> 个在途合并、<strong>${r.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",Te=z.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(z.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,Ie=z.canApply&&!v?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${u?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";ae=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(et(z.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(It(z.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(It(z.latestVersion))}</strong>
              ${pe.join("")}
            </div>
            ${z.releaseNotes?`<pre class="update-notes-pre">${s(z.releaseNotes)}</pre>`:""}
            ${Se}
            ${Te}
            ${Ie}
          </div>
        `}else!z&&!v&&(ae=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let re=!!(z?.hasUpdate&&z?.canApply&&!F),be=!!z?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(It(r.currentVersion))}</span>
            ${E?`<span class="tag mono" title="${s(r.currentCommit)}">${s(E)}</span>`:""}
            ${b}
          </div>
          ${r.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(et(r.builtAtUtc))}</span>`:""}
        </div>
        ${r.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(r.installDirectory)}</div>`:""}
        ${M}
      </div>

      ${Y}
      ${W}
      ${J}
      ${ae}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${F?"disabled":""}>
          ${ye("refresh",13)}<span>${o?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${be?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${re?"":"disabled"}>
              ${ye("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let ue=n.querySelector("#updateEditFeedBtn");ue&&(ue.onclick=()=>{K(),t.onOpenUpdateFeedSettings()});let ne=n.querySelector("#updateDismissResultBtn");ne&&(ne.onclick=()=>{A()});let me=n.querySelector("#updateCancelBtn");me&&(me.onclick=()=>{O()});let V=n.querySelector("#updateForceDuringMergeCb");V&&(V.onchange=()=>{u=V.checked});let ie=n.querySelector("#updateCheckBtn");ie&&(ie.onclick=()=>{D()});let oe=n.querySelector("#updateApplyBtn");oe&&(oe.onclick=()=>{N()});let de=n.querySelector("#updateCloseFootBtn");de&&(de.onclick=K)}return{open(){Ke("updateModal"),q(),w()},close:K,async loadInitialStatus(){try{let r=await e.getUpdateStatus();if(H(r),Wn.has(r.state)&&(r.state!=="Checking"&&(g=!0,m=r.bootId,h===null&&(h=Date.now())),r.state==="Switching"&&y(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Z()),!S&&r.lastResult){S=!0;let c=r.lastResult;c.rolledBack?x(`上次更新失败，已自动回滚至 ${It(c.fromVersion)}${c.message?`：${c.message}`:""}`,{isError:!0,durationMs:12e3}):c.succeeded?x(`已成功热更新至 ${It(c.toVersion)}`,{durationMs:6e3}):x(`上次更新未完成：${c.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return r}catch{return null}}}}var Hr=600,jo=6e4;function Dr(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let l=Math.floor(a/60),i=a%60;if(l<24)return i>0?`${l} 小时 ${i} 分钟`:`${l} 小时`;let o=Math.floor(l/24),p=l%24;return p>0?`${o} 天 ${p} 小时`:`${o} 天`}function _o(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),l=null,i=!1,o=null,p=null,f="normal",u=null,d=null,g=null,m,h=!1,C=()=>{Fe("systemModal")};Ye({id:"systemModal",onClose:C}),a.onclick=C;let L=()=>{m!==void 0&&(window.clearTimeout(m),m=void 0)},T=(H,U)=>{f=H,t.onLifecycleModeChange(H,U)},P=()=>{L(),m=window.setTimeout(()=>{$()},Hr)};async function $(){if(!(h||f!=="restarting")){h=!0;try{let H=await e.getSystemStatus();if(u&&H.bootId&&H.bootId!==u){L(),l=H,o=null,g=null,u=null,d=null,p=null,T("normal"),e.resumeAutoSync(),nn("systemModal")&&B(),x(`AgentBoard 已重启完成（PID ${H.pid}）`),await t.onRestartCompleted();return}if((d?Date.now()-d:0)>=jo){L(),g="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",T("normal"),nn("systemModal")&&B(),x(g,{isError:!0});return}P()}catch{if((d?Date.now()-d:0)>=jo){L(),g="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",T("normal"),nn("systemModal")&&B(),x(g,{isError:!0});return}P()}finally{h=!1}}}async function S(){if(f!=="restarting"){i=!0,o=null,nn("systemModal")&&B();try{l=await e.getSystemStatus(),o=null,g=null,f==="stopped"&&(T("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(H){o=H.message||"无法连接到 AgentBoard 服务"}finally{i=!1,nn("systemModal")&&B()}}}function j(H){if(!H)return"";let U=[];return H.runningTaskCount>0&&U.push(`${H.runningTaskCount} 个进行中工单`),H.activeMergeCount>0&&U.push(`${H.activeMergeCount} 个在途合并`),H.activeTestCount>0&&U.push(`${H.activeTestCount} 个在途测试`),U.join("、")}async function K(){if(p||f==="restarting")return;let H=j(l),U=H?`当前仍有 ${H}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await tt(U,"重启 AgentBoard","确认重启",!1)){p="restart",o=null,g=null,u=l?.bootId||null,B();try{let Z=await e.restartSystem();!u&&Z.bootId&&(u=Z.bootId),p=null,d=Date.now(),T("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),B(),P()}catch(Z){p=null;let w=Z.message||"发起重启失败";o=w,B(),x(`重启失败：${w}`,{isError:!0})}}}async function y(){if(p||f==="restarting")return;let H=j(l),U=H?`当前仍有 ${H}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await tt(U,"关闭 AgentBoard","确认关闭",!0)){p="shutdown",o=null,g=null,B();try{await e.shutdownSystem(),p=null,L(),e.stopAutoSync(),T("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),B(),x("已发送关闭指令，AgentBoard 服务正在停止")}catch(Z){p=null;let w=Z.message||"发起关闭失败";o=w,B(),x(`关闭失败：${w}`,{isError:!0})}}}async function I(){if(!i){i=!0,o=null,B();try{let H=await e.getSystemStatus();l=H,T("normal"),e.resumeAutoSync(),x(`已重新连接到 AgentBoard（PID ${H.pid}）`),await t.onRestartCompleted()}catch(H){o=H.message||"服务尚未启动，暂时无法连接",x("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,nn("systemModal")&&B()}}}function B(){let H=l,U=f==="restarting",X=f==="stopped",Z=!!H?.isUpdating,w=U||X||Z||p!==null,D=H?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(It(H.version))}</span>
              <span class="tag">${H.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${H.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${H.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${s(H.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${s(et(H.startedAtUtc))}">${s(Dr(H.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${H.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${H.runningTaskCount} 工单 · ${H.activeMergeCount} 合并 · ${H.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",N="";if(U)N=`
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
      `;else if(X)N=`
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
      `;else if(Z)N=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let E=j(H);E&&(N=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(E)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let O=g||o,A=O?`<div class="banner banner-err">${s(O)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${D}
        ${N}
        ${A}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ye("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${w?"disabled":""}>
              ${ye("refresh",13)}<span>${p==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ye("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${w?"disabled":""}>
              ${ye("power",13)}<span>${p==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${X?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||U?"disabled":""}>
              ${ye("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let q=n.querySelector("#systemRestartBtn");q&&(q.onclick=()=>{K()});let r=n.querySelector("#systemShutdownBtn");r&&(r.onclick=()=>{y()});let c=n.querySelector("#systemRefreshBtn");c&&(c.onclick=()=>{S()});let b=n.querySelector("#systemReconnectBtn");b&&(b.onclick=()=>{I()})}return{open(){Ke("systemModal"),B(),f!=="restarting"&&f!=="stopped"&&S()},reconnect(){return I()},getMode(){return f}}}var Fn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Vo(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],l=n[2],i=n[3];return`#${a}${a}${l}${l}${i}${i}`.toLowerCase()}return t}function zo(e,t={}){let n=Vo(t.initialColor||Fn[0]);e.innerHTML=`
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
        ${Fn.map(f=>`
          <button type="button" class="color-preset-dot ${f.toLowerCase()===n?"is-active":""}" data-preset-color="${f}" style="background:${f};" title="${f}" aria-label="选择颜色 ${f}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),l=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),o=Array.from(e.querySelectorAll("[data-preset-color]")),p=(f,u)=>{n=Vo(f,n),a.value=n,i.value=n,l.style.background=n;for(let d of o)d.classList.toggle("is-active",(d.dataset.presetColor||"").toLowerCase()===n);u&&t.onChange?.(n)};a.addEventListener("input",()=>{p(a.value,!0)}),i.addEventListener("input",()=>{let f=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(f)&&p(f,!0)}),i.addEventListener("blur",()=>{p(i.value,!0)});for(let f of o)f.onclick=()=>{p(f.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:f=>p(f,!1)}}function Ko(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),l=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),p=document.getElementById("tagParent"),f=document.getElementById("tagColorPickerHost"),u=document.getElementById("tagDesc"),d=document.getElementById("tagDefaultModelHost"),g=document.getElementById("tagDefaultPreset"),m=document.getElementById("tagDefaultWalkthrough"),h=document.getElementById("tagDefaultWorkflowId"),C=document.getElementById("tagWorkflowMeta"),L=document.getElementById("tagWorkflowInputsHost"),T=document.getElementById("tagPromptHint"),P=document.getElementById("tagSortOrder"),$=document.getElementById("tagDeletePolicy"),S=zo(f,{initialColor:Fn[0]}),j=null,K=null,y=null,I=[],B=[],H={},U=0,X=async(A=!0,q)=>{try{let r=++U;H=A?{...H,..._t(L)}:{};let c=q!==void 0?q||"":h.value;c&&!Array.from(h.options).some(E=>E.value===c)&&(h.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(c)}">${s(c)}</option>`,h.value=c);try{I=await cn(e,j?.activeRepositoryId)}catch{I=[]}if(r!==U)return;h.innerHTML=dn(I,c,"（不指定 / 继承父级或默认）"),h.value=c;let b=I.find(E=>E.canonicalRef===c);if(C.textContent=b?[b.description,b.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!c){B=[],L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{B=await un(e,c)}catch{B=[]}if(r!==U)return;L.innerHTML=Sn(B,H,!1,"tag")}catch{}},Z=(A,q="")=>{if(!j)return;let r=sn(j.snapshot?.tags||[]);p.innerHTML=['<option value="">（根级标签）</option>',...r.filter(E=>E.tag.id!==A).map(E=>`<option value="${E.tag.id}">${"　".repeat(E.depth)}${s(E.tag.name)}</option>`)].join("");let c=wt(j);y?y.setState({boardState:j,adapterName:c,value:q,includeTierOptions:!0}):y=Ut(d,{transport:e,boardState:j,adapterName:c,value:q,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let b=[...new Set(["default",...j.config?.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...b.map(E=>`<option value="${s(E)}">${E==="default"?"默认验证":E==="skip"?"跳过验证":s(E)}</option>`)].join("")},w=(A=null)=>{K=null,i.textContent=A?`新建子标签（父标签 #${A}）`:"新建标签",l.reset(),S.setValue(Fn[0]),P.value="0",m.value="",H={},h.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',h.value="",Z(null,""),p.value=A?String(A):"",X(!1,"")},D=A=>{K=A.id,i.textContent=`编辑标签 #${A.id}：${A.name}`,Z(A.id,A.defaultModel||""),o.value=A.name,p.value=A.parentId?String(A.parentId):"",S.setValue(A.color||Fn[0]),u.value=A.description||"",g.value=A.defaultVerifyPreset||"",m.value=A.defaultRequireWalkthrough===!0?"true":A.defaultRequireWalkthrough===!1?"false":"",H=A.defaultWorkflowInputs?{...A.defaultWorkflowInputs}:{},T.value=A.promptHint||"",P.value=String(A.sortOrder||0),X(!0,A.defaultWorkflowId||"")},N=()=>{if(!j)return;let A=j.snapshot?.tags||[],q=sn(A);if(q.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=q.map(({tag:c,depth:b})=>`
      <div class="tag-tree-row" style="padding-left:${b*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(c.color)};"></span>
          <strong>${s(c.name)}</strong>
          ${c.defaultModel?`<span class="tag">${s(c.defaultModel)}</span>`:""}
          ${c.defaultVerifyPreset?`<span class="tag">${s(c.defaultVerifyPreset)}</span>`:""}
          ${c.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(ln(c.defaultWorkflowId))}</span>`:""}
          ${c.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':c.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${c.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${c.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${c.id}">删</button>
        </div>
      </div>
    `).join("");let r=new Map((j.snapshot?.tags||[]).map(c=>[c.id,c]));a.querySelectorAll("[data-add-child]").forEach(c=>{c.onclick=()=>w(Number(c.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(c=>{c.onclick=()=>{let b=r.get(Number(c.dataset.editTag));b&&D(b)}}),a.querySelectorAll("[data-del-tag]").forEach(c=>{c.onclick=()=>{let b=Number(c.dataset.delTag);(async()=>{try{await e.deleteTag(b,$.value),x("标签已移除"),K===b&&w(),await t()}catch(E){x(`删除失败：${E.message}`)}})()}})},O=()=>{y?.destroy(),y=null,Fe("tagModal")};return Ye({id:"tagModal",onClose:O}),document.getElementById("closeTagModalBtn").onclick=O,document.getElementById("resetTagFormBtn").onclick=()=>w(),h.onchange=()=>{H={},X(!1,h.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let A=await e.seedDefaultTags();x(A.createdCount>0?`已补充导入 ${A.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(A){x(`导入默认标签失败：${A.message}`)}})()},l.addEventListener("submit",A=>{A.preventDefault(),(async()=>{try{let q=p.value?Number(p.value):null,r={name:o.value.trim(),color:S.getValue()||Fn[0],description:u.value.trim(),sortOrder:Number(P.value)||0},c=y?.getValue()||"",b=h.value?Tn({...H,..._t(L)}):void 0;K!==null?(q!==null?r.parentId=q:r.clearParentId=!0,c?r.defaultModel=c:r.clearDefaultModel=!0,g.value?r.defaultVerifyPreset=g.value:r.clearDefaultVerifyPreset=!0,m.value==="true"?r.defaultRequireWalkthrough=!0:m.value==="false"?r.defaultRequireWalkthrough=!1:r.clearDefaultRequireWalkthrough=!0,h.value?(r.defaultWorkflowId=h.value,b?r.defaultWorkflowInputs=b:r.clearDefaultWorkflowInputs=!0):(r.clearDefaultWorkflowId=!0,r.clearDefaultWorkflowInputs=!0),T.value.trim()?r.promptHint=T.value.trim():r.clearPromptHint=!0,await e.updateTag(K,r),x("标签已更新")):(q!==null&&(r.parentId=q),c&&(r.defaultModel=c),g.value&&(r.defaultVerifyPreset=g.value),m.value==="true"?r.defaultRequireWalkthrough=!0:m.value==="false"&&(r.defaultRequireWalkthrough=!1),h.value&&(r.defaultWorkflowId=h.value,b&&(r.defaultWorkflowInputs=b)),T.value.trim()&&(r.promptHint=T.value.trim()),await e.createTag(r),x("标签已创建")),w(),await t()}catch(q){x(`保存标签失败：${q.message}`)}})()}),{open(A){j=A,w(),N(),Ke("tagModal",{focusSelector:"#tagName"})},refresh(A){j=A,n.classList.contains("hidden")||(y?.setState({boardState:A}),N())}}}function Go(e,t,n){let a=document.getElementById("taskModal"),l=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),p=document.getElementById("inDesc"),f=document.getElementById("inPriority"),u=document.getElementById("inMode"),d=document.getElementById("taskAutoMergeWrap"),g=document.getElementById("taskManualNotice"),m=document.getElementById("taskAiConfigWrap"),h=document.getElementById("taskWalkthroughWrap"),C=document.getElementById("taskWorkflowLockNotice"),L=document.getElementById("taskWorkflowWrap"),T=document.getElementById("inWorkflowId"),P=document.getElementById("inWorkflowMeta"),$=document.getElementById("inWorkflowInputsHost"),S=document.getElementById("inAutoMerge"),j=document.getElementById("inParentTask"),K=document.getElementById("taskTierShortcutHost"),y=document.getElementById("inAdapter"),I=document.getElementById("inModelSelectorHost"),B=document.getElementById("inPreset"),H=document.getElementById("inRequireWalkthrough"),U=document.getElementById("publishFieldWrap"),X=document.getElementById("inPublish"),Z=document.getElementById("tagPicker"),w=document.getElementById("depSearchInput"),D=document.getElementById("depShowDone"),N=document.getElementById("depSelectedChips"),O=document.getElementById("depPicker"),A=document.getElementById("submitTaskBtn"),q=document.getElementById("taskAddImgBtn"),r=document.getElementById("taskAddFileBtn"),c=document.getElementById("taskAttImageInput"),b=document.getElementById("taskAttFileInput"),E=document.getElementById("taskAttDropZone"),F=document.getElementById("taskAttEmptyHint"),v=document.getElementById("taskAttList"),R=null,M=null,Y=new Set,te=new Set,W=[],J=new Set,ae=0,z=!1,re=!1,be=!1,ue=!1,ne=!1,me=null,V=!0,ie="",oe=null,de=[],pe=[],Se={},Te=0;H.onchange=()=>{be=!0};let Ie=()=>!!M?.workflowRunId,he=()=>!!(M&&(M.workflowRunId||!["Draft","Blocked","Queued"].includes(M.status))),Ae=p.placeholder||"",Ce=()=>{let we=u.value==="Manual";g.classList.toggle("hidden",!we),d.classList.toggle("hidden",we),m.classList.toggle("hidden",we),h.classList.toggle("hidden",we),p.placeholder=we?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:Ae},Ge=async(we=!0,fe)=>{try{let Me=u.value==="Workflow",Ne=Ie();if(C.classList.toggle("hidden",!Ne),u.disabled=he(),T.disabled=Ne,Ce(),L.classList.toggle("hidden",!Me),!Me){P.textContent="",$.classList.add("hidden"),$.innerHTML="";return}let G=++Te;Se=we?{...Se,..._t($)}:{};let ee=fe!==void 0?fe||"":T.value||M?.workflowId||"";ee&&!Array.from(T.options).some(ge=>ge.value===ee)&&(T.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(ee)}">${s(ee)}</option>`,T.value=ee);try{de=await cn(e,R?.activeRepositoryId)}catch{de=[]}if(G!==Te)return;T.innerHTML=dn(de,ee),T.value=ee;let Q=de.find(ge=>ge.canonicalRef===ee);if(P.textContent=Q?[Q.description,Q.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):ee?"":"请选择要执行的工作流模板",!ee){pe=[],$.classList.add("hidden"),$.innerHTML="";return}$.classList.remove("hidden"),$.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{pe=await un(e,ee)}catch{pe=[]}if(G!==Te)return;$.innerHTML=Sn(pe,Se,Ne,"task")}catch{}},ot=()=>{xn(K,R,{adapterName:y.value,model:me||oe?.getValue()||""},{onSelectTier:(fe,Me)=>{if(z=!0,V=!1,me=fe,Me.isConfigured){if(R?.adapters?.some(Ne=>Ne.name.toLowerCase()===Me.adapterName.toLowerCase())){let Ne=R.adapters.find(G=>G.name.toLowerCase()===Me.adapterName.toLowerCase()).name;y.value=Ne}_e(y.value,Me.model)}else _e(y.value,fe),x(`${fe.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);ot()},onOpenTierConfig:n?()=>{n()}:void 0});let we=K.querySelector(".tier-shortcut-bar");if(we&&R){let fe=wt(R),Me=R.config?.defaultModel||"pro",Ne=document.createElement("button");Ne.type="button",Ne.className=`btn btn-xs${V?" btn-primary":""}`,Ne.title=`跟随当前默认配置（${fe} / ${Me}），默认配置变更时未开始工单会自动同步`,Ne.textContent=V?"✓ 跟随默认":"跟随默认",Ne.onclick=()=>{z=!0,V=!0,me=null,y.value=fe,_e(fe,Me)},we.appendChild(Ne)}},We=()=>JSON.stringify({title:o.value,desc:p.value,priority:f.value,mode:u.value,workflowId:T.value,workflowInputs:u.value==="Workflow"?{...Se,..._t($)}:{},autoMerge:S.value,parent:j.value,adapter:y.value,model:oe?.getValue()||"",preset:B.value,walkthrough:H.checked,publish:X.checked,deps:[...Y].sort((we,fe)=>we-fe),tags:[...te].sort((we,fe)=>we-fe),attIds:W.map(we=>we.id)}),Nt=()=>a.classList.contains("hidden")?!1:ae>0||J.size>0?!0:We()!==ie,He=()=>{F.classList.toggle("hidden",W.length>0||ae>0);let we=ae>0?`<span class="tag tag-wait">⏳ 正在上传 ${ae} 个附件...</span>`:"";v.innerHTML=Ws(W,e)+we,Gn(v,W,e,{onRemovePending:async fe=>{W=W.filter(Me=>Me.id!==fe.id),He(),J.has(fe.id)&&(J.delete(fe.id),await e.deleteAttachment(fe.id).catch(()=>{}))}})},Oe=async we=>{if(we.length!==0){ae+=we.length,He();try{let fe=await ms(we,e,{maxCount:50,currentCount:W.length});for(let Me of fe)W.push(Me),J.add(Me.id);fe.length>0&&x(`已添加 ${fe.length} 个附件`)}catch(fe){x(`上传附件失败：${fe.message}`)}finally{ae=Math.max(0,ae-we.length),He()}}};q.onclick=()=>{c.value="",c.click()},r.onclick=()=>{b.value="",b.click()},c.onchange=()=>{let we=c.files?Array.from(c.files):[];we.length>0&&Oe(we)},b.onchange=()=>{let we=b.files?Array.from(b.files):[];we.length>0&&Oe(we)},Mn(E,we=>{Oe(we)}),Mn(p,we=>{Oe(we)}),p.addEventListener("paste",we=>{let fe=Kn(we.clipboardData);fe.length>0&&(we.preventDefault(),Oe(fe))});let _e=(we,fe)=>{if(!R)return;let Me=R.modelsByAdapter?.[we]||[],Ne=fe||Me[0]?.modelId||"";oe?oe.setState({boardState:R,adapterName:we,value:Ne}):oe=Ut(I,{transport:e,boardState:R,adapterName:we,value:Ne,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{z=!0,V=!1,me=null,ot()}}),ot()},it=()=>{if(!R)return;let we=sn(R.snapshot.tags||[]);if(we.length===0){Z.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}Z.innerHTML=we.map(({tag:fe,depth:Me})=>{let Ne=te.has(fe.id)?"checked":"",G=[fe.defaultModel?`模型:${fe.defaultModel}`:"",fe.defaultVerifyPreset?`验证:${fe.defaultVerifyPreset}`:"",fe.defaultWorkflowId?`工作流:${fe.defaultWorkflowId}`:"",fe.defaultRequireWalkthrough===!0?"需WT":fe.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Me*14+4}px;">
          <input type="checkbox" value="${fe.id}" ${Ne} />
          <span class="color-dot" style="background:${s(fe.color)};"></span>
          <span>${s(fe.name)}</span>
          ${G?`<span class="task-id">(${s(G)})</span>`:""}
        </label>
      `}).join(""),Z.querySelectorAll('input[type="checkbox"]').forEach(fe=>{fe.onchange=()=>{let Me=Number(fe.value);fe.checked?te.add(Me):te.delete(Me),!M&&R&&st(R.snapshot?.tags||[])}})},st=we=>{let fe=new Map(we.map(Q=>[Q.id,Q])),Me=null,Ne=null,G=null,se=null,ee=null;for(let Q of te){let ge=Q,Be=new Set;for(;ge&&!Be.has(ge);){Be.add(ge);let Pe=fe.get(ge);if(!Pe)break;!Me&&Pe.defaultModel&&(Me=Pe.defaultModel),!Ne&&Pe.defaultVerifyPreset&&(Ne=Pe.defaultVerifyPreset),!se&&Pe.defaultWorkflowId?(se=Pe.defaultWorkflowId,Pe.defaultWorkflowInputs&&Object.keys(Pe.defaultWorkflowInputs).length>0&&(ee={...Pe.defaultWorkflowInputs})):!ee&&Pe.defaultWorkflowInputs&&Object.keys(Pe.defaultWorkflowInputs).length>0&&(ee={...Pe.defaultWorkflowInputs}),G===null&&typeof Pe.defaultRequireWalkthrough=="boolean"&&(G=Pe.defaultRequireWalkthrough),ge=Pe.parentId}}if(!z&&Me){let Q=Cn(Me);if(Q&&R){V=!1,me=Q;let ge=us(R,Q);if(ge.isConfigured){let Be=(R.adapters||[]).find(Pe=>Pe.name.toLowerCase()===ge.adapterName.toLowerCase());Be&&(y.value=Be.name),_e(y.value,ge.model)}else _e(y.value,Me)}else V=!1,me=null,_e(y.value,Me)}else if(!z&&!Me&&R){V=!0,me=null;let Q=wt(R);y.value=Q,_e(Q,R.config?.defaultModel||"pro")}if(!re&&Ne&&(B.value=Ne),!be){let Q=!!j.value;H.checked=Q?!1:G!==null?G:!!R?.config?.requireWalkthroughByDefault}!ue&&!ne&&(se?(u.value="Workflow",Se=ee?{...ee}:{},Ge(!0,se)):u.value==="Workflow"&&(u.value="AutoImplement",T.value="",Se={},Ge(!1,"")))},je=()=>{if(!R)return;let we=R.snapshot?.tasks||[],fe=new Map((R.snapshot?.tags||[]).map(Q=>[Q.id,Q])),Me=new Map(we.map(Q=>[Q.id,Q])),Ne=w.value.trim().toLowerCase(),G=D.checked,se=M?.id??-1;Y.size===0?N.innerHTML='<span class="task-id">未选择前置工单</span>':(N.innerHTML=[...Y].map(Q=>{let ge=Me.get(Q),Be=ge?`#${ge.id} ${ge.title}`:`#${Q}`;return`<span class="chip">#${Q} ${s(ge?ge.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${Q}" title="${s(Be)}">×</button></span>`}).join(""),N.querySelectorAll("[data-remove-dep]").forEach(Q=>{Q.onclick=()=>{Y.delete(Number(Q.dataset.removeDep)),je()}}));let ee=we.filter(Q=>!Q.isArchived&&Q.id!==se&&Q.status!=="Cancelled").filter(Q=>G||Q.status!=="Done"||Y.has(Q.id)).filter(Q=>{if(!Ne)return!0;let ge=Ne.startsWith("#")?Ne.slice(1):Ne,Be=(Q.tagIds||[]).map(Pe=>fe.get(Pe)?.name||"").join(" ").toLowerCase();return String(Q.id).includes(ge)||Q.title.toLowerCase().includes(Ne)||(Mt[Q.status]||Q.status).toLowerCase().includes(Ne)||Be.includes(Ne)}).sort((Q,ge)=>{let Be=Q.status==="Done"?1:0,Pe=ge.status==="Done"?1:0;return Be!==Pe?Be-Pe:ge.id-Q.id});O.innerHTML=ee.length>0?ee.slice(0,80).map(Q=>{let ge=Y.has(Q.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${Q.id}" ${ge} />
              <span class="status-badge st-${s(Q.status)}">${s(Mt[Q.status]||Q.status)}</span>
              <span class="task-key task-key-sm">#${Q.id}</span>
              <span class="picker-text">${s(Q.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',O.querySelectorAll('input[type="checkbox"]').forEach(Q=>{Q.onchange=()=>{let ge=Number(Q.value);Q.checked?Y.add(ge):Y.delete(ge),je()}})};y.onchange=()=>{z=!0,V=!1,me=null;let we=y.value,fe=oe?.getValue()||"",Me=R?.modelsByAdapter?.[we]||[],Ne=Me.some(G=>G.modelId.toLowerCase()===fe.toLowerCase());_e(we,Ne?fe:Me[0]?.modelId||fe)},B.onchange=()=>{re=!0},u.onchange=()=>{ue=!0,Ge(!0)},T.onchange=()=>{ne=!0,Se={},Ge(!1,T.value)},j.onchange=()=>{!M&&R&&st(R.snapshot?.tags||[])},w.oninput=je,D.onchange=je;let lt=(we,fe,Me,Ne,G,se)=>{R=we,y.innerHTML=(we.adapters||[]).map(ge=>`<option value="${s(ge.name)}">${s(ge.displayName||ge.name)} (${ge.isAvailable?"就绪":"未连"})</option>`).join(""),y.value=Ne;let ee=[...new Set(["default",...we.config?.verifyPresets||[],"skip"])];B.innerHTML=ee.map(ge=>`<option value="${s(ge)}">${ge==="default"?"默认验证":ge==="skip"?"跳过验证":s(ge)}</option>`).join(""),B.value=ee.includes(se)?se:"default";let Q=(we.snapshot?.tasks||[]).filter(ge=>!ge.isArchived&&ge.id!==fe&&ge.status!=="Cancelled");j.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...Q.map(ge=>`<option value="${ge.id}">#${ge.id} [${s(Mt[ge.status]||ge.status)}] ${s(ge.title)}</option>`)].join(""),j.value=Me?String(Me):"",_e(Ne,G),w.value="",D.checked=!1,it(),je()},kt=(we,fe=null,Me)=>{M=null,z=!1,re=!1,be=!1,ue=!1,ne=!1,V=!0,me=null,Y=new Set,te=new Set,W=[],J=new Set,ae=0,pe=[],Se={},l.textContent=fe?`派发子工单（父工单 #${fe}）`:"新建工单",A.textContent="创建工单",U.classList.remove("hidden"),i.reset(),f.value="50",u.value="AutoImplement",u.disabled=!1,T.disabled=!1,T.innerHTML='<option value="">— 请选择工作流模板 —</option>',T.value="",S.value=we.config.autoMergeByDefault?"true":"false",H.checked=fe?!1:!!we.config.requireWalkthroughByDefault,X.checked=!0,lt(we,null,fe,wt(we),we.config.defaultModel||"pro","default"),Ge(!1,""),He(),Me?.title&&(o.value=Me.title),Me?.description&&(p.value=Me.description),ie=We(),Ke("taskModal",{focusSelector:"#inTitle"})},xt=(we,fe,Me)=>{if(M=fe,z=!1,re=!0,be=!0,ue=!0,ne=!!fe.workflowId,pe=[],Se=fe.workflowInputs?{...fe.workflowInputs}:{},V=fe.modelSource==="default",me=fe.modelSource?.startsWith("tier:")?Cn(fe.modelSource.slice(5)):null,Y=new Set(fe.dependencyIds||[]),te=new Set(fe.tagIds||[]),W=Me?[...Me]:[],J=new Set,ae=0,l.textContent=`编辑工单 #${fe.id}`,A.textContent="保存修改",U.classList.add("hidden"),o.value=fe.title,p.value=fe.description,f.value=String(fe.priority),!Array.from(u.options).some(se=>se.value===fe.executionMode)&&fe.executionMode){let se=document.createElement("option");se.value=fe.executionMode,se.textContent=fe.executionMode,se.hidden=!0,u.appendChild(se)}u.value=fe.executionMode||"AutoImplement";let G=fe.workflowId||"";if(T.innerHTML=G?`<option value="">— 请选择工作流模板 —</option><option value="${s(G)}">${s(G)}</option>`:'<option value="">— 请选择工作流模板 —</option>',T.value=G,S.value=fe.autoMerge?"true":"false",H.checked=!!fe.requireWalkthrough,lt(we,fe.id,fe.parentTaskId??null,fe.adapterName,fe.model,fe.verifyPreset),Ge(!0,G),He(),ie=We(),Ke("taskModal",{focusSelector:"#inTitle"}),!Me){let se=fe.id;e.getTask(se).then(ee=>{if(M?.id===se&&ee?.detail?.attachments){let Q=W.filter(ge=>J.has(ge.id));W=[...ee.detail.attachments,...Q],He(),ie=We()}}).catch(()=>{})}},Vt=()=>{let we=[...J];J.clear();for(let fe of we)e.deleteAttachment(fe).catch(()=>{})},mt=()=>{Vt(),oe?.destroy(),oe=null,Fe("taskModal"),M=null,W=[]};return Ye({id:"taskModal",onClose:mt,hasUnsavedChanges:Nt,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=mt,document.getElementById("cancelTaskModalBtn").onclick=mt,i.addEventListener("submit",we=>{we.preventDefault(),(async()=>{try{let fe=y.value,Me=oe?.getValue()||"",Ne=u.value==="Manual",G=!!oe?.isCustomValue(),se=!!oe?.shouldSaveCustom();if(!Ne&&!Me){x("请选择或输入有效的模型 ID");return}if(!Ne&&G&&se&&await e.saveModel(fe,Me,Me,"开单时保存的自定义模型"),ae>0){x("请等待附件上传完成后再提交");return}let ee=j.value,Q=ee?Number(ee):void 0,ge=W.map(rt=>rt.id),Be=Ie();if(u.value==="Workflow"&&!T.value&&!Be){x("选择工作流编排模式时必须指定工作流模板");return}let Pe;if(!Be&&u.value==="Workflow"&&T.value){let rt={...Se,..._t($)};for(let $e of pe)if($e.required&&!(rt[$e.name]??"").trim()){x(`请填写工作流必填参数：${$e.name}`);return}Pe=Tn(rt)}let qe={title:o.value.trim(),description:p.value.trim(),priority:Number(f.value),executionMode:u.value,autoMerge:S.value==="true",requireWalkthrough:H.checked,verifyPreset:B.value,dependencyIds:[...Y],tagIds:[...te],attachmentIds:ge};if(M)Be||he()?delete qe.executionMode:u.value==="Workflow"&&T.value?(qe.workflowId=T.value,Pe?qe.workflowInputs=Pe:M.workflowInputs&&Object.keys(M.workflowInputs).length>0&&(qe.clearWorkflowInputs=!0)):(M.workflowId&&(qe.clearWorkflowId=!0),M.workflowInputs&&Object.keys(M.workflowInputs).length>0&&(qe.clearWorkflowInputs=!0)),z&&(V?qe.useDefaultModel=!0:me?(qe.adapterName="auto",qe.model=me):(qe.adapterName=fe,qe.model=Me)),Q?qe.parentTaskId=Q:qe.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(M.status)||M.executionMode==="Manual"&&M.status==="Waiting"&&M.waitKind==="HumanAction"||delete qe.dependencyIds,await e.updateTask(M.id,qe),J.clear(),x(`工单 #${M.id} 已保存修改`);else{V||(me?(qe.adapterName="auto",qe.model=me):z&&(qe.adapterName=fe,qe.model=Me)),Q&&(qe.parentTaskId=Q),u.value==="Workflow"&&T.value&&(qe.workflowId=T.value,Pe&&(qe.workflowInputs=Pe)),qe.publishImmediately=X.checked;let rt=await e.createTask(qe);J.clear(),x(`已创建工单 #${rt.id}`)}mt(),await t()}catch(fe){x(`操作失败：${fe.message}`)}})()}),{openCreate:kt,openEdit:xt,refresh:we=>{R=we,a.classList.contains("hidden")||(oe?.setState({boardState:we}),ot())},close:mt}}function Qo(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),l=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),o=document.getElementById("profRefreshBtn"),p=document.getElementById("closeTestProfilerBtn"),f="radar",u=null,d=null,g=null,m="",h="",C=!1,L="Tools/Testing/SmartTest.json",T=!1,P=()=>{a.classList.toggle("active",f==="radar"),l.classList.toggle("active",f==="slow"),i.classList.toggle("active",f==="smart")},$=()=>{if(P(),T&&!u&&f!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}f==="radar"?S():f==="slow"?j():K()},S=()=>{if(!u){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let U=u.latestProfile,X=u.activeDiagnostics||[],Z=u.recentRuns||[],w=(u.flakyTests||[]).filter(F=>F.flakyTransitions>0).length,D=U?`${Number(U.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(U.parallelismEfficiencyRatio??0)*100)}%)`:"-",N=U?ct(U.wallDurationMs):"-",O=U?`${U.totalCases} 项（${U.failedCases} 失败）`:"暂无明细",A=X.length>0?X.map(F=>`
            <div class="prof-diag-card ${F.severity==="Error"?"prof-diag-err":F.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(F.code)}</span>
                <strong>${s(F.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(F.message)}</div>
              ${F.suggestion?`<div class="prof-diag-sug">💡 ${s(F.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',q=Array.isArray(U?.stepProfiles)?U.stepProfiles:[],r=U&&q.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${U.taskId} · ${s(U.runId)}）</span></div>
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
              ${q.map(F=>`
                <tr class="${F.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(F.stepCommand)}">${F.isSerialBottleneck?"⚠ ":""}${s(F.shortLabel)}</td>
                  <td>${s(ct(F.wallDurationMs))}</td>
                  <td>${F.cumulativeCaseDurationMs>0?s(ct(F.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${F.allocatedCores} 核</td>
                  <td>${(F.effectiveParallelism??0)>0?`${Number(F.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${F.totalCases>0?`${F.totalCases}${F.failedCases>0?` (${F.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",c=Math.max(1,...Z.map(F=>F.wallDurationMs)),b=Z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${Z.length} 次）</span></div>
        <div class="prof-trend-list">
          ${Z.slice().reverse().map(F=>{let v=Math.max(4,Math.round(F.wallDurationMs/c*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${F.taskId} · ${s(F.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${F.failedCases>0?"is-fail":""}" style="width:${v}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(ct(F.wallDurationMs))} · ${Number(F.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(N)}</div>
          <div class="prof-kpi-sub">${s(O)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(D)}</div>
          <div class="prof-kpi-sub">${U?`配额 ${U.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${X.length}</div>
          <div class="prof-kpi-sub">${u.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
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
      <div class="stack-sm">${A}</div>
      ${r}
      ${b}
    `;let E=document.getElementById("profCreateOptTaskBtn");E&&(E.onclick=()=>{let F=[];if(X.length>0){F.push("## 检测到的测试瓶颈告警");for(let v of X)F.push(`- [${v.code}] ${v.title}: ${v.message}${v.suggestion?`（建议：${v.suggestion}）`:""}`);F.push("")}if((u?.slowestSuites||[]).length>0){F.push("## Top 慢测试套件/类");for(let v of(u?.slowestSuites||[]).slice(0,8))F.push(`- ${v.suiteKey}: 中位 ${(v.medianDurationMs/1e3).toFixed(1)}s（占比 ${v.sharePercent}% / ${v.caseCount} 用例）`)}H(),t("优化高耗时测试套件与并行分片效率",F.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},j=()=>{let U=u?.slowestSuites||[],X=u?.latestProfile?.topSlowCases||[],Z=u?.flakyTests||[],w=U.length>0?`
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
              ${U.map(O=>{let A=O.deltaVsBaselineMs?`${O.deltaVsBaselineMs>0?"+":""}${ct(O.deltaVsBaselineMs)}`:"-",q=(O.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(O.suiteKey)}</td>
                    <td>${s(ct(O.medianDurationMs))}</td>
                    <td>${s(ct(O.latestDurationMs))}</td>
                    <td ${q}>${s(A)}</td>
                    <td>${O.caseCount}</td>
                    <td>${Number(O.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',D=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${X.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${X.map(O=>`
                <tr>
                  <td class="mono">${s(O.suiteKey)}</td>
                  <td class="mono">${s(O.caseName)}</td>
                  <td>${s(ct(O.durationMs))}</td>
                  <td>${s(O.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",N=Z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${Z.map(O=>`
                <tr>
                  <td class="mono">${s(`${O.suiteKey}.${O.caseName}`)}</td>
                  <td><strong style="color:${O.flakyTransitions>0?"var(--warn)":"inherit"};">${O.flakyTransitions}</strong></td>
                  <td>${O.passCount} / ${O.failCount}</td>
                  <td class="text-muted">${s(O.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${w}
      ${D}
      ${N}
    `},K=()=>{let U=d?.configHealth||u?.configHealth,X=U?`${U.status}${U.hotReloaded?" · 已热重载":""}`:"未检测",Z=d?.previewSteps||[],w=(g?.projectGraph?.length?g.projectGraph:d?.projectGraph)||[],D=g?JSON.stringify(g.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(X)}</strong>
          ${U?.preset?`<span class="tag">preset: ${s(U.preset)}</span>`:""}
          ${U?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${s(U?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${s(U?.externalSmartTestPath||"未独立外置")}
        </div>
        ${U?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${U.warnings.map(s).join("；")}</div>`:""}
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
          <input id="profForceFullCb" type="checkbox" ${C?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${Z.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${Z.length} 步${d?.detectedPreset?` · 识别生态 ${s(d.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${Z.map(b=>`
                <tr>
                  <td>${b.index}</td>
                  <td>${s(b.shortLabel)}</td>
                  <td class="mono">${b.parallelBatchId?s(b.parallelBatchId):"串行"}${b.overrideMaxCpuCores?` · ${b.overrideMaxCpuCores}核(off=${b.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(b.command)}</td>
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
              ${w.slice(0,20).map(b=>{let E=Array.isArray(b.coveredTestIds)?b.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(b.name)}</strong></td>
                    <td>${b.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(b.directoryPrefix||b.relativePath)}</td>
                    <td class="mono">${E.length>0?s(E.join(", ")):"-"}</td>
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
            <input id="profWritePathInput" type="text" class="mono" value="${s(L)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(g.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(g.notes||[]).map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(D)}</pre>
      `:""}
    `;let N=document.getElementById("profPresetSelect");N.value=m,N.onchange=()=>{m=N.value};let O=document.getElementById("profChangedPathsInput");O.onchange=()=>{h=O.value};let A=document.getElementById("profForceFullCb");A.onchange=()=>{C=A.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{I()},document.getElementById("profGenerateDraftBtn").onclick=()=>{B(!1)};let q=document.getElementById("profWritePathInput");q&&(q.onchange=()=>{L=q.value.trim()||"Tools/Testing/SmartTest.json"});let r=document.getElementById("profCopyDraftBtn");r&&D&&(r.onclick=()=>{vt(D,"已复制推荐 SmartTest JSON")});let c=document.getElementById("profWriteDraftBtn");c&&(c.onclick=()=>{(async()=>{let b=(q?.value||L).trim()||"Tools/Testing/SmartTest.json";await tt(`确定将自动生成的推荐分片配置写入仓库文件 ${b} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await B(!0,b)})()})},y=async()=>{T=!0;try{$(),u=await e.getTestProfiler(15,15)}catch(U){x(`加载测试性能画像失败：${U.message}`)}finally{T=!1;try{$()}catch(U){x(`渲染测试性能画像失败：${U.message}`)}}},I=async()=>{try{let U=h.split(/[,;\n]/).map(X=>X.trim()).filter(Boolean);d=await e.previewSmartTest({preset:m||void 0,changedPaths:U.length>0?U:void 0,forceFull:C}),$()}catch(U){x(`预览智能分片失败：${U.message}`)}},B=async(U,X)=>{try{g=await e.generateSmartTest({preset:m||void 0,writeFile:U,outputPath:X||L}),U?(x(g.writtenFilePath?`已写入 ${g.writtenFilePath}`:"已写入推荐配置文件"),await I()):$()}catch(Z){x(`生成推荐分片配置失败：${Z.message}`)}},H=()=>{Fe("testProfilerModal")};return Ye({id:"testProfilerModal",onClose:H}),p.onclick=H,o.onclick=()=>{f==="smart"?I():y()},a.onclick=()=>{f="radar",$()},l.onclick=()=>{f="slow",$()},i.onclick=()=>{f="smart",$(),d||I()},{open:async()=>{f="radar",Ke("testProfilerModal"),await y()},reset:()=>{u=null,d=null,g=null},close:H}}var Xo="agentboard.theme",Ma=new Set,Bn=Wr(),Yo=null,Jo=!1;function Wr(){try{let e=window.localStorage.getItem(Xo);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Fr(e){try{window.localStorage.setItem(Xo,e)}catch{}}function Zo(){return Bn}function Ba(){return Bn==="light"||Bn==="dark"?Bn:Yo||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Ia(){let e=Ba(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Bn,t.style.colorScheme=e;for(let n of Ma)n(e,Bn);return e}function ei(){if(!Jo&&(Jo=!0,Ia(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Bn==="system"&&Ia()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function ti(e){return Bn=e,Fr(e),Ia()}function ni(e){return Ma.add(e),()=>Ma.delete(e)}function Pa(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var Nr=new Set(["Draft","Blocked","Queued"]),Or=new Set(["Planning","Running","Waiting","MergeQueued"]),qr=new Set(["Done","Cancelled"]),si=8,Dt=null;function ns(e){Dt&&Dt.container===e&&(e.removeEventListener("scroll",Dt.onScroll),e.removeEventListener("click",Dt.onClick),e.removeEventListener("keydown",Dt.onKeyDown),Dt.resizeObserver&&Dt.resizeObserver.disconnect(),Dt.scrollRafId!==null&&window.cancelAnimationFrame(Dt.scrollRafId),Dt.measureRafId!==null&&window.cancelAnimationFrame(Dt.measureRafId),Dt=null),delete e.dataset.vboardMounted}function li(e,t){let n=Dt;if(!n||n.container!==e)return;let a=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(a<0)return;let l=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:l,behavior:"smooth"})}function di(e,t,n,a){let{snapshot:l,mergeQueue:i}=t,o=Array.isArray(l?.tasks)?l.tasks:[],p=Array.isArray(l?.tags)?l.tags:[],f=new Map(p.map(c=>[c.id,c])),u=new Map;for(let c of l?.scheduledTasks||[])if(c.hasOverlapWarning&&c.lastTaskId){let b=u.get(c.lastTaskId)||[];b.push(c),u.set(c.lastTaskId,b)}let d=new Set(l?.staleSessionTaskIds||[]),g=l?.sessionActivities||{},m=l?.unreadMessageCounts||{},h=Yr(o,l?.subtaskProgressByTaskId),C=lo(t.testQueue),L=co(i),T=i?.active??null,P=new Map(o.map(c=>[c.id,c])),$=l?.statusEnteredAtUtcByTaskId||{},S={boardState:t,taskById:P,tagById:f,blockingSchedulesByTaskId:u,staleSet:d,sessionActivities:g,unreadCounts:m,subtaskProgressMap:h,testRunByTaskMap:C,mergeEntryByTaskMap:L,activeMerge:T,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},j=c=>!c.isArchived&&(c.status==="Failed"||c.status==="PlanReady"||c.status==="Waiting"&&(c.waitKind==="WorkflowApproval"||c.waitKind==="HumanAction")),K=o.filter(j).sort((c,b)=>{let E=oi(c,$),F=oi(b,$);return E-F||c.id-b.id}),y=o.filter(c=>!c.isArchived&&!j(c)),I=ii(y),B=ri(I),H=y.filter(c=>Nr.has(c.status)).length,U=y.filter(c=>Or.has(c.status)).length,X=y.filter(c=>qr.has(c.status)).length,Z=y.filter(c=>c.status==="Done").map(c=>c.id),w=o.filter(c=>!!c.isArchived),D=n.archivedSectionExpanded?w.length:l.archivedTaskCount??w.length,N=n.archivedSectionExpanded?ii(w,"desc"):[],O=ri(N),A=Ur(e,S,a),q=e.clientWidth||window.innerWidth||1024;A.lastContainerWidth>0&&Math.abs(q-A.lastContainerWidth)>12&&A.measuredHeights.clear(),A.lastContainerWidth=q,A.ctx=S,A.callbacks=a,A.mainParentIds=B,A.archivedParentIds=O,A.doneIds=Z,A.sectionTaskIds={attention:K.map(c=>c.id),main:y.map(c=>c.id),archived:n.archivedSectionExpanded?w.map(c=>c.id):[]};let r=jr({attentionTasks:K,mainTasksCount:y.length,mainForest:I,mainParentIds:B,notStartedCount:H,inProgressCount:U,completedCount:X,doneIds:Z,archivedCountDisplay:D,archivedForest:N,archivedParentIds:O,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:A.sectionTaskIds,containerWidth:q});A.orderedVisibleTaskIds=r.filter(c=>c.kind==="task-row").map(c=>c.task.id),A.items=r,Ca(A),ea(A,!0)}function Ur(e,t,n){if(Dt&&Dt.container===e&&e.dataset.vboardMounted==="1")return Dt;ns(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),l=e.querySelector(".vboard-window"),i={container:e,spacerEl:a,windowEl:l,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,ea(i,!1)}))},onClick:o=>Kr(o,i),onKeyDown:o=>Gr(o,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let o=e.clientWidth||0;o>0&&Math.abs(o-i.lastContainerWidth)>12?(i.lastContainerWidth=o,i.measuredHeights.clear(),Ca(i),ea(i,!0)):ea(i,!1)}),i.resizeObserver.observe(e)),Dt=i,i}function jr(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:l,mainParentIds:i,notStartedCount:o,inProgressCount:p,completedCount:f,doneIds:u,archivedCountDisplay:d,archivedForest:g,archivedParentIds:m,archivedExpanded:h,collapsedTaskIds:C,selectedTaskIds:L,sectionTaskIds:T,containerWidth:P}=e,$=y=>{let I=T[y]||[];if(I.length===0)return"";let B=I.filter(X=>L.has(X)).length,H=B>0&&B===I.length,U=B>0&&B<I.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${y}" title="${H?"取消全选本分区工单":`全选本分区全部 ${I.length} 条工单`}">
        <input type="checkbox" class="section-select-check${U?" is-partial":""}" data-section-select="${y}" ${H?"checked":""} />
      </label>
    `},S=n.filter(y=>y.status==="Failed").length,j=n.filter(y=>y.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${S>0?`<span class="tag tag-err">需介入 ${S}</span>`:""}
          ${j>0?`<span class="tag tag-warn">待审核 ${j}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ye("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((y,I)=>{t.push({kind:"task-row",key:`task:att:${y.id}`,section:"attention",task:y,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:I===n.length-1,estimatedHeight:Ea(y,P)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:l.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("main")}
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
          ${u.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${ye("archive",13)}<span>归档已完成 (${u.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let K=ai(l,C);if(K.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):K.forEach((y,I)=>{t.push({kind:"task-row",key:`task:main:${y.node.task.id}`,section:"main",task:y.node.task,depth:y.depth,hasChildren:y.hasChildren,isExpanded:y.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:y.node.parentInSameSection,isLastInSection:I===K.length-1,estimatedHeight:Ea(y.node.task,P)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:h?48:44,isSolo:!h,hasItems:h&&g.length>0,isCollapsed:!h,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${h?"true":"false"}">
        <div class="board-section-title-group">
          ${h?$("archived"):""}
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
    `}),h){let y=ai(g,C);y.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):y.forEach((I,B)=>{t.push({kind:"task-row",key:`task:arch:${I.node.task.id}`,section:"archived",task:I.node.task,depth:I.depth,hasChildren:I.hasChildren,isExpanded:I.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:I.node.parentInSameSection,isLastInSection:B===y.length-1,estimatedHeight:Ea(I.node.task,P)})})}return t}function Ea(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Ca(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],l=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+l}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function _r(e,t,n){if(n<=0)return 0;let a=0,l=n-1;for(;a<l;){let i=a+l+1>>1;e[i]<=t?a=i:l=i-1}return a}function ea(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),l=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=a+l,o=_r(e.offsets,a,n),p=o;for(;p<n-1&&e.offsets[p+1]<i;)p++;let f=Math.max(0,o-si),u=Math.min(n-1,p+si);if(!t&&f===e.lastRenderStart&&u===e.lastRenderEnd)return;e.lastRenderStart=f,e.lastRenderEnd=u;let d=[];for(let m=f;m<=u;m++)d.push(zr(e.items[m],e.ctx));let g=e.offsets[f]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(g)}px, 0)`,e.windowEl.innerHTML=d.join(""),Dn(),Vr(e,f)}function Vr(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,l=!1;for(let p=0;p<n.length;p++){let f=n[p],u=f.dataset.vkey;if(!u)continue;let d=f.offsetHeight;if(d>0){let g=e.measuredHeights.get(u);(g===void 0||Math.abs(g-d)>=1)&&(e.measuredHeights.set(u,d),l=!0)}}if(!l)return;Ca(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let o=i-a;e.container.scrollTop>0&&Math.abs(o)>=1&&Math.abs(o)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+o))})}function zr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let p=`vsec-${e.section}`,f=e.isSolo?"is-last-in-section":"",u=e.hasItems?"is-has-items":"is-empty",d=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${p} ${u} ${d} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let p=`vsec-${e.section}`,f=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${p} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let p=0;p<n;p++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let l=Qr(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,o=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${o}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${l}</div>
      </div>
    </div>
  `}function Kr(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let T=a.dataset.sectionSelect,P=t.sectionTaskIds[T]||[];t.callbacks.onToggleSectionSelection(P,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let p=n.closest(".card-open-folder-btn");if(p){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(p.dataset.taskId));return}let f=n.closest("[data-toggle-tree]");if(f){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(f.dataset.toggleTree));return}let u=n.closest(".card-force-wake");if(u){e.stopPropagation(),t.callbacks.onForceWake(Number(u.dataset.taskId));return}let d=n.closest(".card-archive-btn");if(d){e.stopPropagation(),t.callbacks.onArchiveTask(Number(d.dataset.taskId),d.dataset.nextArchived==="true");return}let g=n.closest(".card-approve-btn");if(g){e.stopPropagation(),t.callbacks.onApprovePlan(Number(g.dataset.taskId));return}let m=n.closest(".card-complete-manual-btn");if(m){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(m.dataset.taskId));return}let h=n.closest(".card-retry-btn");if(h){e.stopPropagation(),t.callbacks.onRetryTask(Number(h.dataset.taskId));return}let C=n.closest(".card-start-now-btn");if(C){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(C.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let T=[...t.doneIds];if(T.length===0)return;(async()=>await tt(`确定将当前看板中全部 ${T.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(T))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let L=n.closest(".task-row-card");if(L&&L.dataset.taskId){let T=Number(L.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(T,!t.ctx.selectedTaskIds.has(T),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(T)}}function Gr(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function ai(e,t){let n=[],a=(l,i)=>{for(let o of l){let p=o.children.length>0,f=!t.has(o.task.id);n.push({node:o,depth:i,hasChildren:p,isExpanded:f}),p&&f&&a(o.children,i+1)}};return a(e,0),n}function oi(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function ii(e,t="asc"){let n=new Map(e.map(d=>[d.id,d])),a=new Map,l=[];for(let d of e)if(d.parentTaskId&&n.has(d.parentTaskId)&&d.parentTaskId!==d.id){let g=a.get(d.parentTaskId)||[];g.push(d),a.set(d.parentTaskId,g)}else l.push(d);let i=t==="desc"?(d,g)=>g.id-d.id:(d,g)=>d.id-g.id;l.sort(i);for(let d of a.values())d.sort((g,m)=>g.id-m.id);let o=new Set,p=(d,g)=>{o.add(d.id);let m=a.get(d.id)||[],h=[];for(let C of m)o.has(C.id)||h.push(p(C,!0));return{task:d,children:h,parentInSameSection:g}},f=l.map(d=>p(d,!1)),u=e.filter(d=>!o.has(d.id)).sort(i);for(let d of u)o.has(d.id)||f.push(p(d,!1));return f}function ri(e){let t=[],n=a=>{for(let l of a)l.children.length>0&&(t.push(l.task.id),n(l.children))};return n(e),t}function Qr(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],l=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",o=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),p=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",f=e.status==="Waiting"&&e.waitKind==="UserPaused",u=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],g=o&&(u==="WaitingVerify"||d?.kind==="WaitingTest"),m=o&&(u==="WaitingMerge"||d?.kind==="WaitingMerge"),h=o&&(p||g||m||u==="WaitingApproval"||u==="WaitingVerify"||u==="WaitingMerge"||d?.kind==="WaitingTest"||d?.kind==="WaitingMerge"||d?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),C=h||f||l?!1:t.staleSet.has(e.id),L=(h||f||l)&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,T=t.unreadCounts[String(e.id)]||0,P=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,$=t.boardState.snapshot.mergeLockTaskId===e.id,S=t.testRunByTaskMap.get(e.id),j=f?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,K=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||p||i?"task-key-warn":"",y=a.length>0?"card-schedule-warn":"",I=e.isArchived?"card-is-archived":"",B=t.selectedTaskIds.has(e.id),H=B?"card-is-selected":"",U="";n.isTreeSection&&(n.hasChildren?U=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ye(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:U='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let X="";if(e.status==="Failed"&&e.lastError)X=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`;else if(e.status==="PlanReady"&&e.planSummary)X=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`;else if(i&&e.description){let q=e.description.split(/\r?\n/).map(r=>r.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);q&&(X=`<div class="row-excerpt row-excerpt-warn" title="${s(q)}">${s(q)}</div>`)}let Z=[];if(n.showEnteredWait){let q=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,r=Math.max(0,(Date.now()-new Date(q).getTime())/1e3);Z.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ye("clock",12)}
        <span data-live-since="${s(q)}" data-live-prefix="已等待 ">已等待 ${s(pt(r))}</span>
      </span>
    `)}if(e.status==="Waiting")if(f){let q=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";Z.push(`
        <span class="telemetry-pill is-paused" title="${s(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${ye("moon",12)}
          <span>💤 已休眠 · ${s(q)}</span>
        </span>
      `)}else if(p)Z.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${ye("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)Z.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${ye("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let q=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(r=>`#${r}`).join(","):"信箱";Z.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${ye("clock",12)}
          <span>等 ${s(q)} · ${s(Hs(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let w=Ns(t.subtaskProgressMap.get(e.id),"row");if(w&&Z.push(w),e.status==="MergeQueued"){let q=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,r=t.mergeEntryByTaskMap.get(e.id),c=Os(q,r,S);c&&Z.push(`<div class="row-progress-slot">${c}</div>`)}else{let q=hs(S,e.status,!0);q&&Z.push(`<div class="row-progress-slot">${q}</div>`)}let D=Xr(L,C);D&&Z.push(D);let N=[];e.parentTaskId&&!n.parentInSameSection&&N.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ye("arrow-up",10)}#${e.parentTaskId}</span>`),T>0&&N.push(`<span class="tag tag-msg">${ye("mail",11)}<span>${T}</span></span>`),P>0&&N.push(`<span class="tag" title="含 ${P} 个附件">${ye("paperclip",11)}<span>${P}</span></span>`),e.requireWalkthrough?N.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${ye("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ye("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&N.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${ye("file-text",11)}<span>WT</span></span>`),$&&N.push(`<span class="tag tag-warn">${ye("lock",11)}<span>合并锁</span></span>`);for(let q of a)N.push(`<span class="tag tag-err" title="${s(q.overlapWarningMessage||"")}">${ye("alert",11)}<span>阻塞:${s(q.name)}</span></span>`);if(l&&N.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&N.push('<span class="tag tag-plan">仅Plan</span>'),o){let q=ln(e.workflowId)||"Workflow";N.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(q)}</span>`),g?N.push('<span class="tag tag-plan">Verify步骤</span>'):m?N.push('<span class="tag tag-plan">Merge步骤</span>'):!p&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&N.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&N.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(q=>`#${q}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?N.push(`<span class="tag tag-hash">${s(rn(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&N.push(`<span class="tag tag-branch">分支@${s(rn(e.deliveredBranchHash))}</span>`);let O=(e.tagIds||[]).map(q=>t.tagById.get(q)).filter(q=>!!q);for(let q of O.slice(0,2))N.push(`<span class="tag tag-custom" style="border-color:${s(q.color)};color:${s(q.color)};">${s(q.name)}</span>`);O.length>2&&N.push(`<span class="tag">+${O.length-2}</span>`);let A=[];return A.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ye("folder",12)}</button>`),!e.isArchived&&Jr(e,t)&&A.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ye("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&A.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ye("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&A.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ye("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&A.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${ye("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&A.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ye("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&A.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ye("archive",12)}<span>归档</span></button>`),e.isArchived&&A.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ye("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${j} ${y} ${I} ${H}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${B?"checked":""} />
        </label>
        ${U}
        <span class="task-key ${K}">#${e.id}</span>
        <span class="status-badge st-${s(f?"UserPaused":i?"HumanAction":e.status)}">${s(As(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${X}
        </div>
      </div>
      <div class="row-center">
        ${Z.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${N.join("")}</div>
        <span class="row-model-hint" title="${l?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${s(e.model)}`}">P${e.priority} · ${l?"人工参与":s(e.model)}</span>
        ${A.length>0?`<div class="row-actions">${A.join("")}</div>`:""}
      </div>
    </article>
  `}function Yr(e,t){let n=new Map;if(t){for(let[l,i]of Object.entries(t)){let o=Number(l);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let a=new Map;for(let l of e){if(!l.parentTaskId)continue;let i=a.get(l.parentTaskId)||[];i.push(l),a.set(l.parentTaskId,i)}for(let[l,i]of a.entries()){let o=Fs(i);o&&n.set(l,o)}return n}function Jr(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let l=t.taskById.get(a);if(l&&l.status!=="Done"&&l.status!=="Cancelled")return!1}return!0}function Xr(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ye("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ye("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ye("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ye("alert",11)}<span>疑卡住</span></span>`:""}}var La=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Aa=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ra=80,Nn=new Set,Qt="full",ci="",ui=0,pi=0,yt=0,Rt=0,Ha=0,Ps=null;function Es(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Zr(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(l=>`<span class="badge badge-muted" title="输入 ${(l.inputTokens??0).toLocaleString()} / 输出 ${(l.outputTokens??0).toLocaleString()} / 缓存 ${(l.cachedTokens??0).toLocaleString()}">${s(l.key)}: ${Es(l.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(l=>`<span class="badge badge-info">${s(l.key)} (${l.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${Es(e.totalTokens)}</strong> <span class="text-faint">(入 ${Es(e.totalInputTokens)} / 出 ${Es(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${Es(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var el=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function tl(e,t,n){let a=Math.max(6e4,t-e),l=Math.max(3,Math.min(10,Math.floor(n/108))),i=a/l,o=Aa[Aa.length-1];for(let d of Aa)if(d>=i){o=d;break}let p=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),f=Math.ceil(e/o)*o,u=[];for(let d=f;d<=t;d+=o){let g=(d-e)/a*100;g>=0&&g<=100&&u.push({ms:d,pct:g,label:Rs(d,p)})}return(u.length===0||u[0].pct>14)&&u.unshift({ms:e,pct:0,label:Rs(e,p)}),u[u.length-1].pct<86&&u.push({ms:t,pct:100,label:Rs(t,p)}),u}function mi(e,t,n,a){Ps&&(Ps.disconnect(),Ps=null),e.className="timeline-page";let l=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],o=new Map(l.map(J=>[J.id,J])),p=new Date(t.windowStartUtc).getTime(),f=Math.max(p+6e4,new Date(t.windowEndUtc).getTime()),u=`${a.rangePreset}|${a.includeArchived}`;ci!==u||Rt<=yt||yt<p-12e4||Rt>f+3e5?(ci=u,yt=p,Rt=f):Math.abs(Rt-pi)<9e4&&Math.abs(yt-ui)<9e4?(yt=p,Rt=f):(yt=Math.max(p,Math.min(yt,f-6e4)),Rt=Math.min(f,Math.max(yt+6e4,Rt))),ui=p,pi=f;let d=t.excludedArchivedTaskCount??0,g=el.map(J=>`
    <button type="button" class="view-btn ${a.rangePreset===J.key?"active":""}" data-tl-range="${J.key}">${J.label}</button>
  `).join(""),m=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${d>0?` (${d})`:""}</button>`,h=La.map(J=>`
      <button type="button" class="legend-item legend-toggle ${Nn.has(J.key)?"is-hidden":""}" data-series-toggle="${J.key}" title="点击开关该曲线">
        <i class="${J.swatchClass}" style="border-top-color:${J.color};"></i>
        <span>${s(J.label)}</span>
      </button>
    `).join(""),C=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(J=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Un[J]};"></i>
      ${s(Mt[J])}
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

    ${Zr(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${h}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Qt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${Qt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${Qt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Qt==="mini"?"is-mini":Qt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${C}
    </div>
  `;let L=e.querySelector("#tlWorkspace"),T=e.querySelector("#tlChartBand"),P=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),S=e.querySelector("#tlTopAxisTrack"),j=e.querySelector("#tlTopTicks"),K=e.querySelector("#tlBottomTicks"),y=e.querySelector("#tlScroll"),I=e.querySelector("#tlRowsHost"),B=e.querySelector("#tlCrosshairLine"),H=e.querySelector("#tlCrosshairPill"),U=e.querySelector("#tlChartTooltip"),X=Date.now(),Z=t.concurrencySeries||[],w=Z.map(J=>new Date(J.atUtc).getTime()),D=[],N=()=>S.getBoundingClientRect(),O=()=>window.innerWidth<=640?60:44,A=()=>{let J=Math.max(240,S.clientWidth||640);D=tl(yt,Rt,J);let ae=D.map((z,re)=>`<span class="tl-tick-label ${re===0&&z.pct<4?"is-first":re===D.length-1&&z.pct>96?"is-last":""}" style="left:${z.pct.toFixed(3)}%;">${s(z.label)}</span>`).join("");j.innerHTML=ae,K.innerHTML=ae},q=()=>{if(Qt==="collapsed")return;let J=Math.max(240,Math.floor($.clientWidth||S.clientWidth||640)),ae=Qt==="mini"?64:154,z=10,be=Math.max(24,ae-z-8),ue=Math.max(1,Rt-yt),ne=La.filter(He=>!Nn.has(He.key)),me=Z.reduce((He,Oe)=>Math.max(He,Oe.activeExecutionCount,Oe.activeTestCount??0,Oe.queuedTestCount??0,Oe.waitingCount,Oe.mergeQueuedCount,Oe.planReadyCount),0),V=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,me+1,2),ie=He=>(He-yt)/ue*J,oe=He=>z+be-He/V*be;P.innerHTML=`<span>${V}</span>${Qt==="full"?`<span>${Math.round(V/2)}</span>`:""}<span>0</span>`;let de=be/V,pe=Math.min(3.2,Math.max(1.8,de*.22)),Se=z+2,Te=z+be-1.5,Ie=new Map;for(let He of ne)Ie.set(He.key,new Array(Z.length));for(let He=0;He<Z.length;He++){let Oe=Z[He],_e=new Map;for(let it of ne){let st=it.pick(Oe),je=_e.get(st)||[];je.push(it),_e.set(st,je)}for(let[it,st]of _e.entries()){let je=oe(it),lt=st.length;for(let kt=0;kt<lt;kt++){let xt=je;lt>1?xt=it===0?Te-(lt-1-kt)*pe:je+(kt-(lt-1)/2)*pe:it===0&&(xt=Te),Ie.get(st[kt].key)[He]=Math.max(Se,Math.min(Te,xt))}}}let he=He=>{if(Z.length===0)return"";let Oe=Ie.get(He.key);if(!Oe||Oe.length===0)return"";let _e=`M ${ie(w[0]).toFixed(1)} ${Oe[0].toFixed(1)}`;for(let it=1;it<Z.length;it++){let st=Oe[it-1].toFixed(1),je=ie(w[it]).toFixed(1),lt=Oe[it].toFixed(1);_e+=` L ${je} ${st} L ${je} ${lt}`}return _e},Ae=()=>{if(Z.length===0||Nn.has("active"))return"";let He=`M ${ie(w[0]).toFixed(1)} ${oe(Z[0].activeExecutionCount).toFixed(1)}`;for(let st=1;st<Z.length;st++){let je=oe(Z[st-1].activeExecutionCount).toFixed(1),lt=ie(w[st]).toFixed(1),kt=oe(Z[st].activeExecutionCount).toFixed(1);He+=` L ${lt} ${je} L ${lt} ${kt}`}let Oe=ie(w[Z.length-1]).toFixed(1),_e=ie(w[0]).toFixed(1),it=(z+be).toFixed(1);return`${He} L ${Oe} ${it} L ${_e} ${it} Z`},Ce=D.map(He=>{let Oe=He.pct/100*J;return`<line x1="${Oe.toFixed(1)}" y1="${z}" x2="${Oe.toFixed(1)}" y2="${(z+be).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ge=[0,Math.round(V/2),V].filter((He,Oe,_e)=>_e.indexOf(He)===Oe).map(He=>{let Oe=oe(He);return`<line x1="0" y1="${Oe.toFixed(1)}" x2="${J}" y2="${Oe.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),ot=oe(t.maxConcurrency),We=Ae(),Nt=ne.map(He=>{let Oe=he(He);if(!Oe)return"";let _e=He.dashArray?` stroke-dasharray="${He.dashArray}"`:"";return`<path d="${Oe}" fill="none" stroke="${He.color}" stroke-width="${He.strokeWidth}"${_e} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${J}" height="${ae}" viewBox="0 0 ${J} ${ae}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ge}
        ${Ce}
        <line x1="0" y1="${ot.toFixed(1)}" x2="${J}" y2="${ot.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${We?`<path d="${We}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Nt}
      </svg>
    `},r=()=>{let J=i.length;if(J===0){I.style.paddingTop="0px",I.style.paddingBottom="0px",I.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let ae=O(),z=Math.max(1,Rt-yt),re=J>Ra,be=0,ue=J;if(re){let V=y.clientHeight||480,ie=Math.ceil(V/ae);be=Math.max(0,Math.floor(y.scrollTop/ae)-8),ue=Math.min(J,be+ie+16),I.style.paddingTop=`${be*ae}px`,I.style.paddingBottom=`${Math.max(0,J-ue)*ae}px`}else I.style.paddingTop="0px",I.style.paddingBottom="0px";let ne=D.map(V=>`<span class="gantt-gridline" style="left:${V.pct.toFixed(3)}%;"></span>`).join(""),me=i.slice(be,ue);I.innerHTML=me.map(V=>{let ie=(V.tagIds||[]).slice(0,1).map(pe=>{let Se=o.get(pe);return Se?`<span class="tag tag-custom" style="border-color:${s(Se.color)};color:${s(Se.color)};">${s(Se.name)}</span>`:""}).join(""),oe=(V.spans||[]).map(pe=>{let Se=new Date(pe.startedAtUtc).getTime(),Te=pe.endedAtUtc?new Date(pe.endedAtUtc).getTime():X;if(Te<=yt||Se>=Rt)return"";let Ie=Math.max(yt,Se),he=Math.min(Rt,Te);if(he<=Ie)return"";let Ae=(Ie-yt)/z*100,Ce=Math.max(.45,(he-Ie)/z*100),Ge=Un[pe.status]||"#64748b",ot=Math.max(0,(Te-Se)/1e3),We=`${Mt[pe.status]||pe.status}（第 ${pe.attempt} 次）
${et(pe.startedAtUtc)} ~ ${pe.endedAtUtc?et(pe.endedAtUtc):"进行中"}
耗时：${pt(ot)}${pe.note?`
说明：${pe.note}`:""}`;return`<div class="gantt-seg" style="left:${Ae.toFixed(3)}%;width:${Ce.toFixed(3)}%;background:${Ge};" title="${s(We)}"></div>`}).join(""),de=V.currentStatus==="Failed"?"task-key-err":V.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${V.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${de}">#${V.taskId}</span>
              <span class="gantt-title" title="${s(V.title)}">${s(V.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(V.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(Mt[V.currentStatus]||V.currentStatus)}</span>
              ${ie}
            </div>
          </div>
          <div class="gantt-track">
            ${ne}
            <div class="gantt-bar-wrap">${oe}</div>
          </div>
        </div>
      `}).join("")},c=()=>{A(),q(),r()},b=(J,ae)=>{let z=N(),re=L.getBoundingClientRect();if(z.width<=0)return;let be=J-z.left;if(be<0||be>z.width){E();return}let ue=z.left-re.left+be,ne=(Qt==="collapsed"?S:T).getBoundingClientRect().top-re.top,me=y.getBoundingClientRect().bottom-re.top;B.style.top=`${Math.max(0,Math.round(ne))}px`,B.style.height=`${Math.max(0,Math.round(me-ne))}px`,B.style.transform=`translateX(${ue.toFixed(1)}px)`,B.classList.remove("hidden");let V=be/z.width,ie=yt+V*(Rt-yt);H.textContent=ma(ie);let oe=Math.max(58,Math.min(z.width-58,be));if(H.style.left=`${oe.toFixed(0)}px`,H.classList.remove("hidden"),ae&&Z.length>0&&Qt!=="collapsed"){let de=0;for(let Ce=0;Ce<w.length&&w[Ce]<=ie;Ce++)de=Ce;let pe=Z[de],Se=La.map(Ce=>`
        <div class="chart-tooltip-row" ${Nn.has(Ce.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ce.color};"></i>${s(Ce.label)}</span>
          <span class="chart-tooltip-val">${Ce.pick(pe)}</span>
        </div>
      `).join("");U.innerHTML=`
        <div class="chart-tooltip-time">${s(ma(ie))}</div>
        ${Se}
      `,U.classList.remove("hidden");let Te=U.offsetWidth||180,Ie=T.getBoundingClientRect().top-re.top+8,he=ue+12,Ae=he+Te>re.width-8?Math.max(8,ue-Te-12):he;U.style.top=`${Math.round(Ie)}px`,U.style.left=`${Math.round(Ae)}px`}else U.classList.add("hidden")},E=()=>{B.classList.add("hidden"),H.classList.add("hidden"),U.classList.add("hidden")},F=(J,ae=.5)=>{let z=Math.max(6e4,f-p),re=Rt-yt,be=Math.min(z,6e4),ue=Math.max(be,Math.min(z,re*J)),me=yt+re*ae-ue*ae,V=me+ue;me<p&&(me=p,V=Math.min(f,me+ue)),V>f&&(V=f,me=Math.max(p,V-ue)),yt=me,Rt=V,c()},v=()=>{yt=p,Rt=f,c()},R=e.querySelector("#tlToggleArchivedBtn");R&&(R.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(J=>{J.onclick=()=>{let ae=J.dataset.tlRange;ae&&ae!==a.rangePreset&&a.onChangeRangePreset(ae)}}),e.querySelectorAll("[data-series-toggle]").forEach(J=>{J.onclick=()=>{let ae=J.dataset.seriesToggle;Nn.has(ae)?(Nn.delete(ae),J.classList.remove("is-hidden")):(Nn.add(ae),J.classList.add("is-hidden")),q()}}),e.querySelectorAll("[data-chart-mode]").forEach(J=>{J.onclick=()=>{Qt=J.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ae=>ae.classList.toggle("active",ae===J)),T.classList.toggle("is-mini",Qt==="mini"),T.classList.toggle("is-collapsed",Qt==="collapsed"),c()}}),e.querySelector("#tlZoomInBtn").onclick=()=>F(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>F(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>v(),S.ondblclick=()=>v();let M=null,Y=0,te=0;S.onmousedown=J=>{M=J.clientX,Y=yt,te=Rt;let ae=re=>{if(M===null)return;let be=Math.max(1,S.clientWidth),ue=re.clientX-M,ne=te-Y,me=-(ue/be)*ne,V=Y+me,ie=te+me;V<p&&(V=p,ie=p+ne),ie>f&&(ie=f,V=Math.max(p,f-ne)),yt=V,Rt=ie,c()},z=()=>{M=null,window.removeEventListener("mousemove",ae),window.removeEventListener("mouseup",z)};window.addEventListener("mousemove",ae),window.addEventListener("mouseup",z)};let W=(J,ae)=>{if(ae&&!J.ctrlKey&&!J.metaKey)return;J.preventDefault();let z=N(),re=z.width>0?Math.max(0,Math.min(1,(J.clientX-z.left)/z.width)):.5;F(J.deltaY>0?1.35:.74,re)};if(S.addEventListener("wheel",J=>W(J,!1),{passive:!1}),L.addEventListener("wheel",J=>W(J,!0),{passive:!1}),$.onmousemove=J=>b(J.clientX,!0),y.onmousemove=J=>b(J.clientX,!1),L.onmouseleave=()=>E(),I.onclick=J=>{let ae=J.target.closest(".gantt-row");ae&&ae.dataset.taskId&&a.onSelectTask(Number(ae.dataset.taskId))},y.onscroll=()=>{Ha=y.scrollTop,i.length>Ra&&r()},c(),y.scrollTop=Ha,i.length>Ra&&Ha>0&&r(),typeof ResizeObserver<"u"){let J=Math.floor(S.clientWidth);Ps=new ResizeObserver(()=>{let ae=Math.floor(S.clientWidth);ae>0&&Math.abs(ae-J)>=6&&(J=ae,c())}),Ps.observe(S)}}var vi="agentboard.workflow.nodes.v1",ta="agentboard.workflow.clipboard.v1",bn=null,Da=new Set,fi=!1;function Pn(e){return JSON.parse(JSON.stringify(e))}function nl(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===vi&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function Wa(){for(let e of Da)try{e()}catch{}}function yi(e){if(Da.add(e),!fi&&typeof window<"u"){fi=!0;try{window.addEventListener("storage",t=>{t.key===ta&&(bn=bi(),Wa())})}catch{}}return()=>{Da.delete(e)}}function bi(){try{let e=window.localStorage.getItem(ta);if(!e)return null;let t=JSON.parse(e);return nl(t)?t:null}catch{return null}}function na(){if(bn)return bn;let e=bi();return e&&(bn=e),bn}function wi(){bn=null;try{window.localStorage.removeItem(ta)}catch{}Wa()}function ki(e){bn=Pn(e);try{window.localStorage.setItem(ta,JSON.stringify(bn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(bn,null,2)).catch(()=>{})}catch{}Wa()}function sl(e){let t=[],n=(a,l,i,o)=>{let p=(l||"").trim();p&&t.push({edgeKind:a,target:p,branchName:i,exitName:o})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,l]of Object.entries(e.exits||{}))n("subflowExit",l,void 0,a);return t}function al(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,l;for(;(l=a.exec(n))!==null;)t.add(l[1]);let i=o=>{if(!o)return;let p=/\binputs\.([a-zA-Z0-9_-]+)/g,f;for(;(f=p.exec(o))!==null;)t.add(f[1])};for(let o of e){i(o.when);for(let p of o.parallelBranches||[])i(p.when)}return t}function Fa(e,t,n){let a=new Set(t),l=(e.steps||[]).filter(P=>a.has(P.id));if(l.length===0)return null;let i=new Map,o=new Map;for(let P of l)i.set(P.id,0),o.set(P.id,[]);let p=[];for(let P of l)for(let $ of sl(P))a.has($.target)?$.target!==P.id&&(o.get(P.id).push($.target),i.set($.target,(i.get($.target)||0)+1)):Qn($.target)||p.push({fromStepId:P.id,edgeKind:$.edgeKind,branchName:$.branchName,exitName:$.exitName,originalTarget:$.target});let f=l.filter(P=>(i.get(P.id)||0)===0).map(P=>P.id),u=[],d=[...f],g=new Set(d),m=new Map(i);for(;d.length>0;){let P=d.shift();u.push(P);for(let $ of o.get(P)||[]){let S=(m.get($)||1)-1;m.set($,S),S<=0&&!g.has($)&&(g.add($),d.push($))}}for(let P of l)g.has(P.id)||u.push(P.id);let h=new Map(l.map(P=>[P.id,P])),C=u.map(P=>Pn(h.get(P))),L=al(C),T={};for(let P of L)e.inputs&&e.inputs[P]&&(T[P]=Pn(e.inputs[P]));return{type:vi,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:C,referencedInputs:T,entryStepIds:f.length>0?f:[C[0].id],danglingEdges:p}}function gi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function hi(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let a=e.slice(0,n);if(t[a])return`${t[a]}${e.slice(n)}`}return e}function $i(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,p)=>p.length-o.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(gi).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),l=new RegExp(`(\\bsteps\\.)(${n.map(gi).join("|")})(\\.|\\/)`,"g"),i=(o,p)=>{if(typeof o=="string"){let f=o.replace(a,(u,d,g,m)=>`${d}${t[g]||g}${m}`);return p==="expression"&&(f=f.replace(l,(u,d,g,m)=>`${d}${t[g]||g}${m}`)),f}if(Array.isArray(o))return p==="stepIds"?o.map(f=>typeof f=="string"?hi(f,t):i(f)):o.map(f=>i(f));if(o&&typeof o=="object"){let f={};for(let[u,d]of Object.entries(o))u==="againstStepId"&&typeof d=="string"?f[u]=hi(d,t):f[u]=i(d,u);return f}return o};return i(e)}function ol(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),l=2;for(;t.has(`${a}_${l}`);)l++;let i=`${a}_${l}`;return t.add(i),i}function Si(e,t,n={}){let a=Pn(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let l=new Set(a.steps.map($=>$.id)),i=new Set(l),o=new Set(t.steps.map($=>$.id)),p={};for(let $ of t.steps)p[$.id]=ol($.id,i);let f={},u=($,S,j,K,y)=>{let I=f[$]||[];I.push({fromStepId:$,edgeKind:S,branchName:K,exitName:y,originalTarget:j,suggestedTarget:l.has(j)?j:void 0}),f[$]=I},d=($,S,j,K,y)=>{let I=(j||"").trim();if(I){if(Qn(I))return I;if(o.has(I))return p[I];u($,S,I,K,y)}},g=[];for(let $ of t.steps){let S=$i(Pn($),p),j=p[$.id];if(S.id=j,S.next&&(S.next=d(j,"next",S.next)),S.onApprove&&(S.onApprove=d(j,"onApprove",S.onApprove)),S.onReject&&(S.onReject=d(j,"onReject",S.onReject)),S.onPass&&(S.onPass=d(j,"onPass",S.onPass)),S.onFail&&(S.onFail=d(j,"onFail",S.onFail)),S.onMergeFail&&(S.onMergeFail=d(j,"onMergeFail",S.onMergeFail)),S.onMaxIterations&&(S.onMaxIterations=d(j,"onMaxIterations",S.onMaxIterations)),Array.isArray(S.branches)&&(S.branches=S.branches.map(K=>({...K,target:d(j,"decisionBranch",K.target,K.name)||""}))),S.exits&&typeof S.exits=="object"){let K={};for(let[y,I]of Object.entries(S.exits)){let B=d(j,"subflowExit",I,void 0,y);B&&(K[y]=B)}S.exits=K}g.push(S)}let m=null,h=t.entryStepIds[0]?p[t.entryStepIds[0]]:g[0]?.id;if(n.anchorStepId&&h){let $=a.steps.find(S=>S.id===n.anchorStepId);if($){let S=Jt($.kind);S==="agent"||S==="parallel"?($.next=h,m=$.id):S==="approval"?($.onApprove=h,m=$.id):(S==="verify"||S==="publish")&&($.onPass=h,m=$.id)}}a.steps.push(...g),!a.entry&&h&&(a.entry=h);let C=[];for(let[$,S]of Object.entries(t.referencedInputs||{}))a.inputs[$]||(a.inputs[$]=Pn(S),C.push($));let L=Object.entries(p).filter(([$,S])=>$!==S).length,T=Object.values(f).reduce(($,S)=>$+S.length,0),P=[`已粘贴 ${g.length} 个节点`];return L>0&&P.push(`重命名 ${L} 个冲突 ID`),C.length>0&&P.push(`自动导入 ${C.length} 个 inputs`),m&&P.push(`已接在 ${m} 后`),T>0&&P.push(`${T} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:g.map($=>$.id),renamedMap:p,importedInputNames:C,danglingByStep:f,anchoredFrom:m,summary:P.join(" · ")}}function Ti(e,t,n,a){let l=Fa(e,t,e.id);if(!l||l.steps.length===0)return null;let i=new Set(l.steps.map(u=>u.id)),o=[],p=u=>{let d=u.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return o.includes(d)||o.push(d),d},f=Pn(l.steps).map(u=>{let d=(g,m,h)=>{let C=(m||"").trim();return C?i.has(C)||Qn(C)?C:p(h||(g==="onFail"||g==="onReject"?"fail":"done")):void 0};if(u.next&&(u.next=d("next",u.next)),u.onApprove&&(u.onApprove=d("onApprove",u.onApprove)),u.onReject&&(u.onReject=d("onReject",u.onReject)),u.onPass&&(u.onPass=d("onPass",u.onPass)),u.onFail&&(u.onFail=d("onFail",u.onFail)),u.onMergeFail&&(u.onMergeFail=d("onMergeFail",u.onMergeFail)),u.onMaxIterations&&(u.onMaxIterations=d("onMaxIterations",u.onMaxIterations)),u.exits&&typeof u.exits=="object"){let g={};for(let[m,h]of Object.entries(u.exits)){let C=d("subflowExit",h,m);C&&(g[m]=C)}u.exits=g}return Array.isArray(u.branches)&&(u.branches=u.branches.map(g=>{let m={...g,target:d("decisionBranch",g.target,g.name)||p(g.name||"done")};return delete m.startsNewRound,m})),u});return o.length===0&&o.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:l.entryStepIds[0]||f[0].id,maxTotalSteps:25,inputs:l.referencedInputs,exits:o,steps:f}}function xi(e,t,n){let a=n.trim();if(!a||a===t)return e;let l={[t]:a},i=$i(Pn(e),l);i.entry===t&&(i.entry=a),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:a});for(let o of i.steps||[]){if(o.id===t&&(o.id=a),o.next===t&&(o.next=a),o.onApprove===t&&(o.onApprove=a),o.onReject===t&&(o.onReject=a),o.onPass===t&&(o.onPass=a),o.onFail===t&&(o.onFail=a),o.onMergeFail===t&&(o.onMergeFail=a),o.onMaxIterations===t&&(o.onMaxIterations=a),Array.isArray(o.branches))for(let p of o.branches)p.target===t&&(p.target=a);if(o.exits)for(let p of Object.keys(o.exits))o.exits[p]===t&&(o.exits[p]=a)}return i}var il=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function Et(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var Xe=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),ut=(e,t,n,a,l={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${l.type||"text"}"${l.cls?` class="${l.cls}"`:""} value="${s(String(n))}"${l.ph?` placeholder="${s(l.ph)}"`:""}${l.min!==void 0?` min="${l.min}"`:""}${l.max!==void 0?` max="${l.max}"`:""}${a?" disabled":""}/></label>`,nt=(e,t,n,a,l="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${l?` ${l}`:""}${a?" disabled":""}>${n}</select></label>`;function mn(e,t,n){let a=(t||"").trim(),l=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let o of e.steps||[])o.id!==n&&(i.add(o.id),l.push([o.id,o.title?`${o.id} (${o.title})`:o.id]));if(e.kind?.toLowerCase()==="subflow")for(let o of e.exits||[])i.add(o),l.push([o,`出口: ${o}`]);return l.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!i.has(a)&&l.push([a,`${a} (未定义)`]),Xe(l,a)}function Mi(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function Ii(e,t,n,a){let l=e||[],i=l.map(f=>`<span class="wf-skill-tag"><span>${s(f)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(f)}" data-skill-prefix="${a}">×</button>`}</span>`).join(""),o=t.filter(f=>!l.includes(f.canonicalRef)&&!l.includes(f.bareId)),p=!n&&l.length<8?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${l.length}/8)…</option>${o.map(f=>`<option value="${s(f.canonicalRef)}">[${s(f.layer)}] ${s(f.name||f.bareId)} (${(f.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${a}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${a}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${p}</div>`}function Bi(e,t,n){let a=e||{},l=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${a.enabled?" checked":""}${l}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(a.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+nt("模式 (mode)",`${n}KnowMode`,Xe([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],Et(a.mode)),t)+nt("范围 (scope)",`${n}KnowScope`,Xe([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],Et(a.scope)),t)+'</div><div class="wf-insp-row">'+nt("来源 (sourceKind)",`${n}KnowSource`,Xe(["all","lesson","task","audit","workflow"].map(i=>[i,i]),a.sourceKind||"all"),t)+ut("分类 (category)",`${n}KnowCategory`,a.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+ut("条数",`${n}KnowMaxItems`,a.maxItems??5,t,{type:"number",min:1,max:20})+ut("字节",`${n}KnowMaxBytes`,a.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+ut("查询词 (query)",`${n}KnowQuery`,a.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function Na(e,t,n){let a=t?" disabled":"",l=e.map((i,o)=>{let p=Et(i.kind||"artifact_exists")||"artifact_exists",f="";if(p==="artifact_exists")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${o}"${a}>${Xe([["","scope: storage"],["workspace","workspace"],["auto","auto"]],Et(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${o}"${i.nonEmpty?" checked":""}${a}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${o}" value="${s(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${a}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${o}" value="${s(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${a}/></div>`;else if(p==="verdict")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${o}" value="${s((i.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${o}" value="${s((i.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`;else if(p==="reviewer_independent"){let u=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";f=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${o}" value="${s(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${a}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${o}" value="${s((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${a}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${o}"${i.requireDistinctReviewers!==!1?" checked":""}${a}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${o}"${a}>${Xe([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],u)}</select></div>`}else p==="test_passed"?f=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${o}" value="${s(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:p==="expression"&&(f=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${o}" value="${s(i.expression||"")}" placeholder="安全布尔表达式"${a}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${o}"${a}>${Xe(il,p)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${o}" data-ck-group="${n}">✕</button>`}</div>${f}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${l||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function Pi(e){let t=[],n=()=>{for(let u of t)try{u.destroy()}catch{}t=[]},a=(u,d,g,m,h)=>{let C=u.querySelector(`[data-ck-container="${d}"]`);C&&(C.querySelector(`[data-ck-add="${d}"]`)?.addEventListener("click",()=>{h.onMutate(L=>m(L,[...g(L),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),C.querySelectorAll(`[data-ck-rm][data-ck-group="${d}"]`).forEach(L=>{L.onclick=()=>{let T=Number(L.dataset.ckRm);h.onMutate(P=>m(P,g(P).filter(($,S)=>S!==T)))}}),C.querySelectorAll("[data-ck-field]").forEach(L=>{L.onchange=()=>{let T=Number(L.dataset.ckIdx),P=L.dataset.ckField;h.onMutate($=>{let S=[...g($)];if(P==="kind"){let j=L.value.trim()||"artifact_exists";S[T]=j==="artifact_exists"?{kind:j,artifactPath:"",nonEmpty:!0}:{kind:j}}else{let j={...S[T]||{kind:"artifact_exists"}};if(P==="nonEmpty")j.nonEmpty=L.checked;else if(P==="requireDistinctReviewers")j.requireDistinctReviewers=L.checked;else if(P==="minBytes"||P==="maxBytes"){let K=L.value.trim(),y=K===""?void 0:Number(K);j[P]=y!==void 0&&Number.isFinite(y)&&y>=0?Math.floor(y):void 0}else if(P==="passValues"||P==="failValues"||P==="stepIds"){let K=L.value.split(",").map(y=>y.trim()).filter(Boolean);j[P]=K.length>0?K:void 0}else j[P]=L.value.trim()||void 0;S[T]=j}m($,S)})}}))},l=(u,d,g,m,h,C)=>{if(h.readOnly){d&&(d.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(m||"继承默认模型")}</div>`);return}u&&xn(u,h.boardState,{adapterName:g||"auto",model:m||""},{onSelectTier:L=>C(L),onOpenTierConfig:h.onOpenUserTierConfig}),d&&t.push(Ut(d,{transport:h.transport,boardState:h.boardState,adapterName:g||h.boardState?.config?.defaultAdapter||"antigravity",value:m||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:L=>C(L||void 0)}))},i=(u,d,g,m)=>{e.querySelector(`#${u}KnowEnabled`)?.addEventListener("change",C=>{let L=C.target.checked;m.onMutate(T=>{g(T,L?{...d(T)||{},enabled:!0}:void 0)})});let h=(C,L)=>{let T=e.querySelector(`#${u}${C}`);T&&(T.onchange=()=>m.onMutate(P=>{let $={...d(P)||{},enabled:!0};L($,T.value),g(P,$)}))};h("KnowMode",(C,L)=>{C.mode=L||void 0}),h("KnowScope",(C,L)=>{C.scope=L||void 0}),h("KnowSource",(C,L)=>{C.sourceKind=L||void 0}),h("KnowCategory",(C,L)=>{C.category=L.trim()||void 0}),h("KnowMaxItems",(C,L)=>{let T=Number(L);C.maxItems=Number.isFinite(T)&&T>=1?Math.floor(T):5}),h("KnowMaxBytes",(C,L)=>{let T=Number(L);C.maxBytes=Number.isFinite(T)&&T>=256?Math.floor(T):2048}),h("KnowQuery",(C,L)=>{C.query=L.trim()||void 0})},o=u=>{let{def:d,readOnly:g,skills:m,schema:h}=u,C=g?" disabled":"",L=d.defaults||{},T=L.knowledge||{},P=d.contextPrefix||{},$=d.budgets||{},S=(d.kind||"").toLowerCase()==="subflow",j=Object.entries(d.inputs||{}),K=d.exits||[],y=h?.availableAdapters?.length?h.availableAdapters:(u.boardState?.adapters||[]).map(w=>w.name),I=h?.verifyPresets?.length?h.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],B=(d.steps||[]).some(w=>Jt(w.kind)==="verify"&&(w.verifyMode==="Command"||(w.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${d.steps?.length||0} 步骤</span></div><div class="action-bar">${g?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(g?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(B?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+ut("名称","wfMetaName",d.name||"",g)+`<div class="wf-insp-row">${ut("流程 ID","wfMetaId",d.id||"",g,{cls:"mono"})}${nt("类型","wfMetaKind",Xe([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(d.kind||"workflow").toLowerCase()),g)}</div><div class="wf-insp-row">${nt("入口步骤","wfMetaEntry",Xe((d.steps||[]).map(w=>[w.id,w.id]),d.entry||""),g)}${ut("最大步数","wfMetaMaxSteps",d.maxTotalSteps??50,g,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${C}>${s(d.description||"")}</textarea></label></div>`+(S?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${ut("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",$.maxTotalTokens??"",g,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${ut("最大估算成本 USD","wfBudgetCost",$.maxEstimatedCostUsd??"",g,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+nt("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",mn(d,$.onBudgetExceeded),g)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${C}>${s((P.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${ut("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",P.maxBytes??"",g,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${P.includeMissingHint?" checked":""}${C}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${nt("默认 Adapter","wfDefAdapter",Xe([["","自动"],...y.map(w=>[w,w])],L.adapter||""),g)}${nt("VerifyPreset","wfDefVerifyPreset",Xe([["","默认"],...I.map(w=>[w,w])],L.verifyPreset||""),g)}</div><div class="wf-insp-row">${nt("Workspace","wfDefWorkspace",Xe([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Et(L.workspace)),g)}${nt("Session","wfDefSession",Xe([["","未指定"],["reuse","reuse"],["fresh","fresh"]],Et(L.session)),g)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${Ii(L.skills||[],m,g,"defaults")}</div>`+Bi(T,g,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(j.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':j.map(([w,D])=>`<div class="wf-kv-card" data-input-name="${s(w)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(w)}" value="${s(w)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${C}/><select data-in-field="type"${C}>${Xe([["string","string"],["boolean","boolean"],["number","number"]],D.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${D.required?" checked":""}${C}/>必填</label>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(w)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(D.default??"")}" placeholder="默认值"${C}/><input type="text" data-in-field="description" value="${s(D.description||"")}" placeholder="说明"${C}/></div></div>`).join(""))+"</div></div>"+(S?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${K.map(w=>`<span class="wf-skill-tag mono">${s(w)}${g?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(w)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>u.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),l(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),L.adapter||"",L.model||"",u,w=>{u.onMutate(D=>{D.defaults={...D.defaults||{},model:w}})}),g)return;let H=(w,D)=>{let N=e.querySelector(`#${w}`);N&&(N.onchange=()=>u.onMutate(O=>D(O,N.value)))},U=w=>{w.budgets&&w.budgets.maxTotalTokens==null&&w.budgets.maxEstimatedCostUsd==null&&!w.budgets.onBudgetExceeded&&(w.budgets=void 0)},X=w=>{w.contextPrefix&&(!w.contextPrefix.files||w.contextPrefix.files.length===0)&&w.contextPrefix.maxBytes==null&&!w.contextPrefix.includeMissingHint&&(w.contextPrefix=void 0)};H("wfMetaName",(w,D)=>{w.name=D.trim()}),H("wfMetaId",(w,D)=>{D.trim()&&(w.id=D.trim())}),H("wfMetaKind",(w,D)=>{w.kind=D,D==="subflow"&&((!w.exits||w.exits.length===0)&&(w.exits=["done"]),w.budgets=void 0)}),H("wfMetaEntry",(w,D)=>{w.entry=D}),H("wfMetaMaxSteps",(w,D)=>{let N=Number(D);w.maxTotalSteps=Number.isFinite(N)&&N>0?N:50}),H("wfMetaDesc",(w,D)=>{w.description=D.trim()}),H("wfBudgetTokens",(w,D)=>{w.budgets={...w.budgets||{},maxTotalTokens:Mi(D)??null},U(w)}),H("wfBudgetCost",(w,D)=>{w.budgets={...w.budgets||{},maxEstimatedCostUsd:Mi(D)??null},U(w)}),H("wfBudgetExceeded",(w,D)=>{w.budgets={...w.budgets||{},onBudgetExceeded:D.trim()||void 0},U(w)}),H("wfCtxPrefixFiles",(w,D)=>{let N=D.split(/[\n,]/).map(O=>O.trim()).filter(Boolean).slice(0,5);w.contextPrefix={...w.contextPrefix||{},files:N},X(w)}),H("wfCtxPrefixMaxBytes",(w,D)=>{let N=D.trim()===""?void 0:Number(D);w.contextPrefix={...w.contextPrefix||{},maxBytes:N!==void 0&&Number.isFinite(N)?Math.floor(N):void 0},X(w)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",w=>{let D=w.target.checked;u.onMutate(N=>{N.contextPrefix={...N.contextPrefix||{},includeMissingHint:D||void 0},X(N)})}),H("wfDefAdapter",(w,D)=>{w.defaults={...w.defaults||{},adapter:D||void 0}}),H("wfDefVerifyPreset",(w,D)=>{w.defaults={...w.defaults||{},verifyPreset:D||void 0}}),H("wfDefWorkspace",(w,D)=>{w.defaults={...w.defaults||{},workspace:D||void 0}}),H("wfDefSession",(w,D)=>{w.defaults={...w.defaults||{},session:D||void 0}}),i("wfDef",w=>w.defaults?.knowledge,(w,D)=>{w.defaults={...w.defaults||{},knowledge:D}},u);let Z=w=>{let D=w.trim();D&&u.onMutate(N=>{let O=[...N.defaults?.skills||[]];!O.includes(D)&&O.length<8&&O.push(D),N.defaults={...N.defaults||{},skills:O}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",w=>{Z(w.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let w=e.querySelector('[data-add-custom-skill-input="defaults"]');w?.value.trim()&&Z(w.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(w=>{w.onclick=()=>u.onMutate(D=>{D.defaults={...D.defaults||{},skills:(D.defaults?.skills||[]).filter(N=>N!==w.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{u.onMutate(w=>{w.inputs=w.inputs||{};let D=Object.keys(w.inputs).length+1;for(;w.inputs[`param_${D}`];)D++;w.inputs[`param_${D}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(w=>{w.onclick=()=>u.onMutate(D=>{D.inputs&&delete D.inputs[w.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(w=>{let D=w.dataset.inputName,N=w.querySelector("[data-in-rename]");N&&(N.onchange=()=>{let O=N.value.trim();if(!O||O===D){N.value=D;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(O)){x("输入参数名仅支持字母、数字、下划线和短横线"),N.value=D;return}if(d.inputs&&d.inputs[O]!==void 0){x(`输入参数 '${O}' 已存在`),N.value=D;return}u.onMutate(A=>{if(!A.inputs||A.inputs[D]===void 0)return;let q={};for(let[r,c]of Object.entries(A.inputs))q[r===D?O:r]=c;A.inputs=q})}),w.querySelectorAll("[data-in-field]").forEach(O=>{O.onchange=()=>u.onMutate(A=>{A.inputs=A.inputs||{};let q={...A.inputs[D]||{type:"string"}},r=O.dataset.inField;r==="required"?q.required=O.checked:r==="default"?q.default=O.value===""?void 0:O.value:r==="type"?q.type=O.value:r==="description"&&(q.description=O.value.trim()||void 0),A.inputs[D]=q})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{u.onMutate(w=>{w.exits=[...w.exits||[]];let D=w.exits.length+1;for(;w.exits.includes(`exit_${D}`);)D++;w.exits.push(`exit_${D}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(w=>{w.onclick=()=>u.onMutate(D=>{D.exits=(D.exits||[]).filter(N=>N!==w.dataset.rmExit)})})},p=(u,d)=>{let{def:g,readOnly:m,skills:h,schema:C,subflows:L}=u,T=m?" disabled":"",P=Jt(d.kind),$=u.danglingByStep[d.id]||[],S=C?.availableAdapters?.length?C.availableAdapters:(u.boardState?.adapters||[]).map(r=>r.name),j=C?.verifyPresets?.length?C.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=C?.checkPresets||[],y=Et(d.verifyMode||d.mode||"test_queue")||"test_queue",I=Et(d.deliverMode||d.mode||"auto")||"auto",B=Et(d.publishMode||d.mode||"push_branch")||"push_branch",H=[...Object.keys(g.inputs||{}).map(r=>`{{inputs.${r}}}`),...(g.steps||[]).filter(r=>r.id!==d.id).slice(0,4).map(r=>`{{steps.${r.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],U=$.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${$.length} 条悬空出边</div>${$.map((r,c)=>`<div class="wf-dangling-row"><span><code>${s(r.edgeKind)}</code> 原→<code>${s(r.originalTarget)}</code></span><div class="action-bar">${!m&&r.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${c}">一键连向 ${s(r.suggestedTarget)}</button>`:""}${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${c}">忽略</button>`}</div></div>`).join("")}</div>`:"",X=P==="agent"||P==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${nt("自动注入 Diff (includeDiff)","wfStepIncludeDiff",Xe([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],Et(d.includeDiff)),m)}${ut("Diff 上限字节","wfStepDiffMaxBytes",d.diffMaxBytes??"",m,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",Z="";if(P==="agent"){let r=d.outputs||[];Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${nt("Adapter","wfStepAdapter",Xe([["","继承"],...S.map(c=>[c,c])],d.adapter||""),m)}${nt("Workspace","wfStepWorkspace",Xe([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Et(d.workspace)),m)}${nt("Session","wfStepSession",Xe([["","继承"],["reuse","reuse"],["fresh","fresh"]],Et(d.session)),m)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${Ii(d.skills||[],h,m,"step")}</div>`+Bi(d.knowledge,m,"wfStep")+X+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(m?"":`<div class="wf-var-chips">${H.map(c=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(c)}">${s(c)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${T}>${s(d.prompt||"")}</textarea><div class="wf-insp-row">${nt("证据类型","wfStepEvidence",Xe(["","none","plan","review","code","walkthrough","artifact"].map(c=>[c,c||"默认"]),Et(d.evidenceKind)),m)}${nt("治理桥接","wfStepBridge",Xe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(c=>[c,c||"无"]),Et(d.governanceBridge)),m)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(r.map((c,b)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${b}" value="${s(c.path)}" placeholder="plan.md"${T}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${b}"${c.required!==!1?" checked":""}${T}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${b}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${nt("匹配模式","wfExitMatch",Xe([["all","all (全部满足)"],["any","any (任一满足)"]],(d.exitConditions?.match||"all").toLowerCase()),m)}${ut("最大拒退","wfExitMaxRej",d.exitConditions?.maxRejections??3,m,{type:"number",min:1,max:10})}</div>${Na(d.exitConditions?.checks||[],m,"exit")}</div>`}else if(P==="parallel"){let r=d.parallelBranches||[],c=Et(d.joinMode||"all")||"all";Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${r.length}/6)</span>${!m&&r.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${s(d.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+nt("汇合策略 (joinMode)","wfParallelJoinMode",Xe([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],c),m)+'<div class="wf-kv-list" style="margin-top:4px;">'+(r.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':r.map((b,E)=>`
              <details class="wf-parallel-branch-editor" ${E===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${s(b.id||`branch_${E+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(b.title||"")}</span>
                  ${b.model?`<span class="tag">${s(b.model)}</span>`:""}
                  ${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${E}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${E}" value="${s(b.id)}"${T}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${E}" value="${s(b.title||"")}" placeholder="独立评审 A"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${E}" value="${s(b.adapter||"")}" placeholder="继承或 {{inputs.*}}"${T}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${E}" value="${s(b.model||"")}" placeholder="pro / flash / {{inputs.*}}"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${E}" value="${s(b.when||"")}" placeholder="可选 inputs.* 表达式"${T}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${E}"${T}>${Xe([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],Et(b.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${E}" value="${s(b.diffMaxBytes!=null?String(b.diffMaxBytes):"")}" placeholder="16384"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${E}"${T}>${Xe(["","none","plan","review","code","walkthrough","artifact"].map(F=>[F,F||"默认"]),Et(b.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${E}"${T}>${Xe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(F=>[F,F||"无"]),Et(b.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${E}" value="${s((b.skills||[]).join(", "))}" placeholder="可选"${T}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${E}" value="${s((b.outputs||[]).map(F=>F.path).join(", "))}" placeholder="review-a.md"${T}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${E}" placeholder="输入该并行分支的独立审阅/分析指令..."${T}>${s(b.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${Na(b.exitConditions?.checks||[],m,`pb_exit_${E}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(P==="approval")Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${T}>${s(d.prompt||"")}</textarea></label>${ut("关联产物路径（逗号分隔）","wfStepArtifacts",(d.artifactPaths||[]).join(", "),m,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${d.requireNoteOnReject?" checked":""}${T}/>驳回时必须填写原因说明</label></div>`;else if(P==="verify"){let r=d.checks?.length?d.checks:d.check?.checks||[],c=[["","— 选择预设 —"],...K.map(b=>[b.name,b.description?`${b.name} · ${b.description}`:b.name])];d.checkPreset&&!K.some(b=>b.name===d.checkPreset)&&c.push([d.checkPreset,d.checkPreset]),Z='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+nt("验证模式 (mode)","wfVerifyMode",Xe([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],y),m)+(y==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(y==="test_queue"?`<div class="wf-insp-row">${nt("VerifyPreset","wfStepVerifyPreset",Xe([["","默认"],...j.map(b=>[b,b])],d.verifyPreset||""),m)}${ut("Filter","wfStepFilter",d.filter||"",m,{cls:"mono"})}</div>`:"")+(y==="check_preset"?nt("CheckPreset","wfStepCheckPreset",Xe(c,d.checkPreset||""),m):"")+(y==="check"?`${nt("匹配模式","wfVerifyMatch",Xe([["all","all"],["any","any"]],(d.match||d.check?.match||"all").toLowerCase()),m)}${Na(r,m,"verify")}`:"")+(y==="command"?`${ut("命令 (command)","wfStepCommand",d.command||"",m,{cls:"mono"})}<div class="wf-insp-row">${ut("工作目录","wfStepWorkDir",d.workingDirectory||"",m,{cls:"mono"})}${ut("超时(秒)","wfStepTimeout",d.timeoutSeconds??300,m,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(P==="decision"){let r=d.branches||[];Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${T}>${s(d.prompt||"")}</textarea></label>`+X+'<div class="wf-kv-list">'+(r.map((c,b)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${b}" value="${s(c.name)}" placeholder="分支名"${T}/><select data-br-field="role" data-br-idx="${b}"${T}>${Xe([["pass","pass"],["fail","fail"],["escalate","escalate"]],(c.role||"pass").toLowerCase())}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${b}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${b}"${T}>${mn(g,c.target,d.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${b}"${c.countsTowardLoop??c.role?.toLowerCase()==="fail"?" checked":""}${T}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${b}"${c.startsNewRound?" checked":""}${T}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(P==="publish")Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${nt("发布模式","wfPublishMode",Xe([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],B),m)}<div class="wf-insp-row">${ut("目标分支","wfStepTargetBranch",d.targetBranch||"",m,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${ut("远端分支","wfStepRemoteBranch",d.remoteBranch||"",m,{cls:"mono"})}</div></div>`;else if(P==="deliver")Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${nt("交付模式","wfDeliverMode",Xe([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],I),m)}<div class="wf-insp-row">${ut("目标分支","wfStepTargetBranch",d.targetBranch||"",m,{cls:"mono",ph:"默认主干"})}${ut("Walkthrough","wfStepWalkthrough",d.walkthroughPath||"",m,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${d.pushBranch?" checked":""}${T}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${T}>${s(d.summaryTemplate||"")}</textarea></label></div>`;else if(P==="subflow"){let r=[["","— 选择子流程 —"],...L.map(b=>[b.canonicalRef,`${b.name||b.bareId} (${b.canonicalRef})`])];d.uses&&!L.some(b=>b.canonicalRef===d.uses||b.bareId===d.uses)&&r.push([d.uses,d.uses]);let c=Object.entries(d.exits||{});Z=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${nt("引用子流程 (uses)","wfStepUses",Xe(r,d.uses||""),m)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${c.map(([b,E])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s(b)}" value="${s(b)}" style="max-width:96px;"${T}/><select data-sf-exit="${s(b)}"${T}>${mn(g,E,d.id)}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(b)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let w=P!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${nt("检查点 (checkpoint)","wfStepCheckpoint",Xe([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],Et(d.checkpoint)),m)}${ut("检查点标签","wfStepCheckpointLabel",d.checkpointLabel||"",m,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+ut("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",d.resourceLock||"",m,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",D="";if(P==="agent"||P==="parallel"?D=nt("下一步 (next)","",mn(g,d.next,d.id),m,'data-edge-field="next"'):P==="approval"?D=`<div class="wf-insp-row">${nt("批准 (onApprove)","",mn(g,d.onApprove,d.id),m,'data-edge-field="onApprove"')}${nt("驳回 (onReject)","",mn(g,d.onReject,d.id),m,'data-edge-field="onReject"')}</div>`:P==="verify"||P==="publish"?D=`<div class="wf-insp-row">${nt("通过 (onPass)","",mn(g,d.onPass,d.id),m,'data-edge-field="onPass"')}${nt("失败 (onFail)","",mn(g,d.onFail,d.id),m,'data-edge-field="onFail"')}</div>`:P==="deliver"&&(D=nt("合入失败 (onMergeFail)","",mn(g,d.onMergeFail,d.id),m,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(d.title||d.id)}</strong><span class="tag">${s(P)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${m?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${U}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${ut("步骤 ID（级联重命名）","wfStepId",d.id,m,{cls:"mono"})}${nt("类型","wfStepKind",Xe(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(r=>[r,r]),P),m)}</div><div class="wf-insp-row">${ut("显示标题","wfStepTitle",d.title||"",m,{ph:"步骤标题"})}${ut("条件跳过 (when)","wfStepWhen",d.when||"",m,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+Z+w+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${D}<div class="wf-insp-row" style="margin-top:4px;">${ut("最大循环","wfStepMaxIter",d.maxIterations??"",m,{type:"number",min:1,max:50,ph:"无限制"})}${nt("超限逃逸","",mn(g,d.onMaxIterations,d.id),m,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(r=>{r.onclick=()=>{let c=$[Number(r.dataset.danglingConnect)];c?.suggestedTarget&&u.onResolveDangling(d.id,c,c.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(r=>{r.onclick=()=>u.onDismissDangling(d.id,Number(r.dataset.danglingDismiss))}),P==="agent"&&l(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),d.adapter||g.defaults?.adapter||"",d.model||"",u,r=>{u.onMutate(c=>{let b=c.steps.find(E=>E.id===d.id);b&&(b.model=r)})}),m)return;let N=r=>{u.onMutate(c=>{let b=c.steps.find(E=>E.id===d.id);b&&r(b)})},O=e.querySelector("#wfStepId");O&&(O.onchange=()=>{let r=O.value.trim();if(!(!r||r===d.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(r)){x("步骤 ID 仅支持字母、数字、下划线和短横线"),O.value=d.id;return}if(g.steps.some(c=>c.id===r)){x(`步骤 ID '${r}' 已存在`),O.value=d.id;return}u.onMutate(c=>{let b=xi(c,d.id,r);c.entry=b.entry,c.budgets=b.budgets,c.steps=b.steps}),u.onSelectSteps([r])}});let A=(r,c)=>{let b=e.querySelector(`#${r}`);b&&(b.onchange=()=>N(E=>c(E,b.value)))};A("wfStepKind",(r,c)=>{r.kind=c,r.mode=void 0,r.verifyMode=void 0,r.deliverMode=void 0,r.publishMode=void 0,c==="verify"?r.mode="test_queue":c==="deliver"?r.mode="auto":c==="publish"?r.mode="push_branch":c==="parallel"&&(r.joinMode=r.joinMode||"all",(!r.parallelBranches||r.parallelBranches.length===0)&&(r.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),A("wfStepTitle",(r,c)=>{r.title=c.trim()||void 0}),A("wfStepWhen",(r,c)=>{r.when=c.trim()||void 0}),A("wfStepAdapter",(r,c)=>{r.adapter=c||void 0}),A("wfStepWorkspace",(r,c)=>{r.workspace=c||void 0}),A("wfStepSession",(r,c)=>{r.session=c||void 0}),A("wfStepPrompt",(r,c)=>{r.prompt=c||void 0}),A("wfStepEvidence",(r,c)=>{r.evidenceKind=c||void 0}),A("wfStepBridge",(r,c)=>{r.governanceBridge=c||void 0}),A("wfStepCheckpoint",(r,c)=>{r.checkpoint=c||void 0}),A("wfStepCheckpointLabel",(r,c)=>{r.checkpointLabel=c.trim()||void 0}),A("wfStepIncludeDiff",(r,c)=>{r.includeDiff=c||void 0}),A("wfStepDiffMaxBytes",(r,c)=>{let b=c.trim()===""?void 0:Number(c);r.diffMaxBytes=b!==void 0&&Number.isFinite(b)&&b>=1024?Math.floor(b):void 0}),A("wfStepResourceLock",(r,c)=>{r.resourceLock=c.trim()||void 0}),A("wfParallelJoinMode",(r,c)=>{r.joinMode=c||"all"}),A("wfStepArtifacts",(r,c)=>{r.artifactPaths=c.split(",").map(b=>b.trim()).filter(Boolean)}),A("wfVerifyMode",(r,c)=>{r.mode=c,r.verifyMode=void 0}),A("wfStepVerifyPreset",(r,c)=>{r.verifyPreset=c||void 0}),A("wfStepFilter",(r,c)=>{r.filter=c.trim()||void 0}),A("wfStepCheckPreset",(r,c)=>{r.checkPreset=c||void 0}),A("wfVerifyMatch",(r,c)=>{r.match=c}),A("wfStepCommand",(r,c)=>{r.command=c.trim()||void 0}),A("wfStepWorkDir",(r,c)=>{r.workingDirectory=c.trim()||void 0}),A("wfStepTimeout",(r,c)=>{r.timeoutSeconds=Number(c)||void 0}),A("wfPublishMode",(r,c)=>{r.mode=c,r.publishMode=void 0}),A("wfDeliverMode",(r,c)=>{r.mode=c,r.deliverMode=void 0}),A("wfStepTargetBranch",(r,c)=>{r.targetBranch=c.trim()||void 0}),A("wfStepRemoteBranch",(r,c)=>{r.remoteBranch=c.trim()||void 0}),A("wfStepWalkthrough",(r,c)=>{r.walkthroughPath=c.trim()||void 0}),A("wfStepSummaryTpl",(r,c)=>{r.summaryTemplate=c||void 0}),A("wfStepUses",(r,c)=>{r.uses=c||void 0}),A("wfStepMaxIter",(r,c)=>{let b=Number(c);r.maxIterations=Number.isFinite(b)&&b>=1?b:void 0}),A("wfExitMatch",(r,c)=>{r.exitConditions={...r.exitConditions||{},match:c}}),A("wfExitMaxRej",(r,c)=>{r.exitConditions={...r.exitConditions||{},maxRejections:Number(c)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",r=>N(c=>{c.requireNoteOnReject=r.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",r=>N(c=>{c.pushBranch=r.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(r=>{r.onclick=()=>{let c=e.querySelector("#wfStepPrompt"),b=r.dataset.insertVar||"";if(!c||!b)return;let E=c.selectionStart??c.value.length,F=c.selectionEnd??c.value.length;c.value=c.value.slice(0,E)+b+c.value.slice(F),c.focus(),c.setSelectionRange(E+b.length,E+b.length),N(v=>{v.prompt=c.value})}});let q=r=>{let c=r.trim();c&&N(b=>{let E=[...b.skills||[]];!E.includes(c)&&E.length<8&&E.push(c),b.skills=E})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",r=>{q(r.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let r=e.querySelector('[data-add-custom-skill-input="step"]');r?.value.trim()&&q(r.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(r=>{r.onclick=()=>N(c=>{c.skills=(c.skills||[]).filter(b=>b!==r.dataset.rmSkill)})}),P==="agent"&&i("wfStep",r=>r.steps.find(c=>c.id===d.id)?.knowledge,(r,c)=>{let b=r.steps.find(E=>E.id===d.id);b&&(b.knowledge=c)},u),P==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>N(r=>{let c=[...r.parallelBranches||[]];if(c.length>=6)return;let b=c.length+1;for(;c.some(E=>E.id===`branch_${b}`);)b++;c.push({id:`branch_${b}`,title:`并行分支 ${b}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),r.parallelBranches=c})),e.querySelectorAll("[data-pb-rm]").forEach(r=>{r.onclick=c=>{c.preventDefault(),c.stopPropagation();let b=Number(r.dataset.pbRm);N(E=>{E.parallelBranches=(E.parallelBranches||[]).filter((F,v)=>v!==b)})}}),e.querySelectorAll("[data-pb-field]").forEach(r=>{r.onchange=()=>{let c=Number(r.dataset.pbIdx),b=r.dataset.pbField,E=r.value;N(F=>{let v=[...F.parallelBranches||[]],R=v[c];if(R){if(b==="id"){let M=E.trim();if(!M||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(M)){x("分支 ID 仅支持字母、数字、下划线和短横线"),r.value=R.id;return}if(v.some((Y,te)=>te!==c&&Y.id===M)){x(`并行分支 ID '${M}' 已存在`),r.value=R.id;return}R.id=M}else if(b==="diffMaxBytes"){let M=E.trim()===""?void 0:Number(E);R.diffMaxBytes=M!==void 0&&Number.isFinite(M)&&M>=1024?Math.floor(M):void 0}else b==="skills"?R.skills=E.split(",").map(M=>M.trim()).filter(Boolean).slice(0,8):b==="outputs"?R.outputs=E.split(",").map(M=>M.trim()).filter(Boolean).map(M=>({path:M,required:!0})):b==="prompt"?R.prompt=E||void 0:R[b]=E.trim()||void 0;F.parallelBranches=v}})}}),(d.parallelBranches||[]).forEach((r,c)=>{a(e,`pb_exit_${c}`,b=>b.steps.find(E=>E.id===d.id)?.parallelBranches?.[c]?.exitConditions?.checks||[],(b,E)=>{let F=b.steps.find(v=>v.id===d.id)?.parallelBranches?.[c];F&&(F.exitConditions=E.length>0?{...F.exitConditions||{},checks:E}:void 0)},u)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>N(r=>{r.outputs=[...r.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(r=>{r.onchange=()=>N(c=>{c.outputs?.[Number(r.dataset.outPath)]&&(c.outputs[Number(r.dataset.outPath)].path=r.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(r=>{r.onchange=()=>N(c=>{c.outputs?.[Number(r.dataset.outReq)]&&(c.outputs[Number(r.dataset.outReq)].required=r.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(r=>{r.onclick=()=>N(c=>{c.outputs=(c.outputs||[]).filter((b,E)=>E!==Number(r.dataset.outRm))})}),a(e,"exit",r=>r.steps.find(c=>c.id===d.id)?.exitConditions?.checks||[],(r,c)=>{let b=r.steps.find(E=>E.id===d.id);b&&(b.exitConditions=c.length>0?{...b.exitConditions||{},checks:c}:void 0)},u),a(e,"verify",r=>{let c=r.steps.find(b=>b.id===d.id);return c?.checks?.length?c.checks:c?.check?.checks||[]},(r,c)=>{let b=r.steps.find(E=>E.id===d.id);b&&(b.checks=c,b.check=void 0)},u),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>N(r=>{r.branches=[...r.branches||[],{name:`branch_${(r.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(r=>{r.onclick=()=>N(c=>{c.branches=(c.branches||[]).filter((b,E)=>E!==Number(r.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(r=>{r.onchange=()=>N(c=>{let b=c.branches?.[Number(r.dataset.brIdx)];if(!b)return;let E=r.dataset.brField;E==="countsTowardLoop"?b.countsTowardLoop=r.checked:E==="startsNewRound"?b.startsNewRound=r.checked||void 0:E==="name"?b.name=r.value.trim():E==="role"?b.role=r.value:E==="target"&&(b.target=r.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>N(r=>{r.exits={...r.exits||{}};let c=Object.keys(r.exits).length+1,b=c===1?"done":`exit_${c}`;for(;r.exits[b]!==void 0;)c++,b=`exit_${c}`;r.exits[b]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(r=>{r.onchange=()=>{let c=r.dataset.sfExitRename,b=r.value.trim();if(!b||b===c){r.value=c;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(b)){x("出口名仅支持字母、数字、下划线和短横线"),r.value=c;return}if(d.exits&&d.exits[b]!==void 0){x(`出口 '${b}' 已存在`),r.value=c;return}N(E=>{if(!E.exits||E.exits[c]===void 0)return;let F={};for(let[v,R]of Object.entries(E.exits))F[v===c?b:v]=R;E.exits=F})}}),e.querySelectorAll("[data-sf-exit]").forEach(r=>{r.onchange=()=>N(c=>{c.exits={...c.exits||{},[r.dataset.sfExit]:r.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(r=>{r.onclick=()=>N(c=>{c.exits&&delete c.exits[r.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(r=>{r.onchange=()=>N(c=>{c[r.dataset.edgeField]=r.value||void 0})})},f=u=>{let{def:d,selectedStepIds:g,readOnly:m,skills:h}=u,C=new Set(g),L=(d.steps||[]).filter(P=>C.has(P.id)),T=L.filter(P=>Jt(P.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${L.length} 个节点</strong>${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${L.map(P=>`<span class="tag mono">${s(P.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${L.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${m?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!m&&T>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${T} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${h.map(P=>`<option value="${s(P.canonicalRef)}">[${s(P.layer)}] ${s(P.name||P.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>u.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(P=>{P.onclick=()=>{let $=P.dataset.batchTier||void 0;u.onMutate(S=>{for(let j of S.steps)C.has(j.id)&&Jt(j.kind)==="agent"&&(j.model=$)}),x(`已批量设置 ${T} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",P=>{let $=P.target.value;$&&(u.onMutate(S=>{for(let j of S.steps)if(C.has(j.id)&&Jt(j.kind)==="agent"){let K=[...j.skills||[]];!K.includes($)&&K.length<8&&K.push($),j.skills=K}}),x(`已向 ${T} 个节点追加 Skill`))})};return{render(u){if(n(),u.selectedStepIds.length>1)f(u);else if(u.selectedStepIds.length===1){let d=(u.def.steps||[]).find(g=>g.id===u.selectedStepIds[0]);d?p(u,d):o(u)}else o(u)},destroy(){n()}}}var rl=50;function ss(e){return JSON.parse(JSON.stringify(e))}function ll(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function Ei(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Ci(e,t={}){let n=null,a=null,l=[],i=!1,o=[],p=null,f=!1,u="",d="",g="",m=!0,h=null,C="Global",L=!1,T="",P=null,$=null,S=null,j="",K="global",y=!1,I=!1,B=!1,H=!1,U=!1,X=!1,Z="",w=null,D=[],N=!1,O=!1,A="canvas",q="author",r="TD",c="pan",b=null,E=[],F=null,v={},R=[],M=[],Y=!1,te=!1,W=null,J=null,ae,z=0,re=null,be=null,ue=()=>!!(n&&n.querySelector(".wf-studio")),ne=()=>{window.clearTimeout(ae),ae=void 0,z++},me=G=>G?JSON.stringify({repoId:G.activeRepositoryId||"",defaultAdapter:G.config?.defaultAdapter||"",defaultModel:G.config?.defaultModel||"",verifyPresets:G.config?.verifyPresets||[],tiers:G.userConfig?.modelTiers||null,adapters:(G.adapters||[]).map(se=>`${se.name}:${se.isAvailable}:${se.statusSummary||""}`)}):"",V=()=>{S&&(R.push({def:ss(S),selectedStepIds:[...E],danglingByStep:ss(v)}),R.length>rl&&R.shift(),M=[])},ie=async(G=!1)=>{if(!S)return!1;window.clearTimeout(ae),ae=void 0;let se=async()=>{if(!S)return!1;let ee=++z;try{let Q=await e.serializeWorkflow({definition:S,workflowId:S.id||"custom-flow",scope:K});return ee!==z?!1:(j=Q.yamlContent||j,H=!1,w=Q.preview||null,D=Q.diagnostics||[],N=!!Q.hasCommandVerify,O=!!Q.sessionLocalCompatible,kt(),Vt(),!0)}catch(Q){return ee!==z||(D=[{code:"SERIALIZE_ERROR",message:Q.message}],je()),!1}};return G?await se():(ae=window.setTimeout(()=>{se()},220),!0)},oe=async()=>{let G=++z;try{let se=await e.parseWorkflow({yamlContent:j,workflowId:S?.id||void 0,scope:K});return G!==z?!1:(se.definition&&(S=se.definition),y=!!se.hasComments,w=se.preview||null,D=se.diagnostics||[],N=!!se.hasCommandVerify,O=!!se.sessionLocalCompatible,kt(),mt(),se.valid)}catch(se){return D=[{code:"PARSE_ERROR",message:se.message}],je(),!1}},de=async(G,se,ee={})=>{if(!S)return!1;if(L)return x("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(y&&!I&&!ee.skipCommentPrompt){if(!await tt(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;I=!0}return V(),G(S),ee.nextSelection&&(E=ee.nextSelection),ee.nextDangling&&(v=ee.nextDangling),B=!0,H=!0,lt(),mt(),ie(!1),!0},pe=G=>{if(!S||L)return;let se=G==="undo"?R:M,ee=G==="undo"?M:R,Q=se.pop();Q&&(ee.push({def:ss(S),selectedStepIds:[...E],danglingByStep:ss(v)}),S=Q.def,E=Q.selectedStepIds,v=Q.danglingByStep,F=null,B=!0,H=!0,lt(),mt(),ie(!1))},Se=async()=>{if(!f){f=!0;try{let[G,se]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);G?.skills&&(o=G.skills),se&&(p=se),ue()&&xt()}catch{}}},Te=async G=>{try{let se=await e.listWorkflows({includeShadowed:!0});if(l=se.workflows||[],i=!!se.hasRepoLibrary,!i&&K==="repo"&&(K="global"),h&&!U){let Q=l.find(ge=>ge.canonicalRef===h);Q&&T&&Q.sourceSha256&&Q.sourceSha256!==T&&Q.sourceSha256!==$&&(P=Q.sourceSha256)}ue()&&(_e(),st());let ee=G||(S?null:h||l[0]?.canonicalRef||null);ee&&ee!==h?await Ie(ee,!0):ee&&!S&&await Ie(ee,!0)}catch(se){if(ue()){let ee=n.querySelector("#wfStudioList");ee&&(ee.innerHTML=`<div class="banner banner-err">${s(se.message)}</div>`)}}},Ie=async(G,se=!1)=>{if(!(!se&&B&&!await tt("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){ne();try{let ee=await e.getWorkflow(G);h=ee.canonicalRef,C=ee.layer,L=!!ee.isReadOnly,T=ee.sourceSha256||"",P=null,$=null,j=ee.yamlContent||"",S=ee.definition?ss(ee.definition):null,y=!!ee.hasComments,I=!1,K=ee.layer==="Repo"&&i?"repo":"global",B=!1,H=!1,U=!1,X=!1,w=ee.preview||null,D=ee.diagnostics||[],N=!!ee.hasCommandVerify,O=typeof ee.sessionLocalCompatible=="boolean"?ee.sessionLocalCompatible:!!(ee.valid&&!ee.hasCommandVerify),E=[],F=null,v={},R=[],M=[],b=null,Y=!1,te=!1,S||(A="yaml"),t.onSelectedRefChange?.(h),ue()&&we(!0)}catch(ee){x(`加载工作流失败：${ee.message}`)}}},he=async G=>{if(B&&!await tt("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;ne();let se=ll(G);h=null,C=i?"Repo":"Global",L=!1,T="",P=null,$=null,S=se,K=i?"repo":"global",y=!1,I=!1,B=!0,H=!0,U=!0,X=!1,E=[],F=null,v={},R=[],M=[],b=null,A="canvas",q="author",Y=!1,t.onSelectedRefChange?.(null),ue()&&we(!0),await ie(!0)},Ae=async()=>{if(!S)return!1;ne();let G=(S.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),se=G.endsWith("-custom")?`${G}-2`:`${G}-custom`;return S=ss(S),S.id=se,S.name=`${S.name||G} (自定义副本)`,h=null,L=!1,T="",P=null,K=i?"repo":"global",C=K==="repo"?"Repo":"Global",B=!0,H=!0,U=!0,q="author",R=[],M=[],t.onSelectedRefChange?.(null),ue()&&we(!1),await ie(!0),x(`已派生自定义副本 ${se}，可自由编辑并保存`),!0},Ce=()=>{if(!S||E.length===0){x("请先在画布中选中至少 1 个节点");return}let G=Fa(S,E,h||S.id||"draft");G&&(ki(G),x(`已复制 ${G.steps.length} 个节点（可跨工作流粘贴）`),it())},Ge=async(G=!1)=>{let se=na();if(!se){x("剪贴板为空，请先在任意工作流中复制节点");return}if(S||await he("workflow"),!S)return;if(L){if(!await tt(`当前打开的是只读内置模板 (${h||S.id})。
是否一键派生自定义副本并将剪贴板中的 ${se.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await Ae()}let ee=G&&E.length===1?E[0]:null,Q=Si(S,se,{anchorStepId:ee}),ge={...v};for(let[Pe,qe]of Object.entries(Q.danglingByStep))ge[Pe]=[...ge[Pe]||[],...qe];await de(Pe=>{Pe.entry=Q.nextDef.entry,Pe.inputs=Q.nextDef.inputs,Pe.steps=Q.nextDef.steps},"智能粘贴节点",{nextSelection:Q.pastedStepIds,nextDangling:ge})&&(A="canvas",q="author",we(!1),window.requestAnimationFrame(()=>W?.centerOnNodes(Q.pastedStepIds)),x(Q.summary))},ot=async()=>{if(!S||L)return;if(F){let se=F;await de(ee=>{let Q=ee.steps.find(ge=>ge.id===se.from);Q&&(se.kind==="next"&&Q.next===se.to?Q.next=void 0:se.kind==="onApprove"&&Q.onApprove===se.to?Q.onApprove=void 0:se.kind==="onReject"&&Q.onReject===se.to?Q.onReject=void 0:se.kind==="onPass"&&Q.onPass===se.to?Q.onPass=void 0:se.kind==="onFail"&&Q.onFail===se.to?Q.onFail=void 0:se.kind==="onMergeFail"&&Q.onMergeFail===se.to?Q.onMergeFail=void 0:se.kind==="decisionBranch"&&Q.branches?Q.branches=Q.branches.filter(ge=>!(ge.target===se.to&&(!se.branchName||ge.name===se.branchName))):se.kind==="subflowExit"&&Q.exits&&se.exitName&&delete Q.exits[se.exitName])},"删除连线"),F=null;return}if(E.length===0)return;let G=new Set(E);await de(se=>{se.steps=se.steps.filter(ee=>!G.has(ee.id));for(let ee of se.steps)if(ee.next&&G.has(ee.next)&&(ee.next=void 0),ee.onApprove&&G.has(ee.onApprove)&&(ee.onApprove=void 0),ee.onReject&&G.has(ee.onReject)&&(ee.onReject=void 0),ee.onPass&&G.has(ee.onPass)&&(ee.onPass=void 0),ee.onFail&&G.has(ee.onFail)&&(ee.onFail=void 0),ee.onMergeFail&&G.has(ee.onMergeFail)&&(ee.onMergeFail=void 0),ee.onMaxIterations&&G.has(ee.onMaxIterations)&&(ee.onMaxIterations=void 0),ee.branches&&(ee.branches=ee.branches.map(Q=>G.has(Q.target)?{...Q,target:""}:Q)),ee.exits)for(let Q of Object.keys(ee.exits))G.has(ee.exits[Q])&&delete ee.exits[Q];G.has(se.entry)&&(se.entry=se.steps[0]?.id||""),se.budgets?.onBudgetExceeded&&G.has(se.budgets.onBudgetExceeded)&&(se.budgets={...se.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let se of G)delete v[se]},We=async G=>{if(S||await he("workflow"),!S)return;if(L){if(!await tt("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await Ae()}let se=new Set(S.steps.map(rt=>rt.id)),ee=1,Q=`${G}_${ee}`;for(;se.has(Q);)ee++,Q=`${G}_${ee}`;let Be={id:Q,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[G]||G,kind:G};G==="agent"?(Be.workspace="isolated",Be.session="fresh",Be.prompt="请完成本步骤任务并汇报结果。"):G==="parallel"?(Be.joinMode="all",Be.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):G==="verify"?(Be.mode="test_queue",Be.verifyPreset="default"):G==="publish"?Be.mode="push_branch":G==="deliver"?Be.mode="auto":G==="decision"?Be.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:G==="subflow"&&(Be.uses=l.find(rt=>rt.kind==="Subflow")?.canonicalRef||"",Be.exits={done:""});let Pe=E.length===1?E[0]:null;await de(rt=>{if(rt.steps.push(Be),rt.entry||(rt.entry=Q),Pe){let $e=rt.steps.find(Qe=>Qe.id===Pe);if($e){let Qe=Jt($e.kind);(Qe==="agent"||Qe==="parallel")&&!$e.next?$e.next=Q:Qe==="approval"&&!$e.onApprove?$e.onApprove=Q:(Qe==="verify"||Qe==="publish")&&!$e.onPass&&($e.onPass=Q)}}},`添加节点 ${Q}`,{nextSelection:[Q]})&&(A="canvas",q="author",we(!1),window.requestAnimationFrame(()=>W?.centerOnNodes([Q])))},Nt=async()=>{if(!S||E.length===0)return;let G=`${(S.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,se=Ti(S,E,G,`${S.name||"子流程"} · 提取`);se&&(B&&!await tt("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(h=null,L=!1,T="",P=null,S=se,K=i?"repo":"global",C=K==="repo"?"Repo":"Global",ne(),B=!0,H=!0,U=!0,E=[],v={},R=[],M=[],A="canvas",q="author",t.onSelectedRefChange?.(null),we(!0),await ie(!0),x(`已从选中节点提取子流程 ${se.id}，请确认 exits 后保存`)))},He=async(G=!1)=>{if(A==="yaml")await oe();else if(S){let Q=n?.querySelector("#wfStudioInspector"),ge=document.activeElement;if(Q&&ge&&Q.contains(ge)&&(ge.blur(),await Promise.resolve()),(H||!j.trim())&&!await ie(!0)){x("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let se=(S?.id||"").trim();if(!se){x("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(K==="repo"&&!i){x("当前无活跃仓库，请保存至全局库 (Global)"),K="global";return}if(N&&e.mode==="mcp"){x("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(N&&!X){x("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let ee=!G&&!U&&h===`${K}:${se}`&&T?T:void 0;try{let Q=await e.saveWorkflow({workflowId:se,yamlContent:j,scope:K,trustCommandVerify:e.mode==="web"&&N&&X,expectedSourceSha256:ee});jn(),T=Q.sourceSha256||"",h=Q.canonicalRef,C=Q.layer,L=!1,B=!1,H=!1,U=!1,P=null,$=null,x(`已保存工作流：${Q.canonicalRef}`),t.onSelectedRefChange?.(h),await Te(Q.canonicalRef),await t.onLibraryChanged?.(),lt(),st()}catch(Q){let ge=Q;ge.status===409||ge.code==="WORKFLOW_CONFLICT"||ge.message.includes("WORKFLOW_CONFLICT")?(P=ge.actualSourceSha256||"updated",st(),x("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):x(`保存失败：${ge.message}`)}},Oe=async()=>{if(!h||L||U)return;let G=C==="Repo"?"repo":"global";if(await tt(`确定删除工作流 ${h} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){ne();try{await e.deleteWorkflow(h,G),jn(),x(`已删除工作流：${h}`),h=null,S=null,B=!1,H=!1,await Te(),await t.onLibraryChanged?.()}catch(ee){x(`删除失败：${ee.message}`)}}},_e=()=>{if(!n)return;let G=n.querySelector("#wfStudioList");if(!G)return;let se=u.trim().toLowerCase(),ee=l.filter(Q=>!m&&Q.shadowedBy||d&&Q.layer!==d||g&&Q.kind!==g?!1:se?`${Q.canonicalRef} ${Q.bareId} ${Q.name} ${Q.description}`.toLowerCase().includes(se):!0);if(ee.length===0){G.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}G.innerHTML=ee.map(Q=>`
        <button type="button" class="wf-lib-item ${h===Q.canonicalRef&&!U?"is-selected":""}" data-studio-ref="${s(Q.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(Q.name||Q.bareId)}</strong>
            ${Ei(Q.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(Q.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${Q.kind==="Subflow"?"子流程":"主流程"}</span>
            ${Q.isReadOnly?'<span class="tag">只读</span>':""}
            ${Q.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${Q.shadowedBy?`<span class="tag tag-warn">被 ${s(Q.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),G.querySelectorAll("[data-studio-ref]").forEach(Q=>{Q.onclick=()=>{let ge=Q.dataset.studioRef;ge&&Ie(ge)}})},it=()=>{if(!n)return;let G=n.querySelector("#wfClipboardTray");if(!G)return;let se=na();if(!se){G.classList.add("hidden"),G.innerHTML="";return}let ee=E.length===1;G.classList.remove("hidden"),G.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${se.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(se.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${ee?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(E[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,G.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{Ge(!1)}),G.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{Ge(!0)}),G.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{wi()})},st=()=>{if(!n)return;let G=n.querySelector("#wfDiskConflictBanner");if(G){if(!P){G.classList.add("hidden"),G.innerHTML="";return}G.classList.remove("hidden"),G.innerHTML=`
      <span>⚠ 磁盘版本已更新${B?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${B?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,G.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{h&&Ie(h,!0)}),G.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{He(!0)}),G.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{$=P,P=null,st()})}},je=()=>{if(!n)return;let G=n.querySelector("#wfStudioDiagBar");if(!G)return;if(D.length===0){G.classList.add("hidden"),G.innerHTML="";return}let se=D.filter(ee=>!ee.isWarning).length;G.classList.remove("hidden"),G.innerHTML=`
      <div class="wf-diag-chips">
        ${D.slice(0,6).map(ee=>`
          <button type="button" class="wf-diag-chip ${ee.isWarning?"is-warn":"is-err"}" data-diag-step="${s(ee.stepId||"")}" title="${s(ee.message)}">
            ${ee.isWarning?"⚠":"✕"} [${s(ee.code)}] ${ee.stepId?`${s(ee.stepId)}: `:""}${s(ee.message)}
          </button>
        `).join("")}
        ${D.length>6?`<span class="text-muted" style="font-size:11px;">+${D.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${se>0?`${se} 错误`:"仅警告"}</span>
    `,G.querySelectorAll("[data-diag-step]").forEach(ee=>{ee.onclick=()=>{let Q=ee.dataset.diagStep?.split("/")[0];!Q||!S||S.steps.some(ge=>ge.id===Q)&&(E=[Q],A="canvas",we(!1),W?.centerOnNodes([Q]))}})},lt=()=>{if(!n)return;let G=n.querySelector("#wfStudioTitle"),se=n.querySelector("#wfStudioMeta");G&&(G.innerHTML=`
        <span>${s(S?.name||S?.id||"未选择工作流")}</span>
        ${B?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${Ei(C)}
        ${L?'<span class="tag">只读</span>':""}
      `),se&&(se.textContent=h||(S?`${K}:${S.id} (草稿)`:""));let ee=n.querySelector("#wfUndoBtn"),Q=n.querySelector("#wfRedoBtn");ee&&(ee.disabled=L||R.length===0),Q&&(Q.disabled=L||M.length===0);let ge=n.querySelector("#wfSaveBtn"),Be=n.querySelector("#wfForkBtn"),Pe=n.querySelector("#wfDeleteBtn"),qe=n.querySelector("#wfRunLocalBtn"),rt=n.querySelector("#wfSaveScopeSel");if(ge&&(ge.classList.toggle("hidden",L),ge.disabled=N&&e.mode==="mcp"),Be&&Be.classList.toggle("hidden",!L),Pe&&Pe.classList.toggle("hidden",L||U||!h),qe){let gt=!!(h&&!B&&O&&(S?.kind||"workflow").toLowerCase()!=="subflow");qe.classList.toggle("hidden",!gt)}if(rt){rt.classList.toggle("hidden",L);let gt=rt.querySelector('option[value="repo"]');gt&&(gt.disabled=!i),rt.value=K}let $e=n.querySelector("#wfTrustBar");if($e){$e.classList.toggle("hidden",!N||L);let gt=$e.querySelector("#wfStudioTrustCommandVerify"),at=$e.querySelector("#wfStudioTrustHint");gt&&(gt.disabled=e.mode==="mcp",gt.checked=X),at&&(at.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(gt=>{gt.classList.toggle("active",gt.dataset.studioPane===A)}),n.querySelectorAll("[data-graph-mode]").forEach(gt=>{gt.classList.toggle("active",gt.dataset.graphMode===q)});let Qe=n.querySelector("#wfDirToggleBtn");Qe&&(Qe.textContent=r==="TD"?"方向: 纵向":"方向: 横向");let ft=n.querySelector("#wfToolToggleBtn");ft&&(ft.textContent=c==="pan"?"抓手":"框选"),it()},kt=()=>{if(!n)return;let G=n.querySelector("#wfStudioYamlEditor");G&&(G.readOnly=L,document.activeElement!==G&&(G.value=j));let se=n.querySelector("#wfStudioMermaidPre");se&&(se.textContent=w?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),je(),lt()},xt=()=>{if(!J||!S)return;let G=l.filter(se=>se.kind==="Subflow");J.render({transport:e,boardState:a,def:S,selectedStepIds:E,readOnly:L,skills:o,schema:p,subflows:G,danglingByStep:v,onMutate:(se,ee)=>{de(se,ee)},onSelectSteps:se=>{E=se,mt()},onResolveDangling:(se,ee,Q)=>{de(ge=>{let Be=ge.steps.find(Pe=>Pe.id===se);if(Be)if(ee.edgeKind==="next")Be.next=Q;else if(ee.edgeKind==="onApprove")Be.onApprove=Q;else if(ee.edgeKind==="onReject")Be.onReject=Q;else if(ee.edgeKind==="onPass")Be.onPass=Q;else if(ee.edgeKind==="onFail")Be.onFail=Q;else if(ee.edgeKind==="onMergeFail")Be.onMergeFail=Q;else if(ee.edgeKind==="onMaxIterations")Be.onMaxIterations=Q;else if(ee.edgeKind==="decisionBranch"&&Be.branches){let Pe=Be.branches.find(qe=>qe.name===ee.branchName);Pe&&(Pe.target=Q)}else ee.edgeKind==="subflowExit"&&ee.exitName&&(Be.exits={...Be.exits||{},[ee.exitName]:Q})},"重连悬空边"),v[se]=(v[se]||[]).filter(ge=>ge!==ee),v[se].length===0&&delete v[se]},onDismissDangling:(se,ee)=>{v[se]=(v[se]||[]).filter((Q,ge)=>ge!==ee),v[se].length===0&&delete v[se],mt()},onCopySelection:Ce,onDeleteSelection:()=>{ot()},onSaveAsSubflow:()=>{Nt()},onForkWorkflow:()=>{Ae()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{te=!1,Bt()}})},Vt=(G=!1)=>{if(n){if(W&&(S||w)){let se=q==="flattened"&&w?An(w,S,D):S?vo(S,D,v):An(w,null,D);W.render(se,{direction:r,readOnly:L||q==="flattened",selectedStepIds:E,selectedEdgeId:F?.id||null,fitIfFirst:G})}it()}},mt=(G=!1)=>{n&&(Vt(G),xt())},Bt=()=>{if(!n)return;let G=n.querySelector(".wf-studio");G&&(G.classList.toggle("is-lib-open",Y),G.classList.toggle("is-sheet-open",te))},we=(G=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",A!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",A!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",A!=="mermaid"),_e(),lt(),st(),kt(),mt(G),Bt())},fe=()=>`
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
          <input id="wfStudioSearch" type="text" value="${s(u)}" placeholder="搜索 ID / 名称 / 描述..." />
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
  `,Me=G=>{let se=G.querySelector("#wfPaneCanvas"),ee=G.querySelector("#wfStudioInspector");W=Yn(se,{mode:"studio",direction:r,readOnly:L,initialViewport:b,onSelectionChange:($e,Qe)=>{E=$e,F=Qe,$e.length>0&&G.clientWidth<720&&(te=!0,Bt()),xt(),it()},onConnectPort:($e,Qe,ft)=>{!S||L||q==="flattened"||(de(gt=>{let at=gt.steps.find(ze=>ze.id===$e);if(at){if(Qe==="next")at.next=ft;else if(Qe==="onApprove")at.onApprove=ft;else if(Qe==="onReject")at.onReject=ft;else if(Qe==="onPass")at.onPass=ft;else if(Qe==="onFail")at.onFail=ft;else if(Qe==="onMergeFail")at.onMergeFail=ft;else if(Qe==="decisionBranch"){at.branches=[...at.branches||[]];let ze=at.branches.find(zt=>!zt.target);ze?ze.target=ft:at.branches.push({name:`to_${ft}`,target:ft,role:"pass"})}else if(Qe==="subflowExit"){let ze={...at.exits||{}},zt=Object.entries(ze).find(([,le])=>!le||!String(le).trim()),wn=zt?zt[0]:"done";ze[wn]=ft,at.exits=ze}}},`连接 ${$e} → ${ft}`),v[$e]&&(v[$e]=v[$e].filter(gt=>gt.edgeKind!==Qe),v[$e].length===0&&delete v[$e]))},onDeleteEdge:$e=>{F=$e,ot()},onNodeDoubleClick:$e=>{E=[$e],te=!0,Bt(),xt()},onViewportChange:$e=>{b=$e}}),W.setInteractionTool(c),J=Pi(ee);let Q=G.querySelector("#wfStudioSearch");Q.oninput=()=>{u=Q.value,_e()};let ge=G.querySelector("#wfStudioLayerFilter");ge.onchange=()=>{d=ge.value,_e()};let Be=G.querySelector("#wfStudioKindFilter");Be.onchange=()=>{g=Be.value,_e()};let Pe=G.querySelector("#wfStudioIncludeShadowed");Pe.onchange=()=>{m=Pe.checked,_e()},G.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{he("workflow")}),G.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{he("subflow")}),G.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{jn(),Te()}),G.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{Y=!Y,Bt()}),G.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{Y=!1,Bt()}),G.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{Y=!1,Bt()}),G.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{te=!te,Bt()}),G.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{He(!1)}),G.querySelector("#wfForkBtn")?.addEventListener("click",()=>{Ae()}),G.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Oe()}),G.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{h&&t.onStartSessionLocal?.(h)}),G.querySelector("#wfSaveScopeSel")?.addEventListener("change",$e=>{K=$e.target.value==="repo"&&i?"repo":"global"}),G.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",$e=>{X=$e.target.checked}),G.querySelectorAll("[data-studio-pane]").forEach($e=>{$e.onclick=()=>{let Qe=$e.dataset.studioPane;if(Qe===A)return;let ft=A==="yaml";A=Qe,we(!1),ft&&B&&oe()}}),G.querySelectorAll("[data-graph-mode]").forEach($e=>{$e.onclick=()=>{let Qe=$e.dataset.graphMode;Qe!==q&&(q=Qe,Qe==="flattened"&&!w&&S?ie(!0):(lt(),mt(!1)))}}),G.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{r=r==="TD"?"LR":"TD",lt(),mt(!1),window.requestAnimationFrame(()=>W?.fitToView())}),G.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{c=c==="pan"?"select":"pan",W?.setInteractionTool(c),lt()}),G.querySelector("#wfFitBtn")?.addEventListener("click",()=>W?.fitToView()),G.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>W?.zoomBy(1.18)),G.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>W?.zoomBy(1/1.18)),G.querySelector("#wfUndoBtn")?.addEventListener("click",()=>pe("undo")),G.querySelector("#wfRedoBtn")?.addEventListener("click",()=>pe("redo"));let qe=G.querySelector("#wfAddStepSel");qe.onchange=()=>{let $e=qe.value;qe.value="",$e&&We($e)};let rt=G.querySelector("#wfStudioYamlEditor");rt.oninput=()=>{ne(),j=rt.value,L||(B=!0,H=!1,lt())},G.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{oe().then($e=>{x($e?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),G.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{vt(j,"已复制工作流 YAML")}),G.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{w?.mermaid&&vt(w.mermaid,"已复制 Mermaid 源码")}),re=yi(()=>{ue()&&it()}),be=$e=>{if(!ue()||rs()!==null)return;let Qe=$e.target,ft=Qe?.tagName;if(ft==="INPUT"||ft==="TEXTAREA"||ft==="SELECT"||!!Qe?.isContentEditable){($e.ctrlKey||$e.metaKey)&&$e.key.toLowerCase()==="s"&&($e.preventDefault(),He(!1));return}let at=$e.ctrlKey||$e.metaKey,ze=$e.key.toLowerCase();at&&ze==="z"&&!$e.shiftKey?($e.preventDefault(),pe("undo")):at&&ze==="z"&&$e.shiftKey||at&&ze==="y"?($e.preventDefault(),pe("redo")):at&&ze==="c"&&E.length>0?($e.preventDefault(),Ce()):at&&ze==="v"&&na()?($e.preventDefault(),Ge(!1)):at&&ze==="s"?($e.preventDefault(),He(!1)):at&&ze==="a"&&A==="canvas"&&S?($e.preventDefault(),E=(S.steps||[]).map(zt=>zt.id),mt(!1)):($e.key==="Delete"||$e.key==="Backspace")&&A==="canvas"&&!L&&(E.length>0||F)?($e.preventDefault(),ot()):!at&&$e.key==="0"&&A==="canvas"?($e.preventDefault(),W?.fitToView()):$e.key==="Escape"&&(te?(te=!1,Bt()):Y?(Y=!1,Bt()):(E.length>0||F)&&(E=[],F=null,mt(!1)))},window.addEventListener("keydown",be)},Ne=()=>{ne(),W&&(b=W.getViewport(),W.destroy(),W=null),J&&(J.destroy(),J=null),re&&(re(),re=null),be&&(window.removeEventListener("keydown",be),be=null),n=null};return{async mount(G,se,ee){Ne(),a=se,Z=me(se),n=G,G.className="wf-studio-host",G.innerHTML=fe(),Me(G),Se(),S&&(!ee||ee===h)?(we(!1),Te()):await Te(ee||h)},unmount:Ne,updateBoardState(G){if(a=G,!ue())return;let se=me(G);if(se===Z)return;Z=se;let ee=n?.querySelector("#wfStudioInspector");ee&&document.activeElement&&ee.contains(document.activeElement)||xt()},async openRef(G){G&&G!==h&&await Ie(G)},async refreshCatalogOnly(){ue()&&await Te()},resetForRepositoryChange(){ne(),f=!1,o=[],p=null,Z="",C==="Repo"&&(h=null,S=null,j="",B=!1,H=!1,U=!1,T="",P=null,$=null,E=[],F=null,v={}),ue()&&(Se(),Te())},getSelectedRef(){return h},hasUnsavedDraft(){return B}}}function Li(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function sa(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function Ai(e){ei();let t=null,n=null,a=null,l=null,i=Li(),o=i.view||"board",p=i.ref||null,f=!1,u=!1,d=new Set,g=new Set,m=null,h=!0,C="24h",L=new Map,T=0,P=!1,$=!1,S=!0,j=!1,K,y="",I="",B="",H=null,U=!1,X=!1,Z="",w="normal",D="",N=null,O=null,A=null,q=!1,r={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},c=document.getElementById("mainContent"),b=document.getElementById("systemAlertBar"),E=document.getElementById("hibernateBanner"),F=document.getElementById("batchActionBar"),v=document.getElementById("hibernateBtn"),R=document.getElementById("pauseDispatchBtn"),M=document.getElementById("hibernateReportBody"),Y=document.getElementById("closeHibernateReportBtn"),te=document.getElementById("repoPopover"),W=document.getElementById("queuePopover"),J=document.getElementById("resourcePopover"),ae=document.getElementById("toolsMenuPopover"),z=document.getElementById("filterPopover"),re=document.getElementById("repoBadge"),be=document.querySelector(".view-switch"),ue=document.getElementById("queuePillBtn"),ne=document.getElementById("resourcePillBtn"),me=document.getElementById("toolsMenuBtn"),V=document.getElementById("moreFilterBtn"),ie=document.getElementById("refreshBtn"),oe=document.getElementById("createBtn"),de=document.querySelector(".filterbar"),pe=document.getElementById("filterTimePreset"),Se=document.getElementById("customTimeWrap"),Te=document.getElementById("filterCustomFrom"),Ie=document.getElementById("filterCustomTo"),he=document.getElementById("filterTerminalOnly"),Ae=document.getElementById("filterTagSelect"),Ce=document.getElementById("filterIncludeChildTags"),Ge=document.getElementById("filterSearch"),ot=document.getElementById("filterCountBadge"),We=document.getElementById("clearFilterBtn"),Nt=document.getElementById("activeFilterCount"),He=document.getElementById("archiveBoxBtn"),Oe=document.getElementById("sessionLocalBtn"),_e=document.getElementById("sessionLocalBadge"),it=()=>{ie.innerHTML=`${ye("refresh",13)}<span>刷新</span>`,oe.innerHTML=`${ye("plus",13)}<span>新建</span>`,ae.querySelectorAll("[data-menu-icon]").forEach(_=>{let ce=_.dataset.menuIcon;if(ce){let ke=_.textContent||"";_.innerHTML=`${ye(ce,14)}<span>${s(ke)}</span>`}});let k={system:"monitor",light:"sun",dark:"moon"};ae.querySelectorAll("[data-theme-pref]").forEach(_=>{let ce=_.dataset.themePref,ke=_.textContent||"";_.innerHTML=`${ye(k[ce],12)}<span>${s(ke)}</span>`})},st=()=>{let k=Zo(),_=Ba();ae.querySelectorAll("[data-theme-pref]").forEach(ce=>{ce.classList.toggle("active",ce.dataset.themePref===k)}),me.title=`外观主题（${Pa(k,_)}）、调度管理、仓库与维护`};it(),st(),ni(()=>{st(),o==="timeline"&&t&&n&&ze(t)&&St()}),ae.querySelectorAll("[data-theme-pref]").forEach(k=>{k.onclick=()=>{let _=k.dataset.themePref,ce=ti(_);x(`已切换主题：${Pa(_,ce)}`)}}),Po();let je=k=>{for(let _ of[te,W,J,ae,z])_!==k&&_.classList.add("hidden")},lt=()=>{xt(),$o(),jn(),G.reset(),ge.resetCaches(),u=!1,d.clear(),g.clear(),m=null,L.clear(),r.selectedTagId=null,r.search="",Ae.value="",Ge.value="",n=null,a=null,y="",I="",B="",Be.resetForRepositoryChange()},kt=No(e,{onRepositoryChanged:async()=>{lt(),await Ee(!1,!0)},onUserConfigUpdated:async()=>{await Ee(!1,!0)}}),xt=()=>{l=null,ko(),Fe("detailDrawer")};Ye({id:"detailDrawer",onClose:xt,hasUnsavedChanges:So,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Ye({id:"attachModal",onClose:()=>Fe("attachModal"),hasUnsavedChanges:()=>{let k=document.getElementById("attachModal");if(!k||k.classList.contains("hidden"))return!1;let _=document.getElementById("inAttachSessionId").value.trim(),ce=document.getElementById("inAttachTitle").value.trim(),ke=document.getElementById("inAttachDesc").value.trim();return!!(_||ce||ke)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Ye({id:"perfPlanModal",onClose:()=>Fe("perfPlanModal")}),Ye({id:"fastForwardModal",onClose:()=>Fe("fastForwardModal")});let Vt=()=>{kt.open(t,"user")},mt=Go(e,async()=>{await Ee(!1,!0)},Vt),Bt=Za(e,async k=>{k&&(g.clear(),m=null),await Ee(!1,!0)},Vt),we=Ko(e,async()=>{await Ee(!1,!0)}),fe=Co(e,async()=>{await Ee(!1,!0)},Vt),Me=Io(e),Ne=Eo(e),G=Qo(e,(k,_)=>{ze(t)&&mt.openCreate(t,null,{title:k,description:_})}),se=Uo(e,{onOpenUpdateFeedSettings:()=>{kt.open(t,"user")},onReconnectingChange:(k,_)=>{X=k,Z=_||"新版服务正在重启，预计 2~10 秒自动重连...";let ce=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);wn(ce)},onStatusLoaded:k=>{let _=document.getElementById("menuUpdateMeta");if(_){let ce=It(k.currentVersion);_.textContent=k.lastCheck?.hasUpdate?`${ce} · 有新版`:ce}},onUpdateCompleted:async()=>{await Ee(!1,!0)}}),ee=_o(e,{onLifecycleModeChange:(k,_)=>{w=k,D=_||"";let ce=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);wn(ce)},onRestartCompleted:async()=>{await Ee(!1,!0)}}),Q=Oo(e,async()=>{await Ee(!1,!0)},k=>{kn(k,!1)},Vt),ge=qo(e,{onCountsChanged:(k,_)=>{let ce=document.getElementById("menuSessionLocalMeta");ce&&(ce.textContent=_>0?`⚠ ${_} 待审`:k>0?`${k} 运行`:""),_>0?(_e.textContent=String(_),_e.classList.remove("hidden"),Oe.classList.add("btn-warn")):k>0?(_e.textContent=String(k),_e.classList.remove("hidden"),Oe.classList.remove("btn-warn")):(_e.classList.add("hidden"),Oe.classList.remove("btn-warn"))},onOpenLibrary:k=>{Pe(k)}}),Be=Ci(e,{onLibraryChanged:async()=>{await Ee(!1,!0)},onStartSessionLocal:k=>{ge.open(k)},onSelectedRefChange:k=>{o==="workflows"&&sa("workflows",k)},onOpenUserTierConfig:Vt});function Pe(k){k&&(p=k),o!=="workflows"?(o="workflows",sa("workflows",k||Be.getSelectedRef()),St()):k&&(sa("workflows",k),Be.openRef(k))}let qe={onSelectTask:k=>{kn(k,!1)},onUpdateRuntime:async(k,_,ce,ke,Le,Ve)=>{try{await e.updateRuntime(k,_,ce,ke,Le,Ve),Le&&x("已手动解除合并独占锁"),Ve!==void 0&&x(Ve?"已暂停合并与测试队列":"已恢复合并与测试队列"),await Ee(!1,!0)}catch(dt){x(`更新运行配置失败：${dt.message}`)}},onProbeAntigravity:async()=>{try{let k=await e.probeAntigravity();return x(k.message||(k.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Ee(!1,!0),k}catch(k){return x(`检测 Antigravity 连接失败：${k.message}`),null}},onConnectAntigravity:async k=>{try{let _=await e.connectAntigravity(k);return x(_.message||(_.connected?"Antigravity 已连接":"Antigravity 连接失败")),_.connected&&await Ee(!1,!0),_}catch(_){return x(`连接 Antigravity 失败：${_.message}`),null}},onProbeAdapter:async k=>{try{let _=await e.probeAdapter(k),ce=_.connected?`${k} 连接正常`:`${k} 未连接`,ke=typeof _.syncedModelCount=="number"&&_.syncedModelCount>0?`（已同步 ${_.syncedModelCount} 个模型）`:"";return x(`${_.message||ce}${ke}`),await Ee(!1,!0),_}catch(_){return x(`检测 ${k} 连接失败：${_.message}`),null}},onRefreshAdapterModels:async k=>{try{let _=await e.refreshAdapterModels(k),ce=_.models?.length??0;return x(`已刷新 ${_.adapterName||k} 模型列表（共 ${ce} 个模型）`),await Ee(!1,!0),_}catch(_){return x(`刷新 ${k} 模型失败：${_.message}`),null}},onApplyPerformancePreset:async k=>{try{let _=await e.applyPerformancePreset(k,!1);x(_.record.succeeded?`已应用性能预设「${_.record.presetName}」：${_.record.summary}`:`预设「${_.record.presetName}」部分失败：${_.record.errorMessage||_.record.summary}`),await Ee(!1,!0),Ot(!0)}catch(_){x(`应用性能预设失败：${_.message}`)}},onOpenPerformancePlanModal:()=>{je(),$e()},onOpenTestProfilerModal:()=>{je(),ze(t)&&G.open(t)},onShowToast:k=>{x(k)}},rt={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async k=>{let _=await e.setPerformancePlanEnabled(k);return await Ee(!0,!0),_},onSavePreset:async k=>{let _=await e.savePerformancePreset(k);return await Ee(!0,!0),_.snapshot},onDeletePreset:async k=>{let _=await e.deletePerformancePreset(k);return await Ee(!0,!0),_},onApplyPreset:async(k,_)=>{let ce=await e.applyPerformancePreset(k,_);return await Ee(!0,!0),Ot(!0),ce},onSaveRule:async k=>{let _=await e.savePerformanceRule(k);return await Ee(!0,!0),_.snapshot},onDeleteRule:async k=>{let _=await e.deletePerformanceRule(k);return await Ee(!0,!0),_},onToggleRule:async(k,_)=>{let ce=await e.togglePerformanceRule(k,_);return await Ee(!0,!0),ce.snapshot},onApplyTemplate:async k=>{let _=await e.applyPerformanceTemplate(k);return await Ee(!0,!0),_},onConfirm:(k,_,ce="确定",ke=!1)=>tt(_,k,ce,ke),onShowToast:k=>x(k)};async function $e(){Ke("perfPlanModal");try{t?.performancePlan&&Ht(t.performancePlan,rt);let k=await e.getPerformancePlans();Ht(k,rt)}catch(k){x(`加载性能计划失败：${k.message}`)}}function Qe(){if(!t||!t.snapshot){x("请先添加或选择一个 Git 仓库");return}let k=document.getElementById("fastForwardTargetHint");k&&(k.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Ke("fastForwardModal")}async function ft(){try{if(!ze(t)){x("请先添加或选择一个 Git 仓库");return}o!=="board"&&(o="board"),u?St():(u=!0,await Ee(!1,!0)),window.requestAnimationFrame(()=>{li(c,"archived")})}catch(k){x(`跳转归档区失败：${k.message}`)}}function gt(k){let _=k.snapshot?(()=>{let{generatedAtUtc:ce,...ke}=k.snapshot;return ke})():null;return JSON.stringify({hasActiveRepository:k.hasActiveRepository!==!1&&!!k.snapshot,activeRepositoryId:k.activeRepositoryId??null,repositories:k.repositories??[],userConfig:k.userConfig??null,snapshot:_,adapters:k.adapters,modelsByAdapter:k.modelsByAdapter,connectedWaiterTaskIds:k.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:k.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:k.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:k.pendingMergeRetryTaskIds,testQueue:k.testQueue,mergeQueue:k.mergeQueue,performancePlan:k.performancePlan})}function at(k,_){if(t){x(`${k}：${_}`);return}ns(c),c.className="tree-page",c.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(k)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(_)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let ce=document.getElementById("retryBootBtn");ce&&(ce.onclick=()=>{Ee(!1,!0)})}function ze(k){return!!(k&&k.hasActiveRepository!==!1&&k.snapshot)}function zt(){if(!t)return;let k=t.repositories||[],_=document.getElementById("menuRepoMgrMeta");_&&(_.textContent=k.length>0?`${k.length} 仓库`:"未添加");let ce=document.getElementById("menuPerfPlanMeta");if(ce){let Je=t.performancePlan;Je?Je.enabled?Je.nextTrigger?ce.textContent=`下次 ${Je.nextTrigger.displayText}`:ce.textContent=(Je.presets||[]).length>0?`${Je.presets.length} 预设`:"":ce.textContent="已停用":ce.textContent=""}if(!ze(t)){re.textContent=k.length>0?`选择仓库 (${k.length}) ▾`:"+ 添加 / 新建仓库 ▾",be.classList.remove("hidden"),de.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),X||w!=="normal"?wn([]):b.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Je=(t.adapters||[]).filter(ua=>ua.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${Je}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",ue.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),He.textContent="已归档 (0)",He.classList.add("hidden"),Ft(),J.classList.contains("hidden")||Ys(J,t,qe),te.classList.contains("hidden")||Xs(te,t,la);return}be.classList.remove("hidden"),de.classList.toggle("hidden",o==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ke,testQueue:Le,mergeQueue:Ve}=t;re.textContent=`${ke.repositoryName} · ${ke.baseBranch} ▾`;let dt=Math.max(1,ke.totalLogicalProcessors??16),Ue=ke.testMaxCpuCores??0,Ze=Ue>0&&Ue<dt?`${Ue}核`:"满核",bt=document.getElementById("slotLiveDot");bt.className=ke.dispatchPaused?"live-dot is-warn":ke.activeSlotCount>0?"live-dot is-run":"live-dot";let Pt=t.performancePlan?.currentMaxCpuPerformancePercent,Ct=Pt!=null&&Pt<100?` · CPU ${Pt}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${ke.activeSlotCount}/${ke.maxConcurrency} · ${Ze}${Ct}`;let Tt=t.performancePlan?.recentEvents?.[0];U?Tt&&Tt.eventId!==H&&(H=Tt.eventId,Tt.triggerSource==="schedule"&&x(`性能计划已自动触发「${Tt.presetName}」：${Tt.summary}`)):(U=!0,H=Tt?.eventId||null);let Lt=Ve?.active,xe=Ve?.queued?.length??0,en=Le?.running||[],Gt=Le?.queued?.length??0,Re=document.getElementById("queueLiveDot"),ht=document.getElementById("queuePillText");ue.classList.remove("is-active","is-test-running","is-warn");let tn=!!(ke.queuesPaused||Ve?.queuesPaused||Le?.queuesPaused);if(Lt){ue.classList.add("is-active"),Re.className="live-dot is-merge";let Je=xe+Gt;ht.textContent=`合入 #${Lt.taskId} ${Lt.stageLabel}${Je>0?` (+${Je})`:""}`}else if(en.length>0){ue.classList.add("is-test-running"),Re.className="live-dot is-test";let Je=en[0],ua=(Je.totalStepCount||0)>0?` ${Math.min(Je.currentStepIndex||(Je.completedStepCount||0)+1,Je.totalStepCount)}/${Je.totalStepCount}`:"",Ni=Je.estimatedRemainingMs?` ~${ct(Je.estimatedRemainingMs)}`:"",ja=Math.max(0,en.length-1)+Gt+xe;ht.textContent=`测试 #${Je.taskId}${ua}${Ni}${ja>0?` (+${ja})`:""}`}else if(tn&&!ke.hibernateActive){ue.classList.add("is-warn"),Re.className="live-dot is-warn";let Je=xe+Gt;ht.textContent=Je>0?`队列已暂停 (${Je})`:"队列已暂停"}else xe>0||Gt>0?(ue.classList.add("is-warn"),Re.className="live-dot is-warn",ht.textContent=`队列等待 ${xe+Gt}`):(Re.className="live-dot",ht.textContent="验证空闲");Ft();let On=ke.scheduledTasks||[],os=On.filter(Je=>Je.hasOverlapWarning),Oa=On.filter(Je=>Je.enabled).length;document.getElementById("menuScheduleMeta").textContent=os.length>0?`⚠ ${os.length} 告警`:Oa>0?`${Oa} 启用`:"";let da=document.getElementById("toolsAlertBadge");os.length>0?(da.textContent=String(os.length),da.classList.remove("hidden")):da.classList.add("hidden");let Hi=ke.archivedTaskCount??0;He.textContent=`已归档 (${Hi})`,He.classList.toggle("hidden",o!=="board");let Di=sn(ke.tags||[]),Wi=r.selectedTagId!==null?String(r.selectedTagId):"";Ae.innerHTML=['<option value="">全部标签</option>',...Di.map(Je=>`<option value="${Je.tag.id}">${"　".repeat(Je.depth)}${s(Je.tag.name)}</option>`)].join(""),Ae.value=Wi;let qn=0;r.timePreset!=="all"&&qn++,r.filterTerminalOnly||qn++,r.includeChildTags||qn++,Nt.textContent=String(qn),Nt.classList.toggle("hidden",qn===0);let Fi=qn>0||!!r.search.trim()||r.selectedTagId!==null;We.classList.toggle("hidden",!Fi);let qa=Array.isArray(ke.tasks)?ke.tasks:[],ca=ke.activeTotalTaskCount??qa.filter(Je=>!Je.isArchived).length,Ua=qa.filter(Je=>!Je.isArchived).length;ot.textContent=Ua===ca?`活跃 ${ca} 条`:`显示 ${Ua} / ${ca} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),wn(os),oa(),W.classList.contains("hidden")||Sa(W,t,qe),J.classList.contains("hidden")||Ys(J,t,qe),te.classList.contains("hidden")||Xs(te,t,la)}function wn(k){if(X){b.classList.add("is-reconnecting"),b.classList.remove("hidden"),b.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(Z||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let Ue=b.querySelector("#alertOpenUpdateModalBtn");Ue&&(Ue.onclick=()=>se.open());return}if(w==="restarting"){b.classList.add("is-reconnecting"),b.classList.remove("hidden"),b.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(D||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let Ue=b.querySelector("#alertOpenSystemModalBtn");Ue&&(Ue.onclick=()=>ee.open());return}if(w==="stopped"){b.classList.remove("is-reconnecting"),b.classList.remove("hidden"),b.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ye("power",12)}<span>${s(D||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let Ue=b.querySelector("#alertOpenSystemModalBtn");Ue&&(Ue.onclick=()=>ee.open());let Ze=b.querySelector("#alertReconnectSystemBtn");Ze&&(Ze.onclick=()=>{ee.reconnect()});return}if(b.classList.remove("is-reconnecting"),!t||!ze(t)){b.classList.add("hidden"),b.innerHTML="";return}let{snapshot:_}=t,ce=[];!!(_.queuesPaused||t.mergeQueue?.queuesPaused||t.testQueue?.queuesPaused)&&!_.hibernateActive&&ce.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${ye("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),_.mergeLockTaskId&&ce.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${_.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ye("lock",12)}<span>合并独占中 #${_.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let Ue of k)ce.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Ue.lastTaskId||0}" title="${s(Ue.overlapWarningMessage||"")}">
          ${ye("alert",12)}<span>定时「${s(Ue.name)}」阻塞（跳 ${Ue.skippedCount} 次）</span>
        </button>
      `);let Le=_.staleSessionTaskIds||[];if(Le.length>0&&ce.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${Le[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ye("alert",12)}<span>${Le.length} 个会话空闲疑卡住（#${Le.slice(0,3).join(", #")}${Le.length>3?"…":""}）</span>
        </button>
      `),ce.length===0){b.classList.add("hidden"),b.innerHTML="";return}b.classList.remove("hidden"),b.innerHTML=`
      <div class="alert-strip-items">${ce.join("")}</div>
      ${k.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let Ve=b.querySelector("#alertResumeQueuesBtn");Ve&&(Ve.onclick=()=>{qe.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),b.querySelectorAll("[data-alert-unlock-lock]").forEach(Ue=>{Ue.onclick=()=>{let Ze=Number(Ue.dataset.alertUnlockLock);(async()=>await tt(`确定手动解除工单 #${Ze} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&qe.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),b.querySelectorAll("[data-alert-schedule-task]").forEach(Ue=>{Ue.onclick=()=>{let Ze=Number(Ue.dataset.alertScheduleTask);Ze>0?kn(Ze,!1):t&&Q.open(t)}}),b.querySelectorAll("[data-alert-jump-task]").forEach(Ue=>{Ue.onclick=()=>{kn(Number(Ue.dataset.alertJumpTask),!1)}});let dt=b.querySelector("#alertOpenScheduleBtn");dt&&(dt.onclick=()=>{t&&Q.open(t)})}function le(){return O||N?.lastSuspendReport||null}function $t(){let k=ze(t)?t.snapshot:null,_=!!k?.hibernateActive,ce=k?.userPausedTaskCount??0,ke=!!N?.hibernateActive,Le=N?.userPausedTaskCount??0,Ve=_||ke,dt=Math.max(ce,Le),Ue=Ve?le():null,Ze=Ve?N?.manualStopRequired!==void 0?N.manualStopRequired:Ue?.manualStopRequired||[]:[],bt=Ve?N?.pendingMerges!==void 0?N.pendingMerges:Ue?.pendingMerges||[]:[],Pt=Ve&&Ue?Ue.errors||[]:[],Ct=N?N.activeMergeCount:k?.activeMergeTaskId?1:0,Tt=N?N.activeTestCount:t?.testQueue?.running?.length??0,Lt=N?N.runningTaskCount:(k?.tasks||[]).filter(Gt=>!Gt.isArchived&&Gt.executionMode!=="ExternalSession"&&(Gt.status==="Running"||Gt.status==="Planning")).length,xe=[];Ze.length>0&&xe.push(`${Ze.length} 个会话需人工停止`),(bt.length>0||Ct>0)&&xe.push(`${Math.max(bt.length,Ct)} 个原子合并进行中`),Tt>0&&xe.push(`${Tt} 个测试仍在运行`),Ve&&Lt>0&&xe.push(`${Lt} 个运行中工单未挂起`);let en=Ve&&xe.length===0&&(N?N.safeToShutdown:!0);return{activeRepo:k,isHibernated:Ve,userPausedCount:dt,report:Ue,manualStops:Ze,pendingMerges:bt,errors:Pt,activeMerges:Ct,activeTests:Tt,runningTasks:Lt,unsafeReasons:xe,safeToShutdown:en,hibernatedRepoCount:N?.hibernatedRepoCount??(_?1:0),totalRepoCount:N?.totalRepoCount??(t?.repositories?.length||(k?1:0))}}function Ft(){let k=$t(),ce=k.totalRepoCount>0||!!k.activeRepo||k.isHibernated||k.userPausedCount>0;if(v.classList.toggle("hidden",!ce),v.disabled=A!==null,A==="suspend"?(v.innerHTML=`${ye("moon",12)}<span>休眠中…</span>`,v.className="btn btn-hibernate-active btn-sm"):A==="resume"?(v.innerHTML=`${ye("play",12)}<span>恢复中…</span>`,v.className="btn btn-hibernate-active btn-sm"):k.isHibernated||k.userPausedCount>0?(v.innerHTML=`${ye("play",12)}<span>恢复全部</span>`,v.className="btn btn-hibernate-active btn-sm",v.title=`一键恢复全部已休眠仓库与 ${k.userPausedCount} 个已挂起会话`):(v.innerHTML=`${ye("moon",12)}<span>休眠</span>`,v.className="btn btn-sm",v.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!k.activeRepo||k.activeRepo.hibernateActive?R.classList.add("hidden"):(R.classList.remove("hidden"),R.disabled=A!==null,R.innerHTML=k.activeRepo.dispatchPaused?`${ye("play",12)}<span>恢复派发</span>`:`${ye("pause",12)}<span>仅停派发</span>`,R.className=k.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",R.title=k.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(k.isHibernated||k.userPausedCount>0||k.manualStops.length>0||k.pendingMerges.length>0)){E.classList.add("hidden"),E.innerHTML="";return}let Le=k.manualStops.length+k.pendingMerges.length+k.errors.length;E.classList.remove("hidden"),E.classList.toggle("is-unsafe",k.isHibernated&&!k.safeToShutdown);let Ve=k.totalRepoCount>1?`（${k.hibernatedRepoCount}/${k.totalRepoCount} 仓库已冻结）`:"",dt=k.isHibernated?k.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${s(k.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',Ue=k.isHibernated?`💤 全局休眠中${Ve}`:"💤 存在待续跑的休眠会话";E.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${s(Ue)}</span>
        <span>已挂起 <strong>${k.userPausedCount}</strong> 个会话</span>
        ${dt}
      </div>
      <div class="hibernate-banner-actions">
        ${Le>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${Le})</button>`:k.report||N?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${A!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let Ze=E.querySelector("#hibernateBannerDetailBtn");Ze&&(Ze.onclick=()=>Yt());let bt=E.querySelector("#hibernateBannerRefreshBtn");bt&&(bt.onclick=()=>{Ot(!1)});let Pt=E.querySelector("#hibernateBannerResumeBtn");Pt&&(Pt.onclick=()=>{qt()})}function jt(){let k=$t(),_=k.report,ce=N,ke=document.getElementById("hibernateReportSub");ke&&(ke.textContent=k.isHibernated?k.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let Le=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${ce?`${ce.hibernatedRepoCount}/${ce.totalRepoCount}`:_?.pausedRepoCount??k.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${k.userPausedCount}</span>
          ${_?`<span class="tag">已中止测试：${_.cancelledTestRunCount}</span>`:""}
          ${_?`<span class="tag">已排空合并：${_.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${k.safeToShutdown?"is-safe":"is-unsafe"}">
          ${k.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,Ve=k.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${k.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${k.manualStops.map(xe=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${xe.taskId} ${s(xe.title)}</strong> <span class="tag">${s(xe.adapterName)}</span> <span class="tag">${s(xe.repoName)}</span></div>
                <div class="mono text-muted" style="font-size:11px;margin-top:3px;word-break:break-all;">会话 ID：${s(xe.sessionId)}</div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(xe.reason)}</div>
              </div>
              <button type="button" class="btn btn-xs hib-copy-sid-btn" data-sid="${s(xe.sessionId)}">复制会话 ID</button>
            </div>
          `).join("")}
        </div>
      `:"",dt=k.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${k.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${k.pendingMerges.map(xe=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${xe.taskId} ${s(xe.title||"合并中工单")}</strong> <span class="tag">${s(xe.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(xe.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",Ue=k.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${k.errors.length}）</div>
          ${k.errors.map(xe=>`<div style="font-size:12px;margin-bottom:4px;">• ${s(xe)}</div>`).join("")}
        </div>
      `:"",Ze=_?.suspendedTasks||[],bt=Ze.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${Ze.length}）</div>
          ${Ze.map(xe=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div>
                  <strong>#${xe.taskId} ${s(xe.title)}</strong>
                  <span class="tag">${s(xe.adapterName)}</span>
                  <span class="tag">${s(xe.vcsKind)}</span>
                  ${xe.manualStopRequired?'<span class="tag tag-warn">待人工停止</span>':xe.sessionInterrupted?'<span class="tag tag-ok">已中断推理</span>':'<span class="tag tag-paused">已休眠</span>'}
                </div>
                ${xe.note?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(xe.note)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      `:"",Pt=!Ve&&!dt&&!Ue&&!bt?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";M.innerHTML=`
      ${Le}
      ${Ve}
      ${dt}
      ${Ue}
      ${bt}
      ${Pt}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${k.isHibernated||k.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${A!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,M.querySelectorAll(".hib-copy-sid-btn").forEach(xe=>{xe.onclick=()=>{let en=xe.dataset.sid||"";en&&vt(en,"已复制会话 ID")}});let Ct=M.querySelector("#hibModalRefreshBtn");Ct&&(Ct.onclick=()=>{Ot(!1).then(()=>jt())});let Tt=M.querySelector("#hibModalResumeBtn");Tt&&(Tt.onclick=()=>{Fe("hibernateReportModal"),qt()});let Lt=M.querySelector("#hibModalCloseBtn");Lt&&(Lt.onclick=()=>Fe("hibernateReportModal"))}function Yt(){jt(),Ke("hibernateReportModal")}Ye({id:"hibernateReportModal",onClose:()=>Fe("hibernateReportModal")}),Y.onclick=()=>Fe("hibernateReportModal");async function Ot(k=!0){if(q)return N;q=!0;try{let _=await e.getHibernateStatus({scope:"all"});if(N=_,O=_.hibernateActive?_.lastSuspendReport??null:null,Ft(),!k){let ce=$t();x(_.hibernateActive?ce.safeToShutdown?`休眠状态已刷新：已挂起 ${_.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${ce.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return _}catch(_){return k||x(`查询休眠状态失败：${_.message}`,{isError:!0}),null}finally{q=!1}}async function Kt(){if(!(A||!await tt("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){A="suspend",Ft();try{let _=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(O=_,await Promise.all([Ot(!0),Ee(!1,!0)]),(_.manualStopRequired?.length??0)>0||(_.pendingMerges?.length??0)>0||(_.errors?.length??0)>0||!_.safeToShutdown)x(`已休眠 ${_.suspendedTaskCount} 个会话，存在 ${(_.manualStopRequired?.length??0)+(_.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),Yt();else{let ke=_.cancelledTestRunCount>0?`、中止 ${_.cancelledTestRunCount} 个测试`:"",Le=_.drainedMergeCount>0?`、排空 ${_.drainedMergeCount} 个合并`:"";x(`💤 已全局休眠：挂起 ${_.suspendedTaskCount} 个会话${ke}${Le}，当前可安全关机`,{durationMs:5e3})}}catch(_){x(`全局休眠失败：${_.message}`,{isError:!0})}finally{A=null,Ft()}}}async function qt(){if(!A){A="resume",Ft();try{let k=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});O=null,await Promise.all([Ot(!0),Ee(!1,!0)]);let _=[];k.resumedInPlaceCount>0&&_.push(`原地续跑 ${k.resumedInPlaceCount}`),k.resumedFreshSessionCount>0&&_.push(`新会话续跑 ${k.resumedFreshSessionCount}`),k.deferredByConcurrencyCount>0&&_.push(`并发延后 ${k.deferredByConcurrencyCount}`);let ce=_.length>0?`（${_.join("、")}）`:"";k.errors?.length>0?x(`已恢复 ${k.resumedRepoCount} 个仓库${ce}，但有 ${k.errors.length} 项错误：${k.errors[0]}`,{isError:!0,durationMs:6e3}):x(`▶ 已恢复 ${k.resumedRepoCount} 个仓库${ce}`,{durationMs:4500})}catch(k){x(`恢复休眠失败：${k.message}`,{isError:!0})}finally{A=null,Ft()}}}function oa(){if(!t||!ze(t)||o!=="board"){F.classList.add("hidden"),F.innerHTML="";return}let k=t.snapshot.tasks||[],_=new Map(k.map(Re=>[Re.id,Re]));for(let Re of[...g])_.has(Re)||g.delete(Re);if(g.size===0){F.classList.add("hidden"),F.innerHTML="";return}let ce=[...g].map(Re=>_.get(Re)).filter(Re=>!!Re),ke=ce.filter(Re=>Re.status!=="Done"&&Re.status!=="Cancelled"),Le=ce.filter(Re=>!Re.isArchived&&Re.status==="Draft"),Ve=ce.filter(Re=>!Re.isArchived&&(Re.status==="Failed"||Re.status==="Cancelled")),dt=ce.filter(Re=>!Re.isArchived),Ue=ce.filter(Re=>!!Re.isArchived),Ze=ce.filter(Re=>!Re.isArchived&&Re.status!=="Done"&&Re.status!=="Cancelled"),bt=k.filter(Re=>!Re.isArchived&&["Draft","Blocked","Queued"].includes(Re.status));F.classList.remove("hidden"),F.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${ce.length}</strong> 条工单</span>
        ${bt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${bt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${k.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${ke.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ye("edit",12)}<span>批量编辑${ke.length>0?` (${ke.length})`:""}</span></button>
        ${Le.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ye("play",12)}<span>发布 (${Le.length})</span></button>`:""}
        ${Ve.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ye("rotate-ccw",12)}<span>重激活 (${Ve.length})</span></button>`:""}
        ${dt.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ye("archive",12)}<span>归档 (${dt.length})</span></button>`:""}
        ${Ue.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ye("archive-restore",12)}<span>恢复 (${Ue.length})</span></button>`:""}
        ${Ze.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ye("x",12)}<span>撤销 (${Ze.length})</span></button>`:""}
      </div>
    `;let Pt=F.querySelector("#batchSelectNotStartedBtn");Pt&&(Pt.onclick=()=>{g.clear();for(let Re of bt)g.add(Re.id);St()}),F.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Re of k)g.add(Re.id);St()},F.querySelector("#batchClearSelectionBtn").onclick=()=>{g.clear(),m=null,St()};let Ct=F.querySelector("#batchOpenEditBtn");Ct&&(Ct.onclick=()=>{t&&ce.length>0&&Bt.open(t,ce)});let Tt=F.querySelector("#batchPublishBtn");Tt&&(Tt.onclick=()=>{(async()=>{try{let Re=await e.batchUpdateTasks({taskIds:Le.map(ht=>ht.id),publishDrafts:!0});x(Re.message||`已批量发布 ${Re.updatedCount} 条草稿工单`),g.clear(),await Ee(!1,!0)}catch(Re){x(`批量发布失败：${Re.message}`)}})()});let Lt=F.querySelector("#batchRetryBtn");Lt&&(Lt.onclick=()=>{(async()=>{let Re=0,ht=0;for(let tn of Ve)try{await e.retryTask(tn.id),Re++}catch{ht++}x(ht===0?`已批量重新激活 ${Re} 条工单`:`已重新激活 ${Re} 条工单，${ht} 条失败`),g.clear(),await Ee(!1,!0)})()});let xe=F.querySelector("#batchArchiveBtn");xe&&(xe.onclick=()=>{(async()=>{if(await tt(`确定批量归档已选的 ${dt.length} 条工单吗？`,"批量归档工单","确认归档"))try{let ht=dt.map(On=>On.id),tn=await e.archiveTasksBatch(ht,!0);l!==null&&ht.includes(l)&&xt(),x(tn.message||`已批量归档 ${ht.length} 条工单`),g.clear(),await Ee(!1,!0)}catch(ht){x(`批量归档失败：${ht.message}`)}})()});let en=F.querySelector("#batchUnarchiveBtn");en&&(en.onclick=()=>{(async()=>{try{let Re=Ue.map(tn=>tn.id),ht=await e.archiveTasksBatch(Re,!1);x(ht.message||`已批量恢复 ${Re.length} 条工单`),g.clear(),await Ee(!1,!0)}catch(Re){x(`批量恢复失败：${Re.message}`)}})()});let Gt=F.querySelector("#batchCancelBtn");Gt&&(Gt.onclick=()=>{(async()=>{if(!await tt(`确定批量撤销已选的 ${Ze.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let ht=0,tn=0;for(let On of Ze)try{await e.cancelTask(On.id,"KeepDependentsBlocked",!1),ht++}catch{tn++}x(tn===0?`已批量撤销 ${ht} 条工单`:`已撤销 ${ht} 条工单，${tn} 条失败`),g.clear(),await Ee(!1,!0)})()})}function St(){if(t){if(zt(),o==="workflows"){F.classList.add("hidden"),ns(c);let k=p;p=null,f?(Be.updateBoardState(t),k&&Be.openRef(k)):(f=!0,Be.mount(c,t,k)),Dn();return}if(f&&(Be.unmount(),f=!1),!ze(t)){F.classList.add("hidden"),ns(c),Fo(c,t,e,{onRepositoryChanged:async()=>{lt(),await Ee(!1,!0)},onUserConfigUpdated:async()=>{await Ee(!1,!0)},onOpenWorkflowLibrary:()=>{Pe()},onOpenSessionLocal:()=>{ge.open()}});return}o==="board"?di(c,t,{archivedSectionExpanded:u,collapsedTaskIds:d,selectedTaskIds:g},{onSelectTask:k=>{kn(k,!1)},onToggleTaskSelection:(k,_,ce,ke)=>{if(ce&&m!==null&&ke.length>0){let Le=ke.indexOf(m),Ve=ke.indexOf(k);if(Le>=0&&Ve>=0){let dt=Math.min(Le,Ve),Ue=Math.max(Le,Ve);for(let Ze=dt;Ze<=Ue;Ze++)_?g.add(ke[Ze]):g.delete(ke[Ze])}else _?g.add(k):g.delete(k)}else _?g.add(k):g.delete(k);m=k,St()},onToggleSectionSelection:(k,_)=>{for(let ce of k)_?g.add(ce):g.delete(ce);St()},onOpenTaskFolder:k=>{(async()=>{try{let _=await e.openTaskStorageFolder(k);x(_.message||`已打开工单 #${k} 文件空间`)}catch(_){x(`打开文件空间失败：${_.message}`)}})()},onForceWake:k=>{(async()=>{try{await e.forceWake(k,"用户从看板卡片点击强制唤醒"),x(`工单 #${k} 已强制唤醒`),await Ee(!1,!0)}catch(_){x(`强制唤醒失败：${_.message}`)}})()},onApprovePlan:k=>{(async()=>{try{await e.approvePlan(k,!0),x(`工单 #${k} 已批准并开工`),await Ee(!1,!0)}catch(_){x(`批准失败：${_.message}`)}})()},onCompleteManualTask:k=>{(async()=>{let _=t?.snapshot?.tasks?.find(ke=>ke.id===k);if(await tt(`确认人工参与工单 #${k}${_?`《${_.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(k,"人工确认完成"),x(`人工参与工单 #${k} 已确认完成`),await Ee(!1,!0)}catch(ke){x(`标记完成失败：${ke.message}`)}})()},onRetryTask:k=>{(async()=>{try{await e.retryTask(k),x(`工单 #${k} 已重新激活`),await Ee(!1,!0)}catch(_){x(`重新激活失败：${_.message}`)}})()},onStartTaskNow:k=>{(async()=>{try{await e.startTaskNow(k),x(`工单 #${k} 已手动开始执行`),await Ee(!1,!0)}catch(_){x(`手动开始执行失败：${_.message}`)}})()},onArchiveTask:(k,_)=>{(async()=>{try{let ce=await e.archiveTask(k,_);x(ce.message||(_?`工单 #${k} 已归档`:`工单 #${k} 已取消归档`)),_&&l===k&&xt(),await Ee(!1,!0)}catch(ce){x(`归档操作失败：${ce.message}`)}})()},onBulkArchiveDone:k=>{k.length&&(async()=>{x(`正在归档 ${k.length} 条已完成工单...`);try{let _=await e.archiveTasksBatch(k,!0);l!==null&&k.includes(l)&&xt(),x(_.message||`已归档 ${_.archivedTaskCount??k.length} 条已完成工单`),await Ee(!1,!0)}catch(_){x(`批量归档失败：${_.message}`)}})()},onToggleTreeNode:k=>{d.has(k)?d.delete(k):d.add(k),St()},onSetTreeCollapsedAll:(k,_)=>{for(let ce of k)_?d.add(ce):d.delete(ce);St()},onToggleArchivedSection:()=>{u=!u,Ee(!1,!0)}}):(ns(c),n?mi(c,n,t.snapshot.tags||[],{onSelectTask:k=>{kn(k,!1)},includeArchived:h,onToggleIncludeArchived:()=>{h=!h,Ee(!1,!0)},rangePreset:r.timePreset!=="all"?r.timePreset==="custom"?"custom":r.timePreset:C,onChangeRangePreset:k=>{C=k,r.timePreset!=="all"&&(r.timePreset="all",pe.value="all",Se.classList.add("hidden")),Ee(!1,!0)},ledgerReport:a}):(c.className="tree-page",c.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),Dn(),mt.refresh(t),Bt.refresh(t),we.refresh(t),fe.refresh(t),Q.refresh(t)}}function ia(k,_){if(L.delete(k),L.set(k,_),L.size>40){let ce=L.keys().next().value;ce!==void 0&&L.delete(ce)}}function Ri(k){let _=t?.snapshot;if(!_)return null;let ce=_.tasks||[],ke=ce.find(xe=>xe.id===k);if(!ke)return null;let Le=new Map(ce.map(xe=>[xe.id,xe])),Ve=new Map((_.tags||[]).map(xe=>[xe.id,xe])),dt=ke.parentTaskId?Le.get(ke.parentTaskId)??null:null,Ue=ce.filter(xe=>xe.parentTaskId===k),Ze=ce.filter(xe=>(xe.dependencyIds||[]).includes(k)),bt=(ke.dependencyIds||[]).map(xe=>Le.get(xe)).filter(xe=>!!xe).map(xe=>({taskId:xe.id,title:xe.title,status:xe.status,mergedCommitHash:xe.mergedCommitHash??null})),Pt=(ke.tagIds||[]).map(xe=>Ve.get(xe)).filter(xe=>!!xe),Ct=t?.testQueue,Lt=[...Ct?.running||[],...Ct?.queued||[],...Ct?.recentCompleted||[]].find(xe=>xe.taskId===k)??null;return{detail:{task:ke,parentTask:dt,subtasks:Ue,subtaskProgress:_.subtaskProgressByTaskId?.[String(k)]??null,tags:Pt,prerequisites:bt,dependents:Ze,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:_.unreadMessageCounts?.[String(k)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(k),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(k),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(k),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(k),isStaleSession:(_.staleSessionTaskIds||[]).includes(k),sessionActivity:_.sessionActivities?.[String(k)]??null,latestTestRun:Lt}}function ra(k){if(!k?.detail?.task)throw new Error("工单详情数据不完整");let _=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),ce=t?.mergeQueue?.active??null,ke=t?.mergeQueue?.queued?.find(Le=>Le.taskId===k.detail.task.id);To(k,e,{onRefresh:()=>Ee(!0,!0),onSelectTask:Le=>{kn(Le,!1)},onEditTask:(Le,Ve)=>{t&&mt.openEdit(t,Le,Ve)},onCreateSubtask:Le=>{t&&mt.openCreate(t,Le)},onOpenDocument:Le=>{Me.openDocument(Le)},onOpenTaskLogs:Le=>{Ne.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let Ve=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;Ne.openLogFile("test",Ve)},onCloseDrawer:xt},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:_,activeMerge:ce,mergeQueueEntry:ke,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),Dn()}async function kn(k,_){if(_){let ke=document.getElementById("detailDrawer");if(!ke||ke.classList.contains("hidden"))return}let ce=++T;if(l=k,!_){let ke=L.get(k),Le=!1;if(ke)try{ra(ke),Le=!0}catch{L.delete(k)}if(!Le)try{let Ve=Ri(k);if(Ve){ra(Ve);let dt=document.getElementById("detailSlotEvents");dt&&(dt.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ke=await e.getTask(k);if(ce!==T||l!==k)return;if(!ke?.detail?.task)throw new Error("服务端返回的工单详情格式异常");ra(ke),ia(k,ke)}catch(ke){if(X||w!=="normal")return;!_&&ce===T&&l===k&&x(`读取详情失败：${ke.message}`)}}async function Ee(k=!1,_=!1){if(!(k&&w==="stopped")){if(P){$=!0,j=j||_,S=S&&k;return}P=!0;try{let ce=fa(r,u),ke=await e.getSnapshot(ce),Le=gt(ke),Ve=_||!t||Le!==y;t=ke,y=Le;let dt=!1;if(o==="timeline"&&ze(t)){let Ze=r.timePreset==="all"?{...r,timePreset:C}:r,bt=fa(Ze,h),[Pt,Ct]=await Promise.all([e.getTimeline(bt),e.getLedgerAnalytics({fromUtc:bt.fromUtc,toUtc:bt.toUtc}).catch(()=>null)]),Tt=JSON.stringify(Pt),Lt=JSON.stringify(Ct);dt=_||!n||Tt!==I||Lt!==B,n=Pt,a=Ct,I=Tt,B=Lt}Ve||dt?St():zt(),(ze(t)&&(!!t.snapshot.hibernateActive||(t.snapshot.userPausedTaskCount??0)>0)||N?.hibernateActive||(N?.userPausedTaskCount??0)>0)&&Ot(!0),l!==null&&ze(t)&&await kn(l,!0),o==="workflows"&&f&&Be.refreshCatalogOnly(),ge.refreshIfOpen()}catch(ce){if(X||w!=="normal")return;let ke=ce.message||String(ce);t?k||x(`刷新失败：${ke}`):at("暂时无法读取 AgentBoard 数据（将自动重试）",ke)}finally{if(P=!1,$){let ce=S,ke=j;$=!1,S=!0,j=!1,ce&&w==="stopped"||Ee(ce,ke)}}}}let as=(k,_,ce,ke="auto")=>{let Le=k.classList.contains("hidden");if(je(k),!Le){k.classList.add("hidden");return}ce&&ce(),k.classList.remove("hidden"),Ro(k,_,ke)},la={onSwitchRepo:async k=>{try{let _=await e.switchRepository(k);x(`已切换仓库：${_.repository.name}`),lt(),await Ee(!1,!0)}catch(_){x(`切换仓库失败：${_.message}`)}},onOpenManager:k=>{kt.open(t,k)}};re.onclick=k=>{k.stopPropagation(),as(te,re,()=>{t&&Xs(te,t,la)},"left")},ue.onclick=k=>{if(k.stopPropagation(),!ze(t)){kt.open(t,"repos");return}as(W,ue,()=>{t&&Sa(W,t,qe)},"right")},ne.onclick=k=>{k.stopPropagation(),as(J,ne,()=>{t&&Ys(J,t,qe)},"right")},me.onclick=k=>{k.stopPropagation(),as(ae,me,void 0,"right")},V.onclick=k=>{k.stopPropagation(),as(z,V,void 0,"left")},window.addEventListener("resize",()=>je()),document.addEventListener("click",k=>{let _=k.target;!te.contains(_)&&!W.contains(_)&&!J.contains(_)&&!ae.contains(_)&&!z.contains(_)&&je()}),ie.onclick=()=>{Ee(!1,!0)},oe.onclick=()=>{je(),ze(t)&&mt.openCreate(t,null)},Oe.onclick=()=>{je(),ge.open()},He.onclick=()=>{je(),ft()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{je(),Pe()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{je(),ge.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{je(),kt.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{je(),$e()},document.getElementById("menuTestProfilerBtn").onclick=()=>{je(),ze(t)?G.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{je(),Qe()},document.getElementById("menuScheduleBtn").onclick=()=>{je(),ze(t)?Q.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{je(),ze(t)?we.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{je(),ze(t)?fe.open(t):x("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{je(),Ne.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{je(),se.open()},document.getElementById("menuSystemBtn").onclick=()=>{je(),ee.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(je(),!ze(t)){x("请先添加或选择一个 Git 仓库");return}Ke("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Fe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Fe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Fe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Fe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Fe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let k=document.getElementById("confirmFastForwardBtn"),_=document.getElementById("fastForwardCleanUntracked").checked;k.disabled=!0,k.textContent="正在快进...",e.fastForwardMain(_).then(ce=>(Fe("fastForwardModal"),x(ce.message||"本地 main 已快进至远端"),Ee(!1,!0))).catch(ce=>{x(`快进本地 main 失败：${ce.message}`)}).finally(()=>{k.disabled=!1,k.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Ls("detailDrawer","button")};let En=k=>{o!==k&&(o=k,sa(k,k==="workflows"?Be.getSelectedRef():null),St(),k==="timeline"&&Ee(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>En("board"),document.getElementById("viewTimelineBtn").onclick=()=>En("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>En("workflows"),window.addEventListener("hashchange",()=>{let k=Li();k.view&&(k.view==="workflows"?Pe(k.ref):En(k.view))}),v.onclick=()=>{let k=$t();k.isHibernated||k.userPausedCount>0?qt():Kt()},R.onclick=()=>{if(!ze(t))return;let k=!t.snapshot.dispatchPaused;qe.onUpdateRuntime(k).then(()=>{x(k?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(_=>{x(`更新派发状态失败：${_.message}`)})},pe.onchange=()=>{r.timePreset=pe.value,Se.classList.toggle("hidden",r.timePreset!=="custom"),Ee(!1,!0)},Te.onchange=()=>{r.customFrom=Te.value,Ee(!1,!0)},Ie.onchange=()=>{r.customTo=Ie.value,Ee(!1,!0)},he.onchange=()=>{r.filterTerminalOnly=he.checked,Ee(!1,!0)},Ae.onchange=()=>{r.selectedTagId=Ae.value?Number(Ae.value):null,Ee(!1,!0)},Ce.onchange=()=>{r.includeChildTags=Ce.checked,Ee(!1,!0)},Ge.oninput=()=>{r.search=Ge.value,window.clearTimeout(K),K=window.setTimeout(()=>{Ee(!0,!0)},250)},We.onclick=()=>{r.timePreset="all",r.customFrom="",r.customTo="",r.filterTerminalOnly=!0,r.search="",r.selectedTagId=null,r.includeChildTags=!0,pe.value="all",Se.classList.add("hidden"),Te.value="",Ie.value="",he.checked=!0,Ae.value="",Ce.checked=!0,Ge.value="",Ee(!1,!0)},document.getElementById("attachForm").addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let _=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Fe("attachModal"),x(`已绑定现有会话为工单 #${_.id}`),await Ee(!1,!0)}catch(_){x(`绑定失败：${_.message}`)}})()}),window.addEventListener("keydown",k=>{if(k.key==="Escape"){je(),rs()===null&&g.size>0&&(g.clear(),m=null,St());return}if(rs()!==null)return;let _=k.target?.tagName;_==="INPUT"||_==="TEXTAREA"||_==="SELECT"||k.ctrlKey||k.metaKey||k.altKey||(k.key==="/"?o!=="workflows"&&(k.preventDefault(),Ge.focus(),Ge.select()):k.key==="1"?En("board"):k.key==="2"?En("timeline"):k.key==="3"&&En("workflows"))}),window.addEventListener("error",k=>{at("看板脚本运行异常",k.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",k=>{if(X||w!=="normal")return;let _=k.reason instanceof Error?k.reason.message:String(k.reason??"未知异步错误");at("看板异步请求异常",_)}),(async()=>{try{await e.connect(k=>{!k||typeof k!="object"||!("snapshot"in k)&&!("hasActiveRepository"in k)||(t=k,y=gt(k),St())},()=>{Ee(!0,!1)},k=>{let _=document.getElementById("bootSubText");_&&!t&&(_.textContent=k)}),t||await Ee(!1,!0),se.loadInitialStatus(),Ot(!0)}catch(k){at("连接 AgentBoard 失败",k.message||String(k))}})()}function Wt(e){let t=new URLSearchParams;for(let[a,l]of Object.entries(e))l==null||l===""||(Array.isArray(l)?l.length>0&&t.set(a,l.join(",")):t.set(a,String(l)));let n=t.toString();return n?`?${n}`:""}async function ve(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),l={};if(a)try{l=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let i=new Error(typeof l.error=="string"&&l.error||`请求失败（HTTP ${n.status}）`);throw i.status=n.status,typeof l.code=="string"&&(i.code=l.code),typeof l.actualSourceSha256=="string"&&(i.actualSourceSha256=l.actualSourceSha256),i}return l}var aa=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ve(`/api/board${Wt(t)}`)}listArchivedTasks(t){return ve(`/api/tasks/archived${Wt(t)}`)}getTask(t){return ve(`/api/tasks/${t}`)}createTask(t){return ve("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ve(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ve("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ve("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ve(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ve(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return ve(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n,a=!1,l){return ve(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:a,...l?.skipTestCheck!==void 0?{skipTestCheck:l.skipTestCheck}:{},...l?.selfReviewSummary!==void 0?{selfReviewSummary:l.selfReviewSummary}:{},...l?.reviewFindings!==void 0?{reviewFindings:l.reviewFindings}:{},...l?.walkthroughDocPath!==void 0?{walkthroughDocPath:l.walkthroughDocPath}:{},...l?.walkthroughContent!==void 0?{walkthroughContent:l.walkthroughContent}:{},...l?.unresolved!==void 0?{unresolved:l.unresolved}:{}})})}completeTask(t,n,a){return ve(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:a?.trim()||void 0})})}launchAssistSession(t,n){return ve(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return ve(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ve(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ve(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ve(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ve(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ve("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,l){return ve(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...l?{reason:l}:{}})})}listWorkflows(t={}){return ve(`/api/workflows${Wt(t)}`)}getWorkflow(t){return ve(`/api/workflows/item${Wt({ref:t})}`)}parseWorkflow(t){return ve("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ve("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ve("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ve("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ve("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ve(`/api/workflows/item${Wt({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ve(`/api/skills${Wt(t)}`)}getWorkflowSchema(){return ve("/api/workflows/schema")}getWorkflowAnalytics(t={}){return ve(`/api/workflows/analytics${Wt({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listWorkflowRuns(t={}){return ve(`/api/workflows/runs${Wt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ve("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ve(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ve(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ve(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ve(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ve(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ve(`/api/analytics/timeline${Wt(t)}`)}getLedgerAnalytics(t={}){return ve(`/api/analytics/ledger${Wt(t)}`)}inspectCommits(t){return ve(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,l){return ve(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:l&&l.length>0?l:[]})})}ackMessages(t){return ve(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let l=await fetch("/api/attachments",{method:"POST",body:a}),i=await l.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw l.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${l.status}）`)}if(!l.ok)throw new Error(typeof o.error=="string"&&o.error||`上传附件失败（HTTP ${l.status}）`);return o}deleteAttachment(t){return ve(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(l=>encodeURIComponent(l)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ve(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ve(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ve(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ve(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ve(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let l=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${l}?download=1`,i.download=a||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return ve(`/api/logs${Wt(t)}`)}listLogFiles(t="all"){return ve(`/api/logs/files${Wt({kind:t})}`)}readLogFileTail(t,n,a=400){return ve(`/api/logs/files/content${Wt({kind:t,file:n,tailLines:a})}`)}createTag(t){return ve("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ve(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ve(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ve("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,l){return ve("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:l})})}deleteModel(t,n){return ve(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,l,i,o){return ve("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:l,clearMergeLock:i,queuesPaused:o})})}async listOrphanWorktrees(){let t=await ve("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ve("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ve("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ve("/api/performance-plans")}setPerformancePlanEnabled(t){return ve("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ve("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ve(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ve(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ve("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ve(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ve(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ve("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ve("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ve(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ve(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ve(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ve(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ve(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ve("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ve("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ve(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ve(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ve("/api/repos")}addOrCreateRepository(t){return ve("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ve(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ve(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ve(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ve("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ve(`/api/fs/browse${Wt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ve("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ve("/api/update/status")}checkForUpdates(){return ve("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ve("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ve("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ve("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ve("/api/system/status")}restartSystem(){return ve("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ve("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return ve(`/api/system/hibernate-status${Wt({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return ve("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return ve("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return ve(`/api/tests/profiler${Wt({top:t,recentRuns:n})}`)}previewSmartTest(t){return ve(`/api/tests/smart-config/preview${Wt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ve("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Ai(new aa);})();
