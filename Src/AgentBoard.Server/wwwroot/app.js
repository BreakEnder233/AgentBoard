(()=>{var Ai={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function be(e,t=14,n=""){let a=Ai[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var Ri=1e3,Hi=10,Ts=new Map,Rt=[],ns=new Map,Da=!1;function oa(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Wa(){Rt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Ri+t*Hi))})}function Di(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Fa(){Da||(Da=!0,window.addEventListener("keydown",e=>{if(Rt.length===0)return;let t=Rt[Rt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Rt.pop();return}if(e.key==="Escape"){if(Ts.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),xs(t.id,"escape");return}if(e.key==="Tab"){let a=oa(n);if(a.length===0)return;let l=a[0],o=a[a.length-1],i=document.activeElement;!i||!n.contains(i)?(e.preventDefault(),(e.shiftKey?o:l).focus()):e.shiftKey&&i===l?(e.preventDefault(),o.focus()):!e.shiftKey&&i===o&&(e.preventDefault(),l.focus())}},!0))}function Je(e){Fa(),Ts.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;ns.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{ns.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=ns.get(e.id)===!0;ns.set(e.id,!1),a&&n.target===t&&xs(e.id,"backdrop")}))}function Ge(e,t){Fa(),Ts.has(e)||Je({id:e});let n=document.getElementById(e);if(!n)return;let a=Rt.findIndex(i=>i.id===e),l=null;if(a>=0)l=Rt[a].openerEl,Rt.splice(a,1);else{let i=document.activeElement;i&&!n.contains(i)&&(l=i)}if(Rt.push({id:e,openerEl:l}),Wa(),n.classList.remove("hidden"),t?.focusSelector){let i=n.querySelector(t.focusSelector);if(i){i.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let i=n.querySelector("[autofocus]")||oa(n)[0];i?i.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Ne(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),ns.delete(e);let n=Rt.findIndex(l=>l.id===e),a=null;if(n>=0&&(a=Rt[n].openerEl,Rt.splice(n,1)),Wa(),a&&a.isConnected&&Rt.length===0)a.focus();else if(Rt.length>0){let l=document.getElementById(Rt[Rt.length-1].id);l&&!l.contains(document.activeElement)&&oa(l)[0]?.focus()}}function xs(e,t="button"){let n=Ts.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Di(a),T(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Ne(e)):Ne(e),!0)}function en(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function ss(){for(let e=Rt.length-1;e>=0;e--){let t=Rt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function Tt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let l=e?.adapters?.[0]?.name?.trim();return l||"paseo"}var Pt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},On={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},qa={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function Ms(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":Pt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function on(e){return e?e.slice(0,10):""}function st(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Is(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),l=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${l}`;let o=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${o}-${i} ${a}:${l}`}function ia(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),l=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),i=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${l}:${o}:${i}`}function gt(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let l=Math.floor(n/60),o=n%60;return o>0?`${l}h ${o}m`:`${l}h`}function ut(e){return e==null||!Number.isFinite(e)?"":gt(Math.max(0,e)/1e3)}function Ps(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${gt(t)}`}var Na=4500,Wi=1e4;function Fi(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function T(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Fi(e),l=t?.durationMs??(a?Wi:Na);n._duration=l;let o=()=>{window.clearTimeout(n._t),n._t=void 0},i=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Na)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||i()})),n.classList.toggle("toast-error",a);let p=a?`<span class="toast-icon toast-icon-err">${be("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${be("check",15)}</span>`;n.innerHTML=`${p}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${be("x",13)}</button>`;let f=n.querySelector(".toast-close-btn");f&&(f.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||i()}function xt(e,t="已复制"){if(!navigator.clipboard){T(e);return}navigator.clipboard.writeText(e).then(()=>T(`${t}：${e}`)).catch(()=>T(e))}function tn(e){let t=new Map,n=new Set(e.map(i=>i.id));for(let i of e){let p=i.parentId&&n.has(i.parentId)?i.parentId:null,f=t.get(p)||[];f.push(i),t.set(p,f)}for(let i of t.values())i.sort((p,f)=>p.sortOrder-f.sortOrder||p.id-f.id);let a=[],l=new Set,o=(i,p,f)=>{let u=t.get(i)||[];for(let d of u){if(l.has(d.id))continue;l.add(d.id);let g=f?`${f} / ${d.name}`:d.name;a.push({tag:d,depth:p,fullPath:g}),o(d.id,p+1,g)}};return o(null,0,""),a}function ra(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,l=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=l}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=l;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=l;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var as=null,Oa=!1;function it(e,t="确认操作",n="确定",a=!1){let l=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),p=document.getElementById("confirmModalOkBtn"),f=document.getElementById("confirmModalCancelBtn"),u=document.getElementById("confirmModalCloseBtn");return!l||!o||!i||!p||!f||!u?Promise.resolve(!1):(as&&as(!1),Oa||(Oa=!0,Je({id:"confirmModal",onClose:()=>{as?.(!1)}})),o.textContent=t,i.textContent=e,p.textContent=n,p.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(d=>{let g=!1,m=h=>{g||(g=!0,as=null,p.onclick=null,f.onclick=null,u.onclick=null,Ne("confirmModal"),d(h))};as=m,p.onclick=()=>m(!0),f.onclick=()=>m(!1),u.onclick=()=>m(!1),Ge("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function os(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function is(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function Ni(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let l=e[a];if(l==="'"&&!n)t=!t;else if(l==='"'&&!t)n=!n;else if(l==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function Oi(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,l=-1,o=-1,i=null;for(let p of t){let f=p.trim();if(!f||f.startsWith("#"))continue;let u=p.length-p.trimStart().length;if(!a){u===0&&/^inputs\s*:\s*(#.*)?$/.test(f)&&(a=!0,l=u);continue}if(u<=l)break;let d=Ni(f),g=d.indexOf(":");if(g<=0)continue;let m=d.slice(0,g).trim(),h=d.slice(g+1).trim();i===null||u<=o?(i&&n.push(i),o=u,i={name:is(m),type:"string",required:!1,defaultValue:h?is(h):void 0}):i&&(m==="type"&&h?i.type=is(h):m==="required"?i.required=h.toLowerCase()==="true":m==="default"&&h!=="null"&&h!=="~"?i.defaultValue=is(h):m==="description"&&h&&(i.description=is(h)))}return i&&n.push(i),n}function qi(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function rn(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function ln(e,t,n="— 请选择工作流模板 —"){let a=e.filter(p=>!p.kind||p.kind==="Workflow"),l=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],i=!!(t&&l.some(p=>p.canonicalRef===t));t&&!i&&o.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let p of l)o.push(`<option value="${s(p.canonicalRef)}">${s(qi(p))}</option>`);return o.join("")}function $n(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(o=>{let i=t[o.name]??o.defaultValue??"",p=o.required?' <span style="color:var(--err);">*</span>':"",f=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",u=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${p} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(u)}" type="text" data-wf-input="${s(o.name)}" value="${s(i)}" placeholder="${s(o.defaultValue??`输入 ${o.name}`)}" ${n?"disabled":""} />
        ${f}
      </label>
    `}).join("")}</div>`}function Vt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function Sn(e){let t={};for(let[n,a]of Object.entries(e)){let l=n.trim();l&&a!==""&&(t[l]=a)}return Object.keys(t).length>0?t:void 0}var da=new Map,ca=new Map;function qn(){da.clear(),ca.clear()}function ua(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function nn(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function dn(e,t,n=!1){let a=t??"__global__";if(!n){let i=da.get(a);if(i)return i}let l=await e.listWorkflows({kind:"workflow"}),o=Array.isArray(l?.workflows)?l.workflows:[];return da.set(a,o),o}async function cn(e,t,n=!1){if(!t)return[];let a=n?void 0:ca.get(t);if(a)return a;let l=await e.getWorkflow(t),o;return l.definition&&l.definition.inputs&&typeof l.definition.inputs=="object"?o=Object.entries(l.definition.inputs).map(([i,p])=>({name:i,type:p?.type||"string",required:!!p?.required,defaultValue:p?.default!=null?String(p.default):"",description:p?.description||""})):o=Oi(l.yamlContent),ca.set(t,o),o}function kn(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function la(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function Ua(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function ja(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function _a(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${ja(e)}`,cls:n}}function Ui(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let a=e.metrics?.[n],l=e.metricDeltas?.[n],o=l!==void 0?_a(l):null;return`<span class="wf-kpi-chip">${s(n)}=${s(ja(a))}${o?` <span class="wf-kpi-delta ${o.cls}">(${s(o.text)})</span>`:""}</span>`}).join("")}function ji(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,a])=>{if(a==null||!Number.isFinite(a))return`<span class="wf-kpi-chip">${s(n)}: —</span>`;let l=_a(a);return`<span class="wf-kpi-chip">${s(n)}: <span class="wf-kpi-delta ${l.cls}">${s(l.text)}/1M</span></span>`}).join("")}function Bs(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${s(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
    `;let a=Array.isArray(e.rounds)?e.rounds:[],l=e.totalInputTokens>0?e.totalCachedTokens/e.totalInputTokens:null,o=(e.totalInputTokens||0)+(e.totalOutputTokens||0),i=`
    <div class="wf-analytics-summary">
      <span class="wf-analytics-stat" title="输入 ${e.totalInputTokens} / 输出 ${e.totalOutputTokens}">
        总 Token <strong>${s(kn(o))}</strong>
        <span class="text-faint">(${s(kn(e.totalInputTokens))} in / ${s(kn(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${s(Ua(l))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${s(kn(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${s(la(e.totalEstimatedCostUsd))}</strong>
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
            ${a.map(u=>{let d=[u.startCheckpointId?`起:${u.startCheckpointId}`:"",u.endCheckpointId?`止:${u.endCheckpointId}`:""].filter(Boolean).join(" · "),g=u.durationSeconds!=null&&Number.isFinite(u.durationSeconds)?gt(u.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${s(d||`第 ${u.roundIndex} 轮`)}">
                    <strong>R${u.roundIndex}</strong>
                    ${d?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${u.stepExecutionCount}</td>
                  <td class="mono">${s(g)}</td>
                  <td class="mono" title="输入 ${u.inputTokens} / 输出 ${u.outputTokens}">${s(kn(u.inputTokens))} / ${s(kn(u.outputTokens))}</td>
                  <td class="mono" title="缓存 ${u.cachedTokens} / 总输入 ${u.inputTokens}">${s(Ua(u.cacheHitRate))}${u.cachedTokens>0?` <span class="text-faint">(${s(kn(u.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${s(la(u.estimatedCostUsd))}</td>
                  <td>${Ui(u)}</td>
                  <td>${ji(u)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',f=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(u=>`<span class="tag mono" title="${s(`${u.adapterName}/${u.model} · ${u.stepExecutionCount} 步 · cache ${u.cachedTokens}`)}">${s(u.model)}: ${s(kn(u.inputTokens+u.outputTokens))} · ${s(la(u.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${i}
      ${p}
      ${f}
    </div>
  `}var jn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Bn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function rs(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],l=Tt(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:l,i=e?.adapters?.find(d=>d.name.toLowerCase()===o.toLowerCase()),p=a?.model?.trim()||t,u=(e?.modelsByAdapter?.[o]||[]).find(d=>d.modelId.toLowerCase()===p.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:i?.displayName||o,model:p,modelDisplayName:u?.displayName||p}}function Tn(e,t,n,a){let l=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),i=Bn(o),p=jn.map(u=>{let d=rs(t,u.key),g=d.isConfigured&&d.adapterName.toLowerCase()===l&&d.model.toLowerCase()===o,m=i===u.key&&(l==="auto"||l===""||!d.isConfigured),h=g||m,M=d.isConfigured?`${d.adapterDisplayName} · ${d.modelDisplayName}`:"未配置（点配置）",B=d.isConfigured?`${u.label} 档位 → ${d.adapterDisplayName} (${d.adapterName}) / ${d.modelDisplayName} (${d.model})`:`${u.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${u.badgeClass}${h?" is-active":""}${d.isConfigured?"":" is-unconfigured"}" data-tier-key="${u.key}" title="${s(B)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(u.label)}</span>
          ${h?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(M)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${p}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${be("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(u=>{u.onclick=()=>{let d=u.dataset.tierKey,g=rs(t,d);a.onSelectTier(d,g)}});let f=e.querySelector(".tier-config-link");f&&a.onOpenTierConfig&&(f.onclick=()=>a.onOpenTierConfig?.())}var _i={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Vi(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function zi(e){return _i[e]||e||"模型"}var Un=null;function Ut(e,t){let n=t.boardState,a=t.adapterName||"",l=t.value??"",o=!!t.allowEmpty,i=t.emptyLabel||"（留空 / 跟随默认）",p=!!t.includeTierOptions,f=t.allowCustom!==!1,u=!!t.allowSaveCustom,d=t.placeholder||"选择模型...",g=!1,m=!1,h=!1,M=!1,B="",x=-1,C=null;e.classList.add("ms-host");let $=()=>a&&a!=="auto"&&a!=="tier"?a:Tt(n),S=()=>{let r=$();return n?.adapters?.find(c=>c.name.toLowerCase()===r.toLowerCase())||null},q=()=>{let r=$();if(!n?.modelsByAdapter)return[];let c=n.modelsByAdapter[r];if(c)return c;let y=Object.keys(n.modelsByAdapter).find(A=>A.toLowerCase()===r.toLowerCase());return y?n.modelsByAdapter[y]:[]},_=()=>{let r=[],c=new Set;if(p)for(let A of jn){let D=rs(n,A.key),v=D.isConfigured?`→ ${D.adapterDisplayName} / ${D.modelDisplayName}`:`→ 跟随默认环境 (${D.adapterDisplayName})`;r.push({group:"tier",value:A.key,displayName:`${A.label} 档位`,subtitle:A.key,description:`${A.shortDesc} ${v}`,sourceLabel:"用户档位",tierKey:A.key}),c.add(A.key.toLowerCase())}let y=q();for(let A of y){let D=A.modelId.toLowerCase();p&&c.has(D)||(c.add(D),r.push({group:Vi(A),value:A.modelId,displayName:A.displayName||A.modelId,subtitle:A.displayName&&A.displayName!==A.modelId?A.modelId:"",description:A.description||"",sourceLabel:zi(A.source)}))}return r},w=r=>{if(!r)return null;let c=_(),y=c.find(A=>A.value.toLowerCase()===r.toLowerCase());if(y)return y;if(p){let A=Bn(r);if(A)return c.find(D=>D.group==="tier"&&D.value===A)||null}return null},I=r=>r?w(r)!==null:o,E=()=>{t.onChange?.(l,{isCustom:g||!!l&&!I(l),saveCustom:m})},H=()=>{M&&(M=!1,B="",x=-1,C&&(C.remove(),C=null),document.removeEventListener("mousedown",O,!0),document.removeEventListener("keydown",G,!0),window.removeEventListener("resize",X),Un===H&&(Un=null),K())},O=r=>{let c=r.target;c&&(e.contains(c)||C?.contains(c)||H())},G=r=>{M&&r.key==="Escape"&&(r.preventDefault(),r.stopPropagation(),H())},X=()=>{if(!C)return;let r=e.querySelector(".ms-trigger");if(!r)return;let c=r.getBoundingClientRect(),y=Math.max(c.width,280),A=Math.min(y,window.innerWidth-20),D=Math.max(10,Math.min(c.left,window.innerWidth-A-10)),v=window.innerHeight-c.bottom-12,R=c.top-12,P=v<220&&R>v,Q=Math.max(160,Math.min(340,P?R:v));C.style.width=`${A}px`,C.style.left=`${D}px`,P?(C.style.top="auto",C.style.bottom=`${window.innerHeight-c.top+4}px`):(C.style.bottom="auto",C.style.top=`${c.bottom+4}px`);let ee=C.querySelector(".ms-list");ee&&(ee.style.maxHeight=`${Math.max(120,Q-92)}px`)},b=(r,c=!1)=>{l=r,g=c,c||(m=!1),H(),K(),E(),c&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},W=async()=>{let r=$();if(!(!r||h)){h=!0,K(),M&&F();try{let c=await t.transport.refreshAdapterModels(r);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[c.adapterName||r]:c.models||[]}),t.onModelsRefreshed?.(c.adapterName||r,c.models||[]),T(`已刷新 ${r} 模型列表（${(c.models||[]).length} 个）`)}catch(c){T(`刷新模型失败：${c.message}`)}finally{h=!1,K(),M&&F()}}},U=()=>{let r=B.trim().toLowerCase(),c=[];o&&(!r||i.toLowerCase().includes(r)||"默认".includes(r)||"留空".includes(r))&&c.push({type:"empty"});for(let y of _())(!r||y.displayName.toLowerCase().includes(r)||y.value.toLowerCase().includes(r)||y.description.toLowerCase().includes(r)||y.sourceLabel.toLowerCase().includes(r))&&c.push({type:"entry",entry:y});return c},F=()=>{if(!C)return;let r=C.querySelector(".ms-list");if(!r)return;let c=U();if(c.length===0){r.innerHTML=`<div class="ms-empty">未找到匹配「${s(B)}」的模型${f?"，可在下方手动输入自定义 ID":""}</div>`;return}let y={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},A=[],D=0,v=null;for(let R of c){if(R.type==="empty"){let Y=!g&&l==="",ne=D===x;A.push(`
          <button type="button" class="ms-option${Y?" is-selected":""}${ne?" is-highlighted":""}" data-ms-idx="${D}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(i)}</span>
            </div>
            ${Y?'<span class="ms-check">✓</span>':""}
          </button>
        `),D++;continue}let{entry:P}=R;P.group!==v&&(v=P.group,A.push(`<div class="ms-group-label">${s(y[P.group])}</div>`));let Q=!g&&l.toLowerCase()===P.value.toLowerCase(),ee=D===x,N=P.tierKey?`<span class="ms-tier-tag tier-badge-${P.tierKey}">${s(P.tierKey.toUpperCase())}</span>`:"";A.push(`
        <button type="button" class="ms-option${Q?" is-selected":""}${ee?" is-highlighted":""}" data-ms-idx="${D}" data-ms-val="${s(P.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${N}
              <span class="ms-option-name">${s(P.displayName)}</span>
              ${P.subtitle?`<span class="ms-option-id mono">${s(P.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(P.sourceLabel)}</span>
            </div>
            ${P.description?`<div class="ms-option-desc">${s(P.description)}</div>`:""}
          </div>
          ${Q?'<span class="ms-check">✓</span>':""}
        </button>
      `),D++}r.innerHTML=A.join(""),r.querySelectorAll("[data-ms-val]").forEach(R=>{R.onclick=()=>{b(R.dataset.msVal??"",!1)}})},L=()=>{if(M){H();return}Un&&Un!==H&&Un(),Un=H,M=!0,B="",x=-1;let r=S(),c=!!r?.capabilities?.supportsDynamicModelSync,y=$();C=document.createElement("div"),C.className="ms-dropdown",C.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(r?.displayName||y||"")} 模型名称或 ID..." />
        ${c?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(r?.displayName||y)} 重新拉取模型列表">${be("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${f?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(C),F(),X(),K();let A=C.querySelector(".ms-search-input");A.oninput=()=>{B=A.value,x=0,F()},A.onkeydown=R=>{let P=U();if(R.key==="ArrowDown")R.preventDefault(),P.length>0&&(x=(x+1)%P.length,F(),C?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(R.key==="ArrowUp")R.preventDefault(),P.length>0&&(x=x<=0?P.length-1:x-1,F(),C?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(R.key==="Enter"){R.preventDefault();let Q=P[x>=0?x:0];Q?b(Q.type==="empty"?"":Q.entry.value,!1):f&&B.trim()&&b(B.trim(),!0)}};let D=C.querySelector(".ms-dropdown-refresh");D&&(D.onclick=()=>{W()});let v=C.querySelector(".ms-custom-trigger");v&&(v.onclick=()=>{let R=B.trim()||l;b(R,!0)}),window.setTimeout(()=>A.focus(),0),document.addEventListener("mousedown",O,!0),document.addEventListener("keydown",G,!0),window.addEventListener("resize",X)},K=()=>{let c=!!S()?.capabilities?.supportsDynamicModelSync,y=w(l),A="";g?A=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(l||"手动输入中...")}</span></span>`:l?y?A=`
        <span class="ms-trigger-text">
          ${y.tierKey?`<span class="ms-tier-tag tier-badge-${y.tierKey}">${s(y.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(y.displayName)}</span>
          ${y.subtitle?`<span class="ms-trigger-id mono">${s(y.subtitle)}</span>`:""}
        </span>
      `:A=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(l)}</span><span class="ms-option-source">自定义</span></span>`:A=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?i:d)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${M?" is-open":""}" aria-expanded="${M?"true":"false"}">
          ${A}
          <span class="ms-chevron">▾</span>
        </button>
        ${c?`<button type="button" class="btn btn-sm ms-refresh-btn${h?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${h?"disabled":""}>${be("refresh",13)}</button>`:""}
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
    `;let D=e.querySelector(".ms-trigger");D.onclick=()=>L();let v=e.querySelector(".ms-refresh-btn");v&&(v.onclick=()=>{W()});let R=e.querySelector(".ms-custom-input");R&&(R.oninput=()=>{l=R.value.trim(),E()});let P=e.querySelector(".ms-save-custom-cb");P&&(P.onchange=()=>{m=P.checked,E()});let Q=e.querySelector(".ms-back-picker-btn");Q&&(Q.onclick=()=>{g=!1,m=!1,K(),L()})};return K(),{getValue:()=>l.trim(),isCustomValue:()=>g||!!l.trim()&&!I(l.trim()),shouldSaveCustom:()=>g&&m,setState(r){r.boardState!==void 0&&(n=r.boardState),r.adapterName!==void 0&&(a=r.adapterName),r.includeTierOptions!==void 0&&(p=r.includeTierOptions),r.allowEmpty!==void 0&&(o=r.allowEmpty),r.value!==void 0&&(l=r.value,g=!1,m=!1),K(),M&&F()},destroy(){H(),e.innerHTML=""}}}function Va(e,t,n){let a=document.getElementById("batchEditModal"),l=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),i=document.getElementById("batchEditNotice"),p=document.getElementById("batchEditForm"),f=document.getElementById("bePriority"),u=document.getElementById("bePriorityHint"),d=document.getElementById("beMode"),g=document.getElementById("beWorkflowWrap"),m=document.getElementById("beWorkflowId"),h=document.getElementById("beWorkflowMeta"),M=document.getElementById("beClearWorkflow"),B=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),C=document.getElementById("beRequireWalkthrough"),$=document.getElementById("bePreset"),S=document.getElementById("beParentTask"),q=document.getElementById("beModelMode"),_=document.getElementById("beTierShortcutHost"),w=document.getElementById("beModelCustomWrap"),I=document.getElementById("beAdapter"),E=document.getElementById("beModelSelectorHost"),H=document.getElementById("beModelHint"),O=document.getElementById("beTagMode"),G=document.getElementById("beTagPickerWrap"),X=document.getElementById("beTagPicker"),b=document.getElementById("bePublishDraftsWrap"),W=document.getElementById("bePublishDrafts"),U=document.getElementById("bePublishDraftsLabel"),F=document.getElementById("beChangeSummary"),L=document.getElementById("submitBatchEditBtn"),K=null,r=[],c="keep",y=null,A=new Set,D=null,v=[],R=[],P=0,Q=()=>{let se=N();return se.length>0&&se.every(ie=>!!ie.workflowRunId)},ee=async se=>{try{let ue=N().some(Be=>Be.executionMode==="Workflow"||!!Be.workflowId),ce=d.value==="Workflow"||d.value===""&&ue;g.classList.toggle("hidden",!ce);let Ie=Q();if(d.disabled=Ie,m.disabled=Ie||M.checked,M.disabled=Ie||d.value==="Workflow",d.value==="Workflow"&&(M.checked=!1),!ce){h.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let Te=++P,Pe=se!==void 0?se||"":m.value;try{v=await dn(e,K?.activeRepositoryId)}catch{v=[]}if(Te!==P)return;m.innerHTML=ln(v,Pe,"— 保持各工单原样 —"),m.value=Pe;let ge=v.find(Be=>Be.canonicalRef===Pe);if(h.textContent=ge?[ge.description,ge.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!Pe||M.checked){R=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{R=await cn(e,Pe)}catch{R=[]}if(Te!==P)return;B.innerHTML=$n(R,{},Ie,"be"),me()}catch{}},N=()=>r.filter(se=>se.status!=="Done"&&se.status!=="Cancelled"),Y=(se,ie)=>{let ue=se?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",ie)},ne=()=>{if(q.value=c,w.classList.toggle("hidden",c!=="custom"),Y(q,c!=="keep"),K){let ie=Tt(K),ue=K.config?.defaultModel||"pro";c==="keep"?H.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":c==="default"?H.textContent=`将重置为跟随默认配置（当前：${ie} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:c==="tier"&&y?H.textContent=`将绑定至用户级 ${y.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:H.textContent="将统一设为下方指定的具体运行环境与模型。"}Tn(_,K,{adapterName:c==="custom"?I.value:"auto",model:c==="tier"?y||"":c==="custom"&&D?.getValue()||""},{onSelectTier:(ie,ue)=>{c="tier",y=ie,ue.isConfigured||T(`${ie.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),ne(),me()},onOpenTierConfig:n?()=>n():void 0});let se=_.querySelector(".tier-shortcut-bar");if(se){let ie=document.createElement("button");ie.type="button",ie.className=`btn btn-xs${c==="keep"?" btn-primary":""}`,ie.textContent=c==="keep"?"✓ 保持原样":"保持原样",ie.onclick=()=>{c="keep",y=null,ne(),me()},se.prepend(ie);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${c==="default"?" btn-primary":""}`,ue.textContent=c==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{c="default",y=null,ne(),me()},se.appendChild(ue)}},z=(se,ie)=>{if(!K)return;let ue=K.modelsByAdapter?.[se]||[],ce=ie||ue[0]?.modelId||"";D?D.setState({boardState:K,adapterName:se,value:ce}):D=Ut(E,{transport:e,boardState:K,adapterName:se,value:ce,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{me()}})},oe=()=>{let se=O.value;if(G.classList.toggle("hidden",!se),Y(O,!!se),!se||!K)return;let ie=tn(K.snapshot?.tags||[]);if(ie.length===0){X.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}X.innerHTML=ie.map(({tag:ue,depth:ce})=>{let Ie=A.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ce*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${Ie} />
          <span class="color-dot" style="background:${s(ue.color)};"></span>
          <span>${s(ue.name)}</span>
        </label>
      `}).join(""),X.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let ce=Number(ue.value);ue.checked?A.add(ce):A.delete(ce),me()}})},ve=()=>{let ie={taskIds:N().map(Te=>Te.id)},ue=[],ce=f.value.trim();if(ce!==""&&(ie.priority=Number(ce),ue.push(`优先级 → P${ce}`)),Y(f,ce!==""),d.value){ie.executionMode=d.value;let Te=d.value==="PlanOnly"?"仅制定方案":d.value==="Workflow"?"工作流编排":"自动开发";ue.push(`执行模式 → ${Te}`)}if(Y(d,!!d.value),M.checked&&!M.disabled)ie.clearWorkflowId=!0,ie.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(m.value&&!g.classList.contains("hidden")&&(ie.workflowId=m.value,ue.push(`工作流 → ${m.value}`),!Q())){let Te=Sn(Vt(B));Te&&(ie.workflowInputs=Te,ue.push(`工作流参数 (${Object.keys(Te).length} 项)`))}if(Y(m,!!(m.value||M.checked)),x.value&&(ie.autoMerge=x.value==="true",ue.push(`交付方式 → ${ie.autoMerge?"验证合入主干":"仅保留分支"}`)),Y(x,!!x.value),C.value&&(ie.requireWalkthrough=C.value==="true",ue.push(`Walkthrough → ${ie.requireWalkthrough?"必须提交":"不强制"}`)),Y(C,!!C.value),c==="default")ie.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(c==="tier"&&y)ie.adapterName="auto",ie.model=y,ue.push(`模型 → ${y.toUpperCase()} 档位`);else if(c==="custom"){let Te=D?.getValue()?.trim()||"";I.value&&Te&&(ie.adapterName=I.value,ie.model=Te,ue.push(`模型 → ${I.value} / ${Te}`))}$.value&&(ie.verifyPreset=$.value,ue.push(`验证预设 → ${$.value}`)),Y($,!!$.value),S.value==="__clear__"?(ie.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):S.value&&(ie.parentTaskId=Number(S.value),ue.push(`所属父工单 → #${S.value}`)),Y(S,!!S.value);let Ie=O.value;return Ie==="replace"?(ie.tagIds=[...A],ue.push(`标签覆盖 (${A.size} 项)`)):Ie==="add"&&A.size>0?(ie.addTagIds=[...A],ue.push(`追加标签 (+${A.size})`)):Ie==="remove"&&A.size>0&&(ie.removeTagIds=[...A],ue.push(`移除标签 (-${A.size})`)),W.checked&&!b.classList.contains("hidden")&&(ie.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:ie,labels:ue}},me=()=>{let se=N(),{labels:ie}=ve();if(se.length===0){F.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",L.disabled=!0;return}if(ie.length===0){F.textContent=`尚未改动任何字段（共 ${se.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,L.disabled=!0;return}F.textContent=`将更新 ${se.length} 条工单的 ${ie.length} 项改动：${ie.join(" · ")}（其余字段维持各工单原样）。`,L.disabled=!1};f.oninput=me,d.onchange=()=>{ee(),me()},m.onchange=()=>{ee(m.value),me()},M.onchange=()=>{ee(),me()},B.oninput=me,x.onchange=me,C.onchange=me,$.onchange=me,S.onchange=me,W.onchange=me,q.onchange=()=>{let se=q.value;if(c=se,se==="tier"&&!y?y="pro":se!=="tier"&&(y=null),se==="custom"&&K){let ie=I.value||Tt(K),ue=K.modelsByAdapter?.[ie]||[];z(ie,D?.getValue()||ue[0]?.modelId||K.config?.defaultModel||"pro")}ne(),me()},I.onchange=()=>{let se=I.value,ie=D?.getValue()||"",ue=K?.modelsByAdapter?.[se]||[],ce=ue.some(Ie=>Ie.modelId.toLowerCase()===ie.toLowerCase());z(se,ce?ie:ue[0]?.modelId||ie),me()},O.onchange=()=>{oe(),me()};let Z=(se,ie)=>{K=se,r=[...ie],c="keep",y=null,A=new Set;let ue=N(),ce=r.length-ue.length,Ie=ue.filter(De=>De.status==="Draft").length,Te=ue.filter(De=>!!De.workflowRunId).length;l.textContent=`批量编辑工单（已选 ${r.length} 条）`;let Pe=r.slice(0,12).map(De=>`#${De.id}`).join("、");o.textContent=`${Pe}${r.length>12?` 等共 ${r.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let ge=[];ce>0&&ge.push(`包含 ${ce} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),Te>0&&ge.push(`其中 ${Te} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),ge.length>0?(i.textContent=`提示：${ge.join(" ")}`,i.classList.remove("hidden")):i.classList.add("hidden"),p.reset(),f.value="";let Be=[...new Set(ue.map(De=>De.priority))];Be.length===1?u.textContent=`当前一致：P${Be[0]}（留空保持原样）`:Be.length>1?u.textContent=`当前混合：P${Math.min(...Be)} ~ P${Math.max(...Be)}（留空保持各自原样）`:u.textContent="留空保持各工单原样",d.value="",m.innerHTML='<option value="">— 保持各工单原样 —</option>',m.value="",M.checked=!1,R=[],x.value="",C.value="",I.innerHTML=(se.adapters||[]).map(De=>`<option value="${s(De.name)}">${s(De.displayName||De.name)} (${De.isAvailable?"就绪":"未连"})</option>`).join(""),I.value=Tt(se);let Me=[...new Set(["default",...se.config?.verifyPresets||[],"skip"])];$.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Me.map(De=>`<option value="${s(De)}">${De==="default"?"默认验证":De==="skip"?"跳过验证":s(De)}</option>`)].join(""),$.value="";let lt=new Set(r.map(De=>De.id)),mt=(se.snapshot?.tasks||[]).filter(De=>!De.isArchived&&!lt.has(De.id)&&De.status!=="Cancelled");S.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...mt.map(De=>`<option value="${De.id}">#${De.id} [${s(Pt[De.status]||De.status)}] ${s(De.title)}</option>`)].join(""),S.value="",O.value="",G.classList.add("hidden"),Ie>0?(b.classList.remove("hidden"),W.checked=!1,U.textContent=`同时发布其中 ${Ie} 条草稿工单进入调度`):(b.classList.add("hidden"),W.checked=!1),ne(),ee(""),me(),Ge("batchEditModal")},ye=()=>{D?.destroy(),D=null,r=[],Ne("batchEditModal")};return Je({id:"batchEditModal",onClose:ye}),document.getElementById("closeBatchEditModalBtn").onclick=ye,document.getElementById("cancelBatchEditBtn").onclick=ye,p.addEventListener("submit",se=>{se.preventDefault(),(async()=>{try{let{payload:ie,labels:ue}=ve();if(ie.taskIds.length===0){T("没有可编辑的未终结工单");return}if(ue.length===0){T("请至少修改一个字段后再保存");return}if(c==="custom"){let Ie=!!D?.isCustomValue(),Te=!!D?.shouldSaveCustom();Ie&&Te&&ie.adapterName&&ie.model&&await e.saveModel(ie.adapterName,ie.model,ie.model,"批量编辑时保存的自定义模型")}L.disabled=!0,L.textContent="正在应用...";let ce=await e.batchUpdateTasks(ie);if(ce.failedTasks&&ce.failedTasks.length>0){let Ie=ce.failedTasks[0];T(`${ce.message}（例如 #${Ie.taskId}：${Ie.error}）`)}else T(ce.message||`已批量更新 ${ce.updatedCount} 条工单`);ye(),await t(ce.updatedCount>0)}catch(ie){T(`批量修改失败：${ie.message}`)}finally{L.disabled=!1,L.textContent="应用批量修改"}})()}),{open:Z,refresh:se=>{K=se,a.classList.contains("hidden")||(D?.setState({boardState:se}),ne())},close:ye}}function za(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function Ka(e,t){if(e.length<=1)return{nodes:e.map(I=>({task:I,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(I.dependencyIds||[]).filter(E=>E!==I.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(I=>I.id)),a=new Map(e.map(I=>[I.id,I])),l=new Map,o=new Map,i=new Map,p=new Map,f=new Map;for(let I of e)l.set(I.id,[]),o.set(I.id,[]),i.set(I.id,[]),p.set(I.id,0),f.set(I.id,[]);let u=new Map,d=(I,E)=>{let H=u.get(I);if(H)return H;if(E.has(I))return new Set;E.add(I);let O=new Set,G=t?.get(I);if(G)for(let X of G.dependencyIds||[])if(n.has(X))O.add(X);else for(let b of d(X,E))O.add(b);return E.delete(I),u.set(I,O),O},g=!1;for(let I of e){let E=new Set,H=l.get(I.id),O=o.get(I.id),G=i.get(I.id);for(let X of I.dependencyIds||[])if(X!==I.id){if(n.has(X))H.includes(X)||H.push(X),E.add(X);else if(G.includes(X)||G.push(X),t){let b=d(X,new Set);for(let W of b)W!==I.id&&!H.includes(W)&&!O.includes(W)&&(O.push(W),E.add(W))}}for(let X of E)g=!0,f.get(X).push(I.id),p.set(I.id,(p.get(I.id)||0)+1)}let m=new Map,h=[];for(let I of e)m.set(I.id,0),(p.get(I.id)||0)===0&&h.push(I);let M=()=>{h.sort((I,E)=>(m.get(I.id)||0)-(m.get(E.id)||0)||za(I,E))};M();let B=[];for(;h.length>0;){let I=h.shift();B.push(I.id);let E=m.get(I.id)||0,H=!1;for(let O of f.get(I.id)||[]){let G=Math.max(m.get(O)||0,E+1);m.set(O,G);let X=(p.get(O)||0)-1;p.set(O,X),X===0&&(h.push(a.get(O)),H=!0)}H&&M()}let x=new Set(B),C=B.reduce((I,E)=>Math.max(I,m.get(E)||0),0),$=e.filter(I=>!x.has(I.id)),S=$.length>0;S&&$.sort((I,E)=>(p.get(I.id)||0)-(p.get(E.id)||0)||za(I,E));let q=[];for(let I of B)q.push({task:a.get(I),waveIndex:m.get(I)||0,inSiblingDeps:l.get(I)||[],indirectSiblingDeps:o.get(I)||[],externalDeps:i.get(I)||[],inCycle:!1});let _=B.length>0?C+1:0;for(let I of $)q.push({task:I,waveIndex:_,inSiblingDeps:l.get(I.id)||[],indirectSiblingDeps:o.get(I.id)||[],externalDeps:i.get(I.id)||[],inCycle:!0});let w=q.length>0?Math.max(...q.map(I=>I.waveIndex))+1:0;return{nodes:q,waveCount:w,hasInternalDeps:g,hasCycle:S}}var Ki=25*1024*1024;function ls(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Ya(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function Ga(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),l=Gi(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${l}`,{type:e.type||"application/octet-stream"})}function Gi(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function _n(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let l=a.getAsFile();l&&l.size>0&&t.push(Ga(l))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Ga(a))}return t}function Qi(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function ds(e,t,n){let a=[],l=n?.maxCount??50,o=n?.currentCount??0;for(let i of e){if(o>=l){T(`最多可附带 ${l} 个附件，已忽略超出部分`,{isError:!0});break}if(i.size<=0){T(`已跳过空文件：${i.name}`,{isError:!0});continue}if(i.size>Ki){T(`文件 ${i.name} 超过 25 MB 上限`,{isError:!0});continue}let p=await t.uploadAttachment(i,{taskId:n?.taskId});a.push(p),o++}return a}function pa(e,t,n){if(!e||e.length===0)return"";let a=e.filter(u=>u.isImage),l=e.filter(u=>!u.isImage),o=!!n?.canDelete,i=n?.compact?"att-gallery-compact":"",p=a.length>0?`
      <div class="att-image-grid ${i}">
        ${a.map(u=>{let d=t.getCachedAttachmentPreviewUrl(u),g=d?`src="${s(d)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(u.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(u.id)}" title="点击放大预览 ${s(u.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(u.id)}" ${g} alt="${s(u.fileName)}" loading="lazy" />
                ${d?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(u.fileName)} (${ls(u.sizeBytes)})">${s(u.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(u.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(u.id)}" title="下载原图">⬇</button>
                  ${o?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(u.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",f=l.length>0?`
      <div class="att-file-list">
        ${l.map(u=>`
          <div class="att-file-row" data-att-id="${s(u.id)}">
            <span class="att-file-icon">${Ya(u)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(u.fileName)}">${s(u.fileName)}</span>
              <span class="att-size">${ls(u.sizeBytes)} · ${s(u.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(u.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(u.id)}" title="下载文件">下载</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(u.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${p}${f}</div>`}function Es(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,l=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Ya(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${ls(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${l}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${ls(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Yi(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(l=>[l.id,l]));e.querySelectorAll("img[data-att-img-id]").forEach(l=>{let o=l.dataset.attImgId;if(!o)return;let i=a.get(o);if(!i||!i.isImage)return;let p=n.getCachedAttachmentPreviewUrl(i);if(p){l.getAttribute("src")!==p&&(l.src=p),l.parentElement?.querySelector(".att-img-loading")?.remove();return}l.dataset.loading!=="1"&&(l.dataset.loading="1",n.getAttachmentPreviewUrl(i).then(f=>{l.src=f,l.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let f=l.parentElement?.querySelector(".att-img-loading");f&&(f.textContent="预览失败")}))})}function Vn(e,t,n,a){let l=new Map(t.map(o=>[o.id,o]));Yi(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let p=l.get(o.dataset.attPreview||"");p&&(p.isImage?cs(p,n):n.downloadAttachment(p).catch(f=>T(`下载失败：${f.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let p=l.get(o.dataset.attCopyPath||"");p&&xt(p.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let p=l.get(o.dataset.attDownload||"");p&&n.downloadAttachment(p).catch(f=>T(`下载失败：${f.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let p=l.get(o.dataset.attDelete||"");p&&Promise.resolve(a.onDelete(p)).catch(f=>T(`删除失败：${f.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=i=>{i.stopPropagation();let p=l.get(o.dataset.attRemovePending||"");p&&Promise.resolve(a.onRemovePending(p)).catch(f=>T(`移除失败：${f.message}`))}})}var Qa=!1;function cs(e,t,n){let a=document.getElementById("imageLightbox"),l=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),i=document.getElementById("lightboxPath"),p=document.getElementById("lightboxCopyPathBtn"),f=document.getElementById("lightboxDownloadBtn"),u=document.getElementById("closeLightboxBtn");if(!a||!l||!o||!i)return;o.textContent=`${e.fileName} (${ls(e.sizeBytes)})`,i.textContent=e.storagePath,l.alt=e.fileName;let d=n||t.getCachedAttachmentPreviewUrl(e);d?l.src=d:(l.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(m=>{l.src=m}).catch(m=>{T(`加载图片预览失败：${m.message}`)}));let g=()=>{Ne("imageLightbox")};Qa||(Qa=!0,Je({id:"imageLightbox",onClose:g})),u&&(u.onclick=g),p&&(p.onclick=()=>xt(e.storagePath,"已复制图片本地路径")),f&&(f.onclick=()=>{t.downloadAttachment(e).catch(m=>T(`下载失败：${m.message}`))}),Ge("imageLightbox")}function xn(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let l=Qi(a.dataTransfer);l.length>0&&t(l)}}function Cs(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,l=0;for(let p of e)p.status==="Done"?t++:p.status==="Cancelled"?n++:p.status==="Failed"?a++:l++;let o=e.length-n,i=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:l,failedCount:a,completionPercent:i}}function Ls(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,l=e.failedCount>0,o=a?"subtask-progress-fill is-done":l?"subtask-progress-fill is-warn":"subtask-progress-fill",i=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&i.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&i.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&i.push(`已撤销 ${e.cancelledCount}`);let p=i.join(" · "),f=l?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",u=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(p)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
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
          <div class="${o}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(p)}">
      <div class="subtask-progress-head">
        <span>子单 ${s(u)} ${f}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${o}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Ja(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Xa(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Za(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function eo(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let l=a/n*100,o=1/n*100,p=t.find(u=>u.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&p>0&&e.currentStepStartedAtUtc){let u=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),d=Math.min(.95,Math.max(.08,u/p));return{pct:Math.min(97,Math.max(5,Math.round(l+o*d))),basePct:l,spanPct:o,currentStepEstMs:p}}let f=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(f/n*100))),basePct:l,spanPct:o,currentStepEstMs:p}}function us(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return gt(Math.max(0,(a-n)/1e3))}function Ji(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",l=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",o=t.actualDurationMs?` ${ut(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ut(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(l)}${s(o)}</span>`}).join("")}
    </div>
  `}function As(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),l=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(d,g)=>`<span class="merge-stage-seg ${g+1<l?"is-done":g+1===l?"is-active":""}"></span>`).join(""),i=us(e.startedAtUtc),p=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ut(e.estimatedRemainingMs)}`:"",f=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",u=n&&n.status==="Running"?ps(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${l}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(p)}">${s(i)}${s(p)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${f}
      </div>
      ${u}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",l=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${ut(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${l}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function ps(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let l=Za(e);if(e.status==="Running"){let o=eo(e),i=e.totalStepCount||e.plannedSteps?.length||0,p=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,i)),f=i>0?`${p}/${i}`:"执行中",d=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,g=e.startedAtUtc||"",m=e.estimatedTotalMs||0,h=us(g),M=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ut(e.estimatedRemainingMs)}`:"",B=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${l} ${f}
当前命令：${e.currentStepCommand||d}`)}">
        <div class="test-progress-head">
          <span>${s(l)} · <strong>${s(d)}</strong> (${s(f)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(g)}"
            data-live-est-ms="${m>0?m:""}">${s(h)}${s(M)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${B}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Ji(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",i=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${ut(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${l}排队 ${o}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(l)}排队 <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(i)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" · 合并可复用":"",i=us(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${s(e.summary||"托管测试已通过")}">
        <div class="test-progress-head">
          <span>✓ ${s(l)}通过${s(o)}</span>
          <span class="test-progress-meta">${i?s(i):""}</span>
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
    `:""}function to(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),l=Array.from({length:n},(p,f)=>`<span class="merge-stage-seg ${f+1<a?"is-done":f+1===a?"is-active":""}"></span>`).join(""),o=us(e.startedAtUtc),i=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ut(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>🔀 实时合并进度（阶段 ${a}/${n}）</h3>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(i)}">${s(o)}${s(i)}</span>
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${ut(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function no(e){if(!e)return"";let t=Za(e),n=eo(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,l=e.completedStepCount||0,o=us(e.startedAtUtc,e.completedAtUtc),i=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",p=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",f=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,u=f?`
      <div class="test-step-list">
        ${f.map(g=>{let m=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",h=g.status==="Succeeded"?"✓":g.status==="Running"?"⟳":g.status==="Failed"?"✕":"○",M="";if(g.actualDurationMs)M=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` · exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let B=g.estimatedDurationMs?` / 预计 ~${ut(g.estimatedDurationMs)}`:"";M=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(B)}">进行中${s(B)}</span>`}else g.estimatedDurationMs?M=`预计 ~${ut(g.estimatedDurationMs)}`:M=g.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${m}" title="${s(g.command)}">
              <span>${h} [${g.index}] <strong>${s(g.shortLabel)}</strong> <span class="text-faint mono">${s(g.command)}</span></span>
              <span class="test-progress-meta">${M}</span>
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
      `:"",d=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${ut(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${ut(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}进度（${s(i)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${o?` · ${s(o)}`:""}${s(d)}</span>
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
  `}function Qt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function zn(e){return e==="$escalate"||e==="$fail"}function Rs(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function so(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function ao(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function oo(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],l=new Set(a.map($=>$.id)),o=new Set((e.exits||[]).map($=>$.trim()).filter(Boolean)),i=new Map,p=new Map;for(let $ of t){if(!$.stepId)continue;let S=$.stepId.split("/")[0];$.isWarning?p.set(S,(p.get(S)||0)+1):i.set(S,(i.get(S)||0)+1)}let f=[],u=[],d=0,g=($,S,q,_,w,I,E,H=!1)=>{let O=(q||"").trim();if(!O)return;if(zn(O)){$.escapeBadges.push({label:_==="onMaxIterations"?`超限→${O}`:`${Rs(_,w,E)||_}→${O}`,target:O,kind:O==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&o.has(O)&&!l.has(O)){$.escapeBadges.push({label:`出口:${O}`,target:O,kind:"max_iter"});return}if(_==="onMaxIterations"){$.escapeBadges.push({label:`超限→${O}`,target:O,kind:"max_iter"});return}if(!l.has(O))return;let{isHappy:G,isFail:X}=so(_,I);u.push({id:`e_${d++}_${S}_${O}`,from:S,to:O,kind:_,label:Rs(_,w,E),branchName:w||null,exitName:E||null,isHappy:G,isFail:X,isLoopEdge:!1,maxIterations:$.maxIterations,startsNewRound:H})};for(let $ of a){let S=Qt($.kind),q=($.mode||"").trim().toLowerCase(),_=S==="parallel"?($.parallelBranches||[]).map(I=>({id:I.id,compiledId:`${$.id}/${I.id}`,title:I.title||null,model:I.model||e.defaults?.model||null,adapter:I.adapter||e.defaults?.adapter||null,when:I.when||null})):void 0,w={id:$.id,label:$.title?.trim()||$.id,kind:S,isEntry:$.id===e.entry,isTerminal:S==="deliver",model:$.model||e.defaults?.model||null,workspace:$.workspace||e.defaults?.workspace||null,session:$.session||e.defaults?.session||null,skills:($.skills&&$.skills.length>0?$.skills:e.defaults?.skills)||[],exitCheckCount:ao($),verifyMode:S==="verify"?$.verifyMode||q||"test_queue":null,deliverMode:S==="deliver"?$.deliverMode||q||"auto":null,publishMode:S==="publish"?$.publishMode||q||"push_branch":null,targetBranch:$.targetBranch||null,when:$.when||null,uses:$.uses||null,joinMode:S==="parallel"?$.joinMode||"all":null,parallelBranches:_,parallelBranchIds:_?.map(I=>I.compiledId),checkpoint:$.checkpoint&&$.checkpoint.toLowerCase()!=="none"?$.checkpoint:null,includeDiff:$.includeDiff&&$.includeDiff.toLowerCase()!=="none"?$.includeDiff:null,resourceLock:$.resourceLock?.trim()||null,maxIterations:$.maxIterations??null,onMaxIterations:$.onMaxIterations||null,escapeBadges:[],danglingEdges:n[$.id]||[],errorCount:i.get($.id)||0,warningCount:p.get($.id)||0};if($.onMaxIterations&&g(w,$.id,$.onMaxIterations,"onMaxIterations"),S==="agent"||S==="parallel")g(w,$.id,$.next,"next");else if(S==="approval")g(w,$.id,$.onApprove,"onApprove"),g(w,$.id,$.onReject,"onReject");else if(S==="verify"||S==="publish")g(w,$.id,$.onPass,"onPass"),g(w,$.id,$.onFail,"onFail");else if(S==="decision")for(let I of $.branches||[])g(w,$.id,I.target,"decisionBranch",I.name,I.role,null,!!I.startsNewRound);else if(S==="deliver")g(w,$.id,$.onMergeFail,"onMergeFail");else if(S==="subflow"){for(let[I,E]of Object.entries($.exits||{}))g(w,$.id,E,"subflowExit",null,I==="fail"?"fail":"pass",I);$.next&&Object.keys($.exits||{}).length===0&&g(w,$.id,$.next,"next")}f.push(w)}let m=new Map;for(let $ of u){let S=m.get($.from)||[];S.push($),m.set($.from,S)}for(let $ of m.values())$.sort((S,q)=>S.isHappy===q.isHappy?0:S.isHappy?-1:1);let h=new Set,M=new Set,B=[],x=new Map,C=$=>{h.add($),M.add($),B.push($);for(let S of m.get($)||[])if(M.has(S.to)){S.isLoopEdge=!0,S.isBoundedLoopEdge=!!S.maxIterations;let q=B.indexOf(S.to);if(q>=0){let _=new Set(B.slice(q));for(let w of _){let I=x.get(w)||new Set;for(let E of _)I.add(E);x.set(w,I)}}}else h.has(S.to)||C(S.to);B.pop(),M.delete($)};e.entry&&l.has(e.entry)&&C(e.entry);for(let $ of f)h.has($.id)||C($.id);return{entryId:e.entry||f[0]?.id||"",nodes:f,edges:u,subflowDomains:[],loopCycleMap:x}}function En(e,t,n=[]){let a=new Map;for(let m of t?.steps||[])a.set(m.id,m);let l=new Map;for(let m of e.subflowDomains||[])l.set(m.domainId,m);let o=new Map,i=new Map;for(let m of n)m.stepId&&(m.isWarning?i.set(m.stepId,(i.get(m.stepId)||0)+1):o.set(m.stepId,(o.get(m.stepId)||0)+1));let p=new Map,f=[];for(let m of e.nodes||[]){let h=a.get(m.id)||(m.localStepId?a.get(m.localStepId):void 0),M=Qt(m.kind),B=m.subflowDomainId?l.get(m.subflowDomainId):void 0,x=new Map((h?.parallelBranches||[]).map(q=>[q.id,q])),C=m.parallelBranchIds&&m.parallelBranchIds.length>0?m.parallelBranchIds:(h?.parallelBranches||[]).map(q=>`${m.id}/${q.id}`),$=M==="parallel"?C.map(q=>{let _=q.includes("/")?q.slice(q.lastIndexOf("/")+1):q,w=x.get(_);return{id:_,compiledId:q,title:w?.title||null,model:w?.model||t?.defaults?.model||null,adapter:w?.adapter||t?.defaults?.adapter||null,when:w?.when||null}}):void 0,S={id:m.id,label:m.title||m.label||m.localStepId||m.id,kind:M,isEntry:m.isEntry||m.id===e.entryStepId,isTerminal:m.isTerminal||M==="deliver",model:h?.model||t?.defaults?.model||null,workspace:m.workspace||h?.workspace||null,session:m.session||h?.session||null,skills:h?.skills||[],exitCheckCount:ao(h),verifyMode:m.verifyMode||null,deliverMode:m.deliverMode||null,publishMode:m.publishMode||null,targetBranch:h?.targetBranch||null,when:m.when||h?.when||null,joinMode:M==="parallel"?m.joinMode||h?.joinMode||"all":null,parallelBranches:$,parallelBranchIds:M==="parallel"?C:void 0,checkpoint:m.checkpoint||(h?.checkpoint&&h.checkpoint.toLowerCase()!=="none"?h.checkpoint:null),includeDiff:m.includeDiff||(h?.includeDiff&&h.includeDiff.toLowerCase()!=="none"?h.includeDiff:null),resourceLock:m.resourceLock||h?.resourceLock||null,maxIterations:m.maxIterations??null,onMaxIterations:m.onMaxIterations||null,subflowDomainId:m.subflowDomainId||null,subflowRef:B?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:o.get(m.id)||0,warningCount:i.get(m.id)||0};f.push(S),p.set(S.id,S)}let u=[],d=0;for(let m of e.edges||[]){let h=p.get(m.fromStepId);if(!h)continue;let M=(m.kind||"").toLowerCase();if(M==="onmaxiterations"||M==="onbudgetexceeded"||zn(m.toStepId)){let C=m.toStepId,$=M==="onmaxiterations"?`超限→${C}`:M==="onbudgetexceeded"?`超预算→${C}`:`${Rs(m.kind,m.branchName,m.sourceSubflowExit)||m.kind}→${C}`;h.escapeBadges.some(S=>S.label===$)||h.escapeBadges.push({label:$,target:C,kind:C==="$escalate"?"escalate":C==="$fail"?"fail":"max_iter"});continue}if(!p.has(m.toStepId))continue;let{isHappy:B,isFail:x}=so(m.kind,m.decisionRole);u.push({id:`pe_${d++}_${m.fromStepId}_${m.toStepId}`,from:m.fromStepId,to:m.toStepId,kind:m.kind,label:Rs(m.kind,m.branchName,m.sourceSubflowExit),branchName:m.branchName||null,exitName:m.sourceSubflowExit||null,isHappy:B,isFail:x,isLoopEdge:!!m.isLoopEdge,isBoundedLoopEdge:!!m.isBoundedLoopEdge,maxIterations:m.maxIterations??h.maxIterations,startsNewRound:!!m.startsNewRound})}let g=new Map;for(let m of e.loopBoundaries||[]){let h=new Set(m.cycleStepIds||[m.stepId]);for(let M of h){let B=g.get(M)||new Set;for(let x of h)B.add(x);g.set(M,B)}}return{entryId:e.entryStepId||f[0]?.id||"",nodes:f,edges:u,subflowDomains:e.subflowDomains||[],loopCycleMap:g}}function Xi(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let a=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);a>0&&(t+=a*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function io(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,l=t==="TD"?42:34,o=36,i=36,p=e.nodes;if(p.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let f=e.edges.filter(P=>!P.isLoopEdge&&P.from!==P.to),u=e.edges.filter(P=>P.isLoopEdge||P.from===P.to),d=new Map,g=new Map;for(let P of p)d.set(P.id,[]),g.set(P.id,[]);for(let P of f)d.get(P.from)?.push(P),g.get(P.to)?.push(P);let m=new Map;for(let P of p)m.set(P.id,(g.get(P.id)||[]).length);let h=new Map,M=[];e.entryId&&m.get(e.entryId)===0&&(M.push(e.entryId),h.set(e.entryId,0));for(let P of p)P.id!==e.entryId&&(m.get(P.id)||0)===0&&(M.push(P.id),h.set(P.id,0));if(M.length===0){let P=e.entryId||p[0].id;M.push(P),h.set(P,0)}let B=new Set,x=0;for(;x<M.length;){let P=M[x++];if(B.has(P))continue;B.add(P);let Q=h.get(P)??0;for(let ee of d.get(P)||[]){let N=h.get(ee.to)??-1;Q+1>N&&h.set(ee.to,Q+1);let Y=(m.get(ee.to)||1)-1;m.set(ee.to,Y),Y<=0&&!B.has(ee.to)&&M.push(ee.to)}}for(let P of p)if(!h.has(P.id)){let Q=(g.get(P.id)||[]).map(ee=>h.get(ee.from)).filter(ee=>ee!==void 0);h.set(P.id,Q.length>0?Math.max(...Q)+1:0)}let C=new Set,$=e.entryId||p[0].id;for(;$&&!C.has($);){C.add($);let P=d.get($)||[];$=(P.find(ee=>ee.isHappy)||P[0])?.to}let S=Math.max(0,...h.values()),q=Array.from({length:S+1},()=>[]);for(let P of p)q[h.get(P.id)??0].push(P);let _=new Map;for(let P=0;P<=S;P++){let Q=q[P];Q.sort((ee,N)=>{let Y=C.has(ee.id)?0:1,ne=C.has(N.id)?0:1;if(Y!==ne)return Y-ne;let z=ve=>{let me=(g.get(ve)||[]).map(Z=>_.get(Z.from)).filter(Z=>Z!==void 0);return me.length?me.reduce((Z,ye)=>Z+ye,0)/me.length:99},oe=z(ee.id)-z(N.id);return Math.abs(oe)>.01?oe:ee.id.localeCompare(N.id)}),Q.forEach((ee,N)=>_.set(ee.id,N))}let w=new Map;for(let P of p)w.set(P.id,Xi(P));let I=q.map(P=>P.reduce((Q,ee)=>Math.max(Q,t==="TD"?w.get(ee.id)||88:n),88)),E=[],H=t==="TD"?i:o;for(let P=0;P<=S;P++)E.push(H),H+=I[P]+a;let O=Math.max(1,...q.map(P=>P.length)),G=Array.from({length:O},()=>t==="TD"?n:96);if(t==="LR")for(let P of p){let Q=_.get(P.id)||0;G[Q]=Math.max(G[Q],w.get(P.id)||92)}let X=[],b=t==="TD"?o:i;for(let P=0;P<O;P++)X.push(b),b+=G[P]+l;let W=[],U=new Map;for(let P of p){let Q=h.get(P.id)??0,ee=_.get(P.id)??0,N=w.get(P.id)||88,Y=t==="TD"?X[ee]:E[Q],ne=t==="TD"?E[Q]:X[ee],z={...P,x:Y,y:ne,w:n,h:N,layer:Q,lane:ee};W.push(z),U.set(z.id,z)}let F=[];for(let P of e.subflowDomains){let Q=P.stepIds.map(z=>U.get(z)).filter(z=>!!z);if(Q.length===0)continue;let ee=Math.min(...Q.map(z=>z.x))-14,N=Math.min(...Q.map(z=>z.y))-26,Y=Math.max(...Q.map(z=>z.x+z.w))+14,ne=Math.max(...Q.map(z=>z.y+z.h))+14;F.push({domainId:P.domainId,subflowRef:P.subflowRef,x:ee,y:N,w:Y-ee,h:ne-N})}let L=[],K=new Map;for(let P of f){let Q=K.get(P.from)||[];Q.push(P),K.set(P.from,Q)}for(let P of f){let Q=U.get(P.from),ee=U.get(P.to);if(!Q||!ee)continue;let N=K.get(P.from)||[P],Y=N.indexOf(P),ne=N.length>1?(Y-(N.length-1)/2)*20:0;if(t==="TD"){let z=Q.x+Q.w/2+ne,oe=Q.y+Q.h,ve=ee.x+ee.w/2,me=ee.y,Z=Math.max(28,Math.abs(me-oe)*.48),ye=`M ${z} ${oe} C ${z} ${oe+Z}, ${ve} ${me-Z}, ${ve} ${me}`;L.push({...P,path:ye,labelX:(z+ve)/2+(Math.abs(z-ve)<12?0:ve>z?8:-8),labelY:(oe+me)/2})}else{let z=Q.x+Q.w,oe=Q.y+Q.h/2+ne*.7,ve=ee.x,me=ee.y+ee.h/2,Z=Math.max(28,Math.abs(ve-z)*.48),ye=`M ${z} ${oe} C ${z+Z} ${oe}, ${ve-Z} ${me}, ${ve} ${me}`;L.push({...P,path:ye,labelX:(z+ve)/2,labelY:(oe+me)/2-8})}}let r=Math.max(...W.map(P=>P.x+P.w)),c=Math.max(...W.map(P=>P.y+P.h)),y=[],A=[...u].sort((P,Q)=>{let ee=U.get(P.from),N=U.get(P.to),Y=U.get(Q.from),ne=U.get(Q.to),z=ee&&N?Math.abs(ee.layer-N.layer):0,oe=Y&&ne?Math.abs(Y.layer-ne.layer):0;return z-oe}),D=t==="TD"?r:c;for(let P of A){let Q=U.get(P.from),ee=U.get(P.to);if(!Q||!ee)continue;let N=Math.min(Q.layer,ee.layer),Y=Math.max(Q.layer,ee.layer),ne=0;for(;ne<y.length&&y[ne].some(([oe,ve])=>!(Y<oe||N>ve));)ne++;if(y[ne]||(y[ne]=[]),y[ne].push([N,Y]),t==="TD"){let z=r+36+ne*34;D=Math.max(D,z+34);let oe=Q.x+Q.w,ve=Q.y+Q.h*.62,me=ee.x+ee.w,Z=ee.y+ee.h*.36,ye=Z<ve?-1:1,V=Math.min(12,Math.abs(Z-ve)/2),se=ve===Z?`M ${oe} ${ve} C ${z} ${ve-28}, ${z} ${Z+28}, ${me} ${Z}`:`M ${oe} ${ve} L ${z-V} ${ve} Q ${z} ${ve} ${z} ${ve+ye*V} L ${z} ${Z-ye*V} Q ${z} ${Z} ${z-V} ${Z} L ${me} ${Z}`;L.push({...P,path:se,labelX:z,labelY:(ve+Z)/2,loopTrack:ne})}else{let z=c+34+ne*30;D=Math.max(D,z+26);let oe=Q.x+Q.w*.62,ve=Q.y+Q.h,me=ee.x+ee.w*.36,Z=ee.y+ee.h,ye=me<oe?-1:1,V=Math.min(12,Math.abs(me-oe)/2),se=oe===me?`M ${oe} ${ve} C ${oe-28} ${z}, ${me+28} ${z}, ${me} ${Z}`:`M ${oe} ${ve} L ${oe} ${z-V} Q ${oe} ${z} ${oe+ye*V} ${z} L ${me-ye*V} ${z} Q ${me} ${z} ${me} ${z-V} L ${me} ${Z}`;L.push({...P,path:se,labelX:(oe+me)/2,labelY:z-4,loopTrack:ne})}}let v=Math.max(360,(t==="TD"?D:r)+o+20),R=Math.max(240,(t==="TD"?c:D)+i+20);return{direction:t,width:v,height:R,nodes:W,edges:L,subflowBoxes:F,nodeMap:U,loopCycleMap:e.loopCycleMap}}var Hs={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Zi(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function er(e){if(!e)return"";let t=Bn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function ro(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function tr(e,t){let n=t.executions.filter(S=>S.stepId===e.id),a=e.kind==="parallel"?t.executions.filter(S=>S.stepId.startsWith(`${e.id}/`)):[],l=n[n.length-1],o=t.run,i=!!(o?.currentStepId&&o.currentStepId===e.id&&!o.isTerminal),p=l?.status||"Pending";i&&(t.isApprovalWait||o?.waitingApproval||o?.status==="WaitingApproval")?p="WaitingApproval":i&&o?.status==="WaitingVerify"?(!l||l.status==="Pending"||l.status==="Running"||l.status==="WaitingVerify")&&(p="WaitingVerify"):i&&o?.status==="WaitingMerge"?(!l||l.status==="Pending"||l.status==="Running"||l.status==="WaitingMerge")&&(p="WaitingMerge"):i&&o?.status==="Running"&&(!l||l.status==="Pending"||l.status==="Running")&&(p="Running");let f="rt-pending",u="○",d="待执行";p==="Completed"||p==="Done"?(f="rt-done",u="✓",d="已完成"):p==="Running"?(f="rt-running",u="●",d="执行中"):p==="WaitingVerify"?(f="rt-running",u="🧪",d="验证中"):p==="WaitingMerge"?(f="rt-running",u="🔀",d="合入中"):p==="WaitingApproval"?(f="rt-approval",u="⏳",d="待审批"):p==="Skipped"?(f="rt-skipped",u="↷",d="已跳过"):p==="Failed"||p==="Escalated"?(f="rt-failed",u="✕",d=p==="Escalated"?"已升级":"失败"):p==="Cancelled"&&(f="rt-cancelled",u="⊘",d="已中止");let g,m;if(e.kind==="parallel"){let S=new Map((o?.activeParallelBranches||[]).map(w=>[w.compiledBranchId,w])),q=new Map;for(let w of a)q.set(w.stepId,w);let _=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...a.map(w=>w.stepId),...(o?.activeParallelBranches||[]).filter(w=>w.compiledBranchId.startsWith(`${e.id}/`)).map(w=>w.compiledBranchId)])].map(w=>({id:w.includes("/")?w.slice(w.lastIndexOf("/")+1):w,compiledId:w,title:null,model:null,adapter:null}));if(_.length>0){m=_.map(E=>{let H=S.get(E.compiledId),O=q.get(E.compiledId),G=H?.status||O?.status||"Pending",X=nn(G);return{branchId:E.id,compiledId:E.compiledId,title:E.title,status:G,icon:X.icon,cls:X.cls,model:H?.model||O?.model||E.model||null,adapter:H?.adapterName||O?.adapterName||E.adapter||null,sessionId:H?.sessionId||null,verdict:H?.verdict||O?.verdict||null}});let w=m.filter(E=>E.status==="Completed"||E.status==="Done"||E.status==="Skipped").length,I=m.filter(E=>E.status==="Running").length;g=I>0?`⑂ ${w}/${m.length} (运行:${I})`:`⑂ ${w}/${m.length}`}}let h=0;if(o?.loopDomainIterations)for(let[S,q]of Object.entries(o.loopDomainIterations))(S===e.id||S.endsWith(`::${e.id}`))&&(h=Math.max(h,q));let M=o?.stepGlobalAttempts?.[e.id]||n.length,B="";e.maxIterations&&(h>0||M>1)?B=`↺ ${Math.max(h,M)}/${e.maxIterations}`:M>1&&(B=`↺ ×${M}`);let x=[];if(l?.startedAtUtc){let S=new Date(l.startedAtUtc).getTime(),q=l.endedAtUtc?new Date(l.endedAtUtc).getTime():Date.now(),_=Math.max(0,(q-S)/1e3);Number.isFinite(_)&&x.push(gt(_))}let $=[...n,...a].reduce((S,q)=>S+(q.inputTokens||0)+(q.outputTokens||0),0);return $>0&&x.push(`${ro($)} tok`),{statusCls:f,statusIcon:u,statusLabel:d,loopText:B,telemetryText:x.join(" · "),isCurrent:i,parallelSummary:g,parallelBranches:m}}function Kn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",l=!!t.readOnly,o="pan",i=null,p=new Set,f=null,u=null,d=!!t.initialViewport,g=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let m=e.querySelector(".wf-dag-stage"),h=e.querySelector(".wf-canvas-world"),M=e.querySelector(".wf-svg-layer"),B=e.querySelector(".wf-html-layer"),x=e.querySelector(".wf-marquee-box"),C=e.querySelector(".wf-edge-floating-bar"),$=e.querySelector(".wf-runtime-step-detail"),S=null,q={x:0,y:0},_={tx:0,ty:0},w=null,I=null,E=!1,H=()=>{h.style.transform=`translate3d(${g.tx.toFixed(1)}px, ${g.ty.toFixed(1)}px, 0) scale(${g.scale.toFixed(3)})`,t.onViewportChange?.({...g})},O=(v,R)=>{let P=m.getBoundingClientRect();return{x:(v-P.left-g.tx)/g.scale,y:(R-P.top-g.ty)/g.scale}},G=()=>{if(!i||i.nodes.length===0)return;let v=m.getBoundingClientRect(),R=Math.max(240,v.width||m.clientWidth||640),P=Math.max(180,v.height||m.clientHeight||360),Q=24,ee=(R-Q*2)/Math.max(1,i.width),N=(P-Q*2)/Math.max(1,i.height),Y=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(ee,N)));g={scale:Y,tx:Math.max(Q,(R-i.width*Y)/2),ty:Math.max(Q,(P-i.height*Y)/2)},d=!0,H()},X=(v,R)=>{let P=m.getBoundingClientRect(),Q=R?R.x-P.left:P.width/2,ee=R?R.y-P.top:P.height/2,N=g.scale,Y=Math.max(.25,Math.min(2.2,N*v)),ne=Y/N;g={scale:Y,tx:Q-(Q-g.tx)*ne,ty:ee-(ee-g.ty)*ne},H()},b=v=>{if(!i||v.length===0)return;let R=v.map(oe=>i.nodeMap.get(oe)).filter(oe=>!!oe);if(R.length===0)return;let P=Math.min(...R.map(oe=>oe.x)),Q=Math.min(...R.map(oe=>oe.y)),ee=Math.max(...R.map(oe=>oe.x+oe.w)),N=Math.max(...R.map(oe=>oe.y+oe.h)),Y=(P+ee)/2,ne=(Q+N)/2,z=m.getBoundingClientRect();g.tx=z.width/2-Y*g.scale,g.ty=z.height/2-ne*g.scale,H()},W=()=>{let v=f&&i&&i.edges.find(R=>R.id===f)||null;U(v),t.onSelectionChange?.([...p],v),t.mode==="runtime"&&K()},U=v=>{if(!v||t.mode!=="studio"||l||!t.onDeleteEdge){C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(v.from)} → ${s(v.to)} (${s(v.label||v.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,C.querySelector(`#${n}_delEdge`)?.addEventListener("click",R=>{R.stopPropagation(),t.onDeleteEdge?.(v)})},F=()=>{if(!i)return;let v=B.querySelectorAll(".wf-node-card"),R=M.querySelectorAll("g[data-edge-id]");if(!I){v.forEach(N=>{N.classList.remove("is-related","is-dimmed","is-loop-member")}),R.forEach(N=>{N.classList.remove("is-related","is-dimmed")});return}let P=new Set([I]),Q=i.loopCycleMap.get(I)||new Set;for(let N of Q)P.add(N);let ee=new Set;for(let N of i.edges)(N.from===I||N.to===I||Q.has(N.from)&&Q.has(N.to))&&(ee.add(N.id),P.add(N.from),P.add(N.to));v.forEach(N=>{let Y=N.dataset.stepId||"";N.classList.toggle("is-related",P.has(Y)),N.classList.toggle("is-loop-member",Q.has(Y)&&Y!==I),N.classList.toggle("is-dimmed",!P.has(Y))}),R.forEach(N=>{let Y=N.dataset.edgeId||"";N.classList.toggle("is-related",ee.has(Y)),N.classList.toggle("is-dimmed",!ee.has(Y))})},L=()=>{B.querySelectorAll(".wf-node-card").forEach(v=>{v.classList.toggle("is-selected",p.has(v.dataset.stepId||""))}),M.querySelectorAll("g[data-edge-id]").forEach(v=>{v.classList.toggle("is-selected",v.dataset.edgeId===f)})},K=()=>{if(!$||t.mode!=="runtime")return;let v=[...p][0];if(!v||!i||!u){$.classList.add("hidden"),$.innerHTML="";return}let R=i.nodeMap.get(v);if(!R){$.classList.add("hidden");return}let P=u.executions.filter(z=>z.stepId===v||R.kind==="parallel"&&z.stepId.startsWith(`${v}/`)).slice().reverse(),Q=new Map((u.run?.activeParallelBranches||[]).map(z=>[z.executionId,z])),ee=u.currentPrompt?.stepId===v&&!u.run?.isTerminal,N=Hs[R.kind]||Hs.agent,Y=P.length>0?P.map(z=>{let oe=z.startedAtUtc?gt(Math.max(0,((z.endedAtUtc?new Date(z.endedAtUtc).getTime():Date.now())-new Date(z.startedAtUtc).getTime())/1e3)):"-",ve=(z.inputTokens||0)+(z.outputTokens||0),Z=z.stepId!==v&&z.stepId.startsWith(`${v}/`)?z.stepId.slice(v.length+1):z.parallelBranchId||"",ye=Q.get(z.executionId),V=nn(z.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${Z?`<span class="tag tag-wf mono">⑂ ${s(Z)}</span>`:""}
                <span class="tag">#${z.globalAttempt}${z.loopIteration>0?` / 环#${z.loopIteration}`:""}</span>
                <span class="tag ${V.cls}">${V.icon} ${s(V.label)}</span>
                ${z.adapterName?`<span class="tag">${s(z.adapterName)}</span>`:""}
                ${z.model?`<span class="tag mono">${s(z.model)}</span>`:""}
                ${ye?.sessionId?`<span class="tag mono" title="会话 ID: ${s(ye.sessionId)}">sess:${s(ye.sessionId.slice(0,8))}</span>`:""}
                ${z.verdict?`<span class="tag tag-plan">结论: ${s(z.verdict)}</span>`:""}
                ${z.nextStepId?`<span class="tag">→ ${s(z.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(oe)}${ve>0?` · ${ro(ve)} tok`:""} · ${s(st(z.startedAtUtc))}</span>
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
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',ne=ee&&(u.currentPrompt?.fullPrompt||u.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(u.currentPrompt.fullPrompt||u.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";$.classList.remove("hidden"),$.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${N.icon}</span>
          <strong>${s(R.label)}</strong>
          <code class="text-muted">${s(R.id)}</code>
          <span class="tag">${s(N.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${Y}</div>
      ${ne}
    `,$.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{p.clear(),L(),$.classList.add("hidden")}),$.querySelectorAll("[data-open-artifact]").forEach(z=>{z.onclick=()=>{let oe=z.dataset.openArtifact||"";oe&&(u?.onOpenArtifact?u.onOpenArtifact(oe):xt(oe,"已复制产物路径"))}})},r=v=>{i=io(v,a),M.setAttribute("width",String(i.width)),M.setAttribute("height",String(i.height)),M.setAttribute("viewBox",`0 0 ${i.width} ${i.height}`),h.style.width=`${i.width}px`,h.style.height=`${i.height}px`;let R=u?.run&&!u.run.isTerminal?u.run.currentStepId:null,P=u?.executions[u.executions.length-1],Q=i.subflowBoxes.map(N=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${N.x}" y="${N.y}" width="${N.w}" height="${N.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${N.x+10}" y="${N.y+16}">⧉ ${s(N.domainId)} (${s(N.subflowRef)})</text>
      </g>
    `).join(""),ee=i.edges.map(N=>{let Y=N.id===f,ne=!!(R&&(N.to===R&&P?.stepId===N.from||N.from===R)),z=N.isLoopEdge?`${n}_arr_loop`:N.isFail?`${n}_arr_fail`:N.isHappy?`${n}_arr_happy`:`${n}_arr_def`,oe=["wf-edge-group",N.isLoopEdge?"is-loop":"",N.isFail?"is-fail":"",N.isHappy?"is-happy":"",Y?"is-selected":"",ne?"is-runtime-active":""].filter(Boolean).join(" "),ve=N.isLoopEdge&&N.maxIterations?`${N.label||"回环"} ≤${N.maxIterations}`:N.label,me=N.startsNewRound?`${ve?`${ve} · `:""}↻新轮`:ve,Z=me?Math.max(32,me.length*10+14):0,ye=me?`<g class="wf-edge-label-g" transform="translate(${N.labelX.toFixed(1)}, ${N.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-Z/2).toFixed(1)}" y="-9" width="${Z}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(me)}</text>
           </g>`:"";return`
        <g class="${oe}" data-edge-id="${s(N.id)}">
          <path class="wf-edge-path" d="${N.path}" marker-end="url(#${z})"></path>
          <path class="wf-edge-hit" d="${N.path}"></path>
          ${ye}
        </g>
      `}).join("");M.innerHTML=`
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
      ${Q}
      ${ee}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,B.innerHTML=i.nodes.map(N=>{let Y=Hs[N.kind]||Hs.agent,ne=p.has(N.id),z=u?tr(N,u):null,oe=[];if(N.kind==="agent"&&N.model&&oe.push(er(N.model)),N.skills&&N.skills.length>0){let V=N.skills.slice(0,2).map(se=>se.replace(/^(repo|global|user|builtin):/i,""));for(let se of V)oe.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(se)}">${s(se)}</span>`);N.skills.length>2&&oe.push(`<span class="wf-chip wf-chip-skill">+${N.skills.length-2}</span>`)}N.exitCheckCount&&N.exitCheckCount>0&&oe.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${N.exitCheckCount}</span>`),N.verifyMode&&oe.push(`<span class="wf-chip">${s(N.verifyMode)}</span>`),N.publishMode&&oe.push(`<span class="wf-chip wf-chip-branch">${s(N.publishMode)}</span>`),N.deliverMode&&oe.push(`<span class="wf-chip wf-chip-branch">${s(N.deliverMode)}</span>`),N.kind==="parallel"&&N.joinMode&&oe.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${s(N.joinMode)}</span>`),z?.parallelSummary&&oe.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${s(z.parallelSummary)}</span>`),N.checkpoint&&oe.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${s(N.checkpoint)}">📌 ${s(N.checkpoint)}</span>`),N.includeDiff&&oe.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${s(N.includeDiff)}">Δ ${s(N.includeDiff)}</span>`),N.resourceLock&&oe.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${s(N.resourceLock)}">🔒 ${s(N.resourceLock)}</span>`),N.targetBranch&&oe.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(N.targetBranch)}</span>`),N.uses&&oe.push(`<span class="wf-chip wf-chip-subflow" title="${s(N.uses)}">uses:${s(N.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),N.when&&oe.push(`<span class="wf-chip" title="when: ${s(N.when)}">when</span>`),N.maxIterations&&!z?.loopText&&oe.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${N.maxIterations}</span>`),z?.loopText&&oe.push(`<span class="wf-chip wf-chip-loop">${s(z.loopText)}</span>`),z?.telemetryText&&oe.push(`<span class="wf-chip wf-chip-tel">${s(z.telemetryText)}</span>`);let ve="";N.kind==="parallel"&&(z?.parallelBranches&&z.parallelBranches.length>0?ve=`<div class="wf-parallel-branches">${z.parallelBranches.map(V=>`
            <div class="wf-parallel-branch-row ${V.cls}" title="${s(`${V.compiledId}${V.sessionId?` · 会话 ${V.sessionId}`:""}${V.verdict?` · 结论 ${V.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${V.icon}</span>
              <span class="wf-parallel-branch-name mono">${s(V.branchId)}</span>
              ${V.verdict?`<span class="wf-parallel-branch-meta">${s(V.verdict)}</span>`:V.model?`<span class="wf-parallel-branch-meta">${s(V.model.length>10?`${V.model.slice(0,9)}…`:V.model)}</span>`:""}
            </div>
          `).join("")}</div>`:N.parallelBranches&&N.parallelBranches.length>0&&(ve=`<div class="wf-parallel-branches">${N.parallelBranches.map(V=>`
            <div class="wf-parallel-branch-row" title="${s(`${V.id}${V.title?` (${V.title})`:""}${V.model?` · ${V.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${s(V.id)}</span>
              ${V.model?`<span class="wf-parallel-branch-meta">${s(V.model.length>10?`${V.model.slice(0,9)}…`:V.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let me=[];for(let V of N.escapeBadges)me.push(`<span class="wf-esc-badge is-${V.kind}" title="${s(V.label)}">⚡ ${s(V.label)}</span>`);for(let V of N.danglingEdges)me.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(V.originalTarget)})</span>`);let Z=t.mode==="studio"&&!l?`<div class="wf-node-ports">
             ${Zi(N.kind).map(V=>`<button type="button" class="wf-port ${V.cls}" data-port-from="${s(N.id)}" data-port-kind="${s(V.portKind)}" title="拖拽连线：${s(V.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",Y.cls,ne?"is-selected":"",N.isEntry?"is-entry":"",N.errorCount>0?"has-error":"",z?z.statusCls:"",z?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(N.id)}" style="left:${N.x}px;top:${N.y}px;width:${N.w}px;min-height:${N.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${z?z.statusIcon:Y.icon}</span>
            <span class="wf-node-title" title="${s(N.label)}">${s(N.label)}</span>
            ${N.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${N.errorCount>0?`<span class="wf-node-err-dot" title="${N.errorCount} 个校验错误">!${N.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(N.id)} <span class="wf-node-kind-lbl">· ${s(Y.label)}</span></div>
          ${oe.length>0?`<div class="wf-node-chips">${oe.join("")}</div>`:""}
          ${ve}
          ${me.length>0?`<div class="wf-node-alerts">${me.join("")}</div>`:""}
          ${Z}
        </div>
      `}).join(""),B.querySelectorAll(".wf-node-card").forEach(N=>{let Y=N.dataset.stepId||"";N.addEventListener("mouseenter",()=>{I=Y,F()}),N.addEventListener("mouseleave",()=>{I===Y&&(I=null,F())}),N.addEventListener("click",ne=>{ne.stopPropagation(),f=null,t.mode==="studio"&&(ne.shiftKey||ne.ctrlKey||ne.metaKey)?p.has(Y)?p.delete(Y):p.add(Y):p=new Set([Y]),L(),W()}),N.addEventListener("dblclick",ne=>{ne.stopPropagation(),t.onNodeDoubleClick?.(Y)})}),B.querySelectorAll(".wf-port").forEach(N=>{N.addEventListener("pointerdown",Y=>{Y.stopPropagation(),Y.preventDefault();let ne=N.dataset.portFrom||"",z=N.dataset.portKind||"next",oe=O(Y.clientX,Y.clientY);S="connect",w={stepId:ne,portKind:z,x:oe.x,y:oe.y},m.classList.add("is-connecting")})}),M.querySelectorAll("g[data-edge-id]").forEach(N=>{N.addEventListener("click",Y=>{Y.stopPropagation();let ne=N.dataset.edgeId||null;p.clear(),f=f===ne?null:ne,L(),W()})}),H(),t.mode==="runtime"&&K()},c=v=>{v.preventDefault();let R=v.deltaY<0?1.12:1/1.12;X(R,{x:v.clientX,y:v.clientY})},y=v=>{if(v.button!==0&&v.button!==1)return;let R=v.target;if(!(R?.closest(".wf-node-card")||R?.closest(".wf-runtime-mini-controls")||R?.closest(".wf-edge-floating-bar")))if(q={x:v.clientX,y:v.clientY},t.mode==="studio"&&(v.shiftKey||o==="select")&&v.button===0){S="marquee",x.classList.remove("hidden");let P=m.getBoundingClientRect();x.style.left=`${v.clientX-P.left}px`,x.style.top=`${v.clientY-P.top}px`,x.style.width="0px",x.style.height="0px"}else S="pan",_={tx:g.tx,ty:g.ty},m.classList.add("is-panning")},A=v=>{if(!(!S||E)){if(S==="pan")g.tx=_.tx+(v.clientX-q.x),g.ty=_.ty+(v.clientY-q.y),H();else if(S==="marquee"){let R=m.getBoundingClientRect(),P=Math.min(q.x,v.clientX)-R.left,Q=Math.min(q.y,v.clientY)-R.top,ee=Math.abs(v.clientX-q.x),N=Math.abs(v.clientY-q.y);x.style.left=`${P}px`,x.style.top=`${Q}px`,x.style.width=`${ee}px`,x.style.height=`${N}px`}else if(S==="connect"&&w){let R=O(v.clientX,v.clientY),P=M.querySelector(`#${n}_draftPath`);if(P){P.classList.remove("hidden");let Q=w.x,ee=w.y,N=(R.x-Q)*.45,Y=(R.y-ee)*.45,ne=a==="TD"?`M ${Q} ${ee} C ${Q} ${ee+Y}, ${R.x} ${R.y-Y}, ${R.x} ${R.y}`:`M ${Q} ${ee} C ${Q+N} ${ee}, ${R.x-N} ${R.y}, ${R.x} ${R.y}`;P.setAttribute("d",ne)}}}},D=v=>{if(!S||E)return;let R=S;if(S=null,m.classList.remove("is-panning","is-connecting"),R==="pan")Math.hypot(v.clientX-q.x,v.clientY-q.y)<5&&(p.size>0||f)&&(p.clear(),f=null,L(),W());else if(R==="marquee"){if(x.classList.add("hidden"),i){let P=O(Math.min(q.x,v.clientX),Math.min(q.y,v.clientY)),Q=O(Math.max(q.x,v.clientX),Math.max(q.y,v.clientY)),ee=v.shiftKey?new Set(p):new Set;for(let N of i.nodes)N.x<Q.x&&N.x+N.w>P.x&&N.y<Q.y&&N.y+N.h>P.y&&ee.add(N.id);p=ee,f=null,L(),W()}}else if(R==="connect"&&w){let P=M.querySelector(`#${n}_draftPath`);P&&P.classList.add("hidden");let ee=document.elementFromPoint(v.clientX,v.clientY)?.closest(".wf-node-card")?.dataset.stepId;ee&&ee!==w.stepId&&t.onConnectPort?.(w.stepId,w.portKind,ee),w=null}};return m.addEventListener("wheel",c,{passive:!1}),m.addEventListener("pointerdown",y),window.addEventListener("pointermove",A),window.addEventListener("pointerup",D),e.querySelectorAll("[data-rt-act]").forEach(v=>{v.onclick=R=>{R.stopPropagation();let P=v.dataset.rtAct;P==="fit"?G():P==="zoomIn"?X(1.18):P==="zoomOut"&&X(1/1.18)}}),{render(v,R={}){R.direction&&(a=R.direction),R.readOnly!==void 0&&(l=R.readOnly),R.selectedStepIds!==void 0&&(p=new Set(R.selectedStepIds)),R.selectedEdgeId!==void 0&&(f=R.selectedEdgeId),R.runtimeOverlay!==void 0&&(u=R.runtimeOverlay),r(v),R.fitIfFirst&&!d&&window.requestAnimationFrame(()=>{E||G()})},setInteractionTool(v){o=v,m.classList.toggle("is-select-tool",v==="select")},fitToView:G,zoomBy(v){X(v)},centerOnNodes:b,getViewport(){return{...g}},setViewport(v){g={...v},d=!0,H()},getLayout(){return i},destroy(){E=!0,m.removeEventListener("wheel",c),m.removeEventListener("pointerdown",y),window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",D)}}}var un=null,Ws=new Map,fs=new Set,Gn=new Map,fn=0,Jt=new Map,vs=new Map,ys=new Map,Qn=new Map,bs=new Map,Fs=new Map,gn=new Map,hn=new Map,Yt=new Set,ms=new Map,Ns=new Map,gs=null,Ds="graph";function Os(){gs&&(gs.destroy(),gs=null)}function Ln(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function hs(e){let t=`${e}:`;for(let a of[...gn.keys()])(a===e||a.startsWith(t))&&gn.delete(a);for(let a of[...hn.keys()])(a===e||a.startsWith(t))&&hn.delete(a);let n=Jt.get(e);n&&n.pendingApproval&&Jt.set(e,{...n,pendingApproval:null})}function co(){un=null,fn=0,Os()}function uo(){Ws.clear(),fs.clear(),Gn.clear(),Jt.clear(),vs.clear(),ys.clear(),Qn.clear(),bs.clear(),Fs.clear(),gn.clear(),hn.clear(),ms.clear(),Ns.clear()}function po(){if(un===null)return!1;if(fn>0)return!0;let e=Gn.get(un);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function mo(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:l,sessionOpenHint:o}=e,i=l.task,p=document.getElementById("detailBody"),f=i.status==="Waiting"&&i.waitKind==="WorkflowApproval",u=i.status==="Waiting"&&i.waitKind==="UserPaused",d=document.getElementById("detailId");d.textContent=`#${i.id}`,d.className=`task-key task-key-lg ${i.status==="Failed"?"task-key-err":i.status==="PlanReady"||f?"task-key-warn":""}`,d.onclick=()=>xt(`#${i.id}`,"已复制工单编号");let g=document.getElementById("detailStatus");g.textContent=Ms(i.status,i.waitKind),g.className=`status-badge st-${u?"UserPaused":i.status}`,document.getElementById("detailTitle").textContent=i.title;let m=un===i.id&&!!p.querySelector("#detailSlotTop");if(!m){Os(),un=i.id,p.innerHTML=`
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
    `;let C=Ws.get(i.id);if(C){let $=document.getElementById("commitInspectArea");if($)try{$.innerHTML=fo(C)}catch{Ws.delete(i.id)}}try{ar(i.id,t,n)}catch($){throw un=null,$}}let h=p.scrollTop,M=document.getElementById("detailMsgList"),B=M.scrollTop;try{ma(e,t,n,a,o)}catch(C){throw m||(un=null),C}p.scrollTop=h,M.scrollTop=B,document.getElementById("detailDrawer").classList.contains("hidden")&&Ge("detailDrawer")}function ma(e,t,n,a,l){let{detail:o,liveSessionState:i,waiterConnected:p,collabWaiterConnected:f,mergeWaiterConnected:u,pendingMergeRetry:d,isStaleSession:g,sessionActivity:m}=e,h=o.task,M=Array.isArray(o.subtasks)?o.subtasks:[],B=Array.isArray(o.prerequisites)?o.prerequisites:[],x=Array.isArray(o.dependents)?o.dependents:[],C=Array.isArray(o.events)?o.events:[],$=Array.isArray(o.messages)?o.messages:[],S=Array.isArray(o.tags)?o.tags:[],q=Array.isArray(o.stageSpans)?o.stageSpans:[],_=Array.isArray(o.attachments)?o.attachments:[],w=Array.isArray(o.workspaceFiles)?o.workspaceFiles:[],I=Array.isArray(a.schedules)?a.schedules:[],E=h.executionMode==="Workflow"||!!(h.workflowId||h.workflowRunId),H=h.status==="Waiting"&&h.waitKind==="WorkflowApproval",O=h.status==="Waiting"&&h.waitKind==="UserPaused",G=h.workflowRunId?Jt.get(h.workflowRunId):void 0,X=Array.isArray(G?.executions)?G.executions:[],W=(X.find(re=>re.stepId===G?.run?.currentStepId)||X[X.length-1])?.stepKind,U=E&&(G?.run?.status==="WaitingVerify"||m?.kind==="WaitingTest"||W==="Verify"),F=E&&(H||U||G?.run?.status==="WaitingApproval"||W==="Deliver"||W==="Approval"||h.status==="Running"&&!h.sessionId),L=F||O?void 0:i,K=F||O?!1:g,r=(F||O)&&m&&(m.kind==="SuspectedStale"||m.kind==="SessionNotFound")?void 0:m,c=[];if(["Done","Cancelled"].includes(h.status)||c.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),h.status==="Draft"&&c.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),h.status==="Queued"){let re=B.filter(Wt=>Wt.status!=="Done"&&Wt.status!=="Cancelled"),wt=re.length>0,zt=!!a.hibernateActive,qt=zt?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":wt?`前置依赖 ${re.map(Wt=>`#${Wt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";c.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${wt||zt?"disabled":""} title="${s(qt)}">▶ 立即开始执行</button>`)}h.status==="Waiting"&&!H&&!O&&c.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!E&&h.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(h.status)&&c.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!E&&h.status==="PlanReady"&&c.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!E&&h.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(h.status)&&c.push(`<button type="button" class="btn btn-sm" id="actMerge">${h.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!E&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(h.status)&&c.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let y=!F&&h.executionMode!=="ExternalSession"&&["Running","Planning"].includes(h.status)&&!h.sessionId,A=L==="NotFound";if(!F&&h.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(h.status)&&(K||y||A)&&c.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),h.status==="Failed"||h.status==="Cancelled")if(E&&h.workflowRunId){let re=Ns.get(h.id)||"ResumeFailedStep";c.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${re==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${re==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else c.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');E&&!["Done","Cancelled"].includes(h.status)&&c.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),c.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),c.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let v=M.length>0;h.isArchived?(c.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),v&&c.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${M.length})</button>`)):(c.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),v&&c.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${M.length})</button>`));let R=[];h.isArchived&&R.push(`<div class="banner banner-warn">📦 该工单已于 ${st(h.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),d&&R.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let P=I.filter(re=>re.hasOverlapWarning&&re.lastTaskId===h.id);for(let re of P)R.push(`<div class="banner banner-err">⚠ ${s(re.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${re.name}」创建新工单。`)}</div>`);y?R.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):A?R.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):K&&R.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),o.unreadMessageCount>0&&!f&&R.push(`<div class="banner banner-warn">✉ 当前有 ${o.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let Q=a.activeMerge&&a.activeMerge.taskId===h.id?a.activeMerge:null,ee=h.status==="MergeQueued"||Q?to(Q,a.mergeQueueEntry):"",N=no(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${c.join("")}</div>
    ${R.join("")}
    ${ee}
    ${N}
  `,Cn(e,t,n,a,l);let Y=S.length?S.map(re=>`<span class="tag tag-custom" style="border-color:${s(re.color)};color:${s(re.color)};">${s(re.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',ne=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">↑ #${o.parentTask.id} [${s(Pt[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',z=h.status==="Waiting"?O?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${s(h.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:H?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${s(h.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${h.waitingForTaskIds?.length?h.waitingForTaskIds.map(re=>`#${re}`).join(", "):"等待信箱消息"}（${s(h.waitMode||"All")}）<br/>
              倒计时：<strong>${s(Ps(h.waitTimeoutAtUtc))}</strong>（监听：${f?"在线":"离线"}）
              ${h.waitReason?`<br/>原因：${s(h.waitReason)}`:""}
            </div>
          `:"",oe=h.scheduledTaskId?I.find(re=>re.id===h.scheduledTaskId):null,ve=h.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(oe?`${oe.name} (#${oe.id})`:`定时任务 #${h.scheduledTaskId}`)}</span>
        ${h.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(h.scheduledIssueKey)}</span>`:""}
        ${rr(oe)}
      </div>
    `:"",me=h.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${u?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",Z=Array.from(new Set([...h.sessionIds||[],...h.sessionId?[h.sessionId]:[]].filter(Boolean))),ye=Z.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${Z.length} 个会话（归档时将一并归档）：${Z.map(re=>`<code>${s(re)}</code>`).join("、")}</div>`:"",V=sr(q),se=o.storageDirPath||"",ie=["Done","Cancelled"].includes(h.status),ue=!ie&&!h.isArchived,ce=h.walkthroughDocPath?w.find(re=>re.relativePath.toLowerCase()===h.walkthroughDocPath.toLowerCase()):w.find(re=>re.role==="walkthrough"),Ie=h.planDocPath?w.find(re=>re.relativePath.toLowerCase()===h.planDocPath.toLowerCase()):w.find(re=>re.role==="plan"),Te=o.governance,Pe=M.some(re=>re.status!=="Cancelled"),ge=Te?.parentAuditRoundCount??0,Be=Te?.latestParentAuditVerdict==="Passed"&&!Te?.parentAuditStale,Me=Te?.latestParentAuditReportPath||null,mt=Pe&&!!(Te?.requireParentAuditRound||ge>0)?`
      <div class="section">
        <div class="wt-banner-card ${Be?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Be?`✅ 父单独立审计已达成共识（第 ${ge} 轮）`:ge>0?Te?.parentAuditStale?`⚠️ 第 ${ge} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${ge} 轮独立审计未达成共识（${s(Te?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Te?.latestParentAuditorId?`最新审查：${s(Te.latestParentAuditorId)}${Me?` · ${s(Me)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Me?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!ie&&!h.isArchived&&!Be?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",De=h.requireWalkthrough||ce?`
      <div class="section">
        <div class="wt-banner-card ${ce?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${ce?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ce?`${s(ce.relativePath)} · ${(ce.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(st(ce.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${ce?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${ue?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${ce?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Dt=w.filter(re=>!re.isImage),Oe=Dt.length>0?`
      <div class="ws-file-list">
        ${Dt.map(re=>{let wt=re.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':re.role==="plan"?'<span class="tag tag-warn">方案</span>':re.isMarkdown?'<span class="tag">MD</span>':re.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',zt=re.sizeBytes<1024?`${re.sizeBytes} B`:`${(re.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(re.relativePath)}" data-ws-istext="${re.isText?"1":"0"}" title="${s(re.storagePath)}">
                ${wt}
                <span class="ws-file-path">${s(re.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${zt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${re.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(re.relativePath)}">📖 阅读</button>`:""}
                ${re.isText&&ue?`<button type="button" class="btn btn-xs" data-ws-edit="${s(re.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(re.relativePath)}" title="下载">⬇</button>
                ${ue?`<button type="button" class="btn btn-xs" data-ws-delete="${s(re.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",Ve=_.filter(re=>re.isImage),Xe=w.filter(re=>re.isImage&&!Ve.some(wt=>wt.id===re.attachmentId)),ot=_.filter(re=>!re.isImage&&!w.some(wt=>wt.attachmentId===re.id)),rt=[...Ve,...ot],fe=rt.length>0?pa(rt,t,{canDelete:ue}):"",de=Xe.length>0?`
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
              ${ue?`<button type="button" class="btn btn-xs" data-ws-delete="${s(re.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",$e=Math.max(w.length,_.length),Le=$e===0?`<div class="text-muted" style="font-size:12px;">${ue?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Ke=h.contextRefs||[],_e=h.excludedScopes||[],qe=h.changedFiles||[],we=o.parentContext,ht=!!we?.sharedContextDocRelativePath||Ke.length>0||_e.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${we?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${we.parentTaskId}/${s(we.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${we?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${we.parentTaskId} / ${s(we.sharedContextDocRelativePath)}${we.sharedContextTotalBytes?` <span class="text-muted">（${(we.sharedContextTotalBytes/1024).toFixed(1)} KB${we.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${Ke.length>0?`<div class="kv-k">代码锚点（${Ke.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Ke.map(re=>s(re)).join(`
`)}</div>`:""}
          ${_e.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${_e.map(re=>`<span class="tag">${s(re)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Re=qe.length>0?`<div class="kv-k">实际改动文件（${qe.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${qe.map(re=>s(re)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${De}
    ${mt}
    <div class="section">
      <h3>需求描述</h3>
      <div class="desc-box">${s(h.description||"（无详细描述）")}</div>
    </div>
    ${ht}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${$e}）</h3>
        <div class="action-bar">
          ${Ie?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${ue?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${se?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(se)}">📁 ${s(se)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${Oe}
      <div id="detailTaskAttGallery">${fe}</div>
      ${de}
      ${Le}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${Y}</div>
        <div class="kv-k">所属父单</div><div>${ne}</div>
        ${ve}
        <div class="kv-k">模式 / 交付</div><div>${h.executionMode==="PlanOnly"?"仅制定方案":h.executionMode==="ExternalSession"?"绑定现有会话":h.executionMode==="Workflow"?`工作流编排（${s(rn(h.workflowId)||h.workflowId||"默认")}）`:"自动开发"} · ${h.autoMerge?"验证合入主干":"仅分支交付"} · P${h.priority} · ${h.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}</div>
        <div class="kv-k">环境 / 模型</div><div>${s(h.adapterName)} / <strong>${s(h.model)}</strong>${nr(h.modelSource)} · 验证：${s(h.verifyPreset)}</div>
        <div class="kv-k">派发方式</div><div>${h.dispatchMode==="WakeBoundSession"?`唤醒原会话（${p?"在线":"离线"}）`:"新开会话"}</div>
        ${me}
        ${z}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(h.sessionTitle||"-")}${L?` [${s(L)}]`:""}${ir(r)}<br/>
          ${r?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(st(r.lastUpdateTimeUtc))}</span><br/>`:""}
          ${l?`${s(l)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ye}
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
        ${Re}
        ${h.lastError?`<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${s(h.lastError)}</div>`:""}
      </div>
    </div>
    ${V}
  `,document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${$.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=$.some(re=>!re.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let J=document.getElementById("detailMsgList"),ae=[];J.innerHTML=$.length>0?$.map(re=>{let wt=re.senderRole==="User"?"用户":re.fromTaskId?`工单 #${re.fromTaskId}`:re.senderRole,zt=re.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':re.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',qt=re.attachments||[];qt.length>0&&ae.push(...qt);let Wt=qt.length>0?`<div class="msg-attachments">${pa(qt,t,{canDelete:!1,compact:!0})}</div>`:"",mn=re.content?`<div class="msg-body">${s(re.content)}</div>`:qt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${re.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(wt)}</strong> · <span class="tag">${s(qa[re.kind]||re.kind)}</span> ${zt}</span>
              <span class="text-muted">${st(re.createdAtUtc)}</span>
            </div>
            ${mn}
            ${Wt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',ae.length>0&&Vn(J,ae,t);let te=new Map(a.allTasksById);for(let re of M)te.set(re.id,re);let le=M.filter(re=>!re.isArchived),We=M.filter(re=>re.isArchived),Ue=o.subtaskProgress||Cs(M),dt=Ls(Ue,"detail"),yt=re=>{if(re.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let wt=Ka(re,te),zt=wt.hasInternalDeps&&wt.waveCount>1,qt=new Map;for(let jt of wt.nodes)qt.set(jt.waveIndex,(qt.get(jt.waveIndex)||0)+1);let Wt=-1,mn=[];wt.hasCycle&&mn.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let jt of wt.nodes){if(zt&&jt.waveIndex!==Wt){Wt=jt.waveIndex;let an=qt.get(jt.waveIndex)||1,Zs=jt.inCycle?"依赖环兜底":`第 ${jt.waveIndex+1} 批${an>1?` · 可并行 ×${an}`:""}`;mn.push(`<div class="wave-group-head"><span class="wave-pill">${s(Zs)}</span></div>`)}let It=jt.task,Xs=[...jt.inSiblingDeps.map(an=>lo(an,te,!1)),...jt.externalDeps.map(an=>lo(an,te,!0))].join("");mn.push(`
        <div class="subtask-row" data-jump-task="${It.id}">
          <span class="task-key task-key-sm">#${It.id}</span>
          <span class="status-badge st-${s(It.status)}">${s(Pt[It.status]||It.status)}</span>
          <span style="flex:1;min-width:120px;">${s(It.title)}</span>
          ${Xs}
          ${It.mergedCommitHash?`<span class="tag tag-hash">${s(on(It.mergedCommitHash))}</span>`:""}
          ${!It.mergedCommitHash&&It.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(on(It.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return mn.join("")},bt=fs.has(h.id),Se=We.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${We.length})</span>
        <span>${bt?"▾":"▸"}</span>
      </button>
      ${bt?`<div class="stack-sm">${yt(We)}</div>`:""}
    `:"",Ye=B.length?B.map(re=>`
        <div class="subtask-row" data-jump-task="${re.taskId}">
          <span class="task-key task-key-sm">#${re.taskId}</span>
          <span class="status-badge st-${s(re.status)}">${s(Pt[re.status]||re.status)}</span>
          <span>${s(re.title)}</span>
          ${re.mergedCommitHash?`<span class="tag tag-hash">${s(on(re.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',vt=x.length?x.map(re=>`<button type="button" class="link-chip" data-jump-task="${re.id}">#${re.id} ${s(re.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${le.length}${We.length>0?` · 已归档 ${We.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${dt}
      <div class="stack-sm">${yt(le)}</div>
      ${Se}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${Ye}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${vt}</div>
    </div>
  `;let ft=h.status!=="Done"&&h.status!=="Cancelled",tt=document.getElementById("detailSlotCancel");ft&&!tt.querySelector("#actCancel")?tt.innerHTML=`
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
    `:ft||(tt.innerHTML="");let Qe=C.slice().reverse().map(re=>`
    <div class="event-item">
      <div class="event-time">${st(re.createdAtUtc)} · ${s(re.kind)}</div>
      <div>${s(re.message)}</div>
      ${re.detail?`<pre class="event-detail">${s(re.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${C.length} 条）</h3>
      <div>${Qe}</div>
    </div>
  `,or(h,l,t,n,e,a),ur(e,t,n,a,l)}function nr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function lo(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let l=a.status==="Done",o=l?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",i=l?"✓":n?"↗":"⏳";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${Pt[a.status]||a.status}] ${a.title}`)}">${i} #${a.id}</span>`}function sr(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(i=>{let p=new Date(i.startedAtUtc).getTime(),f=i.endedAtUtc?new Date(i.endedAtUtc).getTime():t;return{span:i,sec:Math.max(.5,(f-p)/1e3)}}),a=n.reduce((i,p)=>i+p.sec,0)||1,l=n.map(({span:i,sec:p})=>{let f=p/a*100,u=On[i.status]||"#64748b",d=`${Pt[i.status]||i.status}（第${i.attempt}次）：${gt(p)}`;return`<div style="width:${f.toFixed(2)}%;background:${u};height:100%;" title="${s(d)}"></div>`}).join(""),o=n.map(({span:i,sec:p})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${On[i.status]||"#64748b"};margin-right:5px;"></i>${s(Pt[i.status]||i.status)} #${i.attempt}</span>
      <span class="text-muted">${st(i.startedAtUtc)} → ${i.endedAtUtc?st(i.endedAtUtc):"进行中"}</span>
      <strong class="mono">${gt(p)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${gt(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${l}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function fo(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',l=n.length>0?n.map(o=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(o.shortHash)}</span>
          <span>${s(o.subject)}</span>
          <span class="text-muted">${s(o.author)} · ${st(o.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${l}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function ar(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let B=document.getElementById("commitInspectArea");B.textContent="正在读取 Git 提交信息...";try{let x=await t.inspectCommits(e),C=fo(x);Ws.set(e,x),B.innerHTML=C}catch(x){B.innerHTML=`<div class="banner banner-err">${s(x.message)}</div>`}})()});let l=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),i=document.getElementById("msgPendingAtts"),p=document.getElementById("msgContent"),f=document.getElementById("msgAddImgBtn"),u=document.getElementById("msgAddFileBtn"),d=document.getElementById("msgAttImageInput"),g=document.getElementById("msgAttFileInput"),m=()=>Gn.get(e)||[],h=()=>{if(!i)return;let B=m();i.classList.toggle("hidden",B.length===0&&fn===0);let x=fn>0?`<span class="tag tag-wait">⏳ 正在上传 ${fn} 个附件...</span>`:"";i.innerHTML=Es(B,t)+x,Vn(i,B,t,{onRemovePending:async C=>{let $=m().filter(S=>S.id!==C.id);Gn.set(e,$),h(),await t.deleteAttachment(C.id).catch(()=>{})}})},M=async B=>{if(B.length!==0){fn+=B.length,h();try{let x=m(),C=await ds(B,t,{maxCount:10,currentCount:x.length});C.length>0&&(Gn.set(e,[...x,...C]),T(`已附加 ${C.length} 个文件，点击发送即可发出`))}catch(x){T(`附件上传失败：${x.message}`)}finally{fn=Math.max(0,fn-B.length),h()}}};h(),f&&d&&(f.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let B=d.files?Array.from(d.files):[];B.length>0&&M(B)}),u&&g&&(u.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let B=g.files?Array.from(g.files):[];B.length>0&&M(B)}),o&&xn(o,B=>{M(B)}),p&&p.addEventListener("paste",B=>{let x=_n(B.clipboardData);x.length>0&&(B.preventDefault(),M(x))}),l&&(l.onsubmit=B=>{B.preventDefault(),(async()=>{try{if(fn>0){T("请等待附件上传完成后再发送");return}let x=document.getElementById("msgKind").value,C=document.getElementById("msgContent"),$=C.value.trim(),S=m();if(!$&&S.length===0){T("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,$,x,S.map(q=>q.id)),C.value="",Gn.delete(e),h(),T(S.length>0?`已发送消息（含 ${S.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(x){T(`发送失败：${x.message}`)}})()})}function or(e,t,n,a,l,o){let i=(F,L)=>{let K=document.getElementById(F);K&&(K.onclick=()=>{L().catch(r=>T(r.message))})},p=document.getElementById("actEdit");p&&(p.onclick=()=>a.onEditTask(e,l.detail.attachments||[]));let f=document.getElementById("detailTaskAttSection"),u=document.getElementById("detailTaskAttGallery"),d=l.detail.attachments||[];u&&d.length>0&&Vn(u,d,n,{onDelete:async F=>{await n.deleteAttachment(F.id),T(`已移除附件：${F.fileName}`),await a.onRefresh()}});let m=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,h=l.detail.workspaceFiles||[],M=e.walkthroughDocPath?h.find(F=>F.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):h.find(F=>F.role==="walkthrough"),B=e.planDocPath?h.find(F=>F.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):h.find(F=>F.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(F=>{F.onclick=()=>{let L=F.dataset.openTestLog;L&&a.onOpenTestLogFile(L)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>a.onOpenTaskLogs(e.id));let C=async()=>{let F=await n.openTaskStorageFolder(e.id);T(F.message||`已打开工单 #${e.id} 文件空间`)};i("actOpenStorageDir",C),i("detailOpenStorageDirBtn",C);let $=document.getElementById("detailCopyStorageDirBtn");$&&l.detail.storageDirPath&&($.onclick=()=>xt(l.detail.storageDirPath,"已复制工单存储空间目录"));let S=document.getElementById("detailReadWalkthroughBtn");S&&M&&(S.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:M.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let q=document.getElementById("detailEditWalkthroughBtn");q&&(q.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:M?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let _=l.detail.governance?.latestParentAuditReportPath||null,w=document.getElementById("detailReadParentAuditBtn");w&&_&&(w.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:_,mode:"preview",readOnly:!0}));let I=document.getElementById("detailApproveParentAuditBtn");I&&(I.onclick=()=>{(async()=>{if(await it(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){I.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),T(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(L){T(`记录父单审计失败：${L.message}`),I.disabled=!1}}})()});let E=document.getElementById("detailReadPlanBtn");E&&B&&(E.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B.relativePath,mode:"preview",readOnly:!m,onSaved:a.onRefresh}));let H=document.getElementById("detailReadParentContextBtn"),O=l.detail.parentContext;H&&O?.sharedContextDocRelativePath&&(H.onclick=()=>a.onOpenDocument({taskId:O.parentTaskId,taskTitle:O.parentTitle,relativePath:O.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let G=document.getElementById("detailNewDocBtn");if(G&&(G.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),f&&(f.querySelectorAll("[data-ws-open]").forEach(F=>{F.onclick=()=>{let L=F.dataset.wsOpen||"",K=F.dataset.wsIstext==="1";L&&(K?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L,mode:"preview",readOnly:!m,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,L).catch(r=>T(`下载失败：${r.message}`)))}}),f.querySelectorAll("[data-ws-preview]").forEach(F=>{F.onclick=()=>{let L=F.dataset.wsPreview||"";L&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L,mode:"preview",readOnly:!m,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-edit]").forEach(F=>{F.onclick=()=>{let L=F.dataset.wsEdit||"";L&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),f.querySelectorAll("[data-ws-open-img]").forEach(F=>{F.onclick=()=>{let L=F.dataset.wsOpenImg||"",K=h.find(r=>r.relativePath===L);!L||!K||n.getTaskFileUrl(e.id,L,K.mimeType).then(r=>{let c={id:K.attachmentId||`file:${e.id}:${L}`,taskId:e.id,ownerKind:"Task",fileName:K.fileName,mimeType:K.mimeType,sizeBytes:K.sizeBytes,isImage:!0,storagePath:K.storagePath,relativePath:K.relativePath,createdAtUtc:K.updatedAtUtc,downloadUrl:r};cs(c,n,r)}).catch(r=>T(`预览图片失败：${r.message}`))}}),f.querySelectorAll("[data-ws-download]").forEach(F=>{F.onclick=()=>{let L=F.dataset.wsDownload||"";L&&n.downloadTaskFile(e.id,L).catch(K=>T(`下载失败：${K.message}`))}}),f.querySelectorAll("[data-ws-delete]").forEach(F=>{F.onclick=()=>{let L=F.dataset.wsDelete||"";L&&n.deleteTaskFile(e.id,L).then(()=>(T(`已删除文件：${L}`),a.onRefresh())).catch(K=>T(`删除失败：${K.message}`))}})),m&&f){let F=async y=>{if(y.length!==0)try{let A=await ds(y,n,{taskId:e.id,maxCount:50,currentCount:d.length});A.length>0&&(T(`已为工单 #${e.id} 添加 ${A.length} 个附件`),await a.onRefresh())}catch(A){T(`上传附件失败：${A.message}`)}};xn(f,y=>{F(y)});let L=document.getElementById("detailAddImgBtn"),K=document.getElementById("detailAddFileBtn"),r=document.getElementById("detailAttImgInput"),c=document.getElementById("detailAttFileInput");L&&r&&(L.onclick=()=>{r.value="",r.click()},r.onchange=()=>{let y=r.files?Array.from(r.files):[];y.length>0&&F(y)}),K&&c&&(K.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let y=c.files?Array.from(c.files):[];y.length>0&&F(y)})}let X=document.getElementById("actCreateSub");X&&(X.onclick=()=>a.onCreateSubtask(e.id));let b=document.getElementById("copySessionBtn");b&&(b.onclick=()=>xt(t,"已复制会话标识"));let W=document.getElementById("toggleArchivedSubsBtn");W&&(W.onclick=()=>{fs.has(e.id)?fs.delete(e.id):fs.add(e.id),ma(l,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(F=>{F.onclick=()=>a.onSelectTask(Number(F.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(F=>{F.onclick=L=>{L.stopPropagation(),a.onSelectTask(Number(F.dataset.depJump))}}),i("actPublish",async()=>{await n.publishTask(e.id),T(`工单 #${e.id} 已发布`),await a.onRefresh()}),i("actStartNow",async()=>{await n.startTaskNow(e.id),T(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),i("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),T(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),i("actSwitchNew",async()=>{await n.switchToNewSession(e.id),T(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),i("actApprove",async()=>{await n.approvePlan(e.id,!0),T(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}),i("actMerge",async()=>{let F=await n.submitForMerge(e.id,"人工手动触发交付",!0);F?.blockedByMissingTestVerification||F?.blockedByUnreadMessages?T(String(F.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):T(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),i("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),T(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let U=document.getElementById("wfRetryMode");U&&(U.onchange=()=>{Ns.set(e.id,U.value)}),i("actRetry",async()=>{let F=U?.value||Ns.get(e.id);await n.retryTask(e.id,F),T(`工单 #${e.id} 已重新激活${F?` (${F})`:""}`),await a.onRefresh()}),i("actWorkflowAbort",async()=>{await it(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),T(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),i("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),T(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),i("actArchive",async()=>{let F=await n.archiveTask(e.id,!0,!1);T(F.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),i("actArchiveTree",async()=>{let F=await n.archiveTask(e.id,!0,!0);T(F.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),i("actUnarchive",async()=>{let F=await n.archiveTask(e.id,!1,!1);T(F.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),i("actUnarchiveTree",async()=>{let F=await n.archiveTask(e.id,!1,!0);T(F.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),i("actCancel",async()=>{let F=document.getElementById("cancelPolicy").value,L=document.getElementById("cancelCleanWt").checked,K=await n.cancelTask(e.id,F,L),r=Array.isArray(K?.cancelled)?K.cancelled.length:Array.isArray(K?.cancelledIds)?K.cancelledIds.length:1;T(r>1?`工单 #${e.id} 及关联的 ${r-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),i("actAckMsgs",async()=>{await n.ackMessages(e.id),T("已全部标为已确认"),await a.onRefresh()})}function ir(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function rr(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=os(e.lastPrecheckOutcome),l=e.lastPrecheckAtUtc?` · ${st(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${a.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${a.tagClass}">${s(a.label)}</span>
          <span class="tag">健康跳过 ${e.healthySkipCount||0} 次</span>
        </span>
        <span class="text-muted">最近检查${s(l||"：-")}</span>
      </div>
      ${o}
    </div>
  `}function lr(e,t,n){let a=n?.preview,l=Array.isArray(t?.executions)?t.executions:[],o=new Map;for(let d of l)o.set(d.stepId,d);let i=[];if(a?.nodes?.length)for(let d of a.nodes)i.push({id:d.id,label:d.label||d.id,kind:d.kind||"step",parallelBranchIds:d.parallelBranchIds});else{let d=new Set;for(let g of l)g.stepId.includes("/")&&d.has(g.stepId.split("/")[0])||d.has(g.stepId)||(d.add(g.stepId),i.push({id:g.stepId,label:g.stepId,kind:g.stepKind}));t?.run?.currentStepId&&!d.has(t.run.currentStepId)&&i.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(i.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let p=t?.run?.currentStepId||"",f=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${i.map((d,g)=>{let m=o.get(d.id),h=p===d.id,M=m?.status||"Pending";h&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?M="WaitingApproval":h&&f==="WaitingVerify"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingVerify")&&(M="WaitingVerify"):h&&f==="WaitingMerge"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingMerge")&&(M="WaitingMerge"):h&&(f==="Running"||e.status==="Running")&&(!m||m.status==="Pending"||m.status==="Running")&&(M="Running");let B=nn(M),x=m&&(m.globalAttempt>1||m.loopIteration>0)?`<span class="wf-step-iter">#${m.globalAttempt}${m.loopIteration>0?`/L${m.loopIteration}`:""}</span>`:"",C="";if(d.kind.toLowerCase()==="parallel"){let $=d.parallelBranchIds?.length?d.parallelBranchIds:[...new Set(l.filter(S=>S.stepId.startsWith(`${d.id}/`)).map(S=>S.stepId))];$.length>0&&(C=`<span class="wf-step-iter">⑂${$.filter(q=>{let _=o.get(q);return _&&(_.status==="Completed"||_.status==="Done"||_.status==="Skipped")}).length}/${$.length}</span>`)}return`
      ${g>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${B.cls}${h?" is-current":""}" title="${s(`${d.id} (${d.kind}) · ${B.label}`)}">
        <span class="wf-step-icon">${B.icon}</span>
        <span class="wf-step-name">${s(d.label)}</span>
        <span class="wf-step-kind">${s(d.kind)}</span>
        ${C}
        ${x}
      </div>
    `}).join("")}</div>`}function dr(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",a=Array.isArray(e.executions)?e.executions:[],l=n?a.filter(i=>i.stepId.startsWith(`${n}/`)):[];return t.length===0&&l.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(i=>{let p=nn(i.status);return`<span class="tag ${p.cls}" title="${s(`${i.compiledBranchId}${i.sessionId?` · 会话 ${i.sessionId}`:""}${i.error?` · ${i.error}`:""}`)}">${p.icon} ⑂ ${s(i.branchId)}${i.model?` (${s(i.model)})`:""}${i.sessionId?` · ${s(i.sessionId.slice(0,6))}`:""}</span>`}):l.map(i=>{let p=nn(i.status),f=i.stepId.slice(n.length+1);return`<span class="tag ${p.cls}" title="${s(`${i.stepId} · ${p.label}`)}">${p.icon} ⑂ ${s(f)}${i.model?` (${s(i.model)})`:""}${i.verdict?` · ${s(i.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function cr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],l=Array.isArray(e.executions)?e.executions:[],o=n.map(([p,f])=>{let u=a.find(g=>g.loopKey===p||g.subflowDomainId===p||g.stepId===p),d=u?` / ${u.maxIterations} (超限→${u.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(p)}">🔁 ${s(p)}: ${f}${s(d)}</span>`});if(o.length===0&&l.length===0)return"";let i=l.slice(-12).reverse().map(p=>{let f=nn(p.status),u=p.transitionEdgeKind?`边:${p.transitionEdgeKind}`:"",d=p.verdict?`结论:${p.verdict}`:"",g=p.nextStepId?`→ ${p.nextStepId}`:"",m=p.loopIteration>0?`循环#${p.loopIteration}`:`第${p.globalAttempt}次`,h=p.error||p.summary||"",M=p.endedAtUtc?gt(Math.max(0,(new Date(p.endedAtUtc).getTime()-new Date(p.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${f.cls}">${f.icon} ${s(p.stepId)}</span>
        <span class="tag">${s(p.stepKind)}</span>
        <span class="tag">${s(m)}</span>
        ${u?`<span class="tag tag-plan">${s(u)}</span>`:""}
        ${d?`<span class="tag">${s(d)}</span>`:""}
        ${g?`<span class="tag">${s(g)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(M)}</span>
        ${h?`<div class="wf-exec-note">${s(h)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${o.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${i?`<div class="wf-exec-list">${i}</div>`:""}
    </div>
  `}function Cn(e,t,n,a,l){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let i=e.detail.task;if(!(i.executionMode==="Workflow"||!!(i.workflowId||i.workflowRunId))){Os(),o.innerHTML="",delete o.dataset.wfSig;return}let f=i.workflowRunId||"",u=f?Jt.get(f):void 0,d=f?ys.get(f):void 0,g=f?Qn.get(f):void 0,m=Array.isArray(u?.executions)?u.executions:[],h=i.workflowId?Fs.get(i.workflowId):void 0,M=i.status==="Waiting"&&i.waitKind==="WorkflowApproval",B=f?Ln(f,u):"",C=(B?gn.get(B):void 0)||u?.pendingApproval||null,$=B?hn.get(B):void 0,S=u?.maxTotalSteps||h?.preview?.maxTotalSteps||50,q=JSON.stringify({taskId:i.id,status:i.status,waitKind:i.waitKind,waitReason:i.waitReason,workflowId:i.workflowId,runId:f,runStatus:u?.run?.status,currentStepId:u?.run?.currentStepId,currentExecutionId:u?.run?.currentExecutionId,currentRound:u?.run?.currentRound,budgetExceeded:u?.run?.budgetExceededTriggered,activeBranches:u?.run?.activeParallelBranches?.map(b=>`${b.branchId}:${b.status}:${b.sessionId||""}`),totalSteps:u?.run?.totalStepsExecuted,maxSteps:S,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!h?.preview?.nodes?.length,approvalStep:C?.stepId,approvalNonce:C?.approvalNonce||"",requireNoteOnReject:!!C?.requireNoteOnReject,approvalErr:$,analyticsRounds:d?.rounds?.length??-1,analyticsTokens:d?`${d.totalInputTokens}:${d.totalOutputTokens}:${d.totalCachedTokens}:${d.totalEstimatedCostUsd}`:"",analyticsErr:g||"",viewMode:Ds});if(o.dataset.wfSig===q)return;let _=document.getElementById("wfApprovalNote");_&&f&&ms.set(f,_.value),Os(),o.dataset.wfSig=q;let w="";if(M&&f){let b=C?.approvalNonce||"",W=C?.prompt||i.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",U=ms.get(f)||"";w=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(C?.stepId||u?.run?.currentStepId||"approval")}</span>
            ${C?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(W)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${C?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(U)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${b?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":$?`获取审批凭证失败：${s($)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${b?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${b?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${b?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let I=u?.run?.totalStepsExecuted??0,E=u?.run?.status||(i.workflowRunId?"加载中…":"待启动"),H=u?.run?.currentRound??(d?.rounds?.length||0),O=!!h?.preview?.nodes?.length,G=O&&Ds==="graph",X=f?Bs(d,{loading:!d&&!g,error:g,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:u?.run?.budgetExceededTriggered}):"";if(o.innerHTML=`
    ${w}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(i.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(E)}</strong>
            · 步数 ${I}/${S}
            ${H>0?` · 轮次 <strong>R${H}</strong>`:""}
            ${u?.run?.currentStepId?` · 当前 <code>${s(u.run.currentStepId)}</code>`:""}
          </span>
          ${O?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${G?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${G?'<div id="detailWfGraphHost"></div>':lr(i,u,h)}
      ${dr(u)}
      ${cr(u,h)}
      ${X}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{Ds=Ds==="graph"?"strip":"graph",delete o.dataset.wfSig,Cn(e,t,n,a,l)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{f&&(bs.delete(f),Qn.delete(f),t.getWorkflowAnalytics({runId:f,includeRounds:!0}).then(b=>{ys.set(f,b),bs.set(f,Date.now()),un===i.id&&(delete o.dataset.wfSig,Cn(e,t,n,a,l))}).catch(b=>{Qn.set(f,b.message),un===i.id&&(delete o.dataset.wfSig,Cn(e,t,n,a,l))}))}),G&&h?.preview){let b=document.getElementById("detailWfGraphHost");b&&(gs=Kn(b,{mode:"runtime",direction:"LR",readOnly:!0}),gs.render(En(h.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:u?.run,executions:m,currentPrompt:u?.currentPrompt,isApprovalWait:M,onOpenArtifact:W=>{n.onOpenDocument({taskId:i.id,taskTitle:i.title,relativePath:W,mode:"preview"})}}}))}if(M&&f){let b=document.getElementById("wfApprovalNote");b&&(b.oninput=()=>{ms.set(f,b.value)});let W=()=>{hs(f);let r=Ln(f,Jt.get(f));t.getWorkflowApproval(f).then(c=>{gn.set(r,c),hn.delete(r);try{Cn(e,t,n,a,l)}catch(y){T(`刷新工作流视图失败：${y.message}`)}}).catch(c=>{hn.set(r,c.message);try{Cn(e,t,n,a,l)}catch{}})},U=document.getElementById("actWfRefreshApproval");U&&(U.onclick=W);let F=async r=>{let c=document.getElementById("actWfApprove"),y=document.getElementById("actWfReject");try{let A=Jt.get(f),D=Ln(f,A),v=gn.get(D)||A?.pendingApproval,R=v?.approvalNonce;if(!R){T("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let P=document.getElementById("wfApprovalNote"),Q=P?.value.trim()||void 0;if(!r&&v?.requireNoteOnReject&&!Q){T("该审批步骤要求驳回时必须填写原因说明"),P?.focus();return}c&&(c.disabled=!0),y&&(y.disabled=!0),await t.resolveWorkflowApproval(f,{approved:r,approvalNonce:R,note:Q}),ms.delete(f),hs(f),vs.delete(f),T(r?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(A){T(`工作流审批操作失败：${A.message}`),hs(f),vs.delete(f),W(),c&&(c.disabled=!1),y&&(y.disabled=!1)}},L=document.getElementById("actWfApprove");L&&(L.onclick=()=>{F(!0)});let K=document.getElementById("actWfReject");K&&(K.onclick=()=>{F(!1)})}}async function ur(e,t,n,a,l){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let p=[];if(o.workflowId&&!Fs.has(o.workflowId)){let u=`preview:${o.workflowId}`;Yt.has(u)||(Yt.add(u),p.push(t.validateWorkflow(o.workflowId).then(d=>(Fs.set(o.workflowId,d),!0)).catch(()=>!1).finally(()=>{Yt.delete(u)})))}let f=!1;if(o.workflowRunId){let u=o.workflowRunId,d=Jt.get(u),g=vs.get(u)||0,m=["Done","Cancelled"].includes(o.status);if(!d||!m&&Date.now()-g>3e3){let $=`run:${u}`;Yt.has($)||(Yt.add($),vs.set(u,Date.now()),p.push(t.getWorkflowRun(u).then(S=>{if(!S?.run)return!1;if(Jt.set(u,S),S.run.status!=="WaitingApproval"&&!S.run.waitingApproval)hs(u);else if(S.pendingApproval?.approvalNonce){let q=Ln(u,S);gn.set(q,S.pendingApproval),hn.delete(q)}return f=!0,!0}).catch(()=>!1).finally(()=>{Yt.delete($)})))}let M=ys.get(u),B=bs.get(u)||0;if(!M||!m&&Date.now()-B>5e3){let $=`analytics:${u}`;Yt.has($)||(Yt.add($),bs.set(u,Date.now()),p.push(t.getWorkflowAnalytics({runId:u,includeRounds:!0}).then(S=>(ys.set(u,S),Qn.delete(u),!0)).catch(S=>(Qn.set(u,S.message),!0)).finally(()=>{Yt.delete($)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let $=Jt.get(u),S=Ln(u,$),q=!!($?.pendingApproval?.approvalNonce||gn.get(S)?.approvalNonce),_=`approval:${S}`;!q&&!Yt.has(_)&&(Yt.add(_),p.push(t.getWorkflowApproval(u).then(w=>{let I=Ln(u,Jt.get(u));return gn.set(I,w),hn.delete(I),!0}).catch(w=>{let I=Ln(u,Jt.get(u));return hn.set(I,w.message),!0}).finally(()=>{Yt.delete(_)})))}else hs(u)}if(p.length!==0)try{let u=await Promise.all(p);if(un!==o.id)return;u.some(Boolean)&&(f?ma(e,t,n,a,l):Cn(e,t,n,a,l))}catch(u){T(`同步工作流详情失败：${u.message}`)}}function go(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let l=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);l.length>0&&l.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...l,...a.split("/")],i=[];for(let p of o)if(!(!p||p===".")){if(p===".."){if(i.length===0)return null;i.pop();continue}i.push(p)}return i.length>0?i.join("/"):null}function ho(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function An(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,i)=>{let p=n.length;return n.push(`<code>${s(i)}</code>`),`\0CODE${p}\0`}),l=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,i,p,f)=>{let u=l.length,d=go(t,p),g=s(i||""),m=f?` title="${s(f)}"`:"";return d?l.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(d)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):ho(p)?l.push(`<span class="md-img-wrap"><img class="md-img" src="${s(p)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):l.push(`<span class="md-broken-ref">[图片: ${g||s(p)}]</span>`),`\0MEDIA${u}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,i,p,f)=>{let u=l.length,d=s(i),g=f?` title="${s(f)}"`:"",m=go(t,p);return m?l.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(m)}"${g}>${d}</a>`):ho(p)?l.push(`<a href="${s(p)}" target="_blank" rel="noopener noreferrer"${g}>${d}</a>`):p.startsWith("#")?l.push(`<a href="${s(p)}"${g}>${d}</a>`):l.push(`<span class="md-file-ref"${g}>${d} <span class="text-faint mono">(${s(p)})</span></span>`),`\0MEDIA${u}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,i)=>l[Number(i)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,i)=>n[Number(i)]||""),a}function fa(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function vo(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=fa(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function qs(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),l=[],o=0;for(;o<a.length;){let i=a[o];if(!i.trim()){o++;continue}let p=i.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(p){let d=p[1],g=p[2]||"",m=[];for(o++;o<a.length&&!new RegExp(`^\\s*${d[0]}{${d.length},}\\s*$`).test(a[o]);)m.push(a[o]),o++;o<a.length&&o++;let h=g?`<div class="md-code-head"><span>${s(g)}</span></div>`:"";l.push(`<div class="md-code-block">${h}<pre><code>${s(m.join(`
`))}</code></pre></div>`);continue}let f=i.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(f){let d=f[1].length;l.push(`<h${d}>${An(f[2],n)}</h${d}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(i)){l.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(i)){let d=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)d.push(a[o].replace(/^\s*>\s?/,"")),o++;let g=d[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(g){let m=g[1].toUpperCase(),h={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},M=[g[2],...d.slice(1)].filter(Boolean).join(`
`);l.push(`<div class="md-alert md-alert-${m.toLowerCase()}"><div class="md-alert-title">${h[m]||m}</div><div class="md-alert-body">${qs(M,t)}</div></div>`)}else l.push(`<blockquote>${qs(d.join(`
`),t)}</blockquote>`);continue}if(i.includes("|")&&o+1<a.length&&vo(a[o+1])){let d=fa(i);o+=2;let g=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)g.push(fa(a[o])),o++;let m=d.map(M=>`<th>${An(M,n)}</th>`).join(""),h=g.map(M=>`<tr>${d.map((B,x)=>`<td>${An(M[x]??"",n)}</td>`).join("")}</tr>`).join("");l.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${m}</tr></thead><tbody>${h}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(i)){let d=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let g=a[o].replace(/^\s*[-*+]\s+/,""),m=g.match(/^\[( |x|X)\]\s+(.*)$/);if(m){let h=m[1].toLowerCase()==="x";d.push(`<li class="md-task-item"><input type="checkbox" disabled ${h?"checked":""} /> <span>${An(m[2],n)}</span></li>`)}else d.push(`<li>${An(g,n)}</li>`);o++}l.push(`<ul>${d.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(i)){let d=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let g=a[o].replace(/^\s*\d+\.\s+/,"");d.push(`<li>${An(g,n)}</li>`),o++}l.push(`<ol>${d.join("")}</ol>`);continue}let u=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&vo(a[o+1]));)u.push(a[o]),o++;l.push(`<p>${u.map(d=>An(d,n)).join("<br/>")}</p>`)}return l.join(`
`)}var Us=`# 改动总结（Walkthrough）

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
`,yo=`# 实现方案（Plan）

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
`;function bo(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),l=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),i=document.getElementById("docModePreviewBtn"),p=document.getElementById("docModeEditBtn"),f=document.getElementById("docInsertWtTplBtn"),u=document.getElementById("docInsertImgBtn"),d=document.getElementById("docInsertImgInput"),g=document.getElementById("docMarkPlanCb"),m=document.getElementById("docMarkWtCb"),h=document.getElementById("docRoleFlagsWrap"),M=document.getElementById("docPreviewPane"),B=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),C=document.getElementById("docSaveBtn"),$=document.getElementById("docCopyPathBtn"),S=document.getElementById("docDownloadBtn"),q=document.getElementById("closeDocViewerBtn"),_=0,w="",I=null,E="preview",H=!1,O=!1,G="",X="",b,W=()=>t.classList.contains("hidden")||H||E!=="edit"?!1:x.value!==X||l.value.trim()!==G,U=async(v,R)=>{if(o)try{let Q=((await e.listTaskFiles(v)).files||[]).filter(ee=>ee.isText||ee.isMarkdown);if(o.innerHTML=['<option value="">已有文档快选...</option>',...Q.map(ee=>`<option value="${s(ee.relativePath)}">${s(ee.relativePath)}</option>`)].join(""),R&&Q.some(ee=>ee.relativePath.toLowerCase()===R.toLowerCase())){let ee=Q.find(N=>N.relativePath.toLowerCase()===R.toLowerCase());o.value=ee?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">已有文档快选...</option>'}},F=(v,R)=>{v.querySelectorAll("img[data-md-rel-img]").forEach(P=>{let Q=P.dataset.mdRelImg||"";Q&&e.getTaskFileUrl(R,Q).then(ee=>{P.src=ee,P.style.cursor="zoom-in",P.onclick=()=>{let N={id:`file:${R}:${Q}`,ownerKind:"Task",fileName:Q.split("/").pop()||Q,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:Q,createdAtUtc:"",downloadUrl:ee};cs(N,e,ee)}}).catch(()=>{P.alt=`[图片未找到: ${Q}]`})}),v.querySelectorAll("a[data-md-rel-link]").forEach(P=>{P.onclick=Q=>{Q.preventDefault();let ee=P.dataset.mdRelLink||"";if(!ee)return;let N=ee.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(N)?A({taskId:R,taskTitle:w,relativePath:ee,mode:"preview",readOnly:H,onSaved:b}):e.downloadTaskFile(R,ee).catch(ne=>T(`下载失败：${ne.message}`))}})},L=()=>{let v=(l.value||I?.relativePath||"").trim(),R=x.value;!v||/\.(md|markdown)$/i.test(v)?(M.innerHTML=R.trim()?`<article class="md-body">${qs(R,{currentRelativePath:v})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',F(M,_)):M.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(v)}</span></div><pre><code>${s(R)}</code></pre></div>`},K=()=>{let v=!H;p.classList.toggle("hidden",!v),C.classList.toggle("hidden",!v||E!=="edit"),f.classList.toggle("hidden",!v||E!=="edit"),u.classList.toggle("hidden",!v||E!=="edit"),h.classList.toggle("hidden",!v||E!=="edit"),i.classList.toggle("active",E==="preview"),p.classList.toggle("active",E==="edit"),l.readOnly=!v||!O&&E==="preview",E==="preview"?(M.classList.remove("hidden"),B.classList.add("hidden"),L()):(M.classList.add("hidden"),B.classList.remove("hidden"),x.focus())},r=v=>{let R=x.selectionStart??x.value.length,P=x.selectionEnd??x.value.length,Q=x.value.slice(0,R),ee=x.value.slice(P);x.value=`${Q}${v}${ee}`;let N=R+v.length;x.selectionStart=N,x.selectionEnd=N,x.focus()},c=async v=>{if(!_||H||v.length===0)return;let R=(l.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let P of v)try{let Q=(P.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),ee=R?`${R}/assets/${Q}`:`assets/${Q}`,N=await e.uploadAttachment(P,{taskId:_,relativePath:ee,overwrite:!0}),Y=N.relativePath||ee,ne=R&&Y.startsWith(`${R}/`)?`./${Y.slice(R.length+1)}`:`./${Y}`,z=N.isImage?`
![${N.fileName}](${ne})
`:`
[${N.fileName}](${ne})
`;r(z),T(`已写入工单空间并插入相对路径：${Y}`)}catch(Q){T(`上传资源失败：${Q.message}`)}},y=async()=>{let v=l.value.trim();if(!v){T("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),l.focus();return}C.disabled=!0;try{let R=await e.writeTaskTextFile(_,v,{content:x.value,markAsPlan:g.checked,markAsWalkthrough:m.checked});I=R.file,O=!1,l.value=R.file.relativePath,G=R.file.relativePath,X=x.value,a.textContent=R.file.storagePath,T(`已保存 ${R.file.relativePath}`),U(_,R.file.relativePath),b&&await b(),E="preview",K()}catch(R){T(`保存文档失败：${R.message}`)}finally{C.disabled=!1}},A=async v=>{try{if(_=v.taskId,w=v.taskTitle,H=!!v.readOnly,b=v.onSaved,I=null,n.textContent=`工单 #${v.taskId} 文档工作台 · ${v.taskTitle}`,g.checked=!!v.defaultMarkAsPlan,m.checked=!!v.defaultMarkAsWalkthrough,U(v.taskId,v.relativePath),v.relativePath){l.value=v.relativePath,a.textContent="加载中...",M.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Ge("docViewerModal");try{let R=await e.readTaskTextFile(v.taskId,v.relativePath);if(!R?.file)throw new Error("文档元数据缺失");I=R.file,O=!1,l.value=R.file.relativePath,a.textContent=R.file.storagePath,x.value=R.content??"",G=R.file.relativePath,X=R.content??"",g.checked=v.defaultMarkAsPlan||R.file.role==="plan",m.checked=v.defaultMarkAsWalkthrough||R.file.role==="walkthrough",E=H?"preview":v.mode||"preview"}catch(R){!H&&v.mode==="edit"?(O=!0,x.value=v.initialTemplate==="walkthrough"?Us:v.initialTemplate==="plan"?yo:"",G=l.value.trim(),X=x.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",E="edit"):(M.innerHTML=`<div class="banner banner-err">读取文档失败：${s(R.message)}</div>`,E="preview")}}else O=!0,l.value=v.initialTemplate==="walkthrough"?"walkthrough.md":v.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=v.initialTemplate==="walkthrough"?Us:v.initialTemplate==="plan"?yo:`# 文档标题

`,G=l.value.trim(),X=x.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",E=H?"preview":"edit",Ge("docViewerModal");K()}catch(R){T(`打开文档失败：${R.message}`)}},D=()=>{Ne("docViewerModal")};return Je({id:"docViewerModal",onClose:D,hasUnsavedChanges:W,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),o&&(o.onchange=()=>{let v=o.value;if(!(!v||!_)){if(W()){T("当前文档有未保存修改，请先保存后再切换文件"),o.value=I?.relativePath||"";return}A({taskId:_,taskTitle:w,relativePath:v,mode:"preview",readOnly:H,onSaved:b})}}),i.onclick=()=>{E="preview",K()},p.onclick=()=>{H||(E="edit",K())},f.onclick=()=>{x.value.trim()&&!x.value.includes("## 一、核心结论")?r(`

${Us}`):x.value.trim()||(x.value=Us),m.checked=!0,l.value.trim()||(l.value="walkthrough.md")},u.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let v=d.files?Array.from(d.files):[];v.length>0&&c(v)},xn(x,v=>{c(v)}),x.addEventListener("paste",v=>{let R=_n(v.clipboardData);R.length>0&&(v.preventDefault(),c(R))}),x.addEventListener("keydown",v=>{(v.ctrlKey||v.metaKey)&&v.key.toLowerCase()==="s"&&(v.preventDefault(),!H&&E==="edit"&&y())}),C.onclick=()=>{y()},$.onclick=()=>{let v=I?.storagePath||l.value.trim();v&&xt(v,"已复制文档路径")},S.onclick=()=>{let v=I?.relativePath||l.value.trim();!v||!_||e.downloadTaskFile(_,v).catch(R=>T(`下载失败：${R.message}`))},q.onclick=D,{openDocument:A,close:D}}var wo=null;function ko(){wo===null&&(wo=window.setInterval(Rn,1e3))}function Rn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let l=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",i=t.dataset.liveSuffix||"",p=Number(t.dataset.liveEstMs||0);if(p>0){let f=p/1e3,u=Math.max(0,f-l);l>f*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${gt(l)} · 高于平时(~${gt(f)})${i}`):u>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${gt(l)} · 约剩 ${gt(u)}${i}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${gt(l)} · 即将完成${i}`)}else t.textContent=`${o}${gt(l)}${i}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),l=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let i=new Date(n).getTime();if(!Number.isFinite(i))return;let p=Math.min(.95,Math.max(.08,(e-i)/a)),f=Math.min(97,Math.max(4,Math.round(l+o*p)));t.style.width=`${f}%`})}function $o(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),l=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),i=document.getElementById("logLevelSelect"),p=document.getElementById("logTaskIdInput"),f=document.getElementById("logSearchInput"),u=document.getElementById("logAutoRefreshCb"),d=document.getElementById("logRefreshLiveBtn"),g=document.getElementById("logLiveMeta"),m=document.getElementById("logLiveList"),h=document.getElementById("logFileKindSelect"),M=document.getElementById("logFileSelect"),B=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),C=document.getElementById("logCopyPathBtn"),$=document.getElementById("logFileMeta"),S=document.getElementById("logFileContent"),q=document.getElementById("closeLogViewerBtn"),_="live",w=null,I=[],E="",H=()=>{w!==null&&(window.clearInterval(w),w=null)},O=()=>{H(),!t.classList.contains("hidden")&&_==="live"&&u.checked&&(w=window.setInterval(()=>{b()},3e3))},G=r=>{_=r,n.classList.toggle("active",r==="live"),a.classList.toggle("active",r==="files"),l.classList.toggle("hidden",r!=="live"),o.classList.toggle("hidden",r!=="files"),O()},X=r=>{if(r.length===0){m.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let c=[...r].reverse();m.innerHTML=c.map(y=>{let A=(y.level||"Information").toLowerCase(),D=A==="error"||A==="critical"?"log-lvl-err":A==="warning"?"log-lvl-warn":A==="debug"||A==="trace"?"log-lvl-dbg":"log-lvl-inf",v=(y.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${D}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(st(y.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(y.level)}</span>
            <span class="mono text-muted" title="${s(y.category)}">${s(v)}</span>
            ${y.taskId?`<span class="tag tag-parent">#${y.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(y.message)}</div>
          ${y.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(y.exception)}</pre></details>`:""}
        </div>
      `}).join("")},b=async()=>{try{let r=p.value.trim().replace(/^#/,""),c=r&&/^\d+$/.test(r)?Number(r):void 0,y=await e.queryLogs({level:i.value||void 0,search:f.value.trim()||void 0,taskId:c,limit:300});g.textContent=`共 ${y.count} 条 · 服务端日志目录：${y.logsDirectory}`,X(y.entries||[])}catch(r){g.textContent=`读取日志失败：${r.message}`}},W=async(r,c)=>{try{let y=h.value||"all",A=await e.listLogFiles(y);if(I=A.files||[],I.length===0){M.innerHTML='<option value="">（暂无日志文件）</option>',$.textContent=`服务端目录：${A.logsDirectory} · 测试日志目录：${A.testLogsDirectory}`,S.textContent="暂无可查看的日志文件。";return}if(M.innerHTML=I.map(D=>{let v=(D.sizeBytes/1024).toFixed(1),R=D.kind==="test"?"[测试]":"[服务]",P=`${D.kind}::${D.fileName}`;return`<option value="${s(P)}">${s(R)} ${s(D.fileName)} (${v} KB)</option>`}).join(""),r&&c){let D=`${r}::${c}`,v=I.find(R=>`${R.kind}::${R.fileName}`.toLowerCase()===D.toLowerCase());v&&(M.value=`${v.kind}::${v.fileName}`)}await U()}catch(y){$.textContent=`加载日志文件列表失败：${y.message}`}},U=async()=>{let r=M.value;if(!r||!r.includes("::"))return;let[c,y]=r.split("::"),A=Number(B.value)||400;S.textContent="正在读取日志...";try{let D=await e.readLogFileTail(c==="test"?"test":"server",y,A);E=D.file.fullPath,$.textContent=`${D.file.fullPath} · 共 ${D.totalLines} 行${D.truncated?`（仅展示最后 ${A} 行）`:""}`,S.textContent=D.content||"（日志文件为空）",S.scrollTop=S.scrollHeight}catch(D){S.textContent=`读取日志文件失败：${D.message}`}},F=async r=>{p.value=r?String(r):"",Ge("logViewerModal"),G("live"),await b()},L=async(r,c)=>{h.value=r,Ge("logViewerModal"),G("files"),await W(r,c)},K=()=>{H(),Ne("logViewerModal")};return Je({id:"logViewerModal",onClose:K}),n.onclick=()=>{G("live"),b()},a.onclick=()=>{G("files"),W()},i.onchange=()=>{b()},d.onclick=()=>{b()},u.onchange=O,f.addEventListener("keydown",r=>{r.key==="Enter"&&b()}),p.addEventListener("keydown",r=>{r.key==="Enter"&&b()}),h.onchange=()=>{W()},M.onchange=()=>{U()},B.onchange=()=>{U()},x.onclick=()=>{U()},C.onclick=()=>{E?xt(E,"已复制日志路径"):T("当前没有选中的日志文件")},q.onclick=K,{openLiveLogs:F,openLogFile:L,close:K}}function So(e,t,n){let a=document.getElementById("maintModal"),l=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),i=document.getElementById("maintOpenTierConfigBtn"),p=document.getElementById("maintModelList"),f=document.getElementById("maintModelForm"),u=document.getElementById("maintModelId"),d=document.getElementById("maintModelName"),g=document.getElementById("maintModelDesc"),m=document.getElementById("maintWorktreeList"),h=document.getElementById("scanWorktreesBtn"),M=document.getElementById("cleanAllWorktreesBtn"),B=document.getElementById("cleanDeleteBranches"),x=null,C=[],$=()=>{if(!x)return;let _=l.value||Tt(x),w=x.adapters?.find(E=>E.name===_);if(o){let E=!!w?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!E)}let I=x.modelsByAdapter?.[_]||[];p.innerHTML=I.length>0?I.map(E=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(E.displayName)}</strong>
              <span class="tag mono">${s(E.modelId)}</span>
              <span class="tag">${s(E.source)}</span>
              ${E.description?`<span class="task-id">${s(E.description)}</span>`:""}
            </div>
            ${E.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(E.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',p.querySelectorAll("[data-del-model]").forEach(E=>{E.onclick=()=>{let H=E.dataset.delModel;(async()=>{try{await e.deleteModel(_,H),T(`已移除自定义模型 ${H}`),await t()}catch(O){T(`删除失败：${O.message}`)}})()}})},S=()=>{if(C.length===0){m.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}m.innerHTML=C.map((_,w)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(_.worktreePath)}</div>
          <div class="task-id">${s(_.branchName||"(无分支)")} · ${s(_.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${w}">清理</button>
      </div>
    `).join(""),m.querySelectorAll("[data-clean-idx]").forEach(_=>{_.onclick=()=>{let w=C[Number(_.dataset.cleanIdx)];w&&(async()=>{try{let I=await e.cleanupOrphanWorktrees([w.worktreePath],B.checked);T(`已清理 ${I.cleaned} 个工作树`),await q()}catch(I){T(`清理失败：${I.message}`)}})()}})},q=async()=>{m.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let _=await e.listOrphanWorktrees();C=Array.isArray(_)?_:[],S()}catch(_){m.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(_.message)}</div>`}};return Je({id:"maintModal",onClose:()=>Ne("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Ne("maintModal"),l.onchange=$,o&&(o.onclick=()=>{let _=l.value||Tt(x);_&&(o.disabled=!0,o.textContent="刷新中...",(async()=>{try{let w=await e.refreshAdapterModels(_);T(`已刷新 ${_} 模型列表（${(w.models||[]).length} 个）`),await t()}catch(w){T(`刷新模型失败：${w.message}`)}finally{o.disabled=!1,o.textContent="刷新模型"}})())}),i&&n&&(i.onclick=()=>{Ne("maintModal"),n()}),h.onclick=()=>{q()},M.onclick=()=>{(async()=>{try{let _=await e.cleanupOrphanWorktrees([],B.checked);T(`共清理 ${_.cleaned} 个残留工作树`),await q()}catch(_){T(`批量清理失败：${_.message}`)}})()},f.addEventListener("submit",_=>{_.preventDefault(),(async()=>{try{let w=l.value||Tt(x);await e.saveModel(w,u.value.trim(),d.value.trim(),g.value.trim()),f.reset(),T("模型选项已保存"),await t()}catch(w){T(`保存失败：${w.message}`)}})()}),{open(_){x=_;let w=Tt(_);l.innerHTML=(_.adapters||[]).map(I=>`<option value="${s(I.name)}" ${I.name===w?"selected":""}>${s(I.displayName||I.name)}</option>`).join(""),$(),Ge("maintModal"),q()},refresh(_){x=_,a.classList.contains("hidden")||$()}}}var pr=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],vn=null,Yn=!1,yn=null,Jn=!1;function mr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((i,p)=>i-p),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let l=[1,2,3,4,5,6,0],o={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return l.filter(i=>n.includes(i)).map(i=>o[i]).join("、")}function fr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Ft(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let l=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",o=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${l} · ${o}`);let i=Array.isArray(e?.presets)?e.presets:[],p=Array.isArray(e?.rules)?e.rules:[],f=Array.isArray(e?.recentEvents)?e.recentEvents:[],u=vn&&i.find(b=>b.id===vn)||null,d=yn&&p.find(b=>b.id===yn)||null,g=i.length>0?i.map(b=>{let W=e.activePresetId===b.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${W?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(b.name)}</strong>
                ${W?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${b.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(b.description)}</div>`:""}
              <div class="card-meta">${fr(b)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(b.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(b.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(b.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',m=new Map(i.map(b=>[b.id,b])),h=p.length>0?p.map(b=>{let W=m.get(b.presetId),U=b.timeOfDay==="00:00"?"00:00 (午夜/24:00)":b.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${b.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(U)}</span>
                <span class="tag">${s(mr(b.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(W?W.name:b.presetId)}</strong>
                ${b.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(b.name||"")}${b.lastTriggeredAtUtc?` · 上次触发：${st(b.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(b.id)}" data-next-enabled="${b.enabled?"0":"1"}">${b.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(b.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(b.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',M=f.length>0?f.slice(0,10).map(b=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${b.triggerSource==="schedule"?"tag-branch":""}">${b.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(b.presetName)}</strong>
            <span class="text-muted"> · ${s(b.summary)}</span>
            ${b.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(b.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${st(b.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',B=u?.dispatchPaused===!0?"pause":u?.dispatchPaused===!1?"resume":"keep",x=u?.suspendActiveSessions===!0?"suspend":u?.suspendActiveSessions===!1?"resume":"keep",C=Yn?`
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
            <option value="keep" ${B==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${B==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${B==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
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
  `:"",$=d?.daysOfWeek||[1,2,3,4,5],S=Jn?`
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
            ${i.map(b=>`<option value="${s(b.id)}" ${d?.presetId===b.id?"selected":""}>${s(b.name)}</option>`).join("")}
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
          ${pr.map(b=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${b.value}" ${$.includes(b.value)?"checked":""} />
              <span>${b.label}</span>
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
      ${C}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${i.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${h}
      ${S}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${M}
    </div>
  `;let q=n.querySelector("#perfPlanGlobalEnabled");q&&(q.onchange=()=>{t.onSetEnabled(q.checked).then(b=>{t.onShowToast(b.enabled?"已启用自动性能计划":"已暂停自动性能计划"),Ft(b,t)}).catch(b=>t.onShowToast(`切换失败：${b.message}`))});let _=n.querySelector("#perfApplyTemplateBtn");_&&(_.onclick=async()=>{try{let b=i.length>0||p.length>0,W=!1;if(b){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;W=!1}let U=await t.onApplyTemplate(W);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),Ft(U,t)}catch(b){t.onShowToast(`载入模板失败：${b.message}`)}});let w=n.querySelector("#perfAddPresetBtn");w&&(w.onclick=()=>{vn=null,Yn=!0,Ft(e,t)});let I=n.querySelector("#perfCancelPresetFormBtn");I&&(I.onclick=()=>{vn=null,Yn=!1,Ft(e,t)});let E=n.querySelector("#perfPresetForm");E&&(E.onsubmit=async b=>{b.preventDefault();let W=(n.querySelector("#perfPresetName")?.value||"").trim(),U=(n.querySelector("#perfPresetDesc")?.value||"").trim(),F=n.querySelector("#perfPresetDispatch")?.value||"keep",L=n.querySelector("#perfPresetSessions")?.value||"keep",K=(n.querySelector("#perfPresetCpu")?.value||"").trim(),r=(n.querySelector("#perfPresetCores")?.value||"").trim(),c=(n.querySelector("#perfPresetConc")?.value||"").trim(),y=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),A={id:vn||"",name:W,description:U,dispatchPaused:F==="pause"?!0:F==="resume"?!1:null,suspendActiveSessions:L==="suspend"?!0:L==="resume"?!1:null,maxCpuPerformancePercent:K!==""?Number(K):null,testMaxCpuCores:r!==""?Number(r):null,maxConcurrency:c!==""?Number(c):null,maxConcurrentTestRuns:y!==""?Number(y):null};try{let D=await t.onSavePreset(A);vn=null,Yn=!1,t.onShowToast(`已保存性能预设「${W}」`),Ft(D,t)}catch(D){t.onShowToast(`保存预设失败：${D.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(b=>{b.onclick=async()=>{let W=b.dataset.presetId||"";b.disabled=!0;try{let U=await t.onApplyPreset(W,!1);t.onShowToast(U.record.succeeded?`已应用预设「${U.record.presetName}」：${U.record.summary}`:`预设「${U.record.presetName}」部分失败：${U.record.errorMessage||U.record.summary}`),Ft(U.snapshot,t)}catch(U){t.onShowToast(`应用预设失败：${U.message}`)}finally{b.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(b=>{b.onclick=()=>{vn=b.dataset.presetId||null,Yn=!0,Ft(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(b=>{b.onclick=async()=>{try{let W=b.dataset.presetId||"",U=i.find(K=>K.id===W);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${U?.name||W}」吗？`,"删除",!0))return;let L=await t.onDeletePreset(W);vn===W&&(vn=null,Yn=!1),t.onShowToast("已删除性能预设"),Ft(L,t)}catch(W){t.onShowToast(`删除失败：${W.message}`)}}});let H=n.querySelector("#perfAddRuleBtn");H&&(H.onclick=()=>{yn=null,Jn=!0,Ft(e,t)});let O=n.querySelector("#perfCancelRuleFormBtn");O&&(O.onclick=()=>{yn=null,Jn=!1,Ft(e,t)});let G=b=>{n.querySelectorAll(".perf-rule-day-cb").forEach(W=>{W.checked=b.includes(Number(W.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>G([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>G([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>G([0,6]));let X=n.querySelector("#perfRuleForm");X&&(X.onsubmit=async b=>{b.preventDefault();let W=(n.querySelector("#perfRuleTime")?.value||"").trim(),U=n.querySelector("#perfRulePreset")?.value||"",F=(n.querySelector("#perfRuleName")?.value||"").trim(),L=n.querySelector("#perfRuleNotify")?.checked??!0,K=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(r=>r.checked).map(r=>Number(r.value));try{let r=await t.onSaveRule({id:yn||"",name:F,enabled:d?.enabled??!0,presetId:U,daysOfWeek:K,timeOfDay:W,notifyOnTrigger:L});yn=null,Jn=!1,t.onShowToast("已保存定时计划规则"),Ft(r,t)}catch(r){t.onShowToast(`保存规则失败：${r.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(b=>{b.onclick=async()=>{let W=b.dataset.ruleId||"",U=b.dataset.nextEnabled==="1";try{let F=await t.onToggleRule(W,U);t.onShowToast(U?"已启用定时规则":"已停用定时规则"),Ft(F,t)}catch(F){t.onShowToast(`操作失败：${F.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(b=>{b.onclick=()=>{yn=b.dataset.ruleId||null,Jn=!0,Ft(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(b=>{b.onclick=async()=>{let W=b.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let F=await t.onDeleteRule(W);yn===W&&(yn=null,Jn=!1),t.onShowToast("已删除定时规则"),Ft(F,t)}catch(F){t.onShowToast(`删除失败：${F.message}`)}}})}function To(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,i)=>{let p=o.name===t?1:0,f=i.name===t?1:0;if(p!==f)return f-p;let u=o.isAvailable?1:0,d=i.isAvailable?1:0;return u!==d?d-u:o.name.localeCompare(i.name)}).map(o=>{let i=o.displayName?.trim()||o.name,p=!!(t&&o.name===t),f=!!o.capabilities?.supportsLiveProbe,u=!!o.capabilities?.supportsDynamicModelSync,d=!!o.capabilities?.supportsConnectionConfig,g=o.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(o.transportKind)}</span>`:"",m=p?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",h=f||u||d?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${f?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="探活检查 ${s(i)} 连接状态">探活</button>`:""}
           ${u?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="刷新并同步 ${s(i)} 可用模型列表">刷新模型</button>`:""}
           ${d?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${s(i)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(i)}: ${o.isAvailable?"就绪":"未连"}
            </span>
            ${m}
            ${g}
          </div>
          ${h}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function xo(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function gr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function hr(e){return`pwsh -File "${e}"`}function vr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function Mo(e,t,n="auto"){let a=t.getBoundingClientRect(),l=window.innerWidth,o=window.innerHeight,i=10;e.style.left="0px",e.style.right="auto";let p=e.offsetWidth||320,f=e.offsetHeight||0,d=n==="left"||n==="auto"&&a.left+a.width/2<l/2?a.left:a.right-p,g=Math.max(i,l-p-i),m=Math.max(i,Math.min(d,g));e.style.left=`${Math.round(m)}px`,e.style.right="auto";let h=a.bottom+6,M=h;if(f>0&&h+f>o-i&&a.top-f-6>=i)M=a.top-f-6;else{let B=f>0?Math.min(f,o-i*2):Math.min(200,o-i*2),x=Math.max(i,o-B-i);M=Math.max(i,Math.min(h,x))}e.style.top=`${Math.round(M)}px`}function ga(e,t,n){let a=t.mergeQueue,l=t.testQueue,o=a?.active,i=a?.queued||[],p=l?.running||[],f=l?.queued||[],u=l?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,d=!!(t.snapshot?.queuesPaused||a?.queuesPaused||l?.queuesPaused),g=!!t.snapshot?.hibernateActive,m=o?p.find(E=>E.taskId===o.taskId&&E.kind==="MergeVerify"):void 0,h=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${As(o,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',M=i.length>0?i.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${E.queuePosition}</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${s(E.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${E.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${E.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${E.estimatedWaitMs?`<span class="text-muted">预计等 ~${ut(E.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${E.priority}</span>
          </div>
        </div>
      `).join(""):"",B=p.length>0?p.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${E.taskId}</span> <strong>${s(E.taskTitle)}</strong></span>
          </div>
          ${ps(E,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',x=f.length>0?f.map(E=>`
        <div class="queue-entry" data-pop-task="${E.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${E.queuePosition} 位</strong> <span class="task-key task-key-sm">#${E.taskId}</span> ${s(E.taskTitle)}</span>
            <span class="test-progress-meta">${E.estimatedRemainingMs?`约等 ~${ut(E.estimatedRemainingMs)}`:s(E.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",C=d&&!g?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",$=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",S=(l?.diagnostics||[]).filter(E=>E.severity==="Warning"||E.severity==="Error"),q=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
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
    ${C}
    ${$}
    ${q}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(o?1:0)+i.length}</span>
        </div>
        ${h}
        ${M?`<div class="text-muted" style="margin-top:4px;">等待顺位（${i.length}）</div>${M}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${p.length}/${u} · 队 ${f.length}</span>
        </div>
        ${B}
        ${x?`<div class="text-muted" style="margin-top:4px;">排队名单（${f.length}）</div>${x}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(E=>{E.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(E.dataset.popTask))}});let _=e.querySelector("#popToggleQueuesPausedBtn");_&&!g&&(_.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!d)});let w=e.querySelector("#popResumeQueuesBtn");w&&(w.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let I=e.querySelector("#popUnlockMergeBtn");if(I&&a?.mergeLockTaskId){let E=a.mergeLockTaskId;I.onclick=()=>{(async()=>await it(`确定手动解除工单 #${E} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let E of["popOpenProfilerBtn","popBannerProfilerBtn"]){let H=e.querySelector(`#${E}`);H&&n.onOpenTestProfilerModal&&(H.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function js(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:l,adapters:o,testQueue:i}=t,p=t.hasActiveRepository!==!1&&!!l,f=l?.maxConcurrency??8,u=i?.maxConcurrentTestRuns??l?.maxConcurrentTestRuns??1,d=Math.max(1,l?.totalLogicalProcessors??16),g=l?.testMaxCpuCores??0,m=g>0&&g<d?`${g}/${d}`:`不限(${d})`,h=(o||[]).find(L=>L.name==="antigravity"),M=e.dataset.antigravityConnectOpen==="1",B=gr(t),x=hr(B),C=vr(B),$=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",S=To(o,$,M),q=p&&l?`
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
          <div class="text-muted">运行中 ${i?.activeCount??0} · 排队 ${i?.queuedCount??0}</div>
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
    ${q}
    ${yr(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${$?`<span class="text-muted" style="font-size:11px;">默认：${s($)}</span>`:""}
      </div>
      ${S}
      ${h?`
      <div id="resAntigravityForm" class="${M?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(C)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(x)}">复制脚本命令</button>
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
  `;let _=e.querySelector("#resDecConc");_&&(_.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,f-1))});let w=e.querySelector("#resIncConc");w&&(w.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,f+1))});let I=e.querySelector("#resDecTest");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,u-1))});let E=e.querySelector("#resIncTest");E&&(E.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,u+1))});let H=e.querySelector("#resDecCores");H&&(H.onclick=()=>{if(d<=1)return;let L=g<=0||g>=d?d-1:Math.max(1,g-1);n.onUpdateRuntime(void 0,void 0,void 0,L)});let O=e.querySelector("#resIncCores");O&&(O.onclick=()=>{if(g<=0||g>=d)return;let L=g+1>=d?0:g+1;n.onUpdateRuntime(void 0,void 0,void 0,L)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(L=>{L.onclick=()=>{let K=L.dataset.presetId||"";!K||!n.onApplyPerformancePreset||(L.disabled=!0,n.onApplyPerformancePreset(K).finally(()=>{L.disabled=!1}))}});let G=e.querySelector("#resProbeAntigravityBtn");G&&(G.onclick=()=>{n.onProbeAntigravity&&(G.disabled=!0,G.textContent="检测中...",n.onProbeAntigravity().finally(()=>{G.disabled=!1,G.textContent="重连检测"}))});let X=e.querySelector("#resToggleConnectBtn"),b=e.querySelector("#resAntigravityForm");X&&b&&(X.onclick=()=>{let L=b.classList.contains("hidden");e.dataset.antigravityConnectOpen=L?"1":"0",b.classList.toggle("hidden",!L),X.textContent=L?"收起配置":"连接配置"});let W=e.querySelector("#resCopyChatPromptBtn");W&&(W.onclick=()=>{navigator.clipboard?.writeText(C).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${C}`)})});let U=e.querySelector("#resCopySyncCmdBtn");U&&(U.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${x}`)})});let F=e.querySelector("#resAgSubmitBtn");F&&(F.onclick=()=>{if(!n.onConnectAntigravity)return;let L=e.querySelector("#resAgAddress")?.value.trim()??"",K=e.querySelector("#resAgToken")?.value.trim()??"",r=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!L||!K){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}F.disabled=!0,F.textContent="连接中...",n.onConnectAntigravity({lsAddress:L,csrfToken:K,projectId:r||void 0}).then(c=>{c?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{F.disabled=!1,F.textContent="连接"})}),xo(e,n)}function yr(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",l=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var Io=!1,Fe=null;function ws(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function _s(e){if(!Fe)return;let t=Fe.resolve;Fe=null,Ne("pathPickerModal"),t(e)}async function sn(e){if(!Fe)return;let t=ws();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Fe.transport.browseFileSystem({path:e,mode:Fe.mode,includeHidden:Fe.includeHidden});if(!Fe)return;Fe.lastResult=n,Fe.currentPath=n.currentPath||"",Fe.mode==="directory"&&(Fe.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),va()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function va(){if(!Fe||!Fe.lastResult)return;let e=ws(),t=Fe.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Fe.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let i=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${be(i,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{sn(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${be("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((o,i,p)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${i===p.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let i=o.dataset.ppCrumb||"";sn(i==="__roots__"?"__roots__":i)}});let a=Fe.filterText.trim().toLowerCase(),l=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));l.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=l.map(o=>{let i=!!(Fe?.selectedPath&&Fe.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),p=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",f=o.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",u=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",d=o.isDirectory||Fe?.mode==="all"?`<button type="button" class="btn btn-xs ${i?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">选中</button>`:"",g=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${i?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${be(p,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${f}
            </div>
            <div class="path-entry-actions">
              ${u}
              ${g}
              ${d}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let i=o.dataset.ppRow||"",p=o.dataset.ppDir==="1";o.onclick=()=>{Fe&&(p?sn(i):(Fe.selectedPath=i,ha(),va()))},o.ondblclick=()=>{Fe&&(!p||Fe.mode==="directory")&&_s(i)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=i=>{i.stopPropagation(),Fe&&(Fe.selectedPath=o.dataset.ppSelect||"",ha(),e.listEl.querySelectorAll("[data-pp-row]").forEach(p=>{let f=(p.dataset.ppRow||"").toLowerCase()===Fe?.selectedPath.toLowerCase();p.classList.toggle("is-selected",f)}))}})),ha()}function ha(){if(!Fe)return;let e=ws(),t=Fe.selectedPath||Fe.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function br(){if(Io)return;Io=!0;let e=ws();Je({id:"pathPickerModal",onClose:()=>{if(Fe){let n=Fe.resolve;Fe=null,n(null)}}}),e.closeBtn.onclick=()=>_s(null),e.cancelBtn.onclick=()=>_s(null),e.confirmBtn.onclick=()=>{let n=Fe?.selectedPath||Fe?.currentPath||"";n&&_s(n)},e.goBtn.onclick=()=>{sn(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),sn(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Fe?.lastResult&&sn(Fe.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{sn("__roots__")},e.refreshBtn.onclick=()=>{Fe&&sn(Fe.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Fe&&(Fe.includeHidden=e.hiddenCb.checked,sn(Fe.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Fe&&(Fe.filterText=e.filterInput.value,va())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Fe||!Fe.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){T("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Fe.transport.createDirectory(Fe.currentPath,n);e.newFolderWrap.classList.add("hidden"),T(`已创建目录：${a.name}`),await sn(a.fullPath)}catch(a){T(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function wr(e,t={}){br(),Fe&&(Fe.resolve(null),Fe=null);let n=ws();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Fe={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Ge("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),sn(t.initialPath?.trim()||void 0)})}function ks(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let l=e.parentElement;l&&(l.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"浏览并选择路径",o.innerHTML=`${be("folder",13)}<span>选择路径</span>`,o.onclick=()=>{wr(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(i=>{i&&(e.value=i,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function kr(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function Po(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function Bo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function Vs(e,t,n){let a=t.repositories||[],l=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(i=>{let p=!!(l&&i.id===l),f=i.exists?i.loadError?'<span class="tag tag-warn">加载异常</span>':i.runningTaskCount>0||i.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${i.runningTaskCount}${i.mergeQueuedCount>0?` · 合并 ${i.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${i.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${p?"is-active":""}" data-switch-repo="${s(i.id)}" title="${s(i.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${p?"✓ ":""}${s(i.name)} <span class="text-muted" style="font-weight:400;">· ${s(i.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${Po(i.vcsKind)}
              ${Bo(i)}
              ${(i.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="默认允许范围：${s(i.defaultAllowedScopes.join(", "))}">限范围</span>`:""}
              ${i.requireWalkthroughByDefault?'<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>':""}
              ${i.requireParentAuditRound===!1?'<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>':""}
              ${f}
            </div>
          </div>
          <div class="repo-switcher-path mono">${s(i.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${be("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${a.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${be("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${be("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(i=>{i.onclick=()=>{let p=i.dataset.switchRepo||"";if(!p||p===l){e.classList.add("hidden");return}i.disabled=!0,n.onSwitchRepo(p).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Eo(e,t,n,a){let l=t.adapters||[],o=t.userConfig,i=o?.defaultAdapter||"auto",p=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",f=[`<option value="auto"${i==="auto"?" selected":""}>自动选择可用运行环境${p?`（当前：${s(p)}）`:""}</option>`,...l.map(x=>{let C=x.displayName||x.name,$=x.isAvailable?"就绪":"未连";return`<option value="${s(x.name)}"${i===x.name?" selected":""}>${s(C)} (${$})</option>`})].join(""),u=l.map(x=>`
    <span class="tag ${x.isAvailable?"tag-hash":""}" title="${s(x.statusSummary)}">
      ${s(x.displayName||x.name)}: ${x.isAvailable?"就绪":"未连"}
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
          <h3>${be("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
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
          <h3>${be("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${be("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${be("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,ks(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),ks(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let d=e.querySelector("#emptyAddRepoForm");d.onsubmit=x=>{x.preventDefault();let C=e.querySelector("#emptyAddRepoBtn"),$=e.querySelector("#emptyAddRepoPath").value.trim(),S=e.querySelector("#emptyAddRepoName").value.trim(),q=e.querySelector("#emptyAddRepoBranch").value.trim(),_=e.querySelector("#emptyAddInitGit").checked;$&&(C.disabled=!0,C.textContent="添加中...",n.addOrCreateRepository({path:$,name:S||void 0,baseBranch:q||void 0,createDirectory:!1,initializeGit:_,createInitialCommit:!0,activate:!0}).then(async w=>{T(`已添加仓库：${w.repository.name}`),await a.onRepositoryChanged()}).catch(w=>{T(`添加仓库失败：${w.message}`)}).finally(()=>{C.disabled=!1,C.textContent="添加并进入看板"}))};let g=e.querySelector("#emptyCreateRepoForm");g.onsubmit=x=>{x.preventDefault();let C=e.querySelector("#emptyCreateRepoBtn"),$=e.querySelector("#emptyCreateRepoPath").value.trim(),S=e.querySelector("#emptyCreateRepoName").value.trim(),q=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",_=e.querySelector("#emptyCreateInitCommit").checked;$&&(C.disabled=!0,C.textContent="创建中...",n.addOrCreateRepository({path:$,name:S||void 0,baseBranch:q,createDirectory:!0,initializeGit:!0,createInitialCommit:_,activate:!0}).then(async w=>{T(`已新建并切换到仓库：${w.repository.name}`),await a.onRepositoryChanged()}).catch(w=>{T(`新建仓库失败：${w.message}`)}).finally(()=>{C.disabled=!1,C.textContent="新建并进入看板"}))};let m=e.querySelector("#emptyUserPrefForm"),h=e.querySelector("#emptyPrefAdapter"),M=e.querySelector("#emptyPrefModelHost"),B=Ut(M,{transport:n,boardState:t,adapterName:h.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});h.onchange=()=>{B.setState({adapterName:h.value})},m.onsubmit=x=>{x.preventDefault();let C=h.value,$=B.getValue();n.updateUserConfig({defaultAdapter:C,defaultModel:$}).then(async()=>{T("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(S=>{T(`保存失败：${S.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function Co(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),l=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),i="repos",p=null,f=[],u=null,d=null,g=[],m=()=>{for(let $ of g)$.destroy();g=[]},h=()=>{m(),Ne("repoManagerModal")};Je({id:"repoManagerModal",onClose:h}),document.getElementById("closeRepoManagerBtn").onclick=h,l.onclick=()=>{i="repos";try{B()}catch($){T(`渲染仓库配置面板失败：${$.message}`)}},o.onclick=()=>{i="user";try{B()}catch($){T(`渲染仓库配置面板失败：${$.message}`)}};async function M($){p=$;try{let S=await e.listRepositories();f=S.repositories||[],u=S.activeRepositoryId||null,d=S.userConfig||$?.userConfig||null}catch{f=$?.repositories||[],u=$?.activeRepositoryId||null,d=$?.userConfig||null}try{B()}catch(S){T(`渲染仓库配置面板失败：${S.message}`)}}function B(){l.classList.toggle("active",i==="repos"),o.classList.toggle("active",i==="user"),i==="repos"?x():C()}function x(){m();let $=p?.adapters||[],S=f.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':f.map(w=>{let I=!!(u&&w.id===u),E=w.configuredDefaultAdapter||"",H=[`<option value=""${E?"":" selected"}>跟随用户默认${d?.effectiveDefaultAdapter?`（${s(d.effectiveDefaultAdapter)}）`:""}</option>`,...$.map(b=>{let W=b.displayName||b.name;return`<option value="${s(b.name)}"${E.toLowerCase()===b.name.toLowerCase()?" selected":""}>${s(W)}（${b.isAvailable?"就绪":"未连"}）</option>`})].join(""),O=!!(w.configuredDefaultAdapter||w.configuredDefaultModel),G=w.effectiveDefaultAdapter||d?.effectiveDefaultAdapter||"-",X=w.effectiveDefaultModel||d?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${I?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(w.name)}</strong>
                <span class="tag">${s(w.baseBranch||"main")}</span>
                ${Po(w.vcsKind)}
                ${Bo(w)}
                ${O?`<span class="tag tag-plan" title="仓库级模型覆写：${s(G)} / ${s(X)}">仓级模型</span>`:""}
                ${I?'<span class="tag tag-hash">当前活跃</span>':""}
                ${w.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${w.loadError?`<span class="tag tag-warn" title="${s(w.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${w.activeTaskCount} · 运行 ${w.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(w.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(w.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(w.id)}">${H}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(w.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(w.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${O?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(w.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(G)}</code> / <code>${s(X)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(w.id)}" ${w.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(w.id)}" ${w.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${s(w.id)}">
                    <option value="Agent"${(w.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${w.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${w.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${s(w.id)}">
                    <option value="EnforceWhenDeclared"${(w.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${w.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${w.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${w.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${s(w.id)}">
                    <option value="Auto"${(w.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${w.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${w.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(w.id)}" ${w.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(w.id)}" value="${s((w.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(w.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${I?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(w.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(w.id)}" data-mgr-name="${s(w.name)}">移除</button>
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
    `;for(let w of f){let I=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(w.id)}"]`),E=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(w.id)}"]`),H=a.querySelector(`[data-mgr-save-model="${CSS.escape(w.id)}"]`),O=a.querySelector(`[data-mgr-reset-model="${CSS.escape(w.id)}"]`);if(!I||!E||!H)continue;let G=Ut(E,{transport:e,boardState:p,adapterName:I.value||"auto",value:w.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});g.push(G),I.onchange=()=>{G.setState({adapterName:I.value||"auto"})},H.onclick=()=>{H.disabled=!0,H.textContent="保存中...",e.updateRepositorySettings(w.id,{defaultAdapter:I.value,defaultModel:G.getValue()}).then(async X=>{f=X.repositories||f;let b=X.syncedTaskCount??0,W=b>0?`（已同步更新 ${b} 个未开始工单）`:"";T(`已保存「${X.repository.name}」默认模型配置${W}`),await t.onUserConfigUpdated(),x()}).catch(X=>{T(`保存仓库模型配置失败：${X.message}`)}).finally(()=>{H.disabled=!1,H.textContent="保存模型"})},O&&(O.onclick=()=>{O.disabled=!0,e.updateRepositorySettings(w.id,{defaultAdapter:"",defaultModel:""}).then(async X=>{f=X.repositories||f;let b=X.syncedTaskCount??0,W=b>0?`（已同步更新 ${b} 个未开始工单）`:"";T(`已恢复「${X.repository.name}」跟随用户默认模型${W}`),await t.onUserConfigUpdated(),x()}).catch(X=>{T(`恢复默认失败：${X.message}`)}).finally(()=>{O.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(w=>{w.onchange=()=>{let I=w.dataset.mgrWtToggle||"";if(!I)return;let E=w.checked;w.disabled=!0,e.updateRepositorySettings(I,{requireWalkthrough:E}).then(async H=>{f=H.repositories||f,T(`已为仓库「${H.repository.name}」${E?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(H=>{w.checked=!E,T(`更新仓库 Walkthrough 开关失败：${H.message}`)}).finally(()=>{w.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(w=>{w.onchange=()=>{let I=w.dataset.mgrAuditToggle||"";if(!I)return;let E=w.checked;w.disabled=!0,e.updateRepositorySettings(I,{requireParentAuditRound:E}).then(async H=>{f=H.repositories||f,T(`已为仓库「${H.repository.name}」${E?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(H=>{w.checked=!E,T(`更新父单独立审计开关失败：${H.message}`)}).finally(()=>{w.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(w=>{let I=w.dataset.mgrReviewPolicy||"",E=w.value;w.dataset.prev=E,w.onchange=()=>{if(!I)return;let H=w.value,O=w.dataset.prev||"Agent";w.disabled=!0,e.updateRepositorySettings(I,{reviewPolicy:H}).then(async G=>{f=G.repositories||f,w.dataset.prev=H,T(`已将「${G.repository.name}」最低审阅策略设为 ${H}`),await t.onUserConfigUpdated()}).catch(G=>{w.value=O,T(`更新审阅策略失败：${G.message}`)}).finally(()=>{w.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(w=>{let I=w.dataset.mgrScopeMode||"",E=w.value;w.dataset.prev=E,w.onchange=()=>{if(!I)return;let H=w.value,O=w.dataset.prev||"EnforceWhenDeclared";w.disabled=!0,e.updateRepositorySettings(I,{scopeEnforcement:H}).then(async G=>{f=G.repositories||f,w.dataset.prev=H,T(`已将「${G.repository.name}」范围校验模式设为 ${H}`),await t.onUserConfigUpdated()}).catch(G=>{w.value=O,T(`更新范围校验模式失败：${G.message}`)}).finally(()=>{w.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(w=>{let I=w.dataset.mgrIsolationMode||"",E=w.value;w.dataset.prev=E,w.onchange=()=>{if(!I)return;let H=w.value,O=w.dataset.prev||"Auto";w.disabled=!0,e.updateRepositorySettings(I,{workspaceIsolationMode:H}).then(async G=>{f=G.repositories||f,w.dataset.prev=H,T(`已将「${G.repository.name}」隔离策略设为 ${H}`),await t.onUserConfigUpdated(),await M(p)}).catch(G=>{w.value=O,T(`更新隔离策略失败：${G.message}`)}).finally(()=>{w.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(w=>{w.onchange=()=>{let I=w.dataset.mgrSelfExpand||"";if(!I)return;let E=w.checked;w.disabled=!0,e.updateRepositorySettings(I,{allowAgentSelfExpandScope:E}).then(async H=>{f=H.repositories||f,T(`已为「${H.repository.name}」${E?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(H=>{w.checked=!E,T(`更新自批扩范围开关失败：${H.message}`)}).finally(()=>{w.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(w=>{let I=w.dataset.mgrSaveScopes||"",E=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(I)}"]`),H=()=>{if(!I||!E)return;let O=kr(E.value);w.disabled=!0,w.textContent="保存中...",e.updateRepositorySettings(I,{defaultAllowedScopes:O}).then(async G=>{f=G.repositories||f;let X=G.repository.defaultAllowedScopes||[];E.value=X.join(", "),T(X.length>0?`已保存「${G.repository.name}」默认允许范围（${X.length} 条）`:`已清空「${G.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(G=>{T(`保存默认范围失败：${G.message}`)}).finally(()=>{w.disabled=!1,w.textContent="保存范围"})};w.onclick=H,E&&(E.onkeydown=O=>{O.key==="Enter"&&(O.preventDefault(),H())})}),a.querySelectorAll("[data-mgr-switch]").forEach(w=>{w.onclick=()=>{let I=w.dataset.mgrSwitch||"";I&&(w.disabled=!0,e.switchRepository(I).then(async E=>{T(`已切换仓库：${E.repository.name}`),h(),await t.onRepositoryChanged()}).catch(E=>{T(`切换失败：${E.message}`),w.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(w=>{w.onclick=()=>{let I=w.dataset.mgrRemove||"",E=w.dataset.mgrName||I;I&&(async()=>{if(await it(`确定将仓库「${E}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(I,!1),T(`已移除仓库登记：${E}`),await t.onRepositoryChanged(),await M(p)}catch(O){let G=O.message;if(G.includes("force=true"))try{if(!await it(`${G}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(I,!0),T(`已强制移除仓库登记：${E}`),await t.onRepositoryChanged(),await M(p)}catch(X){T(`强制移除失败：${X.message}`)}else T(`移除失败：${G}`)}})()}});let q=a.querySelector("#mgrRepoPath");ks(q,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let _=a.querySelector("#mgrAddRepoForm");_.onsubmit=w=>{w.preventDefault();let I=a.querySelector("#mgrAddRepoSubmitBtn"),E=a.querySelector("#mgrRepoPath").value.trim(),H=a.querySelector("#mgrRepoName").value.trim(),O=a.querySelector("#mgrRepoBranch").value.trim(),G=a.querySelector("#mgrVcsKind")?.value||"Auto",X=a.querySelector("#mgrIsolationMode")?.value||"Auto",b=a.querySelector("#mgrCreateDir").checked,W=a.querySelector("#mgrInitGit").checked||b&&(G==="Auto"||G==="Git"),U=a.querySelector("#mgrInitCommit").checked;E&&(I.disabled=!0,I.textContent="处理中...",e.addOrCreateRepository({path:E,name:H||void 0,baseBranch:O||void 0,vcsKind:G,workspaceIsolationMode:X,createDirectory:b,initializeGit:W,createInitialCommit:U,activate:!0}).then(async F=>{T(`已登记并切换到仓库：${F.repository.name}`),h(),await t.onRepositoryChanged()}).catch(F=>{T(`登记仓库失败：${F.message}`)}).finally(()=>{I.disabled=!1,I.textContent="+ 登记并切换"}))}}function C(){m();let $=d,S=p?.adapters||[],q=$?.defaultAdapter||"auto",_=$?.effectiveDefaultAdapter||p?.config?.defaultAdapter||"",w=[`<option value="auto"${q==="auto"?" selected":""}>自动选择可用运行环境${_?`（当前生效：${s(_)}）`:""}</option>`,...S.map(W=>{let U=W.displayName||W.name;return`<option value="${s(W.name)}"${q===W.name?" selected":""}>${s(U)}（${W.isAvailable?"就绪":"未连"}）</option>`})].join(""),I=W=>[`<option value=""${!W||W==="auto"?" selected":""}>跟随默认执行环境${_?`（${s(_)}）`:""}</option>`,...S.map(U=>{let F=U.displayName||U.name;return`<option value="${s(U.name)}"${W.toLowerCase()===U.name.toLowerCase()?" selected":""}>${s(F)}（${U.isAvailable?"就绪":"未连"}）</option>`})].join(""),E=jn.map(W=>{let F=$?.modelTiers?.[W.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${W.badgeClass}">${s(W.label.toUpperCase())}</span>
              <strong>${s(W.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${s(W.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${W.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${W.key}">${I(F)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${W.key}"></div>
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
            <h3 style="margin:0;font-size:13px;">${be("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${E}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${w}</select>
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
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let H=a.querySelector("#ucDefaultAdapter"),O=Ut(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:p,adapterName:H.value,value:$?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});g.push(O);let G={};for(let W of jn){let U=a.querySelector(`#ucTierAdapter_${W.key}`),F=a.querySelector(`#ucTierModelHost_${W.key}`),L=$?.modelTiers?.[W.key],K=U.value||H.value||"auto",r=Ut(F,{transport:e,boardState:p,adapterName:K,value:L?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${W.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});g.push(r),G[W.key]={adapterSelect:U,modelSelector:r},U.onchange=()=>{let y=U.value||H.value||"auto",A=y==="auto"?$?.effectiveDefaultAdapter||p?.config?.defaultAdapter||"":y,D=p?.modelsByAdapter?.[A]||[],v=r.getValue(),R=!v||D.some(P=>P.modelId.toLowerCase()===v.toLowerCase());r.setState({adapterName:y,value:R?v:D[0]?.modelId||""})};let c=a.querySelector(`[data-clear-tier="${W.key}"]`);c&&(c.onclick=()=>{U.value="",r.setState({adapterName:H.value||"auto",value:""})})}H.onchange=()=>{O.setState({adapterName:H.value});for(let W of jn){let U=G[W.key];U.adapterSelect.value||U.modelSelector.setState({adapterName:H.value||"auto"})}};let X=a.querySelector("#ucDefaultWorktreeRoot");ks(X,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let b=a.querySelector("#userConfigForm");b.onsubmit=W=>{W.preventDefault();let U=a.querySelector("#ucSaveBtn"),F=H.value,L=O.getValue(),K=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),r=a.querySelector("#ucServerHost").value.trim(),c=Number(a.querySelector("#ucServerPort").value)||18490,y=a.querySelector("#ucUpdateFeedUrl").value,A={pro:{adapterName:G.pro.adapterSelect.value,model:G.pro.modelSelector.getValue()},flash:{adapterName:G.flash.adapterSelect.value,model:G.flash.modelSelector.getValue()},lite:{adapterName:G.lite.adapterSelect.value,model:G.lite.modelSelector.getValue()}};U.disabled=!0,e.updateUserConfig({defaultAdapter:F,defaultModel:L,modelTiers:A,defaultWorktreeRoot:K,serverHost:r,serverPort:c,updateFeedUrl:y.trim()}).then(async D=>{d=D,p&&(p.userConfig=D);let v=D.syncedTaskCount??0,R=v>0?`（已同步更新 ${v} 个未开始工单）`:"";T(`逐用户配置与模型档位已保存${R}`),await t.onUserConfigUpdated(),C()}).catch(D=>{T(`保存失败：${D.message}`)}).finally(()=>{U.disabled=!1})}}return{open($,S="repos"){i=S,Ge("repoManagerModal"),M($)},close:h}}function Lo(e,t,n,a){let l=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),p=document.getElementById("scheduleFormTitle"),f=document.getElementById("schName"),u=document.getElementById("schKind"),d=document.getElementById("schIntervalWrap"),g=document.getElementById("schCronWrap"),m=document.getElementById("schIntervalMinutes"),h=document.getElementById("schCronExpr"),M=document.getElementById("schCronPreset"),B=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),C=document.getElementById("schTitleTemplate"),$=document.getElementById("schDesc"),S=document.getElementById("schPriority"),q=document.getElementById("schMode"),_=document.getElementById("schWorkflowWrap"),w=document.getElementById("schWorkflowId"),I=document.getElementById("schWorkflowMeta"),E=document.getElementById("schWorkflowInputsHost"),H=document.getElementById("schAutoMerge"),O=document.getElementById("schTierShortcutHost"),G=document.getElementById("schAdapter"),X=document.getElementById("schModelSelectorHost"),b=document.getElementById("schPreset"),W=document.getElementById("schTagPicker"),U=document.getElementById("schEnabled"),F=document.getElementById("schPublish"),L=null,K=null,r=new Set,c=null,y=[],A=[],D={},v=0,R=()=>{let Z=u.value==="Cron";d.classList.toggle("hidden",Z),g.classList.toggle("hidden",!Z)},P=async(Z,ye=!0)=>{try{let V=q.value==="Workflow";if(_.classList.toggle("hidden",!V),!V){I.textContent="",E.classList.add("hidden"),E.innerHTML="";return}let se=++v;D=ye?{...D,...Vt(E)}:{};let ie=Z!==void 0?Z||"":w.value;ie&&!Array.from(w.options).some(ce=>ce.value===ie)&&(w.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(ie)}">${s(ie)}</option>`,w.value=ie);try{y=await dn(e,L?.activeRepositoryId)}catch{y=[]}if(se!==v)return;w.innerHTML=ln(y,ie),w.value=ie;let ue=y.find(ce=>ce.canonicalRef===ie);if(I.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ie){A=[],E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{A=await cn(e,ie)}catch{A=[]}if(se!==v)return;E.innerHTML=$n(A,D,!1,"sch")}catch{}},Q=()=>{Tn(O,L,{adapterName:G.value,model:c?.getValue()||""},{onSelectTier:(Z,ye)=>{if(G.value==="auto")ee("auto",Z);else if(ye.isConfigured){let V=(L?.adapters||[]).find(se=>se.name.toLowerCase()===ye.adapterName.toLowerCase());V&&(G.value=V.name),ee(G.value,ye.model)}else ee(G.value,Z),T(`${Z.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);Q()},onOpenTierConfig:a})},ee=(Z,ye)=>{if(!L)return;let V=Z==="auto",se=V?Tt(L):Z,ie=L.modelsByAdapter?.[se]||[],ue=ye??(V?"flash":L.config.defaultModel||ie[0]?.modelId||"pro");c?c.setState({boardState:L,adapterName:Z,value:ue,includeTierOptions:V}):c=Ut(X,{transport:e,boardState:L,adapterName:Z,value:ue,allowEmpty:!1,includeTierOptions:V,allowCustom:!0,onChange:()=>Q()}),Q()},N=(Z,ye,V)=>{if(!L)return;let se=Tt(L),ie=L.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(se)}）</option>`,...ie.map(Pe=>`<option value="${s(Pe.name)}">${s(Pe.displayName||Pe.name)} (${Pe.isAvailable?"就绪":"未连"})</option>`)];Z&&Z!=="auto"&&!ie.some(Pe=>Pe.name===Z)&&ue.push(`<option value="${s(Z)}">${s(Z)}</option>`),G.innerHTML=ue.join("");let ce=Z||se;G.value=ce,ee(ce,ye);let Ie=[...new Set(["default",...L.config?.verifyPresets||[],"skip"])];b.innerHTML=Ie.map(Pe=>`<option value="${s(Pe)}">${Pe==="default"?"默认验证":Pe==="skip"?"跳过验证":s(Pe)}</option>`).join(""),b.value=V||"default";let Te=tn(L.snapshot?.tags||[]);if(Te.length===0){W.innerHTML='<div class="empty-col">暂无标签</div>';return}W.innerHTML=Te.map(({tag:Pe,depth:ge})=>`
      <label class="picker-row" style="padding-left:${ge*14+4}px;">
        <input type="checkbox" data-sch-tag="${Pe.id}" ${r.has(Pe.id)?"checked":""} />
        <span class="color-dot" style="background:${s(Pe.color)};"></span>
        <span class="picker-text">${s(Pe.name)}</span>
      </label>
    `).join(""),W.querySelectorAll("[data-sch-tag]").forEach(Pe=>{Pe.onchange=()=>{let ge=Number(Pe.dataset.schTag);Pe.checked?r.add(ge):r.delete(ge)}})},Y=()=>{K=null,r=new Set,p.textContent="新建定时任务",i.reset(),u.value="Interval",m.value="60",h.value="0 9 * * *",M.value="",B.value="",x.value="0",S.value="50",q.value="AutoImplement",w.innerHTML='<option value="">— 请选择工作流模板 —</option>',w.value="",A=[],D={},H.value=L?.config.autoMergeByDefault===!1?"false":"true",U.checked=!0,F.checked=!0,R(),P("",!1),N()},ne=Z=>{if(K=Z.id,r=new Set(Z.tagIds||[]),p.textContent=`编辑定时任务 #${Z.id}：${Z.name}`,f.value=Z.name,u.value=Z.scheduleKind,m.value=String(Z.intervalMinutes||60),h.value=Z.cronExpression||"0 9 * * *",M.value="",B.value=Z.precheckCommand||"",x.value=String(typeof Z.precheckTimeoutSeconds=="number"&&Z.precheckTimeoutSeconds>=0?Z.precheckTimeoutSeconds:0),C.value=Z.taskTitleTemplate,$.value=Z.taskDescription||"",S.value=String(Z.priority),!Array.from(q.options).some(V=>V.value===Z.executionMode)&&Z.executionMode){let V=document.createElement("option");V.value=Z.executionMode,V.textContent=Z.executionMode,V.hidden=!0,q.appendChild(V)}q.value=Z.executionMode||"AutoImplement";let ye=Z.workflowId||"";w.innerHTML=ye?`<option value="">— 请选择工作流模板 —</option><option value="${s(ye)}">${s(ye)}</option>`:'<option value="">— 请选择工作流模板 —</option>',w.value=ye,H.value=Z.autoMerge?"true":"false",U.checked=Z.enabled,F.checked=Z.publishImmediately,D=Z.workflowInputs?{...Z.workflowInputs}:{},R(),P(ye,!0),N(Z.adapterName,Z.model,Z.verifyPreset)},z=Z=>{if(Z.scheduleKind==="Cron")return`Cron: ${Z.cronExpression||"-"}`;let ye=Z.intervalMinutes;return ye%1440===0?`每 ${ye/1440} 天`:ye%60===0?`每 ${ye/60} 小时`:`每 ${ye} 分钟`},oe=Z=>{let ye=!!(Z.precheckCommand&&Z.precheckCommand.trim()),V=Z.lastPrecheckOutcome&&Z.lastPrecheckOutcome!=="None";if(!ye&&!V&&(Z.healthySkipCount||0)<=0)return"";let se=os(Z.lastPrecheckOutcome),ie=Z.precheckTimeoutSeconds>0?`${Z.precheckTimeoutSeconds}s`:"不限时",ue=Z.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(st(Z.lastPrecheckAtUtc))}</span>`:"",ce=ye?`<div class="schedule-precheck-cmd" title="${s(Z.precheckCommand)}">命令 (${ie})：${s(Z.precheckCommand)}</div>`:"",Ie=Z.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(Z.lastPrecheckSummary)}">${s(Z.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${se.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${se.tagClass}">${s(se.label)}</span>
            <span class="tag">健康跳过 ${Z.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${ce}
        ${Ie}
      </div>
    `},ve=()=>{if(!L)return;let Z=L.snapshot?.scheduledTasks||[];if(Z.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}o.innerHTML=Z.map(V=>{let se=V.lastTaskStatus?Pt[V.lastTaskStatus]||V.lastTaskStatus:"已移除",ie=!!(V.lastTaskId&&V.lastTaskStatus&&!["Done","Cancelled"].includes(V.lastTaskStatus)),ue=!!(V.precheckCommand&&V.precheckCommand.trim()),ce=os(V.lastPrecheckOutcome),Ie=V.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${V.lastTaskId}">上次工单 #${V.lastTaskId} [${s(se)}]</button>`:'<span class="task-id">尚未触发建单</span>',Te=oe(V),Pe=V.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(V.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${V.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${V.lastTaskId}">查看阻塞工单 #${V.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${V.id}">消除警告</button>
            </div>
          </div>
        `:"",ge=ue||V.lastPrecheckOutcome&&V.lastPrecheckOutcome!=="None"?`<span class="tag ${ce.tagClass}">${s(ce.label)}</span>`:"",Be=ue||(V.healthySkipCount||0)>0?` · 健康跳过 ${V.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${V.hasOverlapWarning||V.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(V.name)}</strong>
              <span class="tag ${V.enabled?"tag-hash":""}">${V.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(z(V))}</span>
              ${V.executionMode==="Workflow"||V.workflowId?`<span class="tag tag-wf">WF:${s(rn(V.workflowId)||"Workflow")}</span>`:""}
              ${ge}
              ${!ue&&ie?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${V.id} · 建单 ${V.triggerCount} 次${Be}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(V.taskTitleTemplate)} · ${s(V.model)} · P${V.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${V.enabled?s(st(V.nextRunAtUtc)):"已停用"}</strong>
            ${V.lastTriggeredAtUtc?` · 上次建单：${s(st(V.lastTriggeredAtUtc))}`:""}
          </div>
          ${Te}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${Ie}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${V.id}" data-next-enabled="${V.enabled?"false":"true"}">${V.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${V.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${V.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${V.id}">删除</button>
            </div>
          </div>
          ${Pe}
        </div>
      `}).join("");let ye=new Map(Z.map(V=>[V.id,V]));o.querySelectorAll("[data-jump-sch-task]").forEach(V=>{V.onclick=()=>{Ne("scheduleModal"),n(Number(V.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(V=>{V.onclick=()=>{let se=Number(V.dataset.toggleSch),ie=V.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(se,ie),T(ie?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){T(`切换失败：${ue.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(V=>{V.onclick=()=>{let se=Number(V.dataset.triggerSch),ie=V.textContent||"立即触发";V.disabled=!0,V.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(se);T(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){T(`触发失败：${ue.message}`)}finally{V.disabled=!1,V.textContent=ie}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(V=>{V.onclick=()=>{let se=Number(V.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(se),T("警告标识已消除"),await t()}catch(ie){T(`消除失败：${ie.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(V=>{V.onclick=()=>{let se=ye.get(Number(V.dataset.editSch));se&&ne(se)}}),o.querySelectorAll("[data-del-sch]").forEach(V=>{V.onclick=()=>{let se=Number(V.dataset.delSch);(async()=>{try{await e.deleteSchedule(se),T("定时任务已删除"),K===se&&Y(),await t()}catch(ie){T(`删除失败：${ie.message}`)}})()}})};u.onchange=R,q.onchange=()=>{P(void 0,!0)},w.onchange=()=>{D={},P(w.value,!1)},G.onchange=()=>{let Z=G.value,ye=c?.getValue()||"",V=Z==="auto"?Tt(L):Z,se=L?.modelsByAdapter?.[V]||[],ie=Z==="auto"||se.some(ue=>ue.modelId.toLowerCase()===ye.toLowerCase());ee(Z,ie?ye:se[0]?.modelId||ye)},M.onchange=()=>{M.value&&(h.value=M.value)};let me=()=>{c?.destroy(),c=null,Ne("scheduleModal")};return Je({id:"scheduleModal",onClose:me}),document.getElementById("closeScheduleModalBtn").onclick=me,document.getElementById("resetScheduleFormBtn").onclick=()=>Y(),i.addEventListener("submit",Z=>{Z.preventDefault(),(async()=>{try{if(q.value==="Workflow"&&!w.value){T("选择工作流编排模式时请选择工作流模板");return}let ye;if(q.value==="Workflow"&&w.value){let ce={...D,...Vt(E)};for(let Ie of A)if(Ie.required&&!(ce[Ie.name]??"").trim()){T(`请填写工作流必填参数：${Ie.name}`);return}ye=Sn(ce)}let V=B.value.trim(),se=Number(x.value),ie=Number.isFinite(se)&&x.value.trim()!==""?Math.max(0,Math.round(se)):0,ue={name:f.value.trim(),enabled:U.checked,scheduleKind:u.value,intervalMinutes:Number(m.value)||60,cronExpression:u.value==="Cron"?h.value.trim():null,taskTitleTemplate:C.value.trim(),taskDescription:$.value.trim(),priority:Number(S.value)||50,executionMode:q.value,workflowId:q.value==="Workflow"?w.value:null,clearWorkflowId:K!==null&&q.value!=="Workflow",...q.value==="Workflow"&&ye?{workflowInputs:ye}:{},clearWorkflowInputs:K!==null&&(q.value!=="Workflow"||!ye),autoMerge:H.value==="true",adapterName:G.value,model:c?.getValue()||"pro",verifyPreset:b.value,tagIds:[...r],publishImmediately:F.checked,precheckCommand:V||null,clearPrecheckCommand:K!==null&&!V,precheckTimeoutSeconds:ie};K!==null?(await e.updateSchedule(K,ue),T("定时任务已更新")):(await e.createSchedule(ue),T("定时任务已创建")),Y(),await t()}catch(ye){T(`保存定时任务失败：${ye.message}`)}})()}),{open(Z){L=Z,Y(),ve(),Ge("scheduleModal",{focusSelector:"#schName"})},refresh(Z){L=Z,l.classList.contains("hidden")||(c?.setState({boardState:Z}),Q(),ve())}}}function $r(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",l=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${l} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function Ao(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),l=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),i=document.getElementById("wfLocalToggleLaunchBtn"),p=document.getElementById("wfLocalLaunchWrap"),f=document.getElementById("wfLocalLaunchForm"),u=document.getElementById("wfLocalLaunchWfId"),d=document.getElementById("wfLocalLaunchMeta"),g=document.getElementById("wfLocalLaunchInputsHost"),m=document.getElementById("wfLocalLaunchSubmitBtn"),h=document.getElementById("wfLocalRunList"),M=document.getElementById("wfLocalDetailHost"),B=[],x=null,C=null,$=new Map,S=new Map,q=new Map,_=new Map,w=new Map,I=new Map,E=[],H=[],O=0,G=null,X="graph",b=()=>{G&&(G.destroy(),G=null)},W=(D,v)=>`${D}:${v?.run?.currentExecutionId||v?.run?.currentStepId||""}`,U=D=>{let v=`${D}:`;for(let R of[...$.keys()])(R===D||R.startsWith(v))&&$.delete(R);for(let R of[...S.keys()])(R===D||R.startsWith(v))&&S.delete(R)},F=D=>{let v=D.filter(P=>!P.isTerminal).length,R=D.filter(P=>P.waitingApproval||P.status==="WaitingApproval").length;t.onCountsChanged?.(v,R)},L=async D=>{let v=++O,R=D!==void 0?D:u.value;try{E=await dn(e,null)}catch{E=[]}if(v!==O)return;let P=E.filter(ee=>(!ee.kind||ee.kind==="Workflow")&&!ee.hasCommandVerify);u.innerHTML=ln(P,R,"— 选择可轻量运行的工作流 —"),u.value=R;let Q=P.find(ee=>ee.canonicalRef===R);if(d.textContent=Q?.description||"",!R){H=[],g.innerHTML="",g.classList.add("hidden");return}g.classList.remove("hidden"),g.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{H=await cn(e,R)}catch{H=[]}v===O&&(g.innerHTML=$r(H))},K=()=>{let D=o.checked?B.filter(v=>!v.isTerminal):B;if(D.length===0){h.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}h.innerHTML=D.map(v=>{let R=ua(v.status),P=x===v.runId,Q=v.waitingApproval||v.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${P?"is-selected":""}${Q?" is-approval-item":""}" data-local-run="${s(v.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(v.workflowName||rn(v.workflowId))}</strong>
            <span class="tag ${R.cls}">${s(R.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(v.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${v.totalStepsExecuted}</span>
            ${v.currentStepId?`<span class="tag tag-plan">当前: ${s(v.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(st(v.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),h.querySelectorAll("[data-local-run]").forEach(v=>{v.onclick=()=>{let R=v.dataset.localRun;R&&c(R)}})},r=()=>{let D=document.getElementById("wfLocalApprovalNote");if(D&&x&&q.set(x,D.value),!C?.run){M.dataset.wfLocalSig!=="__empty__"&&(b(),M.dataset.wfLocalSig="__empty__",M.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:v,currentPrompt:R}=C,P=Array.isArray(C.executions)?C.executions:[],Q=v.waitingApproval||v.status==="WaitingApproval",ee=W(v.runId,C),N=C.pendingApproval||$.get(ee)||null,Y=S.get(ee),ne=_.get(v.runId),z=w.get(v.runId),oe=I.get(v.workflowId),ve=ua(v.status),me=C.maxTotalSteps||oe?.preview?.maxTotalSteps||50,Z=JSON.stringify({runId:v.runId,status:v.status,isTerminal:v.isTerminal,waitingApproval:Q,currentStepId:v.currentStepId,currentExecutionId:v.currentExecutionId,totalStepsExecuted:v.totalStepsExecuted,maxSteps:me,lastError:v.lastError,outcomeSummary:v.outcomeSummary,execLen:P.length,lastExecStatus:P[P.length-1]?.status,lastExecEnded:P[P.length-1]?.endedAtUtc,loopDomains:v.loopDomainIterations,hasPreview:!!oe?.preview?.nodes?.length,approvalStep:N?.stepId,approvalNonce:N?.approvalNonce||"",requireNoteOnReject:!!N?.requireNoteOnReject,approvalErr:Y,analyticsRounds:ne?.rounds?.length??-1,analyticsTokens:ne?`${ne.totalInputTokens}:${ne.totalOutputTokens}:${ne.totalCachedTokens}:${ne.totalEstimatedCostUsd}`:"",analyticsErr:z||"",promptStep:R?.stepId,promptText:R?.fullPrompt||R?.prompt||"",viewMode:X});if(M.dataset.wfLocalSig===Z)return;b(),M.dataset.wfLocalSig=Z;let ye="";if(Q){let ge=N?.approvalNonce||"",Be=N?.prompt||R?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Me=q.get(v.runId)||"";ye=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(N?.stepId||v.currentStepId||"approval")})</span>
            ${N?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(Be)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${N?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(Me)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${ge?"审批凭证 (approvalNonce) 已就绪":Y?`获取审批凭证失败：${s(Y)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${ge?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${ge?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${ge?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let V=new Map(P.map(ge=>[ge.stepId,ge])),se=oe?.preview?.nodes?.length?oe.preview.nodes.map(ge=>({id:ge.id,label:ge.label||ge.id,kind:ge.kind,parallelBranchIds:ge.parallelBranchIds})):P.reduce((ge,Be)=>(Be.stepId.includes("/")&&ge.some(Me=>Me.id===Be.stepId.split("/")[0])||ge.some(Me=>Me.id===Be.stepId)||ge.push({id:Be.stepId,label:Be.stepId,kind:Be.stepKind}),ge),[]),ie=se.length>0?`<div class="wf-progress-strip">${se.map((ge,Be)=>{let Me=V.get(ge.id),lt=v.currentStepId===ge.id,mt=Me?.status||"Pending";lt&&Q?mt="WaitingApproval":lt&&v.status==="WaitingVerify"&&(!Me||Me.status==="Pending"||Me.status==="Running")?mt="WaitingVerify":lt&&v.status==="WaitingMerge"&&(!Me||Me.status==="Pending"||Me.status==="Running")?mt="WaitingMerge":lt&&v.status==="Running"&&(!Me||Me.status==="Pending")&&(mt="Running");let De=nn(mt),Dt=Me&&(Me.globalAttempt>1||Me.loopIteration>0)?`<span class="wf-step-iter">#${Me.globalAttempt}${Me.loopIteration>0?`/L${Me.loopIteration}`:""}</span>`:"",Oe="";if(ge.kind.toLowerCase()==="parallel"){let Ve=ge.parallelBranchIds?.length?ge.parallelBranchIds:[...new Set(P.filter(Xe=>Xe.stepId.startsWith(`${ge.id}/`)).map(Xe=>Xe.stepId))];Ve.length>0&&(Oe=`<span class="wf-step-iter">⑂${Ve.filter(ot=>{let rt=V.get(ot);return rt&&(rt.status==="Completed"||rt.status==="Done"||rt.status==="Skipped")}).length}/${Ve.length}</span>`)}return`
            ${Be>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${De.cls}${lt?" is-current":""}">
              <span>${De.icon}</span>
              <span class="wf-step-name">${s(ge.label)}</span>
              <span class="wf-step-kind">${s(ge.kind)}</span>
              ${Oe}
              ${Dt}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',ce=Object.entries(v.loopDomainIterations||{}).map(([ge,Be])=>`<span class="tag tag-wf">🔁 ${s(ge)}: ${Be}</span>`).join(" "),Ie=P.slice(-15).reverse().map(ge=>{let Be=nn(ge.status),Me=ge.error||ge.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${Be.cls}">${Be.icon} ${s(ge.stepId)}</span>
          <span class="tag">${s(ge.stepKind)}</span>
          <span class="tag">${ge.loopIteration>0?`循环#${ge.loopIteration}`:`第${ge.globalAttempt}次`}</span>
          ${ge.verdict?`<span class="tag">结论:${s(ge.verdict)}</span>`:""}
          ${ge.nextStepId?`<span class="tag">→ ${s(ge.nextStepId)}</span>`:""}
          ${Me?`<div class="wf-exec-note">${s(Me)}</div>`:""}
        </div>
      `}).join(""),Te=!!oe?.preview?.nodes?.length,Pe=Te&&X==="graph";if(M.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(v.workflowName||v.workflowId)}</strong>
            <span class="tag ${ve.cls}">${s(ve.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(v.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(v.workflowId)}</code> · 步数 ${v.totalStepsExecuted}/${me}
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
      ${ye}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${ce||'<span class="text-faint">无循环迭代</span>'}</div>
            ${Te?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${Pe?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${Pe?'<div id="wfLocalGraphHost"></div>':ie}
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
          <h3>执行历史 (${P.length})</h3>
        </div>
        <div class="wf-exec-list">${Ie||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${Bs(ne,{loading:!ne&&!z,error:z,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:v.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{X=X==="graph"?"strip":"graph",delete M.dataset.wfLocalSig,r()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:v.runId,includeRounds:!0}).then(ge=>{_.set(v.runId,ge),w.delete(v.runId),x===v.runId&&(delete M.dataset.wfLocalSig,r())}).catch(ge=>{w.set(v.runId,ge.message),x===v.runId&&(delete M.dataset.wfLocalSig,r())})}),Pe&&oe?.preview){let ge=document.getElementById("wfLocalGraphHost");ge&&(G=Kn(ge,{mode:"runtime",direction:"LR",readOnly:!0}),G.render(En(oe.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:v,executions:P,currentPrompt:R,isApprovalWait:Q}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{xt(v.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{A(),t.onOpenLibrary?.(v.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await it(`确定取消轻量流程 ${v.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(v.runId,"用户在轻量流程面板取消运行"),T(`已取消 ${v.runId}`),await y(v.runId)}catch(Be){T(`取消失败：${Be.message}`)}})()}),Q){let ge=document.getElementById("wfLocalApprovalNote");ge&&(ge.oninput=()=>q.set(v.runId,ge.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{U(v.runId),delete M.dataset.wfLocalSig,c(v.runId)});let Be=async Me=>{try{let lt=C?.pendingApproval||$.get(W(v.runId,C)),mt=lt?.approvalNonce;if(!mt){T("尚未获取到审批凭证 (approvalNonce)");return}let De=document.getElementById("wfLocalApprovalNote"),Dt=De?.value.trim()||void 0;if(!Me&&lt?.requireNoteOnReject&&!Dt){T("该审批步骤要求驳回时必须填写原因说明"),De?.focus();return}await e.resolveWorkflowApproval(v.runId,{approved:Me,approvalNonce:mt,note:Dt}),q.delete(v.runId),U(v.runId),delete M.dataset.wfLocalSig,T(Me?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await y(v.runId)}catch(lt){T(`审批失败：${lt.message}`),U(v.runId),delete M.dataset.wfLocalSig,await c(v.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{Be(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{Be(!1)})}},c=async D=>{try{x=D,K();let v=await e.getWorkflowRun(D);if(x!==D)return;if(!v?.run)throw new Error("工作流运行详情数据不完整");C=v;let R=v.run.waitingApproval||v.run.status==="WaitingApproval",P=W(D,v);if(!R)U(D);else if(v.pendingApproval?.approvalNonce)$.set(P,v.pendingApproval),S.delete(P);else if(!$.get(P)?.approvalNonce)try{let Q=await e.getWorkflowApproval(D);x===D&&($.set(P,Q),S.delete(P))}catch(Q){S.set(P,Q.message)}if(v.run.workflowId&&!I.has(v.run.workflowId))try{let Q=await e.validateWorkflow(v.run.workflowId);I.set(v.run.workflowId,Q)}catch{}try{let Q=await e.getWorkflowAnalytics({runId:D,includeRounds:!0});x===D&&(_.set(D,Q),w.delete(D))}catch(Q){x===D&&w.set(D,Q.message)}x===D&&r()}catch(v){b(),delete M.dataset.wfLocalSig,M.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(v.message)}</div>`}},y=async D=>{try{B=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],F(B),K();let R=D||(x&&B.some(P=>P.runId===x)?x:null)||B.find(P=>!P.isTerminal)?.runId||B[0]?.runId||null;R?await c(R):(x=null,C=null,r())}catch(v){h.innerHTML=`<div class="banner banner-err">${s(v.message)}</div>`}},A=()=>{b(),Ne("sessionLocalModal")};return Je({id:"sessionLocalModal",onClose:A}),a.onclick=A,l.onclick=()=>{y()},o.onchange=K,i.onclick=()=>{let D=p.classList.contains("hidden");p.classList.toggle("hidden",!D),D&&L()},u.onchange=()=>{L(u.value)},f.addEventListener("submit",D=>{D.preventDefault(),(async()=>{let v=u.value;if(!v){T("请选择要启动的工作流模板");return}let R=Vt(g);for(let P of H)if(P.required&&!(R[P.name]??"").trim()){T(`请填写必填参数：${P.name}`);return}m.disabled=!0,m.textContent="启动中…";try{let Q=(await e.startSessionLocalWorkflow({workflowId:v,inputs:Object.keys(R).length>0?R:void 0})).run?.runId;p.classList.add("hidden"),T(Q?`已启动轻量流程 ${Q}`:"已启动轻量流程"),await y(Q)}catch(P){T(`启动失败：${P.message}`)}finally{m.disabled=!1,m.textContent="启动 wfl_* 运行"}})()}),{async open(D){Ge("sessionLocalModal");try{D?(p.classList.remove("hidden"),await L(D)):p.classList.add("hidden"),await y()}catch(v){T(`打开轻量流程面板失败：${v.message}`)}},async refreshBadge(){try{let D=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});F(Array.isArray(D?.runs)?D.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await y()}catch{}},resetCaches(){b(),I.clear(),$.clear(),S.clear(),q.clear(),_.clear(),w.clear(),x=null,C=null,B=[],delete M.dataset.wfLocalSig},close:A}}var Sr=600,Tr=18e4,Hn=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),xr=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Bt(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function zs(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function Mr(e){return e==null||!Number.isFinite(e)||e<=0?"":`${zs(e)}/s`}function Ir(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=zs(e.downloadedBytes),l=e.totalBytes?` / ${zs(e.totalBytes)}`:"",o=Mr(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${l}${o?` (${o})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Ro(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),l=null,o=!1,i=!1,p=!1,f=!1,u=!1,d=null,g=!1,m=null,h=null,M=!1,B=null,x=null,C,$=!1,S=!1,q=(r,c)=>{if(!r)return!1;if(c!==null&&r.finishedAtUtc){let y=Date.parse(r.finishedAtUtc);if(Number.isFinite(y)&&y<c-5e3)return!1}return!0},_=()=>{Ne("updateModal")};Je({id:"updateModal",onClose:_}),a.onclick=_;let w=(r,c)=>{M===r&&!c||(M=r,r&&B===null?B=Date.now():r||(B=null),t.onReconnectingChange(r,c))},I=()=>{C!==void 0&&(window.clearTimeout(C),C=void 0)},E=()=>{I(),C=window.setTimeout(()=>{G()},Sr)},H=r=>{l=r,d=null,t.onStatusLoaded?.(r)},O=r=>{let c=h,y=q(r.lastResult,c)?r.lastResult:null,A=y?r:{...r,lastResult:null};if(I(),g=!1,m=null,h=null,x=null,w(!1),H(A),K(),y&&(y.rolledBack||!y.succeeded)){let v=y.message||(y.rolledBack?`更新失败并已自动回滚至 ${Bt(y.fromVersion)}`:`更新未成功（${Bt(y.fromVersion)} → ${Bt(y.toVersion)}）`);T(v,{isError:!0,durationMs:12e3});return}let D=Bt(y?.toVersion||A.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),T(`已热更新至 ${D}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(A),T(`已更新至 ${D}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function G(){if(!$){$=!0;try{let r=await e.getUpdateStatus();if(g&&m&&r.bootId&&r.bootId!==m){O(r);return}if(H(r),r.state==="Switching"){g=!0,m||(m=r.bootId),h===null&&(h=Date.now()),w(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),K(),E();return}if(Hn.has(r.state)){K(),E();return}I();let c=g;g=!1,m=null,h=null,w(!1),K(),c&&r.state==="Failed"&&r.errorMessage&&T(`更新失败：${r.errorMessage}`,{isError:!0})}catch{if(g||M||l?.state==="Switching"){if(M||w(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(B?Date.now()-B:0)>=Tr){I(),g=!1,w(!1),x="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",K(),T(x,{isError:!0});return}K(),E()}else I()}finally{$=!1}}}function X(){I(),E()}async function b(){o=!0,d=null,en("updateModal")&&K();try{let r=await e.getUpdateStatus();return H(r),Hn.has(r.state)&&(r.state!=="Checking"&&(g=!0,m||(m=r.bootId),h===null&&(h=Date.now())),r.state==="Switching"&&w(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),X()),r}catch(r){return d=r.message||"读取更新状态失败",null}finally{o=!1,en("updateModal")&&K()}}async function W(){if(!(i||g||M)){i=!0,x=null,d=null,K();try{let r=await e.checkForUpdates();H(r),r.state==="Failed"&&r.errorMessage?T(`检查更新失败：${r.errorMessage}`,{isError:!0}):r.lastCheck&&(r.lastCheck.hasUpdate?T(`发现新版本 ${Bt(r.lastCheck.latestVersion)}`):T("当前已是最新版本"))}catch(r){let c=r.message||"检查更新失败";d=c,T(`检查更新失败：${c}`,{isError:!0})}finally{i=!1,K()}}}async function U(){if(!l||!l.lastCheck?.canApply||g||M)return;let r=l.activeMergeCount>0||l.activeTestCount>0;if(!(u&&r&&!await it(`当前仍有 ${l.activeMergeCount} 个在途合并与 ${l.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){m=l.bootId,g=!0,h=Date.now(),x=null,d=null,K();try{let c=await e.applyUpdate(u);if(H(c),c.bootId&&m&&c.bootId!==m){O(c);return}c.state==="Switching"&&w(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Hn.has(c.state)?(K(),X()):(g=!1,m=null,h=null,K(),c.state==="Failed"&&c.errorMessage&&T(`启动热更新失败：${c.errorMessage}`,{isError:!0}))}catch(c){let y=c.message||"触发更新失败";g=!1,m=null,h=null,d=y,K(),T(`触发更新失败：${y}`,{isError:!0})}}}async function F(){if(!p){p=!0,K();try{let r=await e.cancelUpdate();H(r),Hn.has(r.state)||(I(),g=!1,m=null,h=null,w(!1)),T("已请求取消更新")}catch(r){T(`取消更新失败：${r.message}`,{isError:!0})}finally{p=!1,K()}}}async function L(){if(!f){f=!0,K();try{let r=await e.dismissUpdateResult();H(r)}catch(r){T(`关闭更新结果提示失败：${r.message}`,{isError:!0})}finally{f=!1,K()}}}function K(){if(!en("updateModal"))return;if(o&&!l){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!l){n.innerHTML=`
        <div class="banner banner-err">${s(d||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let ce=n.querySelector("#updateRetryLoadBtn");ce&&(ce.onclick=()=>{b()});return}let r=l,c=r.installMode==="ReleaseBundle",y=c?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',A=on(r.currentCommit),D=i||M||Hn.has(r.state),v=M||Hn.has(r.state),R=!M&&xr.has(r.state),P=c?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(r.effectiveFeedUrl||r.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${D?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(r.gitBranch||"未知分支")}${r.gitUpstream?` → ${s(r.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,Q="";if(r.lastResult){let ce=r.lastResult,Te=ce.rolledBack||!ce.succeeded?"banner-err":"banner-ok",Pe=ce.rolledBack?`上次更新失败，已自动回滚至 ${Bt(ce.fromVersion)}`:ce.succeeded?`已成功更新：${Bt(ce.fromVersion)} → ${Bt(ce.toVersion)}`:`上次更新未成功（${Bt(ce.fromVersion)} → ${Bt(ce.toVersion)}）`;Q=`
        <div class="banner ${Te} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Pe)}</strong></div>
            ${ce.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(ce.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(st(ce.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${f?"disabled":""}>知道了</button>
        </div>
      `}let ee=x||d||(r.state==="Failed"?r.errorMessage:null),N=ee?`<div class="banner banner-err">${s(ee)}</div>`:"",Y="";if(v){let ce=Ir(r,M),Ie=ce.percent!==null?`${Math.max(2,Math.min(100,ce.percent))}%`:"100%",Te=M||r.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Pe=M||r.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",ge=M||r.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${r.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";Y=`
        <div class="${Pe}">
          <div class="test-progress-head">
            <span><strong>${s(ce.title)}</strong></span>
            <span class="test-progress-meta">${s(ce.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Te}" style="width:${Ie};"></span>
          </div>
          ${ge}
          ${R?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${p?"disabled":""}>${p?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let ne="",z=r.lastCheck;if(z&&!M&&r.state!=="Switching")if(!z.hasUpdate)ne=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(Bt(z.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(st(z.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ce=[];z.assetSizeBytes&&ce.push(`<span class="tag">包体积 ${s(zs(z.assetSizeBytes))}</span>`),z.latestCommit&&ce.push(`<span class="tag mono">${s(on(z.latestCommit))}</span>`),!c&&z.behindCount>0&&ce.push(`<span class="tag tag-hash">落后 ${z.behindCount} 提交</span>`),!c&&z.aheadCount>0&&ce.push(`<span class="tag tag-warn">领先 ${z.aheadCount} 提交</span>`),!c&&z.dirtyFileCount>0&&ce.push(`<span class="tag tag-warn">未提交改动 ${z.dirtyFileCount} 项</span>`),z.publishedAtUtc&&ce.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(st(z.publishedAtUtc))}</span>`);let Ie=r.activeMergeCount>0||r.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${r.activeMergeCount}</strong> 个在途合并、<strong>${r.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",Te=z.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(z.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,Pe=z.canApply&&!v?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${u?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";ne=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(st(z.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(Bt(z.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(Bt(z.latestVersion))}</strong>
              ${ce.join("")}
            </div>
            ${z.releaseNotes?`<pre class="update-notes-pre">${s(z.releaseNotes)}</pre>`:""}
            ${Ie}
            ${Te}
            ${Pe}
          </div>
        `}else!z&&!v&&(ne=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let oe=!!(z?.hasUpdate&&z?.canApply&&!D),ve=!!z?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(Bt(r.currentVersion))}</span>
            ${A?`<span class="tag mono" title="${s(r.currentCommit)}">${s(A)}</span>`:""}
            ${y}
          </div>
          ${r.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(st(r.builtAtUtc))}</span>`:""}
        </div>
        ${r.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(r.installDirectory)}</div>`:""}
        ${P}
      </div>

      ${Q}
      ${N}
      ${Y}
      ${ne}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${D?"disabled":""}>
          ${be("refresh",13)}<span>${i?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${ve?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${oe?"":"disabled"}>
              ${be("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let me=n.querySelector("#updateEditFeedBtn");me&&(me.onclick=()=>{_(),t.onOpenUpdateFeedSettings()});let Z=n.querySelector("#updateDismissResultBtn");Z&&(Z.onclick=()=>{L()});let ye=n.querySelector("#updateCancelBtn");ye&&(ye.onclick=()=>{F()});let V=n.querySelector("#updateForceDuringMergeCb");V&&(V.onchange=()=>{u=V.checked});let se=n.querySelector("#updateCheckBtn");se&&(se.onclick=()=>{W()});let ie=n.querySelector("#updateApplyBtn");ie&&(ie.onclick=()=>{U()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=_)}return{open(){Ge("updateModal"),K(),b()},close:_,async loadInitialStatus(){try{let r=await e.getUpdateStatus();if(H(r),Hn.has(r.state)&&(r.state!=="Checking"&&(g=!0,m=r.bootId,h===null&&(h=Date.now())),r.state==="Switching"&&w(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),X()),!S&&r.lastResult){S=!0;let c=r.lastResult;c.rolledBack?T(`上次更新失败，已自动回滚至 ${Bt(c.fromVersion)}${c.message?`：${c.message}`:""}`,{isError:!0,durationMs:12e3}):c.succeeded?T(`已成功热更新至 ${Bt(c.toVersion)}`,{durationMs:6e3}):T(`上次更新未完成：${c.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return r}catch{return null}}}}var Pr=600,Ho=6e4;function Br(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let l=Math.floor(a/60),o=a%60;if(l<24)return o>0?`${l} 小时 ${o} 分钟`:`${l} 小时`;let i=Math.floor(l/24),p=l%24;return p>0?`${i} 天 ${p} 小时`:`${i} 天`}function Do(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),l=null,o=!1,i=null,p=null,f="normal",u=null,d=null,g=null,m,h=!1,M=()=>{Ne("systemModal")};Je({id:"systemModal",onClose:M}),a.onclick=M;let B=()=>{m!==void 0&&(window.clearTimeout(m),m=void 0)},x=(H,O)=>{f=H,t.onLifecycleModeChange(H,O)},C=()=>{B(),m=window.setTimeout(()=>{$()},Pr)};async function $(){if(!(h||f!=="restarting")){h=!0;try{let H=await e.getSystemStatus();if(u&&H.bootId&&H.bootId!==u){B(),l=H,i=null,g=null,u=null,d=null,p=null,x("normal"),e.resumeAutoSync(),en("systemModal")&&E(),T(`AgentBoard 已重启完成（PID ${H.pid}）`),await t.onRestartCompleted();return}if((d?Date.now()-d:0)>=Ho){B(),g="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",x("normal"),en("systemModal")&&E(),T(g,{isError:!0});return}C()}catch{if((d?Date.now()-d:0)>=Ho){B(),g="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",x("normal"),en("systemModal")&&E(),T(g,{isError:!0});return}C()}finally{h=!1}}}async function S(){if(f!=="restarting"){o=!0,i=null,en("systemModal")&&E();try{l=await e.getSystemStatus(),i=null,g=null,f==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(H){i=H.message||"无法连接到 AgentBoard 服务"}finally{o=!1,en("systemModal")&&E()}}}function q(H){if(!H)return"";let O=[];return H.runningTaskCount>0&&O.push(`${H.runningTaskCount} 个进行中工单`),H.activeMergeCount>0&&O.push(`${H.activeMergeCount} 个在途合并`),H.activeTestCount>0&&O.push(`${H.activeTestCount} 个在途测试`),O.join("、")}async function _(){if(p||f==="restarting")return;let H=q(l),O=H?`当前仍有 ${H}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await it(O,"重启 AgentBoard","确认重启",!1)){p="restart",i=null,g=null,u=l?.bootId||null,E();try{let X=await e.restartSystem();!u&&X.bootId&&(u=X.bootId),p=null,d=Date.now(),x("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),E(),C()}catch(X){p=null;let b=X.message||"发起重启失败";i=b,E(),T(`重启失败：${b}`,{isError:!0})}}}async function w(){if(p||f==="restarting")return;let H=q(l),O=H?`当前仍有 ${H}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await it(O,"关闭 AgentBoard","确认关闭",!0)){p="shutdown",i=null,g=null,E();try{await e.shutdownSystem(),p=null,B(),e.stopAutoSync(),x("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),E(),T("已发送关闭指令，AgentBoard 服务正在停止")}catch(X){p=null;let b=X.message||"发起关闭失败";i=b,E(),T(`关闭失败：${b}`,{isError:!0})}}}async function I(){if(!o){o=!0,i=null,E();try{let H=await e.getSystemStatus();l=H,x("normal"),e.resumeAutoSync(),T(`已重新连接到 AgentBoard（PID ${H.pid}）`),await t.onRestartCompleted()}catch(H){i=H.message||"服务尚未启动，暂时无法连接",T("AgentBoard 服务尚未运行",{isError:!0})}finally{o=!1,en("systemModal")&&E()}}}function E(){let H=l,O=f==="restarting",G=f==="stopped",X=!!H?.isUpdating,b=O||G||X||p!==null,W=H?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(Bt(H.version))}</span>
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
              <span title="启动于 ${s(st(H.startedAtUtc))}">${s(Br(H.startedAtUtc))}</span>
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
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",U="";if(O)U=`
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
      `;else if(G)U=`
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
      `;else if(X)U=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let A=q(H);A&&(U=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(A)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let F=g||i,L=F?`<div class="banner banner-err">${s(F)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${W}
        ${U}
        ${L}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${be("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${b?"disabled":""}>
              ${be("refresh",13)}<span>${p==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${be("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${b?"disabled":""}>
              ${be("power",13)}<span>${p==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${G?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||O?"disabled":""}>
              ${be("refresh",12)}<span>${o?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let K=n.querySelector("#systemRestartBtn");K&&(K.onclick=()=>{_()});let r=n.querySelector("#systemShutdownBtn");r&&(r.onclick=()=>{w()});let c=n.querySelector("#systemRefreshBtn");c&&(c.onclick=()=>{S()});let y=n.querySelector("#systemReconnectBtn");y&&(y.onclick=()=>{I()})}return{open(){Ge("systemModal"),E(),f!=="restarting"&&f!=="stopped"&&S()},reconnect(){return I()},getMode(){return f}}}var Dn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Wo(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],l=n[2],o=n[3];return`#${a}${a}${l}${l}${o}${o}`.toLowerCase()}return t}function Fo(e,t={}){let n=Wo(t.initialColor||Dn[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${be("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${Dn.map(f=>`
          <button type="button" class="color-preset-dot ${f.toLowerCase()===n?"is-active":""}" data-preset-color="${f}" style="background:${f};" title="${f}" aria-label="选择颜色 ${f}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),l=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),i=Array.from(e.querySelectorAll("[data-preset-color]")),p=(f,u)=>{n=Wo(f,n),a.value=n,o.value=n,l.style.background=n;for(let d of i)d.classList.toggle("is-active",(d.dataset.presetColor||"").toLowerCase()===n);u&&t.onChange?.(n)};a.addEventListener("input",()=>{p(a.value,!0)}),o.addEventListener("input",()=>{let f=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(f)&&p(f,!0)}),o.addEventListener("blur",()=>{p(o.value,!0)});for(let f of i)f.onclick=()=>{p(f.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:f=>p(f,!1)}}function No(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),l=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),i=document.getElementById("tagName"),p=document.getElementById("tagParent"),f=document.getElementById("tagColorPickerHost"),u=document.getElementById("tagDesc"),d=document.getElementById("tagDefaultModelHost"),g=document.getElementById("tagDefaultPreset"),m=document.getElementById("tagDefaultWalkthrough"),h=document.getElementById("tagDefaultWorkflowId"),M=document.getElementById("tagWorkflowMeta"),B=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),C=document.getElementById("tagSortOrder"),$=document.getElementById("tagDeletePolicy"),S=Fo(f,{initialColor:Dn[0]}),q=null,_=null,w=null,I=[],E=[],H={},O=0,G=async(L=!0,K)=>{try{let r=++O;H=L?{...H,...Vt(B)}:{};let c=K!==void 0?K||"":h.value;c&&!Array.from(h.options).some(A=>A.value===c)&&(h.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(c)}">${s(c)}</option>`,h.value=c);try{I=await dn(e,q?.activeRepositoryId)}catch{I=[]}if(r!==O)return;h.innerHTML=ln(I,c,"（不指定 / 继承父级或默认）"),h.value=c;let y=I.find(A=>A.canonicalRef===c);if(M.textContent=y?[y.description,y.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!c){E=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{E=await cn(e,c)}catch{E=[]}if(r!==O)return;B.innerHTML=$n(E,H,!1,"tag")}catch{}},X=(L,K="")=>{if(!q)return;let r=tn(q.snapshot?.tags||[]);p.innerHTML=['<option value="">（根级标签）</option>',...r.filter(A=>A.tag.id!==L).map(A=>`<option value="${A.tag.id}">${"　".repeat(A.depth)}${s(A.tag.name)}</option>`)].join("");let c=Tt(q);w?w.setState({boardState:q,adapterName:c,value:K,includeTierOptions:!0}):w=Ut(d,{transport:e,boardState:q,adapterName:c,value:K,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let y=[...new Set(["default",...q.config?.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...y.map(A=>`<option value="${s(A)}">${A==="default"?"默认验证":A==="skip"?"跳过验证":s(A)}</option>`)].join("")},b=(L=null)=>{_=null,o.textContent=L?`新建子标签（父标签 #${L}）`:"新建标签",l.reset(),S.setValue(Dn[0]),C.value="0",m.value="",H={},h.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',h.value="",X(null,""),p.value=L?String(L):"",G(!1,"")},W=L=>{_=L.id,o.textContent=`编辑标签 #${L.id}：${L.name}`,X(L.id,L.defaultModel||""),i.value=L.name,p.value=L.parentId?String(L.parentId):"",S.setValue(L.color||Dn[0]),u.value=L.description||"",g.value=L.defaultVerifyPreset||"",m.value=L.defaultRequireWalkthrough===!0?"true":L.defaultRequireWalkthrough===!1?"false":"",H=L.defaultWorkflowInputs?{...L.defaultWorkflowInputs}:{},x.value=L.promptHint||"",C.value=String(L.sortOrder||0),G(!0,L.defaultWorkflowId||"")},U=()=>{if(!q)return;let L=q.snapshot?.tags||[],K=tn(L);if(K.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=K.map(({tag:c,depth:y})=>`
      <div class="tag-tree-row" style="padding-left:${y*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(c.color)};"></span>
          <strong>${s(c.name)}</strong>
          ${c.defaultModel?`<span class="tag">${s(c.defaultModel)}</span>`:""}
          ${c.defaultVerifyPreset?`<span class="tag">${s(c.defaultVerifyPreset)}</span>`:""}
          ${c.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(rn(c.defaultWorkflowId))}</span>`:""}
          ${c.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':c.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${c.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${c.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${c.id}">删</button>
        </div>
      </div>
    `).join("");let r=new Map((q.snapshot?.tags||[]).map(c=>[c.id,c]));a.querySelectorAll("[data-add-child]").forEach(c=>{c.onclick=()=>b(Number(c.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(c=>{c.onclick=()=>{let y=r.get(Number(c.dataset.editTag));y&&W(y)}}),a.querySelectorAll("[data-del-tag]").forEach(c=>{c.onclick=()=>{let y=Number(c.dataset.delTag);(async()=>{try{await e.deleteTag(y,$.value),T("标签已移除"),_===y&&b(),await t()}catch(A){T(`删除失败：${A.message}`)}})()}})},F=()=>{w?.destroy(),w=null,Ne("tagModal")};return Je({id:"tagModal",onClose:F}),document.getElementById("closeTagModalBtn").onclick=F,document.getElementById("resetTagFormBtn").onclick=()=>b(),h.onchange=()=>{H={},G(!1,h.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let L=await e.seedDefaultTags();T(L.createdCount>0?`已补充导入 ${L.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(L){T(`导入默认标签失败：${L.message}`)}})()},l.addEventListener("submit",L=>{L.preventDefault(),(async()=>{try{let K=p.value?Number(p.value):null,r={name:i.value.trim(),color:S.getValue()||Dn[0],description:u.value.trim(),sortOrder:Number(C.value)||0},c=w?.getValue()||"",y=h.value?Sn({...H,...Vt(B)}):void 0;_!==null?(K!==null?r.parentId=K:r.clearParentId=!0,c?r.defaultModel=c:r.clearDefaultModel=!0,g.value?r.defaultVerifyPreset=g.value:r.clearDefaultVerifyPreset=!0,m.value==="true"?r.defaultRequireWalkthrough=!0:m.value==="false"?r.defaultRequireWalkthrough=!1:r.clearDefaultRequireWalkthrough=!0,h.value?(r.defaultWorkflowId=h.value,y?r.defaultWorkflowInputs=y:r.clearDefaultWorkflowInputs=!0):(r.clearDefaultWorkflowId=!0,r.clearDefaultWorkflowInputs=!0),x.value.trim()?r.promptHint=x.value.trim():r.clearPromptHint=!0,await e.updateTag(_,r),T("标签已更新")):(K!==null&&(r.parentId=K),c&&(r.defaultModel=c),g.value&&(r.defaultVerifyPreset=g.value),m.value==="true"?r.defaultRequireWalkthrough=!0:m.value==="false"&&(r.defaultRequireWalkthrough=!1),h.value&&(r.defaultWorkflowId=h.value,y&&(r.defaultWorkflowInputs=y)),x.value.trim()&&(r.promptHint=x.value.trim()),await e.createTag(r),T("标签已创建")),b(),await t()}catch(K){T(`保存标签失败：${K.message}`)}})()}),{open(L){q=L,b(),U(),Ge("tagModal",{focusSelector:"#tagName"})},refresh(L){q=L,n.classList.contains("hidden")||(w?.setState({boardState:L}),U())}}}function Oo(e,t,n){let a=document.getElementById("taskModal"),l=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),i=document.getElementById("inTitle"),p=document.getElementById("inDesc"),f=document.getElementById("inPriority"),u=document.getElementById("inMode"),d=document.getElementById("taskWorkflowLockNotice"),g=document.getElementById("taskWorkflowWrap"),m=document.getElementById("inWorkflowId"),h=document.getElementById("inWorkflowMeta"),M=document.getElementById("inWorkflowInputsHost"),B=document.getElementById("inAutoMerge"),x=document.getElementById("inParentTask"),C=document.getElementById("taskTierShortcutHost"),$=document.getElementById("inAdapter"),S=document.getElementById("inModelSelectorHost"),q=document.getElementById("inPreset"),_=document.getElementById("inRequireWalkthrough"),w=document.getElementById("publishFieldWrap"),I=document.getElementById("inPublish"),E=document.getElementById("tagPicker"),H=document.getElementById("depSearchInput"),O=document.getElementById("depShowDone"),G=document.getElementById("depSelectedChips"),X=document.getElementById("depPicker"),b=document.getElementById("submitTaskBtn"),W=document.getElementById("taskAddImgBtn"),U=document.getElementById("taskAddFileBtn"),F=document.getElementById("taskAttImageInput"),L=document.getElementById("taskAttFileInput"),K=document.getElementById("taskAttDropZone"),r=document.getElementById("taskAttEmptyHint"),c=document.getElementById("taskAttList"),y=null,A=null,D=new Set,v=new Set,R=[],P=new Set,Q=0,ee=!1,N=!1,Y=!1,ne=!1,z=!1,oe=null,ve=!0,me="",Z=null,ye=[],V=[],se={},ie=0;_.onchange=()=>{Y=!0};let ue=()=>!!A?.workflowRunId,ce=async(fe=!0,de)=>{try{let $e=u.value==="Workflow",Le=ue();if(d.classList.toggle("hidden",!Le),u.disabled=Le,m.disabled=Le,g.classList.toggle("hidden",!$e),!$e){h.textContent="",M.classList.add("hidden"),M.innerHTML="";return}let Ke=++ie;se=fe?{...se,...Vt(M)}:{};let qe=de!==void 0?de||"":m.value||A?.workflowId||"";qe&&!Array.from(m.options).some(Ee=>Ee.value===qe)&&(m.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(qe)}">${s(qe)}</option>`,m.value=qe);try{ye=await dn(e,y?.activeRepositoryId)}catch{ye=[]}if(Ke!==ie)return;m.innerHTML=ln(ye,qe),m.value=qe;let we=ye.find(Ee=>Ee.canonicalRef===qe);if(h.textContent=we?[we.description,we.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):qe?"":"请选择要执行的工作流模板",!qe){V=[],M.classList.add("hidden"),M.innerHTML="";return}M.classList.remove("hidden"),M.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{V=await cn(e,qe)}catch{V=[]}if(Ke!==ie)return;M.innerHTML=$n(V,se,Le,"task")}catch{}},Ie=()=>{Tn(C,y,{adapterName:$.value,model:oe||Z?.getValue()||""},{onSelectTier:(de,$e)=>{if(ee=!0,ve=!1,oe=de,$e.isConfigured){if(y?.adapters?.some(Le=>Le.name.toLowerCase()===$e.adapterName.toLowerCase())){let Le=y.adapters.find(Ke=>Ke.name.toLowerCase()===$e.adapterName.toLowerCase()).name;$.value=Le}Me($.value,$e.model)}else Me($.value,de),T(`${de.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);Ie()},onOpenTierConfig:n?()=>{n()}:void 0});let fe=C.querySelector(".tier-shortcut-bar");if(fe&&y){let de=Tt(y),$e=y.config?.defaultModel||"pro",Le=document.createElement("button");Le.type="button",Le.className=`btn btn-xs${ve?" btn-primary":""}`,Le.title=`跟随当前默认配置（${de} / ${$e}），默认配置变更时未开始工单会自动同步`,Le.textContent=ve?"✓ 跟随默认":"跟随默认",Le.onclick=()=>{ee=!0,ve=!0,oe=null,$.value=de,Me(de,$e)},fe.appendChild(Le)}},Te=()=>JSON.stringify({title:i.value,desc:p.value,priority:f.value,mode:u.value,workflowId:m.value,workflowInputs:u.value==="Workflow"?{...se,...Vt(M)}:{},autoMerge:B.value,parent:x.value,adapter:$.value,model:Z?.getValue()||"",preset:q.value,walkthrough:_.checked,publish:I.checked,deps:[...D].sort((fe,de)=>fe-de),tags:[...v].sort((fe,de)=>fe-de),attIds:R.map(fe=>fe.id)}),Pe=()=>a.classList.contains("hidden")?!1:Q>0||P.size>0?!0:Te()!==me,ge=()=>{r.classList.toggle("hidden",R.length>0||Q>0);let fe=Q>0?`<span class="tag tag-wait">⏳ 正在上传 ${Q} 个附件...</span>`:"";c.innerHTML=Es(R,e)+fe,Vn(c,R,e,{onRemovePending:async de=>{R=R.filter($e=>$e.id!==de.id),ge(),P.has(de.id)&&(P.delete(de.id),await e.deleteAttachment(de.id).catch(()=>{}))}})},Be=async fe=>{if(fe.length!==0){Q+=fe.length,ge();try{let de=await ds(fe,e,{maxCount:50,currentCount:R.length});for(let $e of de)R.push($e),P.add($e.id);de.length>0&&T(`已添加 ${de.length} 个附件`)}catch(de){T(`上传附件失败：${de.message}`)}finally{Q=Math.max(0,Q-fe.length),ge()}}};W.onclick=()=>{F.value="",F.click()},U.onclick=()=>{L.value="",L.click()},F.onchange=()=>{let fe=F.files?Array.from(F.files):[];fe.length>0&&Be(fe)},L.onchange=()=>{let fe=L.files?Array.from(L.files):[];fe.length>0&&Be(fe)},xn(K,fe=>{Be(fe)}),xn(p,fe=>{Be(fe)}),p.addEventListener("paste",fe=>{let de=_n(fe.clipboardData);de.length>0&&(fe.preventDefault(),Be(de))});let Me=(fe,de)=>{if(!y)return;let $e=y.modelsByAdapter?.[fe]||[],Le=de||$e[0]?.modelId||"";Z?Z.setState({boardState:y,adapterName:fe,value:Le}):Z=Ut(S,{transport:e,boardState:y,adapterName:fe,value:Le,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ee=!0,ve=!1,oe=null,Ie()}}),Ie()},lt=()=>{if(!y)return;let fe=tn(y.snapshot.tags||[]);if(fe.length===0){E.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}E.innerHTML=fe.map(({tag:de,depth:$e})=>{let Le=v.has(de.id)?"checked":"",Ke=[de.defaultModel?`模型:${de.defaultModel}`:"",de.defaultVerifyPreset?`验证:${de.defaultVerifyPreset}`:"",de.defaultWorkflowId?`工作流:${de.defaultWorkflowId}`:"",de.defaultRequireWalkthrough===!0?"需WT":de.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${$e*14+4}px;">
          <input type="checkbox" value="${de.id}" ${Le} />
          <span class="color-dot" style="background:${s(de.color)};"></span>
          <span>${s(de.name)}</span>
          ${Ke?`<span class="task-id">(${s(Ke)})</span>`:""}
        </label>
      `}).join(""),E.querySelectorAll('input[type="checkbox"]').forEach(de=>{de.onchange=()=>{let $e=Number(de.value);de.checked?v.add($e):v.delete($e),!A&&y&&mt(y.snapshot?.tags||[])}})},mt=fe=>{let de=new Map(fe.map(we=>[we.id,we])),$e=null,Le=null,Ke=null,_e=null,qe=null;for(let we of v){let Ee=we,ht=new Set;for(;Ee&&!ht.has(Ee);){ht.add(Ee);let Re=de.get(Ee);if(!Re)break;!$e&&Re.defaultModel&&($e=Re.defaultModel),!Le&&Re.defaultVerifyPreset&&(Le=Re.defaultVerifyPreset),!_e&&Re.defaultWorkflowId?(_e=Re.defaultWorkflowId,Re.defaultWorkflowInputs&&Object.keys(Re.defaultWorkflowInputs).length>0&&(qe={...Re.defaultWorkflowInputs})):!qe&&Re.defaultWorkflowInputs&&Object.keys(Re.defaultWorkflowInputs).length>0&&(qe={...Re.defaultWorkflowInputs}),Ke===null&&typeof Re.defaultRequireWalkthrough=="boolean"&&(Ke=Re.defaultRequireWalkthrough),Ee=Re.parentId}}if(!ee&&$e){let we=Bn($e);if(we&&y){ve=!1,oe=we;let Ee=rs(y,we);if(Ee.isConfigured){let ht=(y.adapters||[]).find(Re=>Re.name.toLowerCase()===Ee.adapterName.toLowerCase());ht&&($.value=ht.name),Me($.value,Ee.model)}else Me($.value,$e)}else ve=!1,oe=null,Me($.value,$e)}else if(!ee&&!$e&&y){ve=!0,oe=null;let we=Tt(y);$.value=we,Me(we,y.config?.defaultModel||"pro")}if(!N&&Le&&(q.value=Le),!Y){let we=!!x.value;_.checked=we?!1:Ke!==null?Ke:!!y?.config?.requireWalkthroughByDefault}!ne&&!z&&(_e?(u.value="Workflow",se=qe?{...qe}:{},ce(!0,_e)):u.value==="Workflow"&&(u.value="AutoImplement",m.value="",se={},ce(!1,"")))},De=()=>{if(!y)return;let fe=y.snapshot?.tasks||[],de=new Map((y.snapshot?.tags||[]).map(we=>[we.id,we])),$e=new Map(fe.map(we=>[we.id,we])),Le=H.value.trim().toLowerCase(),Ke=O.checked,_e=A?.id??-1;D.size===0?G.innerHTML='<span class="task-id">未选择前置工单</span>':(G.innerHTML=[...D].map(we=>{let Ee=$e.get(we),ht=Ee?`#${Ee.id} ${Ee.title}`:`#${we}`;return`<span class="chip">#${we} ${s(Ee?Ee.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${we}" title="${s(ht)}">×</button></span>`}).join(""),G.querySelectorAll("[data-remove-dep]").forEach(we=>{we.onclick=()=>{D.delete(Number(we.dataset.removeDep)),De()}}));let qe=fe.filter(we=>!we.isArchived&&we.id!==_e&&we.status!=="Cancelled").filter(we=>Ke||we.status!=="Done"||D.has(we.id)).filter(we=>{if(!Le)return!0;let Ee=Le.startsWith("#")?Le.slice(1):Le,ht=(we.tagIds||[]).map(Re=>de.get(Re)?.name||"").join(" ").toLowerCase();return String(we.id).includes(Ee)||we.title.toLowerCase().includes(Le)||(Pt[we.status]||we.status).toLowerCase().includes(Le)||ht.includes(Le)}).sort((we,Ee)=>{let ht=we.status==="Done"?1:0,Re=Ee.status==="Done"?1:0;return ht!==Re?ht-Re:Ee.id-we.id});X.innerHTML=qe.length>0?qe.slice(0,80).map(we=>{let Ee=D.has(we.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${we.id}" ${Ee} />
              <span class="status-badge st-${s(we.status)}">${s(Pt[we.status]||we.status)}</span>
              <span class="task-key task-key-sm">#${we.id}</span>
              <span class="picker-text">${s(we.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',X.querySelectorAll('input[type="checkbox"]').forEach(we=>{we.onchange=()=>{let Ee=Number(we.value);we.checked?D.add(Ee):D.delete(Ee),De()}})};$.onchange=()=>{ee=!0,ve=!1,oe=null;let fe=$.value,de=Z?.getValue()||"",$e=y?.modelsByAdapter?.[fe]||[],Le=$e.some(Ke=>Ke.modelId.toLowerCase()===de.toLowerCase());Me(fe,Le?de:$e[0]?.modelId||de)},q.onchange=()=>{N=!0},u.onchange=()=>{ne=!0,ce(!0)},m.onchange=()=>{z=!0,se={},ce(!1,m.value)},x.onchange=()=>{!A&&y&&mt(y.snapshot?.tags||[])},H.oninput=De,O.onchange=De;let Dt=(fe,de,$e,Le,Ke,_e)=>{y=fe,$.innerHTML=(fe.adapters||[]).map(Ee=>`<option value="${s(Ee.name)}">${s(Ee.displayName||Ee.name)} (${Ee.isAvailable?"就绪":"未连"})</option>`).join(""),$.value=Le;let qe=[...new Set(["default",...fe.config?.verifyPresets||[],"skip"])];q.innerHTML=qe.map(Ee=>`<option value="${s(Ee)}">${Ee==="default"?"默认验证":Ee==="skip"?"跳过验证":s(Ee)}</option>`).join(""),q.value=qe.includes(_e)?_e:"default";let we=(fe.snapshot?.tasks||[]).filter(Ee=>!Ee.isArchived&&Ee.id!==de&&Ee.status!=="Cancelled");x.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...we.map(Ee=>`<option value="${Ee.id}">#${Ee.id} [${s(Pt[Ee.status]||Ee.status)}] ${s(Ee.title)}</option>`)].join(""),x.value=$e?String($e):"",Me(Le,Ke),H.value="",O.checked=!1,lt(),De()},Oe=(fe,de=null,$e)=>{A=null,ee=!1,N=!1,Y=!1,ne=!1,z=!1,ve=!0,oe=null,D=new Set,v=new Set,R=[],P=new Set,Q=0,V=[],se={},l.textContent=de?`派发子工单（父工单 #${de}）`:"新建工单",b.textContent="创建工单",w.classList.remove("hidden"),o.reset(),f.value="50",u.value="AutoImplement",u.disabled=!1,m.disabled=!1,m.innerHTML='<option value="">— 请选择工作流模板 —</option>',m.value="",B.value=fe.config.autoMergeByDefault?"true":"false",_.checked=de?!1:!!fe.config.requireWalkthroughByDefault,I.checked=!0,Dt(fe,null,de,Tt(fe),fe.config.defaultModel||"pro","default"),ce(!1,""),ge(),$e?.title&&(i.value=$e.title),$e?.description&&(p.value=$e.description),me=Te(),Ge("taskModal",{focusSelector:"#inTitle"})},Ve=(fe,de,$e)=>{if(A=de,ee=!1,N=!0,Y=!0,ne=!0,z=!!de.workflowId,V=[],se=de.workflowInputs?{...de.workflowInputs}:{},ve=de.modelSource==="default",oe=de.modelSource?.startsWith("tier:")?Bn(de.modelSource.slice(5)):null,D=new Set(de.dependencyIds||[]),v=new Set(de.tagIds||[]),R=$e?[...$e]:[],P=new Set,Q=0,l.textContent=`编辑工单 #${de.id}`,b.textContent="保存修改",w.classList.add("hidden"),i.value=de.title,p.value=de.description,f.value=String(de.priority),!Array.from(u.options).some(_e=>_e.value===de.executionMode)&&de.executionMode){let _e=document.createElement("option");_e.value=de.executionMode,_e.textContent=de.executionMode,_e.hidden=!0,u.appendChild(_e)}u.value=de.executionMode||"AutoImplement";let Ke=de.workflowId||"";if(m.innerHTML=Ke?`<option value="">— 请选择工作流模板 —</option><option value="${s(Ke)}">${s(Ke)}</option>`:'<option value="">— 请选择工作流模板 —</option>',m.value=Ke,B.value=de.autoMerge?"true":"false",_.checked=!!de.requireWalkthrough,Dt(fe,de.id,de.parentTaskId??null,de.adapterName,de.model,de.verifyPreset),ce(!0,Ke),ge(),me=Te(),Ge("taskModal",{focusSelector:"#inTitle"}),!$e){let _e=de.id;e.getTask(_e).then(qe=>{if(A?.id===_e&&qe?.detail?.attachments){let we=R.filter(Ee=>P.has(Ee.id));R=[...qe.detail.attachments,...we],ge(),me=Te()}}).catch(()=>{})}},Xe=()=>{let fe=[...P];P.clear();for(let de of fe)e.deleteAttachment(de).catch(()=>{})},ot=()=>{Xe(),Z?.destroy(),Z=null,Ne("taskModal"),A=null,R=[]};return Je({id:"taskModal",onClose:ot,hasUnsavedChanges:Pe,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=ot,document.getElementById("cancelTaskModalBtn").onclick=ot,o.addEventListener("submit",fe=>{fe.preventDefault(),(async()=>{try{let de=$.value,$e=Z?.getValue()||"",Le=!!Z?.isCustomValue(),Ke=!!Z?.shouldSaveCustom();if(!$e){T("请选择或输入有效的模型 ID");return}if(Le&&Ke&&await e.saveModel(de,$e,$e,"开单时保存的自定义模型"),Q>0){T("请等待附件上传完成后再提交");return}let _e=x.value,qe=_e?Number(_e):void 0,we=R.map(J=>J.id),Ee=ue();if(u.value==="Workflow"&&!m.value&&!Ee){T("选择工作流编排模式时必须指定工作流模板");return}let ht;if(!Ee&&u.value==="Workflow"&&m.value){let J={...se,...Vt(M)};for(let ae of V)if(ae.required&&!(J[ae.name]??"").trim()){T(`请填写工作流必填参数：${ae.name}`);return}ht=Sn(J)}let Re={title:i.value.trim(),description:p.value.trim(),priority:Number(f.value),executionMode:u.value,autoMerge:B.value==="true",requireWalkthrough:_.checked,verifyPreset:q.value,dependencyIds:[...D],tagIds:[...v],attachmentIds:we};if(A)Ee?delete Re.executionMode:u.value==="Workflow"&&m.value?(Re.workflowId=m.value,ht?Re.workflowInputs=ht:A.workflowInputs&&Object.keys(A.workflowInputs).length>0&&(Re.clearWorkflowInputs=!0)):(A.workflowId&&(Re.clearWorkflowId=!0),A.workflowInputs&&Object.keys(A.workflowInputs).length>0&&(Re.clearWorkflowInputs=!0)),ee&&(ve?Re.useDefaultModel=!0:oe?(Re.adapterName="auto",Re.model=oe):(Re.adapterName=de,Re.model=$e)),qe?Re.parentTaskId=qe:Re.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(A.status)||delete Re.dependencyIds,await e.updateTask(A.id,Re),P.clear(),T(`工单 #${A.id} 已保存修改`);else{ve||(oe?(Re.adapterName="auto",Re.model=oe):ee&&(Re.adapterName=de,Re.model=$e)),qe&&(Re.parentTaskId=qe),u.value==="Workflow"&&m.value&&(Re.workflowId=m.value,ht&&(Re.workflowInputs=ht)),Re.publishImmediately=I.checked;let J=await e.createTask(Re);P.clear(),T(`已创建工单 #${J.id}`)}ot(),await t()}catch(de){T(`操作失败：${de.message}`)}})()}),{openCreate:Oe,openEdit:Ve,refresh:fe=>{y=fe,a.classList.contains("hidden")||(Z?.setState({boardState:fe}),Ie())},close:ot}}function qo(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),l=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),i=document.getElementById("profRefreshBtn"),p=document.getElementById("closeTestProfilerBtn"),f="radar",u=null,d=null,g=null,m="",h="",M=!1,B="Tools/Testing/SmartTest.json",x=!1,C=()=>{a.classList.toggle("active",f==="radar"),l.classList.toggle("active",f==="slow"),o.classList.toggle("active",f==="smart")},$=()=>{if(C(),x&&!u&&f!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}f==="radar"?S():f==="slow"?q():_()},S=()=>{if(!u){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let O=u.latestProfile,G=u.activeDiagnostics||[],X=u.recentRuns||[],b=(u.flakyTests||[]).filter(D=>D.flakyTransitions>0).length,W=O?`${Number(O.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(O.parallelismEfficiencyRatio??0)*100)}%)`:"-",U=O?ut(O.wallDurationMs):"-",F=O?`${O.totalCases} 项（${O.failedCases} 失败）`:"暂无明细",L=G.length>0?G.map(D=>`
            <div class="prof-diag-card ${D.severity==="Error"?"prof-diag-err":D.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(D.code)}</span>
                <strong>${s(D.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(D.message)}</div>
              ${D.suggestion?`<div class="prof-diag-sug">💡 ${s(D.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',K=Array.isArray(O?.stepProfiles)?O.stepProfiles:[],r=O&&K.length>0?`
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
              ${K.map(D=>`
                <tr class="${D.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(D.stepCommand)}">${D.isSerialBottleneck?"⚠ ":""}${s(D.shortLabel)}</td>
                  <td>${s(ut(D.wallDurationMs))}</td>
                  <td>${D.cumulativeCaseDurationMs>0?s(ut(D.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${D.allocatedCores} 核</td>
                  <td>${(D.effectiveParallelism??0)>0?`${Number(D.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${D.totalCases>0?`${D.totalCases}${D.failedCases>0?` (${D.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",c=Math.max(1,...X.map(D=>D.wallDurationMs)),y=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${X.length} 次）</span></div>
        <div class="prof-trend-list">
          ${X.slice().reverse().map(D=>{let v=Math.max(4,Math.round(D.wallDurationMs/c*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${D.taskId} · ${s(D.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${D.failedCases>0?"is-fail":""}" style="width:${v}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(ut(D.wallDurationMs))} · ${Number(D.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(U)}</div>
          <div class="prof-kpi-sub">${s(F)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(W)}</div>
          <div class="prof-kpi-sub">${O?`配额 ${O.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${G.length}</div>
          <div class="prof-kpi-sub">${u.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${b}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${L}</div>
      ${r}
      ${y}
    `;let A=document.getElementById("profCreateOptTaskBtn");A&&(A.onclick=()=>{let D=[];if(G.length>0){D.push("## 检测到的测试瓶颈告警");for(let v of G)D.push(`- [${v.code}] ${v.title}: ${v.message}${v.suggestion?`（建议：${v.suggestion}）`:""}`);D.push("")}if((u?.slowestSuites||[]).length>0){D.push("## Top 慢测试套件/类");for(let v of(u?.slowestSuites||[]).slice(0,8))D.push(`- ${v.suiteKey}: 中位 ${(v.medianDurationMs/1e3).toFixed(1)}s（占比 ${v.sharePercent}% / ${v.caseCount} 用例）`)}H(),t("优化高耗时测试套件与并行分片效率",D.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},q=()=>{let O=u?.slowestSuites||[],G=u?.latestProfile?.topSlowCases||[],X=u?.flakyTests||[],b=O.length>0?`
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
              ${O.map(F=>{let L=F.deltaVsBaselineMs?`${F.deltaVsBaselineMs>0?"+":""}${ut(F.deltaVsBaselineMs)}`:"-",K=(F.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(F.suiteKey)}</td>
                    <td>${s(ut(F.medianDurationMs))}</td>
                    <td>${s(ut(F.latestDurationMs))}</td>
                    <td ${K}>${s(L)}</td>
                    <td>${F.caseCount}</td>
                    <td>${Number(F.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',W=G.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${G.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${G.map(F=>`
                <tr>
                  <td class="mono">${s(F.suiteKey)}</td>
                  <td class="mono">${s(F.caseName)}</td>
                  <td>${s(ut(F.durationMs))}</td>
                  <td>${s(F.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",U=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${X.map(F=>`
                <tr>
                  <td class="mono">${s(`${F.suiteKey}.${F.caseName}`)}</td>
                  <td><strong style="color:${F.flakyTransitions>0?"var(--warn)":"inherit"};">${F.flakyTransitions}</strong></td>
                  <td>${F.passCount} / ${F.failCount}</td>
                  <td class="text-muted">${s(F.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${b}
      ${W}
      ${U}
    `},_=()=>{let O=d?.configHealth||u?.configHealth,G=O?`${O.status}${O.hotReloaded?" · 已热重载":""}`:"未检测",X=d?.previewSteps||[],b=(g?.projectGraph?.length?g.projectGraph:d?.projectGraph)||[],W=g?JSON.stringify(g.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(G)}</strong>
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(h)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${M?"checked":""} />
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
              ${X.map(y=>`
                <tr>
                  <td>${y.index}</td>
                  <td>${s(y.shortLabel)}</td>
                  <td class="mono">${y.parallelBatchId?s(y.parallelBatchId):"串行"}${y.overrideMaxCpuCores?` · ${y.overrideMaxCpuCores}核(off=${y.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(y.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${b.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${b.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${b.slice(0,20).map(y=>{let A=Array.isArray(y.coveredTestIds)?y.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(y.name)}</strong></td>
                    <td>${y.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(y.directoryPrefix||y.relativePath)}</td>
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
            <input id="profWritePathInput" type="text" class="mono" value="${s(B)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(g.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(g.notes||[]).map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(W)}</pre>
      `:""}
    `;let U=document.getElementById("profPresetSelect");U.value=m,U.onchange=()=>{m=U.value};let F=document.getElementById("profChangedPathsInput");F.onchange=()=>{h=F.value};let L=document.getElementById("profForceFullCb");L.onchange=()=>{M=L.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{I()},document.getElementById("profGenerateDraftBtn").onclick=()=>{E(!1)};let K=document.getElementById("profWritePathInput");K&&(K.onchange=()=>{B=K.value.trim()||"Tools/Testing/SmartTest.json"});let r=document.getElementById("profCopyDraftBtn");r&&W&&(r.onclick=()=>{xt(W,"已复制推荐 SmartTest JSON")});let c=document.getElementById("profWriteDraftBtn");c&&(c.onclick=()=>{(async()=>{let y=(K?.value||B).trim()||"Tools/Testing/SmartTest.json";await it(`确定将自动生成的推荐分片配置写入仓库文件 ${y} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await E(!0,y)})()})},w=async()=>{x=!0;try{$(),u=await e.getTestProfiler(15,15)}catch(O){T(`加载测试性能画像失败：${O.message}`)}finally{x=!1;try{$()}catch(O){T(`渲染测试性能画像失败：${O.message}`)}}},I=async()=>{try{let O=h.split(/[,;\n]/).map(G=>G.trim()).filter(Boolean);d=await e.previewSmartTest({preset:m||void 0,changedPaths:O.length>0?O:void 0,forceFull:M}),$()}catch(O){T(`预览智能分片失败：${O.message}`)}},E=async(O,G)=>{try{g=await e.generateSmartTest({preset:m||void 0,writeFile:O,outputPath:G||B}),O?(T(g.writtenFilePath?`已写入 ${g.writtenFilePath}`:"已写入推荐配置文件"),await I()):$()}catch(X){T(`生成推荐分片配置失败：${X.message}`)}},H=()=>{Ne("testProfilerModal")};return Je({id:"testProfilerModal",onClose:H}),p.onclick=H,i.onclick=()=>{f==="smart"?I():w()},a.onclick=()=>{f="radar",$()},l.onclick=()=>{f="slow",$()},o.onclick=()=>{f="smart",$(),d||I()},{open:async()=>{f="radar",Ge("testProfilerModal"),await w()},reset:()=>{u=null,d=null,g=null},close:H}}var _o="agentboard.theme",ya=new Set,Mn=Er(),Uo=null,jo=!1;function Er(){try{let e=window.localStorage.getItem(_o);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Cr(e){try{window.localStorage.setItem(_o,e)}catch{}}function Vo(){return Mn}function wa(){return Mn==="light"||Mn==="dark"?Mn:Uo||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function ba(){let e=wa(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Mn,t.style.colorScheme=e;for(let n of ya)n(e,Mn);return e}function zo(){if(!jo&&(jo=!0,ba(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Mn==="system"&&ba()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Ko(e){return Mn=e,Cr(e),ba()}function Go(e){return ya.add(e),()=>ya.delete(e)}function ka(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var Lr=new Set(["Draft","Blocked","Queued"]),Ar=new Set(["Planning","Running","Waiting","MergeQueued"]),Rr=new Set(["Done","Cancelled"]),Qo=8,Nt=null;function Xn(e){Nt&&Nt.container===e&&(e.removeEventListener("scroll",Nt.onScroll),e.removeEventListener("click",Nt.onClick),e.removeEventListener("keydown",Nt.onKeyDown),Nt.resizeObserver&&Nt.resizeObserver.disconnect(),Nt.scrollRafId!==null&&window.cancelAnimationFrame(Nt.scrollRafId),Nt.measureRafId!==null&&window.cancelAnimationFrame(Nt.measureRafId),Nt=null),delete e.dataset.vboardMounted}function ei(e,t){let n=Nt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let l=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:l,behavior:"smooth"})}function ti(e,t,n,a){let{snapshot:l,mergeQueue:o}=t,i=Array.isArray(l?.tasks)?l.tasks:[],p=Array.isArray(l?.tags)?l.tags:[],f=new Map(p.map(c=>[c.id,c])),u=new Map;for(let c of l?.scheduledTasks||[])if(c.hasOverlapWarning&&c.lastTaskId){let y=u.get(c.lastTaskId)||[];y.push(c),u.set(c.lastTaskId,y)}let d=new Set(l?.staleSessionTaskIds||[]),g=l?.sessionActivities||{},m=l?.unreadMessageCounts||{},h=jr(i,l?.subtaskProgressByTaskId),M=Ja(t.testQueue),B=Xa(o),x=o?.active??null,C=new Map(i.map(c=>[c.id,c])),$=l?.statusEnteredAtUtcByTaskId||{},S={boardState:t,taskById:C,tagById:f,blockingSchedulesByTaskId:u,staleSet:d,sessionActivities:g,unreadCounts:m,subtaskProgressMap:h,testRunByTaskMap:M,mergeEntryByTaskMap:B,activeMerge:x,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},q=c=>!c.isArchived&&(c.status==="Failed"||c.status==="PlanReady"||c.status==="Waiting"&&c.waitKind==="WorkflowApproval"),_=i.filter(q).sort((c,y)=>{let A=Jo(c,$),D=Jo(y,$);return A-D||c.id-y.id}),w=i.filter(c=>!c.isArchived&&!q(c)),I=Xo(w),E=Zo(I),H=w.filter(c=>Lr.has(c.status)).length,O=w.filter(c=>Ar.has(c.status)).length,G=w.filter(c=>Rr.has(c.status)).length,X=w.filter(c=>c.status==="Done").map(c=>c.id),b=i.filter(c=>!!c.isArchived),W=n.archivedSectionExpanded?b.length:l.archivedTaskCount??b.length,U=n.archivedSectionExpanded?Xo(b,"desc"):[],F=Zo(U),L=Hr(e,S,a),K=e.clientWidth||window.innerWidth||1024;L.lastContainerWidth>0&&Math.abs(K-L.lastContainerWidth)>12&&L.measuredHeights.clear(),L.lastContainerWidth=K,L.ctx=S,L.callbacks=a,L.mainParentIds=E,L.archivedParentIds=F,L.doneIds=X,L.sectionTaskIds={attention:_.map(c=>c.id),main:w.map(c=>c.id),archived:n.archivedSectionExpanded?b.map(c=>c.id):[]};let r=Dr({attentionTasks:_,mainTasksCount:w.length,mainForest:I,mainParentIds:E,notStartedCount:H,inProgressCount:O,completedCount:G,doneIds:X,archivedCountDisplay:W,archivedForest:U,archivedParentIds:F,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:L.sectionTaskIds,containerWidth:K});L.orderedVisibleTaskIds=r.filter(c=>c.kind==="task-row").map(c=>c.task.id),L.items=r,Sa(L),Ks(L,!0)}function Hr(e,t,n){if(Nt&&Nt.container===e&&e.dataset.vboardMounted==="1")return Nt;Xn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),l=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:l,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Ks(o,!1)}))},onClick:i=>Or(i,o),onKeyDown:i=>qr(i,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let i=e.clientWidth||0;i>0&&Math.abs(i-o.lastContainerWidth)>12?(o.lastContainerWidth=i,o.measuredHeights.clear(),Sa(o),Ks(o,!0)):Ks(o,!1)}),o.resizeObserver.observe(e)),Nt=o,o}function Dr(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:l,mainParentIds:o,notStartedCount:i,inProgressCount:p,completedCount:f,doneIds:u,archivedCountDisplay:d,archivedForest:g,archivedParentIds:m,archivedExpanded:h,collapsedTaskIds:M,selectedTaskIds:B,sectionTaskIds:x,containerWidth:C}=e,$=w=>{let I=x[w]||[];if(I.length===0)return"";let E=I.filter(G=>B.has(G)).length,H=E>0&&E===I.length,O=E>0&&E<I.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${w}" title="${H?"取消全选本分区工单":`全选本分区全部 ${I.length} 条工单`}">
        <input type="checkbox" class="section-select-check${O?" is-partial":""}" data-section-select="${w}" ${H?"checked":""} />
      </label>
    `},S=n.filter(w=>w.status==="Failed").length,q=n.filter(w=>w.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${S>0?`<span class="tag tag-err">需介入 ${S}</span>`:""}
          ${q>0?`<span class="tag tag-warn">待审核 ${q}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${be("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((w,I)=>{t.push({kind:"task-row",key:`task:att:${w.id}`,section:"attention",task:w,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:I===n.length-1,estimatedHeight:$a(w,C)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:l.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${i}</span>
            <span class="tag tag-plan">进行中 ${p}</span>
            <span class="tag tag-ok">已完成 ${f}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${o.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${be("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${be("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${u.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${be("archive",13)}<span>归档已完成 (${u.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let _=Yo(l,M);if(_.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):_.forEach((w,I)=>{t.push({kind:"task-row",key:`task:main:${w.node.task.id}`,section:"main",task:w.node.task,depth:w.depth,hasChildren:w.hasChildren,isExpanded:w.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:w.node.parentInSameSection,isLastInSection:I===_.length-1,estimatedHeight:$a(w.node.task,C)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:h?48:44,isSolo:!h,hasItems:h&&g.length>0,isCollapsed:!h,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${h?"true":"false"}">
        <div class="board-section-title-group">
          ${h?$("archived"):""}
          <span class="section-collapse-caret">${be(h?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${d}</span>
          <span class="text-faint">${h?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${h&&m.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${be("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${be("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),h){let w=Yo(g,M);w.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):w.forEach((I,E)=>{t.push({kind:"task-row",key:`task:arch:${I.node.task.id}`,section:"archived",task:I.node.task,depth:I.depth,hasChildren:I.hasChildren,isExpanded:I.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:I.node.parentInSameSection,isLastInSection:E===w.length-1,estimatedHeight:$a(I.node.task,C)})})}return t}function $a(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Sa(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],l=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+l}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Wr(e,t,n){if(n<=0)return 0;let a=0,l=n-1;for(;a<l;){let o=a+l+1>>1;e[o]<=t?a=o:l=o-1}return a}function Ks(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),l=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+l,i=Wr(e.offsets,a,n),p=i;for(;p<n-1&&e.offsets[p+1]<o;)p++;let f=Math.max(0,i-Qo),u=Math.min(n-1,p+Qo);if(!t&&f===e.lastRenderStart&&u===e.lastRenderEnd)return;e.lastRenderStart=f,e.lastRenderEnd=u;let d=[];for(let m=f;m<=u;m++)d.push(Nr(e.items[m],e.ctx));let g=e.offsets[f]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(g)}px, 0)`,e.windowEl.innerHTML=d.join(""),Rn(),Fr(e,f)}function Fr(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,l=!1;for(let p=0;p<n.length;p++){let f=n[p],u=f.dataset.vkey;if(!u)continue;let d=f.offsetHeight;if(d>0){let g=e.measuredHeights.get(u);(g===void 0||Math.abs(g-d)>=1)&&(e.measuredHeights.set(u,d),l=!0)}}if(!l)return;Sa(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let i=o-a;e.container.scrollTop>0&&Math.abs(i)>=1&&Math.abs(i)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+i))})}function Nr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let p=`vsec-${e.section}`,f=e.isSolo?"is-last-in-section":"",u=e.hasItems?"is-has-items":"is-empty",d=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${p} ${u} ${d} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let p=`vsec-${e.section}`,f=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${p} ${f}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let p=0;p<n;p++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let l=Ur(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,i=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${i}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${l}</div>
      </div>
    </div>
  `}function Or(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let B=a.dataset.sectionSelect,x=t.sectionTaskIds[B]||[];t.callbacks.onToggleSectionSelection(x,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let p=n.closest(".card-open-folder-btn");if(p){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(p.dataset.taskId));return}let f=n.closest("[data-toggle-tree]");if(f){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(f.dataset.toggleTree));return}let u=n.closest(".card-force-wake");if(u){e.stopPropagation(),t.callbacks.onForceWake(Number(u.dataset.taskId));return}let d=n.closest(".card-archive-btn");if(d){e.stopPropagation(),t.callbacks.onArchiveTask(Number(d.dataset.taskId),d.dataset.nextArchived==="true");return}let g=n.closest(".card-approve-btn");if(g){e.stopPropagation(),t.callbacks.onApprovePlan(Number(g.dataset.taskId));return}let m=n.closest(".card-retry-btn");if(m){e.stopPropagation(),t.callbacks.onRetryTask(Number(m.dataset.taskId));return}let h=n.closest(".card-start-now-btn");if(h){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(h.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let B=[...t.doneIds];if(B.length===0)return;(async()=>await it(`确定将当前看板中全部 ${B.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(B))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let M=n.closest(".task-row-card");if(M&&M.dataset.taskId){let B=Number(M.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(B,!t.ctx.selectedTaskIds.has(B),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(B)}}function qr(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Yo(e,t){let n=[],a=(l,o)=>{for(let i of l){let p=i.children.length>0,f=!t.has(i.task.id);n.push({node:i,depth:o,hasChildren:p,isExpanded:f}),p&&f&&a(i.children,o+1)}};return a(e,0),n}function Jo(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function Xo(e,t="asc"){let n=new Map(e.map(d=>[d.id,d])),a=new Map,l=[];for(let d of e)if(d.parentTaskId&&n.has(d.parentTaskId)&&d.parentTaskId!==d.id){let g=a.get(d.parentTaskId)||[];g.push(d),a.set(d.parentTaskId,g)}else l.push(d);let o=t==="desc"?(d,g)=>g.id-d.id:(d,g)=>d.id-g.id;l.sort(o);for(let d of a.values())d.sort((g,m)=>g.id-m.id);let i=new Set,p=(d,g)=>{i.add(d.id);let m=a.get(d.id)||[],h=[];for(let M of m)i.has(M.id)||h.push(p(M,!0));return{task:d,children:h,parentInSameSection:g}},f=l.map(d=>p(d,!1)),u=e.filter(d=>!i.has(d.id)).sort(o);for(let d of u)i.has(d.id)||f.push(p(d,!1));return f}function Zo(e){let t=[],n=a=>{for(let l of a)l.children.length>0&&(t.push(l.task.id),n(l.children))};return n(e),t}function Ur(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],l=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",i=e.status==="Waiting"&&e.waitKind==="UserPaused",p=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],f=t.sessionActivities[String(e.id)],u=l&&(p==="WaitingVerify"||f?.kind==="WaitingTest"),d=l&&(p==="WaitingMerge"||f?.kind==="WaitingMerge"),g=l&&(o||u||d||p==="WaitingApproval"||p==="WaitingVerify"||p==="WaitingMerge"||f?.kind==="WaitingTest"||f?.kind==="WaitingMerge"||f?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),m=g||i?!1:t.staleSet.has(e.id),h=(g||i)&&f&&(f.kind==="SuspectedStale"||f.kind==="SessionNotFound")?void 0:f,M=t.unreadCounts[String(e.id)]||0,B=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,x=t.boardState.snapshot.mergeLockTaskId===e.id,C=t.testRunByTaskMap.get(e.id),$=i?"card-st-UserPaused":`card-st-${e.status}`,S=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",q=a.length>0?"card-schedule-warn":"",_=e.isArchived?"card-is-archived":"",w=t.selectedTaskIds.has(e.id),I=w?"card-is-selected":"",E="";n.isTreeSection&&(n.hasChildren?E=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${be(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:E='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let H="";e.status==="Failed"&&e.lastError?H=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(H=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let O=[];if(n.showEnteredWait){let F=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,L=Math.max(0,(Date.now()-new Date(F).getTime())/1e3);O.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${be("clock",12)}
        <span data-live-since="${s(F)}" data-live-prefix="已等待 ">已等待 ${s(gt(L))}</span>
      </span>
    `)}if(e.status==="Waiting")if(i){let F=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";O.push(`
        <span class="telemetry-pill is-paused" title="${s(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${be("moon",12)}
          <span>💤 已休眠 · ${s(F)}</span>
        </span>
      `)}else if(o)O.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${be("check",12)}
          <span>待人工审批</span>
        </span>
      `);else{let F=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(L=>`#${L}`).join(","):"信箱";O.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${be("clock",12)}
          <span>等 ${s(F)} · ${s(Ps(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let G=Ls(t.subtaskProgressMap.get(e.id),"row");if(G&&O.push(G),e.status==="MergeQueued"){let F=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,L=t.mergeEntryByTaskMap.get(e.id),K=As(F,L,C);K&&O.push(`<div class="row-progress-slot">${K}</div>`)}else{let F=ps(C,e.status,!0);F&&O.push(`<div class="row-progress-slot">${F}</div>`)}let X=Vr(h,m);X&&O.push(X);let b=[];e.parentTaskId&&!n.parentInSameSection&&b.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${be("arrow-up",10)}#${e.parentTaskId}</span>`),M>0&&b.push(`<span class="tag tag-msg">${be("mail",11)}<span>${M}</span></span>`),B>0&&b.push(`<span class="tag" title="含 ${B} 个附件">${be("paperclip",11)}<span>${B}</span></span>`),e.requireWalkthrough?b.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${be("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${be("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&b.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${be("file-text",11)}<span>WT</span></span>`),x&&b.push(`<span class="tag tag-warn">${be("lock",11)}<span>合并锁</span></span>`);for(let F of a)b.push(`<span class="tag tag-err" title="${s(F.overlapWarningMessage||"")}">${be("alert",11)}<span>阻塞:${s(F.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&b.push('<span class="tag tag-plan">仅Plan</span>'),l){let F=rn(e.workflowId)||"Workflow";b.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(F)}</span>`),u?b.push('<span class="tag tag-plan">Verify步骤</span>'):d?b.push('<span class="tag tag-plan">Merge步骤</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&b.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&b.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(F=>`#${F}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?b.push(`<span class="tag tag-hash">${s(on(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&b.push(`<span class="tag tag-branch">分支@${s(on(e.deliveredBranchHash))}</span>`);let W=(e.tagIds||[]).map(F=>t.tagById.get(F)).filter(F=>!!F);for(let F of W.slice(0,2))b.push(`<span class="tag tag-custom" style="border-color:${s(F.color)};color:${s(F.color)};">${s(F.name)}</span>`);W.length>2&&b.push(`<span class="tag">+${W.length-2}</span>`);let U=[];return U.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${be("folder",12)}</button>`),!e.isArchived&&_r(e,t)&&U.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${be("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&U.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${be("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&U.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${be("check",11)}<span>批准开工</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&U.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${be("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&U.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${be("archive",12)}<span>归档</span></button>`),e.isArchived&&U.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${be("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${$} ${q} ${_} ${I}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${w?"checked":""} />
        </label>
        ${E}
        <span class="task-key ${S}">#${e.id}</span>
        <span class="status-badge st-${s(i?"UserPaused":e.status)}">${s(Ms(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${H}
        </div>
      </div>
      <div class="row-center">
        ${O.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${b.join("")}</div>
        <span class="row-model-hint" title="优先级 P${e.priority} · 模型 ${s(e.model)}">P${e.priority} · ${s(e.model)}</span>
        ${U.length>0?`<div class="row-actions">${U.join("")}</div>`:""}
      </div>
    </article>
  `}function jr(e,t){let n=new Map;if(t){for(let[l,o]of Object.entries(t)){let i=Number(l);Number.isFinite(i)&&o&&o.totalCount>0&&n.set(i,o)}return n}let a=new Map;for(let l of e){if(!l.parentTaskId)continue;let o=a.get(l.parentTaskId)||[];o.push(l),a.set(l.parentTaskId,o)}for(let[l,o]of a.entries()){let i=Cs(o);i&&n.set(l,i)}return n}function _r(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let l=t.taskById.get(a);if(l&&l.status!=="Done"&&l.status!=="Cancelled")return!1}return!0}function Vr(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${be("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${be("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${be("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${be("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${be("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${be("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${be("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${be("alert",11)}<span>疑卡住</span></span>`:""}}var Ta=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],xa=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],Ma=80,Wn=new Set,Gt="full",ni="",si=0,ai=0,$t=0,Ht=0,Ia=0,$s=null;function Ss(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function zr(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(l=>`<span class="badge badge-muted" title="输入 ${(l.inputTokens??0).toLocaleString()} / 输出 ${(l.outputTokens??0).toLocaleString()} / 缓存 ${(l.cachedTokens??0).toLocaleString()}">${s(l.key)}: ${Ss(l.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(l=>`<span class="badge badge-info">${s(l.key)} (${l.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${Ss(e.totalTokens)}</strong> <span class="text-faint">(入 ${Ss(e.totalInputTokens)} / 出 ${Ss(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${Ss(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Kr=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Gr(e,t,n){let a=Math.max(6e4,t-e),l=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/l,i=xa[xa.length-1];for(let d of xa)if(d>=o){i=d;break}let p=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),f=Math.ceil(e/i)*i,u=[];for(let d=f;d<=t;d+=i){let g=(d-e)/a*100;g>=0&&g<=100&&u.push({ms:d,pct:g,label:Is(d,p)})}return(u.length===0||u[0].pct>14)&&u.unshift({ms:e,pct:0,label:Is(e,p)}),u[u.length-1].pct<86&&u.push({ms:t,pct:100,label:Is(t,p)}),u}function oi(e,t,n,a){$s&&($s.disconnect(),$s=null),e.className="timeline-page";let l=Array.isArray(n)?n:[],o=Array.isArray(t?.tasks)?t.tasks:[],i=new Map(l.map(Y=>[Y.id,Y])),p=new Date(t.windowStartUtc).getTime(),f=Math.max(p+6e4,new Date(t.windowEndUtc).getTime()),u=`${a.rangePreset}|${a.includeArchived}`;ni!==u||Ht<=$t||$t<p-12e4||Ht>f+3e5?(ni=u,$t=p,Ht=f):Math.abs(Ht-ai)<9e4&&Math.abs($t-si)<9e4?($t=p,Ht=f):($t=Math.max(p,Math.min($t,f-6e4)),Ht=Math.min(f,Math.max($t+6e4,Ht))),si=p,ai=f;let d=t.excludedArchivedTaskCount??0,g=Kr.map(Y=>`
    <button type="button" class="view-btn ${a.rangePreset===Y.key?"active":""}" data-tl-range="${Y.key}">${Y.label}</button>
  `).join(""),m=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${d>0?` (${d})`:""}</button>`,h=Ta.map(Y=>`
      <button type="button" class="legend-item legend-toggle ${Wn.has(Y.key)?"is-hidden":""}" data-series-toggle="${Y.key}" title="点击开关该曲线">
        <i class="${Y.swatchClass}" style="border-top-color:${Y.color};"></i>
        <span>${s(Y.label)}</span>
      </button>
    `).join(""),M=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(Y=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${On[Y]};"></i>
      ${s(Pt[Y])}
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
          ${g}
        </div>
        ${m}
      </div>
    </section>

    ${zr(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${h}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Gt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${Gt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${Gt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Gt==="mini"?"is-mini":Gt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${M}
    </div>
  `;let B=e.querySelector("#tlWorkspace"),x=e.querySelector("#tlChartBand"),C=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),S=e.querySelector("#tlTopAxisTrack"),q=e.querySelector("#tlTopTicks"),_=e.querySelector("#tlBottomTicks"),w=e.querySelector("#tlScroll"),I=e.querySelector("#tlRowsHost"),E=e.querySelector("#tlCrosshairLine"),H=e.querySelector("#tlCrosshairPill"),O=e.querySelector("#tlChartTooltip"),G=Date.now(),X=t.concurrencySeries||[],b=X.map(Y=>new Date(Y.atUtc).getTime()),W=[],U=()=>S.getBoundingClientRect(),F=()=>window.innerWidth<=640?60:44,L=()=>{let Y=Math.max(240,S.clientWidth||640);W=Gr($t,Ht,Y);let ne=W.map((z,oe)=>`<span class="tl-tick-label ${oe===0&&z.pct<4?"is-first":oe===W.length-1&&z.pct>96?"is-last":""}" style="left:${z.pct.toFixed(3)}%;">${s(z.label)}</span>`).join("");q.innerHTML=ne,_.innerHTML=ne},K=()=>{if(Gt==="collapsed")return;let Y=Math.max(240,Math.floor($.clientWidth||S.clientWidth||640)),ne=Gt==="mini"?64:154,z=10,ve=Math.max(24,ne-z-8),me=Math.max(1,Ht-$t),Z=Ta.filter(Oe=>!Wn.has(Oe.key)),ye=X.reduce((Oe,Ve)=>Math.max(Oe,Ve.activeExecutionCount,Ve.activeTestCount??0,Ve.queuedTestCount??0,Ve.waitingCount,Ve.mergeQueuedCount,Ve.planReadyCount),0),V=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ye+1,2),se=Oe=>(Oe-$t)/me*Y,ie=Oe=>z+ve-Oe/V*ve;C.innerHTML=`<span>${V}</span>${Gt==="full"?`<span>${Math.round(V/2)}</span>`:""}<span>0</span>`;let ue=ve/V,ce=Math.min(3.2,Math.max(1.8,ue*.22)),Ie=z+2,Te=z+ve-1.5,Pe=new Map;for(let Oe of Z)Pe.set(Oe.key,new Array(X.length));for(let Oe=0;Oe<X.length;Oe++){let Ve=X[Oe],Xe=new Map;for(let ot of Z){let rt=ot.pick(Ve),fe=Xe.get(rt)||[];fe.push(ot),Xe.set(rt,fe)}for(let[ot,rt]of Xe.entries()){let fe=ie(ot),de=rt.length;for(let $e=0;$e<de;$e++){let Le=fe;de>1?Le=ot===0?Te-(de-1-$e)*ce:fe+($e-(de-1)/2)*ce:ot===0&&(Le=Te),Pe.get(rt[$e].key)[Oe]=Math.max(Ie,Math.min(Te,Le))}}}let ge=Oe=>{if(X.length===0)return"";let Ve=Pe.get(Oe.key);if(!Ve||Ve.length===0)return"";let Xe=`M ${se(b[0]).toFixed(1)} ${Ve[0].toFixed(1)}`;for(let ot=1;ot<X.length;ot++){let rt=Ve[ot-1].toFixed(1),fe=se(b[ot]).toFixed(1),de=Ve[ot].toFixed(1);Xe+=` L ${fe} ${rt} L ${fe} ${de}`}return Xe},Be=()=>{if(X.length===0||Wn.has("active"))return"";let Oe=`M ${se(b[0]).toFixed(1)} ${ie(X[0].activeExecutionCount).toFixed(1)}`;for(let rt=1;rt<X.length;rt++){let fe=ie(X[rt-1].activeExecutionCount).toFixed(1),de=se(b[rt]).toFixed(1),$e=ie(X[rt].activeExecutionCount).toFixed(1);Oe+=` L ${de} ${fe} L ${de} ${$e}`}let Ve=se(b[X.length-1]).toFixed(1),Xe=se(b[0]).toFixed(1),ot=(z+ve).toFixed(1);return`${Oe} L ${Ve} ${ot} L ${Xe} ${ot} Z`},Me=W.map(Oe=>{let Ve=Oe.pct/100*Y;return`<line x1="${Ve.toFixed(1)}" y1="${z}" x2="${Ve.toFixed(1)}" y2="${(z+ve).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),lt=[0,Math.round(V/2),V].filter((Oe,Ve,Xe)=>Xe.indexOf(Oe)===Ve).map(Oe=>{let Ve=ie(Oe);return`<line x1="0" y1="${Ve.toFixed(1)}" x2="${Y}" y2="${Ve.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),mt=ie(t.maxConcurrency),De=Be(),Dt=Z.map(Oe=>{let Ve=ge(Oe);if(!Ve)return"";let Xe=Oe.dashArray?` stroke-dasharray="${Oe.dashArray}"`:"";return`<path d="${Ve}" fill="none" stroke="${Oe.color}" stroke-width="${Oe.strokeWidth}"${Xe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${Y}" height="${ne}" viewBox="0 0 ${Y} ${ne}" class="concurrency-svg" preserveAspectRatio="none">
        ${lt}
        ${Me}
        <line x1="0" y1="${mt.toFixed(1)}" x2="${Y}" y2="${mt.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${De?`<path d="${De}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Dt}
      </svg>
    `},r=()=>{let Y=o.length;if(Y===0){I.style.paddingTop="0px",I.style.paddingBottom="0px",I.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let ne=F(),z=Math.max(1,Ht-$t),oe=Y>Ma,ve=0,me=Y;if(oe){let V=w.clientHeight||480,se=Math.ceil(V/ne);ve=Math.max(0,Math.floor(w.scrollTop/ne)-8),me=Math.min(Y,ve+se+16),I.style.paddingTop=`${ve*ne}px`,I.style.paddingBottom=`${Math.max(0,Y-me)*ne}px`}else I.style.paddingTop="0px",I.style.paddingBottom="0px";let Z=W.map(V=>`<span class="gantt-gridline" style="left:${V.pct.toFixed(3)}%;"></span>`).join(""),ye=o.slice(ve,me);I.innerHTML=ye.map(V=>{let se=(V.tagIds||[]).slice(0,1).map(ce=>{let Ie=i.get(ce);return Ie?`<span class="tag tag-custom" style="border-color:${s(Ie.color)};color:${s(Ie.color)};">${s(Ie.name)}</span>`:""}).join(""),ie=(V.spans||[]).map(ce=>{let Ie=new Date(ce.startedAtUtc).getTime(),Te=ce.endedAtUtc?new Date(ce.endedAtUtc).getTime():G;if(Te<=$t||Ie>=Ht)return"";let Pe=Math.max($t,Ie),ge=Math.min(Ht,Te);if(ge<=Pe)return"";let Be=(Pe-$t)/z*100,Me=Math.max(.45,(ge-Pe)/z*100),lt=On[ce.status]||"#64748b",mt=Math.max(0,(Te-Ie)/1e3),De=`${Pt[ce.status]||ce.status}（第 ${ce.attempt} 次）
${st(ce.startedAtUtc)} ~ ${ce.endedAtUtc?st(ce.endedAtUtc):"进行中"}
耗时：${gt(mt)}${ce.note?`
说明：${ce.note}`:""}`;return`<div class="gantt-seg" style="left:${Be.toFixed(3)}%;width:${Me.toFixed(3)}%;background:${lt};" title="${s(De)}"></div>`}).join(""),ue=V.currentStatus==="Failed"?"task-key-err":V.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${V.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${V.taskId}</span>
              <span class="gantt-title" title="${s(V.title)}">${s(V.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(V.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(Pt[V.currentStatus]||V.currentStatus)}</span>
              ${se}
            </div>
          </div>
          <div class="gantt-track">
            ${Z}
            <div class="gantt-bar-wrap">${ie}</div>
          </div>
        </div>
      `}).join("")},c=()=>{L(),K(),r()},y=(Y,ne)=>{let z=U(),oe=B.getBoundingClientRect();if(z.width<=0)return;let ve=Y-z.left;if(ve<0||ve>z.width){A();return}let me=z.left-oe.left+ve,Z=(Gt==="collapsed"?S:x).getBoundingClientRect().top-oe.top,ye=w.getBoundingClientRect().bottom-oe.top;E.style.top=`${Math.max(0,Math.round(Z))}px`,E.style.height=`${Math.max(0,Math.round(ye-Z))}px`,E.style.transform=`translateX(${me.toFixed(1)}px)`,E.classList.remove("hidden");let V=ve/z.width,se=$t+V*(Ht-$t);H.textContent=ia(se);let ie=Math.max(58,Math.min(z.width-58,ve));if(H.style.left=`${ie.toFixed(0)}px`,H.classList.remove("hidden"),ne&&X.length>0&&Gt!=="collapsed"){let ue=0;for(let Me=0;Me<b.length&&b[Me]<=se;Me++)ue=Me;let ce=X[ue],Ie=Ta.map(Me=>`
        <div class="chart-tooltip-row" ${Wn.has(Me.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Me.color};"></i>${s(Me.label)}</span>
          <span class="chart-tooltip-val">${Me.pick(ce)}</span>
        </div>
      `).join("");O.innerHTML=`
        <div class="chart-tooltip-time">${s(ia(se))}</div>
        ${Ie}
      `,O.classList.remove("hidden");let Te=O.offsetWidth||180,Pe=x.getBoundingClientRect().top-oe.top+8,ge=me+12,Be=ge+Te>oe.width-8?Math.max(8,me-Te-12):ge;O.style.top=`${Math.round(Pe)}px`,O.style.left=`${Math.round(Be)}px`}else O.classList.add("hidden")},A=()=>{E.classList.add("hidden"),H.classList.add("hidden"),O.classList.add("hidden")},D=(Y,ne=.5)=>{let z=Math.max(6e4,f-p),oe=Ht-$t,ve=Math.min(z,6e4),me=Math.max(ve,Math.min(z,oe*Y)),ye=$t+oe*ne-me*ne,V=ye+me;ye<p&&(ye=p,V=Math.min(f,ye+me)),V>f&&(V=f,ye=Math.max(p,V-me)),$t=ye,Ht=V,c()},v=()=>{$t=p,Ht=f,c()},R=e.querySelector("#tlToggleArchivedBtn");R&&(R.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(Y=>{Y.onclick=()=>{let ne=Y.dataset.tlRange;ne&&ne!==a.rangePreset&&a.onChangeRangePreset(ne)}}),e.querySelectorAll("[data-series-toggle]").forEach(Y=>{Y.onclick=()=>{let ne=Y.dataset.seriesToggle;Wn.has(ne)?(Wn.delete(ne),Y.classList.remove("is-hidden")):(Wn.add(ne),Y.classList.add("is-hidden")),K()}}),e.querySelectorAll("[data-chart-mode]").forEach(Y=>{Y.onclick=()=>{Gt=Y.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ne=>ne.classList.toggle("active",ne===Y)),x.classList.toggle("is-mini",Gt==="mini"),x.classList.toggle("is-collapsed",Gt==="collapsed"),c()}}),e.querySelector("#tlZoomInBtn").onclick=()=>D(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>D(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>v(),S.ondblclick=()=>v();let P=null,Q=0,ee=0;S.onmousedown=Y=>{P=Y.clientX,Q=$t,ee=Ht;let ne=oe=>{if(P===null)return;let ve=Math.max(1,S.clientWidth),me=oe.clientX-P,Z=ee-Q,ye=-(me/ve)*Z,V=Q+ye,se=ee+ye;V<p&&(V=p,se=p+Z),se>f&&(se=f,V=Math.max(p,f-Z)),$t=V,Ht=se,c()},z=()=>{P=null,window.removeEventListener("mousemove",ne),window.removeEventListener("mouseup",z)};window.addEventListener("mousemove",ne),window.addEventListener("mouseup",z)};let N=(Y,ne)=>{if(ne&&!Y.ctrlKey&&!Y.metaKey)return;Y.preventDefault();let z=U(),oe=z.width>0?Math.max(0,Math.min(1,(Y.clientX-z.left)/z.width)):.5;D(Y.deltaY>0?1.35:.74,oe)};if(S.addEventListener("wheel",Y=>N(Y,!1),{passive:!1}),B.addEventListener("wheel",Y=>N(Y,!0),{passive:!1}),$.onmousemove=Y=>y(Y.clientX,!0),w.onmousemove=Y=>y(Y.clientX,!1),B.onmouseleave=()=>A(),I.onclick=Y=>{let ne=Y.target.closest(".gantt-row");ne&&ne.dataset.taskId&&a.onSelectTask(Number(ne.dataset.taskId))},w.onscroll=()=>{Ia=w.scrollTop,o.length>Ma&&r()},c(),w.scrollTop=Ia,o.length>Ma&&Ia>0&&r(),typeof ResizeObserver<"u"){let Y=Math.floor(S.clientWidth);$s=new ResizeObserver(()=>{let ne=Math.floor(S.clientWidth);ne>0&&Math.abs(ne-Y)>=6&&(Y=ne,c())}),$s.observe(S)}}var di="agentboard.workflow.nodes.v1",Gs="agentboard.workflow.clipboard.v1",bn=null,Pa=new Set,ii=!1;function In(e){return JSON.parse(JSON.stringify(e))}function Qr(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===di&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function Ba(){for(let e of Pa)try{e()}catch{}}function ci(e){if(Pa.add(e),!ii&&typeof window<"u"){ii=!0;try{window.addEventListener("storage",t=>{t.key===Gs&&(bn=ui(),Ba())})}catch{}}return()=>{Pa.delete(e)}}function ui(){try{let e=window.localStorage.getItem(Gs);if(!e)return null;let t=JSON.parse(e);return Qr(t)?t:null}catch{return null}}function Qs(){if(bn)return bn;let e=ui();return e&&(bn=e),bn}function pi(){bn=null;try{window.localStorage.removeItem(Gs)}catch{}Ba()}function mi(e){bn=In(e);try{window.localStorage.setItem(Gs,JSON.stringify(bn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(bn,null,2)).catch(()=>{})}catch{}Ba()}function Yr(e){let t=[],n=(a,l,o,i)=>{let p=(l||"").trim();p&&t.push({edgeKind:a,target:p,branchName:o,exitName:i})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,l]of Object.entries(e.exits||{}))n("subflowExit",l,void 0,a);return t}function Jr(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,l;for(;(l=a.exec(n))!==null;)t.add(l[1]);let o=i=>{if(!i)return;let p=/\binputs\.([a-zA-Z0-9_-]+)/g,f;for(;(f=p.exec(i))!==null;)t.add(f[1])};for(let i of e){o(i.when);for(let p of i.parallelBranches||[])o(p.when)}return t}function Ea(e,t,n){let a=new Set(t),l=(e.steps||[]).filter(C=>a.has(C.id));if(l.length===0)return null;let o=new Map,i=new Map;for(let C of l)o.set(C.id,0),i.set(C.id,[]);let p=[];for(let C of l)for(let $ of Yr(C))a.has($.target)?$.target!==C.id&&(i.get(C.id).push($.target),o.set($.target,(o.get($.target)||0)+1)):zn($.target)||p.push({fromStepId:C.id,edgeKind:$.edgeKind,branchName:$.branchName,exitName:$.exitName,originalTarget:$.target});let f=l.filter(C=>(o.get(C.id)||0)===0).map(C=>C.id),u=[],d=[...f],g=new Set(d),m=new Map(o);for(;d.length>0;){let C=d.shift();u.push(C);for(let $ of i.get(C)||[]){let S=(m.get($)||1)-1;m.set($,S),S<=0&&!g.has($)&&(g.add($),d.push($))}}for(let C of l)g.has(C.id)||u.push(C.id);let h=new Map(l.map(C=>[C.id,C])),M=u.map(C=>In(h.get(C))),B=Jr(M),x={};for(let C of B)e.inputs&&e.inputs[C]&&(x[C]=In(e.inputs[C]));return{type:di,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:M,referencedInputs:x,entryStepIds:f.length>0?f:[M[0].id],danglingEdges:p}}function ri(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function li(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let a=e.slice(0,n);if(t[a])return`${t[a]}${e.slice(n)}`}return e}function fi(e,t){let n=Object.keys(t).filter(i=>t[i]!==i);if(n.length===0)return e;n.sort((i,p)=>p.length-i.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(ri).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),l=new RegExp(`(\\bsteps\\.)(${n.map(ri).join("|")})(\\.|\\/)`,"g"),o=(i,p)=>{if(typeof i=="string"){let f=i.replace(a,(u,d,g,m)=>`${d}${t[g]||g}${m}`);return p==="expression"&&(f=f.replace(l,(u,d,g,m)=>`${d}${t[g]||g}${m}`)),f}if(Array.isArray(i))return p==="stepIds"?i.map(f=>typeof f=="string"?li(f,t):o(f)):i.map(f=>o(f));if(i&&typeof i=="object"){let f={};for(let[u,d]of Object.entries(i))u==="againstStepId"&&typeof d=="string"?f[u]=li(d,t):f[u]=o(d,u);return f}return i};return o(e)}function Xr(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),l=2;for(;t.has(`${a}_${l}`);)l++;let o=`${a}_${l}`;return t.add(o),o}function gi(e,t,n={}){let a=In(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let l=new Set(a.steps.map($=>$.id)),o=new Set(l),i=new Set(t.steps.map($=>$.id)),p={};for(let $ of t.steps)p[$.id]=Xr($.id,o);let f={},u=($,S,q,_,w)=>{let I=f[$]||[];I.push({fromStepId:$,edgeKind:S,branchName:_,exitName:w,originalTarget:q,suggestedTarget:l.has(q)?q:void 0}),f[$]=I},d=($,S,q,_,w)=>{let I=(q||"").trim();if(I){if(zn(I))return I;if(i.has(I))return p[I];u($,S,I,_,w)}},g=[];for(let $ of t.steps){let S=fi(In($),p),q=p[$.id];if(S.id=q,S.next&&(S.next=d(q,"next",S.next)),S.onApprove&&(S.onApprove=d(q,"onApprove",S.onApprove)),S.onReject&&(S.onReject=d(q,"onReject",S.onReject)),S.onPass&&(S.onPass=d(q,"onPass",S.onPass)),S.onFail&&(S.onFail=d(q,"onFail",S.onFail)),S.onMergeFail&&(S.onMergeFail=d(q,"onMergeFail",S.onMergeFail)),S.onMaxIterations&&(S.onMaxIterations=d(q,"onMaxIterations",S.onMaxIterations)),Array.isArray(S.branches)&&(S.branches=S.branches.map(_=>({..._,target:d(q,"decisionBranch",_.target,_.name)||""}))),S.exits&&typeof S.exits=="object"){let _={};for(let[w,I]of Object.entries(S.exits)){let E=d(q,"subflowExit",I,void 0,w);E&&(_[w]=E)}S.exits=_}g.push(S)}let m=null,h=t.entryStepIds[0]?p[t.entryStepIds[0]]:g[0]?.id;if(n.anchorStepId&&h){let $=a.steps.find(S=>S.id===n.anchorStepId);if($){let S=Qt($.kind);S==="agent"||S==="parallel"?($.next=h,m=$.id):S==="approval"?($.onApprove=h,m=$.id):(S==="verify"||S==="publish")&&($.onPass=h,m=$.id)}}a.steps.push(...g),!a.entry&&h&&(a.entry=h);let M=[];for(let[$,S]of Object.entries(t.referencedInputs||{}))a.inputs[$]||(a.inputs[$]=In(S),M.push($));let B=Object.entries(p).filter(([$,S])=>$!==S).length,x=Object.values(f).reduce(($,S)=>$+S.length,0),C=[`已粘贴 ${g.length} 个节点`];return B>0&&C.push(`重命名 ${B} 个冲突 ID`),M.length>0&&C.push(`自动导入 ${M.length} 个 inputs`),m&&C.push(`已接在 ${m} 后`),x>0&&C.push(`${x} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:g.map($=>$.id),renamedMap:p,importedInputNames:M,danglingByStep:f,anchoredFrom:m,summary:C.join(" · ")}}function hi(e,t,n,a){let l=Ea(e,t,e.id);if(!l||l.steps.length===0)return null;let o=new Set(l.steps.map(u=>u.id)),i=[],p=u=>{let d=u.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return i.includes(d)||i.push(d),d},f=In(l.steps).map(u=>{let d=(g,m,h)=>{let M=(m||"").trim();return M?o.has(M)||zn(M)?M:p(h||(g==="onFail"||g==="onReject"?"fail":"done")):void 0};if(u.next&&(u.next=d("next",u.next)),u.onApprove&&(u.onApprove=d("onApprove",u.onApprove)),u.onReject&&(u.onReject=d("onReject",u.onReject)),u.onPass&&(u.onPass=d("onPass",u.onPass)),u.onFail&&(u.onFail=d("onFail",u.onFail)),u.onMergeFail&&(u.onMergeFail=d("onMergeFail",u.onMergeFail)),u.onMaxIterations&&(u.onMaxIterations=d("onMaxIterations",u.onMaxIterations)),u.exits&&typeof u.exits=="object"){let g={};for(let[m,h]of Object.entries(u.exits)){let M=d("subflowExit",h,m);M&&(g[m]=M)}u.exits=g}return Array.isArray(u.branches)&&(u.branches=u.branches.map(g=>{let m={...g,target:d("decisionBranch",g.target,g.name)||p(g.name||"done")};return delete m.startsNewRound,m})),u});return i.length===0&&i.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:l.entryStepIds[0]||f[0].id,maxTotalSteps:25,inputs:l.referencedInputs,exits:i,steps:f}}function vi(e,t,n){let a=n.trim();if(!a||a===t)return e;let l={[t]:a},o=fi(In(e),l);o.entry===t&&(o.entry=a),o.budgets?.onBudgetExceeded===t&&(o.budgets={...o.budgets,onBudgetExceeded:a});for(let i of o.steps||[]){if(i.id===t&&(i.id=a),i.next===t&&(i.next=a),i.onApprove===t&&(i.onApprove=a),i.onReject===t&&(i.onReject=a),i.onPass===t&&(i.onPass=a),i.onFail===t&&(i.onFail=a),i.onMergeFail===t&&(i.onMergeFail=a),i.onMaxIterations===t&&(i.onMaxIterations=a),Array.isArray(i.branches))for(let p of i.branches)p.target===t&&(p.target=a);if(i.exits)for(let p of Object.keys(i.exits))i.exits[p]===t&&(i.exits[p]=a)}return o}var Zr=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function Ct(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var et=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),pt=(e,t,n,a,l={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${l.type||"text"}"${l.cls?` class="${l.cls}"`:""} value="${s(String(n))}"${l.ph?` placeholder="${s(l.ph)}"`:""}${l.min!==void 0?` min="${l.min}"`:""}${l.max!==void 0?` max="${l.max}"`:""}${a?" disabled":""}/></label>`,at=(e,t,n,a,l="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${l?` ${l}`:""}${a?" disabled":""}>${n}</select></label>`;function pn(e,t,n){let a=(t||"").trim(),l=[["","— 未连接 —"]],o=new Set(["","$escalate","$fail"]);for(let i of e.steps||[])i.id!==n&&(o.add(i.id),l.push([i.id,i.title?`${i.id} (${i.title})`:i.id]));if(e.kind?.toLowerCase()==="subflow")for(let i of e.exits||[])o.add(i),l.push([i,`出口: ${i}`]);return l.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!o.has(a)&&l.push([a,`${a} (未定义)`]),et(l,a)}function yi(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function bi(e,t,n,a){let l=e||[],o=l.map(f=>`<span class="wf-skill-tag"><span>${s(f)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(f)}" data-skill-prefix="${a}">×</button>`}</span>`).join(""),i=t.filter(f=>!l.includes(f.canonicalRef)&&!l.includes(f.bareId)),p=!n&&l.length<8?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${l.length}/8)…</option>${i.map(f=>`<option value="${s(f.canonicalRef)}">[${s(f.layer)}] ${s(f.name||f.bareId)} (${(f.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${a}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${a}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${o||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${p}</div>`}function wi(e,t,n){let a=e||{},l=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${a.enabled?" checked":""}${l}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(a.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+at("模式 (mode)",`${n}KnowMode`,et([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],Ct(a.mode)),t)+at("范围 (scope)",`${n}KnowScope`,et([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],Ct(a.scope)),t)+'</div><div class="wf-insp-row">'+at("来源 (sourceKind)",`${n}KnowSource`,et(["all","lesson","task","audit","workflow"].map(o=>[o,o]),a.sourceKind||"all"),t)+pt("分类 (category)",`${n}KnowCategory`,a.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+pt("条数",`${n}KnowMaxItems`,a.maxItems??5,t,{type:"number",min:1,max:20})+pt("字节",`${n}KnowMaxBytes`,a.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+pt("查询词 (query)",`${n}KnowQuery`,a.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function Ca(e,t,n){let a=t?" disabled":"",l=e.map((o,i)=>{let p=Ct(o.kind||"artifact_exists")||"artifact_exists",f="";if(p==="artifact_exists")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${i}" value="${s(o.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${i}"${a}>${et([["","scope: storage"],["workspace","workspace"],["auto","auto"]],Ct(o.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${i}"${o.nonEmpty?" checked":""}${a}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${i}" value="${s(o.minBytes!=null?String(o.minBytes):"")}" placeholder="minBytes (可选)"${a}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${i}" value="${s(o.maxBytes!=null?String(o.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${a}/></div>`;else if(p==="verdict")f=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${i}" value="${s(o.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${i}" value="${s((o.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${i}" value="${s((o.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`;else if(p==="reviewer_independent"){let u=o.requireCandidateMatchMode!=null?String(o.requireCandidateMatchMode).toLowerCase():"";f=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${i}" value="${s(o.againstStepId||"")}" placeholder="againstStepId (如 implement)"${a}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${i}" value="${s((o.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${a}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${i}"${o.requireDistinctReviewers!==!1?" checked":""}${a}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${i}"${a}>${et([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],u)}</select></div>`}else p==="test_passed"?f=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${i}" value="${s(o.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:p==="expression"&&(f=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${i}" value="${s(o.expression||"")}" placeholder="安全布尔表达式"${a}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${i}"${a}>${et(Zr,p)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${i}" data-ck-group="${n}">✕</button>`}</div>${f}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${l||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function ki(e){let t=[],n=()=>{for(let u of t)try{u.destroy()}catch{}t=[]},a=(u,d,g,m,h)=>{let M=u.querySelector(`[data-ck-container="${d}"]`);M&&(M.querySelector(`[data-ck-add="${d}"]`)?.addEventListener("click",()=>{h.onMutate(B=>m(B,[...g(B),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),M.querySelectorAll(`[data-ck-rm][data-ck-group="${d}"]`).forEach(B=>{B.onclick=()=>{let x=Number(B.dataset.ckRm);h.onMutate(C=>m(C,g(C).filter(($,S)=>S!==x)))}}),M.querySelectorAll("[data-ck-field]").forEach(B=>{B.onchange=()=>{let x=Number(B.dataset.ckIdx),C=B.dataset.ckField;h.onMutate($=>{let S=[...g($)];if(C==="kind"){let q=B.value.trim()||"artifact_exists";S[x]=q==="artifact_exists"?{kind:q,artifactPath:"",nonEmpty:!0}:{kind:q}}else{let q={...S[x]||{kind:"artifact_exists"}};if(C==="nonEmpty")q.nonEmpty=B.checked;else if(C==="requireDistinctReviewers")q.requireDistinctReviewers=B.checked;else if(C==="minBytes"||C==="maxBytes"){let _=B.value.trim(),w=_===""?void 0:Number(_);q[C]=w!==void 0&&Number.isFinite(w)&&w>=0?Math.floor(w):void 0}else if(C==="passValues"||C==="failValues"||C==="stepIds"){let _=B.value.split(",").map(w=>w.trim()).filter(Boolean);q[C]=_.length>0?_:void 0}else q[C]=B.value.trim()||void 0;S[x]=q}m($,S)})}}))},l=(u,d,g,m,h,M)=>{if(h.readOnly){d&&(d.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(m||"继承默认模型")}</div>`);return}u&&Tn(u,h.boardState,{adapterName:g||"auto",model:m||""},{onSelectTier:B=>M(B),onOpenTierConfig:h.onOpenUserTierConfig}),d&&t.push(Ut(d,{transport:h.transport,boardState:h.boardState,adapterName:g||h.boardState?.config?.defaultAdapter||"antigravity",value:m||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:B=>M(B||void 0)}))},o=(u,d,g,m)=>{e.querySelector(`#${u}KnowEnabled`)?.addEventListener("change",M=>{let B=M.target.checked;m.onMutate(x=>{g(x,B?{...d(x)||{},enabled:!0}:void 0)})});let h=(M,B)=>{let x=e.querySelector(`#${u}${M}`);x&&(x.onchange=()=>m.onMutate(C=>{let $={...d(C)||{},enabled:!0};B($,x.value),g(C,$)}))};h("KnowMode",(M,B)=>{M.mode=B||void 0}),h("KnowScope",(M,B)=>{M.scope=B||void 0}),h("KnowSource",(M,B)=>{M.sourceKind=B||void 0}),h("KnowCategory",(M,B)=>{M.category=B.trim()||void 0}),h("KnowMaxItems",(M,B)=>{let x=Number(B);M.maxItems=Number.isFinite(x)&&x>=1?Math.floor(x):5}),h("KnowMaxBytes",(M,B)=>{let x=Number(B);M.maxBytes=Number.isFinite(x)&&x>=256?Math.floor(x):2048}),h("KnowQuery",(M,B)=>{M.query=B.trim()||void 0})},i=u=>{let{def:d,readOnly:g,skills:m,schema:h}=u,M=g?" disabled":"",B=d.defaults||{},x=B.knowledge||{},C=d.contextPrefix||{},$=d.budgets||{},S=(d.kind||"").toLowerCase()==="subflow",q=Object.entries(d.inputs||{}),_=d.exits||[],w=h?.availableAdapters?.length?h.availableAdapters:(u.boardState?.adapters||[]).map(b=>b.name),I=h?.verifyPresets?.length?h.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],E=(d.steps||[]).some(b=>Qt(b.kind)==="verify"&&(b.verifyMode==="Command"||(b.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${d.steps?.length||0} 步骤</span></div><div class="action-bar">${g?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(g?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(E?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+pt("名称","wfMetaName",d.name||"",g)+`<div class="wf-insp-row">${pt("流程 ID","wfMetaId",d.id||"",g,{cls:"mono"})}${at("类型","wfMetaKind",et([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(d.kind||"workflow").toLowerCase()),g)}</div><div class="wf-insp-row">${at("入口步骤","wfMetaEntry",et((d.steps||[]).map(b=>[b.id,b.id]),d.entry||""),g)}${pt("最大步数","wfMetaMaxSteps",d.maxTotalSteps??50,g,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${M}>${s(d.description||"")}</textarea></label></div>`+(S?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${pt("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",$.maxTotalTokens??"",g,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${pt("最大估算成本 USD","wfBudgetCost",$.maxEstimatedCostUsd??"",g,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+at("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",pn(d,$.onBudgetExceeded),g)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${M}>${s((C.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${pt("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",C.maxBytes??"",g,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${C.includeMissingHint?" checked":""}${M}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${at("默认 Adapter","wfDefAdapter",et([["","自动"],...w.map(b=>[b,b])],B.adapter||""),g)}${at("VerifyPreset","wfDefVerifyPreset",et([["","默认"],...I.map(b=>[b,b])],B.verifyPreset||""),g)}</div><div class="wf-insp-row">${at("Workspace","wfDefWorkspace",et([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Ct(B.workspace)),g)}${at("Session","wfDefSession",et([["","未指定"],["reuse","reuse"],["fresh","fresh"]],Ct(B.session)),g)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${bi(B.skills||[],m,g,"defaults")}</div>`+wi(x,g,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(q.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':q.map(([b,W])=>`<div class="wf-kv-card" data-input-name="${s(b)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(b)}" value="${s(b)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${M}/><select data-in-field="type"${M}>${et([["string","string"],["boolean","boolean"],["number","number"]],W.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${W.required?" checked":""}${M}/>必填</label>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(b)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(W.default??"")}" placeholder="默认值"${M}/><input type="text" data-in-field="description" value="${s(W.description||"")}" placeholder="说明"${M}/></div></div>`).join(""))+"</div></div>"+(S?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${_.map(b=>`<span class="wf-skill-tag mono">${s(b)}${g?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(b)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>u.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),l(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),B.adapter||"",B.model||"",u,b=>{u.onMutate(W=>{W.defaults={...W.defaults||{},model:b}})}),g)return;let H=(b,W)=>{let U=e.querySelector(`#${b}`);U&&(U.onchange=()=>u.onMutate(F=>W(F,U.value)))},O=b=>{b.budgets&&b.budgets.maxTotalTokens==null&&b.budgets.maxEstimatedCostUsd==null&&!b.budgets.onBudgetExceeded&&(b.budgets=void 0)},G=b=>{b.contextPrefix&&(!b.contextPrefix.files||b.contextPrefix.files.length===0)&&b.contextPrefix.maxBytes==null&&!b.contextPrefix.includeMissingHint&&(b.contextPrefix=void 0)};H("wfMetaName",(b,W)=>{b.name=W.trim()}),H("wfMetaId",(b,W)=>{W.trim()&&(b.id=W.trim())}),H("wfMetaKind",(b,W)=>{b.kind=W,W==="subflow"&&((!b.exits||b.exits.length===0)&&(b.exits=["done"]),b.budgets=void 0)}),H("wfMetaEntry",(b,W)=>{b.entry=W}),H("wfMetaMaxSteps",(b,W)=>{let U=Number(W);b.maxTotalSteps=Number.isFinite(U)&&U>0?U:50}),H("wfMetaDesc",(b,W)=>{b.description=W.trim()}),H("wfBudgetTokens",(b,W)=>{b.budgets={...b.budgets||{},maxTotalTokens:yi(W)??null},O(b)}),H("wfBudgetCost",(b,W)=>{b.budgets={...b.budgets||{},maxEstimatedCostUsd:yi(W)??null},O(b)}),H("wfBudgetExceeded",(b,W)=>{b.budgets={...b.budgets||{},onBudgetExceeded:W.trim()||void 0},O(b)}),H("wfCtxPrefixFiles",(b,W)=>{let U=W.split(/[\n,]/).map(F=>F.trim()).filter(Boolean).slice(0,5);b.contextPrefix={...b.contextPrefix||{},files:U},G(b)}),H("wfCtxPrefixMaxBytes",(b,W)=>{let U=W.trim()===""?void 0:Number(W);b.contextPrefix={...b.contextPrefix||{},maxBytes:U!==void 0&&Number.isFinite(U)?Math.floor(U):void 0},G(b)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",b=>{let W=b.target.checked;u.onMutate(U=>{U.contextPrefix={...U.contextPrefix||{},includeMissingHint:W||void 0},G(U)})}),H("wfDefAdapter",(b,W)=>{b.defaults={...b.defaults||{},adapter:W||void 0}}),H("wfDefVerifyPreset",(b,W)=>{b.defaults={...b.defaults||{},verifyPreset:W||void 0}}),H("wfDefWorkspace",(b,W)=>{b.defaults={...b.defaults||{},workspace:W||void 0}}),H("wfDefSession",(b,W)=>{b.defaults={...b.defaults||{},session:W||void 0}}),o("wfDef",b=>b.defaults?.knowledge,(b,W)=>{b.defaults={...b.defaults||{},knowledge:W}},u);let X=b=>{let W=b.trim();W&&u.onMutate(U=>{let F=[...U.defaults?.skills||[]];!F.includes(W)&&F.length<8&&F.push(W),U.defaults={...U.defaults||{},skills:F}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",b=>{X(b.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let b=e.querySelector('[data-add-custom-skill-input="defaults"]');b?.value.trim()&&X(b.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(b=>{b.onclick=()=>u.onMutate(W=>{W.defaults={...W.defaults||{},skills:(W.defaults?.skills||[]).filter(U=>U!==b.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{u.onMutate(b=>{b.inputs=b.inputs||{};let W=Object.keys(b.inputs).length+1;for(;b.inputs[`param_${W}`];)W++;b.inputs[`param_${W}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(b=>{b.onclick=()=>u.onMutate(W=>{W.inputs&&delete W.inputs[b.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(b=>{let W=b.dataset.inputName,U=b.querySelector("[data-in-rename]");U&&(U.onchange=()=>{let F=U.value.trim();if(!F||F===W){U.value=W;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(F)){T("输入参数名仅支持字母、数字、下划线和短横线"),U.value=W;return}if(d.inputs&&d.inputs[F]!==void 0){T(`输入参数 '${F}' 已存在`),U.value=W;return}u.onMutate(L=>{if(!L.inputs||L.inputs[W]===void 0)return;let K={};for(let[r,c]of Object.entries(L.inputs))K[r===W?F:r]=c;L.inputs=K})}),b.querySelectorAll("[data-in-field]").forEach(F=>{F.onchange=()=>u.onMutate(L=>{L.inputs=L.inputs||{};let K={...L.inputs[W]||{type:"string"}},r=F.dataset.inField;r==="required"?K.required=F.checked:r==="default"?K.default=F.value===""?void 0:F.value:r==="type"?K.type=F.value:r==="description"&&(K.description=F.value.trim()||void 0),L.inputs[W]=K})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{u.onMutate(b=>{b.exits=[...b.exits||[]];let W=b.exits.length+1;for(;b.exits.includes(`exit_${W}`);)W++;b.exits.push(`exit_${W}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(b=>{b.onclick=()=>u.onMutate(W=>{W.exits=(W.exits||[]).filter(U=>U!==b.dataset.rmExit)})})},p=(u,d)=>{let{def:g,readOnly:m,skills:h,schema:M,subflows:B}=u,x=m?" disabled":"",C=Qt(d.kind),$=u.danglingByStep[d.id]||[],S=M?.availableAdapters?.length?M.availableAdapters:(u.boardState?.adapters||[]).map(r=>r.name),q=M?.verifyPresets?.length?M.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],_=M?.checkPresets||[],w=Ct(d.verifyMode||d.mode||"test_queue")||"test_queue",I=Ct(d.deliverMode||d.mode||"auto")||"auto",E=Ct(d.publishMode||d.mode||"push_branch")||"push_branch",H=[...Object.keys(g.inputs||{}).map(r=>`{{inputs.${r}}}`),...(g.steps||[]).filter(r=>r.id!==d.id).slice(0,4).map(r=>`{{steps.${r.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],O=$.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${$.length} 条悬空出边</div>${$.map((r,c)=>`<div class="wf-dangling-row"><span><code>${s(r.edgeKind)}</code> 原→<code>${s(r.originalTarget)}</code></span><div class="action-bar">${!m&&r.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${c}">一键连向 ${s(r.suggestedTarget)}</button>`:""}${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${c}">忽略</button>`}</div></div>`).join("")}</div>`:"",G=C==="agent"||C==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${at("自动注入 Diff (includeDiff)","wfStepIncludeDiff",et([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],Ct(d.includeDiff)),m)}${pt("Diff 上限字节","wfStepDiffMaxBytes",d.diffMaxBytes??"",m,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",X="";if(C==="agent"){let r=d.outputs||[];X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${at("Adapter","wfStepAdapter",et([["","继承"],...S.map(c=>[c,c])],d.adapter||""),m)}${at("Workspace","wfStepWorkspace",et([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Ct(d.workspace)),m)}${at("Session","wfStepSession",et([["","继承"],["reuse","reuse"],["fresh","fresh"]],Ct(d.session)),m)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${bi(d.skills||[],h,m,"step")}</div>`+wi(d.knowledge,m,"wfStep")+G+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(m?"":`<div class="wf-var-chips">${H.map(c=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(c)}">${s(c)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${x}>${s(d.prompt||"")}</textarea><div class="wf-insp-row">${at("证据类型","wfStepEvidence",et(["","none","plan","review","code","walkthrough","artifact"].map(c=>[c,c||"默认"]),Ct(d.evidenceKind)),m)}${at("治理桥接","wfStepBridge",et(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(c=>[c,c||"无"]),Ct(d.governanceBridge)),m)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(r.map((c,y)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${y}" value="${s(c.path)}" placeholder="plan.md"${x}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${y}"${c.required!==!1?" checked":""}${x}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${y}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${at("匹配模式","wfExitMatch",et([["all","all (全部满足)"],["any","any (任一满足)"]],(d.exitConditions?.match||"all").toLowerCase()),m)}${pt("最大拒退","wfExitMaxRej",d.exitConditions?.maxRejections??3,m,{type:"number",min:1,max:10})}</div>${Ca(d.exitConditions?.checks||[],m,"exit")}</div>`}else if(C==="parallel"){let r=d.parallelBranches||[],c=Ct(d.joinMode||"all")||"all";X=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${r.length}/6)</span>${!m&&r.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${s(d.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+at("汇合策略 (joinMode)","wfParallelJoinMode",et([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],c),m)+'<div class="wf-kv-list" style="margin-top:4px;">'+(r.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':r.map((y,A)=>`
              <details class="wf-parallel-branch-editor" ${A===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${s(y.id||`branch_${A+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(y.title||"")}</span>
                  ${y.model?`<span class="tag">${s(y.model)}</span>`:""}
                  ${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${A}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${A}" value="${s(y.id)}"${x}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${A}" value="${s(y.title||"")}" placeholder="独立评审 A"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${A}" value="${s(y.adapter||"")}" placeholder="继承或 {{inputs.*}}"${x}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${A}" value="${s(y.model||"")}" placeholder="pro / flash / {{inputs.*}}"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${A}" value="${s(y.when||"")}" placeholder="可选 inputs.* 表达式"${x}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${A}"${x}>${et([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],Ct(y.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${A}" value="${s(y.diffMaxBytes!=null?String(y.diffMaxBytes):"")}" placeholder="16384"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${A}"${x}>${et(["","none","plan","review","code","walkthrough","artifact"].map(D=>[D,D||"默认"]),Ct(y.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${A}"${x}>${et(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(D=>[D,D||"无"]),Ct(y.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${A}" value="${s((y.skills||[]).join(", "))}" placeholder="可选"${x}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${A}" value="${s((y.outputs||[]).map(D=>D.path).join(", "))}" placeholder="review-a.md"${x}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${A}" placeholder="输入该并行分支的独立审阅/分析指令..."${x}>${s(y.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${Ca(y.exitConditions?.checks||[],m,`pb_exit_${A}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(C==="approval")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${x}>${s(d.prompt||"")}</textarea></label>${pt("关联产物路径（逗号分隔）","wfStepArtifacts",(d.artifactPaths||[]).join(", "),m,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${d.requireNoteOnReject?" checked":""}${x}/>驳回时必须填写原因说明</label></div>`;else if(C==="verify"){let r=d.checks?.length?d.checks:d.check?.checks||[],c=[["","— 选择预设 —"],..._.map(y=>[y.name,y.description?`${y.name} · ${y.description}`:y.name])];d.checkPreset&&!_.some(y=>y.name===d.checkPreset)&&c.push([d.checkPreset,d.checkPreset]),X='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+at("验证模式 (mode)","wfVerifyMode",et([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],w),m)+(w==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(w==="test_queue"?`<div class="wf-insp-row">${at("VerifyPreset","wfStepVerifyPreset",et([["","默认"],...q.map(y=>[y,y])],d.verifyPreset||""),m)}${pt("Filter","wfStepFilter",d.filter||"",m,{cls:"mono"})}</div>`:"")+(w==="check_preset"?at("CheckPreset","wfStepCheckPreset",et(c,d.checkPreset||""),m):"")+(w==="check"?`${at("匹配模式","wfVerifyMatch",et([["all","all"],["any","any"]],(d.match||d.check?.match||"all").toLowerCase()),m)}${Ca(r,m,"verify")}`:"")+(w==="command"?`${pt("命令 (command)","wfStepCommand",d.command||"",m,{cls:"mono"})}<div class="wf-insp-row">${pt("工作目录","wfStepWorkDir",d.workingDirectory||"",m,{cls:"mono"})}${pt("超时(秒)","wfStepTimeout",d.timeoutSeconds??300,m,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(C==="decision"){let r=d.branches||[];X=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${x}>${s(d.prompt||"")}</textarea></label>`+G+'<div class="wf-kv-list">'+(r.map((c,y)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${y}" value="${s(c.name)}" placeholder="分支名"${x}/><select data-br-field="role" data-br-idx="${y}"${x}>${et([["pass","pass"],["fail","fail"],["escalate","escalate"]],(c.role||"pass").toLowerCase())}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${y}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${y}"${x}>${pn(g,c.target,d.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${y}"${c.countsTowardLoop??c.role?.toLowerCase()==="fail"?" checked":""}${x}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${y}"${c.startsNewRound?" checked":""}${x}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(C==="publish")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${at("发布模式","wfPublishMode",et([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],E),m)}<div class="wf-insp-row">${pt("目标分支","wfStepTargetBranch",d.targetBranch||"",m,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${pt("远端分支","wfStepRemoteBranch",d.remoteBranch||"",m,{cls:"mono"})}</div></div>`;else if(C==="deliver")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${at("交付模式","wfDeliverMode",et([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],I),m)}<div class="wf-insp-row">${pt("目标分支","wfStepTargetBranch",d.targetBranch||"",m,{cls:"mono",ph:"默认主干"})}${pt("Walkthrough","wfStepWalkthrough",d.walkthroughPath||"",m,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${d.pushBranch?" checked":""}${x}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${x}>${s(d.summaryTemplate||"")}</textarea></label></div>`;else if(C==="subflow"){let r=[["","— 选择子流程 —"],...B.map(y=>[y.canonicalRef,`${y.name||y.bareId} (${y.canonicalRef})`])];d.uses&&!B.some(y=>y.canonicalRef===d.uses||y.bareId===d.uses)&&r.push([d.uses,d.uses]);let c=Object.entries(d.exits||{});X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${at("引用子流程 (uses)","wfStepUses",et(r,d.uses||""),m)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${c.map(([y,A])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s(y)}" value="${s(y)}" style="max-width:96px;"${x}/><select data-sf-exit="${s(y)}"${x}>${pn(g,A,d.id)}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(y)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let b=C!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${at("检查点 (checkpoint)","wfStepCheckpoint",et([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],Ct(d.checkpoint)),m)}${pt("检查点标签","wfStepCheckpointLabel",d.checkpointLabel||"",m,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+pt("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",d.resourceLock||"",m,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",W="";if(C==="agent"||C==="parallel"?W=at("下一步 (next)","",pn(g,d.next,d.id),m,'data-edge-field="next"'):C==="approval"?W=`<div class="wf-insp-row">${at("批准 (onApprove)","",pn(g,d.onApprove,d.id),m,'data-edge-field="onApprove"')}${at("驳回 (onReject)","",pn(g,d.onReject,d.id),m,'data-edge-field="onReject"')}</div>`:C==="verify"||C==="publish"?W=`<div class="wf-insp-row">${at("通过 (onPass)","",pn(g,d.onPass,d.id),m,'data-edge-field="onPass"')}${at("失败 (onFail)","",pn(g,d.onFail,d.id),m,'data-edge-field="onFail"')}</div>`:C==="deliver"&&(W=at("合入失败 (onMergeFail)","",pn(g,d.onMergeFail,d.id),m,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(d.title||d.id)}</strong><span class="tag">${s(C)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${m?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${O}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${pt("步骤 ID（级联重命名）","wfStepId",d.id,m,{cls:"mono"})}${at("类型","wfStepKind",et(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(r=>[r,r]),C),m)}</div><div class="wf-insp-row">${pt("显示标题","wfStepTitle",d.title||"",m,{ph:"步骤标题"})}${pt("条件跳过 (when)","wfStepWhen",d.when||"",m,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+X+b+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${W}<div class="wf-insp-row" style="margin-top:4px;">${pt("最大循环","wfStepMaxIter",d.maxIterations??"",m,{type:"number",min:1,max:50,ph:"无限制"})}${at("超限逃逸","",pn(g,d.onMaxIterations,d.id),m,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(r=>{r.onclick=()=>{let c=$[Number(r.dataset.danglingConnect)];c?.suggestedTarget&&u.onResolveDangling(d.id,c,c.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(r=>{r.onclick=()=>u.onDismissDangling(d.id,Number(r.dataset.danglingDismiss))}),C==="agent"&&l(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),d.adapter||g.defaults?.adapter||"",d.model||"",u,r=>{u.onMutate(c=>{let y=c.steps.find(A=>A.id===d.id);y&&(y.model=r)})}),m)return;let U=r=>{u.onMutate(c=>{let y=c.steps.find(A=>A.id===d.id);y&&r(y)})},F=e.querySelector("#wfStepId");F&&(F.onchange=()=>{let r=F.value.trim();if(!(!r||r===d.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(r)){T("步骤 ID 仅支持字母、数字、下划线和短横线"),F.value=d.id;return}if(g.steps.some(c=>c.id===r)){T(`步骤 ID '${r}' 已存在`),F.value=d.id;return}u.onMutate(c=>{let y=vi(c,d.id,r);c.entry=y.entry,c.budgets=y.budgets,c.steps=y.steps}),u.onSelectSteps([r])}});let L=(r,c)=>{let y=e.querySelector(`#${r}`);y&&(y.onchange=()=>U(A=>c(A,y.value)))};L("wfStepKind",(r,c)=>{r.kind=c,r.mode=void 0,r.verifyMode=void 0,r.deliverMode=void 0,r.publishMode=void 0,c==="verify"?r.mode="test_queue":c==="deliver"?r.mode="auto":c==="publish"?r.mode="push_branch":c==="parallel"&&(r.joinMode=r.joinMode||"all",(!r.parallelBranches||r.parallelBranches.length===0)&&(r.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),L("wfStepTitle",(r,c)=>{r.title=c.trim()||void 0}),L("wfStepWhen",(r,c)=>{r.when=c.trim()||void 0}),L("wfStepAdapter",(r,c)=>{r.adapter=c||void 0}),L("wfStepWorkspace",(r,c)=>{r.workspace=c||void 0}),L("wfStepSession",(r,c)=>{r.session=c||void 0}),L("wfStepPrompt",(r,c)=>{r.prompt=c||void 0}),L("wfStepEvidence",(r,c)=>{r.evidenceKind=c||void 0}),L("wfStepBridge",(r,c)=>{r.governanceBridge=c||void 0}),L("wfStepCheckpoint",(r,c)=>{r.checkpoint=c||void 0}),L("wfStepCheckpointLabel",(r,c)=>{r.checkpointLabel=c.trim()||void 0}),L("wfStepIncludeDiff",(r,c)=>{r.includeDiff=c||void 0}),L("wfStepDiffMaxBytes",(r,c)=>{let y=c.trim()===""?void 0:Number(c);r.diffMaxBytes=y!==void 0&&Number.isFinite(y)&&y>=1024?Math.floor(y):void 0}),L("wfStepResourceLock",(r,c)=>{r.resourceLock=c.trim()||void 0}),L("wfParallelJoinMode",(r,c)=>{r.joinMode=c||"all"}),L("wfStepArtifacts",(r,c)=>{r.artifactPaths=c.split(",").map(y=>y.trim()).filter(Boolean)}),L("wfVerifyMode",(r,c)=>{r.mode=c,r.verifyMode=void 0}),L("wfStepVerifyPreset",(r,c)=>{r.verifyPreset=c||void 0}),L("wfStepFilter",(r,c)=>{r.filter=c.trim()||void 0}),L("wfStepCheckPreset",(r,c)=>{r.checkPreset=c||void 0}),L("wfVerifyMatch",(r,c)=>{r.match=c}),L("wfStepCommand",(r,c)=>{r.command=c.trim()||void 0}),L("wfStepWorkDir",(r,c)=>{r.workingDirectory=c.trim()||void 0}),L("wfStepTimeout",(r,c)=>{r.timeoutSeconds=Number(c)||void 0}),L("wfPublishMode",(r,c)=>{r.mode=c,r.publishMode=void 0}),L("wfDeliverMode",(r,c)=>{r.mode=c,r.deliverMode=void 0}),L("wfStepTargetBranch",(r,c)=>{r.targetBranch=c.trim()||void 0}),L("wfStepRemoteBranch",(r,c)=>{r.remoteBranch=c.trim()||void 0}),L("wfStepWalkthrough",(r,c)=>{r.walkthroughPath=c.trim()||void 0}),L("wfStepSummaryTpl",(r,c)=>{r.summaryTemplate=c||void 0}),L("wfStepUses",(r,c)=>{r.uses=c||void 0}),L("wfStepMaxIter",(r,c)=>{let y=Number(c);r.maxIterations=Number.isFinite(y)&&y>=1?y:void 0}),L("wfExitMatch",(r,c)=>{r.exitConditions={...r.exitConditions||{},match:c}}),L("wfExitMaxRej",(r,c)=>{r.exitConditions={...r.exitConditions||{},maxRejections:Number(c)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",r=>U(c=>{c.requireNoteOnReject=r.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",r=>U(c=>{c.pushBranch=r.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(r=>{r.onclick=()=>{let c=e.querySelector("#wfStepPrompt"),y=r.dataset.insertVar||"";if(!c||!y)return;let A=c.selectionStart??c.value.length,D=c.selectionEnd??c.value.length;c.value=c.value.slice(0,A)+y+c.value.slice(D),c.focus(),c.setSelectionRange(A+y.length,A+y.length),U(v=>{v.prompt=c.value})}});let K=r=>{let c=r.trim();c&&U(y=>{let A=[...y.skills||[]];!A.includes(c)&&A.length<8&&A.push(c),y.skills=A})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",r=>{K(r.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let r=e.querySelector('[data-add-custom-skill-input="step"]');r?.value.trim()&&K(r.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(r=>{r.onclick=()=>U(c=>{c.skills=(c.skills||[]).filter(y=>y!==r.dataset.rmSkill)})}),C==="agent"&&o("wfStep",r=>r.steps.find(c=>c.id===d.id)?.knowledge,(r,c)=>{let y=r.steps.find(A=>A.id===d.id);y&&(y.knowledge=c)},u),C==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>U(r=>{let c=[...r.parallelBranches||[]];if(c.length>=6)return;let y=c.length+1;for(;c.some(A=>A.id===`branch_${y}`);)y++;c.push({id:`branch_${y}`,title:`并行分支 ${y}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),r.parallelBranches=c})),e.querySelectorAll("[data-pb-rm]").forEach(r=>{r.onclick=c=>{c.preventDefault(),c.stopPropagation();let y=Number(r.dataset.pbRm);U(A=>{A.parallelBranches=(A.parallelBranches||[]).filter((D,v)=>v!==y)})}}),e.querySelectorAll("[data-pb-field]").forEach(r=>{r.onchange=()=>{let c=Number(r.dataset.pbIdx),y=r.dataset.pbField,A=r.value;U(D=>{let v=[...D.parallelBranches||[]],R=v[c];if(R){if(y==="id"){let P=A.trim();if(!P||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(P)){T("分支 ID 仅支持字母、数字、下划线和短横线"),r.value=R.id;return}if(v.some((Q,ee)=>ee!==c&&Q.id===P)){T(`并行分支 ID '${P}' 已存在`),r.value=R.id;return}R.id=P}else if(y==="diffMaxBytes"){let P=A.trim()===""?void 0:Number(A);R.diffMaxBytes=P!==void 0&&Number.isFinite(P)&&P>=1024?Math.floor(P):void 0}else y==="skills"?R.skills=A.split(",").map(P=>P.trim()).filter(Boolean).slice(0,8):y==="outputs"?R.outputs=A.split(",").map(P=>P.trim()).filter(Boolean).map(P=>({path:P,required:!0})):y==="prompt"?R.prompt=A||void 0:R[y]=A.trim()||void 0;D.parallelBranches=v}})}}),(d.parallelBranches||[]).forEach((r,c)=>{a(e,`pb_exit_${c}`,y=>y.steps.find(A=>A.id===d.id)?.parallelBranches?.[c]?.exitConditions?.checks||[],(y,A)=>{let D=y.steps.find(v=>v.id===d.id)?.parallelBranches?.[c];D&&(D.exitConditions=A.length>0?{...D.exitConditions||{},checks:A}:void 0)},u)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>U(r=>{r.outputs=[...r.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(r=>{r.onchange=()=>U(c=>{c.outputs?.[Number(r.dataset.outPath)]&&(c.outputs[Number(r.dataset.outPath)].path=r.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(r=>{r.onchange=()=>U(c=>{c.outputs?.[Number(r.dataset.outReq)]&&(c.outputs[Number(r.dataset.outReq)].required=r.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(r=>{r.onclick=()=>U(c=>{c.outputs=(c.outputs||[]).filter((y,A)=>A!==Number(r.dataset.outRm))})}),a(e,"exit",r=>r.steps.find(c=>c.id===d.id)?.exitConditions?.checks||[],(r,c)=>{let y=r.steps.find(A=>A.id===d.id);y&&(y.exitConditions=c.length>0?{...y.exitConditions||{},checks:c}:void 0)},u),a(e,"verify",r=>{let c=r.steps.find(y=>y.id===d.id);return c?.checks?.length?c.checks:c?.check?.checks||[]},(r,c)=>{let y=r.steps.find(A=>A.id===d.id);y&&(y.checks=c,y.check=void 0)},u),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>U(r=>{r.branches=[...r.branches||[],{name:`branch_${(r.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(r=>{r.onclick=()=>U(c=>{c.branches=(c.branches||[]).filter((y,A)=>A!==Number(r.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(r=>{r.onchange=()=>U(c=>{let y=c.branches?.[Number(r.dataset.brIdx)];if(!y)return;let A=r.dataset.brField;A==="countsTowardLoop"?y.countsTowardLoop=r.checked:A==="startsNewRound"?y.startsNewRound=r.checked||void 0:A==="name"?y.name=r.value.trim():A==="role"?y.role=r.value:A==="target"&&(y.target=r.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>U(r=>{r.exits={...r.exits||{}};let c=Object.keys(r.exits).length+1,y=c===1?"done":`exit_${c}`;for(;r.exits[y]!==void 0;)c++,y=`exit_${c}`;r.exits[y]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(r=>{r.onchange=()=>{let c=r.dataset.sfExitRename,y=r.value.trim();if(!y||y===c){r.value=c;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(y)){T("出口名仅支持字母、数字、下划线和短横线"),r.value=c;return}if(d.exits&&d.exits[y]!==void 0){T(`出口 '${y}' 已存在`),r.value=c;return}U(A=>{if(!A.exits||A.exits[c]===void 0)return;let D={};for(let[v,R]of Object.entries(A.exits))D[v===c?y:v]=R;A.exits=D})}}),e.querySelectorAll("[data-sf-exit]").forEach(r=>{r.onchange=()=>U(c=>{c.exits={...c.exits||{},[r.dataset.sfExit]:r.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(r=>{r.onclick=()=>U(c=>{c.exits&&delete c.exits[r.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(r=>{r.onchange=()=>U(c=>{c[r.dataset.edgeField]=r.value||void 0})})},f=u=>{let{def:d,selectedStepIds:g,readOnly:m,skills:h}=u,M=new Set(g),B=(d.steps||[]).filter(C=>M.has(C.id)),x=B.filter(C=>Qt(C.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${B.length} 个节点</strong>${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${B.map(C=>`<span class="tag mono">${s(C.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${B.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${m?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!m&&x>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${x} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${h.map(C=>`<option value="${s(C.canonicalRef)}">[${s(C.layer)}] ${s(C.name||C.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>u.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(C=>{C.onclick=()=>{let $=C.dataset.batchTier||void 0;u.onMutate(S=>{for(let q of S.steps)M.has(q.id)&&Qt(q.kind)==="agent"&&(q.model=$)}),T(`已批量设置 ${x} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",C=>{let $=C.target.value;$&&(u.onMutate(S=>{for(let q of S.steps)if(M.has(q.id)&&Qt(q.kind)==="agent"){let _=[...q.skills||[]];!_.includes($)&&_.length<8&&_.push($),q.skills=_}}),T(`已向 ${x} 个节点追加 Skill`))})};return{render(u){if(n(),u.selectedStepIds.length>1)f(u);else if(u.selectedStepIds.length===1){let d=(u.def.steps||[]).find(g=>g.id===u.selectedStepIds[0]);d?p(u,d):i(u)}else i(u)},destroy(){n()}}}var el=50;function Zn(e){return JSON.parse(JSON.stringify(e))}function tl(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function $i(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Si(e,t={}){let n=null,a=null,l=[],o=!1,i=[],p=null,f=!1,u="",d="",g="",m=!0,h=null,M="Global",B=!1,x="",C=null,$=null,S=null,q="",_="global",w=!1,I=!1,E=!1,H=!1,O=!1,G=!1,X="",b=null,W=[],U=!1,F=!1,L="canvas",K="author",r="TD",c="pan",y=null,A=[],D=null,v={},R=[],P=[],Q=!1,ee=!1,N=null,Y=null,ne,z=0,oe=null,ve=null,me=()=>!!(n&&n.querySelector(".wf-studio")),Z=()=>{window.clearTimeout(ne),ne=void 0,z++},ye=J=>J?JSON.stringify({repoId:J.activeRepositoryId||"",defaultAdapter:J.config?.defaultAdapter||"",defaultModel:J.config?.defaultModel||"",verifyPresets:J.config?.verifyPresets||[],tiers:J.userConfig?.modelTiers||null,adapters:(J.adapters||[]).map(ae=>`${ae.name}:${ae.isAvailable}:${ae.statusSummary||""}`)}):"",V=()=>{S&&(R.push({def:Zn(S),selectedStepIds:[...A],danglingByStep:Zn(v)}),R.length>el&&R.shift(),P=[])},se=async(J=!1)=>{if(!S)return!1;window.clearTimeout(ne),ne=void 0;let ae=async()=>{if(!S)return!1;let te=++z;try{let le=await e.serializeWorkflow({definition:S,workflowId:S.id||"custom-flow",scope:_});return te!==z?!1:(q=le.yamlContent||q,H=!1,b=le.preview||null,W=le.diagnostics||[],U=!!le.hasCommandVerify,F=!!le.sessionLocalCompatible,$e(),Ke(),!0)}catch(le){return te!==z||(W=[{code:"SERIALIZE_ERROR",message:le.message}],fe()),!1}};return J?await ae():(ne=window.setTimeout(()=>{ae()},220),!0)},ie=async()=>{let J=++z;try{let ae=await e.parseWorkflow({yamlContent:q,workflowId:S?.id||void 0,scope:_});return J!==z?!1:(ae.definition&&(S=ae.definition),w=!!ae.hasComments,b=ae.preview||null,W=ae.diagnostics||[],U=!!ae.hasCommandVerify,F=!!ae.sessionLocalCompatible,$e(),_e(),ae.valid)}catch(ae){return W=[{code:"PARSE_ERROR",message:ae.message}],fe(),!1}},ue=async(J,ae,te={})=>{if(!S)return!1;if(B)return T("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(w&&!I&&!te.skipCommentPrompt){if(!await it(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;I=!0}return V(),J(S),te.nextSelection&&(A=te.nextSelection),te.nextDangling&&(v=te.nextDangling),E=!0,H=!0,de(),_e(),se(!1),!0},ce=J=>{if(!S||B)return;let ae=J==="undo"?R:P,te=J==="undo"?P:R,le=ae.pop();le&&(te.push({def:Zn(S),selectedStepIds:[...A],danglingByStep:Zn(v)}),S=le.def,A=le.selectedStepIds,v=le.danglingByStep,D=null,E=!0,H=!0,de(),_e(),se(!1))},Ie=async()=>{if(!f){f=!0;try{let[J,ae]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);J?.skills&&(i=J.skills),ae&&(p=ae),me()&&Le()}catch{}}},Te=async J=>{try{let ae=await e.listWorkflows({includeShadowed:!0});if(l=ae.workflows||[],o=!!ae.hasRepoLibrary,!o&&_==="repo"&&(_="global"),h&&!O){let le=l.find(We=>We.canonicalRef===h);le&&x&&le.sourceSha256&&le.sourceSha256!==x&&le.sourceSha256!==$&&(C=le.sourceSha256)}me()&&(Xe(),rt());let te=J||(S?null:h||l[0]?.canonicalRef||null);te&&te!==h?await Pe(te,!0):te&&!S&&await Pe(te,!0)}catch(ae){if(me()){let te=n.querySelector("#wfStudioList");te&&(te.innerHTML=`<div class="banner banner-err">${s(ae.message)}</div>`)}}},Pe=async(J,ae=!1)=>{if(!(!ae&&E&&!await it("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){Z();try{let te=await e.getWorkflow(J);h=te.canonicalRef,M=te.layer,B=!!te.isReadOnly,x=te.sourceSha256||"",C=null,$=null,q=te.yamlContent||"",S=te.definition?Zn(te.definition):null,w=!!te.hasComments,I=!1,_=te.layer==="Repo"&&o?"repo":"global",E=!1,H=!1,O=!1,G=!1,b=te.preview||null,W=te.diagnostics||[],U=!!te.hasCommandVerify,F=typeof te.sessionLocalCompatible=="boolean"?te.sessionLocalCompatible:!!(te.valid&&!te.hasCommandVerify),A=[],D=null,v={},R=[],P=[],y=null,Q=!1,ee=!1,S||(L="yaml"),t.onSelectedRefChange?.(h),me()&&we(!0)}catch(te){T(`加载工作流失败：${te.message}`)}}},ge=async J=>{if(E&&!await it("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;Z();let ae=tl(J);h=null,M=o?"Repo":"Global",B=!1,x="",C=null,$=null,S=ae,_=o?"repo":"global",w=!1,I=!1,E=!0,H=!0,O=!0,G=!1,A=[],D=null,v={},R=[],P=[],y=null,L="canvas",K="author",Q=!1,t.onSelectedRefChange?.(null),me()&&we(!0),await se(!0)},Be=async()=>{if(!S)return!1;Z();let J=(S.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),ae=J.endsWith("-custom")?`${J}-2`:`${J}-custom`;return S=Zn(S),S.id=ae,S.name=`${S.name||J} (自定义副本)`,h=null,B=!1,x="",C=null,_=o?"repo":"global",M=_==="repo"?"Repo":"Global",E=!0,H=!0,O=!0,K="author",R=[],P=[],t.onSelectedRefChange?.(null),me()&&we(!1),await se(!0),T(`已派生自定义副本 ${ae}，可自由编辑并保存`),!0},Me=()=>{if(!S||A.length===0){T("请先在画布中选中至少 1 个节点");return}let J=Ea(S,A,h||S.id||"draft");J&&(mi(J),T(`已复制 ${J.steps.length} 个节点（可跨工作流粘贴）`),ot())},lt=async(J=!1)=>{let ae=Qs();if(!ae){T("剪贴板为空，请先在任意工作流中复制节点");return}if(S||await ge("workflow"),!S)return;if(B){if(!await it(`当前打开的是只读内置模板 (${h||S.id})。
是否一键派生自定义副本并将剪贴板中的 ${ae.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await Be()}let te=J&&A.length===1?A[0]:null,le=gi(S,ae,{anchorStepId:te}),We={...v};for(let[dt,yt]of Object.entries(le.danglingByStep))We[dt]=[...We[dt]||[],...yt];await ue(dt=>{dt.entry=le.nextDef.entry,dt.inputs=le.nextDef.inputs,dt.steps=le.nextDef.steps},"智能粘贴节点",{nextSelection:le.pastedStepIds,nextDangling:We})&&(L="canvas",K="author",we(!1),window.requestAnimationFrame(()=>N?.centerOnNodes(le.pastedStepIds)),T(le.summary))},mt=async()=>{if(!S||B)return;if(D){let ae=D;await ue(te=>{let le=te.steps.find(We=>We.id===ae.from);le&&(ae.kind==="next"&&le.next===ae.to?le.next=void 0:ae.kind==="onApprove"&&le.onApprove===ae.to?le.onApprove=void 0:ae.kind==="onReject"&&le.onReject===ae.to?le.onReject=void 0:ae.kind==="onPass"&&le.onPass===ae.to?le.onPass=void 0:ae.kind==="onFail"&&le.onFail===ae.to?le.onFail=void 0:ae.kind==="onMergeFail"&&le.onMergeFail===ae.to?le.onMergeFail=void 0:ae.kind==="decisionBranch"&&le.branches?le.branches=le.branches.filter(We=>!(We.target===ae.to&&(!ae.branchName||We.name===ae.branchName))):ae.kind==="subflowExit"&&le.exits&&ae.exitName&&delete le.exits[ae.exitName])},"删除连线"),D=null;return}if(A.length===0)return;let J=new Set(A);await ue(ae=>{ae.steps=ae.steps.filter(te=>!J.has(te.id));for(let te of ae.steps)if(te.next&&J.has(te.next)&&(te.next=void 0),te.onApprove&&J.has(te.onApprove)&&(te.onApprove=void 0),te.onReject&&J.has(te.onReject)&&(te.onReject=void 0),te.onPass&&J.has(te.onPass)&&(te.onPass=void 0),te.onFail&&J.has(te.onFail)&&(te.onFail=void 0),te.onMergeFail&&J.has(te.onMergeFail)&&(te.onMergeFail=void 0),te.onMaxIterations&&J.has(te.onMaxIterations)&&(te.onMaxIterations=void 0),te.branches&&(te.branches=te.branches.map(le=>J.has(le.target)?{...le,target:""}:le)),te.exits)for(let le of Object.keys(te.exits))J.has(te.exits[le])&&delete te.exits[le];J.has(ae.entry)&&(ae.entry=ae.steps[0]?.id||""),ae.budgets?.onBudgetExceeded&&J.has(ae.budgets.onBudgetExceeded)&&(ae.budgets={...ae.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let ae of J)delete v[ae]},De=async J=>{if(S||await ge("workflow"),!S)return;if(B){if(!await it("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await Be()}let ae=new Set(S.steps.map(bt=>bt.id)),te=1,le=`${J}_${te}`;for(;ae.has(le);)te++,le=`${J}_${te}`;let Ue={id:le,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[J]||J,kind:J};J==="agent"?(Ue.workspace="isolated",Ue.session="fresh",Ue.prompt="请完成本步骤任务并汇报结果。"):J==="parallel"?(Ue.joinMode="all",Ue.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):J==="verify"?(Ue.mode="test_queue",Ue.verifyPreset="default"):J==="publish"?Ue.mode="push_branch":J==="deliver"?Ue.mode="auto":J==="decision"?Ue.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:J==="subflow"&&(Ue.uses=l.find(bt=>bt.kind==="Subflow")?.canonicalRef||"",Ue.exits={done:""});let dt=A.length===1?A[0]:null;await ue(bt=>{if(bt.steps.push(Ue),bt.entry||(bt.entry=le),dt){let Se=bt.steps.find(Ye=>Ye.id===dt);if(Se){let Ye=Qt(Se.kind);(Ye==="agent"||Ye==="parallel")&&!Se.next?Se.next=le:Ye==="approval"&&!Se.onApprove?Se.onApprove=le:(Ye==="verify"||Ye==="publish")&&!Se.onPass&&(Se.onPass=le)}}},`添加节点 ${le}`,{nextSelection:[le]})&&(L="canvas",K="author",we(!1),window.requestAnimationFrame(()=>N?.centerOnNodes([le])))},Dt=async()=>{if(!S||A.length===0)return;let J=`${(S.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,ae=hi(S,A,J,`${S.name||"子流程"} · 提取`);ae&&(E&&!await it("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(h=null,B=!1,x="",C=null,S=ae,_=o?"repo":"global",M=_==="repo"?"Repo":"Global",Z(),E=!0,H=!0,O=!0,A=[],v={},R=[],P=[],L="canvas",K="author",t.onSelectedRefChange?.(null),we(!0),await se(!0),T(`已从选中节点提取子流程 ${ae.id}，请确认 exits 后保存`)))},Oe=async(J=!1)=>{if(L==="yaml")await ie();else if(S){let le=n?.querySelector("#wfStudioInspector"),We=document.activeElement;if(le&&We&&le.contains(We)&&(We.blur(),await Promise.resolve()),(H||!q.trim())&&!await se(!0)){T("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let ae=(S?.id||"").trim();if(!ae){T("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(_==="repo"&&!o){T("当前无活跃仓库，请保存至全局库 (Global)"),_="global";return}if(U&&e.mode==="mcp"){T("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(U&&!G){T("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let te=!J&&!O&&h===`${_}:${ae}`&&x?x:void 0;try{let le=await e.saveWorkflow({workflowId:ae,yamlContent:q,scope:_,trustCommandVerify:e.mode==="web"&&U&&G,expectedSourceSha256:te});qn(),x=le.sourceSha256||"",h=le.canonicalRef,M=le.layer,B=!1,E=!1,H=!1,O=!1,C=null,$=null,T(`已保存工作流：${le.canonicalRef}`),t.onSelectedRefChange?.(h),await Te(le.canonicalRef),await t.onLibraryChanged?.(),de(),rt()}catch(le){let We=le;We.status===409||We.code==="WORKFLOW_CONFLICT"||We.message.includes("WORKFLOW_CONFLICT")?(C=We.actualSourceSha256||"updated",rt(),T("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):T(`保存失败：${We.message}`)}},Ve=async()=>{if(!h||B||O)return;let J=M==="Repo"?"repo":"global";if(await it(`确定删除工作流 ${h} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){Z();try{await e.deleteWorkflow(h,J),qn(),T(`已删除工作流：${h}`),h=null,S=null,E=!1,H=!1,await Te(),await t.onLibraryChanged?.()}catch(te){T(`删除失败：${te.message}`)}}},Xe=()=>{if(!n)return;let J=n.querySelector("#wfStudioList");if(!J)return;let ae=u.trim().toLowerCase(),te=l.filter(le=>!m&&le.shadowedBy||d&&le.layer!==d||g&&le.kind!==g?!1:ae?`${le.canonicalRef} ${le.bareId} ${le.name} ${le.description}`.toLowerCase().includes(ae):!0);if(te.length===0){J.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}J.innerHTML=te.map(le=>`
        <button type="button" class="wf-lib-item ${h===le.canonicalRef&&!O?"is-selected":""}" data-studio-ref="${s(le.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(le.name||le.bareId)}</strong>
            ${$i(le.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(le.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${le.kind==="Subflow"?"子流程":"主流程"}</span>
            ${le.isReadOnly?'<span class="tag">只读</span>':""}
            ${le.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${le.shadowedBy?`<span class="tag tag-warn">被 ${s(le.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),J.querySelectorAll("[data-studio-ref]").forEach(le=>{le.onclick=()=>{let We=le.dataset.studioRef;We&&Pe(We)}})},ot=()=>{if(!n)return;let J=n.querySelector("#wfClipboardTray");if(!J)return;let ae=Qs();if(!ae){J.classList.add("hidden"),J.innerHTML="";return}let te=A.length===1;J.classList.remove("hidden"),J.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${ae.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(ae.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${te?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(A[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,J.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{lt(!1)}),J.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{lt(!0)}),J.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{pi()})},rt=()=>{if(!n)return;let J=n.querySelector("#wfDiskConflictBanner");if(J){if(!C){J.classList.add("hidden"),J.innerHTML="";return}J.classList.remove("hidden"),J.innerHTML=`
      <span>⚠ 磁盘版本已更新${E?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${E?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,J.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{h&&Pe(h,!0)}),J.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{Oe(!0)}),J.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{$=C,C=null,rt()})}},fe=()=>{if(!n)return;let J=n.querySelector("#wfStudioDiagBar");if(!J)return;if(W.length===0){J.classList.add("hidden"),J.innerHTML="";return}let ae=W.filter(te=>!te.isWarning).length;J.classList.remove("hidden"),J.innerHTML=`
      <div class="wf-diag-chips">
        ${W.slice(0,6).map(te=>`
          <button type="button" class="wf-diag-chip ${te.isWarning?"is-warn":"is-err"}" data-diag-step="${s(te.stepId||"")}" title="${s(te.message)}">
            ${te.isWarning?"⚠":"✕"} [${s(te.code)}] ${te.stepId?`${s(te.stepId)}: `:""}${s(te.message)}
          </button>
        `).join("")}
        ${W.length>6?`<span class="text-muted" style="font-size:11px;">+${W.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${ae>0?`${ae} 错误`:"仅警告"}</span>
    `,J.querySelectorAll("[data-diag-step]").forEach(te=>{te.onclick=()=>{let le=te.dataset.diagStep?.split("/")[0];!le||!S||S.steps.some(We=>We.id===le)&&(A=[le],L="canvas",we(!1),N?.centerOnNodes([le]))}})},de=()=>{if(!n)return;let J=n.querySelector("#wfStudioTitle"),ae=n.querySelector("#wfStudioMeta");J&&(J.innerHTML=`
        <span>${s(S?.name||S?.id||"未选择工作流")}</span>
        ${E?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${$i(M)}
        ${B?'<span class="tag">只读</span>':""}
      `),ae&&(ae.textContent=h||(S?`${_}:${S.id} (草稿)`:""));let te=n.querySelector("#wfUndoBtn"),le=n.querySelector("#wfRedoBtn");te&&(te.disabled=B||R.length===0),le&&(le.disabled=B||P.length===0);let We=n.querySelector("#wfSaveBtn"),Ue=n.querySelector("#wfForkBtn"),dt=n.querySelector("#wfDeleteBtn"),yt=n.querySelector("#wfRunLocalBtn"),bt=n.querySelector("#wfSaveScopeSel");if(We&&(We.classList.toggle("hidden",B),We.disabled=U&&e.mode==="mcp"),Ue&&Ue.classList.toggle("hidden",!B),dt&&dt.classList.toggle("hidden",B||O||!h),yt){let ft=!!(h&&!E&&F&&(S?.kind||"workflow").toLowerCase()!=="subflow");yt.classList.toggle("hidden",!ft)}if(bt){bt.classList.toggle("hidden",B);let ft=bt.querySelector('option[value="repo"]');ft&&(ft.disabled=!o),bt.value=_}let Se=n.querySelector("#wfTrustBar");if(Se){Se.classList.toggle("hidden",!U||B);let ft=Se.querySelector("#wfStudioTrustCommandVerify"),tt=Se.querySelector("#wfStudioTrustHint");ft&&(ft.disabled=e.mode==="mcp",ft.checked=G),tt&&(tt.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(ft=>{ft.classList.toggle("active",ft.dataset.studioPane===L)}),n.querySelectorAll("[data-graph-mode]").forEach(ft=>{ft.classList.toggle("active",ft.dataset.graphMode===K)});let Ye=n.querySelector("#wfDirToggleBtn");Ye&&(Ye.textContent=r==="TD"?"方向: 纵向":"方向: 横向");let vt=n.querySelector("#wfToolToggleBtn");vt&&(vt.textContent=c==="pan"?"抓手":"框选"),ot()},$e=()=>{if(!n)return;let J=n.querySelector("#wfStudioYamlEditor");J&&(J.readOnly=B,document.activeElement!==J&&(J.value=q));let ae=n.querySelector("#wfStudioMermaidPre");ae&&(ae.textContent=b?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),fe(),de()},Le=()=>{if(!Y||!S)return;let J=l.filter(ae=>ae.kind==="Subflow");Y.render({transport:e,boardState:a,def:S,selectedStepIds:A,readOnly:B,skills:i,schema:p,subflows:J,danglingByStep:v,onMutate:(ae,te)=>{ue(ae,te)},onSelectSteps:ae=>{A=ae,_e()},onResolveDangling:(ae,te,le)=>{ue(We=>{let Ue=We.steps.find(dt=>dt.id===ae);if(Ue)if(te.edgeKind==="next")Ue.next=le;else if(te.edgeKind==="onApprove")Ue.onApprove=le;else if(te.edgeKind==="onReject")Ue.onReject=le;else if(te.edgeKind==="onPass")Ue.onPass=le;else if(te.edgeKind==="onFail")Ue.onFail=le;else if(te.edgeKind==="onMergeFail")Ue.onMergeFail=le;else if(te.edgeKind==="onMaxIterations")Ue.onMaxIterations=le;else if(te.edgeKind==="decisionBranch"&&Ue.branches){let dt=Ue.branches.find(yt=>yt.name===te.branchName);dt&&(dt.target=le)}else te.edgeKind==="subflowExit"&&te.exitName&&(Ue.exits={...Ue.exits||{},[te.exitName]:le})},"重连悬空边"),v[ae]=(v[ae]||[]).filter(We=>We!==te),v[ae].length===0&&delete v[ae]},onDismissDangling:(ae,te)=>{v[ae]=(v[ae]||[]).filter((le,We)=>We!==te),v[ae].length===0&&delete v[ae],_e()},onCopySelection:Me,onDeleteSelection:()=>{mt()},onSaveAsSubflow:()=>{Dt()},onForkWorkflow:()=>{Be()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{ee=!1,qe()}})},Ke=(J=!1)=>{if(n){if(N&&(S||b)){let ae=K==="flattened"&&b?En(b,S,W):S?oo(S,W,v):En(b,null,W);N.render(ae,{direction:r,readOnly:B||K==="flattened",selectedStepIds:A,selectedEdgeId:D?.id||null,fitIfFirst:J})}ot()}},_e=(J=!1)=>{n&&(Ke(J),Le())},qe=()=>{if(!n)return;let J=n.querySelector(".wf-studio");J&&(J.classList.toggle("is-lib-open",Q),J.classList.toggle("is-sheet-open",ee))},we=(J=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",L!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",L!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",L!=="mermaid"),Xe(),de(),rt(),$e(),_e(J),qe())},Ee=()=>`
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
  `,ht=J=>{let ae=J.querySelector("#wfPaneCanvas"),te=J.querySelector("#wfStudioInspector");N=Kn(ae,{mode:"studio",direction:r,readOnly:B,initialViewport:y,onSelectionChange:(Se,Ye)=>{A=Se,D=Ye,Se.length>0&&J.clientWidth<720&&(ee=!0,qe()),Le(),ot()},onConnectPort:(Se,Ye,vt)=>{!S||B||K==="flattened"||(ue(ft=>{let tt=ft.steps.find(Qe=>Qe.id===Se);if(tt){if(Ye==="next")tt.next=vt;else if(Ye==="onApprove")tt.onApprove=vt;else if(Ye==="onReject")tt.onReject=vt;else if(Ye==="onPass")tt.onPass=vt;else if(Ye==="onFail")tt.onFail=vt;else if(Ye==="onMergeFail")tt.onMergeFail=vt;else if(Ye==="decisionBranch"){tt.branches=[...tt.branches||[]];let Qe=tt.branches.find(re=>!re.target);Qe?Qe.target=vt:tt.branches.push({name:`to_${vt}`,target:vt,role:"pass"})}else if(Ye==="subflowExit"){let Qe={...tt.exits||{}},re=Object.entries(Qe).find(([,zt])=>!zt||!String(zt).trim()),wt=re?re[0]:"done";Qe[wt]=vt,tt.exits=Qe}}},`连接 ${Se} → ${vt}`),v[Se]&&(v[Se]=v[Se].filter(ft=>ft.edgeKind!==Ye),v[Se].length===0&&delete v[Se]))},onDeleteEdge:Se=>{D=Se,mt()},onNodeDoubleClick:Se=>{A=[Se],ee=!0,qe(),Le()},onViewportChange:Se=>{y=Se}}),N.setInteractionTool(c),Y=ki(te);let le=J.querySelector("#wfStudioSearch");le.oninput=()=>{u=le.value,Xe()};let We=J.querySelector("#wfStudioLayerFilter");We.onchange=()=>{d=We.value,Xe()};let Ue=J.querySelector("#wfStudioKindFilter");Ue.onchange=()=>{g=Ue.value,Xe()};let dt=J.querySelector("#wfStudioIncludeShadowed");dt.onchange=()=>{m=dt.checked,Xe()},J.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{ge("workflow")}),J.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{ge("subflow")}),J.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{qn(),Te()}),J.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{Q=!Q,qe()}),J.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{Q=!1,qe()}),J.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{Q=!1,qe()}),J.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{ee=!ee,qe()}),J.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{Oe(!1)}),J.querySelector("#wfForkBtn")?.addEventListener("click",()=>{Be()}),J.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Ve()}),J.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{h&&t.onStartSessionLocal?.(h)}),J.querySelector("#wfSaveScopeSel")?.addEventListener("change",Se=>{_=Se.target.value==="repo"&&o?"repo":"global"}),J.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",Se=>{G=Se.target.checked}),J.querySelectorAll("[data-studio-pane]").forEach(Se=>{Se.onclick=()=>{let Ye=Se.dataset.studioPane;if(Ye===L)return;let vt=L==="yaml";L=Ye,we(!1),vt&&E&&ie()}}),J.querySelectorAll("[data-graph-mode]").forEach(Se=>{Se.onclick=()=>{let Ye=Se.dataset.graphMode;Ye!==K&&(K=Ye,Ye==="flattened"&&!b&&S?se(!0):(de(),_e(!1)))}}),J.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{r=r==="TD"?"LR":"TD",de(),_e(!1),window.requestAnimationFrame(()=>N?.fitToView())}),J.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{c=c==="pan"?"select":"pan",N?.setInteractionTool(c),de()}),J.querySelector("#wfFitBtn")?.addEventListener("click",()=>N?.fitToView()),J.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>N?.zoomBy(1.18)),J.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>N?.zoomBy(1/1.18)),J.querySelector("#wfUndoBtn")?.addEventListener("click",()=>ce("undo")),J.querySelector("#wfRedoBtn")?.addEventListener("click",()=>ce("redo"));let yt=J.querySelector("#wfAddStepSel");yt.onchange=()=>{let Se=yt.value;yt.value="",Se&&De(Se)};let bt=J.querySelector("#wfStudioYamlEditor");bt.oninput=()=>{Z(),q=bt.value,B||(E=!0,H=!1,de())},J.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{ie().then(Se=>{T(Se?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),J.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{xt(q,"已复制工作流 YAML")}),J.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{b?.mermaid&&xt(b.mermaid,"已复制 Mermaid 源码")}),oe=ci(()=>{me()&&ot()}),ve=Se=>{if(!me()||ss()!==null)return;let Ye=Se.target,vt=Ye?.tagName;if(vt==="INPUT"||vt==="TEXTAREA"||vt==="SELECT"||!!Ye?.isContentEditable){(Se.ctrlKey||Se.metaKey)&&Se.key.toLowerCase()==="s"&&(Se.preventDefault(),Oe(!1));return}let tt=Se.ctrlKey||Se.metaKey,Qe=Se.key.toLowerCase();tt&&Qe==="z"&&!Se.shiftKey?(Se.preventDefault(),ce("undo")):tt&&Qe==="z"&&Se.shiftKey||tt&&Qe==="y"?(Se.preventDefault(),ce("redo")):tt&&Qe==="c"&&A.length>0?(Se.preventDefault(),Me()):tt&&Qe==="v"&&Qs()?(Se.preventDefault(),lt(!1)):tt&&Qe==="s"?(Se.preventDefault(),Oe(!1)):tt&&Qe==="a"&&L==="canvas"&&S?(Se.preventDefault(),A=(S.steps||[]).map(re=>re.id),_e(!1)):(Se.key==="Delete"||Se.key==="Backspace")&&L==="canvas"&&!B&&(A.length>0||D)?(Se.preventDefault(),mt()):!tt&&Se.key==="0"&&L==="canvas"?(Se.preventDefault(),N?.fitToView()):Se.key==="Escape"&&(ee?(ee=!1,qe()):Q?(Q=!1,qe()):(A.length>0||D)&&(A=[],D=null,_e(!1)))},window.addEventListener("keydown",ve)},Re=()=>{Z(),N&&(y=N.getViewport(),N.destroy(),N=null),Y&&(Y.destroy(),Y=null),oe&&(oe(),oe=null),ve&&(window.removeEventListener("keydown",ve),ve=null),n=null};return{async mount(J,ae,te){Re(),a=ae,X=ye(ae),n=J,J.className="wf-studio-host",J.innerHTML=Ee(),ht(J),Ie(),S&&(!te||te===h)?(we(!1),Te()):await Te(te||h)},unmount:Re,updateBoardState(J){if(a=J,!me())return;let ae=ye(J);if(ae===X)return;X=ae;let te=n?.querySelector("#wfStudioInspector");te&&document.activeElement&&te.contains(document.activeElement)||Le()},async openRef(J){J&&J!==h&&await Pe(J)},async refreshCatalogOnly(){me()&&await Te()},resetForRepositoryChange(){Z(),f=!1,i=[],p=null,X="",M==="Repo"&&(h=null,S=null,q="",E=!1,H=!1,O=!1,x="",C=null,$=null,A=[],D=null,v={}),me()&&(Ie(),Te())},getSelectedRef(){return h},hasUnsavedDraft(){return E}}}function Ti(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function Ys(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function xi(e){zo();let t=null,n=null,a=null,l=null,o=Ti(),i=o.view||"board",p=o.ref||null,f=!1,u=!1,d=new Set,g=new Set,m=null,h=!0,M="24h",B=new Map,x=0,C=!1,$=!1,S=!0,q=!1,_,w="",I="",E="",H=null,O=!1,G=!1,X="",b="normal",W="",U=null,F=null,L=null,K=!1,r={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},c=document.getElementById("mainContent"),y=document.getElementById("systemAlertBar"),A=document.getElementById("hibernateBanner"),D=document.getElementById("batchActionBar"),v=document.getElementById("hibernateBtn"),R=document.getElementById("pauseDispatchBtn"),P=document.getElementById("hibernateReportBody"),Q=document.getElementById("closeHibernateReportBtn"),ee=document.getElementById("repoPopover"),N=document.getElementById("queuePopover"),Y=document.getElementById("resourcePopover"),ne=document.getElementById("toolsMenuPopover"),z=document.getElementById("filterPopover"),oe=document.getElementById("repoBadge"),ve=document.querySelector(".view-switch"),me=document.getElementById("queuePillBtn"),Z=document.getElementById("resourcePillBtn"),ye=document.getElementById("toolsMenuBtn"),V=document.getElementById("moreFilterBtn"),se=document.getElementById("refreshBtn"),ie=document.getElementById("createBtn"),ue=document.querySelector(".filterbar"),ce=document.getElementById("filterTimePreset"),Ie=document.getElementById("customTimeWrap"),Te=document.getElementById("filterCustomFrom"),Pe=document.getElementById("filterCustomTo"),ge=document.getElementById("filterTerminalOnly"),Be=document.getElementById("filterTagSelect"),Me=document.getElementById("filterIncludeChildTags"),lt=document.getElementById("filterSearch"),mt=document.getElementById("filterCountBadge"),De=document.getElementById("clearFilterBtn"),Dt=document.getElementById("activeFilterCount"),Oe=document.getElementById("archiveBoxBtn"),Ve=document.getElementById("sessionLocalBtn"),Xe=document.getElementById("sessionLocalBadge"),ot=()=>{se.innerHTML=`${be("refresh",13)}<span>刷新</span>`,ie.innerHTML=`${be("plus",13)}<span>新建</span>`,ne.querySelectorAll("[data-menu-icon]").forEach(j=>{let pe=j.dataset.menuIcon;if(pe){let ke=j.textContent||"";j.innerHTML=`${be(pe,14)}<span>${s(ke)}</span>`}});let k={system:"monitor",light:"sun",dark:"moon"};ne.querySelectorAll("[data-theme-pref]").forEach(j=>{let pe=j.dataset.themePref,ke=j.textContent||"";j.innerHTML=`${be(k[pe],12)}<span>${s(ke)}</span>`})},rt=()=>{let k=Vo(),j=wa();ne.querySelectorAll("[data-theme-pref]").forEach(pe=>{pe.classList.toggle("active",pe.dataset.themePref===k)}),ye.title=`外观主题（${ka(k,j)}）、调度管理、仓库与维护`};ot(),rt(),Go(()=>{rt(),i==="timeline"&&t&&n&&Qe(t)&&_t()}),ne.querySelectorAll("[data-theme-pref]").forEach(k=>{k.onclick=()=>{let j=k.dataset.themePref,pe=Ko(j);T(`已切换主题：${ka(j,pe)}`)}}),ko();let fe=k=>{for(let j of[ee,N,Y,ne,z])j!==k&&j.classList.add("hidden")},de=()=>{Le(),uo(),qn(),J.reset(),We.resetCaches(),u=!1,d.clear(),g.clear(),m=null,B.clear(),r.selectedTagId=null,r.search="",Be.value="",lt.value="",n=null,a=null,w="",I="",E="",Ue.resetForRepositoryChange()},$e=Co(e,{onRepositoryChanged:async()=>{de(),await Ce(!1,!0)},onUserConfigUpdated:async()=>{await Ce(!1,!0)}}),Le=()=>{l=null,co(),Ne("detailDrawer")};Je({id:"detailDrawer",onClose:Le,hasUnsavedChanges:po,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Je({id:"attachModal",onClose:()=>Ne("attachModal"),hasUnsavedChanges:()=>{let k=document.getElementById("attachModal");if(!k||k.classList.contains("hidden"))return!1;let j=document.getElementById("inAttachSessionId").value.trim(),pe=document.getElementById("inAttachTitle").value.trim(),ke=document.getElementById("inAttachDesc").value.trim();return!!(j||pe||ke)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Je({id:"perfPlanModal",onClose:()=>Ne("perfPlanModal")}),Je({id:"fastForwardModal",onClose:()=>Ne("fastForwardModal")});let Ke=()=>{$e.open(t,"user")},_e=Oo(e,async()=>{await Ce(!1,!0)},Ke),qe=Va(e,async k=>{k&&(g.clear(),m=null),await Ce(!1,!0)},Ke),we=No(e,async()=>{await Ce(!1,!0)}),Ee=So(e,async()=>{await Ce(!1,!0)},Ke),ht=bo(e),Re=$o(e),J=qo(e,(k,j)=>{Qe(t)&&_e.openCreate(t,null,{title:k,description:j})}),ae=Ro(e,{onOpenUpdateFeedSettings:()=>{$e.open(t,"user")},onReconnectingChange:(k,j)=>{G=k,X=j||"新版服务正在重启，预计 2~10 秒自动重连...";let pe=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);wt(pe)},onStatusLoaded:k=>{let j=document.getElementById("menuUpdateMeta");if(j){let pe=Bt(k.currentVersion);j.textContent=k.lastCheck?.hasUpdate?`${pe} · 有新版`:pe}},onUpdateCompleted:async()=>{await Ce(!1,!0)}}),te=Do(e,{onLifecycleModeChange:(k,j)=>{b=k,W=j||"";let pe=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);wt(pe)},onRestartCompleted:async()=>{await Ce(!1,!0)}}),le=Lo(e,async()=>{await Ce(!1,!0)},k=>{wn(k,!1)},Ke),We=Ao(e,{onCountsChanged:(k,j)=>{let pe=document.getElementById("menuSessionLocalMeta");pe&&(pe.textContent=j>0?`⚠ ${j} 待审`:k>0?`${k} 运行`:""),j>0?(Xe.textContent=String(j),Xe.classList.remove("hidden"),Ve.classList.add("btn-warn")):k>0?(Xe.textContent=String(k),Xe.classList.remove("hidden"),Ve.classList.remove("btn-warn")):(Xe.classList.add("hidden"),Ve.classList.remove("btn-warn"))},onOpenLibrary:k=>{dt(k)}}),Ue=Si(e,{onLibraryChanged:async()=>{await Ce(!1,!0)},onStartSessionLocal:k=>{We.open(k)},onSelectedRefChange:k=>{i==="workflows"&&Ys("workflows",k)},onOpenUserTierConfig:Ke});function dt(k){k&&(p=k),i!=="workflows"?(i="workflows",Ys("workflows",k||Ue.getSelectedRef()),_t()):k&&(Ys("workflows",k),Ue.openRef(k))}let yt={onSelectTask:k=>{wn(k,!1)},onUpdateRuntime:async(k,j,pe,ke,Ae,ze)=>{try{await e.updateRuntime(k,j,pe,ke,Ae,ze),Ae&&T("已手动解除合并独占锁"),ze!==void 0&&T(ze?"已暂停合并与测试队列":"已恢复合并与测试队列"),await Ce(!1,!0)}catch(ct){T(`更新运行配置失败：${ct.message}`)}},onProbeAntigravity:async()=>{try{let k=await e.probeAntigravity();return T(k.message||(k.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Ce(!1,!0),k}catch(k){return T(`检测 Antigravity 连接失败：${k.message}`),null}},onConnectAntigravity:async k=>{try{let j=await e.connectAntigravity(k);return T(j.message||(j.connected?"Antigravity 已连接":"Antigravity 连接失败")),j.connected&&await Ce(!1,!0),j}catch(j){return T(`连接 Antigravity 失败：${j.message}`),null}},onProbeAdapter:async k=>{try{let j=await e.probeAdapter(k),pe=j.connected?`${k} 连接正常`:`${k} 未连接`,ke=typeof j.syncedModelCount=="number"&&j.syncedModelCount>0?`（已同步 ${j.syncedModelCount} 个模型）`:"";return T(`${j.message||pe}${ke}`),await Ce(!1,!0),j}catch(j){return T(`检测 ${k} 连接失败：${j.message}`),null}},onRefreshAdapterModels:async k=>{try{let j=await e.refreshAdapterModels(k),pe=j.models?.length??0;return T(`已刷新 ${j.adapterName||k} 模型列表（共 ${pe} 个模型）`),await Ce(!1,!0),j}catch(j){return T(`刷新 ${k} 模型失败：${j.message}`),null}},onApplyPerformancePreset:async k=>{try{let j=await e.applyPerformancePreset(k,!1);T(j.record.succeeded?`已应用性能预设「${j.record.presetName}」：${j.record.summary}`:`预设「${j.record.presetName}」部分失败：${j.record.errorMessage||j.record.summary}`),await Ce(!1,!0),It(!0)}catch(j){T(`应用性能预设失败：${j.message}`)}},onOpenPerformancePlanModal:()=>{fe(),Se()},onOpenTestProfilerModal:()=>{fe(),Qe(t)&&J.open(t)},onShowToast:k=>{T(k)}},bt={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async k=>{let j=await e.setPerformancePlanEnabled(k);return await Ce(!0,!0),j},onSavePreset:async k=>{let j=await e.savePerformancePreset(k);return await Ce(!0,!0),j.snapshot},onDeletePreset:async k=>{let j=await e.deletePerformancePreset(k);return await Ce(!0,!0),j},onApplyPreset:async(k,j)=>{let pe=await e.applyPerformancePreset(k,j);return await Ce(!0,!0),It(!0),pe},onSaveRule:async k=>{let j=await e.savePerformanceRule(k);return await Ce(!0,!0),j.snapshot},onDeleteRule:async k=>{let j=await e.deletePerformanceRule(k);return await Ce(!0,!0),j},onToggleRule:async(k,j)=>{let pe=await e.togglePerformanceRule(k,j);return await Ce(!0,!0),pe.snapshot},onApplyTemplate:async k=>{let j=await e.applyPerformanceTemplate(k);return await Ce(!0,!0),j},onConfirm:(k,j,pe="确定",ke=!1)=>it(j,k,pe,ke),onShowToast:k=>T(k)};async function Se(){Ge("perfPlanModal");try{t?.performancePlan&&Ft(t.performancePlan,bt);let k=await e.getPerformancePlans();Ft(k,bt)}catch(k){T(`加载性能计划失败：${k.message}`)}}function Ye(){if(!t||!t.snapshot){T("请先添加或选择一个 Git 仓库");return}let k=document.getElementById("fastForwardTargetHint");k&&(k.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Ge("fastForwardModal")}async function vt(){try{if(!Qe(t)){T("请先添加或选择一个 Git 仓库");return}i!=="board"&&(i="board"),u?_t():(u=!0,await Ce(!1,!0)),window.requestAnimationFrame(()=>{ei(c,"archived")})}catch(k){T(`跳转归档区失败：${k.message}`)}}function ft(k){let j=k.snapshot?(()=>{let{generatedAtUtc:pe,...ke}=k.snapshot;return ke})():null;return JSON.stringify({hasActiveRepository:k.hasActiveRepository!==!1&&!!k.snapshot,activeRepositoryId:k.activeRepositoryId??null,repositories:k.repositories??[],userConfig:k.userConfig??null,snapshot:j,adapters:k.adapters,modelsByAdapter:k.modelsByAdapter,connectedWaiterTaskIds:k.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:k.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:k.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:k.pendingMergeRetryTaskIds,testQueue:k.testQueue,mergeQueue:k.mergeQueue,performancePlan:k.performancePlan})}function tt(k,j){if(t){T(`${k}：${j}`);return}Xn(c),c.className="tree-page",c.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(k)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(j)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let pe=document.getElementById("retryBootBtn");pe&&(pe.onclick=()=>{Ce(!1,!0)})}function Qe(k){return!!(k&&k.hasActiveRepository!==!1&&k.snapshot)}function re(){if(!t)return;let k=t.repositories||[],j=document.getElementById("menuRepoMgrMeta");j&&(j.textContent=k.length>0?`${k.length} 仓库`:"未添加");let pe=document.getElementById("menuPerfPlanMeta");if(pe){let Ze=t.performancePlan;Ze?Ze.enabled?Ze.nextTrigger?pe.textContent=`下次 ${Ze.nextTrigger.displayText}`:pe.textContent=(Ze.presets||[]).length>0?`${Ze.presets.length} 预设`:"":pe.textContent="已停用":pe.textContent=""}if(!Qe(t)){oe.textContent=k.length>0?`选择仓库 (${k.length}) ▾`:"+ 添加 / 新建仓库 ▾",ve.classList.remove("hidden"),ue.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",i==="workflows"),G||b!=="normal"?wt([]):y.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Ze=(t.adapters||[]).filter(aa=>aa.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${Ze}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",me.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),Oe.textContent="已归档 (0)",Oe.classList.add("hidden"),Wt(),Y.classList.contains("hidden")||js(Y,t,yt),ee.classList.contains("hidden")||Vs(ee,t,ta);return}ve.classList.remove("hidden"),ue.classList.toggle("hidden",i==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ke,testQueue:Ae,mergeQueue:ze}=t;oe.textContent=`${ke.repositoryName} · ${ke.baseBranch} ▾`;let ct=Math.max(1,ke.totalLogicalProcessors??16),je=ke.testMaxCpuCores??0,nt=je>0&&je<ct?`${je}核`:"满核",St=document.getElementById("slotLiveDot");St.className=ke.dispatchPaused?"live-dot is-warn":ke.activeSlotCount>0?"live-dot is-run":"live-dot";let Et=t.performancePlan?.currentMaxCpuPerformancePercent,Lt=Et!=null&&Et<100?` · CPU ${Et}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${ke.activeSlotCount}/${ke.maxConcurrency} · ${nt}${Lt}`;let Mt=t.performancePlan?.recentEvents?.[0];O?Mt&&Mt.eventId!==H&&(H=Mt.eventId,Mt.triggerSource==="schedule"&&T(`性能计划已自动触发「${Mt.presetName}」：${Mt.summary}`)):(O=!0,H=Mt?.eventId||null);let At=ze?.active,xe=ze?.queued?.length??0,Xt=Ae?.running||[],Kt=Ae?.queued?.length??0,He=document.getElementById("queueLiveDot"),kt=document.getElementById("queuePillText");me.classList.remove("is-active","is-test-running","is-warn");let Zt=!!(ke.queuesPaused||ze?.queuesPaused||Ae?.queuesPaused);if(At){me.classList.add("is-active"),He.className="live-dot is-merge";let Ze=xe+Kt;kt.textContent=`合入 #${At.taskId} ${At.stageLabel}${Ze>0?` (+${Ze})`:""}`}else if(Xt.length>0){me.classList.add("is-test-running"),He.className="live-dot is-test";let Ze=Xt[0],aa=(Ze.totalStepCount||0)>0?` ${Math.min(Ze.currentStepIndex||(Ze.completedStepCount||0)+1,Ze.totalStepCount)}/${Ze.totalStepCount}`:"",Li=Ze.estimatedRemainingMs?` ~${ut(Ze.estimatedRemainingMs)}`:"",Ha=Math.max(0,Xt.length-1)+Kt+xe;kt.textContent=`测试 #${Ze.taskId}${aa}${Li}${Ha>0?` (+${Ha})`:""}`}else if(Zt&&!ke.hibernateActive){me.classList.add("is-warn"),He.className="live-dot is-warn";let Ze=xe+Kt;kt.textContent=Ze>0?`队列已暂停 (${Ze})`:"队列已暂停"}else xe>0||Kt>0?(me.classList.add("is-warn"),He.className="live-dot is-warn",kt.textContent=`队列等待 ${xe+Kt}`):(He.className="live-dot",kt.textContent="验证空闲");Wt();let Fn=ke.scheduledTasks||[],ts=Fn.filter(Ze=>Ze.hasOverlapWarning),La=Fn.filter(Ze=>Ze.enabled).length;document.getElementById("menuScheduleMeta").textContent=ts.length>0?`⚠ ${ts.length} 告警`:La>0?`${La} 启用`:"";let na=document.getElementById("toolsAlertBadge");ts.length>0?(na.textContent=String(ts.length),na.classList.remove("hidden")):na.classList.add("hidden");let Pi=ke.archivedTaskCount??0;Oe.textContent=`已归档 (${Pi})`,Oe.classList.toggle("hidden",i!=="board");let Bi=tn(ke.tags||[]),Ei=r.selectedTagId!==null?String(r.selectedTagId):"";Be.innerHTML=['<option value="">全部标签</option>',...Bi.map(Ze=>`<option value="${Ze.tag.id}">${"　".repeat(Ze.depth)}${s(Ze.tag.name)}</option>`)].join(""),Be.value=Ei;let Nn=0;r.timePreset!=="all"&&Nn++,r.filterTerminalOnly||Nn++,r.includeChildTags||Nn++,Dt.textContent=String(Nn),Dt.classList.toggle("hidden",Nn===0);let Ci=Nn>0||!!r.search.trim()||r.selectedTagId!==null;De.classList.toggle("hidden",!Ci);let Aa=Array.isArray(ke.tasks)?ke.tasks:[],sa=ke.activeTotalTaskCount??Aa.filter(Ze=>!Ze.isArchived).length,Ra=Aa.filter(Ze=>!Ze.isArchived).length;mt.textContent=Ra===sa?`活跃 ${sa} 条`:`显示 ${Ra} / ${sa} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",i==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",i==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",i==="workflows"),wt(ts),Zs(),N.classList.contains("hidden")||ga(N,t,yt),Y.classList.contains("hidden")||js(Y,t,yt),ee.classList.contains("hidden")||Vs(ee,t,ta)}function wt(k){if(G){y.classList.add("is-reconnecting"),y.classList.remove("hidden"),y.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${be("refresh",12)}<span>${s(X||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let je=y.querySelector("#alertOpenUpdateModalBtn");je&&(je.onclick=()=>ae.open());return}if(b==="restarting"){y.classList.add("is-reconnecting"),y.classList.remove("hidden"),y.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${be("refresh",12)}<span>${s(W||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let je=y.querySelector("#alertOpenSystemModalBtn");je&&(je.onclick=()=>te.open());return}if(b==="stopped"){y.classList.remove("is-reconnecting"),y.classList.remove("hidden"),y.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${be("power",12)}<span>${s(W||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let je=y.querySelector("#alertOpenSystemModalBtn");je&&(je.onclick=()=>te.open());let nt=y.querySelector("#alertReconnectSystemBtn");nt&&(nt.onclick=()=>{te.reconnect()});return}if(y.classList.remove("is-reconnecting"),!t||!Qe(t)){y.classList.add("hidden"),y.innerHTML="";return}let{snapshot:j}=t,pe=[];!!(j.queuesPaused||t.mergeQueue?.queuesPaused||t.testQueue?.queuesPaused)&&!j.hibernateActive&&pe.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${be("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),j.mergeLockTaskId&&pe.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${j.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${be("lock",12)}<span>合并独占中 #${j.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let je of k)pe.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${je.lastTaskId||0}" title="${s(je.overlapWarningMessage||"")}">
          ${be("alert",12)}<span>定时「${s(je.name)}」阻塞（跳 ${je.skippedCount} 次）</span>
        </button>
      `);let Ae=j.staleSessionTaskIds||[];if(Ae.length>0&&pe.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${Ae[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${be("alert",12)}<span>${Ae.length} 个会话空闲疑卡住（#${Ae.slice(0,3).join(", #")}${Ae.length>3?"…":""}）</span>
        </button>
      `),pe.length===0){y.classList.add("hidden"),y.innerHTML="";return}y.classList.remove("hidden"),y.innerHTML=`
      <div class="alert-strip-items">${pe.join("")}</div>
      ${k.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let ze=y.querySelector("#alertResumeQueuesBtn");ze&&(ze.onclick=()=>{yt.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),y.querySelectorAll("[data-alert-unlock-lock]").forEach(je=>{je.onclick=()=>{let nt=Number(je.dataset.alertUnlockLock);(async()=>await it(`确定手动解除工单 #${nt} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&yt.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),y.querySelectorAll("[data-alert-schedule-task]").forEach(je=>{je.onclick=()=>{let nt=Number(je.dataset.alertScheduleTask);nt>0?wn(nt,!1):t&&le.open(t)}}),y.querySelectorAll("[data-alert-jump-task]").forEach(je=>{je.onclick=()=>{wn(Number(je.dataset.alertJumpTask),!1)}});let ct=y.querySelector("#alertOpenScheduleBtn");ct&&(ct.onclick=()=>{t&&le.open(t)})}function zt(){return F||U?.lastSuspendReport||null}function qt(){let k=Qe(t)?t.snapshot:null,j=!!k?.hibernateActive,pe=k?.userPausedTaskCount??0,ke=!!U?.hibernateActive,Ae=U?.userPausedTaskCount??0,ze=j||ke,ct=Math.max(pe,Ae),je=ze?zt():null,nt=ze?U?.manualStopRequired!==void 0?U.manualStopRequired:je?.manualStopRequired||[]:[],St=ze?U?.pendingMerges!==void 0?U.pendingMerges:je?.pendingMerges||[]:[],Et=ze&&je?je.errors||[]:[],Lt=U?U.activeMergeCount:k?.activeMergeTaskId?1:0,Mt=U?U.activeTestCount:t?.testQueue?.running?.length??0,At=U?U.runningTaskCount:(k?.tasks||[]).filter(Kt=>!Kt.isArchived&&Kt.executionMode!=="ExternalSession"&&(Kt.status==="Running"||Kt.status==="Planning")).length,xe=[];nt.length>0&&xe.push(`${nt.length} 个会话需人工停止`),(St.length>0||Lt>0)&&xe.push(`${Math.max(St.length,Lt)} 个原子合并进行中`),Mt>0&&xe.push(`${Mt} 个测试仍在运行`),ze&&At>0&&xe.push(`${At} 个运行中工单未挂起`);let Xt=ze&&xe.length===0&&(U?U.safeToShutdown:!0);return{activeRepo:k,isHibernated:ze,userPausedCount:ct,report:je,manualStops:nt,pendingMerges:St,errors:Et,activeMerges:Lt,activeTests:Mt,runningTasks:At,unsafeReasons:xe,safeToShutdown:Xt,hibernatedRepoCount:U?.hibernatedRepoCount??(j?1:0),totalRepoCount:U?.totalRepoCount??(t?.repositories?.length||(k?1:0))}}function Wt(){let k=qt(),pe=k.totalRepoCount>0||!!k.activeRepo||k.isHibernated||k.userPausedCount>0;if(v.classList.toggle("hidden",!pe),v.disabled=L!==null,L==="suspend"?(v.innerHTML=`${be("moon",12)}<span>休眠中…</span>`,v.className="btn btn-hibernate-active btn-sm"):L==="resume"?(v.innerHTML=`${be("play",12)}<span>恢复中…</span>`,v.className="btn btn-hibernate-active btn-sm"):k.isHibernated||k.userPausedCount>0?(v.innerHTML=`${be("play",12)}<span>恢复全部</span>`,v.className="btn btn-hibernate-active btn-sm",v.title=`一键恢复全部已休眠仓库与 ${k.userPausedCount} 个已挂起会话`):(v.innerHTML=`${be("moon",12)}<span>休眠</span>`,v.className="btn btn-sm",v.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!k.activeRepo||k.activeRepo.hibernateActive?R.classList.add("hidden"):(R.classList.remove("hidden"),R.disabled=L!==null,R.innerHTML=k.activeRepo.dispatchPaused?`${be("play",12)}<span>恢复派发</span>`:`${be("pause",12)}<span>仅停派发</span>`,R.className=k.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",R.title=k.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(k.isHibernated||k.userPausedCount>0||k.manualStops.length>0||k.pendingMerges.length>0)){A.classList.add("hidden"),A.innerHTML="";return}let Ae=k.manualStops.length+k.pendingMerges.length+k.errors.length;A.classList.remove("hidden"),A.classList.toggle("is-unsafe",k.isHibernated&&!k.safeToShutdown);let ze=k.totalRepoCount>1?`（${k.hibernatedRepoCount}/${k.totalRepoCount} 仓库已冻结）`:"",ct=k.isHibernated?k.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${s(k.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',je=k.isHibernated?`💤 全局休眠中${ze}`:"💤 存在待续跑的休眠会话";A.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${s(je)}</span>
        <span>已挂起 <strong>${k.userPausedCount}</strong> 个会话</span>
        ${ct}
      </div>
      <div class="hibernate-banner-actions">
        ${Ae>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${Ae})</button>`:k.report||U?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${L!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let nt=A.querySelector("#hibernateBannerDetailBtn");nt&&(nt.onclick=()=>jt());let St=A.querySelector("#hibernateBannerRefreshBtn");St&&(St.onclick=()=>{It(!1)});let Et=A.querySelector("#hibernateBannerResumeBtn");Et&&(Et.onclick=()=>{an()})}function mn(){let k=qt(),j=k.report,pe=U,ke=document.getElementById("hibernateReportSub");ke&&(ke.textContent=k.isHibernated?k.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let Ae=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${pe?`${pe.hibernatedRepoCount}/${pe.totalRepoCount}`:j?.pausedRepoCount??k.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${k.userPausedCount}</span>
          ${j?`<span class="tag">已中止测试：${j.cancelledTestRunCount}</span>`:""}
          ${j?`<span class="tag">已排空合并：${j.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${k.safeToShutdown?"is-safe":"is-unsafe"}">
          ${k.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,ze=k.manualStops.length>0?`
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
      `:"",ct=k.pendingMerges.length>0?`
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
      `:"",je=k.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${k.errors.length}）</div>
          ${k.errors.map(xe=>`<div style="font-size:12px;margin-bottom:4px;">• ${s(xe)}</div>`).join("")}
        </div>
      `:"",nt=j?.suspendedTasks||[],St=nt.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${nt.length}）</div>
          ${nt.map(xe=>`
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
      `:"",Et=!ze&&!ct&&!je&&!St?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";P.innerHTML=`
      ${Ae}
      ${ze}
      ${ct}
      ${je}
      ${St}
      ${Et}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${k.isHibernated||k.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${L!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,P.querySelectorAll(".hib-copy-sid-btn").forEach(xe=>{xe.onclick=()=>{let Xt=xe.dataset.sid||"";Xt&&xt(Xt,"已复制会话 ID")}});let Lt=P.querySelector("#hibModalRefreshBtn");Lt&&(Lt.onclick=()=>{It(!1).then(()=>mn())});let Mt=P.querySelector("#hibModalResumeBtn");Mt&&(Mt.onclick=()=>{Ne("hibernateReportModal"),an()});let At=P.querySelector("#hibModalCloseBtn");At&&(At.onclick=()=>Ne("hibernateReportModal"))}function jt(){mn(),Ge("hibernateReportModal")}Je({id:"hibernateReportModal",onClose:()=>Ne("hibernateReportModal")}),Q.onclick=()=>Ne("hibernateReportModal");async function It(k=!0){if(K)return U;K=!0;try{let j=await e.getHibernateStatus({scope:"all"});if(U=j,F=j.hibernateActive?j.lastSuspendReport??null:null,Wt(),!k){let pe=qt();T(j.hibernateActive?pe.safeToShutdown?`休眠状态已刷新：已挂起 ${j.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${pe.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return j}catch(j){return k||T(`查询休眠状态失败：${j.message}`,{isError:!0}),null}finally{K=!1}}async function Xs(){if(!(L||!await it("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){L="suspend",Wt();try{let j=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(F=j,await Promise.all([It(!0),Ce(!1,!0)]),(j.manualStopRequired?.length??0)>0||(j.pendingMerges?.length??0)>0||(j.errors?.length??0)>0||!j.safeToShutdown)T(`已休眠 ${j.suspendedTaskCount} 个会话，存在 ${(j.manualStopRequired?.length??0)+(j.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),jt();else{let ke=j.cancelledTestRunCount>0?`、中止 ${j.cancelledTestRunCount} 个测试`:"",Ae=j.drainedMergeCount>0?`、排空 ${j.drainedMergeCount} 个合并`:"";T(`💤 已全局休眠：挂起 ${j.suspendedTaskCount} 个会话${ke}${Ae}，当前可安全关机`,{durationMs:5e3})}}catch(j){T(`全局休眠失败：${j.message}`,{isError:!0})}finally{L=null,Wt()}}}async function an(){if(!L){L="resume",Wt();try{let k=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});F=null,await Promise.all([It(!0),Ce(!1,!0)]);let j=[];k.resumedInPlaceCount>0&&j.push(`原地续跑 ${k.resumedInPlaceCount}`),k.resumedFreshSessionCount>0&&j.push(`新会话续跑 ${k.resumedFreshSessionCount}`),k.deferredByConcurrencyCount>0&&j.push(`并发延后 ${k.deferredByConcurrencyCount}`);let pe=j.length>0?`（${j.join("、")}）`:"";k.errors?.length>0?T(`已恢复 ${k.resumedRepoCount} 个仓库${pe}，但有 ${k.errors.length} 项错误：${k.errors[0]}`,{isError:!0,durationMs:6e3}):T(`▶ 已恢复 ${k.resumedRepoCount} 个仓库${pe}`,{durationMs:4500})}catch(k){T(`恢复休眠失败：${k.message}`,{isError:!0})}finally{L=null,Wt()}}}function Zs(){if(!t||!Qe(t)||i!=="board"){D.classList.add("hidden"),D.innerHTML="";return}let k=t.snapshot.tasks||[],j=new Map(k.map(He=>[He.id,He]));for(let He of[...g])j.has(He)||g.delete(He);if(g.size===0){D.classList.add("hidden"),D.innerHTML="";return}let pe=[...g].map(He=>j.get(He)).filter(He=>!!He),ke=pe.filter(He=>He.status!=="Done"&&He.status!=="Cancelled"),Ae=pe.filter(He=>!He.isArchived&&He.status==="Draft"),ze=pe.filter(He=>!He.isArchived&&(He.status==="Failed"||He.status==="Cancelled")),ct=pe.filter(He=>!He.isArchived),je=pe.filter(He=>!!He.isArchived),nt=pe.filter(He=>!He.isArchived&&He.status!=="Done"&&He.status!=="Cancelled"),St=k.filter(He=>!He.isArchived&&["Draft","Blocked","Queued"].includes(He.status));D.classList.remove("hidden"),D.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${pe.length}</strong> 条工单</span>
        ${St.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${St.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${k.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${ke.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${be("edit",12)}<span>批量编辑${ke.length>0?` (${ke.length})`:""}</span></button>
        ${Ae.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${be("play",12)}<span>发布 (${Ae.length})</span></button>`:""}
        ${ze.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${be("rotate-ccw",12)}<span>重激活 (${ze.length})</span></button>`:""}
        ${ct.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${be("archive",12)}<span>归档 (${ct.length})</span></button>`:""}
        ${je.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${be("archive-restore",12)}<span>恢复 (${je.length})</span></button>`:""}
        ${nt.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${be("x",12)}<span>撤销 (${nt.length})</span></button>`:""}
      </div>
    `;let Et=D.querySelector("#batchSelectNotStartedBtn");Et&&(Et.onclick=()=>{g.clear();for(let He of St)g.add(He.id);_t()}),D.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let He of k)g.add(He.id);_t()},D.querySelector("#batchClearSelectionBtn").onclick=()=>{g.clear(),m=null,_t()};let Lt=D.querySelector("#batchOpenEditBtn");Lt&&(Lt.onclick=()=>{t&&pe.length>0&&qe.open(t,pe)});let Mt=D.querySelector("#batchPublishBtn");Mt&&(Mt.onclick=()=>{(async()=>{try{let He=await e.batchUpdateTasks({taskIds:Ae.map(kt=>kt.id),publishDrafts:!0});T(He.message||`已批量发布 ${He.updatedCount} 条草稿工单`),g.clear(),await Ce(!1,!0)}catch(He){T(`批量发布失败：${He.message}`)}})()});let At=D.querySelector("#batchRetryBtn");At&&(At.onclick=()=>{(async()=>{let He=0,kt=0;for(let Zt of ze)try{await e.retryTask(Zt.id),He++}catch{kt++}T(kt===0?`已批量重新激活 ${He} 条工单`:`已重新激活 ${He} 条工单，${kt} 条失败`),g.clear(),await Ce(!1,!0)})()});let xe=D.querySelector("#batchArchiveBtn");xe&&(xe.onclick=()=>{(async()=>{if(await it(`确定批量归档已选的 ${ct.length} 条工单吗？`,"批量归档工单","确认归档"))try{let kt=ct.map(Fn=>Fn.id),Zt=await e.archiveTasksBatch(kt,!0);l!==null&&kt.includes(l)&&Le(),T(Zt.message||`已批量归档 ${kt.length} 条工单`),g.clear(),await Ce(!1,!0)}catch(kt){T(`批量归档失败：${kt.message}`)}})()});let Xt=D.querySelector("#batchUnarchiveBtn");Xt&&(Xt.onclick=()=>{(async()=>{try{let He=je.map(Zt=>Zt.id),kt=await e.archiveTasksBatch(He,!1);T(kt.message||`已批量恢复 ${He.length} 条工单`),g.clear(),await Ce(!1,!0)}catch(He){T(`批量恢复失败：${He.message}`)}})()});let Kt=D.querySelector("#batchCancelBtn");Kt&&(Kt.onclick=()=>{(async()=>{if(!await it(`确定批量撤销已选的 ${nt.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let kt=0,Zt=0;for(let Fn of nt)try{await e.cancelTask(Fn.id,"KeepDependentsBlocked",!1),kt++}catch{Zt++}T(Zt===0?`已批量撤销 ${kt} 条工单`:`已撤销 ${kt} 条工单，${Zt} 条失败`),g.clear(),await Ce(!1,!0)})()})}function _t(){if(t){if(re(),i==="workflows"){D.classList.add("hidden"),Xn(c);let k=p;p=null,f?(Ue.updateBoardState(t),k&&Ue.openRef(k)):(f=!0,Ue.mount(c,t,k)),Rn();return}if(f&&(Ue.unmount(),f=!1),!Qe(t)){D.classList.add("hidden"),Xn(c),Eo(c,t,e,{onRepositoryChanged:async()=>{de(),await Ce(!1,!0)},onUserConfigUpdated:async()=>{await Ce(!1,!0)},onOpenWorkflowLibrary:()=>{dt()},onOpenSessionLocal:()=>{We.open()}});return}i==="board"?ti(c,t,{archivedSectionExpanded:u,collapsedTaskIds:d,selectedTaskIds:g},{onSelectTask:k=>{wn(k,!1)},onToggleTaskSelection:(k,j,pe,ke)=>{if(pe&&m!==null&&ke.length>0){let Ae=ke.indexOf(m),ze=ke.indexOf(k);if(Ae>=0&&ze>=0){let ct=Math.min(Ae,ze),je=Math.max(Ae,ze);for(let nt=ct;nt<=je;nt++)j?g.add(ke[nt]):g.delete(ke[nt])}else j?g.add(k):g.delete(k)}else j?g.add(k):g.delete(k);m=k,_t()},onToggleSectionSelection:(k,j)=>{for(let pe of k)j?g.add(pe):g.delete(pe);_t()},onOpenTaskFolder:k=>{(async()=>{try{let j=await e.openTaskStorageFolder(k);T(j.message||`已打开工单 #${k} 文件空间`)}catch(j){T(`打开文件空间失败：${j.message}`)}})()},onForceWake:k=>{(async()=>{try{await e.forceWake(k,"用户从看板卡片点击强制唤醒"),T(`工单 #${k} 已强制唤醒`),await Ce(!1,!0)}catch(j){T(`强制唤醒失败：${j.message}`)}})()},onApprovePlan:k=>{(async()=>{try{await e.approvePlan(k,!0),T(`工单 #${k} 已批准并开工`),await Ce(!1,!0)}catch(j){T(`批准失败：${j.message}`)}})()},onRetryTask:k=>{(async()=>{try{await e.retryTask(k),T(`工单 #${k} 已重新激活`),await Ce(!1,!0)}catch(j){T(`重新激活失败：${j.message}`)}})()},onStartTaskNow:k=>{(async()=>{try{await e.startTaskNow(k),T(`工单 #${k} 已手动开始执行`),await Ce(!1,!0)}catch(j){T(`手动开始执行失败：${j.message}`)}})()},onArchiveTask:(k,j)=>{(async()=>{try{let pe=await e.archiveTask(k,j);T(pe.message||(j?`工单 #${k} 已归档`:`工单 #${k} 已取消归档`)),j&&l===k&&Le(),await Ce(!1,!0)}catch(pe){T(`归档操作失败：${pe.message}`)}})()},onBulkArchiveDone:k=>{k.length&&(async()=>{T(`正在归档 ${k.length} 条已完成工单...`);try{let j=await e.archiveTasksBatch(k,!0);l!==null&&k.includes(l)&&Le(),T(j.message||`已归档 ${j.archivedTaskCount??k.length} 条已完成工单`),await Ce(!1,!0)}catch(j){T(`批量归档失败：${j.message}`)}})()},onToggleTreeNode:k=>{d.has(k)?d.delete(k):d.add(k),_t()},onSetTreeCollapsedAll:(k,j)=>{for(let pe of k)j?d.add(pe):d.delete(pe);_t()},onToggleArchivedSection:()=>{u=!u,Ce(!1,!0)}}):(Xn(c),n?oi(c,n,t.snapshot.tags||[],{onSelectTask:k=>{wn(k,!1)},includeArchived:h,onToggleIncludeArchived:()=>{h=!h,Ce(!1,!0)},rangePreset:r.timePreset!=="all"?r.timePreset==="custom"?"custom":r.timePreset:M,onChangeRangePreset:k=>{M=k,r.timePreset!=="all"&&(r.timePreset="all",ce.value="all",Ie.classList.add("hidden")),Ce(!1,!0)},ledgerReport:a}):(c.className="tree-page",c.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),Rn(),_e.refresh(t),qe.refresh(t),we.refresh(t),Ee.refresh(t),le.refresh(t)}}function Mi(k,j){if(B.delete(k),B.set(k,j),B.size>40){let pe=B.keys().next().value;pe!==void 0&&B.delete(pe)}}function Ii(k){let j=t?.snapshot;if(!j)return null;let pe=j.tasks||[],ke=pe.find(xe=>xe.id===k);if(!ke)return null;let Ae=new Map(pe.map(xe=>[xe.id,xe])),ze=new Map((j.tags||[]).map(xe=>[xe.id,xe])),ct=ke.parentTaskId?Ae.get(ke.parentTaskId)??null:null,je=pe.filter(xe=>xe.parentTaskId===k),nt=pe.filter(xe=>(xe.dependencyIds||[]).includes(k)),St=(ke.dependencyIds||[]).map(xe=>Ae.get(xe)).filter(xe=>!!xe).map(xe=>({taskId:xe.id,title:xe.title,status:xe.status,mergedCommitHash:xe.mergedCommitHash??null})),Et=(ke.tagIds||[]).map(xe=>ze.get(xe)).filter(xe=>!!xe),Lt=t?.testQueue,At=[...Lt?.running||[],...Lt?.queued||[],...Lt?.recentCompleted||[]].find(xe=>xe.taskId===k)??null;return{detail:{task:ke,parentTask:ct,subtasks:je,subtaskProgress:j.subtaskProgressByTaskId?.[String(k)]??null,tags:Et,prerequisites:St,dependents:nt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:j.unreadMessageCounts?.[String(k)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(k),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(k),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(k),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(k),isStaleSession:(j.staleSessionTaskIds||[]).includes(k),sessionActivity:j.sessionActivities?.[String(k)]??null,latestTestRun:At}}function ea(k){if(!k?.detail?.task)throw new Error("工单详情数据不完整");let j=new Map((t?.snapshot?.tasks||[]).map(Ae=>[Ae.id,Ae])),pe=t?.mergeQueue?.active??null,ke=t?.mergeQueue?.queued?.find(Ae=>Ae.taskId===k.detail.task.id);mo(k,e,{onRefresh:()=>Ce(!0,!0),onSelectTask:Ae=>{wn(Ae,!1)},onEditTask:(Ae,ze)=>{t&&_e.openEdit(t,Ae,ze)},onCreateSubtask:Ae=>{t&&_e.openCreate(t,Ae)},onOpenDocument:Ae=>{ht.openDocument(Ae)},onOpenTaskLogs:Ae=>{Re.openLiveLogs(Ae)},onOpenTestLogFile:Ae=>{let ze=Ae.startsWith("run-")?`${Ae}.log`:`run-${Ae}.log`;Re.openLogFile("test",ze)},onCloseDrawer:Le},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:j,activeMerge:pe,mergeQueueEntry:ke,hibernateActive:!!t?.snapshot?.hibernateActive}),Rn()}async function wn(k,j){if(j){let ke=document.getElementById("detailDrawer");if(!ke||ke.classList.contains("hidden"))return}let pe=++x;if(l=k,!j){let ke=B.get(k),Ae=!1;if(ke)try{ea(ke),Ae=!0}catch{B.delete(k)}if(!Ae)try{let ze=Ii(k);if(ze){ea(ze);let ct=document.getElementById("detailSlotEvents");ct&&(ct.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ke=await e.getTask(k);if(pe!==x||l!==k)return;if(!ke?.detail?.task)throw new Error("服务端返回的工单详情格式异常");ea(ke),Mi(k,ke)}catch(ke){if(G||b!=="normal")return;!j&&pe===x&&l===k&&T(`读取详情失败：${ke.message}`)}}async function Ce(k=!1,j=!1){if(!(k&&b==="stopped")){if(C){$=!0,q=q||j,S=S&&k;return}C=!0;try{let pe=ra(r,u),ke=await e.getSnapshot(pe),Ae=ft(ke),ze=j||!t||Ae!==w;t=ke,w=Ae;let ct=!1;if(i==="timeline"&&Qe(t)){let nt=r.timePreset==="all"?{...r,timePreset:M}:r,St=ra(nt,h),[Et,Lt]=await Promise.all([e.getTimeline(St),e.getLedgerAnalytics({fromUtc:St.fromUtc,toUtc:St.toUtc}).catch(()=>null)]),Mt=JSON.stringify(Et),At=JSON.stringify(Lt);ct=j||!n||Mt!==I||At!==E,n=Et,a=Lt,I=Mt,E=At}ze||ct?_t():re(),(Qe(t)&&(!!t.snapshot.hibernateActive||(t.snapshot.userPausedTaskCount??0)>0)||U?.hibernateActive||(U?.userPausedTaskCount??0)>0)&&It(!0),l!==null&&Qe(t)&&await wn(l,!0),i==="workflows"&&f&&Ue.refreshCatalogOnly(),We.refreshIfOpen()}catch(pe){if(G||b!=="normal")return;let ke=pe.message||String(pe);t?k||T(`刷新失败：${ke}`):tt("暂时无法读取 AgentBoard 数据（将自动重试）",ke)}finally{if(C=!1,$){let pe=S,ke=q;$=!1,S=!0,q=!1,pe&&b==="stopped"||Ce(pe,ke)}}}}let es=(k,j,pe,ke="auto")=>{let Ae=k.classList.contains("hidden");if(fe(k),!Ae){k.classList.add("hidden");return}pe&&pe(),k.classList.remove("hidden"),Mo(k,j,ke)},ta={onSwitchRepo:async k=>{try{let j=await e.switchRepository(k);T(`已切换仓库：${j.repository.name}`),de(),await Ce(!1,!0)}catch(j){T(`切换仓库失败：${j.message}`)}},onOpenManager:k=>{$e.open(t,k)}};oe.onclick=k=>{k.stopPropagation(),es(ee,oe,()=>{t&&Vs(ee,t,ta)},"left")},me.onclick=k=>{if(k.stopPropagation(),!Qe(t)){$e.open(t,"repos");return}es(N,me,()=>{t&&ga(N,t,yt)},"right")},Z.onclick=k=>{k.stopPropagation(),es(Y,Z,()=>{t&&js(Y,t,yt)},"right")},ye.onclick=k=>{k.stopPropagation(),es(ne,ye,void 0,"right")},V.onclick=k=>{k.stopPropagation(),es(z,V,void 0,"left")},window.addEventListener("resize",()=>fe()),document.addEventListener("click",k=>{let j=k.target;!ee.contains(j)&&!N.contains(j)&&!Y.contains(j)&&!ne.contains(j)&&!z.contains(j)&&fe()}),se.onclick=()=>{Ce(!1,!0)},ie.onclick=()=>{fe(),Qe(t)&&_e.openCreate(t,null)},Ve.onclick=()=>{fe(),We.open()},Oe.onclick=()=>{fe(),vt()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{fe(),dt()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{fe(),We.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{fe(),$e.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{fe(),Se()},document.getElementById("menuTestProfilerBtn").onclick=()=>{fe(),Qe(t)?J.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{fe(),Ye()},document.getElementById("menuScheduleBtn").onclick=()=>{fe(),Qe(t)?le.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{fe(),Qe(t)?we.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{fe(),Qe(t)?Ee.open(t):T("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{fe(),Re.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{fe(),ae.open()},document.getElementById("menuSystemBtn").onclick=()=>{fe(),te.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(fe(),!Qe(t)){T("请先添加或选择一个 Git 仓库");return}Ge("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Ne("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Ne("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Ne("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Ne("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Ne("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let k=document.getElementById("confirmFastForwardBtn"),j=document.getElementById("fastForwardCleanUntracked").checked;k.disabled=!0,k.textContent="正在快进...",e.fastForwardMain(j).then(pe=>(Ne("fastForwardModal"),T(pe.message||"本地 main 已快进至远端"),Ce(!1,!0))).catch(pe=>{T(`快进本地 main 失败：${pe.message}`)}).finally(()=>{k.disabled=!1,k.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{xs("detailDrawer","button")};let Pn=k=>{i!==k&&(i=k,Ys(k,k==="workflows"?Ue.getSelectedRef():null),_t(),k==="timeline"&&Ce(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Pn("board"),document.getElementById("viewTimelineBtn").onclick=()=>Pn("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Pn("workflows"),window.addEventListener("hashchange",()=>{let k=Ti();k.view&&(k.view==="workflows"?dt(k.ref):Pn(k.view))}),v.onclick=()=>{let k=qt();k.isHibernated||k.userPausedCount>0?an():Xs()},R.onclick=()=>{if(!Qe(t))return;let k=!t.snapshot.dispatchPaused;yt.onUpdateRuntime(k).then(()=>{T(k?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(j=>{T(`更新派发状态失败：${j.message}`)})},ce.onchange=()=>{r.timePreset=ce.value,Ie.classList.toggle("hidden",r.timePreset!=="custom"),Ce(!1,!0)},Te.onchange=()=>{r.customFrom=Te.value,Ce(!1,!0)},Pe.onchange=()=>{r.customTo=Pe.value,Ce(!1,!0)},ge.onchange=()=>{r.filterTerminalOnly=ge.checked,Ce(!1,!0)},Be.onchange=()=>{r.selectedTagId=Be.value?Number(Be.value):null,Ce(!1,!0)},Me.onchange=()=>{r.includeChildTags=Me.checked,Ce(!1,!0)},lt.oninput=()=>{r.search=lt.value,window.clearTimeout(_),_=window.setTimeout(()=>{Ce(!0,!0)},250)},De.onclick=()=>{r.timePreset="all",r.customFrom="",r.customTo="",r.filterTerminalOnly=!0,r.search="",r.selectedTagId=null,r.includeChildTags=!0,ce.value="all",Ie.classList.add("hidden"),Te.value="",Pe.value="",ge.checked=!0,Be.value="",Me.checked=!0,lt.value="",Ce(!1,!0)},document.getElementById("attachForm").addEventListener("submit",k=>{k.preventDefault(),(async()=>{try{let j=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Ne("attachModal"),T(`已绑定现有会话为工单 #${j.id}`),await Ce(!1,!0)}catch(j){T(`绑定失败：${j.message}`)}})()}),window.addEventListener("keydown",k=>{if(k.key==="Escape"){fe(),ss()===null&&g.size>0&&(g.clear(),m=null,_t());return}if(ss()!==null)return;let j=k.target?.tagName;j==="INPUT"||j==="TEXTAREA"||j==="SELECT"||k.ctrlKey||k.metaKey||k.altKey||(k.key==="/"?i!=="workflows"&&(k.preventDefault(),lt.focus(),lt.select()):k.key==="1"?Pn("board"):k.key==="2"?Pn("timeline"):k.key==="3"&&Pn("workflows"))}),window.addEventListener("error",k=>{tt("看板脚本运行异常",k.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",k=>{if(G||b!=="normal")return;let j=k.reason instanceof Error?k.reason.message:String(k.reason??"未知异步错误");tt("看板异步请求异常",j)}),(async()=>{try{await e.connect(k=>{!k||typeof k!="object"||!("snapshot"in k)&&!("hasActiveRepository"in k)||(t=k,w=ft(k),_t())},()=>{Ce(!0,!1)},k=>{let j=document.getElementById("bootSubText");j&&!t&&(j.textContent=k)}),t||await Ce(!1,!0),ae.loadInitialStatus(),It(!0)}catch(k){tt("连接 AgentBoard 失败",k.message||String(k))}})()}function Ot(e){let t=new URLSearchParams;for(let[a,l]of Object.entries(e))l==null||l===""||(Array.isArray(l)?l.length>0&&t.set(a,l.join(",")):t.set(a,String(l)));let n=t.toString();return n?`?${n}`:""}async function he(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),l={};if(a)try{l=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let o=new Error(typeof l.error=="string"&&l.error||`请求失败（HTTP ${n.status}）`);throw o.status=n.status,typeof l.code=="string"&&(o.code=l.code),typeof l.actualSourceSha256=="string"&&(o.actualSourceSha256=l.actualSourceSha256),o}return l}var Js=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return he(`/api/board${Ot(t)}`)}listArchivedTasks(t){return he(`/api/tasks/archived${Ot(t)}`)}getTask(t){return he(`/api/tasks/${t}`)}createTask(t){return he("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return he(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return he("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return he("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return he(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return he(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return he(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n,a=!1,l){return he(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:a,...l?.skipTestCheck!==void 0?{skipTestCheck:l.skipTestCheck}:{},...l?.selfReviewSummary!==void 0?{selfReviewSummary:l.selfReviewSummary}:{},...l?.reviewFindings!==void 0?{reviewFindings:l.reviewFindings}:{},...l?.walkthroughDocPath!==void 0?{walkthroughDocPath:l.walkthroughDocPath}:{},...l?.walkthroughContent!==void 0?{walkthroughContent:l.walkthroughContent}:{},...l?.unresolved!==void 0?{unresolved:l.unresolved}:{}})})}completeTask(t,n){return he(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return he(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return he(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return he(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return he(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return he(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return he("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,l){return he(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...l?{reason:l}:{}})})}listWorkflows(t={}){return he(`/api/workflows${Ot(t)}`)}getWorkflow(t){return he(`/api/workflows/item${Ot({ref:t})}`)}parseWorkflow(t){return he("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return he("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return he("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return he("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return he("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return he(`/api/workflows/item${Ot({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return he(`/api/skills${Ot(t)}`)}getWorkflowSchema(){return he("/api/workflows/schema")}getWorkflowAnalytics(t={}){return he(`/api/workflows/analytics${Ot({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listWorkflowRuns(t={}){return he(`/api/workflows/runs${Ot({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return he("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return he(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return he(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return he(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return he(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return he(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return he(`/api/analytics/timeline${Ot(t)}`)}getLedgerAnalytics(t={}){return he(`/api/analytics/ledger${Ot(t)}`)}inspectCommits(t){return he(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,l){return he(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:l&&l.length>0?l:[]})})}ackMessages(t){return he(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let l=await fetch("/api/attachments",{method:"POST",body:a}),o=await l.text(),i={};if(o)try{i=JSON.parse(o)}catch{throw l.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${l.status}）`)}if(!l.ok)throw new Error(typeof i.error=="string"&&i.error||`上传附件失败（HTTP ${l.status}）`);return i}deleteAttachment(t){return he(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(l=>encodeURIComponent(l)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return he(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return he(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return he(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return he(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return he(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let l=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${l}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return he(`/api/logs${Ot(t)}`)}listLogFiles(t="all"){return he(`/api/logs/files${Ot({kind:t})}`)}readLogFileTail(t,n,a=400){return he(`/api/logs/files/content${Ot({kind:t,file:n,tailLines:a})}`)}createTag(t){return he("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return he(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return he(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return he("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,l){return he("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:l})})}deleteModel(t,n){return he(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,l,o,i){return he("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:l,clearMergeLock:o,queuesPaused:i})})}async listOrphanWorktrees(){let t=await he("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return he("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return he("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return he("/api/performance-plans")}setPerformancePlanEnabled(t){return he("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return he("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return he(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return he(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return he("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return he(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return he(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return he("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return he("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return he(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return he(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return he(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return he(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return he(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return he("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return he("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return he(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return he(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return he("/api/repos")}addOrCreateRepository(t){return he("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return he(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return he(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return he(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return he("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return he(`/api/fs/browse${Ot({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return he("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return he("/api/update/status")}checkForUpdates(){return he("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return he("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return he("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return he("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return he("/api/system/status")}restartSystem(){return he("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return he("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return he(`/api/system/hibernate-status${Ot({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return he("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return he("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return he(`/api/tests/profiler${Ot({top:t,recentRuns:n})}`)}previewSmartTest(t){return he(`/api/tests/smart-config/preview${Ot({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return he("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};xi(new Js);})();
