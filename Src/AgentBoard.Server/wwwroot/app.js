(()=>{var er={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function we(e,t=14,n=""){let a=er[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var tr=1e3,nr=10,as=new Map,wt=[],Wn=new Map,da=!1;function As(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function ca(){wt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(tr+t*nr))})}function sr(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function ua(){da||(da=!0,window.addEventListener("keydown",e=>{if(wt.length===0)return;let t=wt[wt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){wt.pop();return}if(e.key==="Escape"){if(as.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),os(t.id,"escape");return}if(e.key==="Tab"){let a=As(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Ve(e){ua(),as.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;Wn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{Wn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=Wn.get(e.id)===!0;Wn.set(e.id,!1),a&&n.target===t&&os(e.id,"backdrop")}))}function qe(e,t){ua(),as.has(e)||Ve({id:e});let n=document.getElementById(e);if(!n)return;let a=wt.findIndex(r=>r.id===e),i=null;if(a>=0)i=wt[a].openerEl,wt.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(wt.push({id:e,openerEl:i}),ca(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||As(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Re(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Wn.delete(e);let n=wt.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=wt[n].openerEl,wt.splice(n,1)),ca(),a&&a.isConnected&&wt.length===0)a.focus();else if(wt.length>0){let i=document.getElementById(wt[wt.length-1].id);i&&!i.contains(document.activeElement)&&As(i)[0]?.focus()}}function os(e,t="button"){let n=as.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(sr(a),M(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Re(e)):Re(e),!0)}function Ft(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Fn(){for(let e=wt.length-1;e>=0;e--){let t=wt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function pt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var ft={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},$n={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},fa={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function rs(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":ft[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function qt(e){return e?e.slice(0,10):""}function Qe(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function is(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function Rs(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function dt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function st(e){return e==null||!Number.isFinite(e)?"":dt(Math.max(0,e)/1e3)}function ls(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${dt(t)}`}var pa=4500,ar=1e4;function or(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function M(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??or(e),i=t?.durationMs??(a?ar:pa);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??pa)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let c=a?`<span class="toast-icon toast-icon-err">${we("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${we("check",15)}</span>`;n.innerHTML=`${c}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${we("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function gt(e,t="已复制"){if(!navigator.clipboard){M(e);return}navigator.clipboard.writeText(e).then(()=>M(`${t}：${e}`)).catch(()=>M(e))}function Nt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let c=r.parentId&&n.has(r.parentId)?r.parentId:null,d=t.get(c)||[];d.push(r),t.set(c,d)}for(let r of t.values())r.sort((c,d)=>c.sortOrder-d.sortOrder||c.id-d.id);let a=[],i=new Set,o=(r,c,d)=>{let l=t.get(r)||[];for(let m of l){if(i.has(m.id))continue;i.add(m.id);let u=d?`${d} / ${m.name}`:m.name;a.push({tag:m,depth:c,fullPath:u}),o(m.id,c+1,u)}};return o(null,0,""),a}function Hs(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Nn=null,ma=!1;function Ze(e,t="确认操作",n="确定",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),c=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),l=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!c||!d||!l?Promise.resolve(!1):(Nn&&Nn(!1),ma||(ma=!0,Ve({id:"confirmModal",onClose:()=>{Nn?.(!1)}})),o.textContent=t,r.textContent=e,c.textContent=n,c.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(m=>{let u=!1,g=f=>{u||(u=!0,Nn=null,c.onclick=null,d.onclick=null,l.onclick=null,Re("confirmModal"),m(f))};Nn=g,c.onclick=()=>g(!0),d.onclick=()=>g(!1),l.onclick=()=>g(!1),qe("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function On(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function qn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function rr(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function ir(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let c of t){let d=c.trim();if(!d||d.startsWith("#"))continue;let l=c.length-c.trimStart().length;if(!a){l===0&&/^inputs\s*:\s*(#.*)?$/.test(d)&&(a=!0,i=l);continue}if(l<=i)break;let m=rr(d),u=m.indexOf(":");if(u<=0)continue;let g=m.slice(0,u).trim(),f=m.slice(u+1).trim();r===null||l<=o?(r&&n.push(r),o=l,r={name:qn(g),type:"string",required:!1,defaultValue:f?qn(f):void 0}):r&&(g==="type"&&f?r.type=qn(f):g==="required"?r.required=f.toLowerCase()==="true":g==="default"&&f!=="null"&&f!=="~"?r.defaultValue=qn(f):g==="description"&&f&&(r.description=qn(f)))}return r&&n.push(r),n}function lr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Ut(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function _t(e,t,n="— 请选择工作流模板 —"){let a=e.filter(c=>!c.kind||c.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(c=>c.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let c of i)o.push(`<option value="${s(c.canonicalRef)}">${s(lr(c))}</option>`);return o.join("")}function nn(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",c=o.required?' <span style="color:var(--err);">*</span>':"",d=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",l=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${c} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(l)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`输入 ${o.name}`)}" ${n?"disabled":""} />
        ${d}
      </label>
    `}).join("")}</div>`}function Bt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function sn(e){let t={};for(let[n,a]of Object.entries(e)){let i=n.trim();i&&a!==""&&(t[i]=a)}return Object.keys(t).length>0?t:void 0}var Ds=new Map,Ws=new Map;function Sn(){Ds.clear(),Ws.clear()}function Fs(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function Ns(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function jt(e,t,n=!1){let a=t??"__global__";if(!n){let r=Ds.get(a);if(r)return r}let i=await e.listWorkflows({kind:"workflow"}),o=Array.isArray(i?.workflows)?i.workflows:[];return Ds.set(a,o),o}async function Vt(e,t,n=!1){if(!t)return[];let a=n?void 0:Ws.get(t);if(a)return a;let i=await e.getWorkflow(t),o=ir(i.yamlContent);return Ws.set(t,o),o}var xn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function un(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function Un(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=pt(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(m=>m.name.toLowerCase()===o.toLowerCase()),c=a?.model?.trim()||t,l=(e?.modelsByAdapter?.[o]||[]).find(m=>m.modelId.toLowerCase()===c.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:c,modelDisplayName:l?.displayName||c}}function an(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=un(o),c=xn.map(l=>{let m=Un(t,l.key),u=m.isConfigured&&m.adapterName.toLowerCase()===i&&m.model.toLowerCase()===o,g=r===l.key&&(i==="auto"||i===""||!m.isConfigured),f=u||g,L=m.isConfigured?`${m.adapterDisplayName} · ${m.modelDisplayName}`:"未配置（点配置）",B=m.isConfigured?`${l.label} 档位 → ${m.adapterDisplayName} (${m.adapterName}) / ${m.modelDisplayName} (${m.model})`:`${l.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${l.badgeClass}${f?" is-active":""}${m.isConfigured?"":" is-unconfigured"}" data-tier-key="${l.key}" title="${s(B)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(l.label)}</span>
          ${f?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(L)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${c}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${we("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(l=>{l.onclick=()=>{let m=l.dataset.tierKey,u=Un(t,m);a.onSelectTier(m,u)}});let d=e.querySelector(".tier-config-link");d&&a.onOpenTierConfig&&(d.onclick=()=>a.onOpenTierConfig?.())}var dr={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function cr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function ur(e){return dr[e]||e||"模型"}var Tn=null;function Mt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"（留空 / 跟随默认）",c=!!t.includeTierOptions,d=t.allowCustom!==!1,l=!!t.allowSaveCustom,m=t.placeholder||"选择模型...",u=!1,g=!1,f=!1,L=!1,B="",S=-1,D=null;e.classList.add("ms-host");let k=()=>a&&a!=="auto"&&a!=="tier"?a:pt(n),b=()=>{let v=k();return n?.adapters?.find($=>$.name.toLowerCase()===v.toLowerCase())||null},K=()=>{let v=k();if(!n?.modelsByAdapter)return[];let $=n.modelsByAdapter[v];if($)return $;let A=Object.keys(n.modelsByAdapter).find(E=>E.toLowerCase()===v.toLowerCase());return A?n.modelsByAdapter[A]:[]},_=()=>{let v=[],$=new Set;if(c)for(let E of xn){let W=Un(n,E.key),P=W.isConfigured?`→ ${W.adapterDisplayName} / ${W.modelDisplayName}`:`→ 跟随默认环境 (${W.adapterDisplayName})`;v.push({group:"tier",value:E.key,displayName:`${E.label} 档位`,subtitle:E.key,description:`${E.shortDesc} ${P}`,sourceLabel:"用户档位",tierKey:E.key}),$.add(E.key.toLowerCase())}let A=K();for(let E of A){let W=E.modelId.toLowerCase();c&&$.has(W)||($.add(W),v.push({group:cr(E),value:E.modelId,displayName:E.displayName||E.modelId,subtitle:E.displayName&&E.displayName!==E.modelId?E.modelId:"",description:E.description||"",sourceLabel:ur(E.source)}))}return v},p=v=>{if(!v)return null;let $=_(),A=$.find(E=>E.value.toLowerCase()===v.toLowerCase());if(A)return A;if(c){let E=un(v);if(E)return $.find(W=>W.group==="tier"&&W.value===E)||null}return null},w=v=>v?p(v)!==null:o,C=()=>{t.onChange?.(i,{isCustom:u||!!i&&!w(i),saveCustom:g})},R=()=>{L&&(L=!1,B="",S=-1,D&&(D.remove(),D=null),document.removeEventListener("mousedown",O,!0),document.removeEventListener("keydown",V,!0),window.removeEventListener("resize",I),Tn===R&&(Tn=null),q())},O=v=>{let $=v.target;$&&(e.contains($)||D?.contains($)||R())},V=v=>{L&&v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),R())},I=()=>{if(!D)return;let v=e.querySelector(".ms-trigger");if(!v)return;let $=v.getBoundingClientRect(),A=Math.max($.width,280),E=Math.min(A,window.innerWidth-20),W=Math.max(10,Math.min($.left,window.innerWidth-E-10)),P=window.innerHeight-$.bottom-12,N=$.top-12,H=P<220&&N>P,X=Math.max(160,Math.min(340,H?N:P));D.style.width=`${E}px`,D.style.left=`${W}px`,H?(D.style.top="auto",D.style.bottom=`${window.innerHeight-$.top+4}px`):(D.style.bottom="auto",D.style.top=`${$.bottom+4}px`);let se=D.querySelector(".ms-list");se&&(se.style.maxHeight=`${Math.max(120,X-92)}px`)},Q=(v,$=!1)=>{i=v,u=$,$||(g=!1),R(),q(),C(),$&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},F=async()=>{let v=k();if(!(!v||f)){f=!0,q(),L&&h();try{let $=await t.transport.refreshAdapterModels(v);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[$.adapterName||v]:$.models||[]}),t.onModelsRefreshed?.($.adapterName||v,$.models||[]),M(`已刷新 ${v} 模型列表（${($.models||[]).length} 个）`)}catch($){M(`刷新模型失败：${$.message}`)}finally{f=!1,q(),L&&h()}}},y=()=>{let v=B.trim().toLowerCase(),$=[];o&&(!v||r.toLowerCase().includes(v)||"默认".includes(v)||"留空".includes(v))&&$.push({type:"empty"});for(let A of _())(!v||A.displayName.toLowerCase().includes(v)||A.value.toLowerCase().includes(v)||A.description.toLowerCase().includes(v)||A.sourceLabel.toLowerCase().includes(v))&&$.push({type:"entry",entry:A});return $},h=()=>{if(!D)return;let v=D.querySelector(".ms-list");if(!v)return;let $=y();if($.length===0){v.innerHTML=`<div class="ms-empty">未找到匹配「${s(B)}」的模型${d?"，可在下方手动输入自定义 ID":""}</div>`;return}let A={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},E=[],W=0,P=null;for(let N of $){if(N.type==="empty"){let J=!u&&i==="",te=W===S;E.push(`
          <button type="button" class="ms-option${J?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${W}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${J?'<span class="ms-check">✓</span>':""}
          </button>
        `),W++;continue}let{entry:H}=N;H.group!==P&&(P=H.group,E.push(`<div class="ms-group-label">${s(A[H.group])}</div>`));let X=!u&&i.toLowerCase()===H.value.toLowerCase(),se=W===S,U=H.tierKey?`<span class="ms-tier-tag tier-badge-${H.tierKey}">${s(H.tierKey.toUpperCase())}</span>`:"";E.push(`
        <button type="button" class="ms-option${X?" is-selected":""}${se?" is-highlighted":""}" data-ms-idx="${W}" data-ms-val="${s(H.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${U}
              <span class="ms-option-name">${s(H.displayName)}</span>
              ${H.subtitle?`<span class="ms-option-id mono">${s(H.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(H.sourceLabel)}</span>
            </div>
            ${H.description?`<div class="ms-option-desc">${s(H.description)}</div>`:""}
          </div>
          ${X?'<span class="ms-check">✓</span>':""}
        </button>
      `),W++}v.innerHTML=E.join(""),v.querySelectorAll("[data-ms-val]").forEach(N=>{N.onclick=()=>{Q(N.dataset.msVal??"",!1)}})},x=()=>{if(L){R();return}Tn&&Tn!==R&&Tn(),Tn=R,L=!0,B="",S=-1;let v=b(),$=!!v?.capabilities?.supportsDynamicModelSync,A=k();D=document.createElement("div"),D.className="ms-dropdown",D.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(v?.displayName||A||"")} 模型名称或 ID..." />
        ${$?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(v?.displayName||A)} 重新拉取模型列表">${we("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${d?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(D),h(),I(),q();let E=D.querySelector(".ms-search-input");E.oninput=()=>{B=E.value,S=0,h()},E.onkeydown=N=>{let H=y();if(N.key==="ArrowDown")N.preventDefault(),H.length>0&&(S=(S+1)%H.length,h(),D?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(N.key==="ArrowUp")N.preventDefault(),H.length>0&&(S=S<=0?H.length-1:S-1,h(),D?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(N.key==="Enter"){N.preventDefault();let X=H[S>=0?S:0];X?Q(X.type==="empty"?"":X.entry.value,!1):d&&B.trim()&&Q(B.trim(),!0)}};let W=D.querySelector(".ms-dropdown-refresh");W&&(W.onclick=()=>{F()});let P=D.querySelector(".ms-custom-trigger");P&&(P.onclick=()=>{let N=B.trim()||i;Q(N,!0)}),window.setTimeout(()=>E.focus(),0),document.addEventListener("mousedown",O,!0),document.addEventListener("keydown",V,!0),window.addEventListener("resize",I)},q=()=>{let $=!!b()?.capabilities?.supportsDynamicModelSync,A=p(i),E="";u?E=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(i||"手动输入中...")}</span></span>`:i?A?E=`
        <span class="ms-trigger-text">
          ${A.tierKey?`<span class="ms-tier-tag tier-badge-${A.tierKey}">${s(A.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(A.displayName)}</span>
          ${A.subtitle?`<span class="ms-trigger-id mono">${s(A.subtitle)}</span>`:""}
        </span>
      `:E=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">自定义</span></span>`:E=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:m)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${L?" is-open":""}" aria-expanded="${L?"true":"false"}">
          ${E}
          <span class="ms-chevron">▾</span>
        </button>
        ${$?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${f?"disabled":""}>${we("refresh",13)}</button>`:""}
      </div>
      ${d&&u?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${l?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${g?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let W=e.querySelector(".ms-trigger");W.onclick=()=>x();let P=e.querySelector(".ms-refresh-btn");P&&(P.onclick=()=>{F()});let N=e.querySelector(".ms-custom-input");N&&(N.oninput=()=>{i=N.value.trim(),C()});let H=e.querySelector(".ms-save-custom-cb");H&&(H.onchange=()=>{g=H.checked,C()});let X=e.querySelector(".ms-back-picker-btn");X&&(X.onclick=()=>{u=!1,g=!1,q(),x()})};return q(),{getValue:()=>i.trim(),isCustomValue:()=>u||!!i.trim()&&!w(i.trim()),shouldSaveCustom:()=>u&&g,setState(v){v.boardState!==void 0&&(n=v.boardState),v.adapterName!==void 0&&(a=v.adapterName),v.includeTierOptions!==void 0&&(c=v.includeTierOptions),v.allowEmpty!==void 0&&(o=v.allowEmpty),v.value!==void 0&&(i=v.value,u=!1,g=!1),q(),L&&h()},destroy(){R(),e.innerHTML=""}}}function ga(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),c=document.getElementById("batchEditForm"),d=document.getElementById("bePriority"),l=document.getElementById("bePriorityHint"),m=document.getElementById("beMode"),u=document.getElementById("beWorkflowWrap"),g=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),L=document.getElementById("beClearWorkflow"),B=document.getElementById("beWorkflowInputsHost"),S=document.getElementById("beAutoMerge"),D=document.getElementById("beRequireWalkthrough"),k=document.getElementById("bePreset"),b=document.getElementById("beParentTask"),K=document.getElementById("beModelMode"),_=document.getElementById("beTierShortcutHost"),p=document.getElementById("beModelCustomWrap"),w=document.getElementById("beAdapter"),C=document.getElementById("beModelSelectorHost"),R=document.getElementById("beModelHint"),O=document.getElementById("beTagMode"),V=document.getElementById("beTagPickerWrap"),I=document.getElementById("beTagPicker"),Q=document.getElementById("bePublishDraftsWrap"),F=document.getElementById("bePublishDrafts"),y=document.getElementById("bePublishDraftsLabel"),h=document.getElementById("beChangeSummary"),x=document.getElementById("submitBatchEditBtn"),q=null,v=[],$="keep",A=null,E=new Set,W=null,P=[],N=[],H=0,X=()=>{let le=U();return le.length>0&&le.every(re=>!!re.workflowRunId)},se=async le=>{try{let ue=U().some(Fe=>Fe.executionMode==="Workflow"||!!Fe.workflowId),ae=m.value==="Workflow"||m.value===""&&ue;u.classList.toggle("hidden",!ae);let ve=X();if(m.disabled=ve,g.disabled=ve||L.checked,L.disabled=ve||m.value==="Workflow",m.value==="Workflow"&&(L.checked=!1),!ae){f.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let Te=++H,xe=le!==void 0?le||"":g.value;try{P=await jt(e,q?.activeRepositoryId)}catch{P=[]}if(Te!==H)return;g.innerHTML=_t(P,xe,"— 保持各工单原样 —"),g.value=xe;let Me=P.find(Fe=>Fe.canonicalRef===xe);if(f.textContent=Me?[Me.description,Me.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!xe||L.checked){N=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{N=await Vt(e,xe)}catch{N=[]}if(Te!==H)return;B.innerHTML=nn(N,{},ve,"be"),fe()}catch{}},U=()=>v.filter(le=>le.status!=="Done"&&le.status!=="Cancelled"),J=(le,re)=>{let ue=le?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",re)},te=()=>{if(K.value=$,p.classList.toggle("hidden",$!=="custom"),J(K,$!=="keep"),q){let re=pt(q),ue=q.config?.defaultModel||"pro";$==="keep"?R.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":$==="default"?R.textContent=`将重置为跟随默认配置（当前：${re} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:$==="tier"&&A?R.textContent=`将绑定至用户级 ${A.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:R.textContent="将统一设为下方指定的具体运行环境与模型。"}an(_,q,{adapterName:$==="custom"?w.value:"auto",model:$==="tier"?A||"":$==="custom"&&W?.getValue()||""},{onSelectTier:(re,ue)=>{$="tier",A=re,ue.isConfigured||M(`${re.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),te(),fe()},onOpenTierConfig:n?()=>n():void 0});let le=_.querySelector(".tier-shortcut-bar");if(le){let re=document.createElement("button");re.type="button",re.className=`btn btn-xs${$==="keep"?" btn-primary":""}`,re.textContent=$==="keep"?"✓ 保持原样":"保持原样",re.onclick=()=>{$="keep",A=null,te(),fe()},le.prepend(re);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${$==="default"?" btn-primary":""}`,ue.textContent=$==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{$="default",A=null,te(),fe()},le.appendChild(ue)}},ne=(le,re)=>{if(!q)return;let ue=q.modelsByAdapter?.[le]||[],ae=re||ue[0]?.modelId||"";W?W.setState({boardState:q,adapterName:le,value:ae}):W=Mt(C,{transport:e,boardState:q,adapterName:le,value:ae,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{fe()}})},ie=()=>{let le=O.value;if(V.classList.toggle("hidden",!le),J(O,!!le),!le||!q)return;let re=Nt(q.snapshot?.tags||[]);if(re.length===0){I.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}I.innerHTML=re.map(({tag:ue,depth:ae})=>{let ve=E.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ae*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${ve} />
          <span class="color-dot" style="background:${s(ue.color)};"></span>
          <span>${s(ue.name)}</span>
        </label>
      `}).join(""),I.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let ae=Number(ue.value);ue.checked?E.add(ae):E.delete(ae),fe()}})},ye=()=>{let re={taskIds:U().map(Te=>Te.id)},ue=[],ae=d.value.trim();if(ae!==""&&(re.priority=Number(ae),ue.push(`优先级 → P${ae}`)),J(d,ae!==""),m.value){re.executionMode=m.value;let Te=m.value==="PlanOnly"?"仅制定方案":m.value==="Workflow"?"工作流编排":"自动开发";ue.push(`执行模式 → ${Te}`)}if(J(m,!!m.value),L.checked&&!L.disabled)re.clearWorkflowId=!0,re.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(g.value&&!u.classList.contains("hidden")&&(re.workflowId=g.value,ue.push(`工作流 → ${g.value}`),!X())){let Te=sn(Bt(B));Te&&(re.workflowInputs=Te,ue.push(`工作流参数 (${Object.keys(Te).length} 项)`))}if(J(g,!!(g.value||L.checked)),S.value&&(re.autoMerge=S.value==="true",ue.push(`交付方式 → ${re.autoMerge?"验证合入主干":"仅保留分支"}`)),J(S,!!S.value),D.value&&(re.requireWalkthrough=D.value==="true",ue.push(`Walkthrough → ${re.requireWalkthrough?"必须提交":"不强制"}`)),J(D,!!D.value),$==="default")re.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if($==="tier"&&A)re.adapterName="auto",re.model=A,ue.push(`模型 → ${A.toUpperCase()} 档位`);else if($==="custom"){let Te=W?.getValue()?.trim()||"";w.value&&Te&&(re.adapterName=w.value,re.model=Te,ue.push(`模型 → ${w.value} / ${Te}`))}k.value&&(re.verifyPreset=k.value,ue.push(`验证预设 → ${k.value}`)),J(k,!!k.value),b.value==="__clear__"?(re.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):b.value&&(re.parentTaskId=Number(b.value),ue.push(`所属父工单 → #${b.value}`)),J(b,!!b.value);let ve=O.value;return ve==="replace"?(re.tagIds=[...E],ue.push(`标签覆盖 (${E.size} 项)`)):ve==="add"&&E.size>0?(re.addTagIds=[...E],ue.push(`追加标签 (+${E.size})`)):ve==="remove"&&E.size>0&&(re.removeTagIds=[...E],ue.push(`移除标签 (-${E.size})`)),F.checked&&!Q.classList.contains("hidden")&&(re.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:re,labels:ue}},fe=()=>{let le=U(),{labels:re}=ye();if(le.length===0){h.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",x.disabled=!0;return}if(re.length===0){h.textContent=`尚未改动任何字段（共 ${le.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,x.disabled=!0;return}h.textContent=`将更新 ${le.length} 条工单的 ${re.length} 项改动：${re.join(" · ")}（其余字段维持各工单原样）。`,x.disabled=!1};d.oninput=fe,m.onchange=()=>{se(),fe()},g.onchange=()=>{se(g.value),fe()},L.onchange=()=>{se(),fe()},B.oninput=fe,S.onchange=fe,D.onchange=fe,k.onchange=fe,b.onchange=fe,F.onchange=fe,K.onchange=()=>{let le=K.value;if($=le,le==="tier"&&!A?A="pro":le!=="tier"&&(A=null),le==="custom"&&q){let re=w.value||pt(q),ue=q.modelsByAdapter?.[re]||[];ne(re,W?.getValue()||ue[0]?.modelId||q.config?.defaultModel||"pro")}te(),fe()},w.onchange=()=>{let le=w.value,re=W?.getValue()||"",ue=q?.modelsByAdapter?.[le]||[],ae=ue.some(ve=>ve.modelId.toLowerCase()===re.toLowerCase());ne(le,ae?re:ue[0]?.modelId||re),fe()},O.onchange=()=>{ie(),fe()};let ee=(le,re)=>{q=le,v=[...re],$="keep",A=null,E=new Set;let ue=U(),ae=v.length-ue.length,ve=ue.filter(Be=>Be.status==="Draft").length,Te=ue.filter(Be=>!!Be.workflowRunId).length;i.textContent=`批量编辑工单（已选 ${v.length} 条）`;let xe=v.slice(0,12).map(Be=>`#${Be.id}`).join("、");o.textContent=`${xe}${v.length>12?` 等共 ${v.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let Me=[];ae>0&&Me.push(`包含 ${ae} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),Te>0&&Me.push(`其中 ${Te} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),Me.length>0?(r.textContent=`提示：${Me.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),c.reset(),d.value="";let Fe=[...new Set(ue.map(Be=>Be.priority))];Fe.length===1?l.textContent=`当前一致：P${Fe[0]}（留空保持原样）`:Fe.length>1?l.textContent=`当前混合：P${Math.min(...Fe)} ~ P${Math.max(...Fe)}（留空保持各自原样）`:l.textContent="留空保持各工单原样",m.value="",g.innerHTML='<option value="">— 保持各工单原样 —</option>',g.value="",L.checked=!1,N=[],S.value="",D.value="",w.innerHTML=(le.adapters||[]).map(Be=>`<option value="${s(Be.name)}">${s(Be.displayName||Be.name)} (${Be.isAvailable?"就绪":"未连"})</option>`).join(""),w.value=pt(le);let Ne=[...new Set(["default",...le.config?.verifyPresets||[],"skip"])];k.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Ne.map(Be=>`<option value="${s(Be)}">${Be==="default"?"默认验证":Be==="skip"?"跳过验证":s(Be)}</option>`)].join(""),k.value="";let mt=new Set(v.map(Be=>Be.id)),yt=(le.snapshot?.tasks||[]).filter(Be=>!Be.isArchived&&!mt.has(Be.id)&&Be.status!=="Cancelled");b.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...yt.map(Be=>`<option value="${Be.id}">#${Be.id} [${s(ft[Be.status]||Be.status)}] ${s(Be.title)}</option>`)].join(""),b.value="",O.value="",V.classList.add("hidden"),ve>0?(Q.classList.remove("hidden"),F.checked=!1,y.textContent=`同时发布其中 ${ve} 条草稿工单进入调度`):(Q.classList.add("hidden"),F.checked=!1),te(),se(""),fe(),qe("batchEditModal")},pe=()=>{W?.destroy(),W=null,v=[],Re("batchEditModal")};return Ve({id:"batchEditModal",onClose:pe}),document.getElementById("closeBatchEditModalBtn").onclick=pe,document.getElementById("cancelBatchEditBtn").onclick=pe,c.addEventListener("submit",le=>{le.preventDefault(),(async()=>{try{let{payload:re,labels:ue}=ye();if(re.taskIds.length===0){M("没有可编辑的未终结工单");return}if(ue.length===0){M("请至少修改一个字段后再保存");return}if($==="custom"){let ve=!!W?.isCustomValue(),Te=!!W?.shouldSaveCustom();ve&&Te&&re.adapterName&&re.model&&await e.saveModel(re.adapterName,re.model,re.model,"批量编辑时保存的自定义模型")}x.disabled=!0,x.textContent="正在应用...";let ae=await e.batchUpdateTasks(re);if(ae.failedTasks&&ae.failedTasks.length>0){let ve=ae.failedTasks[0];M(`${ae.message}（例如 #${ve.taskId}：${ve.error}）`)}else M(ae.message||`已批量更新 ${ae.updatedCount} 条工单`);pe(),await t(ae.updatedCount>0)}catch(re){M(`批量修改失败：${re.message}`)}finally{x.disabled=!1,x.textContent="应用批量修改"}})()}),{open:ee,refresh:le=>{q=le,a.classList.contains("hidden")||(W?.setState({boardState:le}),te())},close:pe}}function ha(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function va(e,t){if(e.length<=1)return{nodes:e.map(w=>({task:w,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(w.dependencyIds||[]).filter(C=>C!==w.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(w=>w.id)),a=new Map(e.map(w=>[w.id,w])),i=new Map,o=new Map,r=new Map,c=new Map,d=new Map;for(let w of e)i.set(w.id,[]),o.set(w.id,[]),r.set(w.id,[]),c.set(w.id,0),d.set(w.id,[]);let l=new Map,m=(w,C)=>{let R=l.get(w);if(R)return R;if(C.has(w))return new Set;C.add(w);let O=new Set,V=t?.get(w);if(V)for(let I of V.dependencyIds||[])if(n.has(I))O.add(I);else for(let Q of m(I,C))O.add(Q);return C.delete(w),l.set(w,O),O},u=!1;for(let w of e){let C=new Set,R=i.get(w.id),O=o.get(w.id),V=r.get(w.id);for(let I of w.dependencyIds||[])if(I!==w.id){if(n.has(I))R.includes(I)||R.push(I),C.add(I);else if(V.includes(I)||V.push(I),t){let Q=m(I,new Set);for(let F of Q)F!==w.id&&!R.includes(F)&&!O.includes(F)&&(O.push(F),C.add(F))}}for(let I of C)u=!0,d.get(I).push(w.id),c.set(w.id,(c.get(w.id)||0)+1)}let g=new Map,f=[];for(let w of e)g.set(w.id,0),(c.get(w.id)||0)===0&&f.push(w);let L=()=>{f.sort((w,C)=>(g.get(w.id)||0)-(g.get(C.id)||0)||ha(w,C))};L();let B=[];for(;f.length>0;){let w=f.shift();B.push(w.id);let C=g.get(w.id)||0,R=!1;for(let O of d.get(w.id)||[]){let V=Math.max(g.get(O)||0,C+1);g.set(O,V);let I=(c.get(O)||0)-1;c.set(O,I),I===0&&(f.push(a.get(O)),R=!0)}R&&L()}let S=new Set(B),D=B.reduce((w,C)=>Math.max(w,g.get(C)||0),0),k=e.filter(w=>!S.has(w.id)),b=k.length>0;b&&k.sort((w,C)=>(c.get(w.id)||0)-(c.get(C.id)||0)||ha(w,C));let K=[];for(let w of B)K.push({task:a.get(w),waveIndex:g.get(w)||0,inSiblingDeps:i.get(w)||[],indirectSiblingDeps:o.get(w)||[],externalDeps:r.get(w)||[],inCycle:!1});let _=B.length>0?D+1:0;for(let w of k)K.push({task:w,waveIndex:_,inSiblingDeps:i.get(w.id)||[],indirectSiblingDeps:o.get(w.id)||[],externalDeps:r.get(w.id)||[],inCycle:!0});let p=K.length>0?Math.max(...K.map(w=>w.waveIndex))+1:0;return{nodes:K,waveCount:p,hasInternalDeps:u,hasCycle:b}}var pr=25*1024*1024;function _n(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function wa(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function ya(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=mr(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function mr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function Mn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(ya(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(ya(a))}return t}function fr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function jn(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){M(`最多可附带 ${i} 个附件，已忽略超出部分`,{isError:!0});break}if(r.size<=0){M(`已跳过空文件：${r.name}`,{isError:!0});continue}if(r.size>pr){M(`文件 ${r.name} 超过 25 MB 上限`,{isError:!0});continue}let c=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(c),o++}return a}function Os(e,t,n){if(!e||e.length===0)return"";let a=e.filter(l=>l.isImage),i=e.filter(l=>!l.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",c=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(l=>{let m=t.getCachedAttachmentPreviewUrl(l),u=m?`src="${s(m)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(l.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(l.id)}" title="点击放大预览 ${s(l.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(l.id)}" ${u} alt="${s(l.fileName)}" loading="lazy" />
                ${m?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(l.fileName)} (${_n(l.sizeBytes)})">${s(l.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(l.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(l.id)}" title="下载原图">⬇</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(l.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",d=i.length>0?`
      <div class="att-file-list">
        ${i.map(l=>`
          <div class="att-file-row" data-att-id="${s(l.id)}">
            <span class="att-file-icon">${wa(l)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(l.fileName)}">${s(l.fileName)}</span>
              <span class="att-size">${_n(l.sizeBytes)} · ${s(l.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(l.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(l.id)}" title="下载文件">下载</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(l.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${c}${d}</div>`}function ds(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${wa(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${_n(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${_n(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function gr(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let c=n.getCachedAttachmentPreviewUrl(r);if(c){i.getAttribute("src")!==c&&(i.src=c),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(d=>{i.src=d,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=i.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="预览失败")}))})}function In(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));gr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attPreview||"");c&&(c.isImage?Vn(c,n):n.downloadAttachment(c).catch(d=>M(`下载失败：${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attCopyPath||"");c&&gt(c.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDownload||"");c&&n.downloadAttachment(c).catch(d=>M(`下载失败：${d.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDelete||"");c&&Promise.resolve(a.onDelete(c)).catch(d=>M(`删除失败：${d.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attRemovePending||"");c&&Promise.resolve(a.onRemovePending(c)).catch(d=>M(`移除失败：${d.message}`))}})}var ba=!1;function Vn(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),c=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),l=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${_n(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let m=n||t.getCachedAttachmentPreviewUrl(e);m?i.src=m:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(g=>{i.src=g}).catch(g=>{M(`加载图片预览失败：${g.message}`)}));let u=()=>{Re("imageLightbox")};ba||(ba=!0,Ve({id:"imageLightbox",onClose:u})),l&&(l.onclick=u),c&&(c.onclick=()=>gt(e.storagePath,"已复制图片本地路径")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(g=>M(`下载失败：${g.message}`))}),qe("imageLightbox")}function on(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=fr(a.dataTransfer);i.length>0&&t(i)}}function cs(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let c of e)c.status==="Done"?t++:c.status==="Cancelled"?n++:c.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function us(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&r.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&r.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&r.push(`已撤销 ${e.cancelledCount}`);let c=r.join(" · "),d=i?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",l=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(c)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(l)} (${n}%)</span>
        ${d}
      </span>
    `;if(t==="detail"){let m=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&m.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&m.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&m.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(c)}">
        <div class="subtask-progress-head">
          <span>${m.join(" · ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(c)}">
      <div class="subtask-progress-head">
        <span>子单 ${s(l)} ${d}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function ka(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function $a(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Sa(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Ta(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,c=t.find(l=>l.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&c>0&&e.currentStepStartedAtUtc){let l=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),m=Math.min(.95,Math.max(.08,l/c));return{pct:Math.min(97,Math.max(5,Math.round(i+o*m))),basePct:i,spanPct:o,currentStepEstMs:c}}let d=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:i,spanPct:o,currentStepEstMs:c}}function zn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return dt(Math.max(0,(a-n)/1e3))}function hr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",o=t.actualDurationMs?` ${st(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${st(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function ps(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(m,u)=>`<span class="merge-stage-seg ${u+1<i?"is-done":u+1===i?"is-active":""}"></span>`).join(""),r=zn(e.startedAtUtc),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${st(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",l=n&&n.status==="Running"?Kn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(c)}">${s(r)}${s(c)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${d}
      </div>
      ${l}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${st(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Kn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Sa(e);if(e.status==="Running"){let o=Ta(e),r=e.totalStepCount||e.plannedSteps?.length||0,c=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),d=r>0?`${c}/${r}`:"执行中",m=e.plannedSteps?.find(S=>S.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,u=e.startedAtUtc||"",g=e.estimatedTotalMs||0,f=zn(u),L=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${st(e.estimatedRemainingMs)}`:"",B=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${d}
当前命令：${e.currentStepCommand||m}`)}">
        <div class="test-progress-head">
          <span>${s(i)} · <strong>${s(m)}</strong> (${s(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(u)}"
            data-live-est-ms="${g>0?g:""}">${s(f)}${s(L)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${B}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||u)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?hr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${st(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}排队 ${o}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(i)}排队 <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" · 合并可复用":"",r=zn(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"托管测试已通过")}">
        <div class="test-progress-head">
          <span>✓ ${s(i)}通过${s(o)}</span>
          <span class="test-progress-meta">${r?s(r):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${s(e.errorMessage||e.summary||"托管测试失败")}">
        <div class="test-progress-head">
          <span>✕ ${s(i)}失败</span>
          <span class="test-progress-meta">${s(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${s(e.errorMessage)}</div>`:""}
      </div>
    `:""}function xa(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(c,d)=>`<span class="merge-stage-seg ${d+1<a?"is-done":d+1===a?"is-active":""}"></span>`).join(""),o=zn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${st(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>🔀 实时合并进度（阶段 ${a}/${n}）</h3>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(r)}">${s(o)}${s(r)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${s(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">⚡ 复用测试 ${s(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${i}</div>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${st(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Ma(e){if(!e)return"";let t=Sa(e),n=Ta(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=zn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",c=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,l=d?`
      <div class="test-step-list">
        ${d.map(u=>{let g=u.status==="Succeeded"?"is-pass":u.status==="Running"?"is-run":u.status==="Failed"?"is-fail":"is-pending",f=u.status==="Succeeded"?"✓":u.status==="Running"?"⟳":u.status==="Failed"?"✕":"○",L="";if(u.actualDurationMs)L=`${(u.actualDurationMs/1e3).toFixed(1)}s${u.exitCode!==null&&u.exitCode!==void 0&&u.exitCode!==0?` · exit=${u.exitCode}`:""}`;else if(u.status==="Running"){let B=u.estimatedDurationMs?` / 预计 ~${st(u.estimatedDurationMs)}`:"";L=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(B)}">进行中${s(B)}</span>`}else u.estimatedDurationMs?L=`预计 ~${st(u.estimatedDurationMs)}`:L=u.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${g}" title="${s(u.command)}">
              <span>${f} [${u.index}] <strong>${s(u.shortLabel)}</strong> <span class="text-faint mono">${s(u.command)}</span></span>
              <span class="test-progress-meta">${L}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((u,g)=>`
            <div class="test-step-item ${u.succeeded?"is-pass":"is-fail"}">
              <span>${u.succeeded?"✓":"✕"} [${g+1}] ${s(u.command)}</span>
              <span class="test-progress-meta">exit=${u.exitCode} · ${(u.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",m=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${st(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${st(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}进度（${s(r)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${o?` · ${s(o)}`:""}${s(m)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${s(e.verifyPreset)}</strong>${e.filter?` · Filter：<code>${s(e.filter)}</code>`:""}${a>0?` · 步骤 ${i}/${a}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${c}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${s(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(e.logFilePath)}">日志：${s(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${s(e.runId)}">📋 查看测试日志</button>
          </div>
        `:""}
        ${l}
      </div>
    </div>
  `}function Ht(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"?t:"agent"}function En(e){return e==="$escalate"||e==="$fail"}function ms(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"Skip":case"skip":return"跳过";default:return""}}function Ia(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Ea(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Pa(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],i=new Set(a.map(k=>k.id)),o=new Set((e.exits||[]).map(k=>k.trim()).filter(Boolean)),r=new Map,c=new Map;for(let k of t){if(!k.stepId)continue;let b=k.stepId.split("/")[0];k.isWarning?c.set(b,(c.get(b)||0)+1):r.set(b,(r.get(b)||0)+1)}let d=[],l=[],m=0,u=(k,b,K,_,p,w,C)=>{let R=(K||"").trim();if(!R)return;if(En(R)){k.escapeBadges.push({label:_==="onMaxIterations"?`超限→${R}`:`${ms(_,p,C)||_}→${R}`,target:R,kind:R==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&o.has(R)&&!i.has(R)){k.escapeBadges.push({label:`出口:${R}`,target:R,kind:"max_iter"});return}if(_==="onMaxIterations"){k.escapeBadges.push({label:`超限→${R}`,target:R,kind:"max_iter"});return}if(!i.has(R))return;let{isHappy:O,isFail:V}=Ia(_,w);l.push({id:`e_${m++}_${b}_${R}`,from:b,to:R,kind:_,label:ms(_,p,C),branchName:p||null,exitName:C||null,isHappy:O,isFail:V,isLoopEdge:!1,maxIterations:k.maxIterations})};for(let k of a){let b=Ht(k.kind),K=(k.mode||"").trim().toLowerCase(),_={id:k.id,label:k.title?.trim()||k.id,kind:b,isEntry:k.id===e.entry,isTerminal:b==="deliver",model:k.model||e.defaults?.model||null,workspace:k.workspace||e.defaults?.workspace||null,session:k.session||e.defaults?.session||null,skills:(k.skills&&k.skills.length>0?k.skills:e.defaults?.skills)||[],exitCheckCount:Ea(k),verifyMode:b==="verify"?k.verifyMode||K||"test_queue":null,deliverMode:b==="deliver"?k.deliverMode||K||"auto":null,publishMode:b==="publish"?k.publishMode||K||"push_branch":null,targetBranch:k.targetBranch||null,when:k.when||null,uses:k.uses||null,maxIterations:k.maxIterations??null,onMaxIterations:k.onMaxIterations||null,escapeBadges:[],danglingEdges:n[k.id]||[],errorCount:r.get(k.id)||0,warningCount:c.get(k.id)||0};if(k.onMaxIterations&&u(_,k.id,k.onMaxIterations,"onMaxIterations"),b==="agent")u(_,k.id,k.next,"next");else if(b==="approval")u(_,k.id,k.onApprove,"onApprove"),u(_,k.id,k.onReject,"onReject");else if(b==="verify"||b==="publish")u(_,k.id,k.onPass,"onPass"),u(_,k.id,k.onFail,"onFail");else if(b==="decision")for(let p of k.branches||[])u(_,k.id,p.target,"decisionBranch",p.name,p.role);else if(b==="deliver")u(_,k.id,k.onMergeFail,"onMergeFail");else if(b==="subflow"){for(let[p,w]of Object.entries(k.exits||{}))u(_,k.id,w,"subflowExit",null,p==="fail"?"fail":"pass",p);k.next&&Object.keys(k.exits||{}).length===0&&u(_,k.id,k.next,"next")}d.push(_)}let g=new Map;for(let k of l){let b=g.get(k.from)||[];b.push(k),g.set(k.from,b)}for(let k of g.values())k.sort((b,K)=>b.isHappy===K.isHappy?0:b.isHappy?-1:1);let f=new Set,L=new Set,B=[],S=new Map,D=k=>{f.add(k),L.add(k),B.push(k);for(let b of g.get(k)||[])if(L.has(b.to)){b.isLoopEdge=!0,b.isBoundedLoopEdge=!!b.maxIterations;let K=B.indexOf(b.to);if(K>=0){let _=new Set(B.slice(K));for(let p of _){let w=S.get(p)||new Set;for(let C of _)w.add(C);S.set(p,w)}}}else f.has(b.to)||D(b.to);B.pop(),L.delete(k)};e.entry&&i.has(e.entry)&&D(e.entry);for(let k of d)f.has(k.id)||D(k.id);return{entryId:e.entry||d[0]?.id||"",nodes:d,edges:l,subflowDomains:[],loopCycleMap:S}}function pn(e,t,n=[]){let a=new Map;for(let g of t?.steps||[])a.set(g.id,g);let i=new Map;for(let g of e.subflowDomains||[])i.set(g.domainId,g);let o=new Map,r=new Map;for(let g of n)g.stepId&&(g.isWarning?r.set(g.stepId,(r.get(g.stepId)||0)+1):o.set(g.stepId,(o.get(g.stepId)||0)+1));let c=new Map,d=[];for(let g of e.nodes||[]){let f=a.get(g.id)||(g.localStepId?a.get(g.localStepId):void 0),L=Ht(g.kind),B=g.subflowDomainId?i.get(g.subflowDomainId):void 0,S={id:g.id,label:g.title||g.label||g.localStepId||g.id,kind:L,isEntry:g.isEntry||g.id===e.entryStepId,isTerminal:g.isTerminal||L==="deliver",model:f?.model||t?.defaults?.model||null,workspace:g.workspace||f?.workspace||null,session:g.session||f?.session||null,skills:f?.skills||[],exitCheckCount:Ea(f),verifyMode:g.verifyMode||null,deliverMode:g.deliverMode||null,publishMode:g.publishMode||null,targetBranch:f?.targetBranch||null,when:g.when||f?.when||null,maxIterations:g.maxIterations??null,onMaxIterations:g.onMaxIterations||null,subflowDomainId:g.subflowDomainId||null,subflowRef:B?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:o.get(g.id)||0,warningCount:r.get(g.id)||0};d.push(S),c.set(S.id,S)}let l=[],m=0;for(let g of e.edges||[]){let f=c.get(g.fromStepId);if(!f)continue;let L=(g.kind||"").toLowerCase();if(L==="onmaxiterations"||En(g.toStepId)){let D=g.toStepId,k=L==="onmaxiterations"?`超限→${D}`:`${ms(g.kind,g.branchName,g.sourceSubflowExit)||g.kind}→${D}`;f.escapeBadges.some(b=>b.label===k)||f.escapeBadges.push({label:k,target:D,kind:D==="$escalate"?"escalate":D==="$fail"?"fail":"max_iter"});continue}if(!c.has(g.toStepId))continue;let{isHappy:B,isFail:S}=Ia(g.kind,g.decisionRole);l.push({id:`pe_${m++}_${g.fromStepId}_${g.toStepId}`,from:g.fromStepId,to:g.toStepId,kind:g.kind,label:ms(g.kind,g.branchName,g.sourceSubflowExit),branchName:g.branchName||null,exitName:g.sourceSubflowExit||null,isHappy:B,isFail:S,isLoopEdge:!!g.isLoopEdge,isBoundedLoopEdge:!!g.isBoundedLoopEdge,maxIterations:g.maxIterations??f.maxIterations})}let u=new Map;for(let g of e.loopBoundaries||[]){let f=new Set(g.cycleStepIds||[g.stepId]);for(let L of f){let B=u.get(L)||new Set;for(let S of f)B.add(S);u.set(L,B)}}return{entryId:e.entryStepId||d[0]?.id||"",nodes:d,edges:l,subflowDomains:e.subflowDomains||[],loopCycleMap:u}}function vr(e){let t=76;return!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.uses||e.when)&&(t+=20),(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Ba(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,i=t==="TD"?42:34,o=36,r=36,c=e.nodes;if(c.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let d=e.edges.filter(H=>!H.isLoopEdge&&H.from!==H.to),l=e.edges.filter(H=>H.isLoopEdge||H.from===H.to),m=new Map,u=new Map;for(let H of c)m.set(H.id,[]),u.set(H.id,[]);for(let H of d)m.get(H.from)?.push(H),u.get(H.to)?.push(H);let g=new Map;for(let H of c)g.set(H.id,(u.get(H.id)||[]).length);let f=new Map,L=[];e.entryId&&g.get(e.entryId)===0&&(L.push(e.entryId),f.set(e.entryId,0));for(let H of c)H.id!==e.entryId&&(g.get(H.id)||0)===0&&(L.push(H.id),f.set(H.id,0));if(L.length===0){let H=e.entryId||c[0].id;L.push(H),f.set(H,0)}let B=new Set,S=0;for(;S<L.length;){let H=L[S++];if(B.has(H))continue;B.add(H);let X=f.get(H)??0;for(let se of m.get(H)||[]){let U=f.get(se.to)??-1;X+1>U&&f.set(se.to,X+1);let J=(g.get(se.to)||1)-1;g.set(se.to,J),J<=0&&!B.has(se.to)&&L.push(se.to)}}for(let H of c)if(!f.has(H.id)){let X=(u.get(H.id)||[]).map(se=>f.get(se.from)).filter(se=>se!==void 0);f.set(H.id,X.length>0?Math.max(...X)+1:0)}let D=new Set,k=e.entryId||c[0].id;for(;k&&!D.has(k);){D.add(k);let H=m.get(k)||[];k=(H.find(se=>se.isHappy)||H[0])?.to}let b=Math.max(0,...f.values()),K=Array.from({length:b+1},()=>[]);for(let H of c)K[f.get(H.id)??0].push(H);let _=new Map;for(let H=0;H<=b;H++){let X=K[H];X.sort((se,U)=>{let J=D.has(se.id)?0:1,te=D.has(U.id)?0:1;if(J!==te)return J-te;let ne=ye=>{let fe=(u.get(ye)||[]).map(ee=>_.get(ee.from)).filter(ee=>ee!==void 0);return fe.length?fe.reduce((ee,pe)=>ee+pe,0)/fe.length:99},ie=ne(se.id)-ne(U.id);return Math.abs(ie)>.01?ie:se.id.localeCompare(U.id)}),X.forEach((se,U)=>_.set(se.id,U))}let p=new Map;for(let H of c)p.set(H.id,vr(H));let w=K.map(H=>H.reduce((X,se)=>Math.max(X,t==="TD"?p.get(se.id)||88:n),88)),C=[],R=t==="TD"?r:o;for(let H=0;H<=b;H++)C.push(R),R+=w[H]+a;let O=Math.max(1,...K.map(H=>H.length)),V=Array.from({length:O},()=>t==="TD"?n:96);if(t==="LR")for(let H of c){let X=_.get(H.id)||0;V[X]=Math.max(V[X],p.get(H.id)||92)}let I=[],Q=t==="TD"?o:r;for(let H=0;H<O;H++)I.push(Q),Q+=V[H]+i;let F=[],y=new Map;for(let H of c){let X=f.get(H.id)??0,se=_.get(H.id)??0,U=p.get(H.id)||88,J=t==="TD"?I[se]:C[X],te=t==="TD"?C[X]:I[se],ne={...H,x:J,y:te,w:n,h:U,layer:X,lane:se};F.push(ne),y.set(ne.id,ne)}let h=[];for(let H of e.subflowDomains){let X=H.stepIds.map(ne=>y.get(ne)).filter(ne=>!!ne);if(X.length===0)continue;let se=Math.min(...X.map(ne=>ne.x))-14,U=Math.min(...X.map(ne=>ne.y))-26,J=Math.max(...X.map(ne=>ne.x+ne.w))+14,te=Math.max(...X.map(ne=>ne.y+ne.h))+14;h.push({domainId:H.domainId,subflowRef:H.subflowRef,x:se,y:U,w:J-se,h:te-U})}let x=[],q=new Map;for(let H of d){let X=q.get(H.from)||[];X.push(H),q.set(H.from,X)}for(let H of d){let X=y.get(H.from),se=y.get(H.to);if(!X||!se)continue;let U=q.get(H.from)||[H],J=U.indexOf(H),te=U.length>1?(J-(U.length-1)/2)*20:0;if(t==="TD"){let ne=X.x+X.w/2+te,ie=X.y+X.h,ye=se.x+se.w/2,fe=se.y,ee=Math.max(28,Math.abs(fe-ie)*.48),pe=`M ${ne} ${ie} C ${ne} ${ie+ee}, ${ye} ${fe-ee}, ${ye} ${fe}`;x.push({...H,path:pe,labelX:(ne+ye)/2+(Math.abs(ne-ye)<12?0:ye>ne?8:-8),labelY:(ie+fe)/2})}else{let ne=X.x+X.w,ie=X.y+X.h/2+te*.7,ye=se.x,fe=se.y+se.h/2,ee=Math.max(28,Math.abs(ye-ne)*.48),pe=`M ${ne} ${ie} C ${ne+ee} ${ie}, ${ye-ee} ${fe}, ${ye} ${fe}`;x.push({...H,path:pe,labelX:(ne+ye)/2,labelY:(ie+fe)/2-8})}}let v=Math.max(...F.map(H=>H.x+H.w)),$=Math.max(...F.map(H=>H.y+H.h)),A=[],E=[...l].sort((H,X)=>{let se=y.get(H.from),U=y.get(H.to),J=y.get(X.from),te=y.get(X.to),ne=se&&U?Math.abs(se.layer-U.layer):0,ie=J&&te?Math.abs(J.layer-te.layer):0;return ne-ie}),W=t==="TD"?v:$;for(let H of E){let X=y.get(H.from),se=y.get(H.to);if(!X||!se)continue;let U=Math.min(X.layer,se.layer),J=Math.max(X.layer,se.layer),te=0;for(;te<A.length&&A[te].some(([ye,fe])=>!(J<ye||U>fe));)te++;A[te]||(A[te]=[]),A[te].push([U,J]);let ne=12;if(t==="TD"){let ie=v+36+te*34;W=Math.max(W,ie+34);let ye=X.x+X.w,fe=X.y+X.h*.62,ee=se.x+se.w,pe=se.y+se.h*.36,Z=pe<fe?-1:1,le=fe===pe?`M ${ye} ${fe} C ${ie} ${fe-28}, ${ie} ${pe+28}, ${ee} ${pe}`:`M ${ye} ${fe} L ${ie-ne} ${fe} Q ${ie} ${fe} ${ie} ${fe+Z*ne} L ${ie} ${pe-Z*ne} Q ${ie} ${pe} ${ie-ne} ${pe} L ${ee} ${pe}`;x.push({...H,path:le,labelX:ie,labelY:(fe+pe)/2,loopTrack:te})}else{let ie=$+34+te*30;W=Math.max(W,ie+26);let ye=X.x+X.w*.62,fe=X.y+X.h,ee=se.x+se.w*.36,pe=se.y+se.h,Z=ee<ye?-1:1,le=ye===ee?`M ${ye} ${fe} C ${ye-28} ${ie}, ${ee+28} ${ie}, ${ee} ${pe}`:`M ${ye} ${fe} L ${ye} ${ie-ne} Q ${ye} ${ie} ${ye+Z*ne} ${ie} L ${ee-Z*ne} ${ie} Q ${ee} ${ie} ${ee} ${ie-ne} L ${ee} ${pe}`;x.push({...H,path:le,labelX:(ye+ee)/2,labelY:ie-4,loopTrack:te})}}let P=Math.max(360,(t==="TD"?W:v)+o+20),N=Math.max(240,(t==="TD"?$:W)+r+20);return{direction:t,width:P,height:N,nodes:F,edges:x,subflowBoxes:h,nodeMap:y,loopCycleMap:e.loopCycleMap}}var fs={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function yr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function br(e){if(!e)return"";let t=un(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function Ca(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function wr(e,t){let n=t.executions.filter(B=>B.stepId===e.id),a=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),r=a?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?r="WaitingApproval":o&&(i?.status==="Running"||i?.status==="WaitingVerify")&&(!a||a.status==="Pending"||a.status==="Running")&&(r="Running");let c="rt-pending",d="○",l="待执行";r==="Completed"||r==="Done"?(c="rt-done",d="✓",l="已完成"):r==="Running"?(c="rt-running",d="●",l="执行中"):r==="WaitingApproval"?(c="rt-approval",d="⏳",l="待审批"):r==="Failed"||r==="Escalated"?(c="rt-failed",d="✕",l=r==="Escalated"?"已升级":"失败"):r==="Cancelled"&&(c="rt-cancelled",d="⊘",l="已中止");let m=0;if(i?.loopDomainIterations)for(let[B,S]of Object.entries(i.loopDomainIterations))(B===e.id||B.endsWith(`::${e.id}`))&&(m=Math.max(m,S));let u=i?.stepGlobalAttempts?.[e.id]||n.length,g="";e.maxIterations&&(m>0||u>1)?g=`↺ ${Math.max(m,u)}/${e.maxIterations}`:u>1&&(g=`↺ ×${u}`);let f=[];if(a?.startedAtUtc){let B=new Date(a.startedAtUtc).getTime(),S=a.endedAtUtc?new Date(a.endedAtUtc).getTime():Date.now(),D=Math.max(0,(S-B)/1e3);Number.isFinite(D)&&f.push(dt(D))}let L=n.reduce((B,S)=>B+(S.inputTokens||0)+(S.outputTokens||0),0);return L>0&&f.push(`${Ca(L)} tok`),{statusCls:c,statusIcon:d,statusLabel:l,loopText:g,telemetryText:f.join(" · "),isCurrent:o}}function Pn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",i=!!t.readOnly,o="pan",r=null,c=new Set,d=null,l=null,m=!!t.initialViewport,u=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let g=e.querySelector(".wf-dag-stage"),f=e.querySelector(".wf-canvas-world"),L=e.querySelector(".wf-svg-layer"),B=e.querySelector(".wf-html-layer"),S=e.querySelector(".wf-marquee-box"),D=e.querySelector(".wf-edge-floating-bar"),k=e.querySelector(".wf-runtime-step-detail"),b=null,K={x:0,y:0},_={tx:0,ty:0},p=null,w=null,C=!1,R=()=>{f.style.transform=`translate3d(${u.tx.toFixed(1)}px, ${u.ty.toFixed(1)}px, 0) scale(${u.scale.toFixed(3)})`,t.onViewportChange?.({...u})},O=(P,N)=>{let H=g.getBoundingClientRect();return{x:(P-H.left-u.tx)/u.scale,y:(N-H.top-u.ty)/u.scale}},V=()=>{if(!r||r.nodes.length===0)return;let P=g.getBoundingClientRect(),N=Math.max(240,P.width||g.clientWidth||640),H=Math.max(180,P.height||g.clientHeight||360),X=24,se=(N-X*2)/Math.max(1,r.width),U=(H-X*2)/Math.max(1,r.height),J=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(se,U)));u={scale:J,tx:Math.max(X,(N-r.width*J)/2),ty:Math.max(X,(H-r.height*J)/2)},m=!0,R()},I=(P,N)=>{let H=g.getBoundingClientRect(),X=N?N.x-H.left:H.width/2,se=N?N.y-H.top:H.height/2,U=u.scale,J=Math.max(.25,Math.min(2.2,U*P)),te=J/U;u={scale:J,tx:X-(X-u.tx)*te,ty:se-(se-u.ty)*te},R()},Q=P=>{if(!r||P.length===0)return;let N=P.map(ie=>r.nodeMap.get(ie)).filter(ie=>!!ie);if(N.length===0)return;let H=Math.min(...N.map(ie=>ie.x)),X=Math.min(...N.map(ie=>ie.y)),se=Math.max(...N.map(ie=>ie.x+ie.w)),U=Math.max(...N.map(ie=>ie.y+ie.h)),J=(H+se)/2,te=(X+U)/2,ne=g.getBoundingClientRect();u.tx=ne.width/2-J*u.scale,u.ty=ne.height/2-te*u.scale,R()},F=()=>{let P=d&&r&&r.edges.find(N=>N.id===d)||null;y(P),t.onSelectionChange?.([...c],P),t.mode==="runtime"&&q()},y=P=>{if(!P||t.mode!=="studio"||i||!t.onDeleteEdge){D.classList.add("hidden"),D.innerHTML="";return}D.classList.remove("hidden"),D.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(P.from)} → ${s(P.to)} (${s(P.label||P.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,D.querySelector(`#${n}_delEdge`)?.addEventListener("click",N=>{N.stopPropagation(),t.onDeleteEdge?.(P)})},h=()=>{if(!r)return;let P=B.querySelectorAll(".wf-node-card"),N=L.querySelectorAll("g[data-edge-id]");if(!w){P.forEach(U=>{U.classList.remove("is-related","is-dimmed","is-loop-member")}),N.forEach(U=>{U.classList.remove("is-related","is-dimmed")});return}let H=new Set([w]),X=r.loopCycleMap.get(w)||new Set;for(let U of X)H.add(U);let se=new Set;for(let U of r.edges)(U.from===w||U.to===w||X.has(U.from)&&X.has(U.to))&&(se.add(U.id),H.add(U.from),H.add(U.to));P.forEach(U=>{let J=U.dataset.stepId||"";U.classList.toggle("is-related",H.has(J)),U.classList.toggle("is-loop-member",X.has(J)&&J!==w),U.classList.toggle("is-dimmed",!H.has(J))}),N.forEach(U=>{let J=U.dataset.edgeId||"";U.classList.toggle("is-related",se.has(J)),U.classList.toggle("is-dimmed",!se.has(J))})},x=()=>{B.querySelectorAll(".wf-node-card").forEach(P=>{P.classList.toggle("is-selected",c.has(P.dataset.stepId||""))}),L.querySelectorAll("g[data-edge-id]").forEach(P=>{P.classList.toggle("is-selected",P.dataset.edgeId===d)})},q=()=>{if(!k||t.mode!=="runtime")return;let P=[...c][0];if(!P||!r||!l){k.classList.add("hidden"),k.innerHTML="";return}let N=r.nodeMap.get(P);if(!N){k.classList.add("hidden");return}let H=l.executions.filter(te=>te.stepId===P).slice().reverse(),X=l.currentPrompt?.stepId===P&&!l.run?.isTerminal,se=fs[N.kind]||fs.agent,U=H.length>0?H.map(te=>{let ne=te.startedAtUtc?dt(Math.max(0,((te.endedAtUtc?new Date(te.endedAtUtc).getTime():Date.now())-new Date(te.startedAtUtc).getTime())/1e3)):"-",ie=(te.inputTokens||0)+(te.outputTokens||0);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                <span class="tag">#${te.globalAttempt}${te.loopIteration>0?` / 环#${te.loopIteration}`:""}</span>
                <span class="tag">${s(te.status)}</span>
                ${te.model?`<span class="tag mono">${s(te.model)}</span>`:""}
                ${te.verdict?`<span class="tag tag-plan">结论: ${s(te.verdict)}</span>`:""}
                ${te.nextStepId?`<span class="tag">→ ${s(te.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(ne)}${ie>0?` · ${Ca(ie)} tok`:""} · ${s(Qe(te.startedAtUtc))}</span>
              </div>
              ${te.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${s(te.artifactPath)}">${s(te.artifactPath)}</button>
                </div>
              `:""}
              ${te.summary?`<div class="wf-rt-note">${s(te.summary)}</div>`:""}
              ${te.error?`<div class="wf-rt-note is-err">${s(te.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',J=X&&(l.currentPrompt?.fullPrompt||l.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(l.currentPrompt.fullPrompt||l.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";k.classList.remove("hidden"),k.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${se.icon}</span>
          <strong>${s(N.label)}</strong>
          <code class="text-muted">${s(N.id)}</code>
          <span class="tag">${s(se.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${U}</div>
      ${J}
    `,k.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{c.clear(),x(),k.classList.add("hidden")}),k.querySelectorAll("[data-open-artifact]").forEach(te=>{te.onclick=()=>{let ne=te.dataset.openArtifact||"";ne&&(l?.onOpenArtifact?l.onOpenArtifact(ne):gt(ne,"已复制产物路径"))}})},v=P=>{r=Ba(P,a),L.setAttribute("width",String(r.width)),L.setAttribute("height",String(r.height)),L.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`),f.style.width=`${r.width}px`,f.style.height=`${r.height}px`;let N=l?.run&&!l.run.isTerminal?l.run.currentStepId:null,H=l?.executions[l.executions.length-1],X=r.subflowBoxes.map(U=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${U.x}" y="${U.y}" width="${U.w}" height="${U.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${U.x+10}" y="${U.y+16}">⧉ ${s(U.domainId)} (${s(U.subflowRef)})</text>
      </g>
    `).join(""),se=r.edges.map(U=>{let J=U.id===d,te=!!(N&&(U.to===N&&H?.stepId===U.from||U.from===N)),ne=U.isLoopEdge?`${n}_arr_loop`:U.isFail?`${n}_arr_fail`:U.isHappy?`${n}_arr_happy`:`${n}_arr_def`,ie=["wf-edge-group",U.isLoopEdge?"is-loop":"",U.isFail?"is-fail":"",U.isHappy?"is-happy":"",J?"is-selected":"",te?"is-runtime-active":""].filter(Boolean).join(" "),ye=U.isLoopEdge&&U.maxIterations?`${U.label||"回环"} ≤${U.maxIterations}`:U.label,fe=ye?Math.max(32,ye.length*10+14):0,ee=ye?`<g class="wf-edge-label-g" transform="translate(${U.labelX.toFixed(1)}, ${U.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-fe/2).toFixed(1)}" y="-9" width="${fe}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(ye)}</text>
           </g>`:"";return`
        <g class="${ie}" data-edge-id="${s(U.id)}">
          <path class="wf-edge-path" d="${U.path}" marker-end="url(#${ne})"></path>
          <path class="wf-edge-hit" d="${U.path}"></path>
          ${ee}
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
      ${X}
      ${se}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,B.innerHTML=r.nodes.map(U=>{let J=fs[U.kind]||fs.agent,te=c.has(U.id),ne=l?wr(U,l):null,ie=[];if(U.kind==="agent"&&U.model&&ie.push(br(U.model)),U.skills&&U.skills.length>0){let pe=U.skills.slice(0,2).map(Z=>Z.replace(/^(repo|global|user|builtin):/i,""));for(let Z of pe)ie.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(Z)}">${s(Z)}</span>`);U.skills.length>2&&ie.push(`<span class="wf-chip wf-chip-skill">+${U.skills.length-2}</span>`)}U.exitCheckCount&&U.exitCheckCount>0&&ie.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${U.exitCheckCount}</span>`),U.verifyMode&&ie.push(`<span class="wf-chip">${s(U.verifyMode)}</span>`),U.publishMode&&ie.push(`<span class="wf-chip wf-chip-branch">${s(U.publishMode)}</span>`),U.deliverMode&&ie.push(`<span class="wf-chip wf-chip-branch">${s(U.deliverMode)}</span>`),U.targetBranch&&ie.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(U.targetBranch)}</span>`),U.uses&&ie.push(`<span class="wf-chip wf-chip-subflow" title="${s(U.uses)}">uses:${s(U.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),U.when&&ie.push(`<span class="wf-chip" title="when: ${s(U.when)}">when</span>`),U.maxIterations&&!ne?.loopText&&ie.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${U.maxIterations}</span>`),ne?.loopText&&ie.push(`<span class="wf-chip wf-chip-loop">${s(ne.loopText)}</span>`),ne?.telemetryText&&ie.push(`<span class="wf-chip wf-chip-tel">${s(ne.telemetryText)}</span>`);let ye=[];for(let pe of U.escapeBadges)ye.push(`<span class="wf-esc-badge is-${pe.kind}" title="${s(pe.label)}">⚡ ${s(pe.label)}</span>`);for(let pe of U.danglingEdges)ye.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(pe.originalTarget)})</span>`);let fe=t.mode==="studio"&&!i?`<div class="wf-node-ports">
             ${yr(U.kind).map(pe=>`<button type="button" class="wf-port ${pe.cls}" data-port-from="${s(U.id)}" data-port-kind="${s(pe.portKind)}" title="拖拽连线：${s(pe.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",J.cls,te?"is-selected":"",U.isEntry?"is-entry":"",U.errorCount>0?"has-error":"",ne?ne.statusCls:"",ne?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(U.id)}" style="left:${U.x}px;top:${U.y}px;width:${U.w}px;min-height:${U.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${ne?ne.statusIcon:J.icon}</span>
            <span class="wf-node-title" title="${s(U.label)}">${s(U.label)}</span>
            ${U.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${U.errorCount>0?`<span class="wf-node-err-dot" title="${U.errorCount} 个校验错误">!${U.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(U.id)} <span class="wf-node-kind-lbl">· ${s(J.label)}</span></div>
          ${ie.length>0?`<div class="wf-node-chips">${ie.join("")}</div>`:""}
          ${ye.length>0?`<div class="wf-node-alerts">${ye.join("")}</div>`:""}
          ${fe}
        </div>
      `}).join(""),B.querySelectorAll(".wf-node-card").forEach(U=>{let J=U.dataset.stepId||"";U.addEventListener("mouseenter",()=>{w=J,h()}),U.addEventListener("mouseleave",()=>{w===J&&(w=null,h())}),U.addEventListener("click",te=>{te.stopPropagation(),d=null,t.mode==="studio"&&(te.shiftKey||te.ctrlKey||te.metaKey)?c.has(J)?c.delete(J):c.add(J):c=new Set([J]),x(),F()}),U.addEventListener("dblclick",te=>{te.stopPropagation(),t.onNodeDoubleClick?.(J)})}),B.querySelectorAll(".wf-port").forEach(U=>{U.addEventListener("pointerdown",J=>{J.stopPropagation(),J.preventDefault();let te=U.dataset.portFrom||"",ne=U.dataset.portKind||"next",ie=O(J.clientX,J.clientY);b="connect",p={stepId:te,portKind:ne,x:ie.x,y:ie.y},g.classList.add("is-connecting")})}),L.querySelectorAll("g[data-edge-id]").forEach(U=>{U.addEventListener("click",J=>{J.stopPropagation();let te=U.dataset.edgeId||null;c.clear(),d=d===te?null:te,x(),F()})}),R(),t.mode==="runtime"&&q()},$=P=>{P.preventDefault();let N=P.deltaY<0?1.12:1/1.12;I(N,{x:P.clientX,y:P.clientY})},A=P=>{if(P.button!==0&&P.button!==1)return;let N=P.target;if(!(N?.closest(".wf-node-card")||N?.closest(".wf-runtime-mini-controls")||N?.closest(".wf-edge-floating-bar")))if(K={x:P.clientX,y:P.clientY},t.mode==="studio"&&(P.shiftKey||o==="select")&&P.button===0){b="marquee",S.classList.remove("hidden");let H=g.getBoundingClientRect();S.style.left=`${P.clientX-H.left}px`,S.style.top=`${P.clientY-H.top}px`,S.style.width="0px",S.style.height="0px"}else b="pan",_={tx:u.tx,ty:u.ty},g.classList.add("is-panning")},E=P=>{if(!(!b||C)){if(b==="pan")u.tx=_.tx+(P.clientX-K.x),u.ty=_.ty+(P.clientY-K.y),R();else if(b==="marquee"){let N=g.getBoundingClientRect(),H=Math.min(K.x,P.clientX)-N.left,X=Math.min(K.y,P.clientY)-N.top,se=Math.abs(P.clientX-K.x),U=Math.abs(P.clientY-K.y);S.style.left=`${H}px`,S.style.top=`${X}px`,S.style.width=`${se}px`,S.style.height=`${U}px`}else if(b==="connect"&&p){let N=O(P.clientX,P.clientY),H=L.querySelector(`#${n}_draftPath`);if(H){H.classList.remove("hidden");let X=p.x,se=p.y,U=(N.x-X)*.45,J=(N.y-se)*.45,te=a==="TD"?`M ${X} ${se} C ${X} ${se+J}, ${N.x} ${N.y-J}, ${N.x} ${N.y}`:`M ${X} ${se} C ${X+U} ${se}, ${N.x-U} ${N.y}, ${N.x} ${N.y}`;H.setAttribute("d",te)}}}},W=P=>{if(!b||C)return;let N=b;if(b=null,g.classList.remove("is-panning","is-connecting"),N==="pan")Math.hypot(P.clientX-K.x,P.clientY-K.y)<5&&(c.size>0||d)&&(c.clear(),d=null,x(),F());else if(N==="marquee"){if(S.classList.add("hidden"),r){let H=O(Math.min(K.x,P.clientX),Math.min(K.y,P.clientY)),X=O(Math.max(K.x,P.clientX),Math.max(K.y,P.clientY)),se=P.shiftKey?new Set(c):new Set;for(let U of r.nodes)U.x<X.x&&U.x+U.w>H.x&&U.y<X.y&&U.y+U.h>H.y&&se.add(U.id);c=se,d=null,x(),F()}}else if(N==="connect"&&p){let H=L.querySelector(`#${n}_draftPath`);H&&H.classList.add("hidden");let se=document.elementFromPoint(P.clientX,P.clientY)?.closest(".wf-node-card")?.dataset.stepId;se&&se!==p.stepId&&t.onConnectPort?.(p.stepId,p.portKind,se),p=null}};return g.addEventListener("wheel",$,{passive:!1}),g.addEventListener("pointerdown",A),window.addEventListener("pointermove",E),window.addEventListener("pointerup",W),e.querySelectorAll("[data-rt-act]").forEach(P=>{P.onclick=N=>{N.stopPropagation();let H=P.dataset.rtAct;H==="fit"?V():H==="zoomIn"?I(1.18):H==="zoomOut"&&I(1/1.18)}}),{render(P,N={}){N.direction&&(a=N.direction),N.readOnly!==void 0&&(i=N.readOnly),N.selectedStepIds!==void 0&&(c=new Set(N.selectedStepIds)),N.selectedEdgeId!==void 0&&(d=N.selectedEdgeId),N.runtimeOverlay!==void 0&&(l=N.runtimeOverlay),v(P),N.fitIfFirst&&!m&&window.requestAnimationFrame(()=>{C||V()})},setInteractionTool(P){o=P,g.classList.toggle("is-select-tool",P==="select")},fitToView:V,zoomBy(P){I(P)},centerOnNodes:Q,getViewport(){return{...u}},setViewport(P){u={...P},m=!0,R()},getLayout(){return r},destroy(){C=!0,g.removeEventListener("wheel",$),g.removeEventListener("pointerdown",A),window.removeEventListener("pointermove",E),window.removeEventListener("pointerup",W)}}}var rn=null,hs=new Map,Qn=new Set,Bn=new Map,Gt=0,Dt=new Map,Zn=new Map,vs=new Map,Qt=new Map,Yt=new Map,Kt=new Set,Gn=new Map,ys=new Map,Yn=null,gs="graph";function Aa(){Yn&&(Yn.destroy(),Yn=null)}function mn(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function Jn(e){let t=`${e}:`;for(let a of[...Qt.keys()])(a===e||a.startsWith(t))&&Qt.delete(a);for(let a of[...Yt.keys()])(a===e||a.startsWith(t))&&Yt.delete(a);let n=Dt.get(e);n&&n.pendingApproval&&Dt.set(e,{...n,pendingApproval:null})}function Ra(){rn=null,Gt=0,Aa()}function Ha(){hs.clear(),Qn.clear(),Bn.clear(),Dt.clear(),Zn.clear(),vs.clear(),Qt.clear(),Yt.clear(),Gn.clear(),ys.clear()}function Da(){if(rn===null)return!1;if(Gt>0)return!0;let e=Bn.get(rn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Wa(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:i,sessionOpenHint:o}=e,r=i.task,c=document.getElementById("detailBody"),d=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",l=document.getElementById("detailId");l.textContent=`#${r.id}`,l.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||d?"task-key-warn":""}`,l.onclick=()=>gt(`#${r.id}`,"已复制工单编号");let m=document.getElementById("detailStatus");m.textContent=rs(r.status,r.waitKind),m.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title;let u=rn===r.id&&!!c.querySelector("#detailSlotTop");if(!u){rn=r.id,c.innerHTML=`
      <div id="detailSlotTop" class="stack-sm"></div>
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
    `;let S=hs.get(r.id);if(S){let D=document.getElementById("commitInspectArea");if(D)try{D.innerHTML=Fa(S)}catch{hs.delete(r.id)}}try{Sr(r.id,t,n)}catch(D){throw rn=null,D}}let g=c.scrollTop,f=document.getElementById("detailMsgList"),L=f.scrollTop;try{qs(e,t,n,a,o)}catch(S){throw u||(rn=null),S}c.scrollTop=g,f.scrollTop=L,document.getElementById("detailDrawer").classList.contains("hidden")&&qe("detailDrawer")}function qs(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:c,collabWaiterConnected:d,mergeWaiterConnected:l,pendingMergeRetry:m,isStaleSession:u,sessionActivity:g}=e,f=o.task,L=Array.isArray(o.subtasks)?o.subtasks:[],B=Array.isArray(o.prerequisites)?o.prerequisites:[],S=Array.isArray(o.dependents)?o.dependents:[],D=Array.isArray(o.events)?o.events:[],k=Array.isArray(o.messages)?o.messages:[],b=Array.isArray(o.tags)?o.tags:[],K=Array.isArray(o.stageSpans)?o.stageSpans:[],_=Array.isArray(o.attachments)?o.attachments:[],p=Array.isArray(o.workspaceFiles)?o.workspaceFiles:[],w=Array.isArray(a.schedules)?a.schedules:[],C=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),R=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",O=f.workflowRunId?Dt.get(f.workflowRunId):void 0,V=Array.isArray(O?.executions)?O.executions:[],Q=(V.find(de=>de.stepId===O?.run?.currentStepId)||V[V.length-1])?.stepKind,F=C&&(O?.run?.status==="WaitingVerify"||g?.kind==="WaitingTest"||Q==="Verify"),y=C&&(R||F||O?.run?.status==="WaitingApproval"||Q==="Deliver"||Q==="Approval"||f.status==="Running"&&!f.sessionId),h=y?void 0:r,x=y?!1:u,q=y&&g&&(g.kind==="SuspectedStale"||g.kind==="SessionNotFound")?void 0:g,v=[];if(["Done","Cancelled"].includes(f.status)||v.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),f.status==="Draft"&&v.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),f.status==="Queued"){let de=B.filter(me=>me.status!=="Done"&&me.status!=="Cancelled"),T=de.length>0,Y=T?`前置依赖 ${de.map(me=>`#${me.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";v.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${T?"disabled":""} title="${s(Y)}">▶ 立即开始执行</button>`)}f.status==="Waiting"&&!R&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!C&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&v.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!C&&f.status==="PlanReady"&&v.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!C&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&v.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!C&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&v.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let $=!y&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,A=h==="NotFound";if(!y&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&(x||$||A)&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),f.status==="Failed"||f.status==="Cancelled")if(C&&f.workflowRunId){let de=ys.get(f.id)||"ResumeFailedStep";v.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${de==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${de==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else v.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');C&&!["Done","Cancelled"].includes(f.status)&&v.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),v.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),v.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let W=L.length>0;f.isArchived?(v.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),W&&v.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${L.length})</button>`)):(v.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),W&&v.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${L.length})</button>`));let P=[];f.isArchived&&P.push(`<div class="banner banner-warn">📦 该工单已于 ${Qe(f.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),m&&P.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let N=w.filter(de=>de.hasOverlapWarning&&de.lastTaskId===f.id);for(let de of N)P.push(`<div class="banner banner-err">⚠ ${s(de.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${de.name}」创建新工单。`)}</div>`);$?P.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):A?P.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):x&&P.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),o.unreadMessageCount>0&&!d&&P.push(`<div class="banner banner-warn">✉ 当前有 ${o.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let H=a.activeMerge&&a.activeMerge.taskId===f.id?a.activeMerge:null,X=f.status==="MergeQueued"||H?xa(H,a.mergeQueueEntry):"",se=Ma(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${v.join("")}</div>
    ${P.join("")}
    ${X}
    ${se}
  `,Xn(e,t,n,a,i);let U=b.length?b.map(de=>`<span class="tag tag-custom" style="border-color:${s(de.color)};color:${s(de.color)};">${s(de.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',J=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">↑ #${o.parentTask.id} [${s(ft[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',te=f.status==="Waiting"?R?`
          <div class="kv-k">审批等待</div>
          <div>
            <strong>工作流人工审批关卡</strong>（<code>${s(f.waitReason||"WorkflowApproval")}</code>）
          </div>
        `:`
          <div class="kv-k">协作等待</div>
          <div>
            目标：${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(de=>`#${de}`).join(", "):"等待信箱消息"}（${s(f.waitMode||"All")}）<br/>
            倒计时：<strong>${s(ls(f.waitTimeoutAtUtc))}</strong>（监听：${d?"在线":"离线"}）
            ${f.waitReason?`<br/>原因：${s(f.waitReason)}`:""}
          </div>
        `:"",ne=f.scheduledTaskId?w.find(de=>de.id===f.scheduledTaskId):null,ie=f.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(ne?`${ne.name} (#${ne.id})`:`定时任务 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(f.scheduledIssueKey)}</span>`:""}
        ${Mr(ne)}
      </div>
    `:"",ye=f.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${l?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",fe=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),ee=fe.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${fe.length} 个会话（归档时将一并归档）：${fe.map(de=>`<code>${s(de)}</code>`).join("、")}</div>`:"",pe=$r(K),Z=o.storageDirPath||"",le=["Done","Cancelled"].includes(f.status),re=!le&&!f.isArchived,ue=f.walkthroughDocPath?p.find(de=>de.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):p.find(de=>de.role==="walkthrough"),ae=f.planDocPath?p.find(de=>de.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):p.find(de=>de.role==="plan"),ve=o.governance,Te=L.some(de=>de.status!=="Cancelled"),xe=ve?.parentAuditRoundCount??0,Me=ve?.latestParentAuditVerdict==="Passed"&&!ve?.parentAuditStale,Fe=ve?.latestParentAuditReportPath||null,mt=Te&&!!(ve?.requireParentAuditRound||xe>0)?`
      <div class="section">
        <div class="wt-banner-card ${Me?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Me?`✅ 父单独立审计已达成共识（第 ${xe} 轮）`:xe>0?ve?.parentAuditStale?`⚠️ 第 ${xe} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${xe} 轮独立审计未达成共识（${s(ve?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ve?.latestParentAuditorId?`最新审查：${s(ve.latestParentAuditorId)}${Fe?` · ${s(Fe)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Fe?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!le&&!f.isArchived&&!Me?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",yt=f.requireWalkthrough||ue?`
      <div class="section">
        <div class="wt-banner-card ${ue?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${ue?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ue?`${s(ue.relativePath)} · ${(ue.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(Qe(ue.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${ue?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${re?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${ue?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Be=p.filter(de=>!de.isImage),xt=Be.length>0?`
      <div class="ws-file-list">
        ${Be.map(de=>{let T=de.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':de.role==="plan"?'<span class="tag tag-warn">方案</span>':de.isMarkdown?'<span class="tag">MD</span>':de.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Y=de.sizeBytes<1024?`${de.sizeBytes} B`:`${(de.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(de.relativePath)}" data-ws-istext="${de.isText?"1":"0"}" title="${s(de.storagePath)}">
                ${T}
                <span class="ws-file-path">${s(de.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Y}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${de.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(de.relativePath)}">📖 阅读</button>`:""}
                ${de.isText&&re?`<button type="button" class="btn btn-xs" data-ws-edit="${s(de.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(de.relativePath)}" title="下载">⬇</button>
                ${re?`<button type="button" class="btn btn-xs" data-ws-delete="${s(de.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",He=_.filter(de=>de.isImage),Oe=p.filter(de=>de.isImage&&!He.some(T=>T.id===de.attachmentId)),tt=_.filter(de=>!de.isImage&&!p.some(T=>T.attachmentId===de.id)),Je=[...He,...tt],at=Je.length>0?Os(Je,t,{canDelete:re}):"",he=Oe.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Oe.map(de=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(de.relativePath)}" title="${s(de.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${s(de.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(de.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(de.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(de.relativePath)}">⬇</button>
              ${re?`<button type="button" class="btn btn-xs" data-ws-delete="${s(de.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",ce=Math.max(p.length,_.length),$e=ce===0?`<div class="text-muted" style="font-size:12px;">${re?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Ee=f.contextRefs||[],We=f.excludedScopes||[],ze=f.changedFiles||[],j=o.parentContext,z=!!j?.sharedContextDocRelativePath||Ee.length>0||We.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${j?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${j.parentTaskId}/${s(j.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${j?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${j.parentTaskId} / ${s(j.sharedContextDocRelativePath)}${j.sharedContextTotalBytes?` <span class="text-muted">（${(j.sharedContextTotalBytes/1024).toFixed(1)} KB${j.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${Ee.length>0?`<div class="kv-k">代码锚点（${Ee.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Ee.map(de=>s(de)).join(`
`)}</div>`:""}
          ${We.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${We.map(de=>`<span class="tag">${s(de)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",oe=ze.length>0?`<div class="kv-k">实际改动文件（${ze.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${ze.map(de=>s(de)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${yt}
    ${mt}
    <div class="section">
      <h3>需求描述</h3>
      <div class="desc-box">${s(f.description||"（无详细描述）")}</div>
    </div>
    ${z}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${ce}）</h3>
        <div class="action-bar">
          ${ae?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${re?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${Z?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(Z)}">📁 ${s(Z)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${xt}
      <div id="detailTaskAttGallery">${at}</div>
      ${he}
      ${$e}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${U}</div>
        <div class="kv-k">所属父单</div><div>${J}</div>
        ${ie}
        <div class="kv-k">模式 / 交付</div><div>${f.executionMode==="PlanOnly"?"仅制定方案":f.executionMode==="ExternalSession"?"绑定现有会话":f.executionMode==="Workflow"?`工作流编排（${s(Ut(f.workflowId)||f.workflowId||"默认")}）`:"自动开发"} · ${f.autoMerge?"验证合入主干":"仅分支交付"} · P${f.priority} · ${f.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}</div>
        <div class="kv-k">环境 / 模型</div><div>${s(f.adapterName)} / <strong>${s(f.model)}</strong>${kr(f.modelSource)} · 验证：${s(f.verifyPreset)}</div>
        <div class="kv-k">派发方式</div><div>${f.dispatchMode==="WakeBoundSession"?`唤醒原会话（${c?"在线":"离线"}）`:"新开会话"}</div>
        ${ye}
        ${te}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(f.sessionTitle||"-")}${h?` [${s(h)}]`:""}${xr(q)}<br/>
          ${q?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(Qe(q.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ee}
        </div>
        <div class="kv-k">分支 / 目录</div><div class="mono">${s(f.branchName||"-")}<br/>${s(f.worktreePath||"-")}</div>
        <div class="kv-k">合入 / 交付</div>
        <div class="mono">
          ${f.mergedCommitHash?`主干：${s(f.mergedCommitHash)}`:f.deliveredBranchHash?`分支：${s(f.deliveredBranchHash)}`:"-"}
        </div>
        ${f.planSummary?`<div class="kv-k">方案摘要</div><div class="desc-box">${s(f.planSummary)}${f.planDocPath?`
${s(f.planDocPath)}`:""}</div>`:""}
        ${f.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${s(f.walkthroughDocPath)}</div>`:""}
        ${f.completionSummary?`<div class="kv-k">交付摘要</div><div class="desc-box">${s(f.completionSummary)}</div>`:""}
        ${oe}
        ${f.lastError?`<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${s(f.lastError)}</div>`:""}
      </div>
    </div>
    ${pe}
  `,document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${k.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=k.some(de=>!de.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let be=document.getElementById("detailMsgList"),De=[];be.innerHTML=k.length>0?k.map(de=>{let T=de.senderRole==="User"?"用户":de.fromTaskId?`工单 #${de.fromTaskId}`:de.senderRole,Y=de.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':de.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',me=de.attachments||[];me.length>0&&De.push(...me);let ke=me.length>0?`<div class="msg-attachments">${Os(me,t,{canDelete:!1,compact:!0})}</div>`:"",Le=de.content?`<div class="msg-body">${s(de.content)}</div>`:me.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${de.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(T)}</strong> · <span class="tag">${s(fa[de.kind]||de.kind)}</span> ${Y}</span>
              <span class="text-muted">${Qe(de.createdAtUtc)}</span>
            </div>
            ${Le}
            ${ke}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',De.length>0&&In(be,De,t);let Ke=new Map(a.allTasksById);for(let de of L)Ke.set(de.id,de);let Ye=L.filter(de=>!de.isArchived),ot=L.filter(de=>de.isArchived),Se=o.subtaskProgress||cs(L),_e=us(Se,"detail"),Ue=de=>{if(de.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let T=va(de,Ke),Y=T.hasInternalDeps&&T.waveCount>1,me=new Map;for(let Pe of T.nodes)me.set(Pe.waveIndex,(me.get(Pe.waveIndex)||0)+1);let ke=-1,Le=[];T.hasCycle&&Le.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let Pe of T.nodes){if(Y&&Pe.waveIndex!==ke){ke=Pe.waveIndex;let lt=me.get(Pe.waveIndex)||1,Lt=Pe.inCycle?"依赖环兜底":`第 ${Pe.waveIndex+1} 批${lt>1?` · 可并行 ×${lt}`:""}`;Le.push(`<div class="wave-group-head"><span class="wave-pill">${s(Lt)}</span></div>`)}let je=Pe.task,Tt=[...Pe.inSiblingDeps.map(lt=>La(lt,Ke,!1)),...Pe.externalDeps.map(lt=>La(lt,Ke,!0))].join("");Le.push(`
        <div class="subtask-row" data-jump-task="${je.id}">
          <span class="task-key task-key-sm">#${je.id}</span>
          <span class="status-badge st-${s(je.status)}">${s(ft[je.status]||je.status)}</span>
          <span style="flex:1;min-width:120px;">${s(je.title)}</span>
          ${Tt}
          ${je.mergedCommitHash?`<span class="tag tag-hash">${s(qt(je.mergedCommitHash))}</span>`:""}
          ${!je.mergedCommitHash&&je.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(qt(je.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Le.join("")},it=Qn.has(f.id),et=ot.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${ot.length})</span>
        <span>${it?"▾":"▸"}</span>
      </button>
      ${it?`<div class="stack-sm">${Ue(ot)}</div>`:""}
    `:"",bt=B.length?B.map(de=>`
        <div class="subtask-row" data-jump-task="${de.taskId}">
          <span class="task-key task-key-sm">#${de.taskId}</span>
          <span class="status-badge st-${s(de.status)}">${s(ft[de.status]||de.status)}</span>
          <span>${s(de.title)}</span>
          ${de.mergedCommitHash?`<span class="tag tag-hash">${s(qt(de.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',Et=S.length?S.map(de=>`<button type="button" class="link-chip" data-jump-task="${de.id}">#${de.id} ${s(de.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${Ye.length}${ot.length>0?` · 已归档 ${ot.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${_e}
      <div class="stack-sm">${Ue(Ye)}</div>
      ${et}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${bt}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${Et}</div>
    </div>
  `;let Ie=f.status!=="Done"&&f.status!=="Cancelled",zt=document.getElementById("detailSlotCancel");Ie&&!zt.querySelector("#actCancel")?zt.innerHTML=`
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
    `:Ie||(zt.innerHTML="");let Hn=D.slice().reverse().map(de=>`
    <div class="event-item">
      <div class="event-time">${Qe(de.createdAtUtc)} · ${s(de.kind)}</div>
      <div>${s(de.message)}</div>
      ${de.detail?`<pre class="event-detail">${s(de.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${D.length} 条）</h3>
      <div>${Hn}</div>
    </div>
  `,Tr(f,i,t,n,e,a),Pr(e,t,n,a,i)}function kr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function La(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"✓":n?"↗":"⏳";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${ft[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function $r(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let c=new Date(r.startedAtUtc).getTime(),d=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(d-c)/1e3)}}),a=n.reduce((r,c)=>r+c.sec,0)||1,i=n.map(({span:r,sec:c})=>{let d=c/a*100,l=$n[r.status]||"#64748b",m=`${ft[r.status]||r.status}（第${r.attempt}次）：${dt(c)}`;return`<div style="width:${d.toFixed(2)}%;background:${l};height:100%;" title="${s(m)}"></div>`}).join(""),o=n.map(({span:r,sec:c})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${$n[r.status]||"#64748b"};margin-right:5px;"></i>${s(ft[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Qe(r.startedAtUtc)} → ${r.endedAtUtc?Qe(r.endedAtUtc):"进行中"}</span>
      <strong class="mono">${dt(c)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${dt(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function Fa(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',i=n.length>0?n.map(o=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(o.shortHash)}</span>
          <span>${s(o.subject)}</span>
          <span class="text-muted">${s(o.author)} · ${Qe(o.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${i}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Sr(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let B=document.getElementById("commitInspectArea");B.textContent="正在读取 Git 提交信息...";try{let S=await t.inspectCommits(e),D=Fa(S);hs.set(e,S),B.innerHTML=D}catch(S){B.innerHTML=`<div class="banner banner-err">${s(S.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),c=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),l=document.getElementById("msgAddFileBtn"),m=document.getElementById("msgAttImageInput"),u=document.getElementById("msgAttFileInput"),g=()=>Bn.get(e)||[],f=()=>{if(!r)return;let B=g();r.classList.toggle("hidden",B.length===0&&Gt===0);let S=Gt>0?`<span class="tag tag-wait">⏳ 正在上传 ${Gt} 个附件...</span>`:"";r.innerHTML=ds(B,t)+S,In(r,B,t,{onRemovePending:async D=>{let k=g().filter(b=>b.id!==D.id);Bn.set(e,k),f(),await t.deleteAttachment(D.id).catch(()=>{})}})},L=async B=>{if(B.length!==0){Gt+=B.length,f();try{let S=g(),D=await jn(B,t,{maxCount:10,currentCount:S.length});D.length>0&&(Bn.set(e,[...S,...D]),M(`已附加 ${D.length} 个文件，点击发送即可发出`))}catch(S){M(`附件上传失败：${S.message}`)}finally{Gt=Math.max(0,Gt-B.length),f()}}};f(),d&&m&&(d.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let B=m.files?Array.from(m.files):[];B.length>0&&L(B)}),l&&u&&(l.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let B=u.files?Array.from(u.files):[];B.length>0&&L(B)}),o&&on(o,B=>{L(B)}),c&&c.addEventListener("paste",B=>{let S=Mn(B.clipboardData);S.length>0&&(B.preventDefault(),L(S))}),i&&(i.onsubmit=B=>{B.preventDefault(),(async()=>{try{if(Gt>0){M("请等待附件上传完成后再发送");return}let S=document.getElementById("msgKind").value,D=document.getElementById("msgContent"),k=D.value.trim(),b=g();if(!k&&b.length===0){M("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,k,S,b.map(K=>K.id)),D.value="",Bn.delete(e),f(),M(b.length>0?`已发送消息（含 ${b.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(S){M(`发送失败：${S.message}`)}})()})}function Tr(e,t,n,a,i,o){let r=(h,x)=>{let q=document.getElementById(h);q&&(q.onclick=()=>{x().catch(v=>M(v.message))})},c=document.getElementById("actEdit");c&&(c.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),l=document.getElementById("detailTaskAttGallery"),m=i.detail.attachments||[];l&&m.length>0&&In(l,m,n,{onDelete:async h=>{await n.deleteAttachment(h.id),M(`已移除附件：${h.fileName}`),await a.onRefresh()}});let g=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=i.detail.workspaceFiles||[],L=e.walkthroughDocPath?f.find(h=>h.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(h=>h.role==="walkthrough"),B=e.planDocPath?f.find(h=>h.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(h=>h.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(h=>{h.onclick=()=>{let x=h.dataset.openTestLog;x&&a.onOpenTestLogFile(x)}});let S=document.getElementById("detailOpenTaskLogsBtn");S&&(S.onclick=()=>a.onOpenTaskLogs(e.id));let D=async()=>{let h=await n.openTaskStorageFolder(e.id);M(h.message||`已打开工单 #${e.id} 文件空间`)};r("actOpenStorageDir",D),r("detailOpenStorageDirBtn",D);let k=document.getElementById("detailCopyStorageDirBtn");k&&i.detail.storageDirPath&&(k.onclick=()=>gt(i.detail.storageDirPath,"已复制工单存储空间目录"));let b=document.getElementById("detailReadWalkthroughBtn");b&&L&&(b.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L.relativePath,mode:"preview",readOnly:!g,onSaved:a.onRefresh}));let K=document.getElementById("detailEditWalkthroughBtn");K&&(K.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let _=i.detail.governance?.latestParentAuditReportPath||null,p=document.getElementById("detailReadParentAuditBtn");p&&_&&(p.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:_,mode:"preview",readOnly:!0}));let w=document.getElementById("detailApproveParentAuditBtn");w&&(w.onclick=()=>{(async()=>{if(await Ze(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){w.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),M(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(x){M(`记录父单审计失败：${x.message}`),w.disabled=!1}}})()});let C=document.getElementById("detailReadPlanBtn");C&&B&&(C.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B.relativePath,mode:"preview",readOnly:!g,onSaved:a.onRefresh}));let R=document.getElementById("detailReadParentContextBtn"),O=i.detail.parentContext;R&&O?.sharedContextDocRelativePath&&(R.onclick=()=>a.onOpenDocument({taskId:O.parentTaskId,taskTitle:O.parentTitle,relativePath:O.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let V=document.getElementById("detailNewDocBtn");if(V&&(V.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(h=>{h.onclick=()=>{let x=h.dataset.wsOpen||"",q=h.dataset.wsIstext==="1";x&&(q?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:x,mode:"preview",readOnly:!g,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,x).catch(v=>M(`下载失败：${v.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(h=>{h.onclick=()=>{let x=h.dataset.wsPreview||"";x&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:x,mode:"preview",readOnly:!g,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(h=>{h.onclick=()=>{let x=h.dataset.wsEdit||"";x&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:x,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(h=>{h.onclick=()=>{let x=h.dataset.wsOpenImg||"",q=f.find(v=>v.relativePath===x);!x||!q||n.getTaskFileUrl(e.id,x,q.mimeType).then(v=>{let $={id:q.attachmentId||`file:${e.id}:${x}`,taskId:e.id,ownerKind:"Task",fileName:q.fileName,mimeType:q.mimeType,sizeBytes:q.sizeBytes,isImage:!0,storagePath:q.storagePath,relativePath:q.relativePath,createdAtUtc:q.updatedAtUtc,downloadUrl:v};Vn($,n,v)}).catch(v=>M(`预览图片失败：${v.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(h=>{h.onclick=()=>{let x=h.dataset.wsDownload||"";x&&n.downloadTaskFile(e.id,x).catch(q=>M(`下载失败：${q.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(h=>{h.onclick=()=>{let x=h.dataset.wsDelete||"";x&&n.deleteTaskFile(e.id,x).then(()=>(M(`已删除文件：${x}`),a.onRefresh())).catch(q=>M(`删除失败：${q.message}`))}})),g&&d){let h=async A=>{if(A.length!==0)try{let E=await jn(A,n,{taskId:e.id,maxCount:50,currentCount:m.length});E.length>0&&(M(`已为工单 #${e.id} 添加 ${E.length} 个附件`),await a.onRefresh())}catch(E){M(`上传附件失败：${E.message}`)}};on(d,A=>{h(A)});let x=document.getElementById("detailAddImgBtn"),q=document.getElementById("detailAddFileBtn"),v=document.getElementById("detailAttImgInput"),$=document.getElementById("detailAttFileInput");x&&v&&(x.onclick=()=>{v.value="",v.click()},v.onchange=()=>{let A=v.files?Array.from(v.files):[];A.length>0&&h(A)}),q&&$&&(q.onclick=()=>{$.value="",$.click()},$.onchange=()=>{let A=$.files?Array.from($.files):[];A.length>0&&h(A)})}let I=document.getElementById("actCreateSub");I&&(I.onclick=()=>a.onCreateSubtask(e.id));let Q=document.getElementById("copySessionBtn");Q&&(Q.onclick=()=>gt(t,"已复制会话标识"));let F=document.getElementById("toggleArchivedSubsBtn");F&&(F.onclick=()=>{Qn.has(e.id)?Qn.delete(e.id):Qn.add(e.id),qs(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(h=>{h.onclick=()=>a.onSelectTask(Number(h.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(h=>{h.onclick=x=>{x.stopPropagation(),a.onSelectTask(Number(h.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),M(`工单 #${e.id} 已发布`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),M(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),M(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),M(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),M(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}),r("actMerge",async()=>{let h=await n.submitForMerge(e.id,"人工手动触发交付",!0);h?.blockedByMissingTestVerification||h?.blockedByUnreadMessages?M(String(h.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):M(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),M(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let y=document.getElementById("wfRetryMode");y&&(y.onchange=()=>{ys.set(e.id,y.value)}),r("actRetry",async()=>{let h=y?.value||ys.get(e.id);await n.retryTask(e.id,h),M(`工单 #${e.id} 已重新激活${h?` (${h})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await Ze(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),M(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),M(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),r("actArchive",async()=>{let h=await n.archiveTask(e.id,!0,!1);M(h.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let h=await n.archiveTask(e.id,!0,!0);M(h.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let h=await n.archiveTask(e.id,!1,!1);M(h.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let h=await n.archiveTask(e.id,!1,!0);M(h.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),r("actCancel",async()=>{let h=document.getElementById("cancelPolicy").value,x=document.getElementById("cancelCleanWt").checked,q=await n.cancelTask(e.id,h,x),v=Array.isArray(q?.cancelled)?q.cancelled.length:Array.isArray(q?.cancelledIds)?q.cancelledIds.length:1;M(v>1?`工单 #${e.id} 及关联的 ${v-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),M("已全部标为已确认"),await a.onRefresh()})}function xr(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Mr(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=On(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` · ${Qe(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">健康跳过 ${e.healthySkipCount||0} 次</span>
        </span>
        <span class="text-muted">最近检查${s(i||"：-")}</span>
      </div>
      ${o}
    </div>
  `}function Na(e){switch(e){case"Completed":case"Done":return{icon:"✓",cls:"is-done",label:"已完成"};case"Running":return{icon:"●",cls:"is-running",label:"执行中"};case"WaitingApproval":return{icon:"⏳",cls:"is-approval",label:"待审批"};case"Failed":return{icon:"✕",cls:"is-failed",label:"失败"};case"Cancelled":return{icon:"⊘",cls:"is-cancelled",label:"已中止"};default:return{icon:"○",cls:"is-pending",label:"待执行"}}}function Ir(e,t,n){let a=n?.preview,i=Array.isArray(t?.executions)?t.executions:[],o=new Map;for(let m of i)o.set(m.stepId,m);let r=[];if(a?.nodes?.length)for(let m of a.nodes)r.push({id:m.id,label:m.label||m.id,kind:m.kind||"step"});else{let m=new Set;for(let u of i)m.has(u.stepId)||(m.add(u.stepId),r.push({id:u.stepId,label:u.stepId,kind:u.stepKind}));t?.run?.currentStepId&&!m.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let c=t?.run?.currentStepId||"",d=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((m,u)=>{let g=o.get(m.id),f=c===m.id,L=g?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?L="WaitingApproval":f&&(d==="Running"||d==="WaitingVerify"||e.status==="Running")&&(!g||g.status==="Pending"||g.status==="Running")&&(L="Running");let B=Na(L),S=g&&(g.globalAttempt>1||g.loopIteration>0)?`<span class="wf-step-iter">#${g.globalAttempt}${g.loopIteration>0?`/L${g.loopIteration}`:""}</span>`:"";return`
      ${u>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${B.cls}${f?" is-current":""}" title="${s(`${m.id} (${m.kind}) · ${B.label}`)}">
        <span class="wf-step-icon">${B.icon}</span>
        <span class="wf-step-name">${s(m.label)}</span>
        <span class="wf-step-kind">${s(m.kind)}</span>
        ${S}
      </div>
    `}).join("")}</div>`}function Er(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],i=Array.isArray(e.executions)?e.executions:[],o=n.map(([c,d])=>{let l=a.find(u=>u.loopKey===c||u.subflowDomainId===c||u.stepId===c),m=l?` / ${l.maxIterations} (超限→${l.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(c)}">🔁 ${s(c)}: ${d}${s(m)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(c=>{let d=Na(c.status),l=c.transitionEdgeKind?`边:${c.transitionEdgeKind}`:"",m=c.verdict?`结论:${c.verdict}`:"",u=c.nextStepId?`→ ${c.nextStepId}`:"",g=c.loopIteration>0?`循环#${c.loopIteration}`:`第${c.globalAttempt}次`,f=c.error||c.summary||"",L=c.endedAtUtc?dt(Math.max(0,(new Date(c.endedAtUtc).getTime()-new Date(c.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${d.cls}">${d.icon} ${s(c.stepId)}</span>
        <span class="tag">${s(c.stepKind)}</span>
        <span class="tag">${s(g)}</span>
        ${l?`<span class="tag tag-plan">${s(l)}</span>`:""}
        ${m?`<span class="tag">${s(m)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(L)}</span>
        ${f?`<div class="wf-exec-note">${s(f)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${o.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${r?`<div class="wf-exec-list">${r}</div>`:""}
    </div>
  `}function Xn(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){o.innerHTML="",delete o.dataset.wfSig;return}let d=r.workflowRunId||"",l=d?Dt.get(d):void 0,m=Array.isArray(l?.executions)?l.executions:[],u=r.workflowId?vs.get(r.workflowId):void 0,g=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",f=d?mn(d,l):"",B=(f?Qt.get(f):void 0)||l?.pendingApproval||null,S=f?Yt.get(f):void 0,D=l?.maxTotalSteps||u?.preview?.maxTotalSteps||50,k=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:d,runStatus:l?.run?.status,currentStepId:l?.run?.currentStepId,currentExecutionId:l?.run?.currentExecutionId,totalSteps:l?.run?.totalStepsExecuted,maxSteps:D,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:B?.stepId,approvalNonce:B?.approvalNonce||"",requireNoteOnReject:!!B?.requireNoteOnReject,approvalErr:S,viewMode:gs});if(o.dataset.wfSig===k)return;let b=document.getElementById("wfApprovalNote");b&&d&&Gn.set(d,b.value),Aa(),o.dataset.wfSig=k;let K="";if(g&&d){let R=B?.approvalNonce||"",O=B?.prompt||r.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",V=Gn.get(d)||"";K=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(B?.stepId||l?.run?.currentStepId||"approval")}</span>
            ${B?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(O)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${B?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(V)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${R?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":S?`获取审批凭证失败：${s(S)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${R?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${R?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${R?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let _=l?.run?.totalStepsExecuted??0,p=l?.run?.status||(r.workflowRunId?"加载中…":"待启动"),w=!!u?.preview?.nodes?.length,C=w&&gs==="graph";if(o.innerHTML=`
    ${K}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(r.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(p)}</strong>
            · 步数 ${_}/${D}
            ${l?.run?.currentStepId?` · 当前 <code>${s(l.run.currentStepId)}</code>`:""}
          </span>
          ${w?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${C?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${C?'<div id="detailWfGraphHost"></div>':Ir(r,l,u)}
      ${Er(l,u)}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{gs=gs==="graph"?"strip":"graph",delete o.dataset.wfSig,Xn(e,t,n,a,i)}),C&&u?.preview){let R=document.getElementById("detailWfGraphHost");R&&(Yn=Pn(R,{mode:"runtime",direction:"LR",readOnly:!0}),Yn.render(pn(u.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:l?.run,executions:m,currentPrompt:l?.currentPrompt,isApprovalWait:g,onOpenArtifact:O=>{n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:O,mode:"preview"})}}}))}if(g&&d){let R=document.getElementById("wfApprovalNote");R&&(R.oninput=()=>{Gn.set(d,R.value)});let O=()=>{Jn(d);let y=mn(d,Dt.get(d));t.getWorkflowApproval(d).then(h=>{Qt.set(y,h),Yt.delete(y);try{Xn(e,t,n,a,i)}catch(x){M(`刷新工作流视图失败：${x.message}`)}}).catch(h=>{Yt.set(y,h.message);try{Xn(e,t,n,a,i)}catch{}})},V=document.getElementById("actWfRefreshApproval");V&&(V.onclick=O);let I=async y=>{let h=document.getElementById("actWfApprove"),x=document.getElementById("actWfReject");try{let q=Dt.get(d),v=mn(d,q),$=Qt.get(v)||q?.pendingApproval,A=$?.approvalNonce;if(!A){M("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let E=document.getElementById("wfApprovalNote"),W=E?.value.trim()||void 0;if(!y&&$?.requireNoteOnReject&&!W){M("该审批步骤要求驳回时必须填写原因说明"),E?.focus();return}h&&(h.disabled=!0),x&&(x.disabled=!0),await t.resolveWorkflowApproval(d,{approved:y,approvalNonce:A,note:W}),Gn.delete(d),Jn(d),Zn.delete(d),M(y?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(q){M(`工作流审批操作失败：${q.message}`),Jn(d),Zn.delete(d),O(),h&&(h.disabled=!1),x&&(x.disabled=!1)}},Q=document.getElementById("actWfApprove");Q&&(Q.onclick=()=>{I(!0)});let F=document.getElementById("actWfReject");F&&(F.onclick=()=>{I(!1)})}}async function Pr(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let c=[];if(o.workflowId&&!vs.has(o.workflowId)){let l=`preview:${o.workflowId}`;Kt.has(l)||(Kt.add(l),c.push(t.validateWorkflow(o.workflowId).then(m=>(vs.set(o.workflowId,m),!0)).catch(()=>!1).finally(()=>{Kt.delete(l)})))}let d=!1;if(o.workflowRunId){let l=o.workflowRunId,m=Dt.get(l),u=Zn.get(l)||0,g=["Done","Cancelled"].includes(o.status);if(!m||!g&&Date.now()-u>3e3){let B=`run:${l}`;Kt.has(B)||(Kt.add(B),Zn.set(l,Date.now()),c.push(t.getWorkflowRun(l).then(S=>{if(!S?.run)return!1;if(Dt.set(l,S),S.run.status!=="WaitingApproval"&&!S.run.waitingApproval)Jn(l);else if(S.pendingApproval?.approvalNonce){let D=mn(l,S);Qt.set(D,S.pendingApproval),Yt.delete(D)}return d=!0,!0}).catch(()=>!1).finally(()=>{Kt.delete(B)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let B=Dt.get(l),S=mn(l,B),D=!!(B?.pendingApproval?.approvalNonce||Qt.get(S)?.approvalNonce),k=`approval:${S}`;!D&&!Kt.has(k)&&(Kt.add(k),c.push(t.getWorkflowApproval(l).then(b=>{let K=mn(l,Dt.get(l));return Qt.set(K,b),Yt.delete(K),!0}).catch(b=>{let K=mn(l,Dt.get(l));return Yt.set(K,b.message),!0}).finally(()=>{Kt.delete(k)})))}else Jn(l)}if(c.length!==0)try{let l=await Promise.all(c);if(rn!==o.id)return;l.some(Boolean)&&(d?qs(e,t,n,a,i):Xn(e,t,n,a,i))}catch(l){M(`同步工作流详情失败：${l.message}`)}}function Oa(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let c of o)if(!(!c||c===".")){if(c===".."){if(r.length===0)return null;r.pop();continue}r.push(c)}return r.length>0?r.join("/"):null}function qa(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function fn(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let c=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${c}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,m=Oa(t,c),u=s(r||""),g=d?` title="${s(d)}"`:"";return m?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(m)}" alt="${u}"${g} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):qa(c)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(c)}" alt="${u}"${g} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[图片: ${u||s(c)}]</span>`),`\0MEDIA${l}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,m=s(r),u=d?` title="${s(d)}"`:"",g=Oa(t,c);return g?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(g)}"${u}>${m}</a>`):qa(c)?i.push(`<a href="${s(c)}" target="_blank" rel="noopener noreferrer"${u}>${m}</a>`):c.startsWith("#")?i.push(`<a href="${s(c)}"${u}>${m}</a>`):i.push(`<span class="md-file-ref"${u}>${m} <span class="text-faint mono">(${s(c)})</span></span>`),`\0MEDIA${l}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function Us(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Ua(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Us(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function bs(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let c=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(c){let m=c[1],u=c[2]||"",g=[];for(o++;o<a.length&&!new RegExp(`^\\s*${m[0]}{${m.length},}\\s*$`).test(a[o]);)g.push(a[o]),o++;o<a.length&&o++;let f=u?`<div class="md-code-head"><span>${s(u)}</span></div>`:"";i.push(`<div class="md-code-block">${f}<pre><code>${s(g.join(`
`))}</code></pre></div>`);continue}let d=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let m=d[1].length;i.push(`<h${m}>${fn(d[2],n)}</h${m}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let m=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)m.push(a[o].replace(/^\s*>\s?/,"")),o++;let u=m[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(u){let g=u[1].toUpperCase(),f={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},L=[u[2],...m.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${g.toLowerCase()}"><div class="md-alert-title">${f[g]||g}</div><div class="md-alert-body">${bs(L,t)}</div></div>`)}else i.push(`<blockquote>${bs(m.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&Ua(a[o+1])){let m=Us(r);o+=2;let u=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)u.push(Us(a[o])),o++;let g=m.map(L=>`<th>${fn(L,n)}</th>`).join(""),f=u.map(L=>`<tr>${m.map((B,S)=>`<td>${fn(L[S]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${g}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let m=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let u=a[o].replace(/^\s*[-*+]\s+/,""),g=u.match(/^\[( |x|X)\]\s+(.*)$/);if(g){let f=g[1].toLowerCase()==="x";m.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${fn(g[2],n)}</span></li>`)}else m.push(`<li>${fn(u,n)}</li>`);o++}i.push(`<ul>${m.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let m=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let u=a[o].replace(/^\s*\d+\.\s+/,"");m.push(`<li>${fn(u,n)}</li>`),o++}i.push(`<ol>${m.join("")}</ol>`);continue}let l=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&Ua(a[o+1]));)l.push(a[o]),o++;i.push(`<p>${l.map(m=>fn(m,n)).join("<br/>")}</p>`)}return i.join(`
`)}var ws=`# 改动总结（Walkthrough）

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
`,_a=`# 实现方案（Plan）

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
`;function ja(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),c=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),l=document.getElementById("docInsertImgBtn"),m=document.getElementById("docInsertImgInput"),u=document.getElementById("docMarkPlanCb"),g=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),L=document.getElementById("docPreviewPane"),B=document.getElementById("docEditorPane"),S=document.getElementById("docEditorTextarea"),D=document.getElementById("docSaveBtn"),k=document.getElementById("docCopyPathBtn"),b=document.getElementById("docDownloadBtn"),K=document.getElementById("closeDocViewerBtn"),_=0,p="",w=null,C="preview",R=!1,O=!1,V="",I="",Q,F=()=>t.classList.contains("hidden")||R||C!=="edit"?!1:S.value!==I||i.value.trim()!==V,y=async(P,N)=>{if(o)try{let X=((await e.listTaskFiles(P)).files||[]).filter(se=>se.isText||se.isMarkdown);if(o.innerHTML=['<option value="">已有文档快选...</option>',...X.map(se=>`<option value="${s(se.relativePath)}">${s(se.relativePath)}</option>`)].join(""),N&&X.some(se=>se.relativePath.toLowerCase()===N.toLowerCase())){let se=X.find(U=>U.relativePath.toLowerCase()===N.toLowerCase());o.value=se?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">已有文档快选...</option>'}},h=(P,N)=>{P.querySelectorAll("img[data-md-rel-img]").forEach(H=>{let X=H.dataset.mdRelImg||"";X&&e.getTaskFileUrl(N,X).then(se=>{H.src=se,H.style.cursor="zoom-in",H.onclick=()=>{let U={id:`file:${N}:${X}`,ownerKind:"Task",fileName:X.split("/").pop()||X,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:X,createdAtUtc:"",downloadUrl:se};Vn(U,e,se)}}).catch(()=>{H.alt=`[图片未找到: ${X}]`})}),P.querySelectorAll("a[data-md-rel-link]").forEach(H=>{H.onclick=X=>{X.preventDefault();let se=H.dataset.mdRelLink||"";if(!se)return;let U=se.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(U)?E({taskId:N,taskTitle:p,relativePath:se,mode:"preview",readOnly:R,onSaved:Q}):e.downloadTaskFile(N,se).catch(te=>M(`下载失败：${te.message}`))}})},x=()=>{let P=(i.value||w?.relativePath||"").trim(),N=S.value;!P||/\.(md|markdown)$/i.test(P)?(L.innerHTML=N.trim()?`<article class="md-body">${bs(N,{currentRelativePath:P})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',h(L,_)):L.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(P)}</span></div><pre><code>${s(N)}</code></pre></div>`},q=()=>{let P=!R;c.classList.toggle("hidden",!P),D.classList.toggle("hidden",!P||C!=="edit"),d.classList.toggle("hidden",!P||C!=="edit"),l.classList.toggle("hidden",!P||C!=="edit"),f.classList.toggle("hidden",!P||C!=="edit"),r.classList.toggle("active",C==="preview"),c.classList.toggle("active",C==="edit"),i.readOnly=!P||!O&&C==="preview",C==="preview"?(L.classList.remove("hidden"),B.classList.add("hidden"),x()):(L.classList.add("hidden"),B.classList.remove("hidden"),S.focus())},v=P=>{let N=S.selectionStart??S.value.length,H=S.selectionEnd??S.value.length,X=S.value.slice(0,N),se=S.value.slice(H);S.value=`${X}${P}${se}`;let U=N+P.length;S.selectionStart=U,S.selectionEnd=U,S.focus()},$=async P=>{if(!_||R||P.length===0)return;let N=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let H of P)try{let X=(H.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),se=N?`${N}/assets/${X}`:`assets/${X}`,U=await e.uploadAttachment(H,{taskId:_,relativePath:se,overwrite:!0}),J=U.relativePath||se,te=N&&J.startsWith(`${N}/`)?`./${J.slice(N.length+1)}`:`./${J}`,ne=U.isImage?`
![${U.fileName}](${te})
`:`
[${U.fileName}](${te})
`;v(ne),M(`已写入工单空间并插入相对路径：${J}`)}catch(X){M(`上传资源失败：${X.message}`)}},A=async()=>{let P=i.value.trim();if(!P){M("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),i.focus();return}D.disabled=!0;try{let N=await e.writeTaskTextFile(_,P,{content:S.value,markAsPlan:u.checked,markAsWalkthrough:g.checked});w=N.file,O=!1,i.value=N.file.relativePath,V=N.file.relativePath,I=S.value,a.textContent=N.file.storagePath,M(`已保存 ${N.file.relativePath}`),y(_,N.file.relativePath),Q&&await Q(),C="preview",q()}catch(N){M(`保存文档失败：${N.message}`)}finally{D.disabled=!1}},E=async P=>{try{if(_=P.taskId,p=P.taskTitle,R=!!P.readOnly,Q=P.onSaved,w=null,n.textContent=`工单 #${P.taskId} 文档工作台 · ${P.taskTitle}`,u.checked=!!P.defaultMarkAsPlan,g.checked=!!P.defaultMarkAsWalkthrough,y(P.taskId,P.relativePath),P.relativePath){i.value=P.relativePath,a.textContent="加载中...",L.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',qe("docViewerModal");try{let N=await e.readTaskTextFile(P.taskId,P.relativePath);if(!N?.file)throw new Error("文档元数据缺失");w=N.file,O=!1,i.value=N.file.relativePath,a.textContent=N.file.storagePath,S.value=N.content??"",V=N.file.relativePath,I=N.content??"",u.checked=P.defaultMarkAsPlan||N.file.role==="plan",g.checked=P.defaultMarkAsWalkthrough||N.file.role==="walkthrough",C=R?"preview":P.mode||"preview"}catch(N){!R&&P.mode==="edit"?(O=!0,S.value=P.initialTemplate==="walkthrough"?ws:P.initialTemplate==="plan"?_a:"",V=i.value.trim(),I=S.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",C="edit"):(L.innerHTML=`<div class="banner banner-err">读取文档失败：${s(N.message)}</div>`,C="preview")}}else O=!0,i.value=P.initialTemplate==="walkthrough"?"walkthrough.md":P.initialTemplate==="plan"?"plan.md":"docs/notes.md",S.value=P.initialTemplate==="walkthrough"?ws:P.initialTemplate==="plan"?_a:`# 文档标题

`,V=i.value.trim(),I=S.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",C=R?"preview":"edit",qe("docViewerModal");q()}catch(N){M(`打开文档失败：${N.message}`)}},W=()=>{Re("docViewerModal")};return Ve({id:"docViewerModal",onClose:W,hasUnsavedChanges:F,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),o&&(o.onchange=()=>{let P=o.value;if(!(!P||!_)){if(F()){M("当前文档有未保存修改，请先保存后再切换文件"),o.value=w?.relativePath||"";return}E({taskId:_,taskTitle:p,relativePath:P,mode:"preview",readOnly:R,onSaved:Q})}}),r.onclick=()=>{C="preview",q()},c.onclick=()=>{R||(C="edit",q())},d.onclick=()=>{S.value.trim()&&!S.value.includes("## 一、核心结论")?v(`

${ws}`):S.value.trim()||(S.value=ws),g.checked=!0,i.value.trim()||(i.value="walkthrough.md")},l.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let P=m.files?Array.from(m.files):[];P.length>0&&$(P)},on(S,P=>{$(P)}),S.addEventListener("paste",P=>{let N=Mn(P.clipboardData);N.length>0&&(P.preventDefault(),$(N))}),S.addEventListener("keydown",P=>{(P.ctrlKey||P.metaKey)&&P.key.toLowerCase()==="s"&&(P.preventDefault(),!R&&C==="edit"&&A())}),D.onclick=()=>{A()},k.onclick=()=>{let P=w?.storagePath||i.value.trim();P&&gt(P,"已复制文档路径")},b.onclick=()=>{let P=w?.relativePath||i.value.trim();!P||!_||e.downloadTaskFile(_,P).catch(N=>M(`下载失败：${N.message}`))},K.onclick=W,{openDocument:E,close:W}}var Va=null;function za(){Va===null&&(Va=window.setInterval(gn,1e3))}function gn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",c=Number(t.dataset.liveEstMs||0);if(c>0){let d=c/1e3,l=Math.max(0,d-i);i>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${dt(i)} · 高于平时(~${dt(d)})${r}`):l>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${dt(i)} · 约剩 ${dt(l)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${dt(i)} · 即将完成${r}`)}else t.textContent=`${o}${dt(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let c=Math.min(.95,Math.max(.08,(e-r)/a)),d=Math.min(97,Math.max(4,Math.round(i+o*c)));t.style.width=`${d}%`})}function Ka(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),c=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),l=document.getElementById("logAutoRefreshCb"),m=document.getElementById("logRefreshLiveBtn"),u=document.getElementById("logLiveMeta"),g=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),L=document.getElementById("logFileSelect"),B=document.getElementById("logTailLinesSelect"),S=document.getElementById("logRefreshFileBtn"),D=document.getElementById("logCopyPathBtn"),k=document.getElementById("logFileMeta"),b=document.getElementById("logFileContent"),K=document.getElementById("closeLogViewerBtn"),_="live",p=null,w=[],C="",R=()=>{p!==null&&(window.clearInterval(p),p=null)},O=()=>{R(),!t.classList.contains("hidden")&&_==="live"&&l.checked&&(p=window.setInterval(()=>{Q()},3e3))},V=v=>{_=v,n.classList.toggle("active",v==="live"),a.classList.toggle("active",v==="files"),i.classList.toggle("hidden",v!=="live"),o.classList.toggle("hidden",v!=="files"),O()},I=v=>{if(v.length===0){g.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let $=[...v].reverse();g.innerHTML=$.map(A=>{let E=(A.level||"Information").toLowerCase(),W=E==="error"||E==="critical"?"log-lvl-err":E==="warning"?"log-lvl-warn":E==="debug"||E==="trace"?"log-lvl-dbg":"log-lvl-inf",P=(A.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${W}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Qe(A.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(A.level)}</span>
            <span class="mono text-muted" title="${s(A.category)}">${s(P)}</span>
            ${A.taskId?`<span class="tag tag-parent">#${A.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(A.message)}</div>
          ${A.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(A.exception)}</pre></details>`:""}
        </div>
      `}).join("")},Q=async()=>{try{let v=c.value.trim().replace(/^#/,""),$=v&&/^\d+$/.test(v)?Number(v):void 0,A=await e.queryLogs({level:r.value||void 0,search:d.value.trim()||void 0,taskId:$,limit:300});u.textContent=`共 ${A.count} 条 · 服务端日志目录：${A.logsDirectory}`,I(A.entries||[])}catch(v){u.textContent=`读取日志失败：${v.message}`}},F=async(v,$)=>{try{let A=f.value||"all",E=await e.listLogFiles(A);if(w=E.files||[],w.length===0){L.innerHTML='<option value="">（暂无日志文件）</option>',k.textContent=`服务端目录：${E.logsDirectory} · 测试日志目录：${E.testLogsDirectory}`,b.textContent="暂无可查看的日志文件。";return}if(L.innerHTML=w.map(W=>{let P=(W.sizeBytes/1024).toFixed(1),N=W.kind==="test"?"[测试]":"[服务]",H=`${W.kind}::${W.fileName}`;return`<option value="${s(H)}">${s(N)} ${s(W.fileName)} (${P} KB)</option>`}).join(""),v&&$){let W=`${v}::${$}`,P=w.find(N=>`${N.kind}::${N.fileName}`.toLowerCase()===W.toLowerCase());P&&(L.value=`${P.kind}::${P.fileName}`)}await y()}catch(A){k.textContent=`加载日志文件列表失败：${A.message}`}},y=async()=>{let v=L.value;if(!v||!v.includes("::"))return;let[$,A]=v.split("::"),E=Number(B.value)||400;b.textContent="正在读取日志...";try{let W=await e.readLogFileTail($==="test"?"test":"server",A,E);C=W.file.fullPath,k.textContent=`${W.file.fullPath} · 共 ${W.totalLines} 行${W.truncated?`（仅展示最后 ${E} 行）`:""}`,b.textContent=W.content||"（日志文件为空）",b.scrollTop=b.scrollHeight}catch(W){b.textContent=`读取日志文件失败：${W.message}`}},h=async v=>{c.value=v?String(v):"",qe("logViewerModal"),V("live"),await Q()},x=async(v,$)=>{f.value=v,qe("logViewerModal"),V("files"),await F(v,$)},q=()=>{R(),Re("logViewerModal")};return Ve({id:"logViewerModal",onClose:q}),n.onclick=()=>{V("live"),Q()},a.onclick=()=>{V("files"),F()},r.onchange=()=>{Q()},m.onclick=()=>{Q()},l.onchange=O,d.addEventListener("keydown",v=>{v.key==="Enter"&&Q()}),c.addEventListener("keydown",v=>{v.key==="Enter"&&Q()}),f.onchange=()=>{F()},L.onchange=()=>{y()},B.onchange=()=>{y()},S.onclick=()=>{y()},D.onclick=()=>{C?gt(C,"已复制日志路径"):M("当前没有选中的日志文件")},K.onclick=q,{openLiveLogs:h,openLogFile:x,close:q}}function Ga(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),c=document.getElementById("maintModelList"),d=document.getElementById("maintModelForm"),l=document.getElementById("maintModelId"),m=document.getElementById("maintModelName"),u=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),L=document.getElementById("cleanAllWorktreesBtn"),B=document.getElementById("cleanDeleteBranches"),S=null,D=[],k=()=>{if(!S)return;let _=i.value||pt(S),p=S.adapters?.find(C=>C.name===_);if(o){let C=!!p?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!C)}let w=S.modelsByAdapter?.[_]||[];c.innerHTML=w.length>0?w.map(C=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(C.displayName)}</strong>
              <span class="tag mono">${s(C.modelId)}</span>
              <span class="tag">${s(C.source)}</span>
              ${C.description?`<span class="task-id">${s(C.description)}</span>`:""}
            </div>
            ${C.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(C.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',c.querySelectorAll("[data-del-model]").forEach(C=>{C.onclick=()=>{let R=C.dataset.delModel;(async()=>{try{await e.deleteModel(_,R),M(`已移除自定义模型 ${R}`),await t()}catch(O){M(`删除失败：${O.message}`)}})()}})},b=()=>{if(D.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}g.innerHTML=D.map((_,p)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(_.worktreePath)}</div>
          <div class="task-id">${s(_.branchName||"(无分支)")} · ${s(_.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${p}">清理</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(_=>{_.onclick=()=>{let p=D[Number(_.dataset.cleanIdx)];p&&(async()=>{try{let w=await e.cleanupOrphanWorktrees([p.worktreePath],B.checked);M(`已清理 ${w.cleaned} 个工作树`),await K()}catch(w){M(`清理失败：${w.message}`)}})()}})},K=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let _=await e.listOrphanWorktrees();D=Array.isArray(_)?_:[],b()}catch(_){g.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(_.message)}</div>`}};return Ve({id:"maintModal",onClose:()=>Re("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Re("maintModal"),i.onchange=k,o&&(o.onclick=()=>{let _=i.value||pt(S);_&&(o.disabled=!0,o.textContent="刷新中...",(async()=>{try{let p=await e.refreshAdapterModels(_);M(`已刷新 ${_} 模型列表（${(p.models||[]).length} 个）`),await t()}catch(p){M(`刷新模型失败：${p.message}`)}finally{o.disabled=!1,o.textContent="刷新模型"}})())}),r&&n&&(r.onclick=()=>{Re("maintModal"),n()}),f.onclick=()=>{K()},L.onclick=()=>{(async()=>{try{let _=await e.cleanupOrphanWorktrees([],B.checked);M(`共清理 ${_.cleaned} 个残留工作树`),await K()}catch(_){M(`批量清理失败：${_.message}`)}})()},d.addEventListener("submit",_=>{_.preventDefault(),(async()=>{try{let p=i.value||pt(S);await e.saveModel(p,l.value.trim(),m.value.trim(),u.value.trim()),d.reset(),M("模型选项已保存"),await t()}catch(p){M(`保存失败：${p.message}`)}})()}),{open(_){S=_;let p=pt(_);i.innerHTML=(_.adapters||[]).map(w=>`<option value="${s(w.name)}" ${w.name===p?"selected":""}>${s(w.displayName||w.name)}</option>`).join(""),k(),qe("maintModal"),K()},refresh(_){S=_,a.classList.contains("hidden")||k()}}}var Br=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Jt=null,Cn=!1,Xt=null,Ln=!1;function Cr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((r,c)=>r-c),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let i=[1,2,3,4,5,6,0],o={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return i.filter(r=>n.includes(r)).map(r=>o[r]).join("、")}function Lr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function $t(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",o=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${i} · ${o}`);let r=Array.isArray(e?.presets)?e.presets:[],c=Array.isArray(e?.rules)?e.rules:[],d=Array.isArray(e?.recentEvents)?e.recentEvents:[],l=Jt&&r.find(I=>I.id===Jt)||null,m=Xt&&c.find(I=>I.id===Xt)||null,u=r.length>0?r.map(I=>{let Q=e.activePresetId===I.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${Q?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(I.name)}</strong>
                ${Q?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${I.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(I.description)}</div>`:""}
              <div class="card-meta">${Lr(I)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(I.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(I.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(I.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',g=new Map(r.map(I=>[I.id,I])),f=c.length>0?c.map(I=>{let Q=g.get(I.presetId),F=I.timeOfDay==="00:00"?"00:00 (午夜/24:00)":I.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${I.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(F)}</span>
                <span class="tag">${s(Cr(I.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(Q?Q.name:I.presetId)}</strong>
                ${I.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(I.name||"")}${I.lastTriggeredAtUtc?` · 上次触发：${Qe(I.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(I.id)}" data-next-enabled="${I.enabled?"0":"1"}">${I.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(I.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(I.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',L=d.length>0?d.slice(0,10).map(I=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${I.triggerSource==="schedule"?"tag-branch":""}">${I.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(I.presetName)}</strong>
            <span class="text-muted"> · ${s(I.summary)}</span>
            ${I.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(I.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Qe(I.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',B=l?.dispatchPaused===!0?"pause":l?.dispatchPaused===!1?"resume":"keep",S=Cn?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${l?`编辑预设：${s(l.name)}`:"新增性能预设"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>预设名称 *</span>
          <input id="perfPresetName" type="text" value="${s(l?.name||"")}" placeholder="如：夜间静音 75% / 白天满负荷" required />
        </label>
        <label class="field">
          <span>派发工单动作</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${B==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${B==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${B==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
          </select>
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>最大 CPU 性能 %（5~100，留空=不变）</span>
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${l?.maxCpuPerformancePercent??""}" placeholder="如 75 或 100" />
        </label>
        <label class="field">
          <span>测试 CPU 核心数（0=满核，留空=不变）</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${l?.testMaxCpuCores??""}" placeholder="如 8 或 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI 会话并发槽（1~32，可选）</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${l?.maxConcurrency??""}" placeholder="留空保持不变" />
        </label>
        <label class="field">
          <span>测试并发数（1~16，可选）</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${l?.maxConcurrentTestRuns??""}" placeholder="留空保持不变" />
        </label>
      </div>
      <label class="field">
        <span>说明备注（可选）</span>
        <input id="perfPresetDesc" type="text" value="${s(l?.description||"")}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  `:"",D=m?.daysOfWeek||[1,2,3,4,5],k=Ln?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${m?`编辑规则：${s(m.name||m.timeOfDay)}`:"新增定时规则"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>触发时间（本地时间，00:00 即午夜 24:00）*</span>
          <input id="perfRuleTime" type="time" value="${s(m?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>应用预设 *</span>
          <select id="perfRulePreset" required>
            ${r.map(I=>`<option value="${s(I.id)}" ${m?.presetId===I.id?"selected":""}>${s(I.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>规则名称（可选，留空自动使用预设名）</span>
        <input id="perfRuleName" type="text" value="${s(m?.name||"")}" placeholder="如：工作日晚上停止派发" />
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
          ${Br.map(I=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${I.value}" ${D.includes(I.value)?"checked":""} />
              <span>${I.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${m?.notifyOnTrigger??!0?"checked":""} />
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
        <span class="tag">当前最大 CPU：${s(i)}</span>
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
      ${u}
      ${S}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${r.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${f}
      ${k}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${L}
    </div>
  `;let b=n.querySelector("#perfPlanGlobalEnabled");b&&(b.onchange=()=>{t.onSetEnabled(b.checked).then(I=>{t.onShowToast(I.enabled?"已启用自动性能计划":"已暂停自动性能计划"),$t(I,t)}).catch(I=>t.onShowToast(`切换失败：${I.message}`))});let K=n.querySelector("#perfApplyTemplateBtn");K&&(K.onclick=async()=>{try{let I=r.length>0||c.length>0,Q=!1;if(I){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;Q=!1}let F=await t.onApplyTemplate(Q);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),$t(F,t)}catch(I){t.onShowToast(`载入模板失败：${I.message}`)}});let _=n.querySelector("#perfAddPresetBtn");_&&(_.onclick=()=>{Jt=null,Cn=!0,$t(e,t)});let p=n.querySelector("#perfCancelPresetFormBtn");p&&(p.onclick=()=>{Jt=null,Cn=!1,$t(e,t)});let w=n.querySelector("#perfPresetForm");w&&(w.onsubmit=async I=>{I.preventDefault();let Q=(n.querySelector("#perfPresetName")?.value||"").trim(),F=(n.querySelector("#perfPresetDesc")?.value||"").trim(),y=n.querySelector("#perfPresetDispatch")?.value||"keep",h=(n.querySelector("#perfPresetCpu")?.value||"").trim(),x=(n.querySelector("#perfPresetCores")?.value||"").trim(),q=(n.querySelector("#perfPresetConc")?.value||"").trim(),v=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),$={id:Jt||"",name:Q,description:F,dispatchPaused:y==="pause"?!0:y==="resume"?!1:null,maxCpuPerformancePercent:h!==""?Number(h):null,testMaxCpuCores:x!==""?Number(x):null,maxConcurrency:q!==""?Number(q):null,maxConcurrentTestRuns:v!==""?Number(v):null};try{let A=await t.onSavePreset($);Jt=null,Cn=!1,t.onShowToast(`已保存性能预设「${Q}」`),$t(A,t)}catch(A){t.onShowToast(`保存预设失败：${A.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(I=>{I.onclick=async()=>{let Q=I.dataset.presetId||"";I.disabled=!0;try{let F=await t.onApplyPreset(Q,!1);t.onShowToast(F.record.succeeded?`已应用预设「${F.record.presetName}」：${F.record.summary}`:`预设「${F.record.presetName}」部分失败：${F.record.errorMessage||F.record.summary}`),$t(F.snapshot,t)}catch(F){t.onShowToast(`应用预设失败：${F.message}`)}finally{I.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(I=>{I.onclick=()=>{Jt=I.dataset.presetId||null,Cn=!0,$t(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(I=>{I.onclick=async()=>{try{let Q=I.dataset.presetId||"",F=r.find(x=>x.id===Q);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${F?.name||Q}」吗？`,"删除",!0))return;let h=await t.onDeletePreset(Q);Jt===Q&&(Jt=null,Cn=!1),t.onShowToast("已删除性能预设"),$t(h,t)}catch(Q){t.onShowToast(`删除失败：${Q.message}`)}}});let C=n.querySelector("#perfAddRuleBtn");C&&(C.onclick=()=>{Xt=null,Ln=!0,$t(e,t)});let R=n.querySelector("#perfCancelRuleFormBtn");R&&(R.onclick=()=>{Xt=null,Ln=!1,$t(e,t)});let O=I=>{n.querySelectorAll(".perf-rule-day-cb").forEach(Q=>{Q.checked=I.includes(Number(Q.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>O([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>O([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>O([0,6]));let V=n.querySelector("#perfRuleForm");V&&(V.onsubmit=async I=>{I.preventDefault();let Q=(n.querySelector("#perfRuleTime")?.value||"").trim(),F=n.querySelector("#perfRulePreset")?.value||"",y=(n.querySelector("#perfRuleName")?.value||"").trim(),h=n.querySelector("#perfRuleNotify")?.checked??!0,x=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(q=>q.checked).map(q=>Number(q.value));try{let q=await t.onSaveRule({id:Xt||"",name:y,enabled:m?.enabled??!0,presetId:F,daysOfWeek:x,timeOfDay:Q,notifyOnTrigger:h});Xt=null,Ln=!1,t.onShowToast("已保存定时计划规则"),$t(q,t)}catch(q){t.onShowToast(`保存规则失败：${q.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(I=>{I.onclick=async()=>{let Q=I.dataset.ruleId||"",F=I.dataset.nextEnabled==="1";try{let y=await t.onToggleRule(Q,F);t.onShowToast(F?"已启用定时规则":"已停用定时规则"),$t(y,t)}catch(y){t.onShowToast(`操作失败：${y.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(I=>{I.onclick=()=>{Xt=I.dataset.ruleId||null,Ln=!0,$t(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(I=>{I.onclick=async()=>{let Q=I.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let y=await t.onDeleteRule(Q);Xt===Q&&(Xt=null,Ln=!1),t.onShowToast("已删除定时规则"),$t(y,t)}catch(y){t.onShowToast(`删除失败：${y.message}`)}}})}function Qa(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let c=o.name===t?1:0,d=r.name===t?1:0;if(c!==d)return d-c;let l=o.isAvailable?1:0,m=r.isAvailable?1:0;return l!==m?m-l:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,c=!!(t&&o.name===t),d=!!o.capabilities?.supportsLiveProbe,l=!!o.capabilities?.supportsDynamicModelSync,m=!!o.capabilities?.supportsConnectionConfig,u=o.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(o.transportKind)}</span>`:"",g=c?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",f=d||l||m?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${d?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="探活检查 ${s(r)} 连接状态">探活</button>`:""}
           ${l?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="刷新并同步 ${s(r)} 可用模型列表">刷新模型</button>`:""}
           ${m?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${s(r)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(r)}: ${o.isAvailable?"就绪":"未连"}
            </span>
            ${g}
            ${u}
          </div>
          ${f}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Ya(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function Ar(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Rr(e){return`pwsh -File "${e}"`}function Hr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function Ja(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let c=e.offsetWidth||320,d=e.offsetHeight||0,m=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-c,u=Math.max(r,i-c-r),g=Math.max(r,Math.min(m,u));e.style.left=`${Math.round(g)}px`,e.style.right="auto";let f=a.bottom+6,L=f;if(d>0&&f+d>o-r&&a.top-d-6>=r)L=a.top-d-6;else{let B=d>0?Math.min(d,o-r*2):Math.min(200,o-r*2),S=Math.max(r,o-B-r);L=Math.max(r,Math.min(f,S))}e.style.top=`${Math.round(L)}px`}function _s(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],c=i?.running||[],d=i?.queued||[],l=i?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,m=o?c.find(b=>b.taskId===o.taskId&&b.kind==="MergeVerify"):void 0,u=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${ps(o,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',g=r.length>0?r.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${b.queuePosition}</strong> <span class="task-key task-key-sm">#${b.taskId}</span> ${s(b.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${b.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${b.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${b.estimatedWaitMs?`<span class="text-muted">预计等 ~${st(b.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${b.priority}</span>
          </div>
        </div>
      `).join(""):"",f=c.length>0?c.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${b.taskId}</span> <strong>${s(b.taskTitle)}</strong></span>
          </div>
          ${Kn(b,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',L=d.length>0?d.map(b=>`
        <div class="queue-entry" data-pop-task="${b.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${b.queuePosition} 位</strong> <span class="task-key task-key-sm">#${b.taskId}</span> ${s(b.taskTitle)}</span>
            <span class="test-progress-meta">${b.estimatedRemainingMs?`约等 ~${st(b.estimatedRemainingMs)}`:s(b.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",B=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",S=(i?.diagnostics||[]).filter(b=>b.severity==="Warning"||b.severity==="Error"),D=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${S.length} 项测试效能告警：${s(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${c.length}/${l}</span>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${B}
    ${D}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${u}
        ${g?`<div class="text-muted" style="margin-top:4px;">等待顺位（${r.length}）</div>${g}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${c.length}/${l} · 队 ${d.length}</span>
        </div>
        ${f}
        ${L?`<div class="text-muted" style="margin-top:4px;">排队名单（${d.length}）</div>${L}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(b=>{b.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(b.dataset.popTask))}});let k=e.querySelector("#popUnlockMergeBtn");if(k&&a?.mergeLockTaskId){let b=a.mergeLockTaskId;k.onclick=()=>{(async()=>await Ze(`确定手动解除工单 #${b} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let b of["popOpenProfilerBtn","popBannerProfilerBtn"]){let K=e.querySelector(`#${b}`);K&&n.onOpenTestProfilerModal&&(K.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ks(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,c=t.hasActiveRepository!==!1&&!!i,d=i?.maxConcurrency??8,l=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,m=Math.max(1,i?.totalLogicalProcessors??16),u=i?.testMaxCpuCores??0,g=u>0&&u<m?`${u}/${m}`:`不限(${m})`,f=(o||[]).find(x=>x.name==="antigravity"),L=e.dataset.antigravityConnectOpen==="1",B=Ar(t),S=Rr(B),D=Hr(B),k=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",b=Qa(o,k,L),K=c&&i?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${i.activeSlotCount} 个</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${d}</span>
          <button type="button" class="btn btn-sm" id="resIncConc">+</button>
        </div>
      </div>
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">测试 / 合并验证并发</div>
          <div class="text-muted">运行中 ${r?.activeCount??0} · 排队 ${r?.queuedCount??0}</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecTest">-</button>
          <span class="stepper-val">${l}</span>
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
          <span class="stepper-val">${g}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${c&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${K}
    ${Dr(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${k?`<span class="text-muted" style="font-size:11px;">默认：${s(k)}</span>`:""}
      </div>
      ${b}
      ${f?`
      <div id="resAntigravityForm" class="${L?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(D)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(S)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${s(B)}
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
  `;let _=e.querySelector("#resDecConc");_&&(_.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let p=e.querySelector("#resIncConc");p&&(p.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let w=e.querySelector("#resDecTest");w&&(w.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,l-1))});let C=e.querySelector("#resIncTest");C&&(C.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,l+1))});let R=e.querySelector("#resDecCores");R&&(R.onclick=()=>{if(m<=1)return;let x=u<=0||u>=m?m-1:Math.max(1,u-1);n.onUpdateRuntime(void 0,void 0,void 0,x)});let O=e.querySelector("#resIncCores");O&&(O.onclick=()=>{if(u<=0||u>=m)return;let x=u+1>=m?0:u+1;n.onUpdateRuntime(void 0,void 0,void 0,x)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(x=>{x.onclick=()=>{let q=x.dataset.presetId||"";!q||!n.onApplyPerformancePreset||(x.disabled=!0,n.onApplyPerformancePreset(q).finally(()=>{x.disabled=!1}))}});let V=e.querySelector("#resProbeAntigravityBtn");V&&(V.onclick=()=>{n.onProbeAntigravity&&(V.disabled=!0,V.textContent="检测中...",n.onProbeAntigravity().finally(()=>{V.disabled=!1,V.textContent="重连检测"}))});let I=e.querySelector("#resToggleConnectBtn"),Q=e.querySelector("#resAntigravityForm");I&&Q&&(I.onclick=()=>{let x=Q.classList.contains("hidden");e.dataset.antigravityConnectOpen=x?"1":"0",Q.classList.toggle("hidden",!x),I.textContent=x?"收起配置":"连接配置"});let F=e.querySelector("#resCopyChatPromptBtn");F&&(F.onclick=()=>{navigator.clipboard?.writeText(D).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${D}`)})});let y=e.querySelector("#resCopySyncCmdBtn");y&&(y.onclick=()=>{navigator.clipboard?.writeText(S).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${S}`)})});let h=e.querySelector("#resAgSubmitBtn");h&&(h.onclick=()=>{if(!n.onConnectAntigravity)return;let x=e.querySelector("#resAgAddress")?.value.trim()??"",q=e.querySelector("#resAgToken")?.value.trim()??"",v=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!x||!q){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}h.disabled=!0,h.textContent="连接中...",n.onConnectAntigravity({lsAddress:x,csrfToken:q,projectId:v||void 0}).then($=>{$?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{h.disabled=!1,h.textContent="连接"})}),Ya(e,n)}function Dr(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">性能计划 · 最大 CPU ${s(n)}</div>
          <div class="text-muted" style="font-size:11px;">${s(a)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">⚙ 管理计划</button>
      </div>
      ${i?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${i}</div>`:""}
    </div>
  `}var Xa=!1,Ae=null;function es(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function $s(e){if(!Ae)return;let t=Ae.resolve;Ae=null,Re("pathPickerModal"),t(e)}async function Ot(e){if(!Ae)return;let t=es();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Ae.transport.browseFileSystem({path:e,mode:Ae.mode,includeHidden:Ae.includeHidden});if(!Ae)return;Ae.lastResult=n,Ae.currentPath=n.currentPath||"",Ae.mode==="directory"&&(Ae.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Vs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function Vs(){if(!Ae||!Ae.lastResult)return;let e=es(),t=Ae.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Ae.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${we(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{Ot(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${we("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((o,r,c)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===c.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";Ot(r==="__roots__"?"__roots__":r)}});let a=Ae.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(Ae?.selectedPath&&Ae.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),c=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",d=o.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",l=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",m=o.isDirectory||Ae?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">选中</button>`:"",u=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${we(c,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${l}
              ${u}
              ${m}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",c=o.dataset.ppDir==="1";o.onclick=()=>{Ae&&(c?Ot(r):(Ae.selectedPath=r,js(),Vs()))},o.ondblclick=()=>{Ae&&(!c||Ae.mode==="directory")&&$s(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),Ae&&(Ae.selectedPath=o.dataset.ppSelect||"",js(),e.listEl.querySelectorAll("[data-pp-row]").forEach(c=>{let d=(c.dataset.ppRow||"").toLowerCase()===Ae?.selectedPath.toLowerCase();c.classList.toggle("is-selected",d)}))}})),js()}function js(){if(!Ae)return;let e=es(),t=Ae.selectedPath||Ae.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function Wr(){if(Xa)return;Xa=!0;let e=es();Ve({id:"pathPickerModal",onClose:()=>{if(Ae){let n=Ae.resolve;Ae=null,n(null)}}}),e.closeBtn.onclick=()=>$s(null),e.cancelBtn.onclick=()=>$s(null),e.confirmBtn.onclick=()=>{let n=Ae?.selectedPath||Ae?.currentPath||"";n&&$s(n)},e.goBtn.onclick=()=>{Ot(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Ot(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Ae?.lastResult&&Ot(Ae.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Ot("__roots__")},e.refreshBtn.onclick=()=>{Ae&&Ot(Ae.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Ae&&(Ae.includeHidden=e.hiddenCb.checked,Ot(Ae.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Ae&&(Ae.filterText=e.filterInput.value,Vs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Ae||!Ae.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){M("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Ae.transport.createDirectory(Ae.currentPath,n);e.newFolderWrap.classList.add("hidden"),M(`已创建目录：${a.name}`),await Ot(a.fullPath)}catch(a){M(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Fr(e,t={}){Wr(),Ae&&(Ae.resolve(null),Ae=null);let n=es();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Ae={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},qe("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Ot(t.initialPath?.trim()||void 0)})}function ts(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"浏览并选择路径",o.innerHTML=`${we("folder",13)}<span>选择路径</span>`,o.onclick=()=>{Fr(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function Nr(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function Za(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function eo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function Ss(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(r=>{let c=!!(i&&r.id===i),d=r.exists?r.loadError?'<span class="tag tag-warn">加载异常</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${r.runningTaskCount}${r.mergeQueuedCount>0?` · 合并 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${c?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${c?"✓ ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">· ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${Za(r.vcsKind)}
              ${eo(r)}
              ${(r.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="默认允许范围：${s(r.defaultAllowedScopes.join(", "))}">限范围</span>`:""}
              ${r.requireWalkthroughByDefault?'<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>':""}
              ${r.requireParentAuditRound===!1?'<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>':""}
              ${d}
            </div>
          </div>
          <div class="repo-switcher-path mono">${s(r.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${we("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${a.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${we("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${we("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let c=r.dataset.switchRepo||"";if(!c||c===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(c).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function to(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",c=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${r==="auto"?" selected":""}>自动选择可用运行环境${c?`（当前：${s(c)}）`:""}</option>`,...i.map(S=>{let D=S.displayName||S.name,k=S.isAvailable?"就绪":"未连";return`<option value="${s(S.name)}"${r===S.name?" selected":""}>${s(D)} (${k})</option>`})].join(""),l=i.map(S=>`
    <span class="tag ${S.isAvailable?"tag-hash":""}" title="${s(S.statusSummary)}">
      ${s(S.displayName||S.name)}: ${S.isAvailable?"就绪":"未连"}
    </span>
  `).join("");e.className="tree-page",e.innerHTML=`
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>欢迎使用 AgentBoard 多仓库编排看板</h2>
        <p class="text-muted">当前以无仓库模式启动。每个 Git 仓库拥有独立隔离的工单数据库、附件与工作树，你可以随时添加多个仓库并在顶栏一键切换。</p>
        ${o?.configFilePath?`<div class="text-muted mono" style="font-size:11px;margin-top:6px;">用户配置文件：${s(o.configFilePath)}</div>`:""}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>${we("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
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
          <h3>${we("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${we("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
          <div class="card-meta">${l||'<span class="text-muted">暂无适配器</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.2;">
            <span>默认执行环境</span>
            <select id="emptyPrefAdapter">${d}</select>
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
          <h3 style="margin:0;font-size:13px;">${we("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,ts(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),ts(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let m=e.querySelector("#emptyAddRepoForm");m.onsubmit=S=>{S.preventDefault();let D=e.querySelector("#emptyAddRepoBtn"),k=e.querySelector("#emptyAddRepoPath").value.trim(),b=e.querySelector("#emptyAddRepoName").value.trim(),K=e.querySelector("#emptyAddRepoBranch").value.trim(),_=e.querySelector("#emptyAddInitGit").checked;k&&(D.disabled=!0,D.textContent="添加中...",n.addOrCreateRepository({path:k,name:b||void 0,baseBranch:K||void 0,createDirectory:!1,initializeGit:_,createInitialCommit:!0,activate:!0}).then(async p=>{M(`已添加仓库：${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{M(`添加仓库失败：${p.message}`)}).finally(()=>{D.disabled=!1,D.textContent="添加并进入看板"}))};let u=e.querySelector("#emptyCreateRepoForm");u.onsubmit=S=>{S.preventDefault();let D=e.querySelector("#emptyCreateRepoBtn"),k=e.querySelector("#emptyCreateRepoPath").value.trim(),b=e.querySelector("#emptyCreateRepoName").value.trim(),K=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",_=e.querySelector("#emptyCreateInitCommit").checked;k&&(D.disabled=!0,D.textContent="创建中...",n.addOrCreateRepository({path:k,name:b||void 0,baseBranch:K,createDirectory:!0,initializeGit:!0,createInitialCommit:_,activate:!0}).then(async p=>{M(`已新建并切换到仓库：${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{M(`新建仓库失败：${p.message}`)}).finally(()=>{D.disabled=!1,D.textContent="新建并进入看板"}))};let g=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),L=e.querySelector("#emptyPrefModelHost"),B=Mt(L,{transport:n,boardState:t,adapterName:f.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{B.setState({adapterName:f.value})},g.onsubmit=S=>{S.preventDefault();let D=f.value,k=B.getValue();n.updateUserConfig({defaultAdapter:D,defaultModel:k}).then(async()=>{M("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(b=>{M(`保存失败：${b.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function no(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",c=null,d=[],l=null,m=null,u=[],g=()=>{for(let k of u)k.destroy();u=[]},f=()=>{g(),Re("repoManagerModal")};Ve({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,i.onclick=()=>{r="repos";try{B()}catch(k){M(`渲染仓库配置面板失败：${k.message}`)}},o.onclick=()=>{r="user";try{B()}catch(k){M(`渲染仓库配置面板失败：${k.message}`)}};async function L(k){c=k;try{let b=await e.listRepositories();d=b.repositories||[],l=b.activeRepositoryId||null,m=b.userConfig||k?.userConfig||null}catch{d=k?.repositories||[],l=k?.activeRepositoryId||null,m=k?.userConfig||null}try{B()}catch(b){M(`渲染仓库配置面板失败：${b.message}`)}}function B(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?S():D()}function S(){g();let k=c?.adapters||[],b=d.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':d.map(p=>{let w=!!(l&&p.id===l),C=p.configuredDefaultAdapter||"",R=[`<option value=""${C?"":" selected"}>跟随用户默认${m?.effectiveDefaultAdapter?`（${s(m.effectiveDefaultAdapter)}）`:""}</option>`,...k.map(Q=>{let F=Q.displayName||Q.name;return`<option value="${s(Q.name)}"${C.toLowerCase()===Q.name.toLowerCase()?" selected":""}>${s(F)}（${Q.isAvailable?"就绪":"未连"}）</option>`})].join(""),O=!!(p.configuredDefaultAdapter||p.configuredDefaultModel),V=p.effectiveDefaultAdapter||m?.effectiveDefaultAdapter||"-",I=p.effectiveDefaultModel||m?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${w?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(p.name)}</strong>
                <span class="tag">${s(p.baseBranch||"main")}</span>
                ${Za(p.vcsKind)}
                ${eo(p)}
                ${O?`<span class="tag tag-plan" title="仓库级模型覆写：${s(V)} / ${s(I)}">仓级模型</span>`:""}
                ${w?'<span class="tag tag-hash">当前活跃</span>':""}
                ${p.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${p.loadError?`<span class="tag tag-warn" title="${s(p.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${p.activeTaskCount} · 运行 ${p.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(p.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(p.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(p.id)}">${R}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(p.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(p.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${O?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(p.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(V)}</code> / <code>${s(I)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(p.id)}" ${p.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(p.id)}" ${p.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${s(p.id)}">
                    <option value="Agent"${(p.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${p.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${p.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${s(p.id)}">
                    <option value="EnforceWhenDeclared"${(p.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${p.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${p.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${p.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${s(p.id)}">
                    <option value="Auto"${(p.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${p.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${p.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(p.id)}" ${p.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(p.id)}" value="${s((p.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(p.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${w?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(p.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(p.id)}" data-mgr-name="${s(p.name)}">移除</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${d.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${b}</div>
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
    `;for(let p of d){let w=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(p.id)}"]`),C=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(p.id)}"]`),R=a.querySelector(`[data-mgr-save-model="${CSS.escape(p.id)}"]`),O=a.querySelector(`[data-mgr-reset-model="${CSS.escape(p.id)}"]`);if(!w||!C||!R)continue;let V=Mt(C,{transport:e,boardState:c,adapterName:w.value||"auto",value:p.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});u.push(V),w.onchange=()=>{V.setState({adapterName:w.value||"auto"})},R.onclick=()=>{R.disabled=!0,R.textContent="保存中...",e.updateRepositorySettings(p.id,{defaultAdapter:w.value,defaultModel:V.getValue()}).then(async I=>{d=I.repositories||d;let Q=I.syncedTaskCount??0,F=Q>0?`（已同步更新 ${Q} 个未开始工单）`:"";M(`已保存「${I.repository.name}」默认模型配置${F}`),await t.onUserConfigUpdated(),S()}).catch(I=>{M(`保存仓库模型配置失败：${I.message}`)}).finally(()=>{R.disabled=!1,R.textContent="保存模型"})},O&&(O.onclick=()=>{O.disabled=!0,e.updateRepositorySettings(p.id,{defaultAdapter:"",defaultModel:""}).then(async I=>{d=I.repositories||d;let Q=I.syncedTaskCount??0,F=Q>0?`（已同步更新 ${Q} 个未开始工单）`:"";M(`已恢复「${I.repository.name}」跟随用户默认模型${F}`),await t.onUserConfigUpdated(),S()}).catch(I=>{M(`恢复默认失败：${I.message}`)}).finally(()=>{O.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(p=>{p.onchange=()=>{let w=p.dataset.mgrWtToggle||"";if(!w)return;let C=p.checked;p.disabled=!0,e.updateRepositorySettings(w,{requireWalkthrough:C}).then(async R=>{d=R.repositories||d,M(`已为仓库「${R.repository.name}」${C?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(R=>{p.checked=!C,M(`更新仓库 Walkthrough 开关失败：${R.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(p=>{p.onchange=()=>{let w=p.dataset.mgrAuditToggle||"";if(!w)return;let C=p.checked;p.disabled=!0,e.updateRepositorySettings(w,{requireParentAuditRound:C}).then(async R=>{d=R.repositories||d,M(`已为仓库「${R.repository.name}」${C?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(R=>{p.checked=!C,M(`更新父单独立审计开关失败：${R.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(p=>{let w=p.dataset.mgrReviewPolicy||"",C=p.value;p.dataset.prev=C,p.onchange=()=>{if(!w)return;let R=p.value,O=p.dataset.prev||"Agent";p.disabled=!0,e.updateRepositorySettings(w,{reviewPolicy:R}).then(async V=>{d=V.repositories||d,p.dataset.prev=R,M(`已将「${V.repository.name}」最低审阅策略设为 ${R}`),await t.onUserConfigUpdated()}).catch(V=>{p.value=O,M(`更新审阅策略失败：${V.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(p=>{let w=p.dataset.mgrScopeMode||"",C=p.value;p.dataset.prev=C,p.onchange=()=>{if(!w)return;let R=p.value,O=p.dataset.prev||"EnforceWhenDeclared";p.disabled=!0,e.updateRepositorySettings(w,{scopeEnforcement:R}).then(async V=>{d=V.repositories||d,p.dataset.prev=R,M(`已将「${V.repository.name}」范围校验模式设为 ${R}`),await t.onUserConfigUpdated()}).catch(V=>{p.value=O,M(`更新范围校验模式失败：${V.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(p=>{let w=p.dataset.mgrIsolationMode||"",C=p.value;p.dataset.prev=C,p.onchange=()=>{if(!w)return;let R=p.value,O=p.dataset.prev||"Auto";p.disabled=!0,e.updateRepositorySettings(w,{workspaceIsolationMode:R}).then(async V=>{d=V.repositories||d,p.dataset.prev=R,M(`已将「${V.repository.name}」隔离策略设为 ${R}`),await t.onUserConfigUpdated(),await L(c)}).catch(V=>{p.value=O,M(`更新隔离策略失败：${V.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(p=>{p.onchange=()=>{let w=p.dataset.mgrSelfExpand||"";if(!w)return;let C=p.checked;p.disabled=!0,e.updateRepositorySettings(w,{allowAgentSelfExpandScope:C}).then(async R=>{d=R.repositories||d,M(`已为「${R.repository.name}」${C?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(R=>{p.checked=!C,M(`更新自批扩范围开关失败：${R.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(p=>{let w=p.dataset.mgrSaveScopes||"",C=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(w)}"]`),R=()=>{if(!w||!C)return;let O=Nr(C.value);p.disabled=!0,p.textContent="保存中...",e.updateRepositorySettings(w,{defaultAllowedScopes:O}).then(async V=>{d=V.repositories||d;let I=V.repository.defaultAllowedScopes||[];C.value=I.join(", "),M(I.length>0?`已保存「${V.repository.name}」默认允许范围（${I.length} 条）`:`已清空「${V.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(V=>{M(`保存默认范围失败：${V.message}`)}).finally(()=>{p.disabled=!1,p.textContent="保存范围"})};p.onclick=R,C&&(C.onkeydown=O=>{O.key==="Enter"&&(O.preventDefault(),R())})}),a.querySelectorAll("[data-mgr-switch]").forEach(p=>{p.onclick=()=>{let w=p.dataset.mgrSwitch||"";w&&(p.disabled=!0,e.switchRepository(w).then(async C=>{M(`已切换仓库：${C.repository.name}`),f(),await t.onRepositoryChanged()}).catch(C=>{M(`切换失败：${C.message}`),p.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(p=>{p.onclick=()=>{let w=p.dataset.mgrRemove||"",C=p.dataset.mgrName||w;w&&(async()=>{if(await Ze(`确定将仓库「${C}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(w,!1),M(`已移除仓库登记：${C}`),await t.onRepositoryChanged(),await L(c)}catch(O){let V=O.message;if(V.includes("force=true"))try{if(!await Ze(`${V}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(w,!0),M(`已强制移除仓库登记：${C}`),await t.onRepositoryChanged(),await L(c)}catch(I){M(`强制移除失败：${I.message}`)}else M(`移除失败：${V}`)}})()}});let K=a.querySelector("#mgrRepoPath");ts(K,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let _=a.querySelector("#mgrAddRepoForm");_.onsubmit=p=>{p.preventDefault();let w=a.querySelector("#mgrAddRepoSubmitBtn"),C=a.querySelector("#mgrRepoPath").value.trim(),R=a.querySelector("#mgrRepoName").value.trim(),O=a.querySelector("#mgrRepoBranch").value.trim(),V=a.querySelector("#mgrVcsKind")?.value||"Auto",I=a.querySelector("#mgrIsolationMode")?.value||"Auto",Q=a.querySelector("#mgrCreateDir").checked,F=a.querySelector("#mgrInitGit").checked||Q&&(V==="Auto"||V==="Git"),y=a.querySelector("#mgrInitCommit").checked;C&&(w.disabled=!0,w.textContent="处理中...",e.addOrCreateRepository({path:C,name:R||void 0,baseBranch:O||void 0,vcsKind:V,workspaceIsolationMode:I,createDirectory:Q,initializeGit:F,createInitialCommit:y,activate:!0}).then(async h=>{M(`已登记并切换到仓库：${h.repository.name}`),f(),await t.onRepositoryChanged()}).catch(h=>{M(`登记仓库失败：${h.message}`)}).finally(()=>{w.disabled=!1,w.textContent="+ 登记并切换"}))}}function D(){g();let k=m,b=c?.adapters||[],K=k?.defaultAdapter||"auto",_=k?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"",p=[`<option value="auto"${K==="auto"?" selected":""}>自动选择可用运行环境${_?`（当前生效：${s(_)}）`:""}</option>`,...b.map(F=>{let y=F.displayName||F.name;return`<option value="${s(F.name)}"${K===F.name?" selected":""}>${s(y)}（${F.isAvailable?"就绪":"未连"}）</option>`})].join(""),w=F=>[`<option value=""${!F||F==="auto"?" selected":""}>跟随默认执行环境${_?`（${s(_)}）`:""}</option>`,...b.map(y=>{let h=y.displayName||y.name;return`<option value="${s(y.name)}"${F.toLowerCase()===y.name.toLowerCase()?" selected":""}>${s(h)}（${y.isAvailable?"就绪":"未连"}）</option>`})].join(""),C=xn.map(F=>{let h=k?.modelTiers?.[F.key]?.adapterName||"";return`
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
              <select id="ucTierAdapter_${F.key}">${w(h)}</select>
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
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${s(k?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${s(k?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${we("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${C}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${p}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(k?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${s(k?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${k?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(k?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${s(k?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let R=a.querySelector("#ucDefaultAdapter"),O=Mt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:c,adapterName:R.value,value:k?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});u.push(O);let V={};for(let F of xn){let y=a.querySelector(`#ucTierAdapter_${F.key}`),h=a.querySelector(`#ucTierModelHost_${F.key}`),x=k?.modelTiers?.[F.key],q=y.value||R.value||"auto",v=Mt(h,{transport:e,boardState:c,adapterName:q,value:x?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${F.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});u.push(v),V[F.key]={adapterSelect:y,modelSelector:v},y.onchange=()=>{let A=y.value||R.value||"auto",E=A==="auto"?k?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"":A,W=c?.modelsByAdapter?.[E]||[],P=v.getValue(),N=!P||W.some(H=>H.modelId.toLowerCase()===P.toLowerCase());v.setState({adapterName:A,value:N?P:W[0]?.modelId||""})};let $=a.querySelector(`[data-clear-tier="${F.key}"]`);$&&($.onclick=()=>{y.value="",v.setState({adapterName:R.value||"auto",value:""})})}R.onchange=()=>{O.setState({adapterName:R.value});for(let F of xn){let y=V[F.key];y.adapterSelect.value||y.modelSelector.setState({adapterName:R.value||"auto"})}};let I=a.querySelector("#ucDefaultWorktreeRoot");ts(I,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let Q=a.querySelector("#userConfigForm");Q.onsubmit=F=>{F.preventDefault();let y=a.querySelector("#ucSaveBtn"),h=R.value,x=O.getValue(),q=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),v=a.querySelector("#ucServerHost").value.trim(),$=Number(a.querySelector("#ucServerPort").value)||18490,A=a.querySelector("#ucUpdateFeedUrl").value,E={pro:{adapterName:V.pro.adapterSelect.value,model:V.pro.modelSelector.getValue()},flash:{adapterName:V.flash.adapterSelect.value,model:V.flash.modelSelector.getValue()},lite:{adapterName:V.lite.adapterSelect.value,model:V.lite.modelSelector.getValue()}};y.disabled=!0,e.updateUserConfig({defaultAdapter:h,defaultModel:x,modelTiers:E,defaultWorktreeRoot:q,serverHost:v,serverPort:$,updateFeedUrl:A.trim()}).then(async W=>{m=W,c&&(c.userConfig=W);let P=W.syncedTaskCount??0,N=P>0?`（已同步更新 ${P} 个未开始工单）`:"";M(`逐用户配置与模型档位已保存${N}`),await t.onUserConfigUpdated(),D()}).catch(W=>{M(`保存失败：${W.message}`)}).finally(()=>{y.disabled=!1})}}return{open(k,b="repos"){r=b,qe("repoManagerModal"),L(k)},close:f}}function so(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),c=document.getElementById("scheduleFormTitle"),d=document.getElementById("schName"),l=document.getElementById("schKind"),m=document.getElementById("schIntervalWrap"),u=document.getElementById("schCronWrap"),g=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),L=document.getElementById("schCronPreset"),B=document.getElementById("schPrecheckCommand"),S=document.getElementById("schPrecheckTimeout"),D=document.getElementById("schTitleTemplate"),k=document.getElementById("schDesc"),b=document.getElementById("schPriority"),K=document.getElementById("schMode"),_=document.getElementById("schWorkflowWrap"),p=document.getElementById("schWorkflowId"),w=document.getElementById("schWorkflowMeta"),C=document.getElementById("schWorkflowInputsHost"),R=document.getElementById("schAutoMerge"),O=document.getElementById("schTierShortcutHost"),V=document.getElementById("schAdapter"),I=document.getElementById("schModelSelectorHost"),Q=document.getElementById("schPreset"),F=document.getElementById("schTagPicker"),y=document.getElementById("schEnabled"),h=document.getElementById("schPublish"),x=null,q=null,v=new Set,$=null,A=[],E=[],W={},P=0,N=()=>{let ee=l.value==="Cron";m.classList.toggle("hidden",ee),u.classList.toggle("hidden",!ee)},H=async(ee,pe=!0)=>{try{let Z=K.value==="Workflow";if(_.classList.toggle("hidden",!Z),!Z){w.textContent="",C.classList.add("hidden"),C.innerHTML="";return}let le=++P;W=pe?{...W,...Bt(C)}:{};let re=ee!==void 0?ee||"":p.value;re&&!Array.from(p.options).some(ae=>ae.value===re)&&(p.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(re)}">${s(re)}</option>`,p.value=re);try{A=await jt(e,x?.activeRepositoryId)}catch{A=[]}if(le!==P)return;p.innerHTML=_t(A,re),p.value=re;let ue=A.find(ae=>ae.canonicalRef===re);if(w.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!re){E=[],C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{E=await Vt(e,re)}catch{E=[]}if(le!==P)return;C.innerHTML=nn(E,W,!1,"sch")}catch{}},X=()=>{an(O,x,{adapterName:V.value,model:$?.getValue()||""},{onSelectTier:(ee,pe)=>{if(V.value==="auto")se("auto",ee);else if(pe.isConfigured){let Z=(x?.adapters||[]).find(le=>le.name.toLowerCase()===pe.adapterName.toLowerCase());Z&&(V.value=Z.name),se(V.value,pe.model)}else se(V.value,ee),M(`${ee.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);X()},onOpenTierConfig:a})},se=(ee,pe)=>{if(!x)return;let Z=ee==="auto",le=Z?pt(x):ee,re=x.modelsByAdapter?.[le]||[],ue=pe??(Z?"flash":x.config.defaultModel||re[0]?.modelId||"pro");$?$.setState({boardState:x,adapterName:ee,value:ue,includeTierOptions:Z}):$=Mt(I,{transport:e,boardState:x,adapterName:ee,value:ue,allowEmpty:!1,includeTierOptions:Z,allowCustom:!0,onChange:()=>X()}),X()},U=(ee,pe,Z)=>{if(!x)return;let le=pt(x),re=x.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(le)}）</option>`,...re.map(xe=>`<option value="${s(xe.name)}">${s(xe.displayName||xe.name)} (${xe.isAvailable?"就绪":"未连"})</option>`)];ee&&ee!=="auto"&&!re.some(xe=>xe.name===ee)&&ue.push(`<option value="${s(ee)}">${s(ee)}</option>`),V.innerHTML=ue.join("");let ae=ee||le;V.value=ae,se(ae,pe);let ve=[...new Set(["default",...x.config?.verifyPresets||[],"skip"])];Q.innerHTML=ve.map(xe=>`<option value="${s(xe)}">${xe==="default"?"默认验证":xe==="skip"?"跳过验证":s(xe)}</option>`).join(""),Q.value=Z||"default";let Te=Nt(x.snapshot?.tags||[]);if(Te.length===0){F.innerHTML='<div class="empty-col">暂无标签</div>';return}F.innerHTML=Te.map(({tag:xe,depth:Me})=>`
      <label class="picker-row" style="padding-left:${Me*14+4}px;">
        <input type="checkbox" data-sch-tag="${xe.id}" ${v.has(xe.id)?"checked":""} />
        <span class="color-dot" style="background:${s(xe.color)};"></span>
        <span class="picker-text">${s(xe.name)}</span>
      </label>
    `).join(""),F.querySelectorAll("[data-sch-tag]").forEach(xe=>{xe.onchange=()=>{let Me=Number(xe.dataset.schTag);xe.checked?v.add(Me):v.delete(Me)}})},J=()=>{q=null,v=new Set,c.textContent="新建定时任务",r.reset(),l.value="Interval",g.value="60",f.value="0 9 * * *",L.value="",B.value="",S.value="0",b.value="50",K.value="AutoImplement",p.innerHTML='<option value="">— 请选择工作流模板 —</option>',p.value="",E=[],W={},R.value=x?.config.autoMergeByDefault===!1?"false":"true",y.checked=!0,h.checked=!0,N(),H("",!1),U()},te=ee=>{if(q=ee.id,v=new Set(ee.tagIds||[]),c.textContent=`编辑定时任务 #${ee.id}：${ee.name}`,d.value=ee.name,l.value=ee.scheduleKind,g.value=String(ee.intervalMinutes||60),f.value=ee.cronExpression||"0 9 * * *",L.value="",B.value=ee.precheckCommand||"",S.value=String(typeof ee.precheckTimeoutSeconds=="number"&&ee.precheckTimeoutSeconds>=0?ee.precheckTimeoutSeconds:0),D.value=ee.taskTitleTemplate,k.value=ee.taskDescription||"",b.value=String(ee.priority),!Array.from(K.options).some(Z=>Z.value===ee.executionMode)&&ee.executionMode){let Z=document.createElement("option");Z.value=ee.executionMode,Z.textContent=ee.executionMode,Z.hidden=!0,K.appendChild(Z)}K.value=ee.executionMode||"AutoImplement";let pe=ee.workflowId||"";p.innerHTML=pe?`<option value="">— 请选择工作流模板 —</option><option value="${s(pe)}">${s(pe)}</option>`:'<option value="">— 请选择工作流模板 —</option>',p.value=pe,R.value=ee.autoMerge?"true":"false",y.checked=ee.enabled,h.checked=ee.publishImmediately,W=ee.workflowInputs?{...ee.workflowInputs}:{},N(),H(pe,!0),U(ee.adapterName,ee.model,ee.verifyPreset)},ne=ee=>{if(ee.scheduleKind==="Cron")return`Cron: ${ee.cronExpression||"-"}`;let pe=ee.intervalMinutes;return pe%1440===0?`每 ${pe/1440} 天`:pe%60===0?`每 ${pe/60} 小时`:`每 ${pe} 分钟`},ie=ee=>{let pe=!!(ee.precheckCommand&&ee.precheckCommand.trim()),Z=ee.lastPrecheckOutcome&&ee.lastPrecheckOutcome!=="None";if(!pe&&!Z&&(ee.healthySkipCount||0)<=0)return"";let le=On(ee.lastPrecheckOutcome),re=ee.precheckTimeoutSeconds>0?`${ee.precheckTimeoutSeconds}s`:"不限时",ue=ee.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(Qe(ee.lastPrecheckAtUtc))}</span>`:"",ae=pe?`<div class="schedule-precheck-cmd" title="${s(ee.precheckCommand)}">命令 (${re})：${s(ee.precheckCommand)}</div>`:"",ve=ee.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(ee.lastPrecheckSummary)}">${s(ee.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${le.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${le.tagClass}">${s(le.label)}</span>
            <span class="tag">健康跳过 ${ee.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${ae}
        ${ve}
      </div>
    `},ye=()=>{if(!x)return;let ee=x.snapshot?.scheduledTasks||[];if(ee.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}o.innerHTML=ee.map(Z=>{let le=Z.lastTaskStatus?ft[Z.lastTaskStatus]||Z.lastTaskStatus:"已移除",re=!!(Z.lastTaskId&&Z.lastTaskStatus&&!["Done","Cancelled"].includes(Z.lastTaskStatus)),ue=!!(Z.precheckCommand&&Z.precheckCommand.trim()),ae=On(Z.lastPrecheckOutcome),ve=Z.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${Z.lastTaskId}">上次工单 #${Z.lastTaskId} [${s(le)}]</button>`:'<span class="task-id">尚未触发建单</span>',Te=ie(Z),xe=Z.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(Z.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${Z.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${Z.lastTaskId}">查看阻塞工单 #${Z.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${Z.id}">消除警告</button>
            </div>
          </div>
        `:"",Me=ue||Z.lastPrecheckOutcome&&Z.lastPrecheckOutcome!=="None"?`<span class="tag ${ae.tagClass}">${s(ae.label)}</span>`:"",Fe=ue||(Z.healthySkipCount||0)>0?` · 健康跳过 ${Z.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${Z.hasOverlapWarning||Z.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(Z.name)}</strong>
              <span class="tag ${Z.enabled?"tag-hash":""}">${Z.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(ne(Z))}</span>
              ${Z.executionMode==="Workflow"||Z.workflowId?`<span class="tag tag-wf">WF:${s(Ut(Z.workflowId)||"Workflow")}</span>`:""}
              ${Me}
              ${!ue&&re?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${Z.id} · 建单 ${Z.triggerCount} 次${Fe}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(Z.taskTitleTemplate)} · ${s(Z.model)} · P${Z.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${Z.enabled?s(Qe(Z.nextRunAtUtc)):"已停用"}</strong>
            ${Z.lastTriggeredAtUtc?` · 上次建单：${s(Qe(Z.lastTriggeredAtUtc))}`:""}
          </div>
          ${Te}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ve}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${Z.id}" data-next-enabled="${Z.enabled?"false":"true"}">${Z.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${Z.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${Z.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${Z.id}">删除</button>
            </div>
          </div>
          ${xe}
        </div>
      `}).join("");let pe=new Map(ee.map(Z=>[Z.id,Z]));o.querySelectorAll("[data-jump-sch-task]").forEach(Z=>{Z.onclick=()=>{Re("scheduleModal"),n(Number(Z.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(Z=>{Z.onclick=()=>{let le=Number(Z.dataset.toggleSch),re=Z.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(le,re),M(re?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){M(`切换失败：${ue.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(Z=>{Z.onclick=()=>{let le=Number(Z.dataset.triggerSch),re=Z.textContent||"立即触发";Z.disabled=!0,Z.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(le);M(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){M(`触发失败：${ue.message}`)}finally{Z.disabled=!1,Z.textContent=re}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(Z=>{Z.onclick=()=>{let le=Number(Z.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(le),M("警告标识已消除"),await t()}catch(re){M(`消除失败：${re.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(Z=>{Z.onclick=()=>{let le=pe.get(Number(Z.dataset.editSch));le&&te(le)}}),o.querySelectorAll("[data-del-sch]").forEach(Z=>{Z.onclick=()=>{let le=Number(Z.dataset.delSch);(async()=>{try{await e.deleteSchedule(le),M("定时任务已删除"),q===le&&J(),await t()}catch(re){M(`删除失败：${re.message}`)}})()}})};l.onchange=N,K.onchange=()=>{H(void 0,!0)},p.onchange=()=>{W={},H(p.value,!1)},V.onchange=()=>{let ee=V.value,pe=$?.getValue()||"",Z=ee==="auto"?pt(x):ee,le=x?.modelsByAdapter?.[Z]||[],re=ee==="auto"||le.some(ue=>ue.modelId.toLowerCase()===pe.toLowerCase());se(ee,re?pe:le[0]?.modelId||pe)},L.onchange=()=>{L.value&&(f.value=L.value)};let fe=()=>{$?.destroy(),$=null,Re("scheduleModal")};return Ve({id:"scheduleModal",onClose:fe}),document.getElementById("closeScheduleModalBtn").onclick=fe,document.getElementById("resetScheduleFormBtn").onclick=()=>J(),r.addEventListener("submit",ee=>{ee.preventDefault(),(async()=>{try{if(K.value==="Workflow"&&!p.value){M("选择工作流编排模式时请选择工作流模板");return}let pe;if(K.value==="Workflow"&&p.value){let ae={...W,...Bt(C)};for(let ve of E)if(ve.required&&!(ae[ve.name]??"").trim()){M(`请填写工作流必填参数：${ve.name}`);return}pe=sn(ae)}let Z=B.value.trim(),le=Number(S.value),re=Number.isFinite(le)&&S.value.trim()!==""?Math.max(0,Math.round(le)):0,ue={name:d.value.trim(),enabled:y.checked,scheduleKind:l.value,intervalMinutes:Number(g.value)||60,cronExpression:l.value==="Cron"?f.value.trim():null,taskTitleTemplate:D.value.trim(),taskDescription:k.value.trim(),priority:Number(b.value)||50,executionMode:K.value,workflowId:K.value==="Workflow"?p.value:null,clearWorkflowId:q!==null&&K.value!=="Workflow",...K.value==="Workflow"&&pe?{workflowInputs:pe}:{},clearWorkflowInputs:q!==null&&(K.value!=="Workflow"||!pe),autoMerge:R.value==="true",adapterName:V.value,model:$?.getValue()||"pro",verifyPreset:Q.value,tagIds:[...v],publishImmediately:h.checked,precheckCommand:Z||null,clearPrecheckCommand:q!==null&&!Z,precheckTimeoutSeconds:re};q!==null?(await e.updateSchedule(q,ue),M("定时任务已更新")):(await e.createSchedule(ue),M("定时任务已创建")),J(),await t()}catch(pe){M(`保存定时任务失败：${pe.message}`)}})()}),{open(ee){x=ee,J(),ye(),qe("scheduleModal",{focusSelector:"#schName"})},refresh(ee){x=ee,i.classList.contains("hidden")||($?.setState({boardState:ee}),X(),ye())}}}function Or(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function ao(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),c=document.getElementById("wfLocalLaunchWrap"),d=document.getElementById("wfLocalLaunchForm"),l=document.getElementById("wfLocalLaunchWfId"),m=document.getElementById("wfLocalLaunchMeta"),u=document.getElementById("wfLocalLaunchInputsHost"),g=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),L=document.getElementById("wfLocalDetailHost"),B=[],S=null,D=null,k=new Map,b=new Map,K=new Map,_=new Map,p=[],w=[],C=0,R=null,O="graph",V=()=>{R&&(R.destroy(),R=null)},I=(A,E)=>`${A}:${E?.run?.currentExecutionId||E?.run?.currentStepId||""}`,Q=A=>{let E=`${A}:`;for(let W of[...k.keys()])(W===A||W.startsWith(E))&&k.delete(W);for(let W of[...b.keys()])(W===A||W.startsWith(E))&&b.delete(W)},F=A=>{let E=A.filter(P=>!P.isTerminal).length,W=A.filter(P=>P.waitingApproval||P.status==="WaitingApproval").length;t.onCountsChanged?.(E,W)},y=async A=>{let E=++C,W=A!==void 0?A:l.value;try{p=await jt(e,null)}catch{p=[]}if(E!==C)return;let P=p.filter(H=>(!H.kind||H.kind==="Workflow")&&!H.hasCommandVerify);l.innerHTML=_t(P,W,"— 选择可轻量运行的工作流 —"),l.value=W;let N=P.find(H=>H.canonicalRef===W);if(m.textContent=N?.description||"",!W){w=[],u.innerHTML="",u.classList.add("hidden");return}u.classList.remove("hidden"),u.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{w=await Vt(e,W)}catch{w=[]}E===C&&(u.innerHTML=Or(w))},h=()=>{let A=o.checked?B.filter(E=>!E.isTerminal):B;if(A.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}f.innerHTML=A.map(E=>{let W=Fs(E.status),P=S===E.runId,N=E.waitingApproval||E.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${P?"is-selected":""}${N?" is-approval-item":""}" data-local-run="${s(E.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(E.workflowName||Ut(E.workflowId))}</strong>
            <span class="tag ${W.cls}">${s(W.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(E.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${E.totalStepsExecuted}</span>
            ${E.currentStepId?`<span class="tag tag-plan">当前: ${s(E.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(Qe(E.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(E=>{E.onclick=()=>{let W=E.dataset.localRun;W&&q(W)}})},x=()=>{let A=document.getElementById("wfLocalApprovalNote");if(A&&S&&K.set(S,A.value),!D?.run){L.dataset.wfLocalSig!=="__empty__"&&(L.dataset.wfLocalSig="__empty__",L.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:E,currentPrompt:W}=D,P=Array.isArray(D.executions)?D.executions:[],N=E.waitingApproval||E.status==="WaitingApproval",H=I(E.runId,D),X=D.pendingApproval||k.get(H)||null,se=b.get(H),U=_.get(E.workflowId),J=Fs(E.status),te=D.maxTotalSteps||U?.preview?.maxTotalSteps||50,ne=JSON.stringify({runId:E.runId,status:E.status,isTerminal:E.isTerminal,waitingApproval:N,currentStepId:E.currentStepId,currentExecutionId:E.currentExecutionId,totalStepsExecuted:E.totalStepsExecuted,maxSteps:te,lastError:E.lastError,outcomeSummary:E.outcomeSummary,execLen:P.length,lastExecStatus:P[P.length-1]?.status,lastExecEnded:P[P.length-1]?.endedAtUtc,loopDomains:E.loopDomainIterations,hasPreview:!!U?.preview?.nodes?.length,approvalStep:X?.stepId,approvalNonce:X?.approvalNonce||"",requireNoteOnReject:!!X?.requireNoteOnReject,approvalErr:se,promptStep:W?.stepId,promptText:W?.fullPrompt||W?.prompt||"",viewMode:O});if(L.dataset.wfLocalSig===ne)return;V(),L.dataset.wfLocalSig=ne;let ie="";if(N){let ae=X?.approvalNonce||"",ve=X?.prompt||W?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Te=K.get(E.runId)||"";ie=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(X?.stepId||E.currentStepId||"approval")})</span>
            ${X?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(ve)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${X?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(Te)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${ae?"审批凭证 (approvalNonce) 已就绪":se?`获取审批凭证失败：${s(se)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${ae?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${ae?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${ae?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let ye=new Map(P.map(ae=>[ae.stepId,ae])),fe=U?.preview?.nodes?.length?U.preview.nodes.map(ae=>({id:ae.id,label:ae.label||ae.id,kind:ae.kind})):P.reduce((ae,ve)=>(ae.some(Te=>Te.id===ve.stepId)||ae.push({id:ve.stepId,label:ve.stepId,kind:ve.stepKind}),ae),[]),ee=fe.length>0?`<div class="wf-progress-strip">${fe.map((ae,ve)=>{let Te=ye.get(ae.id),xe=E.currentStepId===ae.id,Me=Te?.status||"Pending";xe&&N?Me="WaitingApproval":xe&&E.status==="Running"&&(!Te||Te.status==="Pending")&&(Me="Running");let Fe=Ns(Me),Ne=Te&&(Te.globalAttempt>1||Te.loopIteration>0)?`<span class="wf-step-iter">#${Te.globalAttempt}${Te.loopIteration>0?`/L${Te.loopIteration}`:""}</span>`:"";return`
            ${ve>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Fe.cls}${xe?" is-current":""}">
              <span>${Fe.icon}</span>
              <span class="wf-step-name">${s(ae.label)}</span>
              <span class="wf-step-kind">${s(ae.kind)}</span>
              ${Ne}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',Z=Object.entries(E.loopDomainIterations||{}).map(([ae,ve])=>`<span class="tag tag-wf">🔁 ${s(ae)}: ${ve}</span>`).join(" "),le=P.slice(-15).reverse().map(ae=>{let ve=Ns(ae.status),Te=ae.error||ae.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${ve.cls}">${ve.icon} ${s(ae.stepId)}</span>
          <span class="tag">${s(ae.stepKind)}</span>
          <span class="tag">${ae.loopIteration>0?`循环#${ae.loopIteration}`:`第${ae.globalAttempt}次`}</span>
          ${ae.verdict?`<span class="tag">结论:${s(ae.verdict)}</span>`:""}
          ${ae.nextStepId?`<span class="tag">→ ${s(ae.nextStepId)}</span>`:""}
          ${Te?`<div class="wf-exec-note">${s(Te)}</div>`:""}
        </div>
      `}).join(""),re=!!U?.preview?.nodes?.length,ue=re&&O==="graph";if(L.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(E.workflowName||E.workflowId)}</strong>
            <span class="tag ${J.cls}">${s(J.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(E.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(E.workflowId)}</code> · 步数 ${E.totalStepsExecuted}/${te}
            ${E.storageDirPath?` · 存储: <code class="mono">${s(E.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${E.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${E.lastError?`<div class="banner banner-err">${s(E.lastError)}</div>`:""}
      ${E.outcomeSummary?`<div class="banner banner-info">${s(E.outcomeSummary)}</div>`:""}
      ${ie}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${Z||'<span class="text-faint">无循环迭代</span>'}</div>
            ${re?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${ue?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${ue?'<div id="wfLocalGraphHost"></div>':ee}
      </div>

      ${W&&!E.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${s(W.stepId||"")})</h3>
            ${W.effectiveSessionMode?`<span class="tag">${s(W.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(W.fullPrompt||W.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${P.length})</h3>
        </div>
        <div class="wf-exec-list">${le||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{O=O==="graph"?"strip":"graph",delete L.dataset.wfLocalSig,x()}),ue&&U?.preview){let ae=document.getElementById("wfLocalGraphHost");ae&&(R=Pn(ae,{mode:"runtime",direction:"LR",readOnly:!0}),R.render(pn(U.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:E,executions:P,currentPrompt:W,isApprovalWait:N}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{gt(E.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{$(),t.onOpenLibrary?.(E.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Ze(`确定取消轻量流程 ${E.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(E.runId,"用户在轻量流程面板取消运行"),M(`已取消 ${E.runId}`),await v(E.runId)}catch(ve){M(`取消失败：${ve.message}`)}})()}),N){let ae=document.getElementById("wfLocalApprovalNote");ae&&(ae.oninput=()=>K.set(E.runId,ae.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{Q(E.runId),delete L.dataset.wfLocalSig,q(E.runId)});let ve=async Te=>{try{let xe=D?.pendingApproval||k.get(I(E.runId,D)),Me=xe?.approvalNonce;if(!Me){M("尚未获取到审批凭证 (approvalNonce)");return}let Fe=document.getElementById("wfLocalApprovalNote"),Ne=Fe?.value.trim()||void 0;if(!Te&&xe?.requireNoteOnReject&&!Ne){M("该审批步骤要求驳回时必须填写原因说明"),Fe?.focus();return}await e.resolveWorkflowApproval(E.runId,{approved:Te,approvalNonce:Me,note:Ne}),K.delete(E.runId),Q(E.runId),delete L.dataset.wfLocalSig,M(Te?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await v(E.runId)}catch(xe){M(`审批失败：${xe.message}`),Q(E.runId),delete L.dataset.wfLocalSig,await q(E.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{ve(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{ve(!1)})}},q=async A=>{try{S=A,h();let E=await e.getWorkflowRun(A);if(S!==A)return;if(!E?.run)throw new Error("工作流运行详情数据不完整");D=E;let W=E.run.waitingApproval||E.run.status==="WaitingApproval",P=I(A,E);if(!W)Q(A);else if(E.pendingApproval?.approvalNonce)k.set(P,E.pendingApproval),b.delete(P);else if(!k.get(P)?.approvalNonce)try{let N=await e.getWorkflowApproval(A);S===A&&(k.set(P,N),b.delete(P))}catch(N){b.set(P,N.message)}if(E.run.workflowId&&!_.has(E.run.workflowId))try{let N=await e.validateWorkflow(E.run.workflowId);_.set(E.run.workflowId,N)}catch{}S===A&&x()}catch(E){delete L.dataset.wfLocalSig,L.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(E.message)}</div>`}},v=async A=>{try{B=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],F(B),h();let W=A||(S&&B.some(P=>P.runId===S)?S:null)||B.find(P=>!P.isTerminal)?.runId||B[0]?.runId||null;W?await q(W):(S=null,D=null,x())}catch(E){f.innerHTML=`<div class="banner banner-err">${s(E.message)}</div>`}},$=()=>{V(),Re("sessionLocalModal")};return Ve({id:"sessionLocalModal",onClose:$}),a.onclick=$,i.onclick=()=>{v()},o.onchange=h,r.onclick=()=>{let A=c.classList.contains("hidden");c.classList.toggle("hidden",!A),A&&y()},l.onchange=()=>{y(l.value)},d.addEventListener("submit",A=>{A.preventDefault(),(async()=>{let E=l.value;if(!E){M("请选择要启动的工作流模板");return}let W=Bt(u);for(let P of w)if(P.required&&!(W[P.name]??"").trim()){M(`请填写必填参数：${P.name}`);return}g.disabled=!0,g.textContent="启动中…";try{let N=(await e.startSessionLocalWorkflow({workflowId:E,inputs:Object.keys(W).length>0?W:void 0})).run?.runId;c.classList.add("hidden"),M(N?`已启动轻量流程 ${N}`:"已启动轻量流程"),await v(N)}catch(P){M(`启动失败：${P.message}`)}finally{g.disabled=!1,g.textContent="启动 wfl_* 运行"}})()}),{async open(A){qe("sessionLocalModal");try{A?(c.classList.remove("hidden"),await y(A)):c.classList.add("hidden"),await v()}catch(E){M(`打开轻量流程面板失败：${E.message}`)}},async refreshBadge(){try{let A=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});F(Array.isArray(A?.runs)?A.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await v()}catch{}},resetCaches(){V(),_.clear(),k.clear(),b.clear(),K.clear(),S=null,D=null,B=[],delete L.dataset.wfLocalSig},close:$}}var qr=600,Ur=18e4,hn=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),_r=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function ht(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Ts(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function jr(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Ts(e)}/s`}function Vr(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Ts(e.downloadedBytes),i=e.totalBytes?` / ${Ts(e.totalBytes)}`:"",o=jr(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${i}${o?` (${o})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function oo(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,c=!1,d=!1,l=!1,m=null,u=!1,g=null,f=null,L=!1,B=null,S=null,D,k=!1,b=!1,K=(v,$)=>{if(!v)return!1;if($!==null&&v.finishedAtUtc){let A=Date.parse(v.finishedAtUtc);if(Number.isFinite(A)&&A<$-5e3)return!1}return!0},_=()=>{Re("updateModal")};Ve({id:"updateModal",onClose:_}),a.onclick=_;let p=(v,$)=>{L===v&&!$||(L=v,v&&B===null?B=Date.now():v||(B=null),t.onReconnectingChange(v,$))},w=()=>{D!==void 0&&(window.clearTimeout(D),D=void 0)},C=()=>{w(),D=window.setTimeout(()=>{V()},qr)},R=v=>{i=v,m=null,t.onStatusLoaded?.(v)},O=v=>{let $=f,A=K(v.lastResult,$)?v.lastResult:null,E=A?v:{...v,lastResult:null};if(w(),u=!1,g=null,f=null,S=null,p(!1),R(E),q(),A&&(A.rolledBack||!A.succeeded)){let P=A.message||(A.rolledBack?`更新失败并已自动回滚至 ${ht(A.fromVersion)}`:`更新未成功（${ht(A.fromVersion)} → ${ht(A.toVersion)}）`);M(P,{isError:!0,durationMs:12e3});return}let W=ht(A?.toVersion||E.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),M(`已热更新至 ${W}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(E),M(`已更新至 ${W}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function V(){if(!k){k=!0;try{let v=await e.getUpdateStatus();if(u&&g&&v.bootId&&v.bootId!==g){O(v);return}if(R(v),v.state==="Switching"){u=!0,g||(g=v.bootId),f===null&&(f=Date.now()),p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),q(),C();return}if(hn.has(v.state)){q(),C();return}w();let $=u;u=!1,g=null,f=null,p(!1),q(),$&&v.state==="Failed"&&v.errorMessage&&M(`更新失败：${v.errorMessage}`,{isError:!0})}catch{if(u||L||i?.state==="Switching"){if(L||p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(B?Date.now()-B:0)>=Ur){w(),u=!1,p(!1),S="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",q(),M(S,{isError:!0});return}q(),C()}else w()}finally{k=!1}}}function I(){w(),C()}async function Q(){o=!0,m=null,Ft("updateModal")&&q();try{let v=await e.getUpdateStatus();return R(v),hn.has(v.state)&&(v.state!=="Checking"&&(u=!0,g||(g=v.bootId),f===null&&(f=Date.now())),v.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),I()),v}catch(v){return m=v.message||"读取更新状态失败",null}finally{o=!1,Ft("updateModal")&&q()}}async function F(){if(!(r||u||L)){r=!0,S=null,m=null,q();try{let v=await e.checkForUpdates();R(v),v.state==="Failed"&&v.errorMessage?M(`检查更新失败：${v.errorMessage}`,{isError:!0}):v.lastCheck&&(v.lastCheck.hasUpdate?M(`发现新版本 ${ht(v.lastCheck.latestVersion)}`):M("当前已是最新版本"))}catch(v){let $=v.message||"检查更新失败";m=$,M(`检查更新失败：${$}`,{isError:!0})}finally{r=!1,q()}}}async function y(){if(!i||!i.lastCheck?.canApply||u||L)return;let v=i.activeMergeCount>0||i.activeTestCount>0;if(!(l&&v&&!await Ze(`当前仍有 ${i.activeMergeCount} 个在途合并与 ${i.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){g=i.bootId,u=!0,f=Date.now(),S=null,m=null,q();try{let $=await e.applyUpdate(l);if(R($),$.bootId&&g&&$.bootId!==g){O($);return}$.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),hn.has($.state)?(q(),I()):(u=!1,g=null,f=null,q(),$.state==="Failed"&&$.errorMessage&&M(`启动热更新失败：${$.errorMessage}`,{isError:!0}))}catch($){let A=$.message||"触发更新失败";u=!1,g=null,f=null,m=A,q(),M(`触发更新失败：${A}`,{isError:!0})}}}async function h(){if(!c){c=!0,q();try{let v=await e.cancelUpdate();R(v),hn.has(v.state)||(w(),u=!1,g=null,f=null,p(!1)),M("已请求取消更新")}catch(v){M(`取消更新失败：${v.message}`,{isError:!0})}finally{c=!1,q()}}}async function x(){if(!d){d=!0,q();try{let v=await e.dismissUpdateResult();R(v)}catch(v){M(`关闭更新结果提示失败：${v.message}`,{isError:!0})}finally{d=!1,q()}}}function q(){if(!Ft("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(m||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let ae=n.querySelector("#updateRetryLoadBtn");ae&&(ae.onclick=()=>{Q()});return}let v=i,$=v.installMode==="ReleaseBundle",A=$?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',E=qt(v.currentCommit),W=r||L||hn.has(v.state),P=L||hn.has(v.state),N=!L&&_r.has(v.state),H=$?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(v.effectiveFeedUrl||v.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${W?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(v.gitBranch||"未知分支")}${v.gitUpstream?` → ${s(v.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,X="";if(v.lastResult){let ae=v.lastResult,Te=ae.rolledBack||!ae.succeeded?"banner-err":"banner-ok",xe=ae.rolledBack?`上次更新失败，已自动回滚至 ${ht(ae.fromVersion)}`:ae.succeeded?`已成功更新：${ht(ae.fromVersion)} → ${ht(ae.toVersion)}`:`上次更新未成功（${ht(ae.fromVersion)} → ${ht(ae.toVersion)}）`;X=`
        <div class="banner ${Te} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(xe)}</strong></div>
            ${ae.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(ae.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(Qe(ae.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${d?"disabled":""}>知道了</button>
        </div>
      `}let se=S||m||(v.state==="Failed"?v.errorMessage:null),U=se?`<div class="banner banner-err">${s(se)}</div>`:"",J="";if(P){let ae=Vr(v,L),ve=ae.percent!==null?`${Math.max(2,Math.min(100,ae.percent))}%`:"100%",Te=L||v.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",xe=L||v.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Me=L||v.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${v.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";J=`
        <div class="${xe}">
          <div class="test-progress-head">
            <span><strong>${s(ae.title)}</strong></span>
            <span class="test-progress-meta">${s(ae.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Te}" style="width:${ve};"></span>
          </div>
          ${Me}
          ${N?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${c?"disabled":""}>${c?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let te="",ne=v.lastCheck;if(ne&&!L&&v.state!=="Switching")if(!ne.hasUpdate)te=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(ht(ne.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(Qe(ne.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ae=[];ne.assetSizeBytes&&ae.push(`<span class="tag">包体积 ${s(Ts(ne.assetSizeBytes))}</span>`),ne.latestCommit&&ae.push(`<span class="tag mono">${s(qt(ne.latestCommit))}</span>`),!$&&ne.behindCount>0&&ae.push(`<span class="tag tag-hash">落后 ${ne.behindCount} 提交</span>`),!$&&ne.aheadCount>0&&ae.push(`<span class="tag tag-warn">领先 ${ne.aheadCount} 提交</span>`),!$&&ne.dirtyFileCount>0&&ae.push(`<span class="tag tag-warn">未提交改动 ${ne.dirtyFileCount} 项</span>`),ne.publishedAtUtc&&ae.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(Qe(ne.publishedAtUtc))}</span>`);let ve=v.activeMergeCount>0||v.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${v.activeMergeCount}</strong> 个在途合并、<strong>${v.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",Te=ne.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(ne.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,xe=ne.canApply&&!P?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${l?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";te=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(Qe(ne.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(ht(ne.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(ht(ne.latestVersion))}</strong>
              ${ae.join("")}
            </div>
            ${ne.releaseNotes?`<pre class="update-notes-pre">${s(ne.releaseNotes)}</pre>`:""}
            ${ve}
            ${Te}
            ${xe}
          </div>
        `}else!ne&&!P&&(te=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let ie=!!(ne?.hasUpdate&&ne?.canApply&&!W),ye=!!ne?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(ht(v.currentVersion))}</span>
            ${E?`<span class="tag mono" title="${s(v.currentCommit)}">${s(E)}</span>`:""}
            ${A}
          </div>
          ${v.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(Qe(v.builtAtUtc))}</span>`:""}
        </div>
        ${v.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(v.installDirectory)}</div>`:""}
        ${H}
      </div>

      ${X}
      ${U}
      ${J}
      ${te}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${W?"disabled":""}>
          ${we("refresh",13)}<span>${r?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${ye?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ie?"":"disabled"}>
              ${we("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let fe=n.querySelector("#updateEditFeedBtn");fe&&(fe.onclick=()=>{_(),t.onOpenUpdateFeedSettings()});let ee=n.querySelector("#updateDismissResultBtn");ee&&(ee.onclick=()=>{x()});let pe=n.querySelector("#updateCancelBtn");pe&&(pe.onclick=()=>{h()});let Z=n.querySelector("#updateForceDuringMergeCb");Z&&(Z.onchange=()=>{l=Z.checked});let le=n.querySelector("#updateCheckBtn");le&&(le.onclick=()=>{F()});let re=n.querySelector("#updateApplyBtn");re&&(re.onclick=()=>{y()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=_)}return{open(){qe("updateModal"),q(),Q()},close:_,async loadInitialStatus(){try{let v=await e.getUpdateStatus();if(R(v),hn.has(v.state)&&(v.state!=="Checking"&&(u=!0,g=v.bootId,f===null&&(f=Date.now())),v.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),I()),!b&&v.lastResult){b=!0;let $=v.lastResult;$.rolledBack?M(`上次更新失败，已自动回滚至 ${ht($.fromVersion)}${$.message?`：${$.message}`:""}`,{isError:!0,durationMs:12e3}):$.succeeded?M(`已成功热更新至 ${ht($.toVersion)}`,{durationMs:6e3}):M(`上次更新未完成：${$.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return v}catch{return null}}}}var zr=600,ro=6e4;function Kr(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} 小时 ${o} 分钟`:`${i} 小时`;let r=Math.floor(i/24),c=i%24;return c>0?`${r} 天 ${c} 小时`:`${r} 天`}function io(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,c=null,d="normal",l=null,m=null,u=null,g,f=!1,L=()=>{Re("systemModal")};Ve({id:"systemModal",onClose:L}),a.onclick=L;let B=()=>{g!==void 0&&(window.clearTimeout(g),g=void 0)},S=(R,O)=>{d=R,t.onLifecycleModeChange(R,O)},D=()=>{B(),g=window.setTimeout(()=>{k()},zr)};async function k(){if(!(f||d!=="restarting")){f=!0;try{let R=await e.getSystemStatus();if(l&&R.bootId&&R.bootId!==l){B(),i=R,r=null,u=null,l=null,m=null,c=null,S("normal"),e.resumeAutoSync(),Ft("systemModal")&&C(),M(`AgentBoard 已重启完成（PID ${R.pid}）`),await t.onRestartCompleted();return}if((m?Date.now()-m:0)>=ro){B(),u="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",S("normal"),Ft("systemModal")&&C(),M(u,{isError:!0});return}D()}catch{if((m?Date.now()-m:0)>=ro){B(),u="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",S("normal"),Ft("systemModal")&&C(),M(u,{isError:!0});return}D()}finally{f=!1}}}async function b(){if(d!=="restarting"){o=!0,r=null,Ft("systemModal")&&C();try{i=await e.getSystemStatus(),r=null,u=null,d==="stopped"&&(S("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(R){r=R.message||"无法连接到 AgentBoard 服务"}finally{o=!1,Ft("systemModal")&&C()}}}function K(R){if(!R)return"";let O=[];return R.runningTaskCount>0&&O.push(`${R.runningTaskCount} 个进行中工单`),R.activeMergeCount>0&&O.push(`${R.activeMergeCount} 个在途合并`),R.activeTestCount>0&&O.push(`${R.activeTestCount} 个在途测试`),O.join("、")}async function _(){if(c||d==="restarting")return;let R=K(i),O=R?`当前仍有 ${R}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Ze(O,"重启 AgentBoard","确认重启",!1)){c="restart",r=null,u=null,l=i?.bootId||null,C();try{let I=await e.restartSystem();!l&&I.bootId&&(l=I.bootId),c=null,m=Date.now(),S("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),C(),D()}catch(I){c=null;let Q=I.message||"发起重启失败";r=Q,C(),M(`重启失败：${Q}`,{isError:!0})}}}async function p(){if(c||d==="restarting")return;let R=K(i),O=R?`当前仍有 ${R}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Ze(O,"关闭 AgentBoard","确认关闭",!0)){c="shutdown",r=null,u=null,C();try{await e.shutdownSystem(),c=null,B(),e.stopAutoSync(),S("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),C(),M("已发送关闭指令，AgentBoard 服务正在停止")}catch(I){c=null;let Q=I.message||"发起关闭失败";r=Q,C(),M(`关闭失败：${Q}`,{isError:!0})}}}async function w(){if(!o){o=!0,r=null,C();try{let R=await e.getSystemStatus();i=R,S("normal"),e.resumeAutoSync(),M(`已重新连接到 AgentBoard（PID ${R.pid}）`),await t.onRestartCompleted()}catch(R){r=R.message||"服务尚未启动，暂时无法连接",M("AgentBoard 服务尚未运行",{isError:!0})}finally{o=!1,Ft("systemModal")&&C()}}}function C(){let R=i,O=d==="restarting",V=d==="stopped",I=!!R?.isUpdating,Q=O||V||I||c!==null,F=R?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(ht(R.version))}</span>
              <span class="tag">${R.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${R.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${R.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${s(R.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${s(Qe(R.startedAtUtc))}">${s(Kr(R.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${R.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${R.runningTaskCount} 工单 · ${R.activeMergeCount} 合并 · ${R.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",y="";if(O)y=`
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
      `;else if(V)y=`
        <div class="banner banner-warn system-stopped-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>AgentBoard 后台服务已关闭</strong></div>
            <div style="margin-top:3px;font-size:11.5px;line-height:1.45;">
              自动同步已暂停。如需恢复使用，请手动重新启动服务（或重新触发客户端自动启动）后点击右侧「重新连接」。
            </div>
          </div>
          <button type="button" id="systemReconnectBtn" class="btn btn-primary btn-xs" ${o?"disabled":""}>
            ${o?"连接中...":"重新连接"}
          </button>
        </div>
      `;else if(I)y=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let E=K(R);E&&(y=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(E)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let h=u||r,x=h?`<div class="banner banner-err">${s(h)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${F}
        ${y}
        ${x}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${we("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${Q?"disabled":""}>
              ${we("refresh",13)}<span>${c==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${we("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${Q?"disabled":""}>
              ${we("power",13)}<span>${c==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${V?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||O?"disabled":""}>
              ${we("refresh",12)}<span>${o?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let q=n.querySelector("#systemRestartBtn");q&&(q.onclick=()=>{_()});let v=n.querySelector("#systemShutdownBtn");v&&(v.onclick=()=>{p()});let $=n.querySelector("#systemRefreshBtn");$&&($.onclick=()=>{b()});let A=n.querySelector("#systemReconnectBtn");A&&(A.onclick=()=>{w()})}return{open(){qe("systemModal"),C(),d!=="restarting"&&d!=="stopped"&&b()},reconnect(){return w()},getMode(){return d}}}var vn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function lo(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function co(e,t={}){let n=lo(t.initialColor||vn[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${we("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${vn.map(d=>`
          <button type="button" class="color-preset-dot ${d.toLowerCase()===n?"is-active":""}" data-preset-color="${d}" style="background:${d};" title="${d}" aria-label="选择颜色 ${d}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),c=(d,l)=>{n=lo(d,n),a.value=n,o.value=n,i.style.background=n;for(let m of r)m.classList.toggle("is-active",(m.dataset.presetColor||"").toLowerCase()===n);l&&t.onChange?.(n)};a.addEventListener("input",()=>{c(a.value,!0)}),o.addEventListener("input",()=>{let d=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&c(d,!0)}),o.addEventListener("blur",()=>{c(o.value,!0)});for(let d of r)d.onclick=()=>{c(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>c(d,!1)}}function uo(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),c=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),l=document.getElementById("tagDesc"),m=document.getElementById("tagDefaultModelHost"),u=document.getElementById("tagDefaultPreset"),g=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),L=document.getElementById("tagWorkflowMeta"),B=document.getElementById("tagWorkflowInputsHost"),S=document.getElementById("tagPromptHint"),D=document.getElementById("tagSortOrder"),k=document.getElementById("tagDeletePolicy"),b=co(d,{initialColor:vn[0]}),K=null,_=null,p=null,w=[],C=[],R={},O=0,V=async(x=!0,q)=>{try{let v=++O;R=x?{...R,...Bt(B)}:{};let $=q!==void 0?q||"":f.value;$&&!Array.from(f.options).some(E=>E.value===$)&&(f.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s($)}">${s($)}</option>`,f.value=$);try{w=await jt(e,K?.activeRepositoryId)}catch{w=[]}if(v!==O)return;f.innerHTML=_t(w,$,"（不指定 / 继承父级或默认）"),f.value=$;let A=w.find(E=>E.canonicalRef===$);if(L.textContent=A?[A.description,A.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!$){C=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{C=await Vt(e,$)}catch{C=[]}if(v!==O)return;B.innerHTML=nn(C,R,!1,"tag")}catch{}},I=(x,q="")=>{if(!K)return;let v=Nt(K.snapshot?.tags||[]);c.innerHTML=['<option value="">（根级标签）</option>',...v.filter(E=>E.tag.id!==x).map(E=>`<option value="${E.tag.id}">${"　".repeat(E.depth)}${s(E.tag.name)}</option>`)].join("");let $=pt(K);p?p.setState({boardState:K,adapterName:$,value:q,includeTierOptions:!0}):p=Mt(m,{transport:e,boardState:K,adapterName:$,value:q,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let A=[...new Set(["default",...K.config?.verifyPresets||[],"skip"])];u.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...A.map(E=>`<option value="${s(E)}">${E==="default"?"默认验证":E==="skip"?"跳过验证":s(E)}</option>`)].join("")},Q=(x=null)=>{_=null,o.textContent=x?`新建子标签（父标签 #${x}）`:"新建标签",i.reset(),b.setValue(vn[0]),D.value="0",g.value="",R={},f.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',f.value="",I(null,""),c.value=x?String(x):"",V(!1,"")},F=x=>{_=x.id,o.textContent=`编辑标签 #${x.id}：${x.name}`,I(x.id,x.defaultModel||""),r.value=x.name,c.value=x.parentId?String(x.parentId):"",b.setValue(x.color||vn[0]),l.value=x.description||"",u.value=x.defaultVerifyPreset||"",g.value=x.defaultRequireWalkthrough===!0?"true":x.defaultRequireWalkthrough===!1?"false":"",R=x.defaultWorkflowInputs?{...x.defaultWorkflowInputs}:{},S.value=x.promptHint||"",D.value=String(x.sortOrder||0),V(!0,x.defaultWorkflowId||"")},y=()=>{if(!K)return;let x=K.snapshot?.tags||[],q=Nt(x);if(q.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=q.map(({tag:$,depth:A})=>`
      <div class="tag-tree-row" style="padding-left:${A*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s($.color)};"></span>
          <strong>${s($.name)}</strong>
          ${$.defaultModel?`<span class="tag">${s($.defaultModel)}</span>`:""}
          ${$.defaultVerifyPreset?`<span class="tag">${s($.defaultVerifyPreset)}</span>`:""}
          ${$.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(Ut($.defaultWorkflowId))}</span>`:""}
          ${$.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':$.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${$.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${$.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${$.id}">删</button>
        </div>
      </div>
    `).join("");let v=new Map((K.snapshot?.tags||[]).map($=>[$.id,$]));a.querySelectorAll("[data-add-child]").forEach($=>{$.onclick=()=>Q(Number($.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach($=>{$.onclick=()=>{let A=v.get(Number($.dataset.editTag));A&&F(A)}}),a.querySelectorAll("[data-del-tag]").forEach($=>{$.onclick=()=>{let A=Number($.dataset.delTag);(async()=>{try{await e.deleteTag(A,k.value),M("标签已移除"),_===A&&Q(),await t()}catch(E){M(`删除失败：${E.message}`)}})()}})},h=()=>{p?.destroy(),p=null,Re("tagModal")};return Ve({id:"tagModal",onClose:h}),document.getElementById("closeTagModalBtn").onclick=h,document.getElementById("resetTagFormBtn").onclick=()=>Q(),f.onchange=()=>{R={},V(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let x=await e.seedDefaultTags();M(x.createdCount>0?`已补充导入 ${x.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(x){M(`导入默认标签失败：${x.message}`)}})()},i.addEventListener("submit",x=>{x.preventDefault(),(async()=>{try{let q=c.value?Number(c.value):null,v={name:r.value.trim(),color:b.getValue()||vn[0],description:l.value.trim(),sortOrder:Number(D.value)||0},$=p?.getValue()||"",A=f.value?sn({...R,...Bt(B)}):void 0;_!==null?(q!==null?v.parentId=q:v.clearParentId=!0,$?v.defaultModel=$:v.clearDefaultModel=!0,u.value?v.defaultVerifyPreset=u.value:v.clearDefaultVerifyPreset=!0,g.value==="true"?v.defaultRequireWalkthrough=!0:g.value==="false"?v.defaultRequireWalkthrough=!1:v.clearDefaultRequireWalkthrough=!0,f.value?(v.defaultWorkflowId=f.value,A?v.defaultWorkflowInputs=A:v.clearDefaultWorkflowInputs=!0):(v.clearDefaultWorkflowId=!0,v.clearDefaultWorkflowInputs=!0),S.value.trim()?v.promptHint=S.value.trim():v.clearPromptHint=!0,await e.updateTag(_,v),M("标签已更新")):(q!==null&&(v.parentId=q),$&&(v.defaultModel=$),u.value&&(v.defaultVerifyPreset=u.value),g.value==="true"?v.defaultRequireWalkthrough=!0:g.value==="false"&&(v.defaultRequireWalkthrough=!1),f.value&&(v.defaultWorkflowId=f.value,A&&(v.defaultWorkflowInputs=A)),S.value.trim()&&(v.promptHint=S.value.trim()),await e.createTag(v),M("标签已创建")),Q(),await t()}catch(q){M(`保存标签失败：${q.message}`)}})()}),{open(x){K=x,Q(),y(),qe("tagModal",{focusSelector:"#tagName"})},refresh(x){K=x,n.classList.contains("hidden")||(p?.setState({boardState:x}),y())}}}function po(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),c=document.getElementById("inDesc"),d=document.getElementById("inPriority"),l=document.getElementById("inMode"),m=document.getElementById("taskWorkflowLockNotice"),u=document.getElementById("taskWorkflowWrap"),g=document.getElementById("inWorkflowId"),f=document.getElementById("inWorkflowMeta"),L=document.getElementById("inWorkflowInputsHost"),B=document.getElementById("inAutoMerge"),S=document.getElementById("inParentTask"),D=document.getElementById("taskTierShortcutHost"),k=document.getElementById("inAdapter"),b=document.getElementById("inModelSelectorHost"),K=document.getElementById("inPreset"),_=document.getElementById("inRequireWalkthrough"),p=document.getElementById("publishFieldWrap"),w=document.getElementById("inPublish"),C=document.getElementById("tagPicker"),R=document.getElementById("depSearchInput"),O=document.getElementById("depShowDone"),V=document.getElementById("depSelectedChips"),I=document.getElementById("depPicker"),Q=document.getElementById("submitTaskBtn"),F=document.getElementById("taskAddImgBtn"),y=document.getElementById("taskAddFileBtn"),h=document.getElementById("taskAttImageInput"),x=document.getElementById("taskAttFileInput"),q=document.getElementById("taskAttDropZone"),v=document.getElementById("taskAttEmptyHint"),$=document.getElementById("taskAttList"),A=null,E=null,W=new Set,P=new Set,N=[],H=new Set,X=0,se=!1,U=!1,J=!1,te=!1,ne=!1,ie=null,ye=!0,fe="",ee=null,pe=[],Z=[],le={},re=0;_.onchange=()=>{J=!0};let ue=()=>!!E?.workflowRunId,ae=async(he=!0,ce)=>{try{let $e=l.value==="Workflow",Ee=ue();if(m.classList.toggle("hidden",!Ee),l.disabled=Ee,g.disabled=Ee,u.classList.toggle("hidden",!$e),!$e){f.textContent="",L.classList.add("hidden"),L.innerHTML="";return}let We=++re;le=he?{...le,...Bt(L)}:{};let j=ce!==void 0?ce||"":g.value||E?.workflowId||"";j&&!Array.from(g.options).some(z=>z.value===j)&&(g.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(j)}">${s(j)}</option>`,g.value=j);try{pe=await jt(e,A?.activeRepositoryId)}catch{pe=[]}if(We!==re)return;g.innerHTML=_t(pe,j),g.value=j;let G=pe.find(z=>z.canonicalRef===j);if(f.textContent=G?[G.description,G.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):j?"":"请选择要执行的工作流模板",!j){Z=[],L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{Z=await Vt(e,j)}catch{Z=[]}if(We!==re)return;L.innerHTML=nn(Z,le,Ee,"task")}catch{}},ve=()=>{an(D,A,{adapterName:k.value,model:ie||ee?.getValue()||""},{onSelectTier:(ce,$e)=>{if(se=!0,ye=!1,ie=ce,$e.isConfigured){if(A?.adapters?.some(Ee=>Ee.name.toLowerCase()===$e.adapterName.toLowerCase())){let Ee=A.adapters.find(We=>We.name.toLowerCase()===$e.adapterName.toLowerCase()).name;k.value=Ee}Ne(k.value,$e.model)}else Ne(k.value,ce),M(`${ce.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);ve()},onOpenTierConfig:n?()=>{n()}:void 0});let he=D.querySelector(".tier-shortcut-bar");if(he&&A){let ce=pt(A),$e=A.config?.defaultModel||"pro",Ee=document.createElement("button");Ee.type="button",Ee.className=`btn btn-xs${ye?" btn-primary":""}`,Ee.title=`跟随当前默认配置（${ce} / ${$e}），默认配置变更时未开始工单会自动同步`,Ee.textContent=ye?"✓ 跟随默认":"跟随默认",Ee.onclick=()=>{se=!0,ye=!0,ie=null,k.value=ce,Ne(ce,$e)},he.appendChild(Ee)}},Te=()=>JSON.stringify({title:r.value,desc:c.value,priority:d.value,mode:l.value,workflowId:g.value,workflowInputs:l.value==="Workflow"?{...le,...Bt(L)}:{},autoMerge:B.value,parent:S.value,adapter:k.value,model:ee?.getValue()||"",preset:K.value,walkthrough:_.checked,publish:w.checked,deps:[...W].sort((he,ce)=>he-ce),tags:[...P].sort((he,ce)=>he-ce),attIds:N.map(he=>he.id)}),xe=()=>a.classList.contains("hidden")?!1:X>0||H.size>0?!0:Te()!==fe,Me=()=>{v.classList.toggle("hidden",N.length>0||X>0);let he=X>0?`<span class="tag tag-wait">⏳ 正在上传 ${X} 个附件...</span>`:"";$.innerHTML=ds(N,e)+he,In($,N,e,{onRemovePending:async ce=>{N=N.filter($e=>$e.id!==ce.id),Me(),H.has(ce.id)&&(H.delete(ce.id),await e.deleteAttachment(ce.id).catch(()=>{}))}})},Fe=async he=>{if(he.length!==0){X+=he.length,Me();try{let ce=await jn(he,e,{maxCount:50,currentCount:N.length});for(let $e of ce)N.push($e),H.add($e.id);ce.length>0&&M(`已添加 ${ce.length} 个附件`)}catch(ce){M(`上传附件失败：${ce.message}`)}finally{X=Math.max(0,X-he.length),Me()}}};F.onclick=()=>{h.value="",h.click()},y.onclick=()=>{x.value="",x.click()},h.onchange=()=>{let he=h.files?Array.from(h.files):[];he.length>0&&Fe(he)},x.onchange=()=>{let he=x.files?Array.from(x.files):[];he.length>0&&Fe(he)},on(q,he=>{Fe(he)}),on(c,he=>{Fe(he)}),c.addEventListener("paste",he=>{let ce=Mn(he.clipboardData);ce.length>0&&(he.preventDefault(),Fe(ce))});let Ne=(he,ce)=>{if(!A)return;let $e=A.modelsByAdapter?.[he]||[],Ee=ce||$e[0]?.modelId||"";ee?ee.setState({boardState:A,adapterName:he,value:Ee}):ee=Mt(b,{transport:e,boardState:A,adapterName:he,value:Ee,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{se=!0,ye=!1,ie=null,ve()}}),ve()},mt=()=>{if(!A)return;let he=Nt(A.snapshot.tags||[]);if(he.length===0){C.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}C.innerHTML=he.map(({tag:ce,depth:$e})=>{let Ee=P.has(ce.id)?"checked":"",We=[ce.defaultModel?`模型:${ce.defaultModel}`:"",ce.defaultVerifyPreset?`验证:${ce.defaultVerifyPreset}`:"",ce.defaultWorkflowId?`工作流:${ce.defaultWorkflowId}`:"",ce.defaultRequireWalkthrough===!0?"需WT":ce.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${$e*14+4}px;">
          <input type="checkbox" value="${ce.id}" ${Ee} />
          <span class="color-dot" style="background:${s(ce.color)};"></span>
          <span>${s(ce.name)}</span>
          ${We?`<span class="task-id">(${s(We)})</span>`:""}
        </label>
      `}).join(""),C.querySelectorAll('input[type="checkbox"]').forEach(ce=>{ce.onchange=()=>{let $e=Number(ce.value);ce.checked?P.add($e):P.delete($e),!E&&A&&yt(A.snapshot?.tags||[])}})},yt=he=>{let ce=new Map(he.map(G=>[G.id,G])),$e=null,Ee=null,We=null,ze=null,j=null;for(let G of P){let z=G,oe=new Set;for(;z&&!oe.has(z);){oe.add(z);let be=ce.get(z);if(!be)break;!$e&&be.defaultModel&&($e=be.defaultModel),!Ee&&be.defaultVerifyPreset&&(Ee=be.defaultVerifyPreset),!ze&&be.defaultWorkflowId?(ze=be.defaultWorkflowId,be.defaultWorkflowInputs&&Object.keys(be.defaultWorkflowInputs).length>0&&(j={...be.defaultWorkflowInputs})):!j&&be.defaultWorkflowInputs&&Object.keys(be.defaultWorkflowInputs).length>0&&(j={...be.defaultWorkflowInputs}),We===null&&typeof be.defaultRequireWalkthrough=="boolean"&&(We=be.defaultRequireWalkthrough),z=be.parentId}}if(!se&&$e){let G=un($e);if(G&&A){ye=!1,ie=G;let z=Un(A,G);if(z.isConfigured){let oe=(A.adapters||[]).find(be=>be.name.toLowerCase()===z.adapterName.toLowerCase());oe&&(k.value=oe.name),Ne(k.value,z.model)}else Ne(k.value,$e)}else ye=!1,ie=null,Ne(k.value,$e)}else if(!se&&!$e&&A){ye=!0,ie=null;let G=pt(A);k.value=G,Ne(G,A.config?.defaultModel||"pro")}if(!U&&Ee&&(K.value=Ee),!J){let G=!!S.value;_.checked=G?!1:We!==null?We:!!A?.config?.requireWalkthroughByDefault}!te&&!ne&&(ze?(l.value="Workflow",le=j?{...j}:{},ae(!0,ze)):l.value==="Workflow"&&(l.value="AutoImplement",g.value="",le={},ae(!1,"")))},Be=()=>{if(!A)return;let he=A.snapshot?.tasks||[],ce=new Map((A.snapshot?.tags||[]).map(G=>[G.id,G])),$e=new Map(he.map(G=>[G.id,G])),Ee=R.value.trim().toLowerCase(),We=O.checked,ze=E?.id??-1;W.size===0?V.innerHTML='<span class="task-id">未选择前置工单</span>':(V.innerHTML=[...W].map(G=>{let z=$e.get(G),oe=z?`#${z.id} ${z.title}`:`#${G}`;return`<span class="chip">#${G} ${s(z?z.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${G}" title="${s(oe)}">×</button></span>`}).join(""),V.querySelectorAll("[data-remove-dep]").forEach(G=>{G.onclick=()=>{W.delete(Number(G.dataset.removeDep)),Be()}}));let j=he.filter(G=>!G.isArchived&&G.id!==ze&&G.status!=="Cancelled").filter(G=>We||G.status!=="Done"||W.has(G.id)).filter(G=>{if(!Ee)return!0;let z=Ee.startsWith("#")?Ee.slice(1):Ee,oe=(G.tagIds||[]).map(be=>ce.get(be)?.name||"").join(" ").toLowerCase();return String(G.id).includes(z)||G.title.toLowerCase().includes(Ee)||(ft[G.status]||G.status).toLowerCase().includes(Ee)||oe.includes(Ee)}).sort((G,z)=>{let oe=G.status==="Done"?1:0,be=z.status==="Done"?1:0;return oe!==be?oe-be:z.id-G.id});I.innerHTML=j.length>0?j.slice(0,80).map(G=>{let z=W.has(G.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${G.id}" ${z} />
              <span class="status-badge st-${s(G.status)}">${s(ft[G.status]||G.status)}</span>
              <span class="task-key task-key-sm">#${G.id}</span>
              <span class="picker-text">${s(G.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',I.querySelectorAll('input[type="checkbox"]').forEach(G=>{G.onchange=()=>{let z=Number(G.value);G.checked?W.add(z):W.delete(z),Be()}})};k.onchange=()=>{se=!0,ye=!1,ie=null;let he=k.value,ce=ee?.getValue()||"",$e=A?.modelsByAdapter?.[he]||[],Ee=$e.some(We=>We.modelId.toLowerCase()===ce.toLowerCase());Ne(he,Ee?ce:$e[0]?.modelId||ce)},K.onchange=()=>{U=!0},l.onchange=()=>{te=!0,ae(!0)},g.onchange=()=>{ne=!0,le={},ae(!1,g.value)},S.onchange=()=>{!E&&A&&yt(A.snapshot?.tags||[])},R.oninput=Be,O.onchange=Be;let xt=(he,ce,$e,Ee,We,ze)=>{A=he,k.innerHTML=(he.adapters||[]).map(z=>`<option value="${s(z.name)}">${s(z.displayName||z.name)} (${z.isAvailable?"就绪":"未连"})</option>`).join(""),k.value=Ee;let j=[...new Set(["default",...he.config?.verifyPresets||[],"skip"])];K.innerHTML=j.map(z=>`<option value="${s(z)}">${z==="default"?"默认验证":z==="skip"?"跳过验证":s(z)}</option>`).join(""),K.value=j.includes(ze)?ze:"default";let G=(he.snapshot?.tasks||[]).filter(z=>!z.isArchived&&z.id!==ce&&z.status!=="Cancelled");S.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...G.map(z=>`<option value="${z.id}">#${z.id} [${s(ft[z.status]||z.status)}] ${s(z.title)}</option>`)].join(""),S.value=$e?String($e):"",Ne(Ee,We),R.value="",O.checked=!1,mt(),Be()},He=(he,ce=null,$e)=>{E=null,se=!1,U=!1,J=!1,te=!1,ne=!1,ye=!0,ie=null,W=new Set,P=new Set,N=[],H=new Set,X=0,Z=[],le={},i.textContent=ce?`派发子工单（父工单 #${ce}）`:"新建工单",Q.textContent="创建工单",p.classList.remove("hidden"),o.reset(),d.value="50",l.value="AutoImplement",l.disabled=!1,g.disabled=!1,g.innerHTML='<option value="">— 请选择工作流模板 —</option>',g.value="",B.value=he.config.autoMergeByDefault?"true":"false",_.checked=ce?!1:!!he.config.requireWalkthroughByDefault,w.checked=!0,xt(he,null,ce,pt(he),he.config.defaultModel||"pro","default"),ae(!1,""),Me(),$e?.title&&(r.value=$e.title),$e?.description&&(c.value=$e.description),fe=Te(),qe("taskModal",{focusSelector:"#inTitle"})},Oe=(he,ce,$e)=>{if(E=ce,se=!1,U=!0,J=!0,te=!0,ne=!!ce.workflowId,Z=[],le=ce.workflowInputs?{...ce.workflowInputs}:{},ye=ce.modelSource==="default",ie=ce.modelSource?.startsWith("tier:")?un(ce.modelSource.slice(5)):null,W=new Set(ce.dependencyIds||[]),P=new Set(ce.tagIds||[]),N=$e?[...$e]:[],H=new Set,X=0,i.textContent=`编辑工单 #${ce.id}`,Q.textContent="保存修改",p.classList.add("hidden"),r.value=ce.title,c.value=ce.description,d.value=String(ce.priority),!Array.from(l.options).some(ze=>ze.value===ce.executionMode)&&ce.executionMode){let ze=document.createElement("option");ze.value=ce.executionMode,ze.textContent=ce.executionMode,ze.hidden=!0,l.appendChild(ze)}l.value=ce.executionMode||"AutoImplement";let We=ce.workflowId||"";if(g.innerHTML=We?`<option value="">— 请选择工作流模板 —</option><option value="${s(We)}">${s(We)}</option>`:'<option value="">— 请选择工作流模板 —</option>',g.value=We,B.value=ce.autoMerge?"true":"false",_.checked=!!ce.requireWalkthrough,xt(he,ce.id,ce.parentTaskId??null,ce.adapterName,ce.model,ce.verifyPreset),ae(!0,We),Me(),fe=Te(),qe("taskModal",{focusSelector:"#inTitle"}),!$e){let ze=ce.id;e.getTask(ze).then(j=>{if(E?.id===ze&&j?.detail?.attachments){let G=N.filter(z=>H.has(z.id));N=[...j.detail.attachments,...G],Me(),fe=Te()}}).catch(()=>{})}},tt=()=>{let he=[...H];H.clear();for(let ce of he)e.deleteAttachment(ce).catch(()=>{})},Je=()=>{tt(),ee?.destroy(),ee=null,Re("taskModal"),E=null,N=[]};return Ve({id:"taskModal",onClose:Je,hasUnsavedChanges:xe,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=Je,document.getElementById("cancelTaskModalBtn").onclick=Je,o.addEventListener("submit",he=>{he.preventDefault(),(async()=>{try{let ce=k.value,$e=ee?.getValue()||"",Ee=!!ee?.isCustomValue(),We=!!ee?.shouldSaveCustom();if(!$e){M("请选择或输入有效的模型 ID");return}if(Ee&&We&&await e.saveModel(ce,$e,$e,"开单时保存的自定义模型"),X>0){M("请等待附件上传完成后再提交");return}let ze=S.value,j=ze?Number(ze):void 0,G=N.map(De=>De.id),z=ue();if(l.value==="Workflow"&&!g.value&&!z){M("选择工作流编排模式时必须指定工作流模板");return}let oe;if(!z&&l.value==="Workflow"&&g.value){let De={...le,...Bt(L)};for(let Ke of Z)if(Ke.required&&!(De[Ke.name]??"").trim()){M(`请填写工作流必填参数：${Ke.name}`);return}oe=sn(De)}let be={title:r.value.trim(),description:c.value.trim(),priority:Number(d.value),executionMode:l.value,autoMerge:B.value==="true",requireWalkthrough:_.checked,verifyPreset:K.value,dependencyIds:[...W],tagIds:[...P],attachmentIds:G};if(E)z?delete be.executionMode:l.value==="Workflow"&&g.value?(be.workflowId=g.value,oe?be.workflowInputs=oe:E.workflowInputs&&Object.keys(E.workflowInputs).length>0&&(be.clearWorkflowInputs=!0)):(E.workflowId&&(be.clearWorkflowId=!0),E.workflowInputs&&Object.keys(E.workflowInputs).length>0&&(be.clearWorkflowInputs=!0)),se&&(ye?be.useDefaultModel=!0:ie?(be.adapterName="auto",be.model=ie):(be.adapterName=ce,be.model=$e)),j?be.parentTaskId=j:be.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(E.status)||delete be.dependencyIds,await e.updateTask(E.id,be),H.clear(),M(`工单 #${E.id} 已保存修改`);else{ye||(ie?(be.adapterName="auto",be.model=ie):se&&(be.adapterName=ce,be.model=$e)),j&&(be.parentTaskId=j),l.value==="Workflow"&&g.value&&(be.workflowId=g.value,oe&&(be.workflowInputs=oe)),be.publishImmediately=w.checked;let De=await e.createTask(be);H.clear(),M(`已创建工单 #${De.id}`)}Je(),await t()}catch(ce){M(`操作失败：${ce.message}`)}})()}),{openCreate:He,openEdit:Oe,refresh:he=>{A=he,a.classList.contains("hidden")||(ee?.setState({boardState:he}),ve())},close:Je}}function mo(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),c=document.getElementById("closeTestProfilerBtn"),d="radar",l=null,m=null,u=null,g="",f="",L=!1,B="Tools/Testing/SmartTest.json",S=!1,D=()=>{a.classList.toggle("active",d==="radar"),i.classList.toggle("active",d==="slow"),o.classList.toggle("active",d==="smart")},k=()=>{if(D(),S&&!l&&d!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}d==="radar"?b():d==="slow"?K():_()},b=()=>{if(!l){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let O=l.latestProfile,V=l.activeDiagnostics||[],I=l.recentRuns||[],Q=(l.flakyTests||[]).filter(W=>W.flakyTransitions>0).length,F=O?`${Number(O.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(O.parallelismEfficiencyRatio??0)*100)}%)`:"-",y=O?st(O.wallDurationMs):"-",h=O?`${O.totalCases} 项（${O.failedCases} 失败）`:"暂无明细",x=V.length>0?V.map(W=>`
            <div class="prof-diag-card ${W.severity==="Error"?"prof-diag-err":W.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(W.code)}</span>
                <strong>${s(W.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(W.message)}</div>
              ${W.suggestion?`<div class="prof-diag-sug">💡 ${s(W.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',q=Array.isArray(O?.stepProfiles)?O.stepProfiles:[],v=O&&q.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${O.taskId} · ${s(O.runId)}）</span></div>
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
              ${q.map(W=>`
                <tr class="${W.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(W.stepCommand)}">${W.isSerialBottleneck?"⚠ ":""}${s(W.shortLabel)}</td>
                  <td>${s(st(W.wallDurationMs))}</td>
                  <td>${W.cumulativeCaseDurationMs>0?s(st(W.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${W.allocatedCores} 核</td>
                  <td>${(W.effectiveParallelism??0)>0?`${Number(W.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${W.totalCases>0?`${W.totalCases}${W.failedCases>0?` (${W.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",$=Math.max(1,...I.map(W=>W.wallDurationMs)),A=I.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${I.length} 次）</span></div>
        <div class="prof-trend-list">
          ${I.slice().reverse().map(W=>{let P=Math.max(4,Math.round(W.wallDurationMs/$*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${W.taskId} · ${s(W.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${W.failedCases>0?"is-fail":""}" style="width:${P}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(st(W.wallDurationMs))} · ${Number(W.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(y)}</div>
          <div class="prof-kpi-sub">${s(h)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(F)}</div>
          <div class="prof-kpi-sub">${O?`配额 ${O.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${V.length}</div>
          <div class="prof-kpi-sub">${l.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${Q}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${x}</div>
      ${v}
      ${A}
    `;let E=document.getElementById("profCreateOptTaskBtn");E&&(E.onclick=()=>{let W=[];if(V.length>0){W.push("## 检测到的测试瓶颈告警");for(let P of V)W.push(`- [${P.code}] ${P.title}: ${P.message}${P.suggestion?`（建议：${P.suggestion}）`:""}`);W.push("")}if((l?.slowestSuites||[]).length>0){W.push("## Top 慢测试套件/类");for(let P of(l?.slowestSuites||[]).slice(0,8))W.push(`- ${P.suiteKey}: 中位 ${(P.medianDurationMs/1e3).toFixed(1)}s（占比 ${P.sharePercent}% / ${P.caseCount} 用例）`)}R(),t("优化高耗时测试套件与并行分片效率",W.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},K=()=>{let O=l?.slowestSuites||[],V=l?.latestProfile?.topSlowCases||[],I=l?.flakyTests||[],Q=O.length>0?`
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
              ${O.map(h=>{let x=h.deltaVsBaselineMs?`${h.deltaVsBaselineMs>0?"+":""}${st(h.deltaVsBaselineMs)}`:"-",q=(h.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(h.suiteKey)}</td>
                    <td>${s(st(h.medianDurationMs))}</td>
                    <td>${s(st(h.latestDurationMs))}</td>
                    <td ${q}>${s(x)}</td>
                    <td>${h.caseCount}</td>
                    <td>${Number(h.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',F=V.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${V.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${V.map(h=>`
                <tr>
                  <td class="mono">${s(h.suiteKey)}</td>
                  <td class="mono">${s(h.caseName)}</td>
                  <td>${s(st(h.durationMs))}</td>
                  <td>${s(h.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",y=I.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${I.map(h=>`
                <tr>
                  <td class="mono">${s(`${h.suiteKey}.${h.caseName}`)}</td>
                  <td><strong style="color:${h.flakyTransitions>0?"var(--warn)":"inherit"};">${h.flakyTransitions}</strong></td>
                  <td>${h.passCount} / ${h.failCount}</td>
                  <td class="text-muted">${s(h.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${Q}
      ${F}
      ${y}
    `},_=()=>{let O=m?.configHealth||l?.configHealth,V=O?`${O.status}${O.hotReloaded?" · 已热重载":""}`:"未检测",I=m?.previewSteps||[],Q=(u?.projectGraph?.length?u.projectGraph:m?.projectGraph)||[],F=u?JSON.stringify(u.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(V)}</strong>
          ${O?.preset?`<span class="tag">preset: ${s(O.preset)}</span>`:""}
          ${O?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${s(O?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${s(O?.externalSmartTestPath||"未独立外置")}
        </div>
        ${O?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${O.warnings.map(s).join("；")}</div>`:""}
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(f)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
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

      ${I.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${I.length} 步${m?.detectedPreset?` · 识别生态 ${s(m.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${I.map(A=>`
                <tr>
                  <td>${A.index}</td>
                  <td>${s(A.shortLabel)}</td>
                  <td class="mono">${A.parallelBatchId?s(A.parallelBatchId):"串行"}${A.overrideMaxCpuCores?` · ${A.overrideMaxCpuCores}核(off=${A.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(A.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${Q.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${Q.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${Q.slice(0,20).map(A=>{let E=Array.isArray(A.coveredTestIds)?A.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(A.name)}</strong></td>
                    <td>${A.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(A.directoryPrefix||A.relativePath)}</td>
                    <td class="mono">${E.length>0?s(E.join(", ")):"-"}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${u?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${s(u.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(B)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(u.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(u.notes||[]).map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(F)}</pre>
      `:""}
    `;let y=document.getElementById("profPresetSelect");y.value=g,y.onchange=()=>{g=y.value};let h=document.getElementById("profChangedPathsInput");h.onchange=()=>{f=h.value};let x=document.getElementById("profForceFullCb");x.onchange=()=>{L=x.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{w()},document.getElementById("profGenerateDraftBtn").onclick=()=>{C(!1)};let q=document.getElementById("profWritePathInput");q&&(q.onchange=()=>{B=q.value.trim()||"Tools/Testing/SmartTest.json"});let v=document.getElementById("profCopyDraftBtn");v&&F&&(v.onclick=()=>{gt(F,"已复制推荐 SmartTest JSON")});let $=document.getElementById("profWriteDraftBtn");$&&($.onclick=()=>{(async()=>{let A=(q?.value||B).trim()||"Tools/Testing/SmartTest.json";await Ze(`确定将自动生成的推荐分片配置写入仓库文件 ${A} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await C(!0,A)})()})},p=async()=>{S=!0;try{k(),l=await e.getTestProfiler(15,15)}catch(O){M(`加载测试性能画像失败：${O.message}`)}finally{S=!1;try{k()}catch(O){M(`渲染测试性能画像失败：${O.message}`)}}},w=async()=>{try{let O=f.split(/[,;\n]/).map(V=>V.trim()).filter(Boolean);m=await e.previewSmartTest({preset:g||void 0,changedPaths:O.length>0?O:void 0,forceFull:L}),k()}catch(O){M(`预览智能分片失败：${O.message}`)}},C=async(O,V)=>{try{u=await e.generateSmartTest({preset:g||void 0,writeFile:O,outputPath:V||B}),O?(M(u.writtenFilePath?`已写入 ${u.writtenFilePath}`:"已写入推荐配置文件"),await w()):k()}catch(I){M(`生成推荐分片配置失败：${I.message}`)}},R=()=>{Re("testProfilerModal")};return Ve({id:"testProfilerModal",onClose:R}),c.onclick=R,r.onclick=()=>{d==="smart"?w():p()},a.onclick=()=>{d="radar",k()},i.onclick=()=>{d="slow",k()},o.onclick=()=>{d="smart",k(),m||w()},{open:async()=>{d="radar",qe("testProfilerModal"),await p()},reset:()=>{l=null,m=null,u=null},close:R}}var ho="agentboard.theme",zs=new Set,ln=Gr(),fo=null,go=!1;function Gr(){try{let e=window.localStorage.getItem(ho);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Qr(e){try{window.localStorage.setItem(ho,e)}catch{}}function vo(){return ln}function Gs(){return ln==="light"||ln==="dark"?ln:fo||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Ks(){let e=Gs(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=ln,t.style.colorScheme=e;for(let n of zs)n(e,ln);return e}function yo(){if(!go&&(go=!0,Ks(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{ln==="system"&&Ks()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function bo(e){return ln=e,Qr(e),Ks()}function wo(e){return zs.add(e),()=>zs.delete(e)}function Qs(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var Yr=new Set(["Draft","Blocked","Queued"]),Jr=new Set(["Planning","Running","Waiting","MergeQueued"]),Xr=new Set(["Done","Cancelled"]),ko=8,St=null;function An(e){St&&St.container===e&&(e.removeEventListener("scroll",St.onScroll),e.removeEventListener("click",St.onClick),e.removeEventListener("keydown",St.onKeyDown),St.resizeObserver&&St.resizeObserver.disconnect(),St.scrollRafId!==null&&window.cancelAnimationFrame(St.scrollRafId),St.measureRafId!==null&&window.cancelAnimationFrame(St.measureRafId),St=null),delete e.dataset.vboardMounted}function Mo(e,t){let n=St;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Io(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=Array.isArray(i?.tasks)?i.tasks:[],c=Array.isArray(i?.tags)?i.tags:[],d=new Map(c.map($=>[$.id,$])),l=new Map;for(let $ of i?.scheduledTasks||[])if($.hasOverlapWarning&&$.lastTaskId){let A=l.get($.lastTaskId)||[];A.push($),l.set($.lastTaskId,A)}let m=new Set(i?.staleSessionTaskIds||[]),u=i?.sessionActivities||{},g=i?.unreadMessageCounts||{},f=ii(r,i?.subtaskProgressByTaskId),L=ka(t.testQueue),B=$a(o),S=o?.active??null,D=new Map(r.map($=>[$.id,$])),k=i?.statusEnteredAtUtcByTaskId||{},b={boardState:t,taskById:D,tagById:d,blockingSchedulesByTaskId:l,staleSet:m,sessionActivities:u,unreadCounts:g,subtaskProgressMap:f,testRunByTaskMap:L,mergeEntryByTaskMap:B,activeMerge:S,statusEnteredAtByTask:k,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},K=$=>!$.isArchived&&($.status==="Failed"||$.status==="PlanReady"||$.status==="Waiting"&&$.waitKind==="WorkflowApproval"),_=r.filter(K).sort(($,A)=>{let E=So($,k),W=So(A,k);return E-W||$.id-A.id}),p=r.filter($=>!$.isArchived&&!K($)),w=To(p),C=xo(w),R=p.filter($=>Yr.has($.status)).length,O=p.filter($=>Jr.has($.status)).length,V=p.filter($=>Xr.has($.status)).length,I=p.filter($=>$.status==="Done").map($=>$.id),Q=r.filter($=>!!$.isArchived),F=n.archivedSectionExpanded?Q.length:i.archivedTaskCount??Q.length,y=n.archivedSectionExpanded?To(Q,"desc"):[],h=xo(y),x=Zr(e,b,a),q=e.clientWidth||window.innerWidth||1024;x.lastContainerWidth>0&&Math.abs(q-x.lastContainerWidth)>12&&x.measuredHeights.clear(),x.lastContainerWidth=q,x.ctx=b,x.callbacks=a,x.mainParentIds=C,x.archivedParentIds=h,x.doneIds=I,x.sectionTaskIds={attention:_.map($=>$.id),main:p.map($=>$.id),archived:n.archivedSectionExpanded?Q.map($=>$.id):[]};let v=ei({attentionTasks:_,mainTasksCount:p.length,mainForest:w,mainParentIds:C,notStartedCount:R,inProgressCount:O,completedCount:V,doneIds:I,archivedCountDisplay:F,archivedForest:y,archivedParentIds:h,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:x.sectionTaskIds,containerWidth:q});x.orderedVisibleTaskIds=v.filter($=>$.kind==="task-row").map($=>$.task.id),x.items=v,Js(x),xs(x,!0)}function Zr(e,t,n){if(St&&St.container===e&&e.dataset.vboardMounted==="1")return St;An(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,xs(o,!1)}))},onClick:r=>ai(r,o),onKeyDown:r=>oi(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),Js(o),xs(o,!0)):xs(o,!1)}),o.resizeObserver.observe(e)),St=o,o}function ei(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:c,completedCount:d,doneIds:l,archivedCountDisplay:m,archivedForest:u,archivedParentIds:g,archivedExpanded:f,collapsedTaskIds:L,selectedTaskIds:B,sectionTaskIds:S,containerWidth:D}=e,k=p=>{let w=S[p]||[];if(w.length===0)return"";let C=w.filter(V=>B.has(V)).length,R=C>0&&C===w.length,O=C>0&&C<w.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${p}" title="${R?"取消全选本分区工单":`全选本分区全部 ${w.length} 条工单`}">
        <input type="checkbox" class="section-select-check${O?" is-partial":""}" data-section-select="${p}" ${R?"checked":""} />
      </label>
    `},b=n.filter(p=>p.status==="Failed").length,K=n.filter(p=>p.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${k("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${b>0?`<span class="tag tag-err">需介入 ${b}</span>`:""}
          ${K>0?`<span class="tag tag-warn">待审核 ${K}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${we("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((p,w)=>{t.push({kind:"task-row",key:`task:att:${p.id}`,section:"attention",task:p,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:w===n.length-1,estimatedHeight:Ys(p,D)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${k("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${r}</span>
            <span class="tag tag-plan">进行中 ${c}</span>
            <span class="tag tag-ok">已完成 ${d}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${o.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${we("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${we("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${l.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${we("archive",13)}<span>归档已完成 (${l.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let _=$o(i,L);if(_.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):_.forEach((p,w)=>{t.push({kind:"task-row",key:`task:main:${p.node.task.id}`,section:"main",task:p.node.task,depth:p.depth,hasChildren:p.hasChildren,isExpanded:p.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:p.node.parentInSameSection,isLastInSection:w===_.length-1,estimatedHeight:Ys(p.node.task,D)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&u.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?k("archived"):""}
          <span class="section-collapse-caret">${we(f?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${m}</span>
          <span class="text-faint">${f?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${f&&g.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${we("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${we("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),f){let p=$o(u,L);p.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):p.forEach((w,C)=>{t.push({kind:"task-row",key:`task:arch:${w.node.task.id}`,section:"archived",task:w.node.task,depth:w.depth,hasChildren:w.hasChildren,isExpanded:w.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:w.node.parentInSameSection,isLastInSection:C===p.length-1,estimatedHeight:Ys(w.node.task,D)})})}return t}function Ys(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Js(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function ti(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function xs(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=ti(e.offsets,a,n),c=r;for(;c<n-1&&e.offsets[c+1]<o;)c++;let d=Math.max(0,r-ko),l=Math.min(n-1,c+ko);if(!t&&d===e.lastRenderStart&&l===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=l;let m=[];for(let g=d;g<=l;g++)m.push(si(e.items[g],e.ctx));let u=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(u)}px, 0)`,e.windowEl.innerHTML=m.join(""),gn(),ni(e,d)}function ni(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let c=0;c<n.length;c++){let d=n[c],l=d.dataset.vkey;if(!l)continue;let m=d.offsetHeight;if(m>0){let u=e.measuredHeights.get(l);(u===void 0||Math.abs(u-m)>=1)&&(e.measuredHeights.set(l,m),i=!0)}}if(!i)return;Js(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function si(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let c=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",l=e.hasItems?"is-has-items":"is-empty",m=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${c} ${l} ${m} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let c=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${c} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let c=0;c<n;c++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=ri(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function ai(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let B=a.dataset.sectionSelect,S=t.sectionTaskIds[B]||[];t.callbacks.onToggleSectionSelection(S,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let c=n.closest(".card-open-folder-btn");if(c){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(c.dataset.taskId));return}let d=n.closest("[data-toggle-tree]");if(d){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(d.dataset.toggleTree));return}let l=n.closest(".card-force-wake");if(l){e.stopPropagation(),t.callbacks.onForceWake(Number(l.dataset.taskId));return}let m=n.closest(".card-archive-btn");if(m){e.stopPropagation(),t.callbacks.onArchiveTask(Number(m.dataset.taskId),m.dataset.nextArchived==="true");return}let u=n.closest(".card-approve-btn");if(u){e.stopPropagation(),t.callbacks.onApprovePlan(Number(u.dataset.taskId));return}let g=n.closest(".card-retry-btn");if(g){e.stopPropagation(),t.callbacks.onRetryTask(Number(g.dataset.taskId));return}let f=n.closest(".card-start-now-btn");if(f){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(f.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let B=[...t.doneIds];if(B.length===0)return;(async()=>await Ze(`确定将当前看板中全部 ${B.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(B))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let L=n.closest(".task-row-card");if(L&&L.dataset.taskId){let B=Number(L.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(B,!t.ctx.selectedTaskIds.has(B),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(B)}}function oi(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function $o(e,t){let n=[],a=(i,o)=>{for(let r of i){let c=r.children.length>0,d=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:c,isExpanded:d}),c&&d&&a(r.children,o+1)}};return a(e,0),n}function So(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function To(e,t="asc"){let n=new Map(e.map(m=>[m.id,m])),a=new Map,i=[];for(let m of e)if(m.parentTaskId&&n.has(m.parentTaskId)&&m.parentTaskId!==m.id){let u=a.get(m.parentTaskId)||[];u.push(m),a.set(m.parentTaskId,u)}else i.push(m);let o=t==="desc"?(m,u)=>u.id-m.id:(m,u)=>m.id-u.id;i.sort(o);for(let m of a.values())m.sort((u,g)=>u.id-g.id);let r=new Set,c=(m,u)=>{r.add(m.id);let g=a.get(m.id)||[],f=[];for(let L of g)r.has(L.id)||f.push(c(L,!0));return{task:m,children:f,parentInSameSection:u}},d=i.map(m=>c(m,!1)),l=e.filter(m=>!r.has(m.id)).sort(o);for(let m of l)r.has(m.id)||d.push(c(m,!1));return d}function xo(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function ri(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",r=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],d=i&&(r==="WaitingVerify"||c?.kind==="WaitingTest"),l=i&&(o||d||r==="WaitingApproval"||e.status==="Running"&&!e.sessionId),m=l?!1:t.staleSet.has(e.id),u=l&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,g=t.unreadCounts[String(e.id)]||0,f=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,L=t.boardState.snapshot.mergeLockTaskId===e.id,B=t.testRunByTaskMap.get(e.id),S=`card-st-${e.status}`,D=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",k=a.length>0?"card-schedule-warn":"",b=e.isArchived?"card-is-archived":"",K=t.selectedTaskIds.has(e.id),_=K?"card-is-selected":"",p="";n.isTreeSection&&(n.hasChildren?p=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${we(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:p='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let w="";e.status==="Failed"&&e.lastError?w=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(w=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let C=[];if(n.showEnteredWait){let F=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,y=Math.max(0,(Date.now()-new Date(F).getTime())/1e3);C.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${we("clock",12)}
        <span data-live-since="${s(F)}" data-live-prefix="已等待 ">已等待 ${s(dt(y))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)C.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${we("check",12)}
          <span>待人工审批</span>
        </span>
      `);else{let F=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(y=>`#${y}`).join(","):"信箱";C.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${we("clock",12)}
          <span>等 ${s(F)} · ${s(ls(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let R=us(t.subtaskProgressMap.get(e.id),"row");if(R&&C.push(R),e.status==="MergeQueued"){let F=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,y=t.mergeEntryByTaskMap.get(e.id),h=ps(F,y,B);h&&C.push(`<div class="row-progress-slot">${h}</div>`)}else{let F=Kn(B,e.status,!0);F&&C.push(`<div class="row-progress-slot">${F}</div>`)}let O=di(u,m);O&&C.push(O);let V=[];e.parentTaskId&&!n.parentInSameSection&&V.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${we("arrow-up",10)}#${e.parentTaskId}</span>`),g>0&&V.push(`<span class="tag tag-msg">${we("mail",11)}<span>${g}</span></span>`),f>0&&V.push(`<span class="tag" title="含 ${f} 个附件">${we("paperclip",11)}<span>${f}</span></span>`),e.requireWalkthrough?V.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${we("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${we("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&V.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${we("file-text",11)}<span>WT</span></span>`),L&&V.push(`<span class="tag tag-warn">${we("lock",11)}<span>合并锁</span></span>`);for(let F of a)V.push(`<span class="tag tag-err" title="${s(F.overlapWarningMessage||"")}">${we("alert",11)}<span>阻塞:${s(F.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&V.push('<span class="tag tag-plan">仅Plan</span>'),i){let F=Ut(e.workflowId)||"Workflow";V.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(F)}</span>`),d?V.push('<span class="tag tag-plan">Verify步骤</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&V.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&V.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(F=>`#${F}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?V.push(`<span class="tag tag-hash">${s(qt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&V.push(`<span class="tag tag-branch">分支@${s(qt(e.deliveredBranchHash))}</span>`);let I=(e.tagIds||[]).map(F=>t.tagById.get(F)).filter(F=>!!F);for(let F of I.slice(0,2))V.push(`<span class="tag tag-custom" style="border-color:${s(F.color)};color:${s(F.color)};">${s(F.name)}</span>`);I.length>2&&V.push(`<span class="tag">+${I.length-2}</span>`);let Q=[];return Q.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${we("folder",12)}</button>`),!e.isArchived&&li(e,t)&&Q.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${we("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&Q.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${we("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&Q.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${we("check",11)}<span>批准开工</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&Q.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${we("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&Q.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${we("archive",12)}<span>归档</span></button>`),e.isArchived&&Q.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${we("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${S} ${k} ${b} ${_}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${K?"checked":""} />
        </label>
        ${p}
        <span class="task-key ${D}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(rs(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${w}
        </div>
      </div>
      <div class="row-center">
        ${C.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${V.join("")}</div>
        <span class="row-model-hint" title="优先级 P${e.priority} · 模型 ${s(e.model)}">P${e.priority} · ${s(e.model)}</span>
        ${Q.length>0?`<div class="row-actions">${Q.join("")}</div>`:""}
      </div>
    </article>
  `}function ii(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=cs(o);r&&n.set(i,r)}return n}function li(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function di(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${we("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${we("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${we("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${we("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${we("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${we("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${we("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${we("alert",11)}<span>疑卡住</span></span>`:""}}var Xs=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Zs=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],ea=80,yn=new Set,Ct="full",Eo="",Po=0,Bo=0,ct=0,kt=0,ta=0,ns=null;function ss(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function ci(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(i=>`<span class="badge badge-muted" title="输入 ${(i.inputTokens??0).toLocaleString()} / 输出 ${(i.outputTokens??0).toLocaleString()} / 缓存 ${(i.cachedTokens??0).toLocaleString()}">${s(i.key)}: ${ss(i.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(i=>`<span class="badge badge-info">${s(i.key)} (${i.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${ss(e.totalTokens)}</strong> <span class="text-faint">(入 ${ss(e.totalInputTokens)} / 出 ${ss(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${ss(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var ui=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function pi(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=Zs[Zs.length-1];for(let m of Zs)if(m>=o){r=m;break}let c=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/r)*r,l=[];for(let m=d;m<=t;m+=r){let u=(m-e)/a*100;u>=0&&u<=100&&l.push({ms:m,pct:u,label:is(m,c)})}return(l.length===0||l[0].pct>14)&&l.unshift({ms:e,pct:0,label:is(e,c)}),l[l.length-1].pct<86&&l.push({ms:t,pct:100,label:is(t,c)}),l}function Co(e,t,n,a){ns&&(ns.disconnect(),ns=null),e.className="timeline-page";let i=Array.isArray(n)?n:[],o=Array.isArray(t?.tasks)?t.tasks:[],r=new Map(i.map(J=>[J.id,J])),c=new Date(t.windowStartUtc).getTime(),d=Math.max(c+6e4,new Date(t.windowEndUtc).getTime()),l=`${a.rangePreset}|${a.includeArchived}`;Eo!==l||kt<=ct||ct<c-12e4||kt>d+3e5?(Eo=l,ct=c,kt=d):Math.abs(kt-Bo)<9e4&&Math.abs(ct-Po)<9e4?(ct=c,kt=d):(ct=Math.max(c,Math.min(ct,d-6e4)),kt=Math.min(d,Math.max(ct+6e4,kt))),Po=c,Bo=d;let m=t.excludedArchivedTaskCount??0,u=ui.map(J=>`
    <button type="button" class="view-btn ${a.rangePreset===J.key?"active":""}" data-tl-range="${J.key}">${J.label}</button>
  `).join(""),g=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${m>0?` (${m})`:""}</button>`,f=Xs.map(J=>`
      <button type="button" class="legend-item legend-toggle ${yn.has(J.key)?"is-hidden":""}" data-series-toggle="${J.key}" title="点击开关该曲线">
        <i class="${J.swatchClass}" style="border-top-color:${J.color};"></i>
        <span>${s(J.label)}</span>
      </button>
    `).join(""),L=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(J=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${$n[J]};"></i>
      ${s(ft[J])}
    </span>
  `).join("");e.innerHTML=`
    <section class="tl-kpi-strip">
      <div class="tl-kpi-items">
        <span class="tl-kpi-item">峰值活跃 <strong style="color:var(--accent);">${t.peakActiveConcurrency} / ${t.maxConcurrency}</strong></span>
        <span class="tl-kpi-item">均值活跃 <strong style="color:var(--ok);">${t.averageActiveConcurrency}</strong></span>
        <span class="tl-kpi-item">峰值测试 <strong style="color:var(--purple);">${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??1}</strong></span>
        <span class="tl-kpi-item">峰值测试排队 <strong style="color:var(--accent);">${t.peakQueuedTestCount??0}</strong> <span class="text-faint">(均 ${t.averageQueuedTestCount??0})</span></span>
        <span class="tl-kpi-item">工单数 <strong>${o.length}</strong></span>
      </div>
      <div class="tl-kpi-controls">
        <div class="view-switch tl-range-switch" role="group" aria-label="时间线范围">
          ${u}
        </div>
        ${g}
      </div>
    </section>

    ${ci(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${f}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Ct==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${Ct==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${Ct==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Ct==="mini"?"is-mini":Ct==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
          <span class="text-faint">共 ${o.length} 条工单</span>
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
  `;let B=e.querySelector("#tlWorkspace"),S=e.querySelector("#tlChartBand"),D=e.querySelector("#tlYAxisCol"),k=e.querySelector("#tlChartWrap"),b=e.querySelector("#tlTopAxisTrack"),K=e.querySelector("#tlTopTicks"),_=e.querySelector("#tlBottomTicks"),p=e.querySelector("#tlScroll"),w=e.querySelector("#tlRowsHost"),C=e.querySelector("#tlCrosshairLine"),R=e.querySelector("#tlCrosshairPill"),O=e.querySelector("#tlChartTooltip"),V=Date.now(),I=t.concurrencySeries||[],Q=I.map(J=>new Date(J.atUtc).getTime()),F=[],y=()=>b.getBoundingClientRect(),h=()=>window.innerWidth<=640?60:44,x=()=>{let J=Math.max(240,b.clientWidth||640);F=pi(ct,kt,J);let te=F.map((ne,ie)=>`<span class="tl-tick-label ${ie===0&&ne.pct<4?"is-first":ie===F.length-1&&ne.pct>96?"is-last":""}" style="left:${ne.pct.toFixed(3)}%;">${s(ne.label)}</span>`).join("");K.innerHTML=te,_.innerHTML=te},q=()=>{if(Ct==="collapsed")return;let J=Math.max(240,Math.floor(k.clientWidth||b.clientWidth||640)),te=Ct==="mini"?64:154,ne=10,ye=Math.max(24,te-ne-8),fe=Math.max(1,kt-ct),ee=Xs.filter(He=>!yn.has(He.key)),pe=I.reduce((He,Oe)=>Math.max(He,Oe.activeExecutionCount,Oe.activeTestCount??0,Oe.queuedTestCount??0,Oe.waitingCount,Oe.mergeQueuedCount,Oe.planReadyCount),0),Z=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,pe+1,2),le=He=>(He-ct)/fe*J,re=He=>ne+ye-He/Z*ye;D.innerHTML=`<span>${Z}</span>${Ct==="full"?`<span>${Math.round(Z/2)}</span>`:""}<span>0</span>`;let ue=ye/Z,ae=Math.min(3.2,Math.max(1.8,ue*.22)),ve=ne+2,Te=ne+ye-1.5,xe=new Map;for(let He of ee)xe.set(He.key,new Array(I.length));for(let He=0;He<I.length;He++){let Oe=I[He],tt=new Map;for(let Je of ee){let at=Je.pick(Oe),he=tt.get(at)||[];he.push(Je),tt.set(at,he)}for(let[Je,at]of tt.entries()){let he=re(Je),ce=at.length;for(let $e=0;$e<ce;$e++){let Ee=he;ce>1?Ee=Je===0?Te-(ce-1-$e)*ae:he+($e-(ce-1)/2)*ae:Je===0&&(Ee=Te),xe.get(at[$e].key)[He]=Math.max(ve,Math.min(Te,Ee))}}}let Me=He=>{if(I.length===0)return"";let Oe=xe.get(He.key);if(!Oe||Oe.length===0)return"";let tt=`M ${le(Q[0]).toFixed(1)} ${Oe[0].toFixed(1)}`;for(let Je=1;Je<I.length;Je++){let at=Oe[Je-1].toFixed(1),he=le(Q[Je]).toFixed(1),ce=Oe[Je].toFixed(1);tt+=` L ${he} ${at} L ${he} ${ce}`}return tt},Fe=()=>{if(I.length===0||yn.has("active"))return"";let He=`M ${le(Q[0]).toFixed(1)} ${re(I[0].activeExecutionCount).toFixed(1)}`;for(let at=1;at<I.length;at++){let he=re(I[at-1].activeExecutionCount).toFixed(1),ce=le(Q[at]).toFixed(1),$e=re(I[at].activeExecutionCount).toFixed(1);He+=` L ${ce} ${he} L ${ce} ${$e}`}let Oe=le(Q[I.length-1]).toFixed(1),tt=le(Q[0]).toFixed(1),Je=(ne+ye).toFixed(1);return`${He} L ${Oe} ${Je} L ${tt} ${Je} Z`},Ne=F.map(He=>{let Oe=He.pct/100*J;return`<line x1="${Oe.toFixed(1)}" y1="${ne}" x2="${Oe.toFixed(1)}" y2="${(ne+ye).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),mt=[0,Math.round(Z/2),Z].filter((He,Oe,tt)=>tt.indexOf(He)===Oe).map(He=>{let Oe=re(He);return`<line x1="0" y1="${Oe.toFixed(1)}" x2="${J}" y2="${Oe.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),yt=re(t.maxConcurrency),Be=Fe(),xt=ee.map(He=>{let Oe=Me(He);if(!Oe)return"";let tt=He.dashArray?` stroke-dasharray="${He.dashArray}"`:"";return`<path d="${Oe}" fill="none" stroke="${He.color}" stroke-width="${He.strokeWidth}"${tt} stroke-linejoin="round" stroke-linecap="round" />`}).join("");k.innerHTML=`
      <svg width="${J}" height="${te}" viewBox="0 0 ${J} ${te}" class="concurrency-svg" preserveAspectRatio="none">
        ${mt}
        ${Ne}
        <line x1="0" y1="${yt.toFixed(1)}" x2="${J}" y2="${yt.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Be?`<path d="${Be}" fill="rgba(94,139,255,0.14)" />`:""}
        ${xt}
      </svg>
    `},v=()=>{let J=o.length;if(J===0){w.style.paddingTop="0px",w.style.paddingBottom="0px",w.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let te=h(),ne=Math.max(1,kt-ct),ie=J>ea,ye=0,fe=J;if(ie){let Z=p.clientHeight||480,le=Math.ceil(Z/te);ye=Math.max(0,Math.floor(p.scrollTop/te)-8),fe=Math.min(J,ye+le+16),w.style.paddingTop=`${ye*te}px`,w.style.paddingBottom=`${Math.max(0,J-fe)*te}px`}else w.style.paddingTop="0px",w.style.paddingBottom="0px";let ee=F.map(Z=>`<span class="gantt-gridline" style="left:${Z.pct.toFixed(3)}%;"></span>`).join(""),pe=o.slice(ye,fe);w.innerHTML=pe.map(Z=>{let le=(Z.tagIds||[]).slice(0,1).map(ae=>{let ve=r.get(ae);return ve?`<span class="tag tag-custom" style="border-color:${s(ve.color)};color:${s(ve.color)};">${s(ve.name)}</span>`:""}).join(""),re=(Z.spans||[]).map(ae=>{let ve=new Date(ae.startedAtUtc).getTime(),Te=ae.endedAtUtc?new Date(ae.endedAtUtc).getTime():V;if(Te<=ct||ve>=kt)return"";let xe=Math.max(ct,ve),Me=Math.min(kt,Te);if(Me<=xe)return"";let Fe=(xe-ct)/ne*100,Ne=Math.max(.45,(Me-xe)/ne*100),mt=$n[ae.status]||"#64748b",yt=Math.max(0,(Te-ve)/1e3),Be=`${ft[ae.status]||ae.status}（第 ${ae.attempt} 次）
${Qe(ae.startedAtUtc)} ~ ${ae.endedAtUtc?Qe(ae.endedAtUtc):"进行中"}
耗时：${dt(yt)}${ae.note?`
说明：${ae.note}`:""}`;return`<div class="gantt-seg" style="left:${Fe.toFixed(3)}%;width:${Ne.toFixed(3)}%;background:${mt};" title="${s(Be)}"></div>`}).join(""),ue=Z.currentStatus==="Failed"?"task-key-err":Z.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${Z.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${Z.taskId}</span>
              <span class="gantt-title" title="${s(Z.title)}">${s(Z.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(Z.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(ft[Z.currentStatus]||Z.currentStatus)}</span>
              ${le}
            </div>
          </div>
          <div class="gantt-track">
            ${ee}
            <div class="gantt-bar-wrap">${re}</div>
          </div>
        </div>
      `}).join("")},$=()=>{x(),q(),v()},A=(J,te)=>{let ne=y(),ie=B.getBoundingClientRect();if(ne.width<=0)return;let ye=J-ne.left;if(ye<0||ye>ne.width){E();return}let fe=ne.left-ie.left+ye,ee=(Ct==="collapsed"?b:S).getBoundingClientRect().top-ie.top,pe=p.getBoundingClientRect().bottom-ie.top;C.style.top=`${Math.max(0,Math.round(ee))}px`,C.style.height=`${Math.max(0,Math.round(pe-ee))}px`,C.style.transform=`translateX(${fe.toFixed(1)}px)`,C.classList.remove("hidden");let Z=ye/ne.width,le=ct+Z*(kt-ct);R.textContent=Rs(le);let re=Math.max(58,Math.min(ne.width-58,ye));if(R.style.left=`${re.toFixed(0)}px`,R.classList.remove("hidden"),te&&I.length>0&&Ct!=="collapsed"){let ue=0;for(let Ne=0;Ne<Q.length&&Q[Ne]<=le;Ne++)ue=Ne;let ae=I[ue],ve=Xs.map(Ne=>`
        <div class="chart-tooltip-row" ${yn.has(Ne.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ne.color};"></i>${s(Ne.label)}</span>
          <span class="chart-tooltip-val">${Ne.pick(ae)}</span>
        </div>
      `).join("");O.innerHTML=`
        <div class="chart-tooltip-time">${s(Rs(le))}</div>
        ${ve}
      `,O.classList.remove("hidden");let Te=O.offsetWidth||180,xe=S.getBoundingClientRect().top-ie.top+8,Me=fe+12,Fe=Me+Te>ie.width-8?Math.max(8,fe-Te-12):Me;O.style.top=`${Math.round(xe)}px`,O.style.left=`${Math.round(Fe)}px`}else O.classList.add("hidden")},E=()=>{C.classList.add("hidden"),R.classList.add("hidden"),O.classList.add("hidden")},W=(J,te=.5)=>{let ne=Math.max(6e4,d-c),ie=kt-ct,ye=Math.min(ne,6e4),fe=Math.max(ye,Math.min(ne,ie*J)),pe=ct+ie*te-fe*te,Z=pe+fe;pe<c&&(pe=c,Z=Math.min(d,pe+fe)),Z>d&&(Z=d,pe=Math.max(c,Z-fe)),ct=pe,kt=Z,$()},P=()=>{ct=c,kt=d,$()},N=e.querySelector("#tlToggleArchivedBtn");N&&(N.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(J=>{J.onclick=()=>{let te=J.dataset.tlRange;te&&te!==a.rangePreset&&a.onChangeRangePreset(te)}}),e.querySelectorAll("[data-series-toggle]").forEach(J=>{J.onclick=()=>{let te=J.dataset.seriesToggle;yn.has(te)?(yn.delete(te),J.classList.remove("is-hidden")):(yn.add(te),J.classList.add("is-hidden")),q()}}),e.querySelectorAll("[data-chart-mode]").forEach(J=>{J.onclick=()=>{Ct=J.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(te=>te.classList.toggle("active",te===J)),S.classList.toggle("is-mini",Ct==="mini"),S.classList.toggle("is-collapsed",Ct==="collapsed"),$()}}),e.querySelector("#tlZoomInBtn").onclick=()=>W(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>W(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>P(),b.ondblclick=()=>P();let H=null,X=0,se=0;b.onmousedown=J=>{H=J.clientX,X=ct,se=kt;let te=ie=>{if(H===null)return;let ye=Math.max(1,b.clientWidth),fe=ie.clientX-H,ee=se-X,pe=-(fe/ye)*ee,Z=X+pe,le=se+pe;Z<c&&(Z=c,le=c+ee),le>d&&(le=d,Z=Math.max(c,d-ee)),ct=Z,kt=le,$()},ne=()=>{H=null,window.removeEventListener("mousemove",te),window.removeEventListener("mouseup",ne)};window.addEventListener("mousemove",te),window.addEventListener("mouseup",ne)};let U=(J,te)=>{if(te&&!J.ctrlKey&&!J.metaKey)return;J.preventDefault();let ne=y(),ie=ne.width>0?Math.max(0,Math.min(1,(J.clientX-ne.left)/ne.width)):.5;W(J.deltaY>0?1.35:.74,ie)};if(b.addEventListener("wheel",J=>U(J,!1),{passive:!1}),B.addEventListener("wheel",J=>U(J,!0),{passive:!1}),k.onmousemove=J=>A(J.clientX,!0),p.onmousemove=J=>A(J.clientX,!1),B.onmouseleave=()=>E(),w.onclick=J=>{let te=J.target.closest(".gantt-row");te&&te.dataset.taskId&&a.onSelectTask(Number(te.dataset.taskId))},p.onscroll=()=>{ta=p.scrollTop,o.length>ea&&v()},$(),p.scrollTop=ta,o.length>ea&&ta>0&&v(),typeof ResizeObserver<"u"){let J=Math.floor(b.clientWidth);ns=new ResizeObserver(()=>{let te=Math.floor(b.clientWidth);te>0&&Math.abs(te-J)>=6&&(J=te,$())}),ns.observe(b)}}var Ao="agentboard.workflow.nodes.v1",Ms="agentboard.workflow.clipboard.v1",Zt=null,na=new Set,Lo=!1;function dn(e){return JSON.parse(JSON.stringify(e))}function mi(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Ao&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function sa(){for(let e of na)try{e()}catch{}}function Ro(e){if(na.add(e),!Lo&&typeof window<"u"){Lo=!0;try{window.addEventListener("storage",t=>{t.key===Ms&&(Zt=Ho(),sa())})}catch{}}return()=>{na.delete(e)}}function Ho(){try{let e=window.localStorage.getItem(Ms);if(!e)return null;let t=JSON.parse(e);return mi(t)?t:null}catch{return null}}function Is(){if(Zt)return Zt;let e=Ho();return e&&(Zt=e),Zt}function Do(){Zt=null;try{window.localStorage.removeItem(Ms)}catch{}sa()}function Wo(e){Zt=dn(e);try{window.localStorage.setItem(Ms,JSON.stringify(Zt))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Zt,null,2)).catch(()=>{})}catch{}sa()}function fi(e){let t=[],n=(a,i,o,r)=>{let c=(i||"").trim();c&&t.push({edgeKind:a,target:c,branchName:o,exitName:r})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,i]of Object.entries(e.exits||{}))n("subflowExit",i,void 0,a);return t}function gi(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,i;for(;(i=a.exec(n))!==null;)t.add(i[1]);for(let o of e){if(!o.when)continue;let r=/\binputs\.([a-zA-Z0-9_-]+)/g,c;for(;(c=r.exec(o.when))!==null;)t.add(c[1])}return t}function aa(e,t,n){let a=new Set(t),i=(e.steps||[]).filter(D=>a.has(D.id));if(i.length===0)return null;let o=new Map,r=new Map;for(let D of i)o.set(D.id,0),r.set(D.id,[]);let c=[];for(let D of i)for(let k of fi(D))a.has(k.target)?k.target!==D.id&&(r.get(D.id).push(k.target),o.set(k.target,(o.get(k.target)||0)+1)):En(k.target)||c.push({fromStepId:D.id,edgeKind:k.edgeKind,branchName:k.branchName,exitName:k.exitName,originalTarget:k.target});let d=i.filter(D=>(o.get(D.id)||0)===0).map(D=>D.id),l=[],m=[...d],u=new Set(m),g=new Map(o);for(;m.length>0;){let D=m.shift();l.push(D);for(let k of r.get(D)||[]){let b=(g.get(k)||1)-1;g.set(k,b),b<=0&&!u.has(k)&&(u.add(k),m.push(k))}}for(let D of i)u.has(D.id)||l.push(D.id);let f=new Map(i.map(D=>[D.id,D])),L=l.map(D=>dn(f.get(D))),B=gi(L),S={};for(let D of B)e.inputs&&e.inputs[D]&&(S[D]=dn(e.inputs[D]));return{type:Ao,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:L,referencedInputs:S,entryStepIds:d.length>0?d:[L[0].id],danglingEdges:c}}function hi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Fo(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,r)=>r.length-o.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(hi).join("|")})(\\.|\\s*\\}\\})`,"g"),i=o=>{if(typeof o=="string")return o.replace(a,(r,c,d,l)=>`${c}${t[d]||d}${l}`);if(Array.isArray(o))return o.map(i);if(o&&typeof o=="object"){let r={};for(let[c,d]of Object.entries(o))c==="againstStepId"&&typeof d=="string"&&t[d]?r[c]=t[d]:r[c]=i(d);return r}return o};return i(e)}function vi(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),i=2;for(;t.has(`${a}_${i}`);)i++;let o=`${a}_${i}`;return t.add(o),o}function No(e,t,n={}){let a=dn(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let i=new Set(a.steps.map(k=>k.id)),o=new Set(i),r=new Set(t.steps.map(k=>k.id)),c={};for(let k of t.steps)c[k.id]=vi(k.id,o);let d={},l=(k,b,K,_,p)=>{let w=d[k]||[];w.push({fromStepId:k,edgeKind:b,branchName:_,exitName:p,originalTarget:K,suggestedTarget:i.has(K)?K:void 0}),d[k]=w},m=(k,b,K,_,p)=>{let w=(K||"").trim();if(w){if(En(w))return w;if(r.has(w))return c[w];l(k,b,w,_,p)}},u=[];for(let k of t.steps){let b=Fo(dn(k),c),K=c[k.id];if(b.id=K,b.next&&(b.next=m(K,"next",b.next)),b.onApprove&&(b.onApprove=m(K,"onApprove",b.onApprove)),b.onReject&&(b.onReject=m(K,"onReject",b.onReject)),b.onPass&&(b.onPass=m(K,"onPass",b.onPass)),b.onFail&&(b.onFail=m(K,"onFail",b.onFail)),b.onMergeFail&&(b.onMergeFail=m(K,"onMergeFail",b.onMergeFail)),b.onMaxIterations&&(b.onMaxIterations=m(K,"onMaxIterations",b.onMaxIterations)),Array.isArray(b.branches)&&(b.branches=b.branches.map(_=>({..._,target:m(K,"decisionBranch",_.target,_.name)||""}))),b.exits&&typeof b.exits=="object"){let _={};for(let[p,w]of Object.entries(b.exits)){let C=m(K,"subflowExit",w,void 0,p);C&&(_[p]=C)}b.exits=_}u.push(b)}let g=null,f=t.entryStepIds[0]?c[t.entryStepIds[0]]:u[0]?.id;if(n.anchorStepId&&f){let k=a.steps.find(b=>b.id===n.anchorStepId);if(k){let b=Ht(k.kind);b==="agent"?(k.next=f,g=k.id):b==="approval"?(k.onApprove=f,g=k.id):(b==="verify"||b==="publish")&&(k.onPass=f,g=k.id)}}a.steps.push(...u),!a.entry&&f&&(a.entry=f);let L=[];for(let[k,b]of Object.entries(t.referencedInputs||{}))a.inputs[k]||(a.inputs[k]=dn(b),L.push(k));let B=Object.entries(c).filter(([k,b])=>k!==b).length,S=Object.values(d).reduce((k,b)=>k+b.length,0),D=[`已粘贴 ${u.length} 个节点`];return B>0&&D.push(`重命名 ${B} 个冲突 ID`),L.length>0&&D.push(`自动导入 ${L.length} 个 inputs`),g&&D.push(`已接在 ${g} 后`),S>0&&D.push(`${S} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:u.map(k=>k.id),renamedMap:c,importedInputNames:L,danglingByStep:d,anchoredFrom:g,summary:D.join(" · ")}}function Oo(e,t,n,a){let i=aa(e,t,e.id);if(!i||i.steps.length===0)return null;let o=new Set(i.steps.map(l=>l.id)),r=[],c=l=>{let m=l.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return r.includes(m)||r.push(m),m},d=dn(i.steps).map(l=>{let m=(u,g,f)=>{let L=(g||"").trim();return L?o.has(L)||En(L)?L:c(f||(u==="onFail"||u==="onReject"?"fail":"done")):void 0};return l.next&&(l.next=m("next",l.next)),l.onApprove&&(l.onApprove=m("onApprove",l.onApprove)),l.onReject&&(l.onReject=m("onReject",l.onReject)),l.onPass&&(l.onPass=m("onPass",l.onPass)),l.onFail&&(l.onFail=m("onFail",l.onFail)),l.onMergeFail&&(l.onMergeFail=m("onMergeFail",l.onMergeFail)),Array.isArray(l.branches)&&(l.branches=l.branches.map(u=>({...u,target:m("decisionBranch",u.target,u.name)||c(u.name||"done")}))),l});return r.length===0&&r.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:i.entryStepIds[0]||d[0].id,maxTotalSteps:25,inputs:i.referencedInputs,exits:r,steps:d}}function qo(e,t,n){let a=n.trim();if(!a||a===t)return e;let i={[t]:a},o=Fo(dn(e),i);o.entry===t&&(o.entry=a);for(let r of o.steps||[]){if(r.id===t&&(r.id=a),r.next===t&&(r.next=a),r.onApprove===t&&(r.onApprove=a),r.onReject===t&&(r.onReject=a),r.onPass===t&&(r.onPass=a),r.onFail===t&&(r.onFail=a),r.onMergeFail===t&&(r.onMergeFail=a),r.onMaxIterations===t&&(r.onMaxIterations=a),Array.isArray(r.branches))for(let c of r.branches)c.target===t&&(c.target=a);if(r.exits)for(let c of Object.keys(r.exits))r.exits[c]===t&&(r.exits[c]=a)}return o}var yi=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]],rt=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),vt=(e,t,n,a,i={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${i.type||"text"}"${i.cls?` class="${i.cls}"`:""} value="${s(String(n))}"${i.ph?` placeholder="${s(i.ph)}"`:""}${i.min!==void 0?` min="${i.min}"`:""}${i.max!==void 0?` max="${i.max}"`:""}${a?" disabled":""}/></label>`,nt=(e,t,n,a,i="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${i?` ${i}`:""}${a?" disabled":""}>${n}</select></label>`;function en(e,t,n){let a=(t||"").trim(),i=[["","— 未连接 —"]],o=new Set(["","$escalate","$fail"]);for(let r of e.steps||[])r.id!==n&&(o.add(r.id),i.push([r.id,r.title?`${r.id} (${r.title})`:r.id]));if(e.kind?.toLowerCase()==="subflow")for(let r of e.exits||[])o.add(r),i.push([r,`出口: ${r}`]);return i.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!o.has(a)&&i.push([a,`${a} (未定义)`]),rt(i,a)}function Uo(e,t,n,a){let i=e||[],o=i.map(d=>`<span class="wf-skill-tag"><span>${s(d)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(d)}">×</button>`}</span>`).join(""),r=t.filter(d=>!i.includes(d.canonicalRef)&&!i.includes(d.bareId)),c=!n&&i.length<5?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${i.length}/5)…</option>${r.map(d=>`<option value="${s(d.canonicalRef)}">[${s(d.layer)}] ${s(d.name||d.bareId)} (${(d.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${o||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${c}</div>`}function _o(e,t,n){let a=t?" disabled":"",i=e.map((o,r)=>{let c=(o.kind||"artifact_exists").toLowerCase(),d="";return c==="artifact_exists"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${r}"${a}>${rt([["","scope: storage"],["workspace","workspace"],["auto","auto"]],o.pathScope||"")}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${r}"${o.nonEmpty?" checked":""}${a}/>非空</label></div>`:c==="verdict"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${r}" value="${s((o.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${r}" value="${s((o.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`:c==="reviewer_independent"?d=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${r}" value="${s(o.againstStepId||"")}" placeholder="againstStepId"${a}/>`:c==="test_passed"?d=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${r}" value="${s(o.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:c==="expression"&&(d=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${r}" value="${s(o.expression||"")}" placeholder="安全布尔表达式"${a}/>`),`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${r}"${a}>${rt(yi,c)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${r}" data-ck-group="${n}">✕</button>`}</div>${d}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${i||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function jo(e){let t=[],n=()=>{for(let d of t)try{d.destroy()}catch{}t=[]},a=(d,l,m,u,g)=>{let f=d.querySelector(`[data-ck-container="${l}"]`);f&&(f.querySelector(`[data-ck-add="${l}"]`)?.addEventListener("click",()=>{g.onMutate(L=>u(L,[...m(L),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),f.querySelectorAll(`[data-ck-rm][data-ck-group="${l}"]`).forEach(L=>{L.onclick=()=>{let B=Number(L.dataset.ckRm);g.onMutate(S=>u(S,m(S).filter((D,k)=>k!==B)))}}),f.querySelectorAll("[data-ck-field]").forEach(L=>{L.onchange=()=>{let B=Number(L.dataset.ckIdx),S=L.dataset.ckField;g.onMutate(D=>{let k=[...m(D)],b={...k[B]||{kind:"artifact_exists"}};S==="nonEmpty"?b.nonEmpty=L.checked:S==="passValues"||S==="failValues"?b[S]=L.value.split(",").map(K=>K.trim()).filter(Boolean):b[S]=L.value.trim()||void 0,k[B]=b,u(D,k)})}}))},i=(d,l,m,u,g,f)=>{if(g.readOnly){l&&(l.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(u||"继承默认模型")}</div>`);return}d&&an(d,g.boardState,{adapterName:m||"auto",model:u||""},{onSelectTier:L=>f(L),onOpenTierConfig:g.onOpenUserTierConfig}),l&&t.push(Mt(l,{transport:g.transport,boardState:g.boardState,adapterName:m||g.boardState?.config?.defaultAdapter||"antigravity",value:u||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:L=>f(L||void 0)}))},o=d=>{let{def:l,readOnly:m,skills:u,schema:g}=d,f=m?" disabled":"",L=l.defaults||{},B=L.knowledge||{},S=Object.entries(l.inputs||{}),D=l.exits||[],k=g?.availableAdapters?.length?g.availableAdapters:(d.boardState?.adapters||[]).map(p=>p.name),b=g?.verifyPresets?.length?g.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=(l.steps||[]).some(p=>Ht(p.kind)==="verify"&&(p.verifyMode==="Command"||(p.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${l.steps?.length||0} 步骤</span></div><div class="action-bar">${m?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(m?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(K?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+vt("名称","wfMetaName",l.name||"",m)+`<div class="wf-insp-row">${vt("流程 ID","wfMetaId",l.id||"",m,{cls:"mono"})}${nt("类型","wfMetaKind",rt([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(l.kind||"workflow").toLowerCase()),m)}</div><div class="wf-insp-row">${nt("入口步骤","wfMetaEntry",rt((l.steps||[]).map(p=>[p.id,p.id]),l.entry||""),m)}${vt("最大步数","wfMetaMaxSteps",l.maxTotalSteps??50,m,{type:"number",min:1,max:200})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${f}>${s(l.description||"")}</textarea></label></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${nt("默认 Adapter","wfDefAdapter",rt([["","自动"],...k.map(p=>[p,p])],L.adapter||""),m)}${nt("VerifyPreset","wfDefVerifyPreset",rt([["","默认"],...b.map(p=>[p,p])],L.verifyPreset||""),m)}</div><div class="wf-insp-row">${nt("Workspace","wfDefWorkspace",rt([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],(L.workspace||"").toLowerCase()),m)}${nt("Session","wfDefSession",rt([["","未指定"],["reuse","reuse"],["fresh","fresh"]],(L.session||"").toLowerCase()),m)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills</span>${Uo(L.skills||[],u,m,"defaults")}</div><div class="wf-insp-subbox"><label class="checkbox-inline"><input id="wfDefKnowEnabled" type="checkbox"${B.enabled?" checked":""}${f}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(B.enabled?`<div class="wf-insp-row" style="margin-top:6px;">${nt("来源","wfDefKnowSource",rt(["all","lesson","task","audit","workflow"].map(p=>[p,p]),B.sourceKind||"all"),m)}${vt("条数","wfDefKnowMaxItems",B.maxItems??5,m,{type:"number",min:1,max:20})}${vt("字节","wfDefKnowMaxBytes",B.maxBytes??2048,m,{type:"number",min:256,max:16384})}</div>${vt("查询词","wfDefKnowQuery",B.query||"",m,{ph:"默认按任务标题检索"})}`:"")+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(S.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':S.map(([p,w])=>`<div class="wf-kv-card" data-input-name="${s(p)}"><div class="wf-insp-row"><strong class="mono" style="font-size:11.5px;">${s(p)}</strong><select data-in-field="type"${f}>${rt([["string","string"],["boolean","boolean"],["number","number"]],w.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${w.required?" checked":""}${f}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(p)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(w.default??"")}" placeholder="默认值"${f}/><input type="text" data-in-field="description" value="${s(w.description||"")}" placeholder="说明"${f}/></div></div>`).join(""))+"</div></div>"+((l.kind||"").toLowerCase()==="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${D.map(p=>`<span class="wf-skill-tag mono">${s(p)}${m?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(p)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>d.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),i(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),L.adapter||"",L.model||"",d,p=>{d.onMutate(w=>{w.defaults={...w.defaults||{},model:p}})}),m)return;let _=(p,w)=>{let C=e.querySelector(`#${p}`);C&&(C.onchange=()=>d.onMutate(R=>w(R,C.value)))};_("wfMetaName",(p,w)=>{p.name=w.trim()}),_("wfMetaId",(p,w)=>{w.trim()&&(p.id=w.trim())}),_("wfMetaKind",(p,w)=>{p.kind=w,w==="subflow"&&(!p.exits||p.exits.length===0)&&(p.exits=["done"])}),_("wfMetaEntry",(p,w)=>{p.entry=w}),_("wfMetaMaxSteps",(p,w)=>{let C=Number(w);p.maxTotalSteps=Number.isFinite(C)&&C>0?C:50}),_("wfMetaDesc",(p,w)=>{p.description=w.trim()}),_("wfDefAdapter",(p,w)=>{p.defaults={...p.defaults||{},adapter:w||void 0}}),_("wfDefVerifyPreset",(p,w)=>{p.defaults={...p.defaults||{},verifyPreset:w||void 0}}),_("wfDefWorkspace",(p,w)=>{p.defaults={...p.defaults||{},workspace:w||void 0}}),_("wfDefSession",(p,w)=>{p.defaults={...p.defaults||{},session:w||void 0}}),e.querySelector("#wfDefKnowEnabled")?.addEventListener("change",p=>{let w=p.target.checked;d.onMutate(C=>{C.defaults={...C.defaults||{},knowledge:w?{...C.defaults?.knowledge||{},enabled:!0}:void 0}})}),_("wfDefKnowSource",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,sourceKind:w}}}),_("wfDefKnowMaxItems",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,maxItems:Number(w)||5}}}),_("wfDefKnowMaxBytes",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,maxBytes:Number(w)||2048}}}),_("wfDefKnowQuery",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,query:w.trim()||void 0}}}),e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",p=>{let w=p.target.value;w&&d.onMutate(C=>{let R=[...C.defaults?.skills||[]];!R.includes(w)&&R.length<5&&R.push(w),C.defaults={...C.defaults||{},skills:R}})}),e.querySelectorAll("[data-rm-skill]").forEach(p=>{p.onclick=()=>d.onMutate(w=>{w.defaults={...w.defaults||{},skills:(w.defaults?.skills||[]).filter(C=>C!==p.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{d.onMutate(p=>{p.inputs=p.inputs||{};let w=Object.keys(p.inputs).length+1;for(;p.inputs[`param_${w}`];)w++;p.inputs[`param_${w}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(p=>{p.onclick=()=>d.onMutate(w=>{w.inputs&&delete w.inputs[p.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(p=>{let w=p.dataset.inputName;p.querySelectorAll("[data-in-field]").forEach(C=>{C.onchange=()=>d.onMutate(R=>{R.inputs=R.inputs||{};let O={...R.inputs[w]||{type:"string"}},V=C.dataset.inField;V==="required"?O.required=C.checked:V==="default"?O.default=C.value===""?void 0:C.value:V==="type"?O.type=C.value:V==="description"&&(O.description=C.value.trim()||void 0),R.inputs[w]=O})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{d.onMutate(p=>{p.exits=[...p.exits||[]];let w=p.exits.length+1;for(;p.exits.includes(`exit_${w}`);)w++;p.exits.push(`exit_${w}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(p=>{p.onclick=()=>d.onMutate(w=>{w.exits=(w.exits||[]).filter(C=>C!==p.dataset.rmExit)})})},r=(d,l)=>{let{def:m,readOnly:u,skills:g,schema:f,subflows:L}=d,B=u?" disabled":"",S=Ht(l.kind),D=d.danglingByStep[l.id]||[],k=f?.availableAdapters?.length?f.availableAdapters:(d.boardState?.adapters||[]).map(y=>y.name),b=f?.verifyPresets?.length?f.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=f?.checkPresets||[],_=(l.verifyMode||l.mode||"test_queue").toLowerCase().replace("testqueue","test_queue").replace("checkpreset","check_preset"),p=(l.deliverMode||l.mode||"auto").toLowerCase().replace("mergequeue","merge_queue").replace("branchonly","branch_only"),w=(l.publishMode||l.mode||"push_branch").toLowerCase().replace("pushbranch","push_branch").replace("mergebranch","merge_branch"),C=[...Object.keys(m.inputs||{}).map(y=>`{{inputs.${y}}}`),...(m.steps||[]).filter(y=>y.id!==l.id).slice(0,4).map(y=>`{{steps.${y.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}"],R=D.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${D.length} 条悬空出边</div>${D.map((y,h)=>`<div class="wf-dangling-row"><span><code>${s(y.edgeKind)}</code> 原→<code>${s(y.originalTarget)}</code></span><div class="action-bar">${!u&&y.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${h}">一键连向 ${s(y.suggestedTarget)}</button>`:""}${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${h}">忽略</button>`}</div></div>`).join("")}</div>`:"",O="";if(S==="agent"){let y=l.outputs||[];O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${nt("Adapter","wfStepAdapter",rt([["","继承"],...k.map(h=>[h,h])],l.adapter||""),u)}${nt("Workspace","wfStepWorkspace",rt([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],(l.workspace||"").toLowerCase()),u)}${nt("Session","wfStepSession",rt([["","继承"],["reuse","reuse"],["fresh","fresh"]],(l.session||"").toLowerCase()),u)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills</span>${Uo(l.skills||[],g,u,"step")}</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>`+(u?"":`<div class="wf-var-chips">${C.map(h=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(h)}">${s(h)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${B}>${s(l.prompt||"")}</textarea><div class="wf-insp-row">${nt("证据类型","wfStepEvidence",rt(["","none","plan","review","code","walkthrough","artifact"].map(h=>[h,h||"默认"]),(l.evidenceKind||"").toLowerCase()),u)}${nt("治理桥接","wfStepBridge",rt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(h=>[h,h||"无"]),(l.governanceBridge||"").toLowerCase()),u)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(y.map((h,x)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${x}" value="${s(h.path)}" placeholder="plan.md"${B}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${x}"${h.required!==!1?" checked":""}${B}/>必填</label>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${x}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${nt("匹配模式","wfExitMatch",rt([["all","all (全部满足)"],["any","any (任一满足)"]],(l.exitConditions?.match||"all").toLowerCase()),u)}${vt("最大拒退","wfExitMaxRej",l.exitConditions?.maxRejections??3,u,{type:"number",min:1,max:10})}</div>${_o(l.exitConditions?.checks||[],u,"exit")}</div>`}else if(S==="approval")O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${B}>${s(l.prompt||"")}</textarea></label>${vt("关联产物路径（逗号分隔）","wfStepArtifacts",(l.artifactPaths||[]).join(", "),u,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${l.requireNoteOnReject?" checked":""}${B}/>驳回时必须填写原因说明</label></div>`;else if(S==="verify"){let y=l.checks?.length?l.checks:l.check?.checks||[],h=[["","— 选择预设 —"],...K.map(x=>[x.name,x.description?`${x.name} · ${x.description}`:x.name])];l.checkPreset&&!K.some(x=>x.name===l.checkPreset)&&h.push([l.checkPreset,l.checkPreset]),O='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+nt("验证模式 (mode)","wfVerifyMode",rt([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],_),u)+(_==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(_==="test_queue"?`<div class="wf-insp-row">${nt("VerifyPreset","wfStepVerifyPreset",rt([["","默认"],...b.map(x=>[x,x])],l.verifyPreset||""),u)}${vt("Filter","wfStepFilter",l.filter||"",u,{cls:"mono"})}</div>`:"")+(_==="check_preset"?nt("CheckPreset","wfStepCheckPreset",rt(h,l.checkPreset||""),u):"")+(_==="check"?`${nt("匹配模式","wfVerifyMatch",rt([["all","all"],["any","any"]],(l.match||l.check?.match||"all").toLowerCase()),u)}${_o(y,u,"verify")}`:"")+(_==="command"?`${vt("命令 (command)","wfStepCommand",l.command||"",u,{cls:"mono"})}<div class="wf-insp-row">${vt("工作目录","wfStepWorkDir",l.workingDirectory||"",u,{cls:"mono"})}${vt("超时(秒)","wfStepTimeout",l.timeoutSeconds??300,u,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(S==="decision"){let y=l.branches||[];O=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${B}>${s(l.prompt||"")}</textarea></label><div class="wf-kv-list">`+(y.map((h,x)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${x}" value="${s(h.name)}" placeholder="分支名"${B}/><select data-br-field="role" data-br-idx="${x}"${B}>${rt([["pass","pass"],["fail","fail"],["escalate","escalate"]],(h.role||"pass").toLowerCase())}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${x}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${x}"${B}>${en(m,h.target,l.id)}</select><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${x}"${h.countsTowardLoop??h.role?.toLowerCase()==="fail"?" checked":""}${B}/>计入循环</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(S==="publish")O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${nt("发布模式","wfPublishMode",rt([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],w),u)}<div class="wf-insp-row">${vt("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${vt("远端分支","wfStepRemoteBranch",l.remoteBranch||"",u,{cls:"mono"})}</div></div>`;else if(S==="deliver")O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${nt("交付模式","wfDeliverMode",rt([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],p),u)}<div class="wf-insp-row">${vt("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"默认主干"})}${vt("Walkthrough","wfStepWalkthrough",l.walkthroughPath||"",u,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${l.pushBranch?" checked":""}${B}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${B}>${s(l.summaryTemplate||"")}</textarea></label></div>`;else if(S==="subflow"){let y=[["","— 选择子流程 —"],...L.map(x=>[x.canonicalRef,`${x.name||x.bareId} (${x.canonicalRef})`])];l.uses&&!L.some(x=>x.canonicalRef===l.uses||x.bareId===l.uses)&&y.push([l.uses,l.uses]);let h=Object.entries(l.exits||{});O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${nt("引用子流程 (uses)","wfStepUses",rt(y,l.uses||""),u)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${h.map(([x,q])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" value="${s(x)}" disabled style="max-width:92px;"/><select data-sf-exit="${s(x)}"${B}>${en(m,q,l.id)}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(x)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let V="";if(S==="agent"?V=nt("下一步 (next)","",en(m,l.next,l.id),u,'data-edge-field="next"'):S==="approval"?V=`<div class="wf-insp-row">${nt("批准 (onApprove)","",en(m,l.onApprove,l.id),u,'data-edge-field="onApprove"')}${nt("驳回 (onReject)","",en(m,l.onReject,l.id),u,'data-edge-field="onReject"')}</div>`:S==="verify"||S==="publish"?V=`<div class="wf-insp-row">${nt("通过 (onPass)","",en(m,l.onPass,l.id),u,'data-edge-field="onPass"')}${nt("失败 (onFail)","",en(m,l.onFail,l.id),u,'data-edge-field="onFail"')}</div>`:S==="deliver"&&(V=nt("合入失败 (onMergeFail)","",en(m,l.onMergeFail,l.id),u,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(l.title||l.id)}</strong><span class="tag">${s(S)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${u?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${R}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${vt("步骤 ID（级联重命名）","wfStepId",l.id,u,{cls:"mono"})}${nt("类型","wfStepKind",rt(["agent","approval","verify","decision","publish","deliver","subflow"].map(y=>[y,y]),S),u)}</div><div class="wf-insp-row">${vt("显示标题","wfStepTitle",l.title||"",u,{ph:"步骤标题"})}${vt("条件跳过 (when)","wfStepWhen",l.when||"",u,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+O+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${V}<div class="wf-insp-row" style="margin-top:4px;">${vt("最大循环","wfStepMaxIter",l.maxIterations??"",u,{type:"number",min:1,max:50,ph:"无限制"})}${nt("超限逃逸","",en(m,l.onMaxIterations,l.id),u,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(y=>{y.onclick=()=>{let h=D[Number(y.dataset.danglingConnect)];h?.suggestedTarget&&d.onResolveDangling(l.id,h,h.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(y=>{y.onclick=()=>d.onDismissDangling(l.id,Number(y.dataset.danglingDismiss))}),S==="agent"&&i(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),l.adapter||m.defaults?.adapter||"",l.model||"",d,y=>{d.onMutate(h=>{let x=h.steps.find(q=>q.id===l.id);x&&(x.model=y)})}),u)return;let I=y=>{d.onMutate(h=>{let x=h.steps.find(q=>q.id===l.id);x&&y(x)})},Q=e.querySelector("#wfStepId");Q&&(Q.onchange=()=>{let y=Q.value.trim();if(!(!y||y===l.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(y)){M("步骤 ID 仅支持字母、数字、下划线和短横线"),Q.value=l.id;return}if(m.steps.some(h=>h.id===y)){M(`步骤 ID '${y}' 已存在`),Q.value=l.id;return}d.onMutate(h=>{let x=qo(h,l.id,y);h.entry=x.entry,h.steps=x.steps}),d.onSelectSteps([y])}});let F=(y,h)=>{let x=e.querySelector(`#${y}`);x&&(x.onchange=()=>I(q=>h(q,x.value)))};F("wfStepKind",(y,h)=>{y.kind=h,h==="verify"&&!y.mode&&!y.verifyMode&&(y.mode="test_queue"),h==="deliver"&&!y.mode&&!y.deliverMode&&(y.mode="auto"),h==="publish"&&!y.mode&&!y.publishMode&&(y.mode="push_branch")}),F("wfStepTitle",(y,h)=>{y.title=h.trim()||void 0}),F("wfStepWhen",(y,h)=>{y.when=h.trim()||void 0}),F("wfStepAdapter",(y,h)=>{y.adapter=h||void 0}),F("wfStepWorkspace",(y,h)=>{y.workspace=h||void 0}),F("wfStepSession",(y,h)=>{y.session=h||void 0}),F("wfStepPrompt",(y,h)=>{y.prompt=h||void 0}),F("wfStepEvidence",(y,h)=>{y.evidenceKind=h||void 0}),F("wfStepBridge",(y,h)=>{y.governanceBridge=h||void 0}),F("wfStepArtifacts",(y,h)=>{y.artifactPaths=h.split(",").map(x=>x.trim()).filter(Boolean)}),F("wfVerifyMode",(y,h)=>{y.mode=h,y.verifyMode=void 0}),F("wfStepVerifyPreset",(y,h)=>{y.verifyPreset=h||void 0}),F("wfStepFilter",(y,h)=>{y.filter=h.trim()||void 0}),F("wfStepCheckPreset",(y,h)=>{y.checkPreset=h||void 0}),F("wfVerifyMatch",(y,h)=>{y.match=h}),F("wfStepCommand",(y,h)=>{y.command=h.trim()||void 0}),F("wfStepWorkDir",(y,h)=>{y.workingDirectory=h.trim()||void 0}),F("wfStepTimeout",(y,h)=>{y.timeoutSeconds=Number(h)||void 0}),F("wfPublishMode",(y,h)=>{y.mode=h,y.publishMode=void 0}),F("wfDeliverMode",(y,h)=>{y.mode=h,y.deliverMode=void 0}),F("wfStepTargetBranch",(y,h)=>{y.targetBranch=h.trim()||void 0}),F("wfStepRemoteBranch",(y,h)=>{y.remoteBranch=h.trim()||void 0}),F("wfStepWalkthrough",(y,h)=>{y.walkthroughPath=h.trim()||void 0}),F("wfStepSummaryTpl",(y,h)=>{y.summaryTemplate=h||void 0}),F("wfStepUses",(y,h)=>{y.uses=h||void 0}),F("wfStepMaxIter",(y,h)=>{let x=Number(h);y.maxIterations=Number.isFinite(x)&&x>=1?x:void 0}),F("wfExitMatch",(y,h)=>{y.exitConditions={...y.exitConditions||{},match:h}}),F("wfExitMaxRej",(y,h)=>{y.exitConditions={...y.exitConditions||{},maxRejections:Number(h)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",y=>I(h=>{h.requireNoteOnReject=y.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",y=>I(h=>{h.pushBranch=y.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(y=>{y.onclick=()=>{let h=e.querySelector("#wfStepPrompt"),x=y.dataset.insertVar||"";if(!h||!x)return;let q=h.selectionStart??h.value.length,v=h.selectionEnd??h.value.length;h.value=h.value.slice(0,q)+x+h.value.slice(v),h.focus(),h.setSelectionRange(q+x.length,q+x.length),I($=>{$.prompt=h.value})}}),e.querySelector('[data-add-skill="step"]')?.addEventListener("change",y=>{let h=y.target.value;h&&I(x=>{let q=[...x.skills||[]];!q.includes(h)&&q.length<5&&q.push(h),x.skills=q})}),e.querySelectorAll("[data-rm-skill]").forEach(y=>{y.onclick=()=>I(h=>{h.skills=(h.skills||[]).filter(x=>x!==y.dataset.rmSkill)})}),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>I(y=>{y.outputs=[...y.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(y=>{y.onchange=()=>I(h=>{h.outputs?.[Number(y.dataset.outPath)]&&(h.outputs[Number(y.dataset.outPath)].path=y.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(y=>{y.onchange=()=>I(h=>{h.outputs?.[Number(y.dataset.outReq)]&&(h.outputs[Number(y.dataset.outReq)].required=y.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(y=>{y.onclick=()=>I(h=>{h.outputs=(h.outputs||[]).filter((x,q)=>q!==Number(y.dataset.outRm))})}),a(e,"exit",y=>y.steps.find(h=>h.id===l.id)?.exitConditions?.checks||[],(y,h)=>{let x=y.steps.find(q=>q.id===l.id);x&&(x.exitConditions=h.length>0?{...x.exitConditions||{},checks:h}:void 0)},d),a(e,"verify",y=>{let h=y.steps.find(x=>x.id===l.id);return h?.checks?.length?h.checks:h?.check?.checks||[]},(y,h)=>{let x=y.steps.find(q=>q.id===l.id);x&&(x.checks=h,x.check=void 0)},d),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>I(y=>{y.branches=[...y.branches||[],{name:`branch_${(y.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(y=>{y.onclick=()=>I(h=>{h.branches=(h.branches||[]).filter((x,q)=>q!==Number(y.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(y=>{y.onchange=()=>I(h=>{let x=h.branches?.[Number(y.dataset.brIdx)];if(!x)return;let q=y.dataset.brField;q==="countsTowardLoop"?x.countsTowardLoop=y.checked:q==="name"?x.name=y.value.trim():q==="role"?x.role=y.value:q==="target"&&(x.target=y.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>I(y=>{y.exits={...y.exits||{}};let h=Object.keys(y.exits).length+1,x=h===1?"done":`exit_${h}`;for(;y.exits[x]!==void 0;)h++,x=`exit_${h}`;y.exits[x]=""})),e.querySelectorAll("[data-sf-exit]").forEach(y=>{y.onchange=()=>I(h=>{h.exits={...h.exits||{},[y.dataset.sfExit]:y.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(y=>{y.onclick=()=>I(h=>{h.exits&&delete h.exits[y.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(y=>{y.onchange=()=>I(h=>{h[y.dataset.edgeField]=y.value||void 0})})},c=d=>{let{def:l,selectedStepIds:m,readOnly:u,skills:g}=d,f=new Set(m),L=(l.steps||[]).filter(S=>f.has(S.id)),B=L.filter(S=>Ht(S.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${L.length} 个节点</strong>${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${L.map(S=>`<span class="tag mono">${s(S.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${L.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${u?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!u&&B>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${B} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${g.map(S=>`<option value="${s(S.canonicalRef)}">[${s(S.layer)}] ${s(S.name||S.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>d.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(S=>{S.onclick=()=>{let D=S.dataset.batchTier||void 0;d.onMutate(k=>{for(let b of k.steps)f.has(b.id)&&Ht(b.kind)==="agent"&&(b.model=D)}),M(`已批量设置 ${B} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",S=>{let D=S.target.value;D&&(d.onMutate(k=>{for(let b of k.steps)if(f.has(b.id)&&Ht(b.kind)==="agent"){let K=[...b.skills||[]];!K.includes(D)&&K.length<5&&K.push(D),b.skills=K}}),M(`已向 ${B} 个节点追加 Skill`))})};return{render(d){if(n(),d.selectedStepIds.length>1)c(d);else if(d.selectedStepIds.length===1){let l=(d.def.steps||[]).find(m=>m.id===d.selectedStepIds[0]);l?r(d,l):o(d)}else o(d)},destroy(){n()}}}var bi=50;function Rn(e){return JSON.parse(JSON.stringify(e))}function wi(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function Vo(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function zo(e,t={}){let n=null,a=null,i=[],o=!1,r=[],c=null,d=!1,l="",m="",u="",g=!0,f=null,L="Global",B=!1,S="",D=null,k=null,b=null,K="",_="global",p=!1,w=!1,C=!1,R=!1,O=!1,V=null,I=[],Q=!1,F=!1,y="canvas",h="author",x="TD",q="pan",v=null,$=[],A=null,E={},W=[],P=[],N=!1,H=!1,X=null,se=null,U,J=0,te=null,ne=null,ie=()=>!!(n&&n.querySelector(".wf-studio")),ye=()=>{b&&(W.push({def:Rn(b),selectedStepIds:[...$],danglingByStep:Rn(E)}),W.length>bi&&W.shift(),P=[])},fe=async(j=!1)=>{if(!b)return;window.clearTimeout(U);let G=async()=>{if(!b)return;let z=++J;try{let oe=await e.serializeWorkflow({definition:b,workflowId:b.id||"custom-flow",scope:_});if(z!==J)return;K=oe.yamlContent||K,V=oe.preview||null,I=oe.diagnostics||[],Q=!!oe.hasCommandVerify,F=!!oe.sessionLocalCompatible,Je(),he()}catch(oe){if(z!==J)return;I=[{code:"SERIALIZE_ERROR",message:oe.message}],Oe()}};j?await G():U=window.setTimeout(()=>{G()},220)},ee=async()=>{let j=++J;try{let G=await e.parseWorkflow({yamlContent:K,workflowId:b?.id||void 0,scope:_});return j!==J?!1:(G.definition&&(b=G.definition),p=!!G.hasComments,V=G.preview||null,I=G.diagnostics||[],Q=!!G.hasCommandVerify,F=!!G.sessionLocalCompatible,Je(),he(),G.valid)}catch(G){return I=[{code:"PARSE_ERROR",message:G.message}],Oe(),!1}},pe=async(j,G,z={})=>{if(!b)return!1;if(B)return M("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(p&&!w&&!z.skipCommentPrompt){if(!await Ze(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;w=!0}return ye(),j(b),z.nextSelection&&($=z.nextSelection),z.nextDangling&&(E=z.nextDangling),C=!0,tt(),he(),fe(!1),!0},Z=j=>{if(!b||B)return;let G=j==="undo"?W:P,z=j==="undo"?P:W,oe=G.pop();oe&&(z.push({def:Rn(b),selectedStepIds:[...$],danglingByStep:Rn(E)}),b=oe.def,$=oe.selectedStepIds,E=oe.danglingByStep,A=null,C=!0,tt(),he(),fe(!1))},le=async()=>{if(!d){d=!0;try{let[j,G]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);j?.skills&&(r=j.skills),G&&(c=G),ie()&&at()}catch{}}},re=async j=>{try{let G=await e.listWorkflows({includeShadowed:!0});if(i=G.workflows||[],o=!!G.hasRepoLibrary,!o&&_==="repo"&&(_="global"),f&&!R){let oe=i.find(be=>be.canonicalRef===f);oe&&S&&oe.sourceSha256&&oe.sourceSha256!==S&&oe.sourceSha256!==k&&(D=oe.sourceSha256)}ie()&&(Be(),He());let z=j||(b?null:f||i[0]?.canonicalRef||null);z&&z!==f?await ue(z,!0):z&&!b&&await ue(z,!0)}catch(G){if(ie()){let z=n.querySelector("#wfStudioList");z&&(z.innerHTML=`<div class="banner banner-err">${s(G.message)}</div>`)}}},ue=async(j,G=!1)=>{if(!(!G&&C&&!await Ze("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0)))try{let z=await e.getWorkflow(j);f=z.canonicalRef,L=z.layer,B=!!z.isReadOnly,S=z.sourceSha256||"",D=null,k=null,K=z.yamlContent||"",b=z.definition?Rn(z.definition):null,p=!!z.hasComments,w=!1,_=z.layer==="Repo"&&o?"repo":"global",C=!1,R=!1,O=!1,V=z.preview||null,I=z.diagnostics||[],Q=!!z.hasCommandVerify,F=!!(z.valid&&!z.hasCommandVerify),$=[],A=null,E={},W=[],P=[],v=null,N=!1,H=!1,b||(y="yaml"),t.onSelectedRefChange?.(f),ie()&&$e(!0)}catch(z){M(`加载工作流失败：${z.message}`)}},ae=async j=>{if(C&&!await Ze("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;let G=wi(j);f=null,L=o?"Repo":"Global",B=!1,S="",D=null,k=null,b=G,_=o?"repo":"global",p=!1,w=!1,C=!0,R=!0,O=!1,$=[],A=null,E={},W=[],P=[],v=null,y="canvas",h="author",N=!1,t.onSelectedRefChange?.(null),ie()&&$e(!0),await fe(!0)},ve=async()=>{if(!b)return!1;let j=(b.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),G=j.endsWith("-custom")?`${j}-2`:`${j}-custom`;return b=Rn(b),b.id=G,b.name=`${b.name||j} (自定义副本)`,f=null,B=!1,S="",D=null,_=o?"repo":"global",L=_==="repo"?"Repo":"Global",C=!0,R=!0,h="author",W=[],P=[],t.onSelectedRefChange?.(null),ie()&&$e(!1),await fe(!0),M(`已派生自定义副本 ${G}，可自由编辑并保存`),!0},Te=()=>{if(!b||$.length===0){M("请先在画布中选中至少 1 个节点");return}let j=aa(b,$,f||b.id||"draft");j&&(Wo(j),M(`已复制 ${j.steps.length} 个节点（可跨工作流粘贴）`),xt())},xe=async(j=!1)=>{let G=Is();if(!G){M("剪贴板为空，请先在任意工作流中复制节点");return}if(b||await ae("workflow"),!b)return;if(B){if(!await Ze(`当前打开的是只读内置模板 (${f||b.id})。
是否一键派生自定义副本并将剪贴板中的 ${G.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await ve()}let z=j&&$.length===1?$[0]:null,oe=No(b,G,{anchorStepId:z}),be={...E};for(let[Ke,Ye]of Object.entries(oe.danglingByStep))be[Ke]=[...be[Ke]||[],...Ye];await pe(Ke=>{Ke.entry=oe.nextDef.entry,Ke.inputs=oe.nextDef.inputs,Ke.steps=oe.nextDef.steps},"智能粘贴节点",{nextSelection:oe.pastedStepIds,nextDangling:be})&&(y="canvas",h="author",$e(!1),window.requestAnimationFrame(()=>X?.centerOnNodes(oe.pastedStepIds)),M(oe.summary))},Me=async()=>{if(!b||B)return;if(A){let G=A;await pe(z=>{let oe=z.steps.find(be=>be.id===G.from);oe&&(G.kind==="next"&&oe.next===G.to?oe.next=void 0:G.kind==="onApprove"&&oe.onApprove===G.to?oe.onApprove=void 0:G.kind==="onReject"&&oe.onReject===G.to?oe.onReject=void 0:G.kind==="onPass"&&oe.onPass===G.to?oe.onPass=void 0:G.kind==="onFail"&&oe.onFail===G.to?oe.onFail=void 0:G.kind==="onMergeFail"&&oe.onMergeFail===G.to?oe.onMergeFail=void 0:G.kind==="decisionBranch"&&oe.branches?oe.branches=oe.branches.filter(be=>!(be.target===G.to&&(!G.branchName||be.name===G.branchName))):G.kind==="subflowExit"&&oe.exits&&G.exitName&&delete oe.exits[G.exitName])},"删除连线"),A=null;return}if($.length===0)return;let j=new Set($);await pe(G=>{G.steps=G.steps.filter(z=>!j.has(z.id));for(let z of G.steps)if(z.next&&j.has(z.next)&&(z.next=void 0),z.onApprove&&j.has(z.onApprove)&&(z.onApprove=void 0),z.onReject&&j.has(z.onReject)&&(z.onReject=void 0),z.onPass&&j.has(z.onPass)&&(z.onPass=void 0),z.onFail&&j.has(z.onFail)&&(z.onFail=void 0),z.onMergeFail&&j.has(z.onMergeFail)&&(z.onMergeFail=void 0),z.onMaxIterations&&j.has(z.onMaxIterations)&&(z.onMaxIterations=void 0),z.branches&&(z.branches=z.branches.map(oe=>j.has(oe.target)?{...oe,target:""}:oe)),z.exits)for(let oe of Object.keys(z.exits))j.has(z.exits[oe])&&delete z.exits[oe];j.has(G.entry)&&(G.entry=G.steps[0]?.id||"")},"删除选中步骤",{nextSelection:[]});for(let G of j)delete E[G]},Fe=async j=>{if(b||await ae("workflow"),!b)return;if(B){if(!await Ze("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await ve()}let G=new Set(b.steps.map(ot=>ot.id)),z=1,oe=`${j}_${z}`;for(;G.has(oe);)z++,oe=`${j}_${z}`;let De={id:oe,title:{agent:"执行步骤",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[j]||j,kind:j};j==="agent"?(De.workspace="isolated",De.session="fresh",De.prompt="请完成本步骤任务并汇报结果。"):j==="verify"?(De.mode="test_queue",De.verifyPreset="default"):j==="publish"?De.mode="push_branch":j==="deliver"?De.mode="auto":j==="decision"?De.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:j==="subflow"&&(De.uses=i.find(ot=>ot.kind==="Subflow")?.canonicalRef||"",De.exits={done:""});let Ke=$.length===1?$[0]:null;await pe(ot=>{if(ot.steps.push(De),ot.entry||(ot.entry=oe),Ke){let Se=ot.steps.find(_e=>_e.id===Ke);if(Se){let _e=Ht(Se.kind);_e==="agent"&&!Se.next?Se.next=oe:_e==="approval"&&!Se.onApprove?Se.onApprove=oe:(_e==="verify"||_e==="publish")&&!Se.onPass&&(Se.onPass=oe)}}},`添加节点 ${oe}`,{nextSelection:[oe]})&&(y="canvas",h="author",$e(!1),window.requestAnimationFrame(()=>X?.centerOnNodes([oe])))},Ne=async()=>{if(!b||$.length===0)return;let j=`${(b.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,G=Oo(b,$,j,`${b.name||"子流程"} · 提取`);G&&(C&&!await Ze("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(f=null,B=!1,S="",D=null,b=G,_=o?"repo":"global",L=_==="repo"?"Repo":"Global",C=!0,R=!0,$=[],E={},W=[],P=[],y="canvas",h="author",t.onSelectedRefChange?.(null),$e(!0),await fe(!0),M(`已从选中节点提取子流程 ${G.id}，请确认 exits 后保存`)))},mt=async(j=!1)=>{y==="yaml"?await ee():b&&!K.trim()&&await fe(!0);let G=(b?.id||"").trim();if(!G){M("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(_==="repo"&&!o){M("当前无活跃仓库，请保存至全局库 (Global)"),_="global";return}if(Q&&e.mode==="mcp"){M("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(Q&&!O){M("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let z=!j&&!R&&f===`${_}:${G}`&&S?S:void 0;try{let oe=await e.saveWorkflow({workflowId:G,yamlContent:K,scope:_,trustCommandVerify:e.mode==="web"&&Q&&O,expectedSourceSha256:z});Sn(),S=oe.sourceSha256||"",f=oe.canonicalRef,L=oe.layer,B=!1,C=!1,R=!1,D=null,k=null,M(`已保存工作流：${oe.canonicalRef}`),t.onSelectedRefChange?.(f),await re(oe.canonicalRef),await t.onLibraryChanged?.(),tt(),He()}catch(oe){let be=oe;be.status===409||be.code==="WORKFLOW_CONFLICT"||be.message.includes("WORKFLOW_CONFLICT")?(D=be.actualSourceSha256||"updated",He(),M("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):M(`保存失败：${be.message}`)}},yt=async()=>{if(!f||B||R)return;let j=L==="Repo"?"repo":"global";if(await Ze(`确定删除工作流 ${f} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0))try{await e.deleteWorkflow(f,j),Sn(),M(`已删除工作流：${f}`),f=null,b=null,C=!1,await re(),await t.onLibraryChanged?.()}catch(z){M(`删除失败：${z.message}`)}},Be=()=>{if(!n)return;let j=n.querySelector("#wfStudioList");if(!j)return;let G=l.trim().toLowerCase(),z=i.filter(oe=>!g&&oe.shadowedBy||m&&oe.layer!==m||u&&oe.kind!==u?!1:G?`${oe.canonicalRef} ${oe.bareId} ${oe.name} ${oe.description}`.toLowerCase().includes(G):!0);if(z.length===0){j.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}j.innerHTML=z.map(oe=>`
        <button type="button" class="wf-lib-item ${f===oe.canonicalRef&&!R?"is-selected":""}" data-studio-ref="${s(oe.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(oe.name||oe.bareId)}</strong>
            ${Vo(oe.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(oe.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${oe.kind==="Subflow"?"子流程":"主流程"}</span>
            ${oe.isReadOnly?'<span class="tag">只读</span>':""}
            ${oe.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${oe.shadowedBy?`<span class="tag tag-warn">被 ${s(oe.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),j.querySelectorAll("[data-studio-ref]").forEach(oe=>{oe.onclick=()=>{let be=oe.dataset.studioRef;be&&ue(be)}})},xt=()=>{if(!n)return;let j=n.querySelector("#wfClipboardTray");if(!j)return;let G=Is();if(!G){j.classList.add("hidden"),j.innerHTML="";return}let z=$.length===1;j.classList.remove("hidden"),j.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${G.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(G.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${z?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s($[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,j.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{xe(!1)}),j.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{xe(!0)}),j.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{Do()})},He=()=>{if(!n)return;let j=n.querySelector("#wfDiskConflictBanner");if(j){if(!D){j.classList.add("hidden"),j.innerHTML="";return}j.classList.remove("hidden"),j.innerHTML=`
      <span>⚠ 磁盘版本已更新${C?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${C?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,j.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{f&&ue(f,!0)}),j.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{mt(!0)}),j.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{k=D,D=null,He()})}},Oe=()=>{if(!n)return;let j=n.querySelector("#wfStudioDiagBar");if(!j)return;if(I.length===0){j.classList.add("hidden"),j.innerHTML="";return}let G=I.filter(z=>!z.isWarning).length;j.classList.remove("hidden"),j.innerHTML=`
      <div class="wf-diag-chips">
        ${I.slice(0,6).map(z=>`
          <button type="button" class="wf-diag-chip ${z.isWarning?"is-warn":"is-err"}" data-diag-step="${s(z.stepId||"")}" title="${s(z.message)}">
            ${z.isWarning?"⚠":"✕"} [${s(z.code)}] ${z.stepId?`${s(z.stepId)}: `:""}${s(z.message)}
          </button>
        `).join("")}
        ${I.length>6?`<span class="text-muted" style="font-size:11px;">+${I.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${G>0?`${G} 错误`:"仅警告"}</span>
    `,j.querySelectorAll("[data-diag-step]").forEach(z=>{z.onclick=()=>{let oe=z.dataset.diagStep?.split("/")[0];!oe||!b||b.steps.some(be=>be.id===oe)&&($=[oe],y="canvas",$e(!1),X?.centerOnNodes([oe]))}})},tt=()=>{if(!n)return;let j=n.querySelector("#wfStudioTitle"),G=n.querySelector("#wfStudioMeta");j&&(j.innerHTML=`
        <span>${s(b?.name||b?.id||"未选择工作流")}</span>
        ${C?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${Vo(L)}
        ${B?'<span class="tag">只读</span>':""}
      `),G&&(G.textContent=f||(b?`${_}:${b.id} (草稿)`:""));let z=n.querySelector("#wfUndoBtn"),oe=n.querySelector("#wfRedoBtn");z&&(z.disabled=B||W.length===0),oe&&(oe.disabled=B||P.length===0);let be=n.querySelector("#wfSaveBtn"),De=n.querySelector("#wfForkBtn"),Ke=n.querySelector("#wfDeleteBtn"),Ye=n.querySelector("#wfRunLocalBtn"),ot=n.querySelector("#wfSaveScopeSel");if(be&&(be.classList.toggle("hidden",B),be.disabled=Q&&e.mode==="mcp"),De&&De.classList.toggle("hidden",!B),Ke&&Ke.classList.toggle("hidden",B||R||!f),Ye){let it=!!(f&&!C&&F&&(b?.kind||"workflow").toLowerCase()!=="subflow");Ye.classList.toggle("hidden",!it)}if(ot){ot.classList.toggle("hidden",B);let it=ot.querySelector('option[value="repo"]');it&&(it.disabled=!o),ot.value=_}let Se=n.querySelector("#wfTrustBar");if(Se){Se.classList.toggle("hidden",!Q||B);let it=Se.querySelector("#wfStudioTrustCommandVerify"),et=Se.querySelector("#wfStudioTrustHint");it&&(it.disabled=e.mode==="mcp",it.checked=O),et&&(et.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(it=>{it.classList.toggle("active",it.dataset.studioPane===y)}),n.querySelectorAll("[data-graph-mode]").forEach(it=>{it.classList.toggle("active",it.dataset.graphMode===h)});let _e=n.querySelector("#wfDirToggleBtn");_e&&(_e.textContent=x==="TD"?"方向: 纵向":"方向: 横向");let Ue=n.querySelector("#wfToolToggleBtn");Ue&&(Ue.textContent=q==="pan"?"抓手":"框选"),xt()},Je=()=>{if(!n)return;let j=n.querySelector("#wfStudioYamlEditor");j&&document.activeElement!==j&&(j.value=K);let G=n.querySelector("#wfStudioMermaidPre");G&&(G.textContent=V?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),Oe(),tt()},at=()=>{if(!se||!b)return;let j=i.filter(G=>G.kind==="Subflow");se.render({transport:e,boardState:a,def:b,selectedStepIds:$,readOnly:B,skills:r,schema:c,subflows:j,danglingByStep:E,onMutate:(G,z)=>{pe(G,z)},onSelectSteps:G=>{$=G,he()},onResolveDangling:(G,z,oe)=>{pe(be=>{let De=be.steps.find(Ke=>Ke.id===G);if(De)if(z.edgeKind==="next")De.next=oe;else if(z.edgeKind==="onApprove")De.onApprove=oe;else if(z.edgeKind==="onReject")De.onReject=oe;else if(z.edgeKind==="onPass")De.onPass=oe;else if(z.edgeKind==="onFail")De.onFail=oe;else if(z.edgeKind==="onMergeFail")De.onMergeFail=oe;else if(z.edgeKind==="onMaxIterations")De.onMaxIterations=oe;else if(z.edgeKind==="decisionBranch"&&De.branches){let Ke=De.branches.find(Ye=>Ye.name===z.branchName);Ke&&(Ke.target=oe)}else z.edgeKind==="subflowExit"&&z.exitName&&(De.exits={...De.exits||{},[z.exitName]:oe})},"重连悬空边"),E[G]=(E[G]||[]).filter(be=>be!==z),E[G].length===0&&delete E[G]},onDismissDangling:(G,z)=>{E[G]=(E[G]||[]).filter((oe,be)=>be!==z),E[G].length===0&&delete E[G],he()},onCopySelection:Te,onDeleteSelection:()=>{Me()},onSaveAsSubflow:()=>{Ne()},onForkWorkflow:()=>{ve()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{H=!1,ce()}})},he=(j=!1)=>{if(n){if(X&&(b||V)){let G=h==="flattened"&&V?pn(V,b,I):b?Pa(b,I,E):pn(V,null,I);X.render(G,{direction:x,readOnly:B||h==="flattened",selectedStepIds:$,selectedEdgeId:A?.id||null,fitIfFirst:j})}at(),xt()}},ce=()=>{if(!n)return;let j=n.querySelector(".wf-studio");j&&(j.classList.toggle("is-lib-open",N),j.classList.toggle("is-sheet-open",H))},$e=(j=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",y!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",y!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",y!=="mermaid"),Be(),tt(),He(),Je(),he(j),ce())},Ee=()=>`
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
          <input id="wfStudioSearch" type="text" value="${s(l)}" placeholder="搜索 ID / 名称 / 描述..." />
          <div class="wf-insp-row">
            <select id="wfStudioLayerFilter">
              <option value="">全部层级</option>
              <option value="Repo" ${m==="Repo"?"selected":""}>仓库 (Repo)</option>
              <option value="Global" ${m==="Global"?"selected":""}>全局 (Global)</option>
              <option value="Builtin" ${m==="Builtin"?"selected":""}>内置 (Builtin)</option>
            </select>
            <select id="wfStudioKindFilter">
              <option value="">全部类型</option>
              <option value="Workflow" ${u==="Workflow"?"selected":""}>主流程</option>
              <option value="Subflow" ${u==="Subflow"?"selected":""}>子流程</option>
            </select>
          </div>
          <label class="checkbox-inline" style="font-size:11px;">
            <input id="wfStudioIncludeShadowed" type="checkbox" ${g?"checked":""} />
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
  `,We=j=>{let G=j.querySelector("#wfPaneCanvas"),z=j.querySelector("#wfStudioInspector");X=Pn(G,{mode:"studio",direction:x,readOnly:B,initialViewport:v,onSelectionChange:(Se,_e)=>{$=Se,A=_e,Se.length>0&&j.clientWidth<720&&(H=!0,ce()),at(),xt()},onConnectPort:(Se,_e,Ue)=>{!b||B||h==="flattened"||(pe(it=>{let et=it.steps.find(bt=>bt.id===Se);if(et)if(_e==="next")et.next=Ue;else if(_e==="onApprove")et.onApprove=Ue;else if(_e==="onReject")et.onReject=Ue;else if(_e==="onPass")et.onPass=Ue;else if(_e==="onFail")et.onFail=Ue;else if(_e==="onMergeFail")et.onMergeFail=Ue;else if(_e==="decisionBranch"){et.branches=[...et.branches||[]];let bt=et.branches.find(Et=>!Et.target);bt?bt.target=Ue:et.branches.push({name:`to_${Ue}`,target:Ue,role:"pass"})}else _e==="subflowExit"&&(et.exits={...et.exits||{},done:Ue})},`连接 ${Se} → ${Ue}`),E[Se]&&(E[Se]=E[Se].filter(it=>it.edgeKind!==_e),E[Se].length===0&&delete E[Se]))},onDeleteEdge:Se=>{A=Se,Me()},onNodeDoubleClick:Se=>{$=[Se],H=!0,ce(),at()},onViewportChange:Se=>{v=Se}}),X.setInteractionTool(q),se=jo(z);let oe=j.querySelector("#wfStudioSearch");oe.oninput=()=>{l=oe.value,Be()};let be=j.querySelector("#wfStudioLayerFilter");be.onchange=()=>{m=be.value,Be()};let De=j.querySelector("#wfStudioKindFilter");De.onchange=()=>{u=De.value,Be()};let Ke=j.querySelector("#wfStudioIncludeShadowed");Ke.onchange=()=>{g=Ke.checked,Be()},j.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{ae("workflow")}),j.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{ae("subflow")}),j.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Sn(),re()}),j.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{N=!N,ce()}),j.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{N=!1,ce()}),j.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{N=!1,ce()}),j.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{H=!H,ce()}),j.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{mt(!1)}),j.querySelector("#wfForkBtn")?.addEventListener("click",()=>{ve()}),j.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{yt()}),j.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{f&&t.onStartSessionLocal?.(f)}),j.querySelector("#wfSaveScopeSel")?.addEventListener("change",Se=>{_=Se.target.value==="repo"&&o?"repo":"global"}),j.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",Se=>{O=Se.target.checked}),j.querySelectorAll("[data-studio-pane]").forEach(Se=>{Se.onclick=()=>{let _e=Se.dataset.studioPane;if(_e===y)return;let Ue=y==="yaml";y=_e,$e(!1),Ue&&C&&ee()}}),j.querySelectorAll("[data-graph-mode]").forEach(Se=>{Se.onclick=()=>{let _e=Se.dataset.graphMode;_e!==h&&(h=_e,_e==="flattened"&&!V&&b?fe(!0):(tt(),he(!1)))}}),j.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{x=x==="TD"?"LR":"TD",tt(),he(!1),window.requestAnimationFrame(()=>X?.fitToView())}),j.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{q=q==="pan"?"select":"pan",X?.setInteractionTool(q),tt()}),j.querySelector("#wfFitBtn")?.addEventListener("click",()=>X?.fitToView()),j.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>X?.zoomBy(1.18)),j.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>X?.zoomBy(1/1.18)),j.querySelector("#wfUndoBtn")?.addEventListener("click",()=>Z("undo")),j.querySelector("#wfRedoBtn")?.addEventListener("click",()=>Z("redo"));let Ye=j.querySelector("#wfAddStepSel");Ye.onchange=()=>{let Se=Ye.value;Ye.value="",Se&&Fe(Se)};let ot=j.querySelector("#wfStudioYamlEditor");ot.oninput=()=>{K=ot.value,B||(C=!0,tt())},j.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{ee().then(Se=>{M(Se?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),j.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{gt(K,"已复制工作流 YAML")}),j.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{V?.mermaid&&gt(V.mermaid,"已复制 Mermaid 源码")}),te=Ro(()=>{ie()&&xt()}),ne=Se=>{if(!ie()||Fn()!==null)return;let _e=Se.target,Ue=_e?.tagName;if(Ue==="INPUT"||Ue==="TEXTAREA"||Ue==="SELECT"||!!_e?.isContentEditable){(Se.ctrlKey||Se.metaKey)&&Se.key.toLowerCase()==="s"&&(Se.preventDefault(),mt(!1));return}let et=Se.ctrlKey||Se.metaKey,bt=Se.key.toLowerCase();et&&bt==="z"&&!Se.shiftKey?(Se.preventDefault(),Z("undo")):et&&bt==="z"&&Se.shiftKey||et&&bt==="y"?(Se.preventDefault(),Z("redo")):et&&bt==="c"&&$.length>0?(Se.preventDefault(),Te()):et&&bt==="v"&&Is()?(Se.preventDefault(),xe(!1)):et&&bt==="s"?(Se.preventDefault(),mt(!1)):et&&bt==="a"&&y==="canvas"&&b?(Se.preventDefault(),$=(b.steps||[]).map(Et=>Et.id),he(!1)):(Se.key==="Delete"||Se.key==="Backspace")&&y==="canvas"&&!B&&($.length>0||A)?(Se.preventDefault(),Me()):!et&&Se.key==="0"&&y==="canvas"?(Se.preventDefault(),X?.fitToView()):Se.key==="Escape"&&(H?(H=!1,ce()):N?(N=!1,ce()):($.length>0||A)&&($=[],A=null,he(!1)))},window.addEventListener("keydown",ne)},ze=()=>{X&&(v=X.getViewport(),X.destroy(),X=null),se&&(se.destroy(),se=null),te&&(te(),te=null),ne&&(window.removeEventListener("keydown",ne),ne=null),n=null};return{async mount(j,G,z){ze(),a=G,n=j,j.className="wf-studio-host",j.innerHTML=Ee(),We(j),le(),b&&(!z||z===f)?($e(!1),re()):await re(z||f)},unmount:ze,updateBoardState(j){a=j,ie()&&at()},async openRef(j){j&&j!==f&&await ue(j)},async refreshCatalogOnly(){ie()&&await re()},getSelectedRef(){return f},hasUnsavedDraft(){return C}}}function Ko(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function Es(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function Go(e){yo();let t=null,n=null,a=null,i=null,o=Ko(),r=o.view||"board",c=o.ref||null,d=!1,l=!1,m=new Set,u=new Set,g=null,f=!0,L="24h",B=new Map,S=0,D=!1,k,b="",K="",_="",p=null,w=!1,C=!1,R="",O="normal",V="",I={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},Q=document.getElementById("mainContent"),F=document.getElementById("systemAlertBar"),y=document.getElementById("batchActionBar"),h=document.getElementById("repoPopover"),x=document.getElementById("queuePopover"),q=document.getElementById("resourcePopover"),v=document.getElementById("toolsMenuPopover"),$=document.getElementById("filterPopover"),A=document.getElementById("repoBadge"),E=document.querySelector(".view-switch"),W=document.getElementById("queuePillBtn"),P=document.getElementById("resourcePillBtn"),N=document.getElementById("toolsMenuBtn"),H=document.getElementById("moreFilterBtn"),X=document.getElementById("refreshBtn"),se=document.getElementById("createBtn"),U=document.querySelector(".filterbar"),J=document.getElementById("filterTimePreset"),te=document.getElementById("customTimeWrap"),ne=document.getElementById("filterCustomFrom"),ie=document.getElementById("filterCustomTo"),ye=document.getElementById("filterTerminalOnly"),fe=document.getElementById("filterTagSelect"),ee=document.getElementById("filterIncludeChildTags"),pe=document.getElementById("filterSearch"),Z=document.getElementById("filterCountBadge"),le=document.getElementById("clearFilterBtn"),re=document.getElementById("activeFilterCount"),ue=document.getElementById("archiveBoxBtn"),ae=document.getElementById("sessionLocalBtn"),ve=document.getElementById("sessionLocalBadge"),Te=()=>{X.innerHTML=`${we("refresh",13)}<span>刷新</span>`,se.innerHTML=`${we("plus",13)}<span>新建</span>`,v.querySelectorAll("[data-menu-icon]").forEach(Y=>{let me=Y.dataset.menuIcon;if(me){let ke=Y.textContent||"";Y.innerHTML=`${we(me,14)}<span>${s(ke)}</span>`}});let T={system:"monitor",light:"sun",dark:"moon"};v.querySelectorAll("[data-theme-pref]").forEach(Y=>{let me=Y.dataset.themePref,ke=Y.textContent||"";Y.innerHTML=`${we(T[me],12)}<span>${s(ke)}</span>`})},xe=()=>{let T=vo(),Y=Gs();v.querySelectorAll("[data-theme-pref]").forEach(me=>{me.classList.toggle("active",me.dataset.themePref===T)}),N.title=`外观主题（${Qs(T,Y)}）、调度管理、仓库与维护`};Te(),xe(),wo(()=>{xe(),r==="timeline"&&t&&n&&Ye(t)&&Ue()}),v.querySelectorAll("[data-theme-pref]").forEach(T=>{T.onclick=()=>{let Y=T.dataset.themePref,me=bo(Y);M(`已切换主题：${Qs(Y,me)}`)}}),za();let Me=T=>{for(let Y of[h,x,q,v,$])Y!==T&&Y.classList.add("hidden")},Fe=()=>{mt(),Ha(),Sn(),at.reset(),Ee.resetCaches(),l=!1,m.clear(),u.clear(),g=null,B.clear(),I.selectedTagId=null,I.search="",fe.value="",pe.value="",n=null,a=null,b="",K="",_=""},Ne=no(e,{onRepositoryChanged:async()=>{Fe(),await Ie(!1,!0)},onUserConfigUpdated:async()=>{await Ie(!1,!0)}}),mt=()=>{i=null,Ra(),Re("detailDrawer")};Ve({id:"detailDrawer",onClose:mt,hasUnsavedChanges:Da,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Ve({id:"attachModal",onClose:()=>Re("attachModal"),hasUnsavedChanges:()=>{let T=document.getElementById("attachModal");if(!T||T.classList.contains("hidden"))return!1;let Y=document.getElementById("inAttachSessionId").value.trim(),me=document.getElementById("inAttachTitle").value.trim(),ke=document.getElementById("inAttachDesc").value.trim();return!!(Y||me||ke)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Ve({id:"perfPlanModal",onClose:()=>Re("perfPlanModal")}),Ve({id:"fastForwardModal",onClose:()=>Re("fastForwardModal")});let yt=()=>{Ne.open(t,"user")},Be=po(e,async()=>{await Ie(!1,!0)},yt),xt=ga(e,async T=>{T&&(u.clear(),g=null),await Ie(!1,!0)},yt),He=uo(e,async()=>{await Ie(!1,!0)}),Oe=Ga(e,async()=>{await Ie(!1,!0)},yt),tt=ja(e),Je=Ka(e),at=mo(e,(T,Y)=>{Ye(t)&&Be.openCreate(t,null,{title:T,description:Y})}),he=oo(e,{onOpenUpdateFeedSettings:()=>{Ne.open(t,"user")},onReconnectingChange:(T,Y)=>{C=T,R=Y||"新版服务正在重启，预计 2~10 秒自动重连...";let me=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);Se(me)},onStatusLoaded:T=>{let Y=document.getElementById("menuUpdateMeta");if(Y){let me=ht(T.currentVersion);Y.textContent=T.lastCheck?.hasUpdate?`${me} · 有新版`:me}},onUpdateCompleted:async()=>{await Ie(!1,!0)}}),ce=io(e,{onLifecycleModeChange:(T,Y)=>{O=T,V=Y||"";let me=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);Se(me)},onRestartCompleted:async()=>{await Ie(!1,!0)}}),$e=so(e,async()=>{await Ie(!1,!0)},T=>{Et(T,!1)},yt),Ee=ao(e,{onCountsChanged:(T,Y)=>{let me=document.getElementById("menuSessionLocalMeta");me&&(me.textContent=Y>0?`⚠ ${Y} 待审`:T>0?`${T} 运行`:""),Y>0?(ve.textContent=String(Y),ve.classList.remove("hidden"),ae.classList.add("btn-warn")):T>0?(ve.textContent=String(T),ve.classList.remove("hidden"),ae.classList.remove("btn-warn")):(ve.classList.add("hidden"),ae.classList.remove("btn-warn"))},onOpenLibrary:T=>{ze(T)}}),We=zo(e,{onLibraryChanged:async()=>{await Ie(!1,!0)},onStartSessionLocal:T=>{Ee.open(T)},onSelectedRefChange:T=>{r==="workflows"&&Es("workflows",T)},onOpenUserTierConfig:yt});function ze(T){T&&(c=T),r!=="workflows"?(r="workflows",Es("workflows",T||We.getSelectedRef()),Ue()):T&&(Es("workflows",T),We.openRef(T))}let j={onSelectTask:T=>{Et(T,!1)},onUpdateRuntime:async(T,Y,me,ke,Le)=>{try{await e.updateRuntime(T,Y,me,ke,Le),Le&&M("已手动解除合并独占锁"),await Ie(!1,!0)}catch(Pe){M(`更新运行配置失败：${Pe.message}`)}},onProbeAntigravity:async()=>{try{let T=await e.probeAntigravity();return M(T.message||(T.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Ie(!1,!0),T}catch(T){return M(`检测 Antigravity 连接失败：${T.message}`),null}},onConnectAntigravity:async T=>{try{let Y=await e.connectAntigravity(T);return M(Y.message||(Y.connected?"Antigravity 已连接":"Antigravity 连接失败")),Y.connected&&await Ie(!1,!0),Y}catch(Y){return M(`连接 Antigravity 失败：${Y.message}`),null}},onProbeAdapter:async T=>{try{let Y=await e.probeAdapter(T),me=Y.connected?`${T} 连接正常`:`${T} 未连接`,ke=typeof Y.syncedModelCount=="number"&&Y.syncedModelCount>0?`（已同步 ${Y.syncedModelCount} 个模型）`:"";return M(`${Y.message||me}${ke}`),await Ie(!1,!0),Y}catch(Y){return M(`检测 ${T} 连接失败：${Y.message}`),null}},onRefreshAdapterModels:async T=>{try{let Y=await e.refreshAdapterModels(T),me=Y.models?.length??0;return M(`已刷新 ${Y.adapterName||T} 模型列表（共 ${me} 个模型）`),await Ie(!1,!0),Y}catch(Y){return M(`刷新 ${T} 模型失败：${Y.message}`),null}},onApplyPerformancePreset:async T=>{try{let Y=await e.applyPerformancePreset(T,!1);M(Y.record.succeeded?`已应用性能预设「${Y.record.presetName}」：${Y.record.summary}`:`预设「${Y.record.presetName}」部分失败：${Y.record.errorMessage||Y.record.summary}`),await Ie(!1,!0)}catch(Y){M(`应用性能预设失败：${Y.message}`)}},onOpenPerformancePlanModal:()=>{Me(),z()},onOpenTestProfilerModal:()=>{Me(),Ye(t)&&at.open(t)},onShowToast:T=>{M(T)}},G={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async T=>{let Y=await e.setPerformancePlanEnabled(T);return await Ie(!0,!0),Y},onSavePreset:async T=>{let Y=await e.savePerformancePreset(T);return await Ie(!0,!0),Y.snapshot},onDeletePreset:async T=>{let Y=await e.deletePerformancePreset(T);return await Ie(!0,!0),Y},onApplyPreset:async(T,Y)=>{let me=await e.applyPerformancePreset(T,Y);return await Ie(!0,!0),me},onSaveRule:async T=>{let Y=await e.savePerformanceRule(T);return await Ie(!0,!0),Y.snapshot},onDeleteRule:async T=>{let Y=await e.deletePerformanceRule(T);return await Ie(!0,!0),Y},onToggleRule:async(T,Y)=>{let me=await e.togglePerformanceRule(T,Y);return await Ie(!0,!0),me.snapshot},onApplyTemplate:async T=>{let Y=await e.applyPerformanceTemplate(T);return await Ie(!0,!0),Y},onConfirm:(T,Y,me="确定",ke=!1)=>Ze(Y,T,me,ke),onShowToast:T=>M(T)};async function z(){qe("perfPlanModal");try{t?.performancePlan&&$t(t.performancePlan,G);let T=await e.getPerformancePlans();$t(T,G)}catch(T){M(`加载性能计划失败：${T.message}`)}}function oe(){if(!t||!t.snapshot){M("请先添加或选择一个 Git 仓库");return}let T=document.getElementById("fastForwardTargetHint");T&&(T.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,qe("fastForwardModal")}async function be(){try{if(!Ye(t)){M("请先添加或选择一个 Git 仓库");return}r!=="board"&&(r="board"),l?Ue():(l=!0,await Ie(!1,!0)),window.requestAnimationFrame(()=>{Mo(Q,"archived")})}catch(T){M(`跳转归档区失败：${T.message}`)}}function De(T){let Y=T.snapshot?(()=>{let{generatedAtUtc:me,...ke}=T.snapshot;return ke})():null;return JSON.stringify({hasActiveRepository:T.hasActiveRepository!==!1&&!!T.snapshot,activeRepositoryId:T.activeRepositoryId??null,repositories:T.repositories??[],userConfig:T.userConfig??null,snapshot:Y,adapters:T.adapters,modelsByAdapter:T.modelsByAdapter,connectedWaiterTaskIds:T.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:T.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:T.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:T.pendingMergeRetryTaskIds,testQueue:T.testQueue,mergeQueue:T.mergeQueue,performancePlan:T.performancePlan})}function Ke(T,Y){if(t){M(`${T}：${Y}`);return}An(Q),Q.className="tree-page",Q.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(T)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(Y)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let me=document.getElementById("retryBootBtn");me&&(me.onclick=()=>{Ie(!1,!0)})}function Ye(T){return!!(T&&T.hasActiveRepository!==!1&&T.snapshot)}function ot(){if(!t)return;let T=t.repositories||[],Y=document.getElementById("menuRepoMgrMeta");Y&&(Y.textContent=T.length>0?`${T.length} 仓库`:"未添加");let me=document.getElementById("menuPerfPlanMeta");if(me){let Xe=t.performancePlan;Xe?Xe.enabled?Xe.nextTrigger?me.textContent=`下次 ${Xe.nextTrigger.displayText}`:me.textContent=(Xe.presets||[]).length>0?`${Xe.presets.length} 预设`:"":me.textContent="已停用":me.textContent=""}if(!Ye(t)){A.textContent=T.length>0?`选择仓库 (${T.length}) ▾`:"+ 添加 / 新建仓库 ▾",E.classList.remove("hidden"),U.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),C||O!=="normal"?Se([]):F.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Xe=(t.adapters||[]).filter(Ls=>Ls.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${Xe}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",W.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),ue.textContent="已归档 (0)",ue.classList.add("hidden"),q.classList.contains("hidden")||ks(q,t,j),h.classList.contains("hidden")||Ss(h,t,Hn);return}E.classList.remove("hidden"),U.classList.toggle("hidden",r==="workflows"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ke,testQueue:Le,mergeQueue:Pe}=t;A.textContent=`${ke.repositoryName} · ${ke.baseBranch} ▾`;let je=Math.max(1,ke.totalLogicalProcessors??16),Tt=ke.testMaxCpuCores??0,lt=Tt>0&&Tt<je?`${Tt}核`:"满核",Lt=document.getElementById("slotLiveDot");Lt.className=ke.dispatchPaused?"live-dot is-warn":ke.activeSlotCount>0?"live-dot is-run":"live-dot";let At=t.performancePlan?.currentMaxCpuPerformancePercent,Wt=At!=null&&At<100?` · CPU ${At}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${ke.activeSlotCount}/${ke.maxConcurrency} · ${lt}${Wt}`;let Pt=t.performancePlan?.recentEvents?.[0];w?Pt&&Pt.eventId!==p&&(p=Pt.eventId,Pt.triggerSource==="schedule"&&M(`性能计划已自动触发「${Pt.presetName}」：${Pt.summary}`)):(w=!0,p=Pt?.eventId||null);let tn=Pe?.active,Ge=Pe?.queued?.length??0,bn=Le?.running||[],cn=Le?.queued?.length??0,Ce=document.getElementById("queueLiveDot"),ut=document.getElementById("queuePillText");if(W.classList.remove("is-active","is-test-running","is-warn"),tn){W.classList.add("is-active"),Ce.className="live-dot is-merge";let Xe=Ge+cn;ut.textContent=`合入 #${tn.taskId} ${tn.stageLabel}${Xe>0?` (+${Xe})`:""}`}else if(bn.length>0){W.classList.add("is-test-running"),Ce.className="live-dot is-test";let Xe=bn[0],Ls=(Xe.totalStepCount||0)>0?` ${Math.min(Xe.currentStepIndex||(Xe.completedStepCount||0)+1,Xe.totalStepCount)}/${Xe.totalStepCount}`:"",Zo=Xe.estimatedRemainingMs?` ~${st(Xe.estimatedRemainingMs)}`:"",la=Math.max(0,bn.length-1)+cn+Ge;ut.textContent=`测试 #${Xe.taskId}${Ls}${Zo}${la>0?` (+${la})`:""}`}else Ge>0||cn>0?(W.classList.add("is-warn"),Ce.className="live-dot is-warn",ut.textContent=`队列等待 ${Ge+cn}`):(Ce.className="live-dot",ut.textContent="验证空闲");let Rt=document.getElementById("pauseDispatchBtn");Rt.innerHTML=ke.dispatchPaused?`${we("play",12)}<span>恢复</span>`:`${we("pause",12)}<span>暂停</span>`,Rt.className=ke.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let wn=ke.scheduledTasks||[],Dn=wn.filter(Xe=>Xe.hasOverlapWarning),oa=wn.filter(Xe=>Xe.enabled).length;document.getElementById("menuScheduleMeta").textContent=Dn.length>0?`⚠ ${Dn.length} 告警`:oa>0?`${oa} 启用`:"";let Bs=document.getElementById("toolsAlertBadge");Dn.length>0?(Bs.textContent=String(Dn.length),Bs.classList.remove("hidden")):Bs.classList.add("hidden");let Qo=ke.archivedTaskCount??0;ue.textContent=`已归档 (${Qo})`,ue.classList.toggle("hidden",r!=="board");let Yo=Nt(ke.tags||[]),Jo=I.selectedTagId!==null?String(I.selectedTagId):"";fe.innerHTML=['<option value="">全部标签</option>',...Yo.map(Xe=>`<option value="${Xe.tag.id}">${"　".repeat(Xe.depth)}${s(Xe.tag.name)}</option>`)].join(""),fe.value=Jo;let kn=0;I.timePreset!=="all"&&kn++,I.filterTerminalOnly||kn++,I.includeChildTags||kn++,re.textContent=String(kn),re.classList.toggle("hidden",kn===0);let Xo=kn>0||!!I.search.trim()||I.selectedTagId!==null;le.classList.toggle("hidden",!Xo);let ra=Array.isArray(ke.tasks)?ke.tasks:[],Cs=ke.activeTotalTaskCount??ra.filter(Xe=>!Xe.isArchived).length,ia=ra.filter(Xe=>!Xe.isArchived).length;Z.textContent=ia===Cs?`活跃 ${Cs} 条`:`显示 ${ia} / ${Cs} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),Se(Dn),_e(),x.classList.contains("hidden")||_s(x,t,j),q.classList.contains("hidden")||ks(q,t,j),h.classList.contains("hidden")||Ss(h,t,Hn)}function Se(T){if(C){F.classList.add("is-reconnecting"),F.classList.remove("hidden"),F.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${we("refresh",12)}<span>${s(R||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let Pe=F.querySelector("#alertOpenUpdateModalBtn");Pe&&(Pe.onclick=()=>he.open());return}if(O==="restarting"){F.classList.add("is-reconnecting"),F.classList.remove("hidden"),F.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${we("refresh",12)}<span>${s(V||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let Pe=F.querySelector("#alertOpenSystemModalBtn");Pe&&(Pe.onclick=()=>ce.open());return}if(O==="stopped"){F.classList.remove("is-reconnecting"),F.classList.remove("hidden"),F.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${we("power",12)}<span>${s(V||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let Pe=F.querySelector("#alertOpenSystemModalBtn");Pe&&(Pe.onclick=()=>ce.open());let je=F.querySelector("#alertReconnectSystemBtn");je&&(je.onclick=()=>{ce.reconnect()});return}if(F.classList.remove("is-reconnecting"),!t||!Ye(t)){F.classList.add("hidden"),F.innerHTML="";return}let{snapshot:Y}=t,me=[];Y.mergeLockTaskId&&me.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${Y.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${we("lock",12)}<span>合并独占中 #${Y.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let Pe of T)me.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Pe.lastTaskId||0}" title="${s(Pe.overlapWarningMessage||"")}">
          ${we("alert",12)}<span>定时「${s(Pe.name)}」阻塞（跳 ${Pe.skippedCount} 次）</span>
        </button>
      `);let ke=Y.staleSessionTaskIds||[];if(ke.length>0&&me.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ke[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${we("alert",12)}<span>${ke.length} 个会话空闲疑卡住（#${ke.slice(0,3).join(", #")}${ke.length>3?"…":""}）</span>
        </button>
      `),me.length===0){F.classList.add("hidden"),F.innerHTML="";return}F.classList.remove("hidden"),F.innerHTML=`
      <div class="alert-strip-items">${me.join("")}</div>
      ${T.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `,F.querySelectorAll("[data-alert-unlock-lock]").forEach(Pe=>{Pe.onclick=()=>{let je=Number(Pe.dataset.alertUnlockLock);(async()=>await Ze(`确定手动解除工单 #${je} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&j.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),F.querySelectorAll("[data-alert-schedule-task]").forEach(Pe=>{Pe.onclick=()=>{let je=Number(Pe.dataset.alertScheduleTask);je>0?Et(je,!1):t&&$e.open(t)}}),F.querySelectorAll("[data-alert-jump-task]").forEach(Pe=>{Pe.onclick=()=>{Et(Number(Pe.dataset.alertJumpTask),!1)}});let Le=F.querySelector("#alertOpenScheduleBtn");Le&&(Le.onclick=()=>{t&&$e.open(t)})}function _e(){if(!t||!Ye(t)||r!=="board"){y.classList.add("hidden"),y.innerHTML="";return}let T=t.snapshot.tasks||[],Y=new Map(T.map(Ce=>[Ce.id,Ce]));for(let Ce of[...u])Y.has(Ce)||u.delete(Ce);if(u.size===0){y.classList.add("hidden"),y.innerHTML="";return}let me=[...u].map(Ce=>Y.get(Ce)).filter(Ce=>!!Ce),ke=me.filter(Ce=>Ce.status!=="Done"&&Ce.status!=="Cancelled"),Le=me.filter(Ce=>!Ce.isArchived&&Ce.status==="Draft"),Pe=me.filter(Ce=>!Ce.isArchived&&(Ce.status==="Failed"||Ce.status==="Cancelled")),je=me.filter(Ce=>!Ce.isArchived),Tt=me.filter(Ce=>!!Ce.isArchived),lt=me.filter(Ce=>!Ce.isArchived&&Ce.status!=="Done"&&Ce.status!=="Cancelled"),Lt=T.filter(Ce=>!Ce.isArchived&&["Draft","Blocked","Queued"].includes(Ce.status));y.classList.remove("hidden"),y.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${me.length}</strong> 条工单</span>
        ${Lt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${Lt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${T.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${ke.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${we("edit",12)}<span>批量编辑${ke.length>0?` (${ke.length})`:""}</span></button>
        ${Le.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${we("play",12)}<span>发布 (${Le.length})</span></button>`:""}
        ${Pe.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${we("rotate-ccw",12)}<span>重激活 (${Pe.length})</span></button>`:""}
        ${je.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${we("archive",12)}<span>归档 (${je.length})</span></button>`:""}
        ${Tt.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${we("archive-restore",12)}<span>恢复 (${Tt.length})</span></button>`:""}
        ${lt.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${we("x",12)}<span>撤销 (${lt.length})</span></button>`:""}
      </div>
    `;let At=y.querySelector("#batchSelectNotStartedBtn");At&&(At.onclick=()=>{u.clear();for(let Ce of Lt)u.add(Ce.id);Ue()}),y.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Ce of T)u.add(Ce.id);Ue()},y.querySelector("#batchClearSelectionBtn").onclick=()=>{u.clear(),g=null,Ue()};let Wt=y.querySelector("#batchOpenEditBtn");Wt&&(Wt.onclick=()=>{t&&me.length>0&&xt.open(t,me)});let Pt=y.querySelector("#batchPublishBtn");Pt&&(Pt.onclick=()=>{(async()=>{try{let Ce=await e.batchUpdateTasks({taskIds:Le.map(ut=>ut.id),publishDrafts:!0});M(Ce.message||`已批量发布 ${Ce.updatedCount} 条草稿工单`),u.clear(),await Ie(!1,!0)}catch(Ce){M(`批量发布失败：${Ce.message}`)}})()});let tn=y.querySelector("#batchRetryBtn");tn&&(tn.onclick=()=>{(async()=>{let Ce=0,ut=0;for(let Rt of Pe)try{await e.retryTask(Rt.id),Ce++}catch{ut++}M(ut===0?`已批量重新激活 ${Ce} 条工单`:`已重新激活 ${Ce} 条工单，${ut} 条失败`),u.clear(),await Ie(!1,!0)})()});let Ge=y.querySelector("#batchArchiveBtn");Ge&&(Ge.onclick=()=>{(async()=>{if(await Ze(`确定批量归档已选的 ${je.length} 条工单吗？`,"批量归档工单","确认归档"))try{let ut=je.map(wn=>wn.id),Rt=await e.archiveTasksBatch(ut,!0);i!==null&&ut.includes(i)&&mt(),M(Rt.message||`已批量归档 ${ut.length} 条工单`),u.clear(),await Ie(!1,!0)}catch(ut){M(`批量归档失败：${ut.message}`)}})()});let bn=y.querySelector("#batchUnarchiveBtn");bn&&(bn.onclick=()=>{(async()=>{try{let Ce=Tt.map(Rt=>Rt.id),ut=await e.archiveTasksBatch(Ce,!1);M(ut.message||`已批量恢复 ${Ce.length} 条工单`),u.clear(),await Ie(!1,!0)}catch(Ce){M(`批量恢复失败：${Ce.message}`)}})()});let cn=y.querySelector("#batchCancelBtn");cn&&(cn.onclick=()=>{(async()=>{if(!await Ze(`确定批量撤销已选的 ${lt.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let ut=0,Rt=0;for(let wn of lt)try{await e.cancelTask(wn.id,"KeepDependentsBlocked",!1),ut++}catch{Rt++}M(Rt===0?`已批量撤销 ${ut} 条工单`:`已撤销 ${ut} 条工单，${Rt} 条失败`),u.clear(),await Ie(!1,!0)})()})}function Ue(){if(t){if(ot(),r==="workflows"){y.classList.add("hidden"),An(Q);let T=c;c=null,d?(We.updateBoardState(t),T&&We.openRef(T)):(d=!0,We.mount(Q,t,T)),gn();return}if(d&&(We.unmount(),d=!1),!Ye(t)){y.classList.add("hidden"),An(Q),to(Q,t,e,{onRepositoryChanged:async()=>{Fe(),await Ie(!1,!0)},onUserConfigUpdated:async()=>{await Ie(!1,!0)},onOpenWorkflowLibrary:()=>{ze()},onOpenSessionLocal:()=>{Ee.open()}});return}r==="board"?Io(Q,t,{archivedSectionExpanded:l,collapsedTaskIds:m,selectedTaskIds:u},{onSelectTask:T=>{Et(T,!1)},onToggleTaskSelection:(T,Y,me,ke)=>{if(me&&g!==null&&ke.length>0){let Le=ke.indexOf(g),Pe=ke.indexOf(T);if(Le>=0&&Pe>=0){let je=Math.min(Le,Pe),Tt=Math.max(Le,Pe);for(let lt=je;lt<=Tt;lt++)Y?u.add(ke[lt]):u.delete(ke[lt])}else Y?u.add(T):u.delete(T)}else Y?u.add(T):u.delete(T);g=T,Ue()},onToggleSectionSelection:(T,Y)=>{for(let me of T)Y?u.add(me):u.delete(me);Ue()},onOpenTaskFolder:T=>{(async()=>{try{let Y=await e.openTaskStorageFolder(T);M(Y.message||`已打开工单 #${T} 文件空间`)}catch(Y){M(`打开文件空间失败：${Y.message}`)}})()},onForceWake:T=>{(async()=>{try{await e.forceWake(T,"用户从看板卡片点击强制唤醒"),M(`工单 #${T} 已强制唤醒`),await Ie(!1,!0)}catch(Y){M(`强制唤醒失败：${Y.message}`)}})()},onApprovePlan:T=>{(async()=>{try{await e.approvePlan(T,!0),M(`工单 #${T} 已批准并开工`),await Ie(!1,!0)}catch(Y){M(`批准失败：${Y.message}`)}})()},onRetryTask:T=>{(async()=>{try{await e.retryTask(T),M(`工单 #${T} 已重新激活`),await Ie(!1,!0)}catch(Y){M(`重新激活失败：${Y.message}`)}})()},onStartTaskNow:T=>{(async()=>{try{await e.startTaskNow(T),M(`工单 #${T} 已手动开始执行`),await Ie(!1,!0)}catch(Y){M(`手动开始执行失败：${Y.message}`)}})()},onArchiveTask:(T,Y)=>{(async()=>{try{let me=await e.archiveTask(T,Y);M(me.message||(Y?`工单 #${T} 已归档`:`工单 #${T} 已取消归档`)),Y&&i===T&&mt(),await Ie(!1,!0)}catch(me){M(`归档操作失败：${me.message}`)}})()},onBulkArchiveDone:T=>{T.length&&(async()=>{M(`正在归档 ${T.length} 条已完成工单...`);try{let Y=await e.archiveTasksBatch(T,!0);i!==null&&T.includes(i)&&mt(),M(Y.message||`已归档 ${Y.archivedTaskCount??T.length} 条已完成工单`),await Ie(!1,!0)}catch(Y){M(`批量归档失败：${Y.message}`)}})()},onToggleTreeNode:T=>{m.has(T)?m.delete(T):m.add(T),Ue()},onSetTreeCollapsedAll:(T,Y)=>{for(let me of T)Y?m.add(me):m.delete(me);Ue()},onToggleArchivedSection:()=>{l=!l,Ie(!1,!0)}}):(An(Q),n?Co(Q,n,t.snapshot.tags||[],{onSelectTask:T=>{Et(T,!1)},includeArchived:f,onToggleIncludeArchived:()=>{f=!f,Ie(!1,!0)},rangePreset:I.timePreset!=="all"?I.timePreset==="custom"?"custom":I.timePreset:L,onChangeRangePreset:T=>{L=T,I.timePreset!=="all"&&(I.timePreset="all",J.value="all",te.classList.add("hidden")),Ie(!1,!0)},ledgerReport:a}):(Q.className="tree-page",Q.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),gn(),Be.refresh(t),xt.refresh(t),He.refresh(t),Oe.refresh(t),$e.refresh(t)}}function it(T,Y){if(B.delete(T),B.set(T,Y),B.size>40){let me=B.keys().next().value;me!==void 0&&B.delete(me)}}function et(T){let Y=t?.snapshot;if(!Y)return null;let me=Y.tasks||[],ke=me.find(Ge=>Ge.id===T);if(!ke)return null;let Le=new Map(me.map(Ge=>[Ge.id,Ge])),Pe=new Map((Y.tags||[]).map(Ge=>[Ge.id,Ge])),je=ke.parentTaskId?Le.get(ke.parentTaskId)??null:null,Tt=me.filter(Ge=>Ge.parentTaskId===T),lt=me.filter(Ge=>(Ge.dependencyIds||[]).includes(T)),Lt=(ke.dependencyIds||[]).map(Ge=>Le.get(Ge)).filter(Ge=>!!Ge).map(Ge=>({taskId:Ge.id,title:Ge.title,status:Ge.status,mergedCommitHash:Ge.mergedCommitHash??null})),At=(ke.tagIds||[]).map(Ge=>Pe.get(Ge)).filter(Ge=>!!Ge),Wt=t?.testQueue,tn=[...Wt?.running||[],...Wt?.queued||[],...Wt?.recentCompleted||[]].find(Ge=>Ge.taskId===T)??null;return{detail:{task:ke,parentTask:je,subtasks:Tt,subtaskProgress:Y.subtaskProgressByTaskId?.[String(T)]??null,tags:At,prerequisites:Lt,dependents:lt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:Y.unreadMessageCounts?.[String(T)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(T),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(T),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(T),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(T),isStaleSession:(Y.staleSessionTaskIds||[]).includes(T),sessionActivity:Y.sessionActivities?.[String(T)]??null,latestTestRun:tn}}function bt(T){if(!T?.detail?.task)throw new Error("工单详情数据不完整");let Y=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),me=t?.mergeQueue?.active??null,ke=t?.mergeQueue?.queued?.find(Le=>Le.taskId===T.detail.task.id);Wa(T,e,{onRefresh:()=>Ie(!0,!0),onSelectTask:Le=>{Et(Le,!1)},onEditTask:(Le,Pe)=>{t&&Be.openEdit(t,Le,Pe)},onCreateSubtask:Le=>{t&&Be.openCreate(t,Le)},onOpenDocument:Le=>{tt.openDocument(Le)},onOpenTaskLogs:Le=>{Je.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let Pe=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;Je.openLogFile("test",Pe)},onCloseDrawer:mt},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:Y,activeMerge:me,mergeQueueEntry:ke}),gn()}async function Et(T,Y){if(Y){let ke=document.getElementById("detailDrawer");if(!ke||ke.classList.contains("hidden"))return}let me=++S;if(i=T,!Y){let ke=B.get(T),Le=!1;if(ke)try{bt(ke),Le=!0}catch{B.delete(T)}if(!Le)try{let Pe=et(T);if(Pe){bt(Pe);let je=document.getElementById("detailSlotEvents");je&&(je.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ke=await e.getTask(T);if(me!==S||i!==T)return;if(!ke?.detail?.task)throw new Error("服务端返回的工单详情格式异常");bt(ke),it(T,ke)}catch(ke){if(C||O!=="normal")return;!Y&&me===S&&i===T&&M(`读取详情失败：${ke.message}`)}}async function Ie(T=!1,Y=!1){if(!D&&!(T&&O==="stopped")){D=!0;try{let me=Hs(I,l),ke=await e.getSnapshot(me),Le=De(ke),Pe=Y||!t||Le!==b;t=ke,b=Le;let je=!1;if(r==="timeline"&&Ye(t)){let Tt=I.timePreset==="all"?{...I,timePreset:L}:I,lt=Hs(Tt,f),[Lt,At]=await Promise.all([e.getTimeline(lt),e.getLedgerAnalytics({fromUtc:lt.fromUtc,toUtc:lt.toUtc}).catch(()=>null)]),Wt=JSON.stringify(Lt),Pt=JSON.stringify(At);je=Y||!n||Wt!==K||Pt!==_,n=Lt,a=At,K=Wt,_=Pt}Pe||je?Ue():ot(),i!==null&&Ye(t)&&await Et(i,!0),r==="workflows"&&d&&We.refreshCatalogOnly(),Ee.refreshIfOpen()}catch(me){if(C||O!=="normal")return;let ke=me.message||String(me);t?T||M(`刷新失败：${ke}`):Ke("暂时无法读取 AgentBoard 数据（将自动重试）",ke)}finally{D=!1}}}let zt=(T,Y,me,ke="auto")=>{let Le=T.classList.contains("hidden");if(Me(T),!Le){T.classList.add("hidden");return}me&&me(),T.classList.remove("hidden"),Ja(T,Y,ke)},Hn={onSwitchRepo:async T=>{try{let Y=await e.switchRepository(T);M(`已切换仓库：${Y.repository.name}`),Fe(),await Ie(!1,!0)}catch(Y){M(`切换仓库失败：${Y.message}`)}},onOpenManager:T=>{Ne.open(t,T)}};A.onclick=T=>{T.stopPropagation(),zt(h,A,()=>{t&&Ss(h,t,Hn)},"left")},W.onclick=T=>{if(T.stopPropagation(),!Ye(t)){Ne.open(t,"repos");return}zt(x,W,()=>{t&&_s(x,t,j)},"right")},P.onclick=T=>{T.stopPropagation(),zt(q,P,()=>{t&&ks(q,t,j)},"right")},N.onclick=T=>{T.stopPropagation(),zt(v,N,void 0,"right")},H.onclick=T=>{T.stopPropagation(),zt($,H,void 0,"left")},window.addEventListener("resize",()=>Me()),document.addEventListener("click",T=>{let Y=T.target;!h.contains(Y)&&!x.contains(Y)&&!q.contains(Y)&&!v.contains(Y)&&!$.contains(Y)&&Me()}),X.onclick=()=>{Ie(!1,!0)},se.onclick=()=>{Me(),Ye(t)&&Be.openCreate(t,null)},ae.onclick=()=>{Me(),Ee.open()},ue.onclick=()=>{Me(),be()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{Me(),ze()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{Me(),Ee.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{Me(),Ne.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{Me(),z()},document.getElementById("menuTestProfilerBtn").onclick=()=>{Me(),Ye(t)?at.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{Me(),oe()},document.getElementById("menuScheduleBtn").onclick=()=>{Me(),Ye(t)?$e.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{Me(),Ye(t)?He.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{Me(),Ye(t)?Oe.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{Me(),Je.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{Me(),he.open()},document.getElementById("menuSystemBtn").onclick=()=>{Me(),ce.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(Me(),!Ye(t)){M("请先添加或选择一个 Git 仓库");return}qe("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Re("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Re("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Re("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Re("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Re("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let T=document.getElementById("confirmFastForwardBtn"),Y=document.getElementById("fastForwardCleanUntracked").checked;T.disabled=!0,T.textContent="正在快进...",e.fastForwardMain(Y).then(me=>(Re("fastForwardModal"),M(me.message||"本地 main 已快进至远端"),Ie(!1,!0))).catch(me=>{M(`快进本地 main 失败：${me.message}`)}).finally(()=>{T.disabled=!1,T.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{os("detailDrawer","button")};let de=T=>{r!==T&&(r=T,Es(T,T==="workflows"?We.getSelectedRef():null),Ue(),T==="timeline"&&Ie(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>de("board"),document.getElementById("viewTimelineBtn").onclick=()=>de("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>de("workflows"),window.addEventListener("hashchange",()=>{let T=Ko();T.view&&(T.view==="workflows"?ze(T.ref):de(T.view))}),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!Ye(t))return;let T=!t.snapshot.dispatchPaused;j.onUpdateRuntime(T).then(()=>{M(T?"已暂停自动派发新任务":"已恢复自动派发")}).catch(Y=>{M(`更新派发状态失败：${Y.message}`)})},J.onchange=()=>{I.timePreset=J.value,te.classList.toggle("hidden",I.timePreset!=="custom"),Ie(!1,!0)},ne.onchange=()=>{I.customFrom=ne.value,Ie(!1,!0)},ie.onchange=()=>{I.customTo=ie.value,Ie(!1,!0)},ye.onchange=()=>{I.filterTerminalOnly=ye.checked,Ie(!1,!0)},fe.onchange=()=>{I.selectedTagId=fe.value?Number(fe.value):null,Ie(!1,!0)},ee.onchange=()=>{I.includeChildTags=ee.checked,Ie(!1,!0)},pe.oninput=()=>{I.search=pe.value,window.clearTimeout(k),k=window.setTimeout(()=>{Ie(!0,!0)},250)},le.onclick=()=>{I.timePreset="all",I.customFrom="",I.customTo="",I.filterTerminalOnly=!0,I.search="",I.selectedTagId=null,I.includeChildTags=!0,J.value="all",te.classList.add("hidden"),ne.value="",ie.value="",ye.checked=!0,fe.value="",ee.checked=!0,pe.value="",Ie(!1,!0)},document.getElementById("attachForm").addEventListener("submit",T=>{T.preventDefault(),(async()=>{try{let Y=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Re("attachModal"),M(`已绑定现有会话为工单 #${Y.id}`),await Ie(!1,!0)}catch(Y){M(`绑定失败：${Y.message}`)}})()}),window.addEventListener("keydown",T=>{if(T.key==="Escape"){Me(),Fn()===null&&u.size>0&&(u.clear(),g=null,Ue());return}if(Fn()!==null)return;let Y=T.target?.tagName;Y==="INPUT"||Y==="TEXTAREA"||Y==="SELECT"||T.ctrlKey||T.metaKey||T.altKey||(T.key==="/"?r!=="workflows"&&(T.preventDefault(),pe.focus(),pe.select()):T.key==="1"?de("board"):T.key==="2"?de("timeline"):T.key==="3"&&de("workflows"))}),window.addEventListener("error",T=>{Ke("看板脚本运行异常",T.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",T=>{if(C||O!=="normal")return;let Y=T.reason instanceof Error?T.reason.message:String(T.reason??"未知异步错误");Ke("看板异步请求异常",Y)}),(async()=>{try{await e.connect(T=>{!T||typeof T!="object"||!("snapshot"in T)&&!("hasActiveRepository"in T)||(t=T,b=De(T),Ue())},()=>{Ie(!0,!1)},T=>{let Y=document.getElementById("bootSubText");Y&&!t&&(Y.textContent=T)}),t||await Ie(!1,!0),he.loadInitialStatus()}catch(T){Ke("连接 AgentBoard 失败",T.message||String(T))}})()}function It(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function ge(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i={};if(a)try{i=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let o=new Error(typeof i.error=="string"&&i.error||`请求失败（HTTP ${n.status}）`);throw o.status=n.status,typeof i.code=="string"&&(o.code=i.code),typeof i.actualSourceSha256=="string"&&(o.actualSourceSha256=i.actualSourceSha256),o}return i}var Ps=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ge(`/api/board${It(t)}`)}listArchivedTasks(t){return ge(`/api/tasks/archived${It(t)}`)}getTask(t){return ge(`/api/tasks/${t}`)}createTask(t){return ge("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ge(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ge("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ge("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ge(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ge(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return ge(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return ge(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return ge(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return ge(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ge(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ge(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ge(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ge(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ge("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return ge(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return ge(`/api/workflows${It(t)}`)}getWorkflow(t){return ge(`/api/workflows/item${It({ref:t})}`)}parseWorkflow(t){return ge("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ge("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ge("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ge("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ge("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ge(`/api/workflows/item${It({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ge(`/api/skills${It(t)}`)}getWorkflowSchema(){return ge("/api/workflows/schema")}listWorkflowRuns(t={}){return ge(`/api/workflows/runs${It({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ge("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ge(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ge(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ge(`/api/analytics/timeline${It(t)}`)}getLedgerAnalytics(t={}){return ge(`/api/analytics/ledger${It(t)}`)}inspectCommits(t){return ge(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return ge(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return ge(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r={};if(o)try{r=JSON.parse(o)}catch{throw i.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${i.status}）`)}if(!i.ok)throw new Error(typeof r.error=="string"&&r.error||`上传附件失败（HTTP ${i.status}）`);return r}deleteAttachment(t){return ge(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ge(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ge(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ge(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ge(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ge(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return ge(`/api/logs${It(t)}`)}listLogFiles(t="all"){return ge(`/api/logs/files${It({kind:t})}`)}readLogFileTail(t,n,a=400){return ge(`/api/logs/files/content${It({kind:t,file:n,tailLines:a})}`)}createTag(t){return ge("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ge(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ge(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ge("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return ge("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return ge(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return ge("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}async listOrphanWorktrees(){let t=await ge("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ge("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ge("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ge("/api/performance-plans")}setPerformancePlanEnabled(t){return ge("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ge("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ge(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ge(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ge("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ge(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ge(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ge("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ge("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ge(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ge(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ge(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ge(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ge(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ge("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ge("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ge(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ge(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ge("/api/repos")}addOrCreateRepository(t){return ge("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ge(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ge(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ge(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ge("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ge(`/api/fs/browse${It({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ge("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ge("/api/update/status")}checkForUpdates(){return ge("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ge("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ge("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ge("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ge("/api/system/status")}restartSystem(){return ge("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ge("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return ge(`/api/tests/profiler${It({top:t,recentRuns:n})}`)}previewSmartTest(t){return ge(`/api/tests/smart-config/preview${It({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ge("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Go(new Ps);})();
