(()=>{var kr={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ye(e,t=14,n=""){let a=kr[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var $r=1e3,Sr=10,ys=new Map,Lt=[],Jn=new Map,Pa=!1;function Xs(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Ea(){Lt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String($r+t*Sr))})}function Tr(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Ba(){Pa||(Pa=!0,window.addEventListener("keydown",e=>{if(Lt.length===0)return;let t=Lt[Lt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Lt.pop();return}if(e.key==="Escape"){if(ys.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),bs(t.id,"escape");return}if(e.key==="Tab"){let a=Xs(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Qe(e){Ba(),ys.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;Jn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{Jn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=Jn.get(e.id)===!0;Jn.set(e.id,!1),a&&n.target===t&&bs(e.id,"backdrop")}))}function ze(e,t){Ba(),ys.has(e)||Qe({id:e});let n=document.getElementById(e);if(!n)return;let a=Lt.findIndex(r=>r.id===e),i=null;if(a>=0)i=Lt[a].openerEl,Lt.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(Lt.push({id:e,openerEl:i}),Ea(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||Xs(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function We(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Jn.delete(e);let n=Lt.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=Lt[n].openerEl,Lt.splice(n,1)),Ea(),a&&a.isConnected&&Lt.length===0)a.focus();else if(Lt.length>0){let i=document.getElementById(Lt[Lt.length-1].id);i&&!i.contains(document.activeElement)&&Xs(i)[0]?.focus()}}function bs(e,t="button"){let n=ys.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Tr(a),I(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||We(e)):We(e),!0)}function Xt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Xn(){for(let e=Lt.length-1;e>=0;e--){let t=Lt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function wt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var xt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},Wn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},Aa={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function ws(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":xt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function sn(e){return e?e.slice(0,10):""}function Xe(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ks(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function Zs(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function ht(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function rt(e){return e==null||!Number.isFinite(e)?"":ht(Math.max(0,e)/1e3)}function $s(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${ht(t)}`}var Ca=4500,xr=1e4;function Mr(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function I(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Mr(e),i=t?.durationMs??(a?xr:Ca);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ca)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let c=a?`<span class="toast-icon toast-icon-err">${ye("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ye("check",15)}</span>`;n.innerHTML=`${c}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ye("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function kt(e,t="已复制"){if(!navigator.clipboard){I(e);return}navigator.clipboard.writeText(e).then(()=>I(`${t}：${e}`)).catch(()=>I(e))}function Zt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let c=r.parentId&&n.has(r.parentId)?r.parentId:null,d=t.get(c)||[];d.push(r),t.set(c,d)}for(let r of t.values())r.sort((c,d)=>c.sortOrder-d.sortOrder||c.id-d.id);let a=[],i=new Set,o=(r,c,d)=>{let l=t.get(r)||[];for(let m of l){if(i.has(m.id))continue;i.add(m.id);let u=d?`${d} / ${m.name}`:m.name;a.push({tag:m,depth:c,fullPath:u}),o(m.id,c+1,u)}};return o(null,0,""),a}function ea(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Zn=null,La=!1;function Ze(e,t="确认操作",n="确定",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),c=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),l=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!c||!d||!l?Promise.resolve(!1):(Zn&&Zn(!1),La||(La=!0,Qe({id:"confirmModal",onClose:()=>{Zn?.(!1)}})),o.textContent=t,r.textContent=e,c.textContent=n,c.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(m=>{let u=!1,g=f=>{u||(u=!0,Zn=null,c.onclick=null,d.onclick=null,l.onclick=null,We("confirmModal"),m(f))};Zn=g,c.onclick=()=>g(!0),d.onclick=()=>g(!1),l.onclick=()=>g(!1),ze("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function es(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function ts(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function Ir(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function Pr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let c of t){let d=c.trim();if(!d||d.startsWith("#"))continue;let l=c.length-c.trimStart().length;if(!a){l===0&&/^inputs\s*:\s*(#.*)?$/.test(d)&&(a=!0,i=l);continue}if(l<=i)break;let m=Ir(d),u=m.indexOf(":");if(u<=0)continue;let g=m.slice(0,u).trim(),f=m.slice(u+1).trim();r===null||l<=o?(r&&n.push(r),o=l,r={name:ts(g),type:"string",required:!1,defaultValue:f?ts(f):void 0}):r&&(g==="type"&&f?r.type=ts(f):g==="required"?r.required=f.toLowerCase()==="true":g==="default"&&f!=="null"&&f!=="~"?r.defaultValue=ts(f):g==="description"&&f&&(r.description=ts(f)))}return r&&n.push(r),n}function Er(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function an(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function on(e,t,n="— 请选择工作流模板 —"){let a=e.filter(c=>!c.kind||c.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(c=>c.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let c of i)o.push(`<option value="${s(c.canonicalRef)}">${s(Er(c))}</option>`);return o.join("")}function wn(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",c=o.required?' <span style="color:var(--err);">*</span>':"",d=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",l=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${c} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(l)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`输入 ${o.name}`)}" ${n?"disabled":""} />
        ${d}
      </label>
    `}).join("")}</div>`}function jt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function kn(e){let t={};for(let[n,a]of Object.entries(e)){let i=n.trim();i&&a!==""&&(t[i]=a)}return Object.keys(t).length>0?t:void 0}var ta=new Map,na=new Map;function Fn(){ta.clear(),na.clear()}function sa(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function aa(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function rn(e,t,n=!1){let a=t??"__global__";if(!n){let r=ta.get(a);if(r)return r}let i=await e.listWorkflows({kind:"workflow"}),o=Array.isArray(i?.workflows)?i.workflows:[];return ta.set(a,o),o}async function ln(e,t,n=!1){if(!t)return[];let a=n?void 0:na.get(t);if(a)return a;let i=await e.getWorkflow(t),o;return i.definition&&i.definition.inputs&&typeof i.definition.inputs=="object"?o=Object.entries(i.definition.inputs).map(([r,c])=>({name:r,type:c?.type||"string",required:!!c?.required,defaultValue:c?.default!=null?String(c.default):"",description:c?.description||""})):o=Pr(i.yamlContent),na.set(t,o),o}var On=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Pn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function ns(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=wt(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(m=>m.name.toLowerCase()===o.toLowerCase()),c=a?.model?.trim()||t,l=(e?.modelsByAdapter?.[o]||[]).find(m=>m.modelId.toLowerCase()===c.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:c,modelDisplayName:l?.displayName||c}}function $n(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=Pn(o),c=On.map(l=>{let m=ns(t,l.key),u=m.isConfigured&&m.adapterName.toLowerCase()===i&&m.model.toLowerCase()===o,g=r===l.key&&(i==="auto"||i===""||!m.isConfigured),f=u||g,L=m.isConfigured?`${m.adapterDisplayName} · ${m.modelDisplayName}`:"未配置（点配置）",B=m.isConfigured?`${l.label} 档位 → ${m.adapterDisplayName} (${m.adapterName}) / ${m.modelDisplayName} (${m.model})`:`${l.label} 档位尚未自定义，将按当前环境默认解析`;return`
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
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ye("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(l=>{l.onclick=()=>{let m=l.dataset.tierKey,u=ns(t,m);a.onSelectTier(m,u)}});let d=e.querySelector(".tier-config-link");d&&a.onOpenTierConfig&&(d.onclick=()=>a.onOpenTierConfig?.())}var Br={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Cr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Lr(e){return Br[e]||e||"模型"}var Nn=null;function Ot(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"（留空 / 跟随默认）",c=!!t.includeTierOptions,d=t.allowCustom!==!1,l=!!t.allowSaveCustom,m=t.placeholder||"选择模型...",u=!1,g=!1,f=!1,L=!1,B="",x=-1,H=null;e.classList.add("ms-host");let $=()=>a&&a!=="auto"&&a!=="tier"?a:wt(n),k=()=>{let y=$();return n?.adapters?.find(T=>T.name.toLowerCase()===y.toLowerCase())||null},K=()=>{let y=$();if(!n?.modelsByAdapter)return[];let T=n.modelsByAdapter[y];if(T)return T;let C=Object.keys(n.modelsByAdapter).find(P=>P.toLowerCase()===y.toLowerCase());return C?n.modelsByAdapter[C]:[]},j=()=>{let y=[],T=new Set;if(c)for(let P of On){let D=ns(n,P.key),M=D.isConfigured?`→ ${D.adapterDisplayName} / ${D.modelDisplayName}`:`→ 跟随默认环境 (${D.adapterDisplayName})`;y.push({group:"tier",value:P.key,displayName:`${P.label} 档位`,subtitle:P.key,description:`${P.shortDesc} ${M}`,sourceLabel:"用户档位",tierKey:P.key}),T.add(P.key.toLowerCase())}let C=K();for(let P of C){let D=P.modelId.toLowerCase();c&&T.has(D)||(T.add(D),y.push({group:Cr(P),value:P.modelId,displayName:P.displayName||P.modelId,subtitle:P.displayName&&P.displayName!==P.modelId?P.modelId:"",description:P.description||"",sourceLabel:Lr(P.source)}))}return y},p=y=>{if(!y)return null;let T=j(),C=T.find(P=>P.value.toLowerCase()===y.toLowerCase());if(C)return C;if(c){let P=Pn(y);if(P)return T.find(D=>D.group==="tier"&&D.value===P)||null}return null},w=y=>y?p(y)!==null:o,A=()=>{t.onChange?.(i,{isCustom:u||!!i&&!w(i),saveCustom:g})},E=()=>{L&&(L=!1,B="",x=-1,H&&(H.remove(),H=null),document.removeEventListener("mousedown",O,!0),document.removeEventListener("keydown",z,!0),window.removeEventListener("resize",V),Nn===E&&(Nn=null),q())},O=y=>{let T=y.target;T&&(e.contains(T)||H?.contains(T)||E())},z=y=>{L&&y.key==="Escape"&&(y.preventDefault(),y.stopPropagation(),E())},V=()=>{if(!H)return;let y=e.querySelector(".ms-trigger");if(!y)return;let T=y.getBoundingClientRect(),C=Math.max(T.width,280),P=Math.min(C,window.innerWidth-20),D=Math.max(10,Math.min(T.left,window.innerWidth-P-10)),M=window.innerHeight-T.bottom-12,W=T.top-12,R=M<220&&W>M,Z=Math.max(160,Math.min(340,R?W:M));H.style.width=`${P}px`,H.style.left=`${D}px`,R?(H.style.top="auto",H.style.bottom=`${window.innerHeight-T.top+4}px`):(H.style.bottom="auto",H.style.top=`${T.bottom+4}px`);let ee=H.querySelector(".ms-list");ee&&(ee.style.maxHeight=`${Math.max(120,Z-92)}px`)},F=(y,T=!1)=>{i=y,u=T,T||(g=!1),E(),q(),A(),T&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},_=async()=>{let y=$();if(!(!y||f)){f=!0,q(),L&&h();try{let T=await t.transport.refreshAdapterModels(y);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[T.adapterName||y]:T.models||[]}),t.onModelsRefreshed?.(T.adapterName||y,T.models||[]),I(`已刷新 ${y} 模型列表（${(T.models||[]).length} 个）`)}catch(T){I(`刷新模型失败：${T.message}`)}finally{f=!1,q(),L&&h()}}},v=()=>{let y=B.trim().toLowerCase(),T=[];o&&(!y||r.toLowerCase().includes(y)||"默认".includes(y)||"留空".includes(y))&&T.push({type:"empty"});for(let C of j())(!y||C.displayName.toLowerCase().includes(y)||C.value.toLowerCase().includes(y)||C.description.toLowerCase().includes(y)||C.sourceLabel.toLowerCase().includes(y))&&T.push({type:"entry",entry:C});return T},h=()=>{if(!H)return;let y=H.querySelector(".ms-list");if(!y)return;let T=v();if(T.length===0){y.innerHTML=`<div class="ms-empty">未找到匹配「${s(B)}」的模型${d?"，可在下方手动输入自定义 ID":""}</div>`;return}let C={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},P=[],D=0,M=null;for(let W of T){if(W.type==="empty"){let G=!u&&i==="",ne=D===x;P.push(`
          <button type="button" class="ms-option${G?" is-selected":""}${ne?" is-highlighted":""}" data-ms-idx="${D}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${G?'<span class="ms-check">✓</span>':""}
          </button>
        `),D++;continue}let{entry:R}=W;R.group!==M&&(M=R.group,P.push(`<div class="ms-group-label">${s(C[R.group])}</div>`));let Z=!u&&i.toLowerCase()===R.value.toLowerCase(),ee=D===x,N=R.tierKey?`<span class="ms-tier-tag tier-badge-${R.tierKey}">${s(R.tierKey.toUpperCase())}</span>`:"";P.push(`
        <button type="button" class="ms-option${Z?" is-selected":""}${ee?" is-highlighted":""}" data-ms-idx="${D}" data-ms-val="${s(R.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${N}
              <span class="ms-option-name">${s(R.displayName)}</span>
              ${R.subtitle?`<span class="ms-option-id mono">${s(R.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(R.sourceLabel)}</span>
            </div>
            ${R.description?`<div class="ms-option-desc">${s(R.description)}</div>`:""}
          </div>
          ${Z?'<span class="ms-check">✓</span>':""}
        </button>
      `),D++}y.innerHTML=P.join(""),y.querySelectorAll("[data-ms-val]").forEach(W=>{W.onclick=()=>{F(W.dataset.msVal??"",!1)}})},S=()=>{if(L){E();return}Nn&&Nn!==E&&Nn(),Nn=E,L=!0,B="",x=-1;let y=k(),T=!!y?.capabilities?.supportsDynamicModelSync,C=$();H=document.createElement("div"),H.className="ms-dropdown",H.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(y?.displayName||C||"")} 模型名称或 ID..." />
        ${T?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(y?.displayName||C)} 重新拉取模型列表">${ye("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${d?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(H),h(),V(),q();let P=H.querySelector(".ms-search-input");P.oninput=()=>{B=P.value,x=0,h()},P.onkeydown=W=>{let R=v();if(W.key==="ArrowDown")W.preventDefault(),R.length>0&&(x=(x+1)%R.length,h(),H?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(W.key==="ArrowUp")W.preventDefault(),R.length>0&&(x=x<=0?R.length-1:x-1,h(),H?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(W.key==="Enter"){W.preventDefault();let Z=R[x>=0?x:0];Z?F(Z.type==="empty"?"":Z.entry.value,!1):d&&B.trim()&&F(B.trim(),!0)}};let D=H.querySelector(".ms-dropdown-refresh");D&&(D.onclick=()=>{_()});let M=H.querySelector(".ms-custom-trigger");M&&(M.onclick=()=>{let W=B.trim()||i;F(W,!0)}),window.setTimeout(()=>P.focus(),0),document.addEventListener("mousedown",O,!0),document.addEventListener("keydown",z,!0),window.addEventListener("resize",V)},q=()=>{let T=!!k()?.capabilities?.supportsDynamicModelSync,C=p(i),P="";u?P=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(i||"手动输入中...")}</span></span>`:i?C?P=`
        <span class="ms-trigger-text">
          ${C.tierKey?`<span class="ms-tier-tag tier-badge-${C.tierKey}">${s(C.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(C.displayName)}</span>
          ${C.subtitle?`<span class="ms-trigger-id mono">${s(C.subtitle)}</span>`:""}
        </span>
      `:P=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">自定义</span></span>`:P=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:m)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${L?" is-open":""}" aria-expanded="${L?"true":"false"}">
          ${P}
          <span class="ms-chevron">▾</span>
        </button>
        ${T?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${f?"disabled":""}>${ye("refresh",13)}</button>`:""}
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
    `;let D=e.querySelector(".ms-trigger");D.onclick=()=>S();let M=e.querySelector(".ms-refresh-btn");M&&(M.onclick=()=>{_()});let W=e.querySelector(".ms-custom-input");W&&(W.oninput=()=>{i=W.value.trim(),A()});let R=e.querySelector(".ms-save-custom-cb");R&&(R.onchange=()=>{g=R.checked,A()});let Z=e.querySelector(".ms-back-picker-btn");Z&&(Z.onclick=()=>{u=!1,g=!1,q(),S()})};return q(),{getValue:()=>i.trim(),isCustomValue:()=>u||!!i.trim()&&!w(i.trim()),shouldSaveCustom:()=>u&&g,setState(y){y.boardState!==void 0&&(n=y.boardState),y.adapterName!==void 0&&(a=y.adapterName),y.includeTierOptions!==void 0&&(c=y.includeTierOptions),y.allowEmpty!==void 0&&(o=y.allowEmpty),y.value!==void 0&&(i=y.value,u=!1,g=!1),q(),L&&h()},destroy(){E(),e.innerHTML=""}}}function Ra(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),c=document.getElementById("batchEditForm"),d=document.getElementById("bePriority"),l=document.getElementById("bePriorityHint"),m=document.getElementById("beMode"),u=document.getElementById("beWorkflowWrap"),g=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),L=document.getElementById("beClearWorkflow"),B=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),H=document.getElementById("beRequireWalkthrough"),$=document.getElementById("bePreset"),k=document.getElementById("beParentTask"),K=document.getElementById("beModelMode"),j=document.getElementById("beTierShortcutHost"),p=document.getElementById("beModelCustomWrap"),w=document.getElementById("beAdapter"),A=document.getElementById("beModelSelectorHost"),E=document.getElementById("beModelHint"),O=document.getElementById("beTagMode"),z=document.getElementById("beTagPickerWrap"),V=document.getElementById("beTagPicker"),F=document.getElementById("bePublishDraftsWrap"),_=document.getElementById("bePublishDrafts"),v=document.getElementById("bePublishDraftsLabel"),h=document.getElementById("beChangeSummary"),S=document.getElementById("submitBatchEditBtn"),q=null,y=[],T="keep",C=null,P=new Set,D=null,M=[],W=[],R=0,Z=()=>{let ae=N();return ae.length>0&&ae.every(re=>!!re.workflowRunId)},ee=async ae=>{try{let ue=N().some(Ne=>Ne.executionMode==="Workflow"||!!Ne.workflowId),te=m.value==="Workflow"||m.value===""&&ue;u.classList.toggle("hidden",!te);let $e=Z();if(m.disabled=$e,g.disabled=$e||L.checked,L.disabled=$e||m.value==="Workflow",m.value==="Workflow"&&(L.checked=!1),!te){f.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let be=++R,xe=ae!==void 0?ae||"":g.value;try{M=await rn(e,q?.activeRepositoryId)}catch{M=[]}if(be!==R)return;g.innerHTML=on(M,xe,"— 保持各工单原样 —"),g.value=xe;let Re=M.find(Ne=>Ne.canonicalRef===xe);if(f.textContent=Re?[Re.description,Re.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!xe||L.checked){W=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{W=await ln(e,xe)}catch{W=[]}if(be!==R)return;B.innerHTML=wn(W,{},$e,"be"),me()}catch{}},N=()=>y.filter(ae=>ae.status!=="Done"&&ae.status!=="Cancelled"),G=(ae,re)=>{let ue=ae?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",re)},ne=()=>{if(K.value=T,p.classList.toggle("hidden",T!=="custom"),G(K,T!=="keep"),q){let re=wt(q),ue=q.config?.defaultModel||"pro";T==="keep"?E.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":T==="default"?E.textContent=`将重置为跟随默认配置（当前：${re} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:T==="tier"&&C?E.textContent=`将绑定至用户级 ${C.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:E.textContent="将统一设为下方指定的具体运行环境与模型。"}$n(j,q,{adapterName:T==="custom"?w.value:"auto",model:T==="tier"?C||"":T==="custom"&&D?.getValue()||""},{onSelectTier:(re,ue)=>{T="tier",C=re,ue.isConfigured||I(`${re.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),ne(),me()},onOpenTierConfig:n?()=>n():void 0});let ae=j.querySelector(".tier-shortcut-bar");if(ae){let re=document.createElement("button");re.type="button",re.className=`btn btn-xs${T==="keep"?" btn-primary":""}`,re.textContent=T==="keep"?"✓ 保持原样":"保持原样",re.onclick=()=>{T="keep",C=null,ne(),me()},ae.prepend(re);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${T==="default"?" btn-primary":""}`,ue.textContent=T==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{T="default",C=null,ne(),me()},ae.appendChild(ue)}},J=(ae,re)=>{if(!q)return;let ue=q.modelsByAdapter?.[ae]||[],te=re||ue[0]?.modelId||"";D?D.setState({boardState:q,adapterName:ae,value:te}):D=Ot(A,{transport:e,boardState:q,adapterName:ae,value:te,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{me()}})},de=()=>{let ae=O.value;if(z.classList.toggle("hidden",!ae),G(O,!!ae),!ae||!q)return;let re=Zt(q.snapshot?.tags||[]);if(re.length===0){V.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}V.innerHTML=re.map(({tag:ue,depth:te})=>{let $e=P.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${te*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${$e} />
          <span class="color-dot" style="background:${s(ue.color)};"></span>
          <span>${s(ue.name)}</span>
        </label>
      `}).join(""),V.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let te=Number(ue.value);ue.checked?P.add(te):P.delete(te),me()}})},ve=()=>{let re={taskIds:N().map(be=>be.id)},ue=[],te=d.value.trim();if(te!==""&&(re.priority=Number(te),ue.push(`优先级 → P${te}`)),G(d,te!==""),m.value){re.executionMode=m.value;let be=m.value==="PlanOnly"?"仅制定方案":m.value==="Workflow"?"工作流编排":"自动开发";ue.push(`执行模式 → ${be}`)}if(G(m,!!m.value),L.checked&&!L.disabled)re.clearWorkflowId=!0,re.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(g.value&&!u.classList.contains("hidden")&&(re.workflowId=g.value,ue.push(`工作流 → ${g.value}`),!Z())){let be=kn(jt(B));be&&(re.workflowInputs=be,ue.push(`工作流参数 (${Object.keys(be).length} 项)`))}if(G(g,!!(g.value||L.checked)),x.value&&(re.autoMerge=x.value==="true",ue.push(`交付方式 → ${re.autoMerge?"验证合入主干":"仅保留分支"}`)),G(x,!!x.value),H.value&&(re.requireWalkthrough=H.value==="true",ue.push(`Walkthrough → ${re.requireWalkthrough?"必须提交":"不强制"}`)),G(H,!!H.value),T==="default")re.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(T==="tier"&&C)re.adapterName="auto",re.model=C,ue.push(`模型 → ${C.toUpperCase()} 档位`);else if(T==="custom"){let be=D?.getValue()?.trim()||"";w.value&&be&&(re.adapterName=w.value,re.model=be,ue.push(`模型 → ${w.value} / ${be}`))}$.value&&(re.verifyPreset=$.value,ue.push(`验证预设 → ${$.value}`)),G($,!!$.value),k.value==="__clear__"?(re.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):k.value&&(re.parentTaskId=Number(k.value),ue.push(`所属父工单 → #${k.value}`)),G(k,!!k.value);let $e=O.value;return $e==="replace"?(re.tagIds=[...P],ue.push(`标签覆盖 (${P.size} 项)`)):$e==="add"&&P.size>0?(re.addTagIds=[...P],ue.push(`追加标签 (+${P.size})`)):$e==="remove"&&P.size>0&&(re.removeTagIds=[...P],ue.push(`移除标签 (-${P.size})`)),_.checked&&!F.classList.contains("hidden")&&(re.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:re,labels:ue}},me=()=>{let ae=N(),{labels:re}=ve();if(ae.length===0){h.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",S.disabled=!0;return}if(re.length===0){h.textContent=`尚未改动任何字段（共 ${ae.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,S.disabled=!0;return}h.textContent=`将更新 ${ae.length} 条工单的 ${re.length} 项改动：${re.join(" · ")}（其余字段维持各工单原样）。`,S.disabled=!1};d.oninput=me,m.onchange=()=>{ee(),me()},g.onchange=()=>{ee(g.value),me()},L.onchange=()=>{ee(),me()},B.oninput=me,x.onchange=me,H.onchange=me,$.onchange=me,k.onchange=me,_.onchange=me,K.onchange=()=>{let ae=K.value;if(T=ae,ae==="tier"&&!C?C="pro":ae!=="tier"&&(C=null),ae==="custom"&&q){let re=w.value||wt(q),ue=q.modelsByAdapter?.[re]||[];J(re,D?.getValue()||ue[0]?.modelId||q.config?.defaultModel||"pro")}ne(),me()},w.onchange=()=>{let ae=w.value,re=D?.getValue()||"",ue=q?.modelsByAdapter?.[ae]||[],te=ue.some($e=>$e.modelId.toLowerCase()===re.toLowerCase());J(ae,te?re:ue[0]?.modelId||re),me()},O.onchange=()=>{de(),me()};let X=(ae,re)=>{q=ae,y=[...re],T="keep",C=null,P=new Set;let ue=N(),te=y.length-ue.length,$e=ue.filter(Oe=>Oe.status==="Draft").length,be=ue.filter(Oe=>!!Oe.workflowRunId).length;i.textContent=`批量编辑工单（已选 ${y.length} 条）`;let xe=y.slice(0,12).map(Oe=>`#${Oe.id}`).join("、");o.textContent=`${xe}${y.length>12?` 等共 ${y.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let Re=[];te>0&&Re.push(`包含 ${te} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),be>0&&Re.push(`其中 ${be} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),Re.length>0?(r.textContent=`提示：${Re.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),c.reset(),d.value="";let Ne=[...new Set(ue.map(Oe=>Oe.priority))];Ne.length===1?l.textContent=`当前一致：P${Ne[0]}（留空保持原样）`:Ne.length>1?l.textContent=`当前混合：P${Math.min(...Ne)} ~ P${Math.max(...Ne)}（留空保持各自原样）`:l.textContent="留空保持各工单原样",m.value="",g.innerHTML='<option value="">— 保持各工单原样 —</option>',g.value="",L.checked=!1,W=[],x.value="",H.value="",w.innerHTML=(ae.adapters||[]).map(Oe=>`<option value="${s(Oe.name)}">${s(Oe.displayName||Oe.name)} (${Oe.isAvailable?"就绪":"未连"})</option>`).join(""),w.value=wt(ae);let _e=[...new Set(["default",...ae.config?.verifyPresets||[],"skip"])];$.innerHTML=['<option value="">— 保持各工单原样 —</option>',..._e.map(Oe=>`<option value="${s(Oe)}">${Oe==="default"?"默认验证":Oe==="skip"?"跳过验证":s(Oe)}</option>`)].join(""),$.value="";let Pt=new Set(y.map(Oe=>Oe.id)),Rt=(ae.snapshot?.tasks||[]).filter(Oe=>!Oe.isArchived&&!Pt.has(Oe.id)&&Oe.status!=="Cancelled");k.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...Rt.map(Oe=>`<option value="${Oe.id}">#${Oe.id} [${s(xt[Oe.status]||Oe.status)}] ${s(Oe.title)}</option>`)].join(""),k.value="",O.value="",z.classList.add("hidden"),$e>0?(F.classList.remove("hidden"),_.checked=!1,v.textContent=`同时发布其中 ${$e} 条草稿工单进入调度`):(F.classList.add("hidden"),_.checked=!1),ne(),ee(""),me(),ze("batchEditModal")},ge=()=>{D?.destroy(),D=null,y=[],We("batchEditModal")};return Qe({id:"batchEditModal",onClose:ge}),document.getElementById("closeBatchEditModalBtn").onclick=ge,document.getElementById("cancelBatchEditBtn").onclick=ge,c.addEventListener("submit",ae=>{ae.preventDefault(),(async()=>{try{let{payload:re,labels:ue}=ve();if(re.taskIds.length===0){I("没有可编辑的未终结工单");return}if(ue.length===0){I("请至少修改一个字段后再保存");return}if(T==="custom"){let $e=!!D?.isCustomValue(),be=!!D?.shouldSaveCustom();$e&&be&&re.adapterName&&re.model&&await e.saveModel(re.adapterName,re.model,re.model,"批量编辑时保存的自定义模型")}S.disabled=!0,S.textContent="正在应用...";let te=await e.batchUpdateTasks(re);if(te.failedTasks&&te.failedTasks.length>0){let $e=te.failedTasks[0];I(`${te.message}（例如 #${$e.taskId}：${$e.error}）`)}else I(te.message||`已批量更新 ${te.updatedCount} 条工单`);ge(),await t(te.updatedCount>0)}catch(re){I(`批量修改失败：${re.message}`)}finally{S.disabled=!1,S.textContent="应用批量修改"}})()}),{open:X,refresh:ae=>{q=ae,a.classList.contains("hidden")||(D?.setState({boardState:ae}),ne())},close:ge}}function Ha(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function Da(e,t){if(e.length<=1)return{nodes:e.map(w=>({task:w,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(w.dependencyIds||[]).filter(A=>A!==w.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(w=>w.id)),a=new Map(e.map(w=>[w.id,w])),i=new Map,o=new Map,r=new Map,c=new Map,d=new Map;for(let w of e)i.set(w.id,[]),o.set(w.id,[]),r.set(w.id,[]),c.set(w.id,0),d.set(w.id,[]);let l=new Map,m=(w,A)=>{let E=l.get(w);if(E)return E;if(A.has(w))return new Set;A.add(w);let O=new Set,z=t?.get(w);if(z)for(let V of z.dependencyIds||[])if(n.has(V))O.add(V);else for(let F of m(V,A))O.add(F);return A.delete(w),l.set(w,O),O},u=!1;for(let w of e){let A=new Set,E=i.get(w.id),O=o.get(w.id),z=r.get(w.id);for(let V of w.dependencyIds||[])if(V!==w.id){if(n.has(V))E.includes(V)||E.push(V),A.add(V);else if(z.includes(V)||z.push(V),t){let F=m(V,new Set);for(let _ of F)_!==w.id&&!E.includes(_)&&!O.includes(_)&&(O.push(_),A.add(_))}}for(let V of A)u=!0,d.get(V).push(w.id),c.set(w.id,(c.get(w.id)||0)+1)}let g=new Map,f=[];for(let w of e)g.set(w.id,0),(c.get(w.id)||0)===0&&f.push(w);let L=()=>{f.sort((w,A)=>(g.get(w.id)||0)-(g.get(A.id)||0)||Ha(w,A))};L();let B=[];for(;f.length>0;){let w=f.shift();B.push(w.id);let A=g.get(w.id)||0,E=!1;for(let O of d.get(w.id)||[]){let z=Math.max(g.get(O)||0,A+1);g.set(O,z);let V=(c.get(O)||0)-1;c.set(O,V),V===0&&(f.push(a.get(O)),E=!0)}E&&L()}let x=new Set(B),H=B.reduce((w,A)=>Math.max(w,g.get(A)||0),0),$=e.filter(w=>!x.has(w.id)),k=$.length>0;k&&$.sort((w,A)=>(c.get(w.id)||0)-(c.get(A.id)||0)||Ha(w,A));let K=[];for(let w of B)K.push({task:a.get(w),waveIndex:g.get(w)||0,inSiblingDeps:i.get(w)||[],indirectSiblingDeps:o.get(w)||[],externalDeps:r.get(w)||[],inCycle:!1});let j=B.length>0?H+1:0;for(let w of $)K.push({task:w,waveIndex:j,inSiblingDeps:i.get(w.id)||[],indirectSiblingDeps:o.get(w.id)||[],externalDeps:r.get(w.id)||[],inCycle:!0});let p=K.length>0?Math.max(...K.map(w=>w.waveIndex))+1:0;return{nodes:K,waveCount:p,hasInternalDeps:u,hasCycle:k}}var Ar=25*1024*1024;function ss(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Na(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function Wa(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=Rr(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function Rr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function qn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(Wa(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Wa(a))}return t}function Hr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function as(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){I(`最多可附带 ${i} 个附件，已忽略超出部分`,{isError:!0});break}if(r.size<=0){I(`已跳过空文件：${r.name}`,{isError:!0});continue}if(r.size>Ar){I(`文件 ${r.name} 超过 25 MB 上限`,{isError:!0});continue}let c=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(c),o++}return a}function oa(e,t,n){if(!e||e.length===0)return"";let a=e.filter(l=>l.isImage),i=e.filter(l=>!l.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",c=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(l=>{let m=t.getCachedAttachmentPreviewUrl(l),u=m?`src="${s(m)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(l.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(l.id)}" title="点击放大预览 ${s(l.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(l.id)}" ${u} alt="${s(l.fileName)}" loading="lazy" />
                ${m?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(l.fileName)} (${ss(l.sizeBytes)})">${s(l.fileName)}</span>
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
            <span class="att-file-icon">${Na(l)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(l.fileName)}">${s(l.fileName)}</span>
              <span class="att-size">${ss(l.sizeBytes)} · ${s(l.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(l.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(l.id)}" title="下载文件">下载</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(l.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${c}${d}</div>`}function Ss(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Na(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${ss(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${ss(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Dr(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let c=n.getCachedAttachmentPreviewUrl(r);if(c){i.getAttribute("src")!==c&&(i.src=c),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(d=>{i.src=d,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=i.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="预览失败")}))})}function Un(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));Dr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attPreview||"");c&&(c.isImage?os(c,n):n.downloadAttachment(c).catch(d=>I(`下载失败：${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attCopyPath||"");c&&kt(c.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDownload||"");c&&n.downloadAttachment(c).catch(d=>I(`下载失败：${d.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDelete||"");c&&Promise.resolve(a.onDelete(c)).catch(d=>I(`删除失败：${d.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attRemovePending||"");c&&Promise.resolve(a.onRemovePending(c)).catch(d=>I(`移除失败：${d.message}`))}})}var Fa=!1;function os(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),c=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),l=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${ss(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let m=n||t.getCachedAttachmentPreviewUrl(e);m?i.src=m:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(g=>{i.src=g}).catch(g=>{I(`加载图片预览失败：${g.message}`)}));let u=()=>{We("imageLightbox")};Fa||(Fa=!0,Qe({id:"imageLightbox",onClose:u})),l&&(l.onclick=u),c&&(c.onclick=()=>kt(e.storagePath,"已复制图片本地路径")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(g=>I(`下载失败：${g.message}`))}),ze("imageLightbox")}function Sn(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=Hr(a.dataTransfer);i.length>0&&t(i)}}function Ts(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let c of e)c.status==="Done"?t++:c.status==="Cancelled"?n++:c.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function xs(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&r.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&r.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&r.push(`已撤销 ${e.cancelledCount}`);let c=r.join(" · "),d=i?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",l=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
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
  `}function Oa(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function qa(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ua(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function ja(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,c=t.find(l=>l.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&c>0&&e.currentStepStartedAtUtc){let l=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),m=Math.min(.95,Math.max(.08,l/c));return{pct:Math.min(97,Math.max(5,Math.round(i+o*m))),basePct:i,spanPct:o,currentStepEstMs:c}}let d=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:i,spanPct:o,currentStepEstMs:c}}function rs(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return ht(Math.max(0,(a-n)/1e3))}function Wr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",o=t.actualDurationMs?` ${rt(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${rt(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function Ms(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(m,u)=>`<span class="merge-stage-seg ${u+1<i?"is-done":u+1===i?"is-active":""}"></span>`).join(""),r=rs(e.startedAtUtc),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${rt(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",l=n&&n.status==="Running"?is(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(c)}">${s(r)}${s(c)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${d}
      </div>
      ${l}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${rt(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function is(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=Ua(e);if(e.status==="Running"){let o=ja(e),r=e.totalStepCount||e.plannedSteps?.length||0,c=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),d=r>0?`${c}/${r}`:"执行中",m=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,u=e.startedAtUtc||"",g=e.estimatedTotalMs||0,f=rs(u),L=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${rt(e.estimatedRemainingMs)}`:"",B=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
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
        ${!n&&e.plannedSteps?.length?Wr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${rt(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}排队 ${o}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(i)}排队 <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" · 合并可复用":"",r=rs(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function _a(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(c,d)=>`<span class="merge-stage-seg ${d+1<a?"is-done":d+1===a?"is-active":""}"></span>`).join(""),o=rs(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${rt(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${rt(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Va(e){if(!e)return"";let t=Ua(e),n=ja(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=rs(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",c=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,l=d?`
      <div class="test-step-list">
        ${d.map(u=>{let g=u.status==="Succeeded"?"is-pass":u.status==="Running"?"is-run":u.status==="Failed"?"is-fail":"is-pending",f=u.status==="Succeeded"?"✓":u.status==="Running"?"⟳":u.status==="Failed"?"✕":"○",L="";if(u.actualDurationMs)L=`${(u.actualDurationMs/1e3).toFixed(1)}s${u.exitCode!==null&&u.exitCode!==void 0&&u.exitCode!==0?` · exit=${u.exitCode}`:""}`;else if(u.status==="Running"){let B=u.estimatedDurationMs?` / 预计 ~${rt(u.estimatedDurationMs)}`:"";L=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(B)}">进行中${s(B)}</span>`}else u.estimatedDurationMs?L=`预计 ~${rt(u.estimatedDurationMs)}`:L=u.status==="Skipped"?"已跳过":"待执行";return`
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
      `:"",m=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${rt(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${rt(e.estimatedRemainingMs)}`:"";return`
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
  `}function Qt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"?t:"agent"}function jn(e){return e==="$escalate"||e==="$fail"}function Is(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"Skip":case"skip":return"跳过";default:return""}}function za(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Ka(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Ga(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],i=new Set(a.map($=>$.id)),o=new Set((e.exits||[]).map($=>$.trim()).filter(Boolean)),r=new Map,c=new Map;for(let $ of t){if(!$.stepId)continue;let k=$.stepId.split("/")[0];$.isWarning?c.set(k,(c.get(k)||0)+1):r.set(k,(r.get(k)||0)+1)}let d=[],l=[],m=0,u=($,k,K,j,p,w,A)=>{let E=(K||"").trim();if(!E)return;if(jn(E)){$.escapeBadges.push({label:j==="onMaxIterations"?`超限→${E}`:`${Is(j,p,A)||j}→${E}`,target:E,kind:E==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&o.has(E)&&!i.has(E)){$.escapeBadges.push({label:`出口:${E}`,target:E,kind:"max_iter"});return}if(j==="onMaxIterations"){$.escapeBadges.push({label:`超限→${E}`,target:E,kind:"max_iter"});return}if(!i.has(E))return;let{isHappy:O,isFail:z}=za(j,w);l.push({id:`e_${m++}_${k}_${E}`,from:k,to:E,kind:j,label:Is(j,p,A),branchName:p||null,exitName:A||null,isHappy:O,isFail:z,isLoopEdge:!1,maxIterations:$.maxIterations})};for(let $ of a){let k=Qt($.kind),K=($.mode||"").trim().toLowerCase(),j={id:$.id,label:$.title?.trim()||$.id,kind:k,isEntry:$.id===e.entry,isTerminal:k==="deliver",model:$.model||e.defaults?.model||null,workspace:$.workspace||e.defaults?.workspace||null,session:$.session||e.defaults?.session||null,skills:($.skills&&$.skills.length>0?$.skills:e.defaults?.skills)||[],exitCheckCount:Ka($),verifyMode:k==="verify"?$.verifyMode||K||"test_queue":null,deliverMode:k==="deliver"?$.deliverMode||K||"auto":null,publishMode:k==="publish"?$.publishMode||K||"push_branch":null,targetBranch:$.targetBranch||null,when:$.when||null,uses:$.uses||null,maxIterations:$.maxIterations??null,onMaxIterations:$.onMaxIterations||null,escapeBadges:[],danglingEdges:n[$.id]||[],errorCount:r.get($.id)||0,warningCount:c.get($.id)||0};if($.onMaxIterations&&u(j,$.id,$.onMaxIterations,"onMaxIterations"),k==="agent")u(j,$.id,$.next,"next");else if(k==="approval")u(j,$.id,$.onApprove,"onApprove"),u(j,$.id,$.onReject,"onReject");else if(k==="verify"||k==="publish")u(j,$.id,$.onPass,"onPass"),u(j,$.id,$.onFail,"onFail");else if(k==="decision")for(let p of $.branches||[])u(j,$.id,p.target,"decisionBranch",p.name,p.role);else if(k==="deliver")u(j,$.id,$.onMergeFail,"onMergeFail");else if(k==="subflow"){for(let[p,w]of Object.entries($.exits||{}))u(j,$.id,w,"subflowExit",null,p==="fail"?"fail":"pass",p);$.next&&Object.keys($.exits||{}).length===0&&u(j,$.id,$.next,"next")}d.push(j)}let g=new Map;for(let $ of l){let k=g.get($.from)||[];k.push($),g.set($.from,k)}for(let $ of g.values())$.sort((k,K)=>k.isHappy===K.isHappy?0:k.isHappy?-1:1);let f=new Set,L=new Set,B=[],x=new Map,H=$=>{f.add($),L.add($),B.push($);for(let k of g.get($)||[])if(L.has(k.to)){k.isLoopEdge=!0,k.isBoundedLoopEdge=!!k.maxIterations;let K=B.indexOf(k.to);if(K>=0){let j=new Set(B.slice(K));for(let p of j){let w=x.get(p)||new Set;for(let A of j)w.add(A);x.set(p,w)}}}else f.has(k.to)||H(k.to);B.pop(),L.delete($)};e.entry&&i.has(e.entry)&&H(e.entry);for(let $ of d)f.has($.id)||H($.id);return{entryId:e.entry||d[0]?.id||"",nodes:d,edges:l,subflowDomains:[],loopCycleMap:x}}function En(e,t,n=[]){let a=new Map;for(let g of t?.steps||[])a.set(g.id,g);let i=new Map;for(let g of e.subflowDomains||[])i.set(g.domainId,g);let o=new Map,r=new Map;for(let g of n)g.stepId&&(g.isWarning?r.set(g.stepId,(r.get(g.stepId)||0)+1):o.set(g.stepId,(o.get(g.stepId)||0)+1));let c=new Map,d=[];for(let g of e.nodes||[]){let f=a.get(g.id)||(g.localStepId?a.get(g.localStepId):void 0),L=Qt(g.kind),B=g.subflowDomainId?i.get(g.subflowDomainId):void 0,x={id:g.id,label:g.title||g.label||g.localStepId||g.id,kind:L,isEntry:g.isEntry||g.id===e.entryStepId,isTerminal:g.isTerminal||L==="deliver",model:f?.model||t?.defaults?.model||null,workspace:g.workspace||f?.workspace||null,session:g.session||f?.session||null,skills:f?.skills||[],exitCheckCount:Ka(f),verifyMode:g.verifyMode||null,deliverMode:g.deliverMode||null,publishMode:g.publishMode||null,targetBranch:f?.targetBranch||null,when:g.when||f?.when||null,maxIterations:g.maxIterations??null,onMaxIterations:g.onMaxIterations||null,subflowDomainId:g.subflowDomainId||null,subflowRef:B?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:o.get(g.id)||0,warningCount:r.get(g.id)||0};d.push(x),c.set(x.id,x)}let l=[],m=0;for(let g of e.edges||[]){let f=c.get(g.fromStepId);if(!f)continue;let L=(g.kind||"").toLowerCase();if(L==="onmaxiterations"||jn(g.toStepId)){let H=g.toStepId,$=L==="onmaxiterations"?`超限→${H}`:`${Is(g.kind,g.branchName,g.sourceSubflowExit)||g.kind}→${H}`;f.escapeBadges.some(k=>k.label===$)||f.escapeBadges.push({label:$,target:H,kind:H==="$escalate"?"escalate":H==="$fail"?"fail":"max_iter"});continue}if(!c.has(g.toStepId))continue;let{isHappy:B,isFail:x}=za(g.kind,g.decisionRole);l.push({id:`pe_${m++}_${g.fromStepId}_${g.toStepId}`,from:g.fromStepId,to:g.toStepId,kind:g.kind,label:Is(g.kind,g.branchName,g.sourceSubflowExit),branchName:g.branchName||null,exitName:g.sourceSubflowExit||null,isHappy:B,isFail:x,isLoopEdge:!!g.isLoopEdge,isBoundedLoopEdge:!!g.isBoundedLoopEdge,maxIterations:g.maxIterations??f.maxIterations})}let u=new Map;for(let g of e.loopBoundaries||[]){let f=new Set(g.cycleStepIds||[g.stepId]);for(let L of f){let B=u.get(L)||new Set;for(let x of f)B.add(x);u.set(L,B)}}return{entryId:e.entryStepId||d[0]?.id||"",nodes:d,edges:l,subflowDomains:e.subflowDomains||[],loopCycleMap:u}}function Fr(e){let t=76;return!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.uses||e.when)&&(t+=20),(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Qa(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,i=t==="TD"?42:34,o=36,r=36,c=e.nodes;if(c.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let d=e.edges.filter(R=>!R.isLoopEdge&&R.from!==R.to),l=e.edges.filter(R=>R.isLoopEdge||R.from===R.to),m=new Map,u=new Map;for(let R of c)m.set(R.id,[]),u.set(R.id,[]);for(let R of d)m.get(R.from)?.push(R),u.get(R.to)?.push(R);let g=new Map;for(let R of c)g.set(R.id,(u.get(R.id)||[]).length);let f=new Map,L=[];e.entryId&&g.get(e.entryId)===0&&(L.push(e.entryId),f.set(e.entryId,0));for(let R of c)R.id!==e.entryId&&(g.get(R.id)||0)===0&&(L.push(R.id),f.set(R.id,0));if(L.length===0){let R=e.entryId||c[0].id;L.push(R),f.set(R,0)}let B=new Set,x=0;for(;x<L.length;){let R=L[x++];if(B.has(R))continue;B.add(R);let Z=f.get(R)??0;for(let ee of m.get(R)||[]){let N=f.get(ee.to)??-1;Z+1>N&&f.set(ee.to,Z+1);let G=(g.get(ee.to)||1)-1;g.set(ee.to,G),G<=0&&!B.has(ee.to)&&L.push(ee.to)}}for(let R of c)if(!f.has(R.id)){let Z=(u.get(R.id)||[]).map(ee=>f.get(ee.from)).filter(ee=>ee!==void 0);f.set(R.id,Z.length>0?Math.max(...Z)+1:0)}let H=new Set,$=e.entryId||c[0].id;for(;$&&!H.has($);){H.add($);let R=m.get($)||[];$=(R.find(ee=>ee.isHappy)||R[0])?.to}let k=Math.max(0,...f.values()),K=Array.from({length:k+1},()=>[]);for(let R of c)K[f.get(R.id)??0].push(R);let j=new Map;for(let R=0;R<=k;R++){let Z=K[R];Z.sort((ee,N)=>{let G=H.has(ee.id)?0:1,ne=H.has(N.id)?0:1;if(G!==ne)return G-ne;let J=ve=>{let me=(u.get(ve)||[]).map(X=>j.get(X.from)).filter(X=>X!==void 0);return me.length?me.reduce((X,ge)=>X+ge,0)/me.length:99},de=J(ee.id)-J(N.id);return Math.abs(de)>.01?de:ee.id.localeCompare(N.id)}),Z.forEach((ee,N)=>j.set(ee.id,N))}let p=new Map;for(let R of c)p.set(R.id,Fr(R));let w=K.map(R=>R.reduce((Z,ee)=>Math.max(Z,t==="TD"?p.get(ee.id)||88:n),88)),A=[],E=t==="TD"?r:o;for(let R=0;R<=k;R++)A.push(E),E+=w[R]+a;let O=Math.max(1,...K.map(R=>R.length)),z=Array.from({length:O},()=>t==="TD"?n:96);if(t==="LR")for(let R of c){let Z=j.get(R.id)||0;z[Z]=Math.max(z[Z],p.get(R.id)||92)}let V=[],F=t==="TD"?o:r;for(let R=0;R<O;R++)V.push(F),F+=z[R]+i;let _=[],v=new Map;for(let R of c){let Z=f.get(R.id)??0,ee=j.get(R.id)??0,N=p.get(R.id)||88,G=t==="TD"?V[ee]:A[Z],ne=t==="TD"?A[Z]:V[ee],J={...R,x:G,y:ne,w:n,h:N,layer:Z,lane:ee};_.push(J),v.set(J.id,J)}let h=[];for(let R of e.subflowDomains){let Z=R.stepIds.map(J=>v.get(J)).filter(J=>!!J);if(Z.length===0)continue;let ee=Math.min(...Z.map(J=>J.x))-14,N=Math.min(...Z.map(J=>J.y))-26,G=Math.max(...Z.map(J=>J.x+J.w))+14,ne=Math.max(...Z.map(J=>J.y+J.h))+14;h.push({domainId:R.domainId,subflowRef:R.subflowRef,x:ee,y:N,w:G-ee,h:ne-N})}let S=[],q=new Map;for(let R of d){let Z=q.get(R.from)||[];Z.push(R),q.set(R.from,Z)}for(let R of d){let Z=v.get(R.from),ee=v.get(R.to);if(!Z||!ee)continue;let N=q.get(R.from)||[R],G=N.indexOf(R),ne=N.length>1?(G-(N.length-1)/2)*20:0;if(t==="TD"){let J=Z.x+Z.w/2+ne,de=Z.y+Z.h,ve=ee.x+ee.w/2,me=ee.y,X=Math.max(28,Math.abs(me-de)*.48),ge=`M ${J} ${de} C ${J} ${de+X}, ${ve} ${me-X}, ${ve} ${me}`;S.push({...R,path:ge,labelX:(J+ve)/2+(Math.abs(J-ve)<12?0:ve>J?8:-8),labelY:(de+me)/2})}else{let J=Z.x+Z.w,de=Z.y+Z.h/2+ne*.7,ve=ee.x,me=ee.y+ee.h/2,X=Math.max(28,Math.abs(ve-J)*.48),ge=`M ${J} ${de} C ${J+X} ${de}, ${ve-X} ${me}, ${ve} ${me}`;S.push({...R,path:ge,labelX:(J+ve)/2,labelY:(de+me)/2-8})}}let y=Math.max(..._.map(R=>R.x+R.w)),T=Math.max(..._.map(R=>R.y+R.h)),C=[],P=[...l].sort((R,Z)=>{let ee=v.get(R.from),N=v.get(R.to),G=v.get(Z.from),ne=v.get(Z.to),J=ee&&N?Math.abs(ee.layer-N.layer):0,de=G&&ne?Math.abs(G.layer-ne.layer):0;return J-de}),D=t==="TD"?y:T;for(let R of P){let Z=v.get(R.from),ee=v.get(R.to);if(!Z||!ee)continue;let N=Math.min(Z.layer,ee.layer),G=Math.max(Z.layer,ee.layer),ne=0;for(;ne<C.length&&C[ne].some(([de,ve])=>!(G<de||N>ve));)ne++;if(C[ne]||(C[ne]=[]),C[ne].push([N,G]),t==="TD"){let J=y+36+ne*34;D=Math.max(D,J+34);let de=Z.x+Z.w,ve=Z.y+Z.h*.62,me=ee.x+ee.w,X=ee.y+ee.h*.36,ge=X<ve?-1:1,Y=Math.min(12,Math.abs(X-ve)/2),ae=ve===X?`M ${de} ${ve} C ${J} ${ve-28}, ${J} ${X+28}, ${me} ${X}`:`M ${de} ${ve} L ${J-Y} ${ve} Q ${J} ${ve} ${J} ${ve+ge*Y} L ${J} ${X-ge*Y} Q ${J} ${X} ${J-Y} ${X} L ${me} ${X}`;S.push({...R,path:ae,labelX:J,labelY:(ve+X)/2,loopTrack:ne})}else{let J=T+34+ne*30;D=Math.max(D,J+26);let de=Z.x+Z.w*.62,ve=Z.y+Z.h,me=ee.x+ee.w*.36,X=ee.y+ee.h,ge=me<de?-1:1,Y=Math.min(12,Math.abs(me-de)/2),ae=de===me?`M ${de} ${ve} C ${de-28} ${J}, ${me+28} ${J}, ${me} ${X}`:`M ${de} ${ve} L ${de} ${J-Y} Q ${de} ${J} ${de+ge*Y} ${J} L ${me-ge*Y} ${J} Q ${me} ${J} ${me} ${J-Y} L ${me} ${X}`;S.push({...R,path:ae,labelX:(de+me)/2,labelY:J-4,loopTrack:ne})}}let M=Math.max(360,(t==="TD"?D:y)+o+20),W=Math.max(240,(t==="TD"?T:D)+r+20);return{direction:t,width:M,height:W,nodes:_,edges:S,subflowBoxes:h,nodeMap:v,loopCycleMap:e.loopCycleMap}}var Ps={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Nr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function Or(e){if(!e)return"";let t=Pn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function Ya(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function qr(e,t){let n=t.executions.filter(B=>B.stepId===e.id),a=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),r=a?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?r="WaitingApproval":o&&i?.status==="WaitingVerify"?(!a||a.status==="Pending"||a.status==="Running"||a.status==="WaitingVerify")&&(r="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!a||a.status==="Pending"||a.status==="Running"||a.status==="WaitingMerge")&&(r="WaitingMerge"):o&&i?.status==="Running"&&(!a||a.status==="Pending"||a.status==="Running")&&(r="Running");let c="rt-pending",d="○",l="待执行";r==="Completed"||r==="Done"?(c="rt-done",d="✓",l="已完成"):r==="Running"?(c="rt-running",d="●",l="执行中"):r==="WaitingVerify"?(c="rt-running",d="🧪",l="验证中"):r==="WaitingMerge"?(c="rt-running",d="🔀",l="合入中"):r==="WaitingApproval"?(c="rt-approval",d="⏳",l="待审批"):r==="Skipped"?(c="rt-skipped",d="↷",l="已跳过"):r==="Failed"||r==="Escalated"?(c="rt-failed",d="✕",l=r==="Escalated"?"已升级":"失败"):r==="Cancelled"&&(c="rt-cancelled",d="⊘",l="已中止");let m=0;if(i?.loopDomainIterations)for(let[B,x]of Object.entries(i.loopDomainIterations))(B===e.id||B.endsWith(`::${e.id}`))&&(m=Math.max(m,x));let u=i?.stepGlobalAttempts?.[e.id]||n.length,g="";e.maxIterations&&(m>0||u>1)?g=`↺ ${Math.max(m,u)}/${e.maxIterations}`:u>1&&(g=`↺ ×${u}`);let f=[];if(a?.startedAtUtc){let B=new Date(a.startedAtUtc).getTime(),x=a.endedAtUtc?new Date(a.endedAtUtc).getTime():Date.now(),H=Math.max(0,(x-B)/1e3);Number.isFinite(H)&&f.push(ht(H))}let L=n.reduce((B,x)=>B+(x.inputTokens||0)+(x.outputTokens||0),0);return L>0&&f.push(`${Ya(L)} tok`),{statusCls:c,statusIcon:d,statusLabel:l,loopText:g,telemetryText:f.join(" · "),isCurrent:o}}function _n(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",i=!!t.readOnly,o="pan",r=null,c=new Set,d=null,l=null,m=!!t.initialViewport,u=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let g=e.querySelector(".wf-dag-stage"),f=e.querySelector(".wf-canvas-world"),L=e.querySelector(".wf-svg-layer"),B=e.querySelector(".wf-html-layer"),x=e.querySelector(".wf-marquee-box"),H=e.querySelector(".wf-edge-floating-bar"),$=e.querySelector(".wf-runtime-step-detail"),k=null,K={x:0,y:0},j={tx:0,ty:0},p=null,w=null,A=!1,E=()=>{f.style.transform=`translate3d(${u.tx.toFixed(1)}px, ${u.ty.toFixed(1)}px, 0) scale(${u.scale.toFixed(3)})`,t.onViewportChange?.({...u})},O=(M,W)=>{let R=g.getBoundingClientRect();return{x:(M-R.left-u.tx)/u.scale,y:(W-R.top-u.ty)/u.scale}},z=()=>{if(!r||r.nodes.length===0)return;let M=g.getBoundingClientRect(),W=Math.max(240,M.width||g.clientWidth||640),R=Math.max(180,M.height||g.clientHeight||360),Z=24,ee=(W-Z*2)/Math.max(1,r.width),N=(R-Z*2)/Math.max(1,r.height),G=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(ee,N)));u={scale:G,tx:Math.max(Z,(W-r.width*G)/2),ty:Math.max(Z,(R-r.height*G)/2)},m=!0,E()},V=(M,W)=>{let R=g.getBoundingClientRect(),Z=W?W.x-R.left:R.width/2,ee=W?W.y-R.top:R.height/2,N=u.scale,G=Math.max(.25,Math.min(2.2,N*M)),ne=G/N;u={scale:G,tx:Z-(Z-u.tx)*ne,ty:ee-(ee-u.ty)*ne},E()},F=M=>{if(!r||M.length===0)return;let W=M.map(de=>r.nodeMap.get(de)).filter(de=>!!de);if(W.length===0)return;let R=Math.min(...W.map(de=>de.x)),Z=Math.min(...W.map(de=>de.y)),ee=Math.max(...W.map(de=>de.x+de.w)),N=Math.max(...W.map(de=>de.y+de.h)),G=(R+ee)/2,ne=(Z+N)/2,J=g.getBoundingClientRect();u.tx=J.width/2-G*u.scale,u.ty=J.height/2-ne*u.scale,E()},_=()=>{let M=d&&r&&r.edges.find(W=>W.id===d)||null;v(M),t.onSelectionChange?.([...c],M),t.mode==="runtime"&&q()},v=M=>{if(!M||t.mode!=="studio"||i||!t.onDeleteEdge){H.classList.add("hidden"),H.innerHTML="";return}H.classList.remove("hidden"),H.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(M.from)} → ${s(M.to)} (${s(M.label||M.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,H.querySelector(`#${n}_delEdge`)?.addEventListener("click",W=>{W.stopPropagation(),t.onDeleteEdge?.(M)})},h=()=>{if(!r)return;let M=B.querySelectorAll(".wf-node-card"),W=L.querySelectorAll("g[data-edge-id]");if(!w){M.forEach(N=>{N.classList.remove("is-related","is-dimmed","is-loop-member")}),W.forEach(N=>{N.classList.remove("is-related","is-dimmed")});return}let R=new Set([w]),Z=r.loopCycleMap.get(w)||new Set;for(let N of Z)R.add(N);let ee=new Set;for(let N of r.edges)(N.from===w||N.to===w||Z.has(N.from)&&Z.has(N.to))&&(ee.add(N.id),R.add(N.from),R.add(N.to));M.forEach(N=>{let G=N.dataset.stepId||"";N.classList.toggle("is-related",R.has(G)),N.classList.toggle("is-loop-member",Z.has(G)&&G!==w),N.classList.toggle("is-dimmed",!R.has(G))}),W.forEach(N=>{let G=N.dataset.edgeId||"";N.classList.toggle("is-related",ee.has(G)),N.classList.toggle("is-dimmed",!ee.has(G))})},S=()=>{B.querySelectorAll(".wf-node-card").forEach(M=>{M.classList.toggle("is-selected",c.has(M.dataset.stepId||""))}),L.querySelectorAll("g[data-edge-id]").forEach(M=>{M.classList.toggle("is-selected",M.dataset.edgeId===d)})},q=()=>{if(!$||t.mode!=="runtime")return;let M=[...c][0];if(!M||!r||!l){$.classList.add("hidden"),$.innerHTML="";return}let W=r.nodeMap.get(M);if(!W){$.classList.add("hidden");return}let R=l.executions.filter(ne=>ne.stepId===M).slice().reverse(),Z=l.currentPrompt?.stepId===M&&!l.run?.isTerminal,ee=Ps[W.kind]||Ps.agent,N=R.length>0?R.map(ne=>{let J=ne.startedAtUtc?ht(Math.max(0,((ne.endedAtUtc?new Date(ne.endedAtUtc).getTime():Date.now())-new Date(ne.startedAtUtc).getTime())/1e3)):"-",de=(ne.inputTokens||0)+(ne.outputTokens||0);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                <span class="tag">#${ne.globalAttempt}${ne.loopIteration>0?` / 环#${ne.loopIteration}`:""}</span>
                <span class="tag">${s(ne.status)}</span>
                ${ne.model?`<span class="tag mono">${s(ne.model)}</span>`:""}
                ${ne.verdict?`<span class="tag tag-plan">结论: ${s(ne.verdict)}</span>`:""}
                ${ne.nextStepId?`<span class="tag">→ ${s(ne.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(J)}${de>0?` · ${Ya(de)} tok`:""} · ${s(Xe(ne.startedAtUtc))}</span>
              </div>
              ${ne.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${s(ne.artifactPath)}">${s(ne.artifactPath)}</button>
                </div>
              `:""}
              ${ne.summary?`<div class="wf-rt-note">${s(ne.summary)}</div>`:""}
              ${ne.error?`<div class="wf-rt-note is-err">${s(ne.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',G=Z&&(l.currentPrompt?.fullPrompt||l.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(l.currentPrompt.fullPrompt||l.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";$.classList.remove("hidden"),$.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${ee.icon}</span>
          <strong>${s(W.label)}</strong>
          <code class="text-muted">${s(W.id)}</code>
          <span class="tag">${s(ee.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${N}</div>
      ${G}
    `,$.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{c.clear(),S(),$.classList.add("hidden")}),$.querySelectorAll("[data-open-artifact]").forEach(ne=>{ne.onclick=()=>{let J=ne.dataset.openArtifact||"";J&&(l?.onOpenArtifact?l.onOpenArtifact(J):kt(J,"已复制产物路径"))}})},y=M=>{r=Qa(M,a),L.setAttribute("width",String(r.width)),L.setAttribute("height",String(r.height)),L.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`),f.style.width=`${r.width}px`,f.style.height=`${r.height}px`;let W=l?.run&&!l.run.isTerminal?l.run.currentStepId:null,R=l?.executions[l.executions.length-1],Z=r.subflowBoxes.map(N=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${N.x}" y="${N.y}" width="${N.w}" height="${N.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${N.x+10}" y="${N.y+16}">⧉ ${s(N.domainId)} (${s(N.subflowRef)})</text>
      </g>
    `).join(""),ee=r.edges.map(N=>{let G=N.id===d,ne=!!(W&&(N.to===W&&R?.stepId===N.from||N.from===W)),J=N.isLoopEdge?`${n}_arr_loop`:N.isFail?`${n}_arr_fail`:N.isHappy?`${n}_arr_happy`:`${n}_arr_def`,de=["wf-edge-group",N.isLoopEdge?"is-loop":"",N.isFail?"is-fail":"",N.isHappy?"is-happy":"",G?"is-selected":"",ne?"is-runtime-active":""].filter(Boolean).join(" "),ve=N.isLoopEdge&&N.maxIterations?`${N.label||"回环"} ≤${N.maxIterations}`:N.label,me=ve?Math.max(32,ve.length*10+14):0,X=ve?`<g class="wf-edge-label-g" transform="translate(${N.labelX.toFixed(1)}, ${N.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-me/2).toFixed(1)}" y="-9" width="${me}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(ve)}</text>
           </g>`:"";return`
        <g class="${de}" data-edge-id="${s(N.id)}">
          <path class="wf-edge-path" d="${N.path}" marker-end="url(#${J})"></path>
          <path class="wf-edge-hit" d="${N.path}"></path>
          ${X}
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
      ${Z}
      ${ee}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,B.innerHTML=r.nodes.map(N=>{let G=Ps[N.kind]||Ps.agent,ne=c.has(N.id),J=l?qr(N,l):null,de=[];if(N.kind==="agent"&&N.model&&de.push(Or(N.model)),N.skills&&N.skills.length>0){let ge=N.skills.slice(0,2).map(Y=>Y.replace(/^(repo|global|user|builtin):/i,""));for(let Y of ge)de.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(Y)}">${s(Y)}</span>`);N.skills.length>2&&de.push(`<span class="wf-chip wf-chip-skill">+${N.skills.length-2}</span>`)}N.exitCheckCount&&N.exitCheckCount>0&&de.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${N.exitCheckCount}</span>`),N.verifyMode&&de.push(`<span class="wf-chip">${s(N.verifyMode)}</span>`),N.publishMode&&de.push(`<span class="wf-chip wf-chip-branch">${s(N.publishMode)}</span>`),N.deliverMode&&de.push(`<span class="wf-chip wf-chip-branch">${s(N.deliverMode)}</span>`),N.targetBranch&&de.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(N.targetBranch)}</span>`),N.uses&&de.push(`<span class="wf-chip wf-chip-subflow" title="${s(N.uses)}">uses:${s(N.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),N.when&&de.push(`<span class="wf-chip" title="when: ${s(N.when)}">when</span>`),N.maxIterations&&!J?.loopText&&de.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${N.maxIterations}</span>`),J?.loopText&&de.push(`<span class="wf-chip wf-chip-loop">${s(J.loopText)}</span>`),J?.telemetryText&&de.push(`<span class="wf-chip wf-chip-tel">${s(J.telemetryText)}</span>`);let ve=[];for(let ge of N.escapeBadges)ve.push(`<span class="wf-esc-badge is-${ge.kind}" title="${s(ge.label)}">⚡ ${s(ge.label)}</span>`);for(let ge of N.danglingEdges)ve.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(ge.originalTarget)})</span>`);let me=t.mode==="studio"&&!i?`<div class="wf-node-ports">
             ${Nr(N.kind).map(ge=>`<button type="button" class="wf-port ${ge.cls}" data-port-from="${s(N.id)}" data-port-kind="${s(ge.portKind)}" title="拖拽连线：${s(ge.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",G.cls,ne?"is-selected":"",N.isEntry?"is-entry":"",N.errorCount>0?"has-error":"",J?J.statusCls:"",J?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(N.id)}" style="left:${N.x}px;top:${N.y}px;width:${N.w}px;min-height:${N.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${J?J.statusIcon:G.icon}</span>
            <span class="wf-node-title" title="${s(N.label)}">${s(N.label)}</span>
            ${N.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${N.errorCount>0?`<span class="wf-node-err-dot" title="${N.errorCount} 个校验错误">!${N.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(N.id)} <span class="wf-node-kind-lbl">· ${s(G.label)}</span></div>
          ${de.length>0?`<div class="wf-node-chips">${de.join("")}</div>`:""}
          ${ve.length>0?`<div class="wf-node-alerts">${ve.join("")}</div>`:""}
          ${me}
        </div>
      `}).join(""),B.querySelectorAll(".wf-node-card").forEach(N=>{let G=N.dataset.stepId||"";N.addEventListener("mouseenter",()=>{w=G,h()}),N.addEventListener("mouseleave",()=>{w===G&&(w=null,h())}),N.addEventListener("click",ne=>{ne.stopPropagation(),d=null,t.mode==="studio"&&(ne.shiftKey||ne.ctrlKey||ne.metaKey)?c.has(G)?c.delete(G):c.add(G):c=new Set([G]),S(),_()}),N.addEventListener("dblclick",ne=>{ne.stopPropagation(),t.onNodeDoubleClick?.(G)})}),B.querySelectorAll(".wf-port").forEach(N=>{N.addEventListener("pointerdown",G=>{G.stopPropagation(),G.preventDefault();let ne=N.dataset.portFrom||"",J=N.dataset.portKind||"next",de=O(G.clientX,G.clientY);k="connect",p={stepId:ne,portKind:J,x:de.x,y:de.y},g.classList.add("is-connecting")})}),L.querySelectorAll("g[data-edge-id]").forEach(N=>{N.addEventListener("click",G=>{G.stopPropagation();let ne=N.dataset.edgeId||null;c.clear(),d=d===ne?null:ne,S(),_()})}),E(),t.mode==="runtime"&&q()},T=M=>{M.preventDefault();let W=M.deltaY<0?1.12:1/1.12;V(W,{x:M.clientX,y:M.clientY})},C=M=>{if(M.button!==0&&M.button!==1)return;let W=M.target;if(!(W?.closest(".wf-node-card")||W?.closest(".wf-runtime-mini-controls")||W?.closest(".wf-edge-floating-bar")))if(K={x:M.clientX,y:M.clientY},t.mode==="studio"&&(M.shiftKey||o==="select")&&M.button===0){k="marquee",x.classList.remove("hidden");let R=g.getBoundingClientRect();x.style.left=`${M.clientX-R.left}px`,x.style.top=`${M.clientY-R.top}px`,x.style.width="0px",x.style.height="0px"}else k="pan",j={tx:u.tx,ty:u.ty},g.classList.add("is-panning")},P=M=>{if(!(!k||A)){if(k==="pan")u.tx=j.tx+(M.clientX-K.x),u.ty=j.ty+(M.clientY-K.y),E();else if(k==="marquee"){let W=g.getBoundingClientRect(),R=Math.min(K.x,M.clientX)-W.left,Z=Math.min(K.y,M.clientY)-W.top,ee=Math.abs(M.clientX-K.x),N=Math.abs(M.clientY-K.y);x.style.left=`${R}px`,x.style.top=`${Z}px`,x.style.width=`${ee}px`,x.style.height=`${N}px`}else if(k==="connect"&&p){let W=O(M.clientX,M.clientY),R=L.querySelector(`#${n}_draftPath`);if(R){R.classList.remove("hidden");let Z=p.x,ee=p.y,N=(W.x-Z)*.45,G=(W.y-ee)*.45,ne=a==="TD"?`M ${Z} ${ee} C ${Z} ${ee+G}, ${W.x} ${W.y-G}, ${W.x} ${W.y}`:`M ${Z} ${ee} C ${Z+N} ${ee}, ${W.x-N} ${W.y}, ${W.x} ${W.y}`;R.setAttribute("d",ne)}}}},D=M=>{if(!k||A)return;let W=k;if(k=null,g.classList.remove("is-panning","is-connecting"),W==="pan")Math.hypot(M.clientX-K.x,M.clientY-K.y)<5&&(c.size>0||d)&&(c.clear(),d=null,S(),_());else if(W==="marquee"){if(x.classList.add("hidden"),r){let R=O(Math.min(K.x,M.clientX),Math.min(K.y,M.clientY)),Z=O(Math.max(K.x,M.clientX),Math.max(K.y,M.clientY)),ee=M.shiftKey?new Set(c):new Set;for(let N of r.nodes)N.x<Z.x&&N.x+N.w>R.x&&N.y<Z.y&&N.y+N.h>R.y&&ee.add(N.id);c=ee,d=null,S(),_()}}else if(W==="connect"&&p){let R=L.querySelector(`#${n}_draftPath`);R&&R.classList.add("hidden");let ee=document.elementFromPoint(M.clientX,M.clientY)?.closest(".wf-node-card")?.dataset.stepId;ee&&ee!==p.stepId&&t.onConnectPort?.(p.stepId,p.portKind,ee),p=null}};return g.addEventListener("wheel",T,{passive:!1}),g.addEventListener("pointerdown",C),window.addEventListener("pointermove",P),window.addEventListener("pointerup",D),e.querySelectorAll("[data-rt-act]").forEach(M=>{M.onclick=W=>{W.stopPropagation();let R=M.dataset.rtAct;R==="fit"?z():R==="zoomIn"?V(1.18):R==="zoomOut"&&V(1/1.18)}}),{render(M,W={}){W.direction&&(a=W.direction),W.readOnly!==void 0&&(i=W.readOnly),W.selectedStepIds!==void 0&&(c=new Set(W.selectedStepIds)),W.selectedEdgeId!==void 0&&(d=W.selectedEdgeId),W.runtimeOverlay!==void 0&&(l=W.runtimeOverlay),y(M),W.fitIfFirst&&!m&&window.requestAnimationFrame(()=>{A||z()})},setInteractionTool(M){o=M,g.classList.toggle("is-select-tool",M==="select")},fitToView:z,zoomBy(M){V(M)},centerOnNodes:F,getViewport(){return{...u}},setViewport(M){u={...M},m=!0,E()},getLayout(){return r},destroy(){A=!0,g.removeEventListener("wheel",T),g.removeEventListener("pointerdown",C),window.removeEventListener("pointermove",P),window.removeEventListener("pointerup",D)}}}var Tn=null,Bs=new Map,ds=new Set,Vn=new Map,pn=0,Yt=new Map,ms=new Map,Cs=new Map,mn=new Map,fn=new Map,un=new Set,ls=new Map,Ls=new Map,cs=null,Es="graph";function As(){cs&&(cs.destroy(),cs=null)}function Bn(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function us(e){let t=`${e}:`;for(let a of[...mn.keys()])(a===e||a.startsWith(t))&&mn.delete(a);for(let a of[...fn.keys()])(a===e||a.startsWith(t))&&fn.delete(a);let n=Yt.get(e);n&&n.pendingApproval&&Yt.set(e,{...n,pendingApproval:null})}function Xa(){Tn=null,pn=0,As()}function Za(){Bs.clear(),ds.clear(),Vn.clear(),Yt.clear(),ms.clear(),Cs.clear(),mn.clear(),fn.clear(),ls.clear(),Ls.clear()}function eo(){if(Tn===null)return!1;if(pn>0)return!0;let e=Vn.get(Tn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function to(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:i,sessionOpenHint:o}=e,r=i.task,c=document.getElementById("detailBody"),d=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",l=r.status==="Waiting"&&r.waitKind==="UserPaused",m=document.getElementById("detailId");m.textContent=`#${r.id}`,m.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||d?"task-key-warn":""}`,m.onclick=()=>kt(`#${r.id}`,"已复制工单编号");let u=document.getElementById("detailStatus");u.textContent=ws(r.status,r.waitKind),u.className=`status-badge st-${l?"UserPaused":r.status}`,document.getElementById("detailTitle").textContent=r.title;let g=Tn===r.id&&!!c.querySelector("#detailSlotTop");if(!g){As(),Tn=r.id,c.innerHTML=`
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
    `;let H=Bs.get(r.id);if(H){let $=document.getElementById("commitInspectArea");if($)try{$.innerHTML=no(H)}catch{Bs.delete(r.id)}}try{_r(r.id,t,n)}catch($){throw Tn=null,$}}let f=c.scrollTop,L=document.getElementById("detailMsgList"),B=L.scrollTop;try{ra(e,t,n,a,o)}catch(H){throw g||(Tn=null),H}c.scrollTop=f,L.scrollTop=B,document.getElementById("detailDrawer").classList.contains("hidden")&&ze("detailDrawer")}function ra(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:c,collabWaiterConnected:d,mergeWaiterConnected:l,pendingMergeRetry:m,isStaleSession:u,sessionActivity:g}=e,f=o.task,L=Array.isArray(o.subtasks)?o.subtasks:[],B=Array.isArray(o.prerequisites)?o.prerequisites:[],x=Array.isArray(o.dependents)?o.dependents:[],H=Array.isArray(o.events)?o.events:[],$=Array.isArray(o.messages)?o.messages:[],k=Array.isArray(o.tags)?o.tags:[],K=Array.isArray(o.stageSpans)?o.stageSpans:[],j=Array.isArray(o.attachments)?o.attachments:[],p=Array.isArray(o.workspaceFiles)?o.workspaceFiles:[],w=Array.isArray(a.schedules)?a.schedules:[],A=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),E=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",O=f.status==="Waiting"&&f.waitKind==="UserPaused",z=f.workflowRunId?Yt.get(f.workflowRunId):void 0,V=Array.isArray(z?.executions)?z.executions:[],_=(V.find(ie=>ie.stepId===z?.run?.currentStepId)||V[V.length-1])?.stepKind,v=A&&(z?.run?.status==="WaitingVerify"||g?.kind==="WaitingTest"||_==="Verify"),h=A&&(E||v||z?.run?.status==="WaitingApproval"||_==="Deliver"||_==="Approval"||f.status==="Running"&&!f.sessionId),S=h||O?void 0:r,q=h||O?!1:u,y=(h||O)&&g&&(g.kind==="SuspectedStale"||g.kind==="SessionNotFound")?void 0:g,T=[];if(["Done","Cancelled"].includes(f.status)||T.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),f.status==="Draft"&&T.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),f.status==="Queued"){let ie=B.filter(Ht=>Ht.status!=="Done"&&Ht.status!=="Cancelled"),gt=ie.length>0,_t=!!a.hibernateActive,Ft=_t?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":gt?`前置依赖 ${ie.map(Ht=>`#${Ht.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";T.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${gt||_t?"disabled":""} title="${s(Ft)}">▶ 立即开始执行</button>`)}f.status==="Waiting"&&!E&&!O&&T.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!A&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&T.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!A&&f.status==="PlanReady"&&T.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!A&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&T.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!A&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&T.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let C=!h&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,P=S==="NotFound";if(!h&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&(q||C||P)&&T.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),f.status==="Failed"||f.status==="Cancelled")if(A&&f.workflowRunId){let ie=Ls.get(f.id)||"ResumeFailedStep";T.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${ie==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${ie==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else T.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');A&&!["Done","Cancelled"].includes(f.status)&&T.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),T.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),T.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let M=L.length>0;f.isArchived?(T.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),M&&T.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${L.length})</button>`)):(T.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),M&&T.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${L.length})</button>`));let W=[];f.isArchived&&W.push(`<div class="banner banner-warn">📦 该工单已于 ${Xe(f.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),m&&W.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let R=w.filter(ie=>ie.hasOverlapWarning&&ie.lastTaskId===f.id);for(let ie of R)W.push(`<div class="banner banner-err">⚠ ${s(ie.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${ie.name}」创建新工单。`)}</div>`);C?W.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):P?W.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):q&&W.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),o.unreadMessageCount>0&&!d&&W.push(`<div class="banner banner-warn">✉ 当前有 ${o.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let Z=a.activeMerge&&a.activeMerge.taskId===f.id?a.activeMerge:null,ee=f.status==="MergeQueued"||Z?_a(Z,a.mergeQueueEntry):"",N=Va(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${T.join("")}</div>
    ${W.join("")}
    ${ee}
    ${N}
  `,ps(e,t,n,a,i);let G=k.length?k.map(ie=>`<span class="tag tag-custom" style="border-color:${s(ie.color)};color:${s(ie.color)};">${s(ie.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',ne=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">↑ #${o.parentTask.id} [${s(xt[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',J=f.status==="Waiting"?O?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${s(f.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:E?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${s(f.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(ie=>`#${ie}`).join(", "):"等待信箱消息"}（${s(f.waitMode||"All")}）<br/>
              倒计时：<strong>${s($s(f.waitTimeoutAtUtc))}</strong>（监听：${d?"在线":"离线"}）
              ${f.waitReason?`<br/>原因：${s(f.waitReason)}`:""}
            </div>
          `:"",de=f.scheduledTaskId?w.find(ie=>ie.id===f.scheduledTaskId):null,ve=f.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(de?`${de.name} (#${de.id})`:`定时任务 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(f.scheduledIssueKey)}</span>`:""}
        ${Kr(de)}
      </div>
    `:"",me=f.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${l?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",X=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),ge=X.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${X.length} 个会话（归档时将一并归档）：${X.map(ie=>`<code>${s(ie)}</code>`).join("、")}</div>`:"",Y=jr(K),ae=o.storageDirPath||"",re=["Done","Cancelled"].includes(f.status),ue=!re&&!f.isArchived,te=f.walkthroughDocPath?p.find(ie=>ie.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):p.find(ie=>ie.role==="walkthrough"),$e=f.planDocPath?p.find(ie=>ie.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):p.find(ie=>ie.role==="plan"),be=o.governance,xe=L.some(ie=>ie.status!=="Cancelled"),Re=be?.parentAuditRoundCount??0,Ne=be?.latestParentAuditVerdict==="Passed"&&!be?.parentAuditStale,_e=be?.latestParentAuditReportPath||null,Rt=xe&&!!(be?.requireParentAuditRound||Re>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ne?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ne?`✅ 父单独立审计已达成共识（第 ${Re} 轮）`:Re>0?be?.parentAuditStale?`⚠️ 第 ${Re} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${Re} 轮独立审计未达成共识（${s(be?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${be?.latestParentAuditorId?`最新审查：${s(be.latestParentAuditorId)}${_e?` · ${s(_e)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${_e?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!re&&!f.isArchived&&!Ne?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Oe=f.requireWalkthrough||te?`
      <div class="section">
        <div class="wt-banner-card ${te?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${te?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${te?`${s(te.relativePath)} · ${(te.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(Xe(te.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${te?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${ue?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${te?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",zt=p.filter(ie=>!ie.isImage),qe=zt.length>0?`
      <div class="ws-file-list">
        ${zt.map(ie=>{let gt=ie.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':ie.role==="plan"?'<span class="tag tag-warn">方案</span>':ie.isMarkdown?'<span class="tag">MD</span>':ie.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',_t=ie.sizeBytes<1024?`${ie.sizeBytes} B`:`${(ie.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(ie.relativePath)}" data-ws-istext="${ie.isText?"1":"0"}" title="${s(ie.storagePath)}">
                ${gt}
                <span class="ws-file-path">${s(ie.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${_t}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${ie.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(ie.relativePath)}">📖 阅读</button>`:""}
                ${ie.isText&&ue?`<button type="button" class="btn btn-xs" data-ws-edit="${s(ie.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(ie.relativePath)}" title="下载">⬇</button>
                ${ue?`<button type="button" class="btn btn-xs" data-ws-delete="${s(ie.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",Ke=j.filter(ie=>ie.isImage),st=p.filter(ie=>ie.isImage&&!Ke.some(gt=>gt.id===ie.attachmentId)),tt=j.filter(ie=>!ie.isImage&&!p.some(gt=>gt.attachmentId===ie.id)),it=[...Ke,...tt],fe=it.length>0?oa(it,t,{canDelete:ue}):"",ce=st.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${st.map(ie=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(ie.relativePath)}" title="${s(ie.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${s(ie.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(ie.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(ie.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(ie.relativePath)}">⬇</button>
              ${ue?`<button type="button" class="btn btn-xs" data-ws-delete="${s(ie.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",Se=Math.max(p.length,j.length),Ee=Se===0?`<div class="text-muted" style="font-size:12px;">${ue?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Ve=f.contextRefs||[],Ue=f.excludedScopes||[],Fe=f.changedFiles||[],we=o.parentContext,ut=!!we?.sharedContextDocRelativePath||Ve.length>0||Ue.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${we?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${we.parentTaskId}/${s(we.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${we?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${we.parentTaskId} / ${s(we.sharedContextDocRelativePath)}${we.sharedContextTotalBytes?` <span class="text-muted">（${(we.sharedContextTotalBytes/1024).toFixed(1)} KB${we.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${Ve.length>0?`<div class="kv-k">代码锚点（${Ve.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Ve.map(ie=>s(ie)).join(`
`)}</div>`:""}
          ${Ue.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${Ue.map(ie=>`<span class="tag">${s(ie)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Ce=Fe.length>0?`<div class="kv-k">实际改动文件（${Fe.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Fe.map(ie=>s(ie)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${Oe}
    ${Rt}
    <div class="section">
      <h3>需求描述</h3>
      <div class="desc-box">${s(f.description||"（无详细描述）")}</div>
    </div>
    ${ut}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${Se}）</h3>
        <div class="action-bar">
          ${$e?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${ue?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${ae?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(ae)}">📁 ${s(ae)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${qe}
      <div id="detailTaskAttGallery">${fe}</div>
      ${ce}
      ${Ee}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${G}</div>
        <div class="kv-k">所属父单</div><div>${ne}</div>
        ${ve}
        <div class="kv-k">模式 / 交付</div><div>${f.executionMode==="PlanOnly"?"仅制定方案":f.executionMode==="ExternalSession"?"绑定现有会话":f.executionMode==="Workflow"?`工作流编排（${s(an(f.workflowId)||f.workflowId||"默认")}）`:"自动开发"} · ${f.autoMerge?"验证合入主干":"仅分支交付"} · P${f.priority} · ${f.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}</div>
        <div class="kv-k">环境 / 模型</div><div>${s(f.adapterName)} / <strong>${s(f.model)}</strong>${Ur(f.modelSource)} · 验证：${s(f.verifyPreset)}</div>
        <div class="kv-k">派发方式</div><div>${f.dispatchMode==="WakeBoundSession"?`唤醒原会话（${c?"在线":"离线"}）`:"新开会话"}</div>
        ${me}
        ${J}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(f.sessionTitle||"-")}${S?` [${s(S)}]`:""}${zr(y)}<br/>
          ${y?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(Xe(y.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ge}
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
        ${Ce}
        ${f.lastError?`<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${s(f.lastError)}</div>`:""}
      </div>
    </div>
    ${Y}
  `,document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${$.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=$.some(ie=>!ie.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let Q=document.getElementById("detailMsgList"),oe=[];Q.innerHTML=$.length>0?$.map(ie=>{let gt=ie.senderRole==="User"?"用户":ie.fromTaskId?`工单 #${ie.fromTaskId}`:ie.senderRole,_t=ie.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':ie.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',Ft=ie.attachments||[];Ft.length>0&&oe.push(...Ft);let Ht=Ft.length>0?`<div class="msg-attachments">${oa(Ft,t,{canDelete:!1,compact:!0})}</div>`:"",dn=ie.content?`<div class="msg-body">${s(ie.content)}</div>`:Ft.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${ie.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(gt)}</strong> · <span class="tag">${s(Aa[ie.kind]||ie.kind)}</span> ${_t}</span>
              <span class="text-muted">${Xe(ie.createdAtUtc)}</span>
            </div>
            ${dn}
            ${Ht}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',oe.length>0&&Un(Q,oe,t);let se=new Map(a.allTasksById);for(let ie of L)se.set(ie.id,ie);let le=L.filter(ie=>!ie.isArchived),He=L.filter(ie=>ie.isArchived),je=o.subtaskProgress||Ts(L),at=xs(je,"detail"),yt=ie=>{if(ie.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let gt=Da(ie,se),_t=gt.hasInternalDeps&&gt.waveCount>1,Ft=new Map;for(let qt of gt.nodes)Ft.set(qt.waveIndex,(Ft.get(qt.waveIndex)||0)+1);let Ht=-1,dn=[];gt.hasCycle&&dn.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let qt of gt.nodes){if(_t&&qt.waveIndex!==Ht){Ht=qt.waveIndex;let nn=Ft.get(qt.waveIndex)||1,zs=qt.inCycle?"依赖环兜底":`第 ${qt.waveIndex+1} 批${nn>1?` · 可并行 ×${nn}`:""}`;dn.push(`<div class="wave-group-head"><span class="wave-pill">${s(zs)}</span></div>`)}let Tt=qt.task,Vs=[...qt.inSiblingDeps.map(nn=>Ja(nn,se,!1)),...qt.externalDeps.map(nn=>Ja(nn,se,!0))].join("");dn.push(`
        <div class="subtask-row" data-jump-task="${Tt.id}">
          <span class="task-key task-key-sm">#${Tt.id}</span>
          <span class="status-badge st-${s(Tt.status)}">${s(xt[Tt.status]||Tt.status)}</span>
          <span style="flex:1;min-width:120px;">${s(Tt.title)}</span>
          ${Vs}
          ${Tt.mergedCommitHash?`<span class="tag tag-hash">${s(sn(Tt.mergedCommitHash))}</span>`:""}
          ${!Tt.mergedCommitHash&&Tt.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(sn(Tt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return dn.join("")},ft=ds.has(f.id),Te=He.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${He.length})</span>
        <span>${ft?"▾":"▸"}</span>
      </button>
      ${ft?`<div class="stack-sm">${yt(He)}</div>`:""}
    `:"",Ye=B.length?B.map(ie=>`
        <div class="subtask-row" data-jump-task="${ie.taskId}">
          <span class="task-key task-key-sm">#${ie.taskId}</span>
          <span class="status-badge st-${s(ie.status)}">${s(xt[ie.status]||ie.status)}</span>
          <span>${s(ie.title)}</span>
          ${ie.mergedCommitHash?`<span class="tag tag-hash">${s(sn(ie.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',pt=x.length?x.map(ie=>`<button type="button" class="link-chip" data-jump-task="${ie.id}">#${ie.id} ${s(ie.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${le.length}${He.length>0?` · 已归档 ${He.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${at}
      <div class="stack-sm">${yt(le)}</div>
      ${Te}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${Ye}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${pt}</div>
    </div>
  `;let ct=f.status!=="Done"&&f.status!=="Cancelled",Je=document.getElementById("detailSlotCancel");ct&&!Je.querySelector("#actCancel")?Je.innerHTML=`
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
    `:ct||(Je.innerHTML="");let Ge=H.slice().reverse().map(ie=>`
    <div class="event-item">
      <div class="event-time">${Xe(ie.createdAtUtc)} · ${s(ie.kind)}</div>
      <div>${s(ie.message)}</div>
      ${ie.detail?`<pre class="event-detail">${s(ie.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${H.length} 条）</h3>
      <div>${Ge}</div>
    </div>
  `,Vr(f,i,t,n,e,a),Yr(e,t,n,a,i)}function Ur(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function Ja(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"✓":n?"↗":"⏳";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${xt[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function jr(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let c=new Date(r.startedAtUtc).getTime(),d=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(d-c)/1e3)}}),a=n.reduce((r,c)=>r+c.sec,0)||1,i=n.map(({span:r,sec:c})=>{let d=c/a*100,l=Wn[r.status]||"#64748b",m=`${xt[r.status]||r.status}（第${r.attempt}次）：${ht(c)}`;return`<div style="width:${d.toFixed(2)}%;background:${l};height:100%;" title="${s(m)}"></div>`}).join(""),o=n.map(({span:r,sec:c})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Wn[r.status]||"#64748b"};margin-right:5px;"></i>${s(xt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Xe(r.startedAtUtc)} → ${r.endedAtUtc?Xe(r.endedAtUtc):"进行中"}</span>
      <strong class="mono">${ht(c)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${ht(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function no(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',i=n.length>0?n.map(o=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(o.shortHash)}</span>
          <span>${s(o.subject)}</span>
          <span class="text-muted">${s(o.author)} · ${Xe(o.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${i}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function _r(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let B=document.getElementById("commitInspectArea");B.textContent="正在读取 Git 提交信息...";try{let x=await t.inspectCommits(e),H=no(x);Bs.set(e,x),B.innerHTML=H}catch(x){B.innerHTML=`<div class="banner banner-err">${s(x.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),c=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),l=document.getElementById("msgAddFileBtn"),m=document.getElementById("msgAttImageInput"),u=document.getElementById("msgAttFileInput"),g=()=>Vn.get(e)||[],f=()=>{if(!r)return;let B=g();r.classList.toggle("hidden",B.length===0&&pn===0);let x=pn>0?`<span class="tag tag-wait">⏳ 正在上传 ${pn} 个附件...</span>`:"";r.innerHTML=Ss(B,t)+x,Un(r,B,t,{onRemovePending:async H=>{let $=g().filter(k=>k.id!==H.id);Vn.set(e,$),f(),await t.deleteAttachment(H.id).catch(()=>{})}})},L=async B=>{if(B.length!==0){pn+=B.length,f();try{let x=g(),H=await as(B,t,{maxCount:10,currentCount:x.length});H.length>0&&(Vn.set(e,[...x,...H]),I(`已附加 ${H.length} 个文件，点击发送即可发出`))}catch(x){I(`附件上传失败：${x.message}`)}finally{pn=Math.max(0,pn-B.length),f()}}};f(),d&&m&&(d.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let B=m.files?Array.from(m.files):[];B.length>0&&L(B)}),l&&u&&(l.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let B=u.files?Array.from(u.files):[];B.length>0&&L(B)}),o&&Sn(o,B=>{L(B)}),c&&c.addEventListener("paste",B=>{let x=qn(B.clipboardData);x.length>0&&(B.preventDefault(),L(x))}),i&&(i.onsubmit=B=>{B.preventDefault(),(async()=>{try{if(pn>0){I("请等待附件上传完成后再发送");return}let x=document.getElementById("msgKind").value,H=document.getElementById("msgContent"),$=H.value.trim(),k=g();if(!$&&k.length===0){I("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,$,x,k.map(K=>K.id)),H.value="",Vn.delete(e),f(),I(k.length>0?`已发送消息（含 ${k.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(x){I(`发送失败：${x.message}`)}})()})}function Vr(e,t,n,a,i,o){let r=(h,S)=>{let q=document.getElementById(h);q&&(q.onclick=()=>{S().catch(y=>I(y.message))})},c=document.getElementById("actEdit");c&&(c.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),l=document.getElementById("detailTaskAttGallery"),m=i.detail.attachments||[];l&&m.length>0&&Un(l,m,n,{onDelete:async h=>{await n.deleteAttachment(h.id),I(`已移除附件：${h.fileName}`),await a.onRefresh()}});let g=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=i.detail.workspaceFiles||[],L=e.walkthroughDocPath?f.find(h=>h.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(h=>h.role==="walkthrough"),B=e.planDocPath?f.find(h=>h.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(h=>h.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(h=>{h.onclick=()=>{let S=h.dataset.openTestLog;S&&a.onOpenTestLogFile(S)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>a.onOpenTaskLogs(e.id));let H=async()=>{let h=await n.openTaskStorageFolder(e.id);I(h.message||`已打开工单 #${e.id} 文件空间`)};r("actOpenStorageDir",H),r("detailOpenStorageDirBtn",H);let $=document.getElementById("detailCopyStorageDirBtn");$&&i.detail.storageDirPath&&($.onclick=()=>kt(i.detail.storageDirPath,"已复制工单存储空间目录"));let k=document.getElementById("detailReadWalkthroughBtn");k&&L&&(k.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L.relativePath,mode:"preview",readOnly:!g,onSaved:a.onRefresh}));let K=document.getElementById("detailEditWalkthroughBtn");K&&(K.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let j=i.detail.governance?.latestParentAuditReportPath||null,p=document.getElementById("detailReadParentAuditBtn");p&&j&&(p.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:j,mode:"preview",readOnly:!0}));let w=document.getElementById("detailApproveParentAuditBtn");w&&(w.onclick=()=>{(async()=>{if(await Ze(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){w.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),I(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(S){I(`记录父单审计失败：${S.message}`),w.disabled=!1}}})()});let A=document.getElementById("detailReadPlanBtn");A&&B&&(A.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B.relativePath,mode:"preview",readOnly:!g,onSaved:a.onRefresh}));let E=document.getElementById("detailReadParentContextBtn"),O=i.detail.parentContext;E&&O?.sharedContextDocRelativePath&&(E.onclick=()=>a.onOpenDocument({taskId:O.parentTaskId,taskTitle:O.parentTitle,relativePath:O.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let z=document.getElementById("detailNewDocBtn");if(z&&(z.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(h=>{h.onclick=()=>{let S=h.dataset.wsOpen||"",q=h.dataset.wsIstext==="1";S&&(q?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S,mode:"preview",readOnly:!g,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,S).catch(y=>I(`下载失败：${y.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(h=>{h.onclick=()=>{let S=h.dataset.wsPreview||"";S&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S,mode:"preview",readOnly:!g,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(h=>{h.onclick=()=>{let S=h.dataset.wsEdit||"";S&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(h=>{h.onclick=()=>{let S=h.dataset.wsOpenImg||"",q=f.find(y=>y.relativePath===S);!S||!q||n.getTaskFileUrl(e.id,S,q.mimeType).then(y=>{let T={id:q.attachmentId||`file:${e.id}:${S}`,taskId:e.id,ownerKind:"Task",fileName:q.fileName,mimeType:q.mimeType,sizeBytes:q.sizeBytes,isImage:!0,storagePath:q.storagePath,relativePath:q.relativePath,createdAtUtc:q.updatedAtUtc,downloadUrl:y};os(T,n,y)}).catch(y=>I(`预览图片失败：${y.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(h=>{h.onclick=()=>{let S=h.dataset.wsDownload||"";S&&n.downloadTaskFile(e.id,S).catch(q=>I(`下载失败：${q.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(h=>{h.onclick=()=>{let S=h.dataset.wsDelete||"";S&&n.deleteTaskFile(e.id,S).then(()=>(I(`已删除文件：${S}`),a.onRefresh())).catch(q=>I(`删除失败：${q.message}`))}})),g&&d){let h=async C=>{if(C.length!==0)try{let P=await as(C,n,{taskId:e.id,maxCount:50,currentCount:m.length});P.length>0&&(I(`已为工单 #${e.id} 添加 ${P.length} 个附件`),await a.onRefresh())}catch(P){I(`上传附件失败：${P.message}`)}};Sn(d,C=>{h(C)});let S=document.getElementById("detailAddImgBtn"),q=document.getElementById("detailAddFileBtn"),y=document.getElementById("detailAttImgInput"),T=document.getElementById("detailAttFileInput");S&&y&&(S.onclick=()=>{y.value="",y.click()},y.onchange=()=>{let C=y.files?Array.from(y.files):[];C.length>0&&h(C)}),q&&T&&(q.onclick=()=>{T.value="",T.click()},T.onchange=()=>{let C=T.files?Array.from(T.files):[];C.length>0&&h(C)})}let V=document.getElementById("actCreateSub");V&&(V.onclick=()=>a.onCreateSubtask(e.id));let F=document.getElementById("copySessionBtn");F&&(F.onclick=()=>kt(t,"已复制会话标识"));let _=document.getElementById("toggleArchivedSubsBtn");_&&(_.onclick=()=>{ds.has(e.id)?ds.delete(e.id):ds.add(e.id),ra(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(h=>{h.onclick=()=>a.onSelectTask(Number(h.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(h=>{h.onclick=S=>{S.stopPropagation(),a.onSelectTask(Number(h.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),I(`工单 #${e.id} 已发布`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),I(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),I(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),I(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),I(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}),r("actMerge",async()=>{let h=await n.submitForMerge(e.id,"人工手动触发交付",!0);h?.blockedByMissingTestVerification||h?.blockedByUnreadMessages?I(String(h.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):I(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),I(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let v=document.getElementById("wfRetryMode");v&&(v.onchange=()=>{Ls.set(e.id,v.value)}),r("actRetry",async()=>{let h=v?.value||Ls.get(e.id);await n.retryTask(e.id,h),I(`工单 #${e.id} 已重新激活${h?` (${h})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await Ze(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),I(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),I(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),r("actArchive",async()=>{let h=await n.archiveTask(e.id,!0,!1);I(h.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let h=await n.archiveTask(e.id,!0,!0);I(h.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let h=await n.archiveTask(e.id,!1,!1);I(h.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let h=await n.archiveTask(e.id,!1,!0);I(h.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),r("actCancel",async()=>{let h=document.getElementById("cancelPolicy").value,S=document.getElementById("cancelCleanWt").checked,q=await n.cancelTask(e.id,h,S),y=Array.isArray(q?.cancelled)?q.cancelled.length:Array.isArray(q?.cancelledIds)?q.cancelledIds.length:1;I(y>1?`工单 #${e.id} 及关联的 ${y-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),I("已全部标为已确认"),await a.onRefresh()})}function zr(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Kr(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=es(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` · ${Xe(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function so(e){switch(e){case"Completed":case"Done":return{icon:"✓",cls:"is-done",label:"已完成"};case"Running":return{icon:"●",cls:"is-running",label:"执行中"};case"WaitingApproval":return{icon:"⏳",cls:"is-approval",label:"待审批"};case"Failed":return{icon:"✕",cls:"is-failed",label:"失败"};case"Cancelled":return{icon:"⊘",cls:"is-cancelled",label:"已中止"};default:return{icon:"○",cls:"is-pending",label:"待执行"}}}function Gr(e,t,n){let a=n?.preview,i=Array.isArray(t?.executions)?t.executions:[],o=new Map;for(let m of i)o.set(m.stepId,m);let r=[];if(a?.nodes?.length)for(let m of a.nodes)r.push({id:m.id,label:m.label||m.id,kind:m.kind||"step"});else{let m=new Set;for(let u of i)m.has(u.stepId)||(m.add(u.stepId),r.push({id:u.stepId,label:u.stepId,kind:u.stepKind}));t?.run?.currentStepId&&!m.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let c=t?.run?.currentStepId||"",d=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((m,u)=>{let g=o.get(m.id),f=c===m.id,L=g?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?L="WaitingApproval":f&&(d==="Running"||d==="WaitingVerify"||e.status==="Running")&&(!g||g.status==="Pending"||g.status==="Running")&&(L="Running");let B=so(L),x=g&&(g.globalAttempt>1||g.loopIteration>0)?`<span class="wf-step-iter">#${g.globalAttempt}${g.loopIteration>0?`/L${g.loopIteration}`:""}</span>`:"";return`
      ${u>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${B.cls}${f?" is-current":""}" title="${s(`${m.id} (${m.kind}) · ${B.label}`)}">
        <span class="wf-step-icon">${B.icon}</span>
        <span class="wf-step-name">${s(m.label)}</span>
        <span class="wf-step-kind">${s(m.kind)}</span>
        ${x}
      </div>
    `}).join("")}</div>`}function Qr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],i=Array.isArray(e.executions)?e.executions:[],o=n.map(([c,d])=>{let l=a.find(u=>u.loopKey===c||u.subflowDomainId===c||u.stepId===c),m=l?` / ${l.maxIterations} (超限→${l.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(c)}">🔁 ${s(c)}: ${d}${s(m)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(c=>{let d=so(c.status),l=c.transitionEdgeKind?`边:${c.transitionEdgeKind}`:"",m=c.verdict?`结论:${c.verdict}`:"",u=c.nextStepId?`→ ${c.nextStepId}`:"",g=c.loopIteration>0?`循环#${c.loopIteration}`:`第${c.globalAttempt}次`,f=c.error||c.summary||"",L=c.endedAtUtc?ht(Math.max(0,(new Date(c.endedAtUtc).getTime()-new Date(c.startedAtUtc).getTime())/1e3)):"进行中";return`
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
  `}function ps(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){As(),o.innerHTML="",delete o.dataset.wfSig;return}let d=r.workflowRunId||"",l=d?Yt.get(d):void 0,m=Array.isArray(l?.executions)?l.executions:[],u=r.workflowId?Cs.get(r.workflowId):void 0,g=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",f=d?Bn(d,l):"",B=(f?mn.get(f):void 0)||l?.pendingApproval||null,x=f?fn.get(f):void 0,H=l?.maxTotalSteps||u?.preview?.maxTotalSteps||50,$=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:d,runStatus:l?.run?.status,currentStepId:l?.run?.currentStepId,currentExecutionId:l?.run?.currentExecutionId,totalSteps:l?.run?.totalStepsExecuted,maxSteps:H,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:B?.stepId,approvalNonce:B?.approvalNonce||"",requireNoteOnReject:!!B?.requireNoteOnReject,approvalErr:x,viewMode:Es});if(o.dataset.wfSig===$)return;let k=document.getElementById("wfApprovalNote");k&&d&&ls.set(d,k.value),As(),o.dataset.wfSig=$;let K="";if(g&&d){let E=B?.approvalNonce||"",O=B?.prompt||r.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",z=ls.get(d)||"";K=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(B?.stepId||l?.run?.currentStepId||"approval")}</span>
            ${B?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(O)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${B?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(z)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${E?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":x?`获取审批凭证失败：${s(x)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${E?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${E?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${E?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let j=l?.run?.totalStepsExecuted??0,p=l?.run?.status||(r.workflowRunId?"加载中…":"待启动"),w=!!u?.preview?.nodes?.length,A=w&&Es==="graph";if(o.innerHTML=`
    ${K}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(r.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(p)}</strong>
            · 步数 ${j}/${H}
            ${l?.run?.currentStepId?` · 当前 <code>${s(l.run.currentStepId)}</code>`:""}
          </span>
          ${w?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${A?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${A?'<div id="detailWfGraphHost"></div>':Gr(r,l,u)}
      ${Qr(l,u)}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{Es=Es==="graph"?"strip":"graph",delete o.dataset.wfSig,ps(e,t,n,a,i)}),A&&u?.preview){let E=document.getElementById("detailWfGraphHost");E&&(cs=_n(E,{mode:"runtime",direction:"LR",readOnly:!0}),cs.render(En(u.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:l?.run,executions:m,currentPrompt:l?.currentPrompt,isApprovalWait:g,onOpenArtifact:O=>{n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:O,mode:"preview"})}}}))}if(g&&d){let E=document.getElementById("wfApprovalNote");E&&(E.oninput=()=>{ls.set(d,E.value)});let O=()=>{us(d);let v=Bn(d,Yt.get(d));t.getWorkflowApproval(d).then(h=>{mn.set(v,h),fn.delete(v);try{ps(e,t,n,a,i)}catch(S){I(`刷新工作流视图失败：${S.message}`)}}).catch(h=>{fn.set(v,h.message);try{ps(e,t,n,a,i)}catch{}})},z=document.getElementById("actWfRefreshApproval");z&&(z.onclick=O);let V=async v=>{let h=document.getElementById("actWfApprove"),S=document.getElementById("actWfReject");try{let q=Yt.get(d),y=Bn(d,q),T=mn.get(y)||q?.pendingApproval,C=T?.approvalNonce;if(!C){I("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let P=document.getElementById("wfApprovalNote"),D=P?.value.trim()||void 0;if(!v&&T?.requireNoteOnReject&&!D){I("该审批步骤要求驳回时必须填写原因说明"),P?.focus();return}h&&(h.disabled=!0),S&&(S.disabled=!0),await t.resolveWorkflowApproval(d,{approved:v,approvalNonce:C,note:D}),ls.delete(d),us(d),ms.delete(d),I(v?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(q){I(`工作流审批操作失败：${q.message}`),us(d),ms.delete(d),O(),h&&(h.disabled=!1),S&&(S.disabled=!1)}},F=document.getElementById("actWfApprove");F&&(F.onclick=()=>{V(!0)});let _=document.getElementById("actWfReject");_&&(_.onclick=()=>{V(!1)})}}async function Yr(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let c=[];if(o.workflowId&&!Cs.has(o.workflowId)){let l=`preview:${o.workflowId}`;un.has(l)||(un.add(l),c.push(t.validateWorkflow(o.workflowId).then(m=>(Cs.set(o.workflowId,m),!0)).catch(()=>!1).finally(()=>{un.delete(l)})))}let d=!1;if(o.workflowRunId){let l=o.workflowRunId,m=Yt.get(l),u=ms.get(l)||0,g=["Done","Cancelled"].includes(o.status);if(!m||!g&&Date.now()-u>3e3){let B=`run:${l}`;un.has(B)||(un.add(B),ms.set(l,Date.now()),c.push(t.getWorkflowRun(l).then(x=>{if(!x?.run)return!1;if(Yt.set(l,x),x.run.status!=="WaitingApproval"&&!x.run.waitingApproval)us(l);else if(x.pendingApproval?.approvalNonce){let H=Bn(l,x);mn.set(H,x.pendingApproval),fn.delete(H)}return d=!0,!0}).catch(()=>!1).finally(()=>{un.delete(B)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let B=Yt.get(l),x=Bn(l,B),H=!!(B?.pendingApproval?.approvalNonce||mn.get(x)?.approvalNonce),$=`approval:${x}`;!H&&!un.has($)&&(un.add($),c.push(t.getWorkflowApproval(l).then(k=>{let K=Bn(l,Yt.get(l));return mn.set(K,k),fn.delete(K),!0}).catch(k=>{let K=Bn(l,Yt.get(l));return fn.set(K,k.message),!0}).finally(()=>{un.delete($)})))}else us(l)}if(c.length!==0)try{let l=await Promise.all(c);if(Tn!==o.id)return;l.some(Boolean)&&(d?ra(e,t,n,a,i):ps(e,t,n,a,i))}catch(l){I(`同步工作流详情失败：${l.message}`)}}function ao(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let c of o)if(!(!c||c===".")){if(c===".."){if(r.length===0)return null;r.pop();continue}r.push(c)}return r.length>0?r.join("/"):null}function oo(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Cn(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let c=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${c}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,m=ao(t,c),u=s(r||""),g=d?` title="${s(d)}"`:"";return m?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(m)}" alt="${u}"${g} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):oo(c)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(c)}" alt="${u}"${g} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[图片: ${u||s(c)}]</span>`),`\0MEDIA${l}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,m=s(r),u=d?` title="${s(d)}"`:"",g=ao(t,c);return g?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(g)}"${u}>${m}</a>`):oo(c)?i.push(`<a href="${s(c)}" target="_blank" rel="noopener noreferrer"${u}>${m}</a>`):c.startsWith("#")?i.push(`<a href="${s(c)}"${u}>${m}</a>`):i.push(`<span class="md-file-ref"${u}>${m} <span class="text-faint mono">(${s(c)})</span></span>`),`\0MEDIA${l}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function ia(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function ro(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=ia(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Rs(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let c=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(c){let m=c[1],u=c[2]||"",g=[];for(o++;o<a.length&&!new RegExp(`^\\s*${m[0]}{${m.length},}\\s*$`).test(a[o]);)g.push(a[o]),o++;o<a.length&&o++;let f=u?`<div class="md-code-head"><span>${s(u)}</span></div>`:"";i.push(`<div class="md-code-block">${f}<pre><code>${s(g.join(`
`))}</code></pre></div>`);continue}let d=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let m=d[1].length;i.push(`<h${m}>${Cn(d[2],n)}</h${m}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let m=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)m.push(a[o].replace(/^\s*>\s?/,"")),o++;let u=m[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(u){let g=u[1].toUpperCase(),f={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},L=[u[2],...m.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${g.toLowerCase()}"><div class="md-alert-title">${f[g]||g}</div><div class="md-alert-body">${Rs(L,t)}</div></div>`)}else i.push(`<blockquote>${Rs(m.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&ro(a[o+1])){let m=ia(r);o+=2;let u=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)u.push(ia(a[o])),o++;let g=m.map(L=>`<th>${Cn(L,n)}</th>`).join(""),f=u.map(L=>`<tr>${m.map((B,x)=>`<td>${Cn(L[x]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${g}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let m=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let u=a[o].replace(/^\s*[-*+]\s+/,""),g=u.match(/^\[( |x|X)\]\s+(.*)$/);if(g){let f=g[1].toLowerCase()==="x";m.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${Cn(g[2],n)}</span></li>`)}else m.push(`<li>${Cn(u,n)}</li>`);o++}i.push(`<ul>${m.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let m=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let u=a[o].replace(/^\s*\d+\.\s+/,"");m.push(`<li>${Cn(u,n)}</li>`),o++}i.push(`<ol>${m.join("")}</ol>`);continue}let l=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&ro(a[o+1]));)l.push(a[o]),o++;i.push(`<p>${l.map(m=>Cn(m,n)).join("<br/>")}</p>`)}return i.join(`
`)}var Hs=`# 改动总结（Walkthrough）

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
`,io=`# 实现方案（Plan）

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
`;function lo(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),c=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),l=document.getElementById("docInsertImgBtn"),m=document.getElementById("docInsertImgInput"),u=document.getElementById("docMarkPlanCb"),g=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),L=document.getElementById("docPreviewPane"),B=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),H=document.getElementById("docSaveBtn"),$=document.getElementById("docCopyPathBtn"),k=document.getElementById("docDownloadBtn"),K=document.getElementById("closeDocViewerBtn"),j=0,p="",w=null,A="preview",E=!1,O=!1,z="",V="",F,_=()=>t.classList.contains("hidden")||E||A!=="edit"?!1:x.value!==V||i.value.trim()!==z,v=async(M,W)=>{if(o)try{let Z=((await e.listTaskFiles(M)).files||[]).filter(ee=>ee.isText||ee.isMarkdown);if(o.innerHTML=['<option value="">已有文档快选...</option>',...Z.map(ee=>`<option value="${s(ee.relativePath)}">${s(ee.relativePath)}</option>`)].join(""),W&&Z.some(ee=>ee.relativePath.toLowerCase()===W.toLowerCase())){let ee=Z.find(N=>N.relativePath.toLowerCase()===W.toLowerCase());o.value=ee?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">已有文档快选...</option>'}},h=(M,W)=>{M.querySelectorAll("img[data-md-rel-img]").forEach(R=>{let Z=R.dataset.mdRelImg||"";Z&&e.getTaskFileUrl(W,Z).then(ee=>{R.src=ee,R.style.cursor="zoom-in",R.onclick=()=>{let N={id:`file:${W}:${Z}`,ownerKind:"Task",fileName:Z.split("/").pop()||Z,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:Z,createdAtUtc:"",downloadUrl:ee};os(N,e,ee)}}).catch(()=>{R.alt=`[图片未找到: ${Z}]`})}),M.querySelectorAll("a[data-md-rel-link]").forEach(R=>{R.onclick=Z=>{Z.preventDefault();let ee=R.dataset.mdRelLink||"";if(!ee)return;let N=ee.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(N)?P({taskId:W,taskTitle:p,relativePath:ee,mode:"preview",readOnly:E,onSaved:F}):e.downloadTaskFile(W,ee).catch(ne=>I(`下载失败：${ne.message}`))}})},S=()=>{let M=(i.value||w?.relativePath||"").trim(),W=x.value;!M||/\.(md|markdown)$/i.test(M)?(L.innerHTML=W.trim()?`<article class="md-body">${Rs(W,{currentRelativePath:M})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',h(L,j)):L.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(M)}</span></div><pre><code>${s(W)}</code></pre></div>`},q=()=>{let M=!E;c.classList.toggle("hidden",!M),H.classList.toggle("hidden",!M||A!=="edit"),d.classList.toggle("hidden",!M||A!=="edit"),l.classList.toggle("hidden",!M||A!=="edit"),f.classList.toggle("hidden",!M||A!=="edit"),r.classList.toggle("active",A==="preview"),c.classList.toggle("active",A==="edit"),i.readOnly=!M||!O&&A==="preview",A==="preview"?(L.classList.remove("hidden"),B.classList.add("hidden"),S()):(L.classList.add("hidden"),B.classList.remove("hidden"),x.focus())},y=M=>{let W=x.selectionStart??x.value.length,R=x.selectionEnd??x.value.length,Z=x.value.slice(0,W),ee=x.value.slice(R);x.value=`${Z}${M}${ee}`;let N=W+M.length;x.selectionStart=N,x.selectionEnd=N,x.focus()},T=async M=>{if(!j||E||M.length===0)return;let W=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let R of M)try{let Z=(R.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),ee=W?`${W}/assets/${Z}`:`assets/${Z}`,N=await e.uploadAttachment(R,{taskId:j,relativePath:ee,overwrite:!0}),G=N.relativePath||ee,ne=W&&G.startsWith(`${W}/`)?`./${G.slice(W.length+1)}`:`./${G}`,J=N.isImage?`
![${N.fileName}](${ne})
`:`
[${N.fileName}](${ne})
`;y(J),I(`已写入工单空间并插入相对路径：${G}`)}catch(Z){I(`上传资源失败：${Z.message}`)}},C=async()=>{let M=i.value.trim();if(!M){I("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),i.focus();return}H.disabled=!0;try{let W=await e.writeTaskTextFile(j,M,{content:x.value,markAsPlan:u.checked,markAsWalkthrough:g.checked});w=W.file,O=!1,i.value=W.file.relativePath,z=W.file.relativePath,V=x.value,a.textContent=W.file.storagePath,I(`已保存 ${W.file.relativePath}`),v(j,W.file.relativePath),F&&await F(),A="preview",q()}catch(W){I(`保存文档失败：${W.message}`)}finally{H.disabled=!1}},P=async M=>{try{if(j=M.taskId,p=M.taskTitle,E=!!M.readOnly,F=M.onSaved,w=null,n.textContent=`工单 #${M.taskId} 文档工作台 · ${M.taskTitle}`,u.checked=!!M.defaultMarkAsPlan,g.checked=!!M.defaultMarkAsWalkthrough,v(M.taskId,M.relativePath),M.relativePath){i.value=M.relativePath,a.textContent="加载中...",L.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',ze("docViewerModal");try{let W=await e.readTaskTextFile(M.taskId,M.relativePath);if(!W?.file)throw new Error("文档元数据缺失");w=W.file,O=!1,i.value=W.file.relativePath,a.textContent=W.file.storagePath,x.value=W.content??"",z=W.file.relativePath,V=W.content??"",u.checked=M.defaultMarkAsPlan||W.file.role==="plan",g.checked=M.defaultMarkAsWalkthrough||W.file.role==="walkthrough",A=E?"preview":M.mode||"preview"}catch(W){!E&&M.mode==="edit"?(O=!0,x.value=M.initialTemplate==="walkthrough"?Hs:M.initialTemplate==="plan"?io:"",z=i.value.trim(),V=x.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",A="edit"):(L.innerHTML=`<div class="banner banner-err">读取文档失败：${s(W.message)}</div>`,A="preview")}}else O=!0,i.value=M.initialTemplate==="walkthrough"?"walkthrough.md":M.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=M.initialTemplate==="walkthrough"?Hs:M.initialTemplate==="plan"?io:`# 文档标题

`,z=i.value.trim(),V=x.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",A=E?"preview":"edit",ze("docViewerModal");q()}catch(W){I(`打开文档失败：${W.message}`)}},D=()=>{We("docViewerModal")};return Qe({id:"docViewerModal",onClose:D,hasUnsavedChanges:_,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),o&&(o.onchange=()=>{let M=o.value;if(!(!M||!j)){if(_()){I("当前文档有未保存修改，请先保存后再切换文件"),o.value=w?.relativePath||"";return}P({taskId:j,taskTitle:p,relativePath:M,mode:"preview",readOnly:E,onSaved:F})}}),r.onclick=()=>{A="preview",q()},c.onclick=()=>{E||(A="edit",q())},d.onclick=()=>{x.value.trim()&&!x.value.includes("## 一、核心结论")?y(`

${Hs}`):x.value.trim()||(x.value=Hs),g.checked=!0,i.value.trim()||(i.value="walkthrough.md")},l.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let M=m.files?Array.from(m.files):[];M.length>0&&T(M)},Sn(x,M=>{T(M)}),x.addEventListener("paste",M=>{let W=qn(M.clipboardData);W.length>0&&(M.preventDefault(),T(W))}),x.addEventListener("keydown",M=>{(M.ctrlKey||M.metaKey)&&M.key.toLowerCase()==="s"&&(M.preventDefault(),!E&&A==="edit"&&C())}),H.onclick=()=>{C()},$.onclick=()=>{let M=w?.storagePath||i.value.trim();M&&kt(M,"已复制文档路径")},k.onclick=()=>{let M=w?.relativePath||i.value.trim();!M||!j||e.downloadTaskFile(j,M).catch(W=>I(`下载失败：${W.message}`))},K.onclick=D,{openDocument:P,close:D}}var co=null;function uo(){co===null&&(co=window.setInterval(Ln,1e3))}function Ln(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",c=Number(t.dataset.liveEstMs||0);if(c>0){let d=c/1e3,l=Math.max(0,d-i);i>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${ht(i)} · 高于平时(~${ht(d)})${r}`):l>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${ht(i)} · 约剩 ${ht(l)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${ht(i)} · 即将完成${r}`)}else t.textContent=`${o}${ht(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let c=Math.min(.95,Math.max(.08,(e-r)/a)),d=Math.min(97,Math.max(4,Math.round(i+o*c)));t.style.width=`${d}%`})}function po(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),c=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),l=document.getElementById("logAutoRefreshCb"),m=document.getElementById("logRefreshLiveBtn"),u=document.getElementById("logLiveMeta"),g=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),L=document.getElementById("logFileSelect"),B=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),H=document.getElementById("logCopyPathBtn"),$=document.getElementById("logFileMeta"),k=document.getElementById("logFileContent"),K=document.getElementById("closeLogViewerBtn"),j="live",p=null,w=[],A="",E=()=>{p!==null&&(window.clearInterval(p),p=null)},O=()=>{E(),!t.classList.contains("hidden")&&j==="live"&&l.checked&&(p=window.setInterval(()=>{F()},3e3))},z=y=>{j=y,n.classList.toggle("active",y==="live"),a.classList.toggle("active",y==="files"),i.classList.toggle("hidden",y!=="live"),o.classList.toggle("hidden",y!=="files"),O()},V=y=>{if(y.length===0){g.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let T=[...y].reverse();g.innerHTML=T.map(C=>{let P=(C.level||"Information").toLowerCase(),D=P==="error"||P==="critical"?"log-lvl-err":P==="warning"?"log-lvl-warn":P==="debug"||P==="trace"?"log-lvl-dbg":"log-lvl-inf",M=(C.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${D}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Xe(C.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(C.level)}</span>
            <span class="mono text-muted" title="${s(C.category)}">${s(M)}</span>
            ${C.taskId?`<span class="tag tag-parent">#${C.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(C.message)}</div>
          ${C.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(C.exception)}</pre></details>`:""}
        </div>
      `}).join("")},F=async()=>{try{let y=c.value.trim().replace(/^#/,""),T=y&&/^\d+$/.test(y)?Number(y):void 0,C=await e.queryLogs({level:r.value||void 0,search:d.value.trim()||void 0,taskId:T,limit:300});u.textContent=`共 ${C.count} 条 · 服务端日志目录：${C.logsDirectory}`,V(C.entries||[])}catch(y){u.textContent=`读取日志失败：${y.message}`}},_=async(y,T)=>{try{let C=f.value||"all",P=await e.listLogFiles(C);if(w=P.files||[],w.length===0){L.innerHTML='<option value="">（暂无日志文件）</option>',$.textContent=`服务端目录：${P.logsDirectory} · 测试日志目录：${P.testLogsDirectory}`,k.textContent="暂无可查看的日志文件。";return}if(L.innerHTML=w.map(D=>{let M=(D.sizeBytes/1024).toFixed(1),W=D.kind==="test"?"[测试]":"[服务]",R=`${D.kind}::${D.fileName}`;return`<option value="${s(R)}">${s(W)} ${s(D.fileName)} (${M} KB)</option>`}).join(""),y&&T){let D=`${y}::${T}`,M=w.find(W=>`${W.kind}::${W.fileName}`.toLowerCase()===D.toLowerCase());M&&(L.value=`${M.kind}::${M.fileName}`)}await v()}catch(C){$.textContent=`加载日志文件列表失败：${C.message}`}},v=async()=>{let y=L.value;if(!y||!y.includes("::"))return;let[T,C]=y.split("::"),P=Number(B.value)||400;k.textContent="正在读取日志...";try{let D=await e.readLogFileTail(T==="test"?"test":"server",C,P);A=D.file.fullPath,$.textContent=`${D.file.fullPath} · 共 ${D.totalLines} 行${D.truncated?`（仅展示最后 ${P} 行）`:""}`,k.textContent=D.content||"（日志文件为空）",k.scrollTop=k.scrollHeight}catch(D){k.textContent=`读取日志文件失败：${D.message}`}},h=async y=>{c.value=y?String(y):"",ze("logViewerModal"),z("live"),await F()},S=async(y,T)=>{f.value=y,ze("logViewerModal"),z("files"),await _(y,T)},q=()=>{E(),We("logViewerModal")};return Qe({id:"logViewerModal",onClose:q}),n.onclick=()=>{z("live"),F()},a.onclick=()=>{z("files"),_()},r.onchange=()=>{F()},m.onclick=()=>{F()},l.onchange=O,d.addEventListener("keydown",y=>{y.key==="Enter"&&F()}),c.addEventListener("keydown",y=>{y.key==="Enter"&&F()}),f.onchange=()=>{_()},L.onchange=()=>{v()},B.onchange=()=>{v()},x.onclick=()=>{v()},H.onclick=()=>{A?kt(A,"已复制日志路径"):I("当前没有选中的日志文件")},K.onclick=q,{openLiveLogs:h,openLogFile:S,close:q}}function mo(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),c=document.getElementById("maintModelList"),d=document.getElementById("maintModelForm"),l=document.getElementById("maintModelId"),m=document.getElementById("maintModelName"),u=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),L=document.getElementById("cleanAllWorktreesBtn"),B=document.getElementById("cleanDeleteBranches"),x=null,H=[],$=()=>{if(!x)return;let j=i.value||wt(x),p=x.adapters?.find(A=>A.name===j);if(o){let A=!!p?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!A)}let w=x.modelsByAdapter?.[j]||[];c.innerHTML=w.length>0?w.map(A=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(A.displayName)}</strong>
              <span class="tag mono">${s(A.modelId)}</span>
              <span class="tag">${s(A.source)}</span>
              ${A.description?`<span class="task-id">${s(A.description)}</span>`:""}
            </div>
            ${A.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(A.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',c.querySelectorAll("[data-del-model]").forEach(A=>{A.onclick=()=>{let E=A.dataset.delModel;(async()=>{try{await e.deleteModel(j,E),I(`已移除自定义模型 ${E}`),await t()}catch(O){I(`删除失败：${O.message}`)}})()}})},k=()=>{if(H.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}g.innerHTML=H.map((j,p)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(j.worktreePath)}</div>
          <div class="task-id">${s(j.branchName||"(无分支)")} · ${s(j.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${p}">清理</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(j=>{j.onclick=()=>{let p=H[Number(j.dataset.cleanIdx)];p&&(async()=>{try{let w=await e.cleanupOrphanWorktrees([p.worktreePath],B.checked);I(`已清理 ${w.cleaned} 个工作树`),await K()}catch(w){I(`清理失败：${w.message}`)}})()}})},K=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let j=await e.listOrphanWorktrees();H=Array.isArray(j)?j:[],k()}catch(j){g.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(j.message)}</div>`}};return Qe({id:"maintModal",onClose:()=>We("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>We("maintModal"),i.onchange=$,o&&(o.onclick=()=>{let j=i.value||wt(x);j&&(o.disabled=!0,o.textContent="刷新中...",(async()=>{try{let p=await e.refreshAdapterModels(j);I(`已刷新 ${j} 模型列表（${(p.models||[]).length} 个）`),await t()}catch(p){I(`刷新模型失败：${p.message}`)}finally{o.disabled=!1,o.textContent="刷新模型"}})())}),r&&n&&(r.onclick=()=>{We("maintModal"),n()}),f.onclick=()=>{K()},L.onclick=()=>{(async()=>{try{let j=await e.cleanupOrphanWorktrees([],B.checked);I(`共清理 ${j.cleaned} 个残留工作树`),await K()}catch(j){I(`批量清理失败：${j.message}`)}})()},d.addEventListener("submit",j=>{j.preventDefault(),(async()=>{try{let p=i.value||wt(x);await e.saveModel(p,l.value.trim(),m.value.trim(),u.value.trim()),d.reset(),I("模型选项已保存"),await t()}catch(p){I(`保存失败：${p.message}`)}})()}),{open(j){x=j;let p=wt(j);i.innerHTML=(j.adapters||[]).map(w=>`<option value="${s(w.name)}" ${w.name===p?"selected":""}>${s(w.displayName||w.name)}</option>`).join(""),$(),ze("maintModal"),K()},refresh(j){x=j,a.classList.contains("hidden")||$()}}}var Jr=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],gn=null,zn=!1,hn=null,Kn=!1;function Xr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((r,c)=>r-c),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let i=[1,2,3,4,5,6,0],o={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return i.filter(r=>n.includes(r)).map(r=>o[r]).join("、")}function Zr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Dt(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",o=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${i} · ${o}`);let r=Array.isArray(e?.presets)?e.presets:[],c=Array.isArray(e?.rules)?e.rules:[],d=Array.isArray(e?.recentEvents)?e.recentEvents:[],l=gn&&r.find(F=>F.id===gn)||null,m=hn&&c.find(F=>F.id===hn)||null,u=r.length>0?r.map(F=>{let _=e.activePresetId===F.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${_?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(F.name)}</strong>
                ${_?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${F.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(F.description)}</div>`:""}
              <div class="card-meta">${Zr(F)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(F.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(F.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(F.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',g=new Map(r.map(F=>[F.id,F])),f=c.length>0?c.map(F=>{let _=g.get(F.presetId),v=F.timeOfDay==="00:00"?"00:00 (午夜/24:00)":F.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${F.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(v)}</span>
                <span class="tag">${s(Xr(F.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(_?_.name:F.presetId)}</strong>
                ${F.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(F.name||"")}${F.lastTriggeredAtUtc?` · 上次触发：${Xe(F.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(F.id)}" data-next-enabled="${F.enabled?"0":"1"}">${F.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(F.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(F.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',L=d.length>0?d.slice(0,10).map(F=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${F.triggerSource==="schedule"?"tag-branch":""}">${F.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(F.presetName)}</strong>
            <span class="text-muted"> · ${s(F.summary)}</span>
            ${F.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(F.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Xe(F.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',B=l?.dispatchPaused===!0?"pause":l?.dispatchPaused===!1?"resume":"keep",x=l?.suspendActiveSessions===!0?"suspend":l?.suspendActiveSessions===!1?"resume":"keep",H=zn?`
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
  `:"",$=m?.daysOfWeek||[1,2,3,4,5],k=Kn?`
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
            ${r.map(F=>`<option value="${s(F.id)}" ${m?.presetId===F.id?"selected":""}>${s(F.name)}</option>`).join("")}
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
          ${Jr.map(F=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${F.value}" ${$.includes(F.value)?"checked":""} />
              <span>${F.label}</span>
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
      ${H}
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
  `;let K=n.querySelector("#perfPlanGlobalEnabled");K&&(K.onchange=()=>{t.onSetEnabled(K.checked).then(F=>{t.onShowToast(F.enabled?"已启用自动性能计划":"已暂停自动性能计划"),Dt(F,t)}).catch(F=>t.onShowToast(`切换失败：${F.message}`))});let j=n.querySelector("#perfApplyTemplateBtn");j&&(j.onclick=async()=>{try{let F=r.length>0||c.length>0,_=!1;if(F){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;_=!1}let v=await t.onApplyTemplate(_);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),Dt(v,t)}catch(F){t.onShowToast(`载入模板失败：${F.message}`)}});let p=n.querySelector("#perfAddPresetBtn");p&&(p.onclick=()=>{gn=null,zn=!0,Dt(e,t)});let w=n.querySelector("#perfCancelPresetFormBtn");w&&(w.onclick=()=>{gn=null,zn=!1,Dt(e,t)});let A=n.querySelector("#perfPresetForm");A&&(A.onsubmit=async F=>{F.preventDefault();let _=(n.querySelector("#perfPresetName")?.value||"").trim(),v=(n.querySelector("#perfPresetDesc")?.value||"").trim(),h=n.querySelector("#perfPresetDispatch")?.value||"keep",S=n.querySelector("#perfPresetSessions")?.value||"keep",q=(n.querySelector("#perfPresetCpu")?.value||"").trim(),y=(n.querySelector("#perfPresetCores")?.value||"").trim(),T=(n.querySelector("#perfPresetConc")?.value||"").trim(),C=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),P={id:gn||"",name:_,description:v,dispatchPaused:h==="pause"?!0:h==="resume"?!1:null,suspendActiveSessions:S==="suspend"?!0:S==="resume"?!1:null,maxCpuPerformancePercent:q!==""?Number(q):null,testMaxCpuCores:y!==""?Number(y):null,maxConcurrency:T!==""?Number(T):null,maxConcurrentTestRuns:C!==""?Number(C):null};try{let D=await t.onSavePreset(P);gn=null,zn=!1,t.onShowToast(`已保存性能预设「${_}」`),Dt(D,t)}catch(D){t.onShowToast(`保存预设失败：${D.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(F=>{F.onclick=async()=>{let _=F.dataset.presetId||"";F.disabled=!0;try{let v=await t.onApplyPreset(_,!1);t.onShowToast(v.record.succeeded?`已应用预设「${v.record.presetName}」：${v.record.summary}`:`预设「${v.record.presetName}」部分失败：${v.record.errorMessage||v.record.summary}`),Dt(v.snapshot,t)}catch(v){t.onShowToast(`应用预设失败：${v.message}`)}finally{F.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(F=>{F.onclick=()=>{gn=F.dataset.presetId||null,zn=!0,Dt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(F=>{F.onclick=async()=>{try{let _=F.dataset.presetId||"",v=r.find(q=>q.id===_);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${v?.name||_}」吗？`,"删除",!0))return;let S=await t.onDeletePreset(_);gn===_&&(gn=null,zn=!1),t.onShowToast("已删除性能预设"),Dt(S,t)}catch(_){t.onShowToast(`删除失败：${_.message}`)}}});let E=n.querySelector("#perfAddRuleBtn");E&&(E.onclick=()=>{hn=null,Kn=!0,Dt(e,t)});let O=n.querySelector("#perfCancelRuleFormBtn");O&&(O.onclick=()=>{hn=null,Kn=!1,Dt(e,t)});let z=F=>{n.querySelectorAll(".perf-rule-day-cb").forEach(_=>{_.checked=F.includes(Number(_.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>z([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>z([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>z([0,6]));let V=n.querySelector("#perfRuleForm");V&&(V.onsubmit=async F=>{F.preventDefault();let _=(n.querySelector("#perfRuleTime")?.value||"").trim(),v=n.querySelector("#perfRulePreset")?.value||"",h=(n.querySelector("#perfRuleName")?.value||"").trim(),S=n.querySelector("#perfRuleNotify")?.checked??!0,q=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(y=>y.checked).map(y=>Number(y.value));try{let y=await t.onSaveRule({id:hn||"",name:h,enabled:m?.enabled??!0,presetId:v,daysOfWeek:q,timeOfDay:_,notifyOnTrigger:S});hn=null,Kn=!1,t.onShowToast("已保存定时计划规则"),Dt(y,t)}catch(y){t.onShowToast(`保存规则失败：${y.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(F=>{F.onclick=async()=>{let _=F.dataset.ruleId||"",v=F.dataset.nextEnabled==="1";try{let h=await t.onToggleRule(_,v);t.onShowToast(v?"已启用定时规则":"已停用定时规则"),Dt(h,t)}catch(h){t.onShowToast(`操作失败：${h.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(F=>{F.onclick=()=>{hn=F.dataset.ruleId||null,Kn=!0,Dt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(F=>{F.onclick=async()=>{let _=F.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let h=await t.onDeleteRule(_);hn===_&&(hn=null,Kn=!1),t.onShowToast("已删除定时规则"),Dt(h,t)}catch(h){t.onShowToast(`删除失败：${h.message}`)}}})}function fo(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let c=o.name===t?1:0,d=r.name===t?1:0;if(c!==d)return d-c;let l=o.isAvailable?1:0,m=r.isAvailable?1:0;return l!==m?m-l:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,c=!!(t&&o.name===t),d=!!o.capabilities?.supportsLiveProbe,l=!!o.capabilities?.supportsDynamicModelSync,m=!!o.capabilities?.supportsConnectionConfig,u=o.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(o.transportKind)}</span>`:"",g=c?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",f=d||l||m?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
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
    `}).join("")}</div>`}function go(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function ei(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function ti(e){return`pwsh -File "${e}"`}function ni(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function ho(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let c=e.offsetWidth||320,d=e.offsetHeight||0,m=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-c,u=Math.max(r,i-c-r),g=Math.max(r,Math.min(m,u));e.style.left=`${Math.round(g)}px`,e.style.right="auto";let f=a.bottom+6,L=f;if(d>0&&f+d>o-r&&a.top-d-6>=r)L=a.top-d-6;else{let B=d>0?Math.min(d,o-r*2):Math.min(200,o-r*2),x=Math.max(r,o-B-r);L=Math.max(r,Math.min(f,x))}e.style.top=`${Math.round(L)}px`}function la(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],c=i?.running||[],d=i?.queued||[],l=i?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,m=o?c.find(k=>k.taskId===o.taskId&&k.kind==="MergeVerify"):void 0,u=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${Ms(o,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',g=r.length>0?r.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${k.queuePosition}</strong> <span class="task-key task-key-sm">#${k.taskId}</span> ${s(k.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${k.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${k.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${k.estimatedWaitMs?`<span class="text-muted">预计等 ~${rt(k.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${k.priority}</span>
          </div>
        </div>
      `).join(""):"",f=c.length>0?c.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${k.taskId}</span> <strong>${s(k.taskTitle)}</strong></span>
          </div>
          ${is(k,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',L=d.length>0?d.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${k.queuePosition} 位</strong> <span class="task-key task-key-sm">#${k.taskId}</span> ${s(k.taskTitle)}</span>
            <span class="test-progress-meta">${k.estimatedRemainingMs?`约等 ~${rt(k.estimatedRemainingMs)}`:s(k.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",B=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",x=(i?.diagnostics||[]).filter(k=>k.severity==="Warning"||k.severity==="Error"),H=x.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${x.length} 项测试效能告警：${s(x[0].title)}</span>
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
    ${H}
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
  `,e.querySelectorAll("[data-pop-task]").forEach(k=>{k.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(k.dataset.popTask))}});let $=e.querySelector("#popUnlockMergeBtn");if($&&a?.mergeLockTaskId){let k=a.mergeLockTaskId;$.onclick=()=>{(async()=>await Ze(`确定手动解除工单 #${k} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let k of["popOpenProfilerBtn","popBannerProfilerBtn"]){let K=e.querySelector(`#${k}`);K&&n.onOpenTestProfilerModal&&(K.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Ds(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,c=t.hasActiveRepository!==!1&&!!i,d=i?.maxConcurrency??8,l=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,m=Math.max(1,i?.totalLogicalProcessors??16),u=i?.testMaxCpuCores??0,g=u>0&&u<m?`${u}/${m}`:`不限(${m})`,f=(o||[]).find(S=>S.name==="antigravity"),L=e.dataset.antigravityConnectOpen==="1",B=ei(t),x=ti(B),H=ni(B),$=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",k=fo(o,$,L),K=c&&i?`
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
    ${si(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${$?`<span class="text-muted" style="font-size:11px;">默认：${s($)}</span>`:""}
      </div>
      ${k}
      ${f?`
      <div id="resAntigravityForm" class="${L?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(H)}">复制对话指令</button>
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
  `;let j=e.querySelector("#resDecConc");j&&(j.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let p=e.querySelector("#resIncConc");p&&(p.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let w=e.querySelector("#resDecTest");w&&(w.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,l-1))});let A=e.querySelector("#resIncTest");A&&(A.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,l+1))});let E=e.querySelector("#resDecCores");E&&(E.onclick=()=>{if(m<=1)return;let S=u<=0||u>=m?m-1:Math.max(1,u-1);n.onUpdateRuntime(void 0,void 0,void 0,S)});let O=e.querySelector("#resIncCores");O&&(O.onclick=()=>{if(u<=0||u>=m)return;let S=u+1>=m?0:u+1;n.onUpdateRuntime(void 0,void 0,void 0,S)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(S=>{S.onclick=()=>{let q=S.dataset.presetId||"";!q||!n.onApplyPerformancePreset||(S.disabled=!0,n.onApplyPerformancePreset(q).finally(()=>{S.disabled=!1}))}});let z=e.querySelector("#resProbeAntigravityBtn");z&&(z.onclick=()=>{n.onProbeAntigravity&&(z.disabled=!0,z.textContent="检测中...",n.onProbeAntigravity().finally(()=>{z.disabled=!1,z.textContent="重连检测"}))});let V=e.querySelector("#resToggleConnectBtn"),F=e.querySelector("#resAntigravityForm");V&&F&&(V.onclick=()=>{let S=F.classList.contains("hidden");e.dataset.antigravityConnectOpen=S?"1":"0",F.classList.toggle("hidden",!S),V.textContent=S?"收起配置":"连接配置"});let _=e.querySelector("#resCopyChatPromptBtn");_&&(_.onclick=()=>{navigator.clipboard?.writeText(H).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${H}`)})});let v=e.querySelector("#resCopySyncCmdBtn");v&&(v.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${x}`)})});let h=e.querySelector("#resAgSubmitBtn");h&&(h.onclick=()=>{if(!n.onConnectAntigravity)return;let S=e.querySelector("#resAgAddress")?.value.trim()??"",q=e.querySelector("#resAgToken")?.value.trim()??"",y=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!S||!q){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}h.disabled=!0,h.textContent="连接中...",n.onConnectAntigravity({lsAddress:S,csrfToken:q,projectId:y||void 0}).then(T=>{T?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{h.disabled=!1,h.textContent="连接"})}),go(e,n)}function si(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var vo=!1,De=null;function fs(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Ws(e){if(!De)return;let t=De.resolve;De=null,We("pathPickerModal"),t(e)}async function en(e){if(!De)return;let t=fs();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await De.transport.browseFileSystem({path:e,mode:De.mode,includeHidden:De.includeHidden});if(!De)return;De.lastResult=n,De.currentPath=n.currentPath||"",De.mode==="directory"&&(De.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),ca()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function ca(){if(!De||!De.lastResult)return;let e=fs(),t=De.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!De.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${ye(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{en(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ye("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((o,r,c)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===c.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";en(r==="__roots__"?"__roots__":r)}});let a=De.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(De?.selectedPath&&De.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),c=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",d=o.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",l=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",m=o.isDirectory||De?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">选中</button>`:"",u=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${ye(c,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${l}
              ${u}
              ${m}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",c=o.dataset.ppDir==="1";o.onclick=()=>{De&&(c?en(r):(De.selectedPath=r,da(),ca()))},o.ondblclick=()=>{De&&(!c||De.mode==="directory")&&Ws(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),De&&(De.selectedPath=o.dataset.ppSelect||"",da(),e.listEl.querySelectorAll("[data-pp-row]").forEach(c=>{let d=(c.dataset.ppRow||"").toLowerCase()===De?.selectedPath.toLowerCase();c.classList.toggle("is-selected",d)}))}})),da()}function da(){if(!De)return;let e=fs(),t=De.selectedPath||De.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function ai(){if(vo)return;vo=!0;let e=fs();Qe({id:"pathPickerModal",onClose:()=>{if(De){let n=De.resolve;De=null,n(null)}}}),e.closeBtn.onclick=()=>Ws(null),e.cancelBtn.onclick=()=>Ws(null),e.confirmBtn.onclick=()=>{let n=De?.selectedPath||De?.currentPath||"";n&&Ws(n)},e.goBtn.onclick=()=>{en(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),en(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{De?.lastResult&&en(De.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{en("__roots__")},e.refreshBtn.onclick=()=>{De&&en(De.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{De&&(De.includeHidden=e.hiddenCb.checked,en(De.currentPath||"__roots__"))},e.filterInput.oninput=()=>{De&&(De.filterText=e.filterInput.value,ca())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!De||!De.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){I("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await De.transport.createDirectory(De.currentPath,n);e.newFolderWrap.classList.add("hidden"),I(`已创建目录：${a.name}`),await en(a.fullPath)}catch(a){I(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function oi(e,t={}){ai(),De&&(De.resolve(null),De=null);let n=fs();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{De={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},ze("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),en(t.initialPath?.trim()||void 0)})}function gs(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"浏览并选择路径",o.innerHTML=`${ye("folder",13)}<span>选择路径</span>`,o.onclick=()=>{oi(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function ri(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function yo(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function bo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function Fs(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(r=>{let c=!!(i&&r.id===i),d=r.exists?r.loadError?'<span class="tag tag-warn">加载异常</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${r.runningTaskCount}${r.mergeQueuedCount>0?` · 合并 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${c?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${c?"✓ ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">· ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${yo(r.vcsKind)}
              ${bo(r)}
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
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${ye("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${a.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${o}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${ye("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${ye("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let c=r.dataset.switchRepo||"";if(!c||c===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(c).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function wo(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",c=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${r==="auto"?" selected":""}>自动选择可用运行环境${c?`（当前：${s(c)}）`:""}</option>`,...i.map(x=>{let H=x.displayName||x.name,$=x.isAvailable?"就绪":"未连";return`<option value="${s(x.name)}"${r===x.name?" selected":""}>${s(H)} (${$})</option>`})].join(""),l=i.map(x=>`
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
          <h3 style="margin:0;font-size:13px;">${ye("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,gs(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),gs(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let m=e.querySelector("#emptyAddRepoForm");m.onsubmit=x=>{x.preventDefault();let H=e.querySelector("#emptyAddRepoBtn"),$=e.querySelector("#emptyAddRepoPath").value.trim(),k=e.querySelector("#emptyAddRepoName").value.trim(),K=e.querySelector("#emptyAddRepoBranch").value.trim(),j=e.querySelector("#emptyAddInitGit").checked;$&&(H.disabled=!0,H.textContent="添加中...",n.addOrCreateRepository({path:$,name:k||void 0,baseBranch:K||void 0,createDirectory:!1,initializeGit:j,createInitialCommit:!0,activate:!0}).then(async p=>{I(`已添加仓库：${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{I(`添加仓库失败：${p.message}`)}).finally(()=>{H.disabled=!1,H.textContent="添加并进入看板"}))};let u=e.querySelector("#emptyCreateRepoForm");u.onsubmit=x=>{x.preventDefault();let H=e.querySelector("#emptyCreateRepoBtn"),$=e.querySelector("#emptyCreateRepoPath").value.trim(),k=e.querySelector("#emptyCreateRepoName").value.trim(),K=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",j=e.querySelector("#emptyCreateInitCommit").checked;$&&(H.disabled=!0,H.textContent="创建中...",n.addOrCreateRepository({path:$,name:k||void 0,baseBranch:K,createDirectory:!0,initializeGit:!0,createInitialCommit:j,activate:!0}).then(async p=>{I(`已新建并切换到仓库：${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{I(`新建仓库失败：${p.message}`)}).finally(()=>{H.disabled=!1,H.textContent="新建并进入看板"}))};let g=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),L=e.querySelector("#emptyPrefModelHost"),B=Ot(L,{transport:n,boardState:t,adapterName:f.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{B.setState({adapterName:f.value})},g.onsubmit=x=>{x.preventDefault();let H=f.value,$=B.getValue();n.updateUserConfig({defaultAdapter:H,defaultModel:$}).then(async()=>{I("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(k=>{I(`保存失败：${k.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function ko(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",c=null,d=[],l=null,m=null,u=[],g=()=>{for(let $ of u)$.destroy();u=[]},f=()=>{g(),We("repoManagerModal")};Qe({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,i.onclick=()=>{r="repos";try{B()}catch($){I(`渲染仓库配置面板失败：${$.message}`)}},o.onclick=()=>{r="user";try{B()}catch($){I(`渲染仓库配置面板失败：${$.message}`)}};async function L($){c=$;try{let k=await e.listRepositories();d=k.repositories||[],l=k.activeRepositoryId||null,m=k.userConfig||$?.userConfig||null}catch{d=$?.repositories||[],l=$?.activeRepositoryId||null,m=$?.userConfig||null}try{B()}catch(k){I(`渲染仓库配置面板失败：${k.message}`)}}function B(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?x():H()}function x(){g();let $=c?.adapters||[],k=d.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':d.map(p=>{let w=!!(l&&p.id===l),A=p.configuredDefaultAdapter||"",E=[`<option value=""${A?"":" selected"}>跟随用户默认${m?.effectiveDefaultAdapter?`（${s(m.effectiveDefaultAdapter)}）`:""}</option>`,...$.map(F=>{let _=F.displayName||F.name;return`<option value="${s(F.name)}"${A.toLowerCase()===F.name.toLowerCase()?" selected":""}>${s(_)}（${F.isAvailable?"就绪":"未连"}）</option>`})].join(""),O=!!(p.configuredDefaultAdapter||p.configuredDefaultModel),z=p.effectiveDefaultAdapter||m?.effectiveDefaultAdapter||"-",V=p.effectiveDefaultModel||m?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${w?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(p.name)}</strong>
                <span class="tag">${s(p.baseBranch||"main")}</span>
                ${yo(p.vcsKind)}
                ${bo(p)}
                ${O?`<span class="tag tag-plan" title="仓库级模型覆写：${s(z)} / ${s(V)}">仓级模型</span>`:""}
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
                  <select data-mgr-default-adapter="${s(p.id)}">${E}</select>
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
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(z)}</code> / <code>${s(V)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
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
        <div class="repo-mgr-list">${k}</div>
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
    `;for(let p of d){let w=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(p.id)}"]`),A=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(p.id)}"]`),E=a.querySelector(`[data-mgr-save-model="${CSS.escape(p.id)}"]`),O=a.querySelector(`[data-mgr-reset-model="${CSS.escape(p.id)}"]`);if(!w||!A||!E)continue;let z=Ot(A,{transport:e,boardState:c,adapterName:w.value||"auto",value:p.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});u.push(z),w.onchange=()=>{z.setState({adapterName:w.value||"auto"})},E.onclick=()=>{E.disabled=!0,E.textContent="保存中...",e.updateRepositorySettings(p.id,{defaultAdapter:w.value,defaultModel:z.getValue()}).then(async V=>{d=V.repositories||d;let F=V.syncedTaskCount??0,_=F>0?`（已同步更新 ${F} 个未开始工单）`:"";I(`已保存「${V.repository.name}」默认模型配置${_}`),await t.onUserConfigUpdated(),x()}).catch(V=>{I(`保存仓库模型配置失败：${V.message}`)}).finally(()=>{E.disabled=!1,E.textContent="保存模型"})},O&&(O.onclick=()=>{O.disabled=!0,e.updateRepositorySettings(p.id,{defaultAdapter:"",defaultModel:""}).then(async V=>{d=V.repositories||d;let F=V.syncedTaskCount??0,_=F>0?`（已同步更新 ${F} 个未开始工单）`:"";I(`已恢复「${V.repository.name}」跟随用户默认模型${_}`),await t.onUserConfigUpdated(),x()}).catch(V=>{I(`恢复默认失败：${V.message}`)}).finally(()=>{O.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(p=>{p.onchange=()=>{let w=p.dataset.mgrWtToggle||"";if(!w)return;let A=p.checked;p.disabled=!0,e.updateRepositorySettings(w,{requireWalkthrough:A}).then(async E=>{d=E.repositories||d,I(`已为仓库「${E.repository.name}」${A?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(E=>{p.checked=!A,I(`更新仓库 Walkthrough 开关失败：${E.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(p=>{p.onchange=()=>{let w=p.dataset.mgrAuditToggle||"";if(!w)return;let A=p.checked;p.disabled=!0,e.updateRepositorySettings(w,{requireParentAuditRound:A}).then(async E=>{d=E.repositories||d,I(`已为仓库「${E.repository.name}」${A?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(E=>{p.checked=!A,I(`更新父单独立审计开关失败：${E.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(p=>{let w=p.dataset.mgrReviewPolicy||"",A=p.value;p.dataset.prev=A,p.onchange=()=>{if(!w)return;let E=p.value,O=p.dataset.prev||"Agent";p.disabled=!0,e.updateRepositorySettings(w,{reviewPolicy:E}).then(async z=>{d=z.repositories||d,p.dataset.prev=E,I(`已将「${z.repository.name}」最低审阅策略设为 ${E}`),await t.onUserConfigUpdated()}).catch(z=>{p.value=O,I(`更新审阅策略失败：${z.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(p=>{let w=p.dataset.mgrScopeMode||"",A=p.value;p.dataset.prev=A,p.onchange=()=>{if(!w)return;let E=p.value,O=p.dataset.prev||"EnforceWhenDeclared";p.disabled=!0,e.updateRepositorySettings(w,{scopeEnforcement:E}).then(async z=>{d=z.repositories||d,p.dataset.prev=E,I(`已将「${z.repository.name}」范围校验模式设为 ${E}`),await t.onUserConfigUpdated()}).catch(z=>{p.value=O,I(`更新范围校验模式失败：${z.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(p=>{let w=p.dataset.mgrIsolationMode||"",A=p.value;p.dataset.prev=A,p.onchange=()=>{if(!w)return;let E=p.value,O=p.dataset.prev||"Auto";p.disabled=!0,e.updateRepositorySettings(w,{workspaceIsolationMode:E}).then(async z=>{d=z.repositories||d,p.dataset.prev=E,I(`已将「${z.repository.name}」隔离策略设为 ${E}`),await t.onUserConfigUpdated(),await L(c)}).catch(z=>{p.value=O,I(`更新隔离策略失败：${z.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(p=>{p.onchange=()=>{let w=p.dataset.mgrSelfExpand||"";if(!w)return;let A=p.checked;p.disabled=!0,e.updateRepositorySettings(w,{allowAgentSelfExpandScope:A}).then(async E=>{d=E.repositories||d,I(`已为「${E.repository.name}」${A?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(E=>{p.checked=!A,I(`更新自批扩范围开关失败：${E.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(p=>{let w=p.dataset.mgrSaveScopes||"",A=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(w)}"]`),E=()=>{if(!w||!A)return;let O=ri(A.value);p.disabled=!0,p.textContent="保存中...",e.updateRepositorySettings(w,{defaultAllowedScopes:O}).then(async z=>{d=z.repositories||d;let V=z.repository.defaultAllowedScopes||[];A.value=V.join(", "),I(V.length>0?`已保存「${z.repository.name}」默认允许范围（${V.length} 条）`:`已清空「${z.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(z=>{I(`保存默认范围失败：${z.message}`)}).finally(()=>{p.disabled=!1,p.textContent="保存范围"})};p.onclick=E,A&&(A.onkeydown=O=>{O.key==="Enter"&&(O.preventDefault(),E())})}),a.querySelectorAll("[data-mgr-switch]").forEach(p=>{p.onclick=()=>{let w=p.dataset.mgrSwitch||"";w&&(p.disabled=!0,e.switchRepository(w).then(async A=>{I(`已切换仓库：${A.repository.name}`),f(),await t.onRepositoryChanged()}).catch(A=>{I(`切换失败：${A.message}`),p.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(p=>{p.onclick=()=>{let w=p.dataset.mgrRemove||"",A=p.dataset.mgrName||w;w&&(async()=>{if(await Ze(`确定将仓库「${A}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(w,!1),I(`已移除仓库登记：${A}`),await t.onRepositoryChanged(),await L(c)}catch(O){let z=O.message;if(z.includes("force=true"))try{if(!await Ze(`${z}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(w,!0),I(`已强制移除仓库登记：${A}`),await t.onRepositoryChanged(),await L(c)}catch(V){I(`强制移除失败：${V.message}`)}else I(`移除失败：${z}`)}})()}});let K=a.querySelector("#mgrRepoPath");gs(K,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let j=a.querySelector("#mgrAddRepoForm");j.onsubmit=p=>{p.preventDefault();let w=a.querySelector("#mgrAddRepoSubmitBtn"),A=a.querySelector("#mgrRepoPath").value.trim(),E=a.querySelector("#mgrRepoName").value.trim(),O=a.querySelector("#mgrRepoBranch").value.trim(),z=a.querySelector("#mgrVcsKind")?.value||"Auto",V=a.querySelector("#mgrIsolationMode")?.value||"Auto",F=a.querySelector("#mgrCreateDir").checked,_=a.querySelector("#mgrInitGit").checked||F&&(z==="Auto"||z==="Git"),v=a.querySelector("#mgrInitCommit").checked;A&&(w.disabled=!0,w.textContent="处理中...",e.addOrCreateRepository({path:A,name:E||void 0,baseBranch:O||void 0,vcsKind:z,workspaceIsolationMode:V,createDirectory:F,initializeGit:_,createInitialCommit:v,activate:!0}).then(async h=>{I(`已登记并切换到仓库：${h.repository.name}`),f(),await t.onRepositoryChanged()}).catch(h=>{I(`登记仓库失败：${h.message}`)}).finally(()=>{w.disabled=!1,w.textContent="+ 登记并切换"}))}}function H(){g();let $=m,k=c?.adapters||[],K=$?.defaultAdapter||"auto",j=$?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"",p=[`<option value="auto"${K==="auto"?" selected":""}>自动选择可用运行环境${j?`（当前生效：${s(j)}）`:""}</option>`,...k.map(_=>{let v=_.displayName||_.name;return`<option value="${s(_.name)}"${K===_.name?" selected":""}>${s(v)}（${_.isAvailable?"就绪":"未连"}）</option>`})].join(""),w=_=>[`<option value=""${!_||_==="auto"?" selected":""}>跟随默认执行环境${j?`（${s(j)}）`:""}</option>`,...k.map(v=>{let h=v.displayName||v.name;return`<option value="${s(v.name)}"${_.toLowerCase()===v.name.toLowerCase()?" selected":""}>${s(h)}（${v.isAvailable?"就绪":"未连"}）</option>`})].join(""),A=On.map(_=>{let h=$?.modelTiers?.[_.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${_.badgeClass}">${s(_.label.toUpperCase())}</span>
              <strong>${s(_.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${s(_.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${_.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${_.key}">${w(h)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${_.key}"></div>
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
          <div class="stack-sm">${A}</div>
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
    `;let E=a.querySelector("#ucDefaultAdapter"),O=Ot(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:c,adapterName:E.value,value:$?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});u.push(O);let z={};for(let _ of On){let v=a.querySelector(`#ucTierAdapter_${_.key}`),h=a.querySelector(`#ucTierModelHost_${_.key}`),S=$?.modelTiers?.[_.key],q=v.value||E.value||"auto",y=Ot(h,{transport:e,boardState:c,adapterName:q,value:S?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${_.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});u.push(y),z[_.key]={adapterSelect:v,modelSelector:y},v.onchange=()=>{let C=v.value||E.value||"auto",P=C==="auto"?$?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"":C,D=c?.modelsByAdapter?.[P]||[],M=y.getValue(),W=!M||D.some(R=>R.modelId.toLowerCase()===M.toLowerCase());y.setState({adapterName:C,value:W?M:D[0]?.modelId||""})};let T=a.querySelector(`[data-clear-tier="${_.key}"]`);T&&(T.onclick=()=>{v.value="",y.setState({adapterName:E.value||"auto",value:""})})}E.onchange=()=>{O.setState({adapterName:E.value});for(let _ of On){let v=z[_.key];v.adapterSelect.value||v.modelSelector.setState({adapterName:E.value||"auto"})}};let V=a.querySelector("#ucDefaultWorktreeRoot");gs(V,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let F=a.querySelector("#userConfigForm");F.onsubmit=_=>{_.preventDefault();let v=a.querySelector("#ucSaveBtn"),h=E.value,S=O.getValue(),q=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),y=a.querySelector("#ucServerHost").value.trim(),T=Number(a.querySelector("#ucServerPort").value)||18490,C=a.querySelector("#ucUpdateFeedUrl").value,P={pro:{adapterName:z.pro.adapterSelect.value,model:z.pro.modelSelector.getValue()},flash:{adapterName:z.flash.adapterSelect.value,model:z.flash.modelSelector.getValue()},lite:{adapterName:z.lite.adapterSelect.value,model:z.lite.modelSelector.getValue()}};v.disabled=!0,e.updateUserConfig({defaultAdapter:h,defaultModel:S,modelTiers:P,defaultWorktreeRoot:q,serverHost:y,serverPort:T,updateFeedUrl:C.trim()}).then(async D=>{m=D,c&&(c.userConfig=D);let M=D.syncedTaskCount??0,W=M>0?`（已同步更新 ${M} 个未开始工单）`:"";I(`逐用户配置与模型档位已保存${W}`),await t.onUserConfigUpdated(),H()}).catch(D=>{I(`保存失败：${D.message}`)}).finally(()=>{v.disabled=!1})}}return{open($,k="repos"){r=k,ze("repoManagerModal"),L($)},close:f}}function $o(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),c=document.getElementById("scheduleFormTitle"),d=document.getElementById("schName"),l=document.getElementById("schKind"),m=document.getElementById("schIntervalWrap"),u=document.getElementById("schCronWrap"),g=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),L=document.getElementById("schCronPreset"),B=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),H=document.getElementById("schTitleTemplate"),$=document.getElementById("schDesc"),k=document.getElementById("schPriority"),K=document.getElementById("schMode"),j=document.getElementById("schWorkflowWrap"),p=document.getElementById("schWorkflowId"),w=document.getElementById("schWorkflowMeta"),A=document.getElementById("schWorkflowInputsHost"),E=document.getElementById("schAutoMerge"),O=document.getElementById("schTierShortcutHost"),z=document.getElementById("schAdapter"),V=document.getElementById("schModelSelectorHost"),F=document.getElementById("schPreset"),_=document.getElementById("schTagPicker"),v=document.getElementById("schEnabled"),h=document.getElementById("schPublish"),S=null,q=null,y=new Set,T=null,C=[],P=[],D={},M=0,W=()=>{let X=l.value==="Cron";m.classList.toggle("hidden",X),u.classList.toggle("hidden",!X)},R=async(X,ge=!0)=>{try{let Y=K.value==="Workflow";if(j.classList.toggle("hidden",!Y),!Y){w.textContent="",A.classList.add("hidden"),A.innerHTML="";return}let ae=++M;D=ge?{...D,...jt(A)}:{};let re=X!==void 0?X||"":p.value;re&&!Array.from(p.options).some(te=>te.value===re)&&(p.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(re)}">${s(re)}</option>`,p.value=re);try{C=await rn(e,S?.activeRepositoryId)}catch{C=[]}if(ae!==M)return;p.innerHTML=on(C,re),p.value=re;let ue=C.find(te=>te.canonicalRef===re);if(w.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!re){P=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{P=await ln(e,re)}catch{P=[]}if(ae!==M)return;A.innerHTML=wn(P,D,!1,"sch")}catch{}},Z=()=>{$n(O,S,{adapterName:z.value,model:T?.getValue()||""},{onSelectTier:(X,ge)=>{if(z.value==="auto")ee("auto",X);else if(ge.isConfigured){let Y=(S?.adapters||[]).find(ae=>ae.name.toLowerCase()===ge.adapterName.toLowerCase());Y&&(z.value=Y.name),ee(z.value,ge.model)}else ee(z.value,X),I(`${X.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);Z()},onOpenTierConfig:a})},ee=(X,ge)=>{if(!S)return;let Y=X==="auto",ae=Y?wt(S):X,re=S.modelsByAdapter?.[ae]||[],ue=ge??(Y?"flash":S.config.defaultModel||re[0]?.modelId||"pro");T?T.setState({boardState:S,adapterName:X,value:ue,includeTierOptions:Y}):T=Ot(V,{transport:e,boardState:S,adapterName:X,value:ue,allowEmpty:!1,includeTierOptions:Y,allowCustom:!0,onChange:()=>Z()}),Z()},N=(X,ge,Y)=>{if(!S)return;let ae=wt(S),re=S.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(ae)}）</option>`,...re.map(xe=>`<option value="${s(xe.name)}">${s(xe.displayName||xe.name)} (${xe.isAvailable?"就绪":"未连"})</option>`)];X&&X!=="auto"&&!re.some(xe=>xe.name===X)&&ue.push(`<option value="${s(X)}">${s(X)}</option>`),z.innerHTML=ue.join("");let te=X||ae;z.value=te,ee(te,ge);let $e=[...new Set(["default",...S.config?.verifyPresets||[],"skip"])];F.innerHTML=$e.map(xe=>`<option value="${s(xe)}">${xe==="default"?"默认验证":xe==="skip"?"跳过验证":s(xe)}</option>`).join(""),F.value=Y||"default";let be=Zt(S.snapshot?.tags||[]);if(be.length===0){_.innerHTML='<div class="empty-col">暂无标签</div>';return}_.innerHTML=be.map(({tag:xe,depth:Re})=>`
      <label class="picker-row" style="padding-left:${Re*14+4}px;">
        <input type="checkbox" data-sch-tag="${xe.id}" ${y.has(xe.id)?"checked":""} />
        <span class="color-dot" style="background:${s(xe.color)};"></span>
        <span class="picker-text">${s(xe.name)}</span>
      </label>
    `).join(""),_.querySelectorAll("[data-sch-tag]").forEach(xe=>{xe.onchange=()=>{let Re=Number(xe.dataset.schTag);xe.checked?y.add(Re):y.delete(Re)}})},G=()=>{q=null,y=new Set,c.textContent="新建定时任务",r.reset(),l.value="Interval",g.value="60",f.value="0 9 * * *",L.value="",B.value="",x.value="0",k.value="50",K.value="AutoImplement",p.innerHTML='<option value="">— 请选择工作流模板 —</option>',p.value="",P=[],D={},E.value=S?.config.autoMergeByDefault===!1?"false":"true",v.checked=!0,h.checked=!0,W(),R("",!1),N()},ne=X=>{if(q=X.id,y=new Set(X.tagIds||[]),c.textContent=`编辑定时任务 #${X.id}：${X.name}`,d.value=X.name,l.value=X.scheduleKind,g.value=String(X.intervalMinutes||60),f.value=X.cronExpression||"0 9 * * *",L.value="",B.value=X.precheckCommand||"",x.value=String(typeof X.precheckTimeoutSeconds=="number"&&X.precheckTimeoutSeconds>=0?X.precheckTimeoutSeconds:0),H.value=X.taskTitleTemplate,$.value=X.taskDescription||"",k.value=String(X.priority),!Array.from(K.options).some(Y=>Y.value===X.executionMode)&&X.executionMode){let Y=document.createElement("option");Y.value=X.executionMode,Y.textContent=X.executionMode,Y.hidden=!0,K.appendChild(Y)}K.value=X.executionMode||"AutoImplement";let ge=X.workflowId||"";p.innerHTML=ge?`<option value="">— 请选择工作流模板 —</option><option value="${s(ge)}">${s(ge)}</option>`:'<option value="">— 请选择工作流模板 —</option>',p.value=ge,E.value=X.autoMerge?"true":"false",v.checked=X.enabled,h.checked=X.publishImmediately,D=X.workflowInputs?{...X.workflowInputs}:{},W(),R(ge,!0),N(X.adapterName,X.model,X.verifyPreset)},J=X=>{if(X.scheduleKind==="Cron")return`Cron: ${X.cronExpression||"-"}`;let ge=X.intervalMinutes;return ge%1440===0?`每 ${ge/1440} 天`:ge%60===0?`每 ${ge/60} 小时`:`每 ${ge} 分钟`},de=X=>{let ge=!!(X.precheckCommand&&X.precheckCommand.trim()),Y=X.lastPrecheckOutcome&&X.lastPrecheckOutcome!=="None";if(!ge&&!Y&&(X.healthySkipCount||0)<=0)return"";let ae=es(X.lastPrecheckOutcome),re=X.precheckTimeoutSeconds>0?`${X.precheckTimeoutSeconds}s`:"不限时",ue=X.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(Xe(X.lastPrecheckAtUtc))}</span>`:"",te=ge?`<div class="schedule-precheck-cmd" title="${s(X.precheckCommand)}">命令 (${re})：${s(X.precheckCommand)}</div>`:"",$e=X.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(X.lastPrecheckSummary)}">${s(X.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${ae.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${ae.tagClass}">${s(ae.label)}</span>
            <span class="tag">健康跳过 ${X.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${te}
        ${$e}
      </div>
    `},ve=()=>{if(!S)return;let X=S.snapshot?.scheduledTasks||[];if(X.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}o.innerHTML=X.map(Y=>{let ae=Y.lastTaskStatus?xt[Y.lastTaskStatus]||Y.lastTaskStatus:"已移除",re=!!(Y.lastTaskId&&Y.lastTaskStatus&&!["Done","Cancelled"].includes(Y.lastTaskStatus)),ue=!!(Y.precheckCommand&&Y.precheckCommand.trim()),te=es(Y.lastPrecheckOutcome),$e=Y.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${Y.lastTaskId}">上次工单 #${Y.lastTaskId} [${s(ae)}]</button>`:'<span class="task-id">尚未触发建单</span>',be=de(Y),xe=Y.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(Y.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${Y.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${Y.lastTaskId}">查看阻塞工单 #${Y.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${Y.id}">消除警告</button>
            </div>
          </div>
        `:"",Re=ue||Y.lastPrecheckOutcome&&Y.lastPrecheckOutcome!=="None"?`<span class="tag ${te.tagClass}">${s(te.label)}</span>`:"",Ne=ue||(Y.healthySkipCount||0)>0?` · 健康跳过 ${Y.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${Y.hasOverlapWarning||Y.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(Y.name)}</strong>
              <span class="tag ${Y.enabled?"tag-hash":""}">${Y.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(J(Y))}</span>
              ${Y.executionMode==="Workflow"||Y.workflowId?`<span class="tag tag-wf">WF:${s(an(Y.workflowId)||"Workflow")}</span>`:""}
              ${Re}
              ${!ue&&re?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${Y.id} · 建单 ${Y.triggerCount} 次${Ne}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(Y.taskTitleTemplate)} · ${s(Y.model)} · P${Y.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${Y.enabled?s(Xe(Y.nextRunAtUtc)):"已停用"}</strong>
            ${Y.lastTriggeredAtUtc?` · 上次建单：${s(Xe(Y.lastTriggeredAtUtc))}`:""}
          </div>
          ${be}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${$e}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${Y.id}" data-next-enabled="${Y.enabled?"false":"true"}">${Y.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${Y.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${Y.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${Y.id}">删除</button>
            </div>
          </div>
          ${xe}
        </div>
      `}).join("");let ge=new Map(X.map(Y=>[Y.id,Y]));o.querySelectorAll("[data-jump-sch-task]").forEach(Y=>{Y.onclick=()=>{We("scheduleModal"),n(Number(Y.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(Y=>{Y.onclick=()=>{let ae=Number(Y.dataset.toggleSch),re=Y.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(ae,re),I(re?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){I(`切换失败：${ue.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(Y=>{Y.onclick=()=>{let ae=Number(Y.dataset.triggerSch),re=Y.textContent||"立即触发";Y.disabled=!0,Y.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(ae);I(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){I(`触发失败：${ue.message}`)}finally{Y.disabled=!1,Y.textContent=re}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(Y=>{Y.onclick=()=>{let ae=Number(Y.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(ae),I("警告标识已消除"),await t()}catch(re){I(`消除失败：${re.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(Y=>{Y.onclick=()=>{let ae=ge.get(Number(Y.dataset.editSch));ae&&ne(ae)}}),o.querySelectorAll("[data-del-sch]").forEach(Y=>{Y.onclick=()=>{let ae=Number(Y.dataset.delSch);(async()=>{try{await e.deleteSchedule(ae),I("定时任务已删除"),q===ae&&G(),await t()}catch(re){I(`删除失败：${re.message}`)}})()}})};l.onchange=W,K.onchange=()=>{R(void 0,!0)},p.onchange=()=>{D={},R(p.value,!1)},z.onchange=()=>{let X=z.value,ge=T?.getValue()||"",Y=X==="auto"?wt(S):X,ae=S?.modelsByAdapter?.[Y]||[],re=X==="auto"||ae.some(ue=>ue.modelId.toLowerCase()===ge.toLowerCase());ee(X,re?ge:ae[0]?.modelId||ge)},L.onchange=()=>{L.value&&(f.value=L.value)};let me=()=>{T?.destroy(),T=null,We("scheduleModal")};return Qe({id:"scheduleModal",onClose:me}),document.getElementById("closeScheduleModalBtn").onclick=me,document.getElementById("resetScheduleFormBtn").onclick=()=>G(),r.addEventListener("submit",X=>{X.preventDefault(),(async()=>{try{if(K.value==="Workflow"&&!p.value){I("选择工作流编排模式时请选择工作流模板");return}let ge;if(K.value==="Workflow"&&p.value){let te={...D,...jt(A)};for(let $e of P)if($e.required&&!(te[$e.name]??"").trim()){I(`请填写工作流必填参数：${$e.name}`);return}ge=kn(te)}let Y=B.value.trim(),ae=Number(x.value),re=Number.isFinite(ae)&&x.value.trim()!==""?Math.max(0,Math.round(ae)):0,ue={name:d.value.trim(),enabled:v.checked,scheduleKind:l.value,intervalMinutes:Number(g.value)||60,cronExpression:l.value==="Cron"?f.value.trim():null,taskTitleTemplate:H.value.trim(),taskDescription:$.value.trim(),priority:Number(k.value)||50,executionMode:K.value,workflowId:K.value==="Workflow"?p.value:null,clearWorkflowId:q!==null&&K.value!=="Workflow",...K.value==="Workflow"&&ge?{workflowInputs:ge}:{},clearWorkflowInputs:q!==null&&(K.value!=="Workflow"||!ge),autoMerge:E.value==="true",adapterName:z.value,model:T?.getValue()||"pro",verifyPreset:F.value,tagIds:[...y],publishImmediately:h.checked,precheckCommand:Y||null,clearPrecheckCommand:q!==null&&!Y,precheckTimeoutSeconds:re};q!==null?(await e.updateSchedule(q,ue),I("定时任务已更新")):(await e.createSchedule(ue),I("定时任务已创建")),G(),await t()}catch(ge){I(`保存定时任务失败：${ge.message}`)}})()}),{open(X){S=X,G(),ve(),ze("scheduleModal",{focusSelector:"#schName"})},refresh(X){S=X,i.classList.contains("hidden")||(T?.setState({boardState:X}),Z(),ve())}}}function ii(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function So(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),c=document.getElementById("wfLocalLaunchWrap"),d=document.getElementById("wfLocalLaunchForm"),l=document.getElementById("wfLocalLaunchWfId"),m=document.getElementById("wfLocalLaunchMeta"),u=document.getElementById("wfLocalLaunchInputsHost"),g=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),L=document.getElementById("wfLocalDetailHost"),B=[],x=null,H=null,$=new Map,k=new Map,K=new Map,j=new Map,p=[],w=[],A=0,E=null,O="graph",z=()=>{E&&(E.destroy(),E=null)},V=(C,P)=>`${C}:${P?.run?.currentExecutionId||P?.run?.currentStepId||""}`,F=C=>{let P=`${C}:`;for(let D of[...$.keys()])(D===C||D.startsWith(P))&&$.delete(D);for(let D of[...k.keys()])(D===C||D.startsWith(P))&&k.delete(D)},_=C=>{let P=C.filter(M=>!M.isTerminal).length,D=C.filter(M=>M.waitingApproval||M.status==="WaitingApproval").length;t.onCountsChanged?.(P,D)},v=async C=>{let P=++A,D=C!==void 0?C:l.value;try{p=await rn(e,null)}catch{p=[]}if(P!==A)return;let M=p.filter(R=>(!R.kind||R.kind==="Workflow")&&!R.hasCommandVerify);l.innerHTML=on(M,D,"— 选择可轻量运行的工作流 —"),l.value=D;let W=M.find(R=>R.canonicalRef===D);if(m.textContent=W?.description||"",!D){w=[],u.innerHTML="",u.classList.add("hidden");return}u.classList.remove("hidden"),u.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{w=await ln(e,D)}catch{w=[]}P===A&&(u.innerHTML=ii(w))},h=()=>{let C=o.checked?B.filter(P=>!P.isTerminal):B;if(C.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}f.innerHTML=C.map(P=>{let D=sa(P.status),M=x===P.runId,W=P.waitingApproval||P.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${M?"is-selected":""}${W?" is-approval-item":""}" data-local-run="${s(P.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(P.workflowName||an(P.workflowId))}</strong>
            <span class="tag ${D.cls}">${s(D.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(P.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${P.totalStepsExecuted}</span>
            ${P.currentStepId?`<span class="tag tag-plan">当前: ${s(P.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(Xe(P.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(P=>{P.onclick=()=>{let D=P.dataset.localRun;D&&q(D)}})},S=()=>{let C=document.getElementById("wfLocalApprovalNote");if(C&&x&&K.set(x,C.value),!H?.run){L.dataset.wfLocalSig!=="__empty__"&&(z(),L.dataset.wfLocalSig="__empty__",L.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:P,currentPrompt:D}=H,M=Array.isArray(H.executions)?H.executions:[],W=P.waitingApproval||P.status==="WaitingApproval",R=V(P.runId,H),Z=H.pendingApproval||$.get(R)||null,ee=k.get(R),N=j.get(P.workflowId),G=sa(P.status),ne=H.maxTotalSteps||N?.preview?.maxTotalSteps||50,J=JSON.stringify({runId:P.runId,status:P.status,isTerminal:P.isTerminal,waitingApproval:W,currentStepId:P.currentStepId,currentExecutionId:P.currentExecutionId,totalStepsExecuted:P.totalStepsExecuted,maxSteps:ne,lastError:P.lastError,outcomeSummary:P.outcomeSummary,execLen:M.length,lastExecStatus:M[M.length-1]?.status,lastExecEnded:M[M.length-1]?.endedAtUtc,loopDomains:P.loopDomainIterations,hasPreview:!!N?.preview?.nodes?.length,approvalStep:Z?.stepId,approvalNonce:Z?.approvalNonce||"",requireNoteOnReject:!!Z?.requireNoteOnReject,approvalErr:ee,promptStep:D?.stepId,promptText:D?.fullPrompt||D?.prompt||"",viewMode:O});if(L.dataset.wfLocalSig===J)return;z(),L.dataset.wfLocalSig=J;let de="";if(W){let te=Z?.approvalNonce||"",$e=Z?.prompt||D?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",be=K.get(P.runId)||"";de=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(Z?.stepId||P.currentStepId||"approval")})</span>
            ${Z?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s($e)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${Z?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(be)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${te?"审批凭证 (approvalNonce) 已就绪":ee?`获取审批凭证失败：${s(ee)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${te?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${te?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${te?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let ve=new Map(M.map(te=>[te.stepId,te])),me=N?.preview?.nodes?.length?N.preview.nodes.map(te=>({id:te.id,label:te.label||te.id,kind:te.kind})):M.reduce((te,$e)=>(te.some(be=>be.id===$e.stepId)||te.push({id:$e.stepId,label:$e.stepId,kind:$e.stepKind}),te),[]),X=me.length>0?`<div class="wf-progress-strip">${me.map((te,$e)=>{let be=ve.get(te.id),xe=P.currentStepId===te.id,Re=be?.status||"Pending";xe&&W?Re="WaitingApproval":xe&&P.status==="Running"&&(!be||be.status==="Pending")&&(Re="Running");let Ne=aa(Re),_e=be&&(be.globalAttempt>1||be.loopIteration>0)?`<span class="wf-step-iter">#${be.globalAttempt}${be.loopIteration>0?`/L${be.loopIteration}`:""}</span>`:"";return`
            ${$e>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Ne.cls}${xe?" is-current":""}">
              <span>${Ne.icon}</span>
              <span class="wf-step-name">${s(te.label)}</span>
              <span class="wf-step-kind">${s(te.kind)}</span>
              ${_e}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',Y=Object.entries(P.loopDomainIterations||{}).map(([te,$e])=>`<span class="tag tag-wf">🔁 ${s(te)}: ${$e}</span>`).join(" "),ae=M.slice(-15).reverse().map(te=>{let $e=aa(te.status),be=te.error||te.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${$e.cls}">${$e.icon} ${s(te.stepId)}</span>
          <span class="tag">${s(te.stepKind)}</span>
          <span class="tag">${te.loopIteration>0?`循环#${te.loopIteration}`:`第${te.globalAttempt}次`}</span>
          ${te.verdict?`<span class="tag">结论:${s(te.verdict)}</span>`:""}
          ${te.nextStepId?`<span class="tag">→ ${s(te.nextStepId)}</span>`:""}
          ${be?`<div class="wf-exec-note">${s(be)}</div>`:""}
        </div>
      `}).join(""),re=!!N?.preview?.nodes?.length,ue=re&&O==="graph";if(L.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(P.workflowName||P.workflowId)}</strong>
            <span class="tag ${G.cls}">${s(G.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(P.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(P.workflowId)}</code> · 步数 ${P.totalStepsExecuted}/${ne}
            ${P.storageDirPath?` · 存储: <code class="mono">${s(P.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${P.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${P.lastError?`<div class="banner banner-err">${s(P.lastError)}</div>`:""}
      ${P.outcomeSummary?`<div class="banner banner-info">${s(P.outcomeSummary)}</div>`:""}
      ${de}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${Y||'<span class="text-faint">无循环迭代</span>'}</div>
            ${re?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${ue?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${ue?'<div id="wfLocalGraphHost"></div>':X}
      </div>

      ${D&&!P.isTerminal?`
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
          <h3>执行历史 (${M.length})</h3>
        </div>
        <div class="wf-exec-list">${ae||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{O=O==="graph"?"strip":"graph",delete L.dataset.wfLocalSig,S()}),ue&&N?.preview){let te=document.getElementById("wfLocalGraphHost");te&&(E=_n(te,{mode:"runtime",direction:"LR",readOnly:!0}),E.render(En(N.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:P,executions:M,currentPrompt:D,isApprovalWait:W}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{kt(P.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{T(),t.onOpenLibrary?.(P.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Ze(`确定取消轻量流程 ${P.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(P.runId,"用户在轻量流程面板取消运行"),I(`已取消 ${P.runId}`),await y(P.runId)}catch($e){I(`取消失败：${$e.message}`)}})()}),W){let te=document.getElementById("wfLocalApprovalNote");te&&(te.oninput=()=>K.set(P.runId,te.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{F(P.runId),delete L.dataset.wfLocalSig,q(P.runId)});let $e=async be=>{try{let xe=H?.pendingApproval||$.get(V(P.runId,H)),Re=xe?.approvalNonce;if(!Re){I("尚未获取到审批凭证 (approvalNonce)");return}let Ne=document.getElementById("wfLocalApprovalNote"),_e=Ne?.value.trim()||void 0;if(!be&&xe?.requireNoteOnReject&&!_e){I("该审批步骤要求驳回时必须填写原因说明"),Ne?.focus();return}await e.resolveWorkflowApproval(P.runId,{approved:be,approvalNonce:Re,note:_e}),K.delete(P.runId),F(P.runId),delete L.dataset.wfLocalSig,I(be?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await y(P.runId)}catch(xe){I(`审批失败：${xe.message}`),F(P.runId),delete L.dataset.wfLocalSig,await q(P.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{$e(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{$e(!1)})}},q=async C=>{try{x=C,h();let P=await e.getWorkflowRun(C);if(x!==C)return;if(!P?.run)throw new Error("工作流运行详情数据不完整");H=P;let D=P.run.waitingApproval||P.run.status==="WaitingApproval",M=V(C,P);if(!D)F(C);else if(P.pendingApproval?.approvalNonce)$.set(M,P.pendingApproval),k.delete(M);else if(!$.get(M)?.approvalNonce)try{let W=await e.getWorkflowApproval(C);x===C&&($.set(M,W),k.delete(M))}catch(W){k.set(M,W.message)}if(P.run.workflowId&&!j.has(P.run.workflowId))try{let W=await e.validateWorkflow(P.run.workflowId);j.set(P.run.workflowId,W)}catch{}x===C&&S()}catch(P){z(),delete L.dataset.wfLocalSig,L.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(P.message)}</div>`}},y=async C=>{try{B=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],_(B),h();let D=C||(x&&B.some(M=>M.runId===x)?x:null)||B.find(M=>!M.isTerminal)?.runId||B[0]?.runId||null;D?await q(D):(x=null,H=null,S())}catch(P){f.innerHTML=`<div class="banner banner-err">${s(P.message)}</div>`}},T=()=>{z(),We("sessionLocalModal")};return Qe({id:"sessionLocalModal",onClose:T}),a.onclick=T,i.onclick=()=>{y()},o.onchange=h,r.onclick=()=>{let C=c.classList.contains("hidden");c.classList.toggle("hidden",!C),C&&v()},l.onchange=()=>{v(l.value)},d.addEventListener("submit",C=>{C.preventDefault(),(async()=>{let P=l.value;if(!P){I("请选择要启动的工作流模板");return}let D=jt(u);for(let M of w)if(M.required&&!(D[M.name]??"").trim()){I(`请填写必填参数：${M.name}`);return}g.disabled=!0,g.textContent="启动中…";try{let W=(await e.startSessionLocalWorkflow({workflowId:P,inputs:Object.keys(D).length>0?D:void 0})).run?.runId;c.classList.add("hidden"),I(W?`已启动轻量流程 ${W}`:"已启动轻量流程"),await y(W)}catch(M){I(`启动失败：${M.message}`)}finally{g.disabled=!1,g.textContent="启动 wfl_* 运行"}})()}),{async open(C){ze("sessionLocalModal");try{C?(c.classList.remove("hidden"),await v(C)):c.classList.add("hidden"),await y()}catch(P){I(`打开轻量流程面板失败：${P.message}`)}},async refreshBadge(){try{let C=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});_(Array.isArray(C?.runs)?C.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await y()}catch{}},resetCaches(){z(),j.clear(),$.clear(),k.clear(),K.clear(),x=null,H=null,B=[],delete L.dataset.wfLocalSig},close:T}}var li=600,di=18e4,An=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),ci=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Mt(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Ns(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function ui(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Ns(e)}/s`}function pi(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Ns(e.downloadedBytes),i=e.totalBytes?` / ${Ns(e.totalBytes)}`:"",o=ui(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${i}${o?` (${o})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function To(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,c=!1,d=!1,l=!1,m=null,u=!1,g=null,f=null,L=!1,B=null,x=null,H,$=!1,k=!1,K=(y,T)=>{if(!y)return!1;if(T!==null&&y.finishedAtUtc){let C=Date.parse(y.finishedAtUtc);if(Number.isFinite(C)&&C<T-5e3)return!1}return!0},j=()=>{We("updateModal")};Qe({id:"updateModal",onClose:j}),a.onclick=j;let p=(y,T)=>{L===y&&!T||(L=y,y&&B===null?B=Date.now():y||(B=null),t.onReconnectingChange(y,T))},w=()=>{H!==void 0&&(window.clearTimeout(H),H=void 0)},A=()=>{w(),H=window.setTimeout(()=>{z()},li)},E=y=>{i=y,m=null,t.onStatusLoaded?.(y)},O=y=>{let T=f,C=K(y.lastResult,T)?y.lastResult:null,P=C?y:{...y,lastResult:null};if(w(),u=!1,g=null,f=null,x=null,p(!1),E(P),q(),C&&(C.rolledBack||!C.succeeded)){let M=C.message||(C.rolledBack?`更新失败并已自动回滚至 ${Mt(C.fromVersion)}`:`更新未成功（${Mt(C.fromVersion)} → ${Mt(C.toVersion)}）`);I(M,{isError:!0,durationMs:12e3});return}let D=Mt(C?.toVersion||P.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),I(`已热更新至 ${D}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(P),I(`已更新至 ${D}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function z(){if(!$){$=!0;try{let y=await e.getUpdateStatus();if(u&&g&&y.bootId&&y.bootId!==g){O(y);return}if(E(y),y.state==="Switching"){u=!0,g||(g=y.bootId),f===null&&(f=Date.now()),p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),q(),A();return}if(An.has(y.state)){q(),A();return}w();let T=u;u=!1,g=null,f=null,p(!1),q(),T&&y.state==="Failed"&&y.errorMessage&&I(`更新失败：${y.errorMessage}`,{isError:!0})}catch{if(u||L||i?.state==="Switching"){if(L||p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(B?Date.now()-B:0)>=di){w(),u=!1,p(!1),x="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",q(),I(x,{isError:!0});return}q(),A()}else w()}finally{$=!1}}}function V(){w(),A()}async function F(){o=!0,m=null,Xt("updateModal")&&q();try{let y=await e.getUpdateStatus();return E(y),An.has(y.state)&&(y.state!=="Checking"&&(u=!0,g||(g=y.bootId),f===null&&(f=Date.now())),y.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),V()),y}catch(y){return m=y.message||"读取更新状态失败",null}finally{o=!1,Xt("updateModal")&&q()}}async function _(){if(!(r||u||L)){r=!0,x=null,m=null,q();try{let y=await e.checkForUpdates();E(y),y.state==="Failed"&&y.errorMessage?I(`检查更新失败：${y.errorMessage}`,{isError:!0}):y.lastCheck&&(y.lastCheck.hasUpdate?I(`发现新版本 ${Mt(y.lastCheck.latestVersion)}`):I("当前已是最新版本"))}catch(y){let T=y.message||"检查更新失败";m=T,I(`检查更新失败：${T}`,{isError:!0})}finally{r=!1,q()}}}async function v(){if(!i||!i.lastCheck?.canApply||u||L)return;let y=i.activeMergeCount>0||i.activeTestCount>0;if(!(l&&y&&!await Ze(`当前仍有 ${i.activeMergeCount} 个在途合并与 ${i.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){g=i.bootId,u=!0,f=Date.now(),x=null,m=null,q();try{let T=await e.applyUpdate(l);if(E(T),T.bootId&&g&&T.bootId!==g){O(T);return}T.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),An.has(T.state)?(q(),V()):(u=!1,g=null,f=null,q(),T.state==="Failed"&&T.errorMessage&&I(`启动热更新失败：${T.errorMessage}`,{isError:!0}))}catch(T){let C=T.message||"触发更新失败";u=!1,g=null,f=null,m=C,q(),I(`触发更新失败：${C}`,{isError:!0})}}}async function h(){if(!c){c=!0,q();try{let y=await e.cancelUpdate();E(y),An.has(y.state)||(w(),u=!1,g=null,f=null,p(!1)),I("已请求取消更新")}catch(y){I(`取消更新失败：${y.message}`,{isError:!0})}finally{c=!1,q()}}}async function S(){if(!d){d=!0,q();try{let y=await e.dismissUpdateResult();E(y)}catch(y){I(`关闭更新结果提示失败：${y.message}`,{isError:!0})}finally{d=!1,q()}}}function q(){if(!Xt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(m||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let te=n.querySelector("#updateRetryLoadBtn");te&&(te.onclick=()=>{F()});return}let y=i,T=y.installMode==="ReleaseBundle",C=T?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',P=sn(y.currentCommit),D=r||L||An.has(y.state),M=L||An.has(y.state),W=!L&&ci.has(y.state),R=T?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(y.effectiveFeedUrl||y.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${D?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(y.gitBranch||"未知分支")}${y.gitUpstream?` → ${s(y.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,Z="";if(y.lastResult){let te=y.lastResult,be=te.rolledBack||!te.succeeded?"banner-err":"banner-ok",xe=te.rolledBack?`上次更新失败，已自动回滚至 ${Mt(te.fromVersion)}`:te.succeeded?`已成功更新：${Mt(te.fromVersion)} → ${Mt(te.toVersion)}`:`上次更新未成功（${Mt(te.fromVersion)} → ${Mt(te.toVersion)}）`;Z=`
        <div class="banner ${be} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(xe)}</strong></div>
            ${te.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(te.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(Xe(te.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${d?"disabled":""}>知道了</button>
        </div>
      `}let ee=x||m||(y.state==="Failed"?y.errorMessage:null),N=ee?`<div class="banner banner-err">${s(ee)}</div>`:"",G="";if(M){let te=pi(y,L),$e=te.percent!==null?`${Math.max(2,Math.min(100,te.percent))}%`:"100%",be=L||y.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",xe=L||y.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Re=L||y.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${y.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";G=`
        <div class="${xe}">
          <div class="test-progress-head">
            <span><strong>${s(te.title)}</strong></span>
            <span class="test-progress-meta">${s(te.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${be}" style="width:${$e};"></span>
          </div>
          ${Re}
          ${W?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${c?"disabled":""}>${c?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let ne="",J=y.lastCheck;if(J&&!L&&y.state!=="Switching")if(!J.hasUpdate)ne=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(Mt(J.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(Xe(J.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let te=[];J.assetSizeBytes&&te.push(`<span class="tag">包体积 ${s(Ns(J.assetSizeBytes))}</span>`),J.latestCommit&&te.push(`<span class="tag mono">${s(sn(J.latestCommit))}</span>`),!T&&J.behindCount>0&&te.push(`<span class="tag tag-hash">落后 ${J.behindCount} 提交</span>`),!T&&J.aheadCount>0&&te.push(`<span class="tag tag-warn">领先 ${J.aheadCount} 提交</span>`),!T&&J.dirtyFileCount>0&&te.push(`<span class="tag tag-warn">未提交改动 ${J.dirtyFileCount} 项</span>`),J.publishedAtUtc&&te.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(Xe(J.publishedAtUtc))}</span>`);let $e=y.activeMergeCount>0||y.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${y.activeMergeCount}</strong> 个在途合并、<strong>${y.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",be=J.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(J.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,xe=J.canApply&&!M?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${l?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";ne=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(Xe(J.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(Mt(J.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(Mt(J.latestVersion))}</strong>
              ${te.join("")}
            </div>
            ${J.releaseNotes?`<pre class="update-notes-pre">${s(J.releaseNotes)}</pre>`:""}
            ${$e}
            ${be}
            ${xe}
          </div>
        `}else!J&&!M&&(ne=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let de=!!(J?.hasUpdate&&J?.canApply&&!D),ve=!!J?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(Mt(y.currentVersion))}</span>
            ${P?`<span class="tag mono" title="${s(y.currentCommit)}">${s(P)}</span>`:""}
            ${C}
          </div>
          ${y.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(Xe(y.builtAtUtc))}</span>`:""}
        </div>
        ${y.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(y.installDirectory)}</div>`:""}
        ${R}
      </div>

      ${Z}
      ${N}
      ${G}
      ${ne}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${D?"disabled":""}>
          ${ye("refresh",13)}<span>${r?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${ve?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${de?"":"disabled"}>
              ${ye("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let me=n.querySelector("#updateEditFeedBtn");me&&(me.onclick=()=>{j(),t.onOpenUpdateFeedSettings()});let X=n.querySelector("#updateDismissResultBtn");X&&(X.onclick=()=>{S()});let ge=n.querySelector("#updateCancelBtn");ge&&(ge.onclick=()=>{h()});let Y=n.querySelector("#updateForceDuringMergeCb");Y&&(Y.onchange=()=>{l=Y.checked});let ae=n.querySelector("#updateCheckBtn");ae&&(ae.onclick=()=>{_()});let re=n.querySelector("#updateApplyBtn");re&&(re.onclick=()=>{v()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=j)}return{open(){ze("updateModal"),q(),F()},close:j,async loadInitialStatus(){try{let y=await e.getUpdateStatus();if(E(y),An.has(y.state)&&(y.state!=="Checking"&&(u=!0,g=y.bootId,f===null&&(f=Date.now())),y.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),V()),!k&&y.lastResult){k=!0;let T=y.lastResult;T.rolledBack?I(`上次更新失败，已自动回滚至 ${Mt(T.fromVersion)}${T.message?`：${T.message}`:""}`,{isError:!0,durationMs:12e3}):T.succeeded?I(`已成功热更新至 ${Mt(T.toVersion)}`,{durationMs:6e3}):I(`上次更新未完成：${T.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return y}catch{return null}}}}var mi=600,xo=6e4;function fi(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} 小时 ${o} 分钟`:`${i} 小时`;let r=Math.floor(i/24),c=i%24;return c>0?`${r} 天 ${c} 小时`:`${r} 天`}function Mo(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,c=null,d="normal",l=null,m=null,u=null,g,f=!1,L=()=>{We("systemModal")};Qe({id:"systemModal",onClose:L}),a.onclick=L;let B=()=>{g!==void 0&&(window.clearTimeout(g),g=void 0)},x=(E,O)=>{d=E,t.onLifecycleModeChange(E,O)},H=()=>{B(),g=window.setTimeout(()=>{$()},mi)};async function $(){if(!(f||d!=="restarting")){f=!0;try{let E=await e.getSystemStatus();if(l&&E.bootId&&E.bootId!==l){B(),i=E,r=null,u=null,l=null,m=null,c=null,x("normal"),e.resumeAutoSync(),Xt("systemModal")&&A(),I(`AgentBoard 已重启完成（PID ${E.pid}）`),await t.onRestartCompleted();return}if((m?Date.now()-m:0)>=xo){B(),u="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",x("normal"),Xt("systemModal")&&A(),I(u,{isError:!0});return}H()}catch{if((m?Date.now()-m:0)>=xo){B(),u="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",x("normal"),Xt("systemModal")&&A(),I(u,{isError:!0});return}H()}finally{f=!1}}}async function k(){if(d!=="restarting"){o=!0,r=null,Xt("systemModal")&&A();try{i=await e.getSystemStatus(),r=null,u=null,d==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(E){r=E.message||"无法连接到 AgentBoard 服务"}finally{o=!1,Xt("systemModal")&&A()}}}function K(E){if(!E)return"";let O=[];return E.runningTaskCount>0&&O.push(`${E.runningTaskCount} 个进行中工单`),E.activeMergeCount>0&&O.push(`${E.activeMergeCount} 个在途合并`),E.activeTestCount>0&&O.push(`${E.activeTestCount} 个在途测试`),O.join("、")}async function j(){if(c||d==="restarting")return;let E=K(i),O=E?`当前仍有 ${E}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Ze(O,"重启 AgentBoard","确认重启",!1)){c="restart",r=null,u=null,l=i?.bootId||null,A();try{let V=await e.restartSystem();!l&&V.bootId&&(l=V.bootId),c=null,m=Date.now(),x("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),A(),H()}catch(V){c=null;let F=V.message||"发起重启失败";r=F,A(),I(`重启失败：${F}`,{isError:!0})}}}async function p(){if(c||d==="restarting")return;let E=K(i),O=E?`当前仍有 ${E}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Ze(O,"关闭 AgentBoard","确认关闭",!0)){c="shutdown",r=null,u=null,A();try{await e.shutdownSystem(),c=null,B(),e.stopAutoSync(),x("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),A(),I("已发送关闭指令，AgentBoard 服务正在停止")}catch(V){c=null;let F=V.message||"发起关闭失败";r=F,A(),I(`关闭失败：${F}`,{isError:!0})}}}async function w(){if(!o){o=!0,r=null,A();try{let E=await e.getSystemStatus();i=E,x("normal"),e.resumeAutoSync(),I(`已重新连接到 AgentBoard（PID ${E.pid}）`),await t.onRestartCompleted()}catch(E){r=E.message||"服务尚未启动，暂时无法连接",I("AgentBoard 服务尚未运行",{isError:!0})}finally{o=!1,Xt("systemModal")&&A()}}}function A(){let E=i,O=d==="restarting",z=d==="stopped",V=!!E?.isUpdating,F=O||z||V||c!==null,_=E?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(Mt(E.version))}</span>
              <span class="tag">${E.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${E.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${E.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${s(E.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${s(Xe(E.startedAtUtc))}">${s(fi(E.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${E.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${E.runningTaskCount} 工单 · ${E.activeMergeCount} 合并 · ${E.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",v="";if(O)v=`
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
      `;else if(z)v=`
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
      `;else if(V)v=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let P=K(E);P&&(v=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(P)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let h=u||r,S=h?`<div class="banner banner-err">${s(h)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${_}
        ${v}
        ${S}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ye("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${F?"disabled":""}>
              ${ye("refresh",13)}<span>${c==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ye("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${F?"disabled":""}>
              ${ye("power",13)}<span>${c==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${z?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||O?"disabled":""}>
              ${ye("refresh",12)}<span>${o?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let q=n.querySelector("#systemRestartBtn");q&&(q.onclick=()=>{j()});let y=n.querySelector("#systemShutdownBtn");y&&(y.onclick=()=>{p()});let T=n.querySelector("#systemRefreshBtn");T&&(T.onclick=()=>{k()});let C=n.querySelector("#systemReconnectBtn");C&&(C.onclick=()=>{w()})}return{open(){ze("systemModal"),A(),d!=="restarting"&&d!=="stopped"&&k()},reconnect(){return w()},getMode(){return d}}}var Rn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Io(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function Po(e,t={}){let n=Io(t.initialColor||Rn[0]);e.innerHTML=`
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
        ${Rn.map(d=>`
          <button type="button" class="color-preset-dot ${d.toLowerCase()===n?"is-active":""}" data-preset-color="${d}" style="background:${d};" title="${d}" aria-label="选择颜色 ${d}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),c=(d,l)=>{n=Io(d,n),a.value=n,o.value=n,i.style.background=n;for(let m of r)m.classList.toggle("is-active",(m.dataset.presetColor||"").toLowerCase()===n);l&&t.onChange?.(n)};a.addEventListener("input",()=>{c(a.value,!0)}),o.addEventListener("input",()=>{let d=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&c(d,!0)}),o.addEventListener("blur",()=>{c(o.value,!0)});for(let d of r)d.onclick=()=>{c(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>c(d,!1)}}function Eo(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),c=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),l=document.getElementById("tagDesc"),m=document.getElementById("tagDefaultModelHost"),u=document.getElementById("tagDefaultPreset"),g=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),L=document.getElementById("tagWorkflowMeta"),B=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),H=document.getElementById("tagSortOrder"),$=document.getElementById("tagDeletePolicy"),k=Po(d,{initialColor:Rn[0]}),K=null,j=null,p=null,w=[],A=[],E={},O=0,z=async(S=!0,q)=>{try{let y=++O;E=S?{...E,...jt(B)}:{};let T=q!==void 0?q||"":f.value;T&&!Array.from(f.options).some(P=>P.value===T)&&(f.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(T)}">${s(T)}</option>`,f.value=T);try{w=await rn(e,K?.activeRepositoryId)}catch{w=[]}if(y!==O)return;f.innerHTML=on(w,T,"（不指定 / 继承父级或默认）"),f.value=T;let C=w.find(P=>P.canonicalRef===T);if(L.textContent=C?[C.description,C.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!T){A=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{A=await ln(e,T)}catch{A=[]}if(y!==O)return;B.innerHTML=wn(A,E,!1,"tag")}catch{}},V=(S,q="")=>{if(!K)return;let y=Zt(K.snapshot?.tags||[]);c.innerHTML=['<option value="">（根级标签）</option>',...y.filter(P=>P.tag.id!==S).map(P=>`<option value="${P.tag.id}">${"　".repeat(P.depth)}${s(P.tag.name)}</option>`)].join("");let T=wt(K);p?p.setState({boardState:K,adapterName:T,value:q,includeTierOptions:!0}):p=Ot(m,{transport:e,boardState:K,adapterName:T,value:q,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let C=[...new Set(["default",...K.config?.verifyPresets||[],"skip"])];u.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...C.map(P=>`<option value="${s(P)}">${P==="default"?"默认验证":P==="skip"?"跳过验证":s(P)}</option>`)].join("")},F=(S=null)=>{j=null,o.textContent=S?`新建子标签（父标签 #${S}）`:"新建标签",i.reset(),k.setValue(Rn[0]),H.value="0",g.value="",E={},f.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',f.value="",V(null,""),c.value=S?String(S):"",z(!1,"")},_=S=>{j=S.id,o.textContent=`编辑标签 #${S.id}：${S.name}`,V(S.id,S.defaultModel||""),r.value=S.name,c.value=S.parentId?String(S.parentId):"",k.setValue(S.color||Rn[0]),l.value=S.description||"",u.value=S.defaultVerifyPreset||"",g.value=S.defaultRequireWalkthrough===!0?"true":S.defaultRequireWalkthrough===!1?"false":"",E=S.defaultWorkflowInputs?{...S.defaultWorkflowInputs}:{},x.value=S.promptHint||"",H.value=String(S.sortOrder||0),z(!0,S.defaultWorkflowId||"")},v=()=>{if(!K)return;let S=K.snapshot?.tags||[],q=Zt(S);if(q.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=q.map(({tag:T,depth:C})=>`
      <div class="tag-tree-row" style="padding-left:${C*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(T.color)};"></span>
          <strong>${s(T.name)}</strong>
          ${T.defaultModel?`<span class="tag">${s(T.defaultModel)}</span>`:""}
          ${T.defaultVerifyPreset?`<span class="tag">${s(T.defaultVerifyPreset)}</span>`:""}
          ${T.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(an(T.defaultWorkflowId))}</span>`:""}
          ${T.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':T.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${T.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${T.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${T.id}">删</button>
        </div>
      </div>
    `).join("");let y=new Map((K.snapshot?.tags||[]).map(T=>[T.id,T]));a.querySelectorAll("[data-add-child]").forEach(T=>{T.onclick=()=>F(Number(T.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(T=>{T.onclick=()=>{let C=y.get(Number(T.dataset.editTag));C&&_(C)}}),a.querySelectorAll("[data-del-tag]").forEach(T=>{T.onclick=()=>{let C=Number(T.dataset.delTag);(async()=>{try{await e.deleteTag(C,$.value),I("标签已移除"),j===C&&F(),await t()}catch(P){I(`删除失败：${P.message}`)}})()}})},h=()=>{p?.destroy(),p=null,We("tagModal")};return Qe({id:"tagModal",onClose:h}),document.getElementById("closeTagModalBtn").onclick=h,document.getElementById("resetTagFormBtn").onclick=()=>F(),f.onchange=()=>{E={},z(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let S=await e.seedDefaultTags();I(S.createdCount>0?`已补充导入 ${S.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(S){I(`导入默认标签失败：${S.message}`)}})()},i.addEventListener("submit",S=>{S.preventDefault(),(async()=>{try{let q=c.value?Number(c.value):null,y={name:r.value.trim(),color:k.getValue()||Rn[0],description:l.value.trim(),sortOrder:Number(H.value)||0},T=p?.getValue()||"",C=f.value?kn({...E,...jt(B)}):void 0;j!==null?(q!==null?y.parentId=q:y.clearParentId=!0,T?y.defaultModel=T:y.clearDefaultModel=!0,u.value?y.defaultVerifyPreset=u.value:y.clearDefaultVerifyPreset=!0,g.value==="true"?y.defaultRequireWalkthrough=!0:g.value==="false"?y.defaultRequireWalkthrough=!1:y.clearDefaultRequireWalkthrough=!0,f.value?(y.defaultWorkflowId=f.value,C?y.defaultWorkflowInputs=C:y.clearDefaultWorkflowInputs=!0):(y.clearDefaultWorkflowId=!0,y.clearDefaultWorkflowInputs=!0),x.value.trim()?y.promptHint=x.value.trim():y.clearPromptHint=!0,await e.updateTag(j,y),I("标签已更新")):(q!==null&&(y.parentId=q),T&&(y.defaultModel=T),u.value&&(y.defaultVerifyPreset=u.value),g.value==="true"?y.defaultRequireWalkthrough=!0:g.value==="false"&&(y.defaultRequireWalkthrough=!1),f.value&&(y.defaultWorkflowId=f.value,C&&(y.defaultWorkflowInputs=C)),x.value.trim()&&(y.promptHint=x.value.trim()),await e.createTag(y),I("标签已创建")),F(),await t()}catch(q){I(`保存标签失败：${q.message}`)}})()}),{open(S){K=S,F(),v(),ze("tagModal",{focusSelector:"#tagName"})},refresh(S){K=S,n.classList.contains("hidden")||(p?.setState({boardState:S}),v())}}}function Bo(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),c=document.getElementById("inDesc"),d=document.getElementById("inPriority"),l=document.getElementById("inMode"),m=document.getElementById("taskWorkflowLockNotice"),u=document.getElementById("taskWorkflowWrap"),g=document.getElementById("inWorkflowId"),f=document.getElementById("inWorkflowMeta"),L=document.getElementById("inWorkflowInputsHost"),B=document.getElementById("inAutoMerge"),x=document.getElementById("inParentTask"),H=document.getElementById("taskTierShortcutHost"),$=document.getElementById("inAdapter"),k=document.getElementById("inModelSelectorHost"),K=document.getElementById("inPreset"),j=document.getElementById("inRequireWalkthrough"),p=document.getElementById("publishFieldWrap"),w=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),E=document.getElementById("depSearchInput"),O=document.getElementById("depShowDone"),z=document.getElementById("depSelectedChips"),V=document.getElementById("depPicker"),F=document.getElementById("submitTaskBtn"),_=document.getElementById("taskAddImgBtn"),v=document.getElementById("taskAddFileBtn"),h=document.getElementById("taskAttImageInput"),S=document.getElementById("taskAttFileInput"),q=document.getElementById("taskAttDropZone"),y=document.getElementById("taskAttEmptyHint"),T=document.getElementById("taskAttList"),C=null,P=null,D=new Set,M=new Set,W=[],R=new Set,Z=0,ee=!1,N=!1,G=!1,ne=!1,J=!1,de=null,ve=!0,me="",X=null,ge=[],Y=[],ae={},re=0;j.onchange=()=>{G=!0};let ue=()=>!!P?.workflowRunId,te=async(fe=!0,ce)=>{try{let Se=l.value==="Workflow",Ee=ue();if(m.classList.toggle("hidden",!Ee),l.disabled=Ee,g.disabled=Ee,u.classList.toggle("hidden",!Se),!Se){f.textContent="",L.classList.add("hidden"),L.innerHTML="";return}let Ve=++re;ae=fe?{...ae,...jt(L)}:{};let Fe=ce!==void 0?ce||"":g.value||P?.workflowId||"";Fe&&!Array.from(g.options).some(Ie=>Ie.value===Fe)&&(g.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(Fe)}">${s(Fe)}</option>`,g.value=Fe);try{ge=await rn(e,C?.activeRepositoryId)}catch{ge=[]}if(Ve!==re)return;g.innerHTML=on(ge,Fe),g.value=Fe;let we=ge.find(Ie=>Ie.canonicalRef===Fe);if(f.textContent=we?[we.description,we.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Fe?"":"请选择要执行的工作流模板",!Fe){Y=[],L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{Y=await ln(e,Fe)}catch{Y=[]}if(Ve!==re)return;L.innerHTML=wn(Y,ae,Ee,"task")}catch{}},$e=()=>{$n(H,C,{adapterName:$.value,model:de||X?.getValue()||""},{onSelectTier:(ce,Se)=>{if(ee=!0,ve=!1,de=ce,Se.isConfigured){if(C?.adapters?.some(Ee=>Ee.name.toLowerCase()===Se.adapterName.toLowerCase())){let Ee=C.adapters.find(Ve=>Ve.name.toLowerCase()===Se.adapterName.toLowerCase()).name;$.value=Ee}_e($.value,Se.model)}else _e($.value,ce),I(`${ce.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);$e()},onOpenTierConfig:n?()=>{n()}:void 0});let fe=H.querySelector(".tier-shortcut-bar");if(fe&&C){let ce=wt(C),Se=C.config?.defaultModel||"pro",Ee=document.createElement("button");Ee.type="button",Ee.className=`btn btn-xs${ve?" btn-primary":""}`,Ee.title=`跟随当前默认配置（${ce} / ${Se}），默认配置变更时未开始工单会自动同步`,Ee.textContent=ve?"✓ 跟随默认":"跟随默认",Ee.onclick=()=>{ee=!0,ve=!0,de=null,$.value=ce,_e(ce,Se)},fe.appendChild(Ee)}},be=()=>JSON.stringify({title:r.value,desc:c.value,priority:d.value,mode:l.value,workflowId:g.value,workflowInputs:l.value==="Workflow"?{...ae,...jt(L)}:{},autoMerge:B.value,parent:x.value,adapter:$.value,model:X?.getValue()||"",preset:K.value,walkthrough:j.checked,publish:w.checked,deps:[...D].sort((fe,ce)=>fe-ce),tags:[...M].sort((fe,ce)=>fe-ce),attIds:W.map(fe=>fe.id)}),xe=()=>a.classList.contains("hidden")?!1:Z>0||R.size>0?!0:be()!==me,Re=()=>{y.classList.toggle("hidden",W.length>0||Z>0);let fe=Z>0?`<span class="tag tag-wait">⏳ 正在上传 ${Z} 个附件...</span>`:"";T.innerHTML=Ss(W,e)+fe,Un(T,W,e,{onRemovePending:async ce=>{W=W.filter(Se=>Se.id!==ce.id),Re(),R.has(ce.id)&&(R.delete(ce.id),await e.deleteAttachment(ce.id).catch(()=>{}))}})},Ne=async fe=>{if(fe.length!==0){Z+=fe.length,Re();try{let ce=await as(fe,e,{maxCount:50,currentCount:W.length});for(let Se of ce)W.push(Se),R.add(Se.id);ce.length>0&&I(`已添加 ${ce.length} 个附件`)}catch(ce){I(`上传附件失败：${ce.message}`)}finally{Z=Math.max(0,Z-fe.length),Re()}}};_.onclick=()=>{h.value="",h.click()},v.onclick=()=>{S.value="",S.click()},h.onchange=()=>{let fe=h.files?Array.from(h.files):[];fe.length>0&&Ne(fe)},S.onchange=()=>{let fe=S.files?Array.from(S.files):[];fe.length>0&&Ne(fe)},Sn(q,fe=>{Ne(fe)}),Sn(c,fe=>{Ne(fe)}),c.addEventListener("paste",fe=>{let ce=qn(fe.clipboardData);ce.length>0&&(fe.preventDefault(),Ne(ce))});let _e=(fe,ce)=>{if(!C)return;let Se=C.modelsByAdapter?.[fe]||[],Ee=ce||Se[0]?.modelId||"";X?X.setState({boardState:C,adapterName:fe,value:Ee}):X=Ot(k,{transport:e,boardState:C,adapterName:fe,value:Ee,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ee=!0,ve=!1,de=null,$e()}}),$e()},Pt=()=>{if(!C)return;let fe=Zt(C.snapshot.tags||[]);if(fe.length===0){A.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}A.innerHTML=fe.map(({tag:ce,depth:Se})=>{let Ee=M.has(ce.id)?"checked":"",Ve=[ce.defaultModel?`模型:${ce.defaultModel}`:"",ce.defaultVerifyPreset?`验证:${ce.defaultVerifyPreset}`:"",ce.defaultWorkflowId?`工作流:${ce.defaultWorkflowId}`:"",ce.defaultRequireWalkthrough===!0?"需WT":ce.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Se*14+4}px;">
          <input type="checkbox" value="${ce.id}" ${Ee} />
          <span class="color-dot" style="background:${s(ce.color)};"></span>
          <span>${s(ce.name)}</span>
          ${Ve?`<span class="task-id">(${s(Ve)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(ce=>{ce.onchange=()=>{let Se=Number(ce.value);ce.checked?M.add(Se):M.delete(Se),!P&&C&&Rt(C.snapshot?.tags||[])}})},Rt=fe=>{let ce=new Map(fe.map(we=>[we.id,we])),Se=null,Ee=null,Ve=null,Ue=null,Fe=null;for(let we of M){let Ie=we,ut=new Set;for(;Ie&&!ut.has(Ie);){ut.add(Ie);let Ce=ce.get(Ie);if(!Ce)break;!Se&&Ce.defaultModel&&(Se=Ce.defaultModel),!Ee&&Ce.defaultVerifyPreset&&(Ee=Ce.defaultVerifyPreset),!Ue&&Ce.defaultWorkflowId?(Ue=Ce.defaultWorkflowId,Ce.defaultWorkflowInputs&&Object.keys(Ce.defaultWorkflowInputs).length>0&&(Fe={...Ce.defaultWorkflowInputs})):!Fe&&Ce.defaultWorkflowInputs&&Object.keys(Ce.defaultWorkflowInputs).length>0&&(Fe={...Ce.defaultWorkflowInputs}),Ve===null&&typeof Ce.defaultRequireWalkthrough=="boolean"&&(Ve=Ce.defaultRequireWalkthrough),Ie=Ce.parentId}}if(!ee&&Se){let we=Pn(Se);if(we&&C){ve=!1,de=we;let Ie=ns(C,we);if(Ie.isConfigured){let ut=(C.adapters||[]).find(Ce=>Ce.name.toLowerCase()===Ie.adapterName.toLowerCase());ut&&($.value=ut.name),_e($.value,Ie.model)}else _e($.value,Se)}else ve=!1,de=null,_e($.value,Se)}else if(!ee&&!Se&&C){ve=!0,de=null;let we=wt(C);$.value=we,_e(we,C.config?.defaultModel||"pro")}if(!N&&Ee&&(K.value=Ee),!G){let we=!!x.value;j.checked=we?!1:Ve!==null?Ve:!!C?.config?.requireWalkthroughByDefault}!ne&&!J&&(Ue?(l.value="Workflow",ae=Fe?{...Fe}:{},te(!0,Ue)):l.value==="Workflow"&&(l.value="AutoImplement",g.value="",ae={},te(!1,"")))},Oe=()=>{if(!C)return;let fe=C.snapshot?.tasks||[],ce=new Map((C.snapshot?.tags||[]).map(we=>[we.id,we])),Se=new Map(fe.map(we=>[we.id,we])),Ee=E.value.trim().toLowerCase(),Ve=O.checked,Ue=P?.id??-1;D.size===0?z.innerHTML='<span class="task-id">未选择前置工单</span>':(z.innerHTML=[...D].map(we=>{let Ie=Se.get(we),ut=Ie?`#${Ie.id} ${Ie.title}`:`#${we}`;return`<span class="chip">#${we} ${s(Ie?Ie.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${we}" title="${s(ut)}">×</button></span>`}).join(""),z.querySelectorAll("[data-remove-dep]").forEach(we=>{we.onclick=()=>{D.delete(Number(we.dataset.removeDep)),Oe()}}));let Fe=fe.filter(we=>!we.isArchived&&we.id!==Ue&&we.status!=="Cancelled").filter(we=>Ve||we.status!=="Done"||D.has(we.id)).filter(we=>{if(!Ee)return!0;let Ie=Ee.startsWith("#")?Ee.slice(1):Ee,ut=(we.tagIds||[]).map(Ce=>ce.get(Ce)?.name||"").join(" ").toLowerCase();return String(we.id).includes(Ie)||we.title.toLowerCase().includes(Ee)||(xt[we.status]||we.status).toLowerCase().includes(Ee)||ut.includes(Ee)}).sort((we,Ie)=>{let ut=we.status==="Done"?1:0,Ce=Ie.status==="Done"?1:0;return ut!==Ce?ut-Ce:Ie.id-we.id});V.innerHTML=Fe.length>0?Fe.slice(0,80).map(we=>{let Ie=D.has(we.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${we.id}" ${Ie} />
              <span class="status-badge st-${s(we.status)}">${s(xt[we.status]||we.status)}</span>
              <span class="task-key task-key-sm">#${we.id}</span>
              <span class="picker-text">${s(we.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',V.querySelectorAll('input[type="checkbox"]').forEach(we=>{we.onchange=()=>{let Ie=Number(we.value);we.checked?D.add(Ie):D.delete(Ie),Oe()}})};$.onchange=()=>{ee=!0,ve=!1,de=null;let fe=$.value,ce=X?.getValue()||"",Se=C?.modelsByAdapter?.[fe]||[],Ee=Se.some(Ve=>Ve.modelId.toLowerCase()===ce.toLowerCase());_e(fe,Ee?ce:Se[0]?.modelId||ce)},K.onchange=()=>{N=!0},l.onchange=()=>{ne=!0,te(!0)},g.onchange=()=>{J=!0,ae={},te(!1,g.value)},x.onchange=()=>{!P&&C&&Rt(C.snapshot?.tags||[])},E.oninput=Oe,O.onchange=Oe;let zt=(fe,ce,Se,Ee,Ve,Ue)=>{C=fe,$.innerHTML=(fe.adapters||[]).map(Ie=>`<option value="${s(Ie.name)}">${s(Ie.displayName||Ie.name)} (${Ie.isAvailable?"就绪":"未连"})</option>`).join(""),$.value=Ee;let Fe=[...new Set(["default",...fe.config?.verifyPresets||[],"skip"])];K.innerHTML=Fe.map(Ie=>`<option value="${s(Ie)}">${Ie==="default"?"默认验证":Ie==="skip"?"跳过验证":s(Ie)}</option>`).join(""),K.value=Fe.includes(Ue)?Ue:"default";let we=(fe.snapshot?.tasks||[]).filter(Ie=>!Ie.isArchived&&Ie.id!==ce&&Ie.status!=="Cancelled");x.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...we.map(Ie=>`<option value="${Ie.id}">#${Ie.id} [${s(xt[Ie.status]||Ie.status)}] ${s(Ie.title)}</option>`)].join(""),x.value=Se?String(Se):"",_e(Ee,Ve),E.value="",O.checked=!1,Pt(),Oe()},qe=(fe,ce=null,Se)=>{P=null,ee=!1,N=!1,G=!1,ne=!1,J=!1,ve=!0,de=null,D=new Set,M=new Set,W=[],R=new Set,Z=0,Y=[],ae={},i.textContent=ce?`派发子工单（父工单 #${ce}）`:"新建工单",F.textContent="创建工单",p.classList.remove("hidden"),o.reset(),d.value="50",l.value="AutoImplement",l.disabled=!1,g.disabled=!1,g.innerHTML='<option value="">— 请选择工作流模板 —</option>',g.value="",B.value=fe.config.autoMergeByDefault?"true":"false",j.checked=ce?!1:!!fe.config.requireWalkthroughByDefault,w.checked=!0,zt(fe,null,ce,wt(fe),fe.config.defaultModel||"pro","default"),te(!1,""),Re(),Se?.title&&(r.value=Se.title),Se?.description&&(c.value=Se.description),me=be(),ze("taskModal",{focusSelector:"#inTitle"})},Ke=(fe,ce,Se)=>{if(P=ce,ee=!1,N=!0,G=!0,ne=!0,J=!!ce.workflowId,Y=[],ae=ce.workflowInputs?{...ce.workflowInputs}:{},ve=ce.modelSource==="default",de=ce.modelSource?.startsWith("tier:")?Pn(ce.modelSource.slice(5)):null,D=new Set(ce.dependencyIds||[]),M=new Set(ce.tagIds||[]),W=Se?[...Se]:[],R=new Set,Z=0,i.textContent=`编辑工单 #${ce.id}`,F.textContent="保存修改",p.classList.add("hidden"),r.value=ce.title,c.value=ce.description,d.value=String(ce.priority),!Array.from(l.options).some(Ue=>Ue.value===ce.executionMode)&&ce.executionMode){let Ue=document.createElement("option");Ue.value=ce.executionMode,Ue.textContent=ce.executionMode,Ue.hidden=!0,l.appendChild(Ue)}l.value=ce.executionMode||"AutoImplement";let Ve=ce.workflowId||"";if(g.innerHTML=Ve?`<option value="">— 请选择工作流模板 —</option><option value="${s(Ve)}">${s(Ve)}</option>`:'<option value="">— 请选择工作流模板 —</option>',g.value=Ve,B.value=ce.autoMerge?"true":"false",j.checked=!!ce.requireWalkthrough,zt(fe,ce.id,ce.parentTaskId??null,ce.adapterName,ce.model,ce.verifyPreset),te(!0,Ve),Re(),me=be(),ze("taskModal",{focusSelector:"#inTitle"}),!Se){let Ue=ce.id;e.getTask(Ue).then(Fe=>{if(P?.id===Ue&&Fe?.detail?.attachments){let we=W.filter(Ie=>R.has(Ie.id));W=[...Fe.detail.attachments,...we],Re(),me=be()}}).catch(()=>{})}},st=()=>{let fe=[...R];R.clear();for(let ce of fe)e.deleteAttachment(ce).catch(()=>{})},tt=()=>{st(),X?.destroy(),X=null,We("taskModal"),P=null,W=[]};return Qe({id:"taskModal",onClose:tt,hasUnsavedChanges:xe,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=tt,document.getElementById("cancelTaskModalBtn").onclick=tt,o.addEventListener("submit",fe=>{fe.preventDefault(),(async()=>{try{let ce=$.value,Se=X?.getValue()||"",Ee=!!X?.isCustomValue(),Ve=!!X?.shouldSaveCustom();if(!Se){I("请选择或输入有效的模型 ID");return}if(Ee&&Ve&&await e.saveModel(ce,Se,Se,"开单时保存的自定义模型"),Z>0){I("请等待附件上传完成后再提交");return}let Ue=x.value,Fe=Ue?Number(Ue):void 0,we=W.map(Q=>Q.id),Ie=ue();if(l.value==="Workflow"&&!g.value&&!Ie){I("选择工作流编排模式时必须指定工作流模板");return}let ut;if(!Ie&&l.value==="Workflow"&&g.value){let Q={...ae,...jt(L)};for(let oe of Y)if(oe.required&&!(Q[oe.name]??"").trim()){I(`请填写工作流必填参数：${oe.name}`);return}ut=kn(Q)}let Ce={title:r.value.trim(),description:c.value.trim(),priority:Number(d.value),executionMode:l.value,autoMerge:B.value==="true",requireWalkthrough:j.checked,verifyPreset:K.value,dependencyIds:[...D],tagIds:[...M],attachmentIds:we};if(P)Ie?delete Ce.executionMode:l.value==="Workflow"&&g.value?(Ce.workflowId=g.value,ut?Ce.workflowInputs=ut:P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(Ce.clearWorkflowInputs=!0)):(P.workflowId&&(Ce.clearWorkflowId=!0),P.workflowInputs&&Object.keys(P.workflowInputs).length>0&&(Ce.clearWorkflowInputs=!0)),ee&&(ve?Ce.useDefaultModel=!0:de?(Ce.adapterName="auto",Ce.model=de):(Ce.adapterName=ce,Ce.model=Se)),Fe?Ce.parentTaskId=Fe:Ce.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(P.status)||delete Ce.dependencyIds,await e.updateTask(P.id,Ce),R.clear(),I(`工单 #${P.id} 已保存修改`);else{ve||(de?(Ce.adapterName="auto",Ce.model=de):ee&&(Ce.adapterName=ce,Ce.model=Se)),Fe&&(Ce.parentTaskId=Fe),l.value==="Workflow"&&g.value&&(Ce.workflowId=g.value,ut&&(Ce.workflowInputs=ut)),Ce.publishImmediately=w.checked;let Q=await e.createTask(Ce);R.clear(),I(`已创建工单 #${Q.id}`)}tt(),await t()}catch(ce){I(`操作失败：${ce.message}`)}})()}),{openCreate:qe,openEdit:Ke,refresh:fe=>{C=fe,a.classList.contains("hidden")||(X?.setState({boardState:fe}),$e())},close:tt}}function Co(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),c=document.getElementById("closeTestProfilerBtn"),d="radar",l=null,m=null,u=null,g="",f="",L=!1,B="Tools/Testing/SmartTest.json",x=!1,H=()=>{a.classList.toggle("active",d==="radar"),i.classList.toggle("active",d==="slow"),o.classList.toggle("active",d==="smart")},$=()=>{if(H(),x&&!l&&d!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}d==="radar"?k():d==="slow"?K():j()},k=()=>{if(!l){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let O=l.latestProfile,z=l.activeDiagnostics||[],V=l.recentRuns||[],F=(l.flakyTests||[]).filter(D=>D.flakyTransitions>0).length,_=O?`${Number(O.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(O.parallelismEfficiencyRatio??0)*100)}%)`:"-",v=O?rt(O.wallDurationMs):"-",h=O?`${O.totalCases} 项（${O.failedCases} 失败）`:"暂无明细",S=z.length>0?z.map(D=>`
            <div class="prof-diag-card ${D.severity==="Error"?"prof-diag-err":D.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(D.code)}</span>
                <strong>${s(D.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(D.message)}</div>
              ${D.suggestion?`<div class="prof-diag-sug">💡 ${s(D.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',q=Array.isArray(O?.stepProfiles)?O.stepProfiles:[],y=O&&q.length>0?`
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
              ${q.map(D=>`
                <tr class="${D.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(D.stepCommand)}">${D.isSerialBottleneck?"⚠ ":""}${s(D.shortLabel)}</td>
                  <td>${s(rt(D.wallDurationMs))}</td>
                  <td>${D.cumulativeCaseDurationMs>0?s(rt(D.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${D.allocatedCores} 核</td>
                  <td>${(D.effectiveParallelism??0)>0?`${Number(D.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${D.totalCases>0?`${D.totalCases}${D.failedCases>0?` (${D.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",T=Math.max(1,...V.map(D=>D.wallDurationMs)),C=V.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${V.length} 次）</span></div>
        <div class="prof-trend-list">
          ${V.slice().reverse().map(D=>{let M=Math.max(4,Math.round(D.wallDurationMs/T*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${D.taskId} · ${s(D.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${D.failedCases>0?"is-fail":""}" style="width:${M}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(rt(D.wallDurationMs))} · ${Number(D.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(v)}</div>
          <div class="prof-kpi-sub">${s(h)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(_)}</div>
          <div class="prof-kpi-sub">${O?`配额 ${O.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${z.length}</div>
          <div class="prof-kpi-sub">${l.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${F}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${S}</div>
      ${y}
      ${C}
    `;let P=document.getElementById("profCreateOptTaskBtn");P&&(P.onclick=()=>{let D=[];if(z.length>0){D.push("## 检测到的测试瓶颈告警");for(let M of z)D.push(`- [${M.code}] ${M.title}: ${M.message}${M.suggestion?`（建议：${M.suggestion}）`:""}`);D.push("")}if((l?.slowestSuites||[]).length>0){D.push("## Top 慢测试套件/类");for(let M of(l?.slowestSuites||[]).slice(0,8))D.push(`- ${M.suiteKey}: 中位 ${(M.medianDurationMs/1e3).toFixed(1)}s（占比 ${M.sharePercent}% / ${M.caseCount} 用例）`)}E(),t("优化高耗时测试套件与并行分片效率",D.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},K=()=>{let O=l?.slowestSuites||[],z=l?.latestProfile?.topSlowCases||[],V=l?.flakyTests||[],F=O.length>0?`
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
              ${O.map(h=>{let S=h.deltaVsBaselineMs?`${h.deltaVsBaselineMs>0?"+":""}${rt(h.deltaVsBaselineMs)}`:"-",q=(h.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(h.suiteKey)}</td>
                    <td>${s(rt(h.medianDurationMs))}</td>
                    <td>${s(rt(h.latestDurationMs))}</td>
                    <td ${q}>${s(S)}</td>
                    <td>${h.caseCount}</td>
                    <td>${Number(h.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',_=z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${z.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${z.map(h=>`
                <tr>
                  <td class="mono">${s(h.suiteKey)}</td>
                  <td class="mono">${s(h.caseName)}</td>
                  <td>${s(rt(h.durationMs))}</td>
                  <td>${s(h.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",v=V.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${V.map(h=>`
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
      ${F}
      ${_}
      ${v}
    `},j=()=>{let O=m?.configHealth||l?.configHealth,z=O?`${O.status}${O.hotReloaded?" · 已热重载":""}`:"未检测",V=m?.previewSteps||[],F=(u?.projectGraph?.length?u.projectGraph:m?.projectGraph)||[],_=u?JSON.stringify(u.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(z)}</strong>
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

      ${V.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${V.length} 步${m?.detectedPreset?` · 识别生态 ${s(m.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${V.map(C=>`
                <tr>
                  <td>${C.index}</td>
                  <td>${s(C.shortLabel)}</td>
                  <td class="mono">${C.parallelBatchId?s(C.parallelBatchId):"串行"}${C.overrideMaxCpuCores?` · ${C.overrideMaxCpuCores}核(off=${C.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(C.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${F.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${F.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${F.slice(0,20).map(C=>{let P=Array.isArray(C.coveredTestIds)?C.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(C.name)}</strong></td>
                    <td>${C.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(C.directoryPrefix||C.relativePath)}</td>
                    <td class="mono">${P.length>0?s(P.join(", ")):"-"}</td>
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
        <pre class="log-file-pre mono" style="max-height:220px;">${s(_)}</pre>
      `:""}
    `;let v=document.getElementById("profPresetSelect");v.value=g,v.onchange=()=>{g=v.value};let h=document.getElementById("profChangedPathsInput");h.onchange=()=>{f=h.value};let S=document.getElementById("profForceFullCb");S.onchange=()=>{L=S.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{w()},document.getElementById("profGenerateDraftBtn").onclick=()=>{A(!1)};let q=document.getElementById("profWritePathInput");q&&(q.onchange=()=>{B=q.value.trim()||"Tools/Testing/SmartTest.json"});let y=document.getElementById("profCopyDraftBtn");y&&_&&(y.onclick=()=>{kt(_,"已复制推荐 SmartTest JSON")});let T=document.getElementById("profWriteDraftBtn");T&&(T.onclick=()=>{(async()=>{let C=(q?.value||B).trim()||"Tools/Testing/SmartTest.json";await Ze(`确定将自动生成的推荐分片配置写入仓库文件 ${C} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await A(!0,C)})()})},p=async()=>{x=!0;try{$(),l=await e.getTestProfiler(15,15)}catch(O){I(`加载测试性能画像失败：${O.message}`)}finally{x=!1;try{$()}catch(O){I(`渲染测试性能画像失败：${O.message}`)}}},w=async()=>{try{let O=f.split(/[,;\n]/).map(z=>z.trim()).filter(Boolean);m=await e.previewSmartTest({preset:g||void 0,changedPaths:O.length>0?O:void 0,forceFull:L}),$()}catch(O){I(`预览智能分片失败：${O.message}`)}},A=async(O,z)=>{try{u=await e.generateSmartTest({preset:g||void 0,writeFile:O,outputPath:z||B}),O?(I(u.writtenFilePath?`已写入 ${u.writtenFilePath}`:"已写入推荐配置文件"),await w()):$()}catch(V){I(`生成推荐分片配置失败：${V.message}`)}},E=()=>{We("testProfilerModal")};return Qe({id:"testProfilerModal",onClose:E}),c.onclick=E,r.onclick=()=>{d==="smart"?w():p()},a.onclick=()=>{d="radar",$()},i.onclick=()=>{d="slow",$()},o.onclick=()=>{d="smart",$(),m||w()},{open:async()=>{d="radar",ze("testProfilerModal"),await p()},reset:()=>{l=null,m=null,u=null},close:E}}var Ro="agentboard.theme",ua=new Set,xn=gi(),Lo=null,Ao=!1;function gi(){try{let e=window.localStorage.getItem(Ro);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function hi(e){try{window.localStorage.setItem(Ro,e)}catch{}}function Ho(){return xn}function ma(){return xn==="light"||xn==="dark"?xn:Lo||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function pa(){let e=ma(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=xn,t.style.colorScheme=e;for(let n of ua)n(e,xn);return e}function Do(){if(!Ao&&(Ao=!0,pa(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{xn==="system"&&pa()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Wo(e){return xn=e,hi(e),pa()}function Fo(e){return ua.add(e),()=>ua.delete(e)}function fa(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var vi=new Set(["Draft","Blocked","Queued"]),yi=new Set(["Planning","Running","Waiting","MergeQueued"]),bi=new Set(["Done","Cancelled"]),No=8,Wt=null;function Gn(e){Wt&&Wt.container===e&&(e.removeEventListener("scroll",Wt.onScroll),e.removeEventListener("click",Wt.onClick),e.removeEventListener("keydown",Wt.onKeyDown),Wt.resizeObserver&&Wt.resizeObserver.disconnect(),Wt.scrollRafId!==null&&window.cancelAnimationFrame(Wt.scrollRafId),Wt.measureRafId!==null&&window.cancelAnimationFrame(Wt.measureRafId),Wt=null),delete e.dataset.vboardMounted}function _o(e,t){let n=Wt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Vo(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=Array.isArray(i?.tasks)?i.tasks:[],c=Array.isArray(i?.tags)?i.tags:[],d=new Map(c.map(T=>[T.id,T])),l=new Map;for(let T of i?.scheduledTasks||[])if(T.hasOverlapWarning&&T.lastTaskId){let C=l.get(T.lastTaskId)||[];C.push(T),l.set(T.lastTaskId,C)}let m=new Set(i?.staleSessionTaskIds||[]),u=i?.sessionActivities||{},g=i?.unreadMessageCounts||{},f=Pi(r,i?.subtaskProgressByTaskId),L=Oa(t.testQueue),B=qa(o),x=o?.active??null,H=new Map(r.map(T=>[T.id,T])),$=i?.statusEnteredAtUtcByTaskId||{},k={boardState:t,taskById:H,tagById:d,blockingSchedulesByTaskId:l,staleSet:m,sessionActivities:u,unreadCounts:g,subtaskProgressMap:f,testRunByTaskMap:L,mergeEntryByTaskMap:B,activeMerge:x,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},K=T=>!T.isArchived&&(T.status==="Failed"||T.status==="PlanReady"||T.status==="Waiting"&&T.waitKind==="WorkflowApproval"),j=r.filter(K).sort((T,C)=>{let P=qo(T,$),D=qo(C,$);return P-D||T.id-C.id}),p=r.filter(T=>!T.isArchived&&!K(T)),w=Uo(p),A=jo(w),E=p.filter(T=>vi.has(T.status)).length,O=p.filter(T=>yi.has(T.status)).length,z=p.filter(T=>bi.has(T.status)).length,V=p.filter(T=>T.status==="Done").map(T=>T.id),F=r.filter(T=>!!T.isArchived),_=n.archivedSectionExpanded?F.length:i.archivedTaskCount??F.length,v=n.archivedSectionExpanded?Uo(F,"desc"):[],h=jo(v),S=wi(e,k,a),q=e.clientWidth||window.innerWidth||1024;S.lastContainerWidth>0&&Math.abs(q-S.lastContainerWidth)>12&&S.measuredHeights.clear(),S.lastContainerWidth=q,S.ctx=k,S.callbacks=a,S.mainParentIds=A,S.archivedParentIds=h,S.doneIds=V,S.sectionTaskIds={attention:j.map(T=>T.id),main:p.map(T=>T.id),archived:n.archivedSectionExpanded?F.map(T=>T.id):[]};let y=ki({attentionTasks:j,mainTasksCount:p.length,mainForest:w,mainParentIds:A,notStartedCount:E,inProgressCount:O,completedCount:z,doneIds:V,archivedCountDisplay:_,archivedForest:v,archivedParentIds:h,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:S.sectionTaskIds,containerWidth:q});S.orderedVisibleTaskIds=y.filter(T=>T.kind==="task-row").map(T=>T.task.id),S.items=y,ha(S),Os(S,!0)}function wi(e,t,n){if(Wt&&Wt.container===e&&e.dataset.vboardMounted==="1")return Wt;Gn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Os(o,!1)}))},onClick:r=>xi(r,o),onKeyDown:r=>Mi(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),ha(o),Os(o,!0)):Os(o,!1)}),o.resizeObserver.observe(e)),Wt=o,o}function ki(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:c,completedCount:d,doneIds:l,archivedCountDisplay:m,archivedForest:u,archivedParentIds:g,archivedExpanded:f,collapsedTaskIds:L,selectedTaskIds:B,sectionTaskIds:x,containerWidth:H}=e,$=p=>{let w=x[p]||[];if(w.length===0)return"";let A=w.filter(z=>B.has(z)).length,E=A>0&&A===w.length,O=A>0&&A<w.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${p}" title="${E?"取消全选本分区工单":`全选本分区全部 ${w.length} 条工单`}">
        <input type="checkbox" class="section-select-check${O?" is-partial":""}" data-section-select="${p}" ${E?"checked":""} />
      </label>
    `},k=n.filter(p=>p.status==="Failed").length,K=n.filter(p=>p.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${k>0?`<span class="tag tag-err">需介入 ${k}</span>`:""}
          ${K>0?`<span class="tag tag-warn">待审核 ${K}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ye("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((p,w)=>{t.push({kind:"task-row",key:`task:att:${p.id}`,section:"attention",task:p,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:w===n.length-1,estimatedHeight:ga(p,H)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("main")}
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
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${ye("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${ye("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${l.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${ye("archive",13)}<span>归档已完成 (${l.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let j=Oo(i,L);if(j.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):j.forEach((p,w)=>{t.push({kind:"task-row",key:`task:main:${p.node.task.id}`,section:"main",task:p.node.task,depth:p.depth,hasChildren:p.hasChildren,isExpanded:p.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:p.node.parentInSameSection,isLastInSection:w===j.length-1,estimatedHeight:ga(p.node.task,H)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&u.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?$("archived"):""}
          <span class="section-collapse-caret">${ye(f?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${m}</span>
          <span class="text-faint">${f?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${f&&g.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ye("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ye("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),f){let p=Oo(u,L);p.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):p.forEach((w,A)=>{t.push({kind:"task-row",key:`task:arch:${w.node.task.id}`,section:"archived",task:w.node.task,depth:w.depth,hasChildren:w.hasChildren,isExpanded:w.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:w.node.parentInSameSection,isLastInSection:A===p.length-1,estimatedHeight:ga(w.node.task,H)})})}return t}function ga(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function ha(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function $i(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function Os(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=$i(e.offsets,a,n),c=r;for(;c<n-1&&e.offsets[c+1]<o;)c++;let d=Math.max(0,r-No),l=Math.min(n-1,c+No);if(!t&&d===e.lastRenderStart&&l===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=l;let m=[];for(let g=d;g<=l;g++)m.push(Ti(e.items[g],e.ctx));let u=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(u)}px, 0)`,e.windowEl.innerHTML=m.join(""),Ln(),Si(e,d)}function Si(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let c=0;c<n.length;c++){let d=n[c],l=d.dataset.vkey;if(!l)continue;let m=d.offsetHeight;if(m>0){let u=e.measuredHeights.get(l);(u===void 0||Math.abs(u-m)>=1)&&(e.measuredHeights.set(l,m),i=!0)}}if(!i)return;ha(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function Ti(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let c=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",l=e.hasItems?"is-has-items":"is-empty",m=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${c} ${l} ${m} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let c=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${c} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let c=0;c<n;c++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=Ii(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function xi(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let B=a.dataset.sectionSelect,x=t.sectionTaskIds[B]||[];t.callbacks.onToggleSectionSelection(x,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let c=n.closest(".card-open-folder-btn");if(c){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(c.dataset.taskId));return}let d=n.closest("[data-toggle-tree]");if(d){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(d.dataset.toggleTree));return}let l=n.closest(".card-force-wake");if(l){e.stopPropagation(),t.callbacks.onForceWake(Number(l.dataset.taskId));return}let m=n.closest(".card-archive-btn");if(m){e.stopPropagation(),t.callbacks.onArchiveTask(Number(m.dataset.taskId),m.dataset.nextArchived==="true");return}let u=n.closest(".card-approve-btn");if(u){e.stopPropagation(),t.callbacks.onApprovePlan(Number(u.dataset.taskId));return}let g=n.closest(".card-retry-btn");if(g){e.stopPropagation(),t.callbacks.onRetryTask(Number(g.dataset.taskId));return}let f=n.closest(".card-start-now-btn");if(f){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(f.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let B=[...t.doneIds];if(B.length===0)return;(async()=>await Ze(`确定将当前看板中全部 ${B.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(B))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let L=n.closest(".task-row-card");if(L&&L.dataset.taskId){let B=Number(L.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(B,!t.ctx.selectedTaskIds.has(B),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(B)}}function Mi(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Oo(e,t){let n=[],a=(i,o)=>{for(let r of i){let c=r.children.length>0,d=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:c,isExpanded:d}),c&&d&&a(r.children,o+1)}};return a(e,0),n}function qo(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function Uo(e,t="asc"){let n=new Map(e.map(m=>[m.id,m])),a=new Map,i=[];for(let m of e)if(m.parentTaskId&&n.has(m.parentTaskId)&&m.parentTaskId!==m.id){let u=a.get(m.parentTaskId)||[];u.push(m),a.set(m.parentTaskId,u)}else i.push(m);let o=t==="desc"?(m,u)=>u.id-m.id:(m,u)=>m.id-u.id;i.sort(o);for(let m of a.values())m.sort((u,g)=>u.id-g.id);let r=new Set,c=(m,u)=>{r.add(m.id);let g=a.get(m.id)||[],f=[];for(let L of g)r.has(L.id)||f.push(c(L,!0));return{task:m,children:f,parentInSameSection:u}},d=i.map(m=>c(m,!1)),l=e.filter(m=>!r.has(m.id)).sort(o);for(let m of l)r.has(m.id)||d.push(c(m,!1));return d}function jo(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function Ii(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",r=e.status==="Waiting"&&e.waitKind==="UserPaused",c=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],l=i&&(c==="WaitingVerify"||d?.kind==="WaitingTest"),m=i&&(o||l||c==="WaitingApproval"||e.status==="Running"&&!e.sessionId),u=m||r?!1:t.staleSet.has(e.id),g=(m||r)&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,f=t.unreadCounts[String(e.id)]||0,L=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,B=t.boardState.snapshot.mergeLockTaskId===e.id,x=t.testRunByTaskMap.get(e.id),H=r?"card-st-UserPaused":`card-st-${e.status}`,$=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",k=a.length>0?"card-schedule-warn":"",K=e.isArchived?"card-is-archived":"",j=t.selectedTaskIds.has(e.id),p=j?"card-is-selected":"",w="";n.isTreeSection&&(n.hasChildren?w=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ye(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:w='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let A="";e.status==="Failed"&&e.lastError?A=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(A=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let E=[];if(n.showEnteredWait){let v=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,h=Math.max(0,(Date.now()-new Date(v).getTime())/1e3);E.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ye("clock",12)}
        <span data-live-since="${s(v)}" data-live-prefix="已等待 ">已等待 ${s(ht(h))}</span>
      </span>
    `)}if(e.status==="Waiting")if(r){let v=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";E.push(`
        <span class="telemetry-pill is-paused" title="${s(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${ye("moon",12)}
          <span>💤 已休眠 · ${s(v)}</span>
        </span>
      `)}else if(o)E.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${ye("check",12)}
          <span>待人工审批</span>
        </span>
      `);else{let v=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(h=>`#${h}`).join(","):"信箱";E.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${ye("clock",12)}
          <span>等 ${s(v)} · ${s($s(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let O=xs(t.subtaskProgressMap.get(e.id),"row");if(O&&E.push(O),e.status==="MergeQueued"){let v=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,h=t.mergeEntryByTaskMap.get(e.id),S=Ms(v,h,x);S&&E.push(`<div class="row-progress-slot">${S}</div>`)}else{let v=is(x,e.status,!0);v&&E.push(`<div class="row-progress-slot">${v}</div>`)}let z=Bi(g,u);z&&E.push(z);let V=[];e.parentTaskId&&!n.parentInSameSection&&V.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ye("arrow-up",10)}#${e.parentTaskId}</span>`),f>0&&V.push(`<span class="tag tag-msg">${ye("mail",11)}<span>${f}</span></span>`),L>0&&V.push(`<span class="tag" title="含 ${L} 个附件">${ye("paperclip",11)}<span>${L}</span></span>`),e.requireWalkthrough?V.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${ye("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ye("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&V.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${ye("file-text",11)}<span>WT</span></span>`),B&&V.push(`<span class="tag tag-warn">${ye("lock",11)}<span>合并锁</span></span>`);for(let v of a)V.push(`<span class="tag tag-err" title="${s(v.overlapWarningMessage||"")}">${ye("alert",11)}<span>阻塞:${s(v.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&V.push('<span class="tag tag-plan">仅Plan</span>'),i){let v=an(e.workflowId)||"Workflow";V.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(v)}</span>`),l?V.push('<span class="tag tag-plan">Verify步骤</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&V.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&V.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(v=>`#${v}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?V.push(`<span class="tag tag-hash">${s(sn(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&V.push(`<span class="tag tag-branch">分支@${s(sn(e.deliveredBranchHash))}</span>`);let F=(e.tagIds||[]).map(v=>t.tagById.get(v)).filter(v=>!!v);for(let v of F.slice(0,2))V.push(`<span class="tag tag-custom" style="border-color:${s(v.color)};color:${s(v.color)};">${s(v.name)}</span>`);F.length>2&&V.push(`<span class="tag">+${F.length-2}</span>`);let _=[];return _.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ye("folder",12)}</button>`),!e.isArchived&&Ei(e,t)&&_.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ye("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&_.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ye("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&_.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ye("check",11)}<span>批准开工</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&_.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ye("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&_.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ye("archive",12)}<span>归档</span></button>`),e.isArchived&&_.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ye("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${H} ${k} ${K} ${p}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${j?"checked":""} />
        </label>
        ${w}
        <span class="task-key ${$}">#${e.id}</span>
        <span class="status-badge st-${s(r?"UserPaused":e.status)}">${s(ws(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${A}
        </div>
      </div>
      <div class="row-center">
        ${E.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${V.join("")}</div>
        <span class="row-model-hint" title="优先级 P${e.priority} · 模型 ${s(e.model)}">P${e.priority} · ${s(e.model)}</span>
        ${_.length>0?`<div class="row-actions">${_.join("")}</div>`:""}
      </div>
    </article>
  `}function Pi(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=Ts(o);r&&n.set(i,r)}return n}function Ei(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Bi(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ye("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ye("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ye("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ye("alert",11)}<span>疑卡住</span></span>`:""}}var va=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ya=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],ba=80,Hn=new Set,Vt="full",zo="",Ko=0,Go=0,vt=0,At=0,wa=0,hs=null;function vs(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Ci(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(i=>`<span class="badge badge-muted" title="输入 ${(i.inputTokens??0).toLocaleString()} / 输出 ${(i.outputTokens??0).toLocaleString()} / 缓存 ${(i.cachedTokens??0).toLocaleString()}">${s(i.key)}: ${vs(i.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(i=>`<span class="badge badge-info">${s(i.key)} (${i.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${vs(e.totalTokens)}</strong> <span class="text-faint">(入 ${vs(e.totalInputTokens)} / 出 ${vs(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${vs(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Li=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Ai(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=ya[ya.length-1];for(let m of ya)if(m>=o){r=m;break}let c=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/r)*r,l=[];for(let m=d;m<=t;m+=r){let u=(m-e)/a*100;u>=0&&u<=100&&l.push({ms:m,pct:u,label:ks(m,c)})}return(l.length===0||l[0].pct>14)&&l.unshift({ms:e,pct:0,label:ks(e,c)}),l[l.length-1].pct<86&&l.push({ms:t,pct:100,label:ks(t,c)}),l}function Qo(e,t,n,a){hs&&(hs.disconnect(),hs=null),e.className="timeline-page";let i=Array.isArray(n)?n:[],o=Array.isArray(t?.tasks)?t.tasks:[],r=new Map(i.map(G=>[G.id,G])),c=new Date(t.windowStartUtc).getTime(),d=Math.max(c+6e4,new Date(t.windowEndUtc).getTime()),l=`${a.rangePreset}|${a.includeArchived}`;zo!==l||At<=vt||vt<c-12e4||At>d+3e5?(zo=l,vt=c,At=d):Math.abs(At-Go)<9e4&&Math.abs(vt-Ko)<9e4?(vt=c,At=d):(vt=Math.max(c,Math.min(vt,d-6e4)),At=Math.min(d,Math.max(vt+6e4,At))),Ko=c,Go=d;let m=t.excludedArchivedTaskCount??0,u=Li.map(G=>`
    <button type="button" class="view-btn ${a.rangePreset===G.key?"active":""}" data-tl-range="${G.key}">${G.label}</button>
  `).join(""),g=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${m>0?` (${m})`:""}</button>`,f=va.map(G=>`
      <button type="button" class="legend-item legend-toggle ${Hn.has(G.key)?"is-hidden":""}" data-series-toggle="${G.key}" title="点击开关该曲线">
        <i class="${G.swatchClass}" style="border-top-color:${G.color};"></i>
        <span>${s(G.label)}</span>
      </button>
    `).join(""),L=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(G=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Wn[G]};"></i>
      ${s(xt[G])}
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

    ${Ci(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${f}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Vt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${Vt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${Vt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Vt==="mini"?"is-mini":Vt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
  `;let B=e.querySelector("#tlWorkspace"),x=e.querySelector("#tlChartBand"),H=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),k=e.querySelector("#tlTopAxisTrack"),K=e.querySelector("#tlTopTicks"),j=e.querySelector("#tlBottomTicks"),p=e.querySelector("#tlScroll"),w=e.querySelector("#tlRowsHost"),A=e.querySelector("#tlCrosshairLine"),E=e.querySelector("#tlCrosshairPill"),O=e.querySelector("#tlChartTooltip"),z=Date.now(),V=t.concurrencySeries||[],F=V.map(G=>new Date(G.atUtc).getTime()),_=[],v=()=>k.getBoundingClientRect(),h=()=>window.innerWidth<=640?60:44,S=()=>{let G=Math.max(240,k.clientWidth||640);_=Ai(vt,At,G);let ne=_.map((J,de)=>`<span class="tl-tick-label ${de===0&&J.pct<4?"is-first":de===_.length-1&&J.pct>96?"is-last":""}" style="left:${J.pct.toFixed(3)}%;">${s(J.label)}</span>`).join("");K.innerHTML=ne,j.innerHTML=ne},q=()=>{if(Vt==="collapsed")return;let G=Math.max(240,Math.floor($.clientWidth||k.clientWidth||640)),ne=Vt==="mini"?64:154,J=10,ve=Math.max(24,ne-J-8),me=Math.max(1,At-vt),X=va.filter(qe=>!Hn.has(qe.key)),ge=V.reduce((qe,Ke)=>Math.max(qe,Ke.activeExecutionCount,Ke.activeTestCount??0,Ke.queuedTestCount??0,Ke.waitingCount,Ke.mergeQueuedCount,Ke.planReadyCount),0),Y=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ge+1,2),ae=qe=>(qe-vt)/me*G,re=qe=>J+ve-qe/Y*ve;H.innerHTML=`<span>${Y}</span>${Vt==="full"?`<span>${Math.round(Y/2)}</span>`:""}<span>0</span>`;let ue=ve/Y,te=Math.min(3.2,Math.max(1.8,ue*.22)),$e=J+2,be=J+ve-1.5,xe=new Map;for(let qe of X)xe.set(qe.key,new Array(V.length));for(let qe=0;qe<V.length;qe++){let Ke=V[qe],st=new Map;for(let tt of X){let it=tt.pick(Ke),fe=st.get(it)||[];fe.push(tt),st.set(it,fe)}for(let[tt,it]of st.entries()){let fe=re(tt),ce=it.length;for(let Se=0;Se<ce;Se++){let Ee=fe;ce>1?Ee=tt===0?be-(ce-1-Se)*te:fe+(Se-(ce-1)/2)*te:tt===0&&(Ee=be),xe.get(it[Se].key)[qe]=Math.max($e,Math.min(be,Ee))}}}let Re=qe=>{if(V.length===0)return"";let Ke=xe.get(qe.key);if(!Ke||Ke.length===0)return"";let st=`M ${ae(F[0]).toFixed(1)} ${Ke[0].toFixed(1)}`;for(let tt=1;tt<V.length;tt++){let it=Ke[tt-1].toFixed(1),fe=ae(F[tt]).toFixed(1),ce=Ke[tt].toFixed(1);st+=` L ${fe} ${it} L ${fe} ${ce}`}return st},Ne=()=>{if(V.length===0||Hn.has("active"))return"";let qe=`M ${ae(F[0]).toFixed(1)} ${re(V[0].activeExecutionCount).toFixed(1)}`;for(let it=1;it<V.length;it++){let fe=re(V[it-1].activeExecutionCount).toFixed(1),ce=ae(F[it]).toFixed(1),Se=re(V[it].activeExecutionCount).toFixed(1);qe+=` L ${ce} ${fe} L ${ce} ${Se}`}let Ke=ae(F[V.length-1]).toFixed(1),st=ae(F[0]).toFixed(1),tt=(J+ve).toFixed(1);return`${qe} L ${Ke} ${tt} L ${st} ${tt} Z`},_e=_.map(qe=>{let Ke=qe.pct/100*G;return`<line x1="${Ke.toFixed(1)}" y1="${J}" x2="${Ke.toFixed(1)}" y2="${(J+ve).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Pt=[0,Math.round(Y/2),Y].filter((qe,Ke,st)=>st.indexOf(qe)===Ke).map(qe=>{let Ke=re(qe);return`<line x1="0" y1="${Ke.toFixed(1)}" x2="${G}" y2="${Ke.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Rt=re(t.maxConcurrency),Oe=Ne(),zt=X.map(qe=>{let Ke=Re(qe);if(!Ke)return"";let st=qe.dashArray?` stroke-dasharray="${qe.dashArray}"`:"";return`<path d="${Ke}" fill="none" stroke="${qe.color}" stroke-width="${qe.strokeWidth}"${st} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${G}" height="${ne}" viewBox="0 0 ${G} ${ne}" class="concurrency-svg" preserveAspectRatio="none">
        ${Pt}
        ${_e}
        <line x1="0" y1="${Rt.toFixed(1)}" x2="${G}" y2="${Rt.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Oe?`<path d="${Oe}" fill="rgba(94,139,255,0.14)" />`:""}
        ${zt}
      </svg>
    `},y=()=>{let G=o.length;if(G===0){w.style.paddingTop="0px",w.style.paddingBottom="0px",w.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let ne=h(),J=Math.max(1,At-vt),de=G>ba,ve=0,me=G;if(de){let Y=p.clientHeight||480,ae=Math.ceil(Y/ne);ve=Math.max(0,Math.floor(p.scrollTop/ne)-8),me=Math.min(G,ve+ae+16),w.style.paddingTop=`${ve*ne}px`,w.style.paddingBottom=`${Math.max(0,G-me)*ne}px`}else w.style.paddingTop="0px",w.style.paddingBottom="0px";let X=_.map(Y=>`<span class="gantt-gridline" style="left:${Y.pct.toFixed(3)}%;"></span>`).join(""),ge=o.slice(ve,me);w.innerHTML=ge.map(Y=>{let ae=(Y.tagIds||[]).slice(0,1).map(te=>{let $e=r.get(te);return $e?`<span class="tag tag-custom" style="border-color:${s($e.color)};color:${s($e.color)};">${s($e.name)}</span>`:""}).join(""),re=(Y.spans||[]).map(te=>{let $e=new Date(te.startedAtUtc).getTime(),be=te.endedAtUtc?new Date(te.endedAtUtc).getTime():z;if(be<=vt||$e>=At)return"";let xe=Math.max(vt,$e),Re=Math.min(At,be);if(Re<=xe)return"";let Ne=(xe-vt)/J*100,_e=Math.max(.45,(Re-xe)/J*100),Pt=Wn[te.status]||"#64748b",Rt=Math.max(0,(be-$e)/1e3),Oe=`${xt[te.status]||te.status}（第 ${te.attempt} 次）
${Xe(te.startedAtUtc)} ~ ${te.endedAtUtc?Xe(te.endedAtUtc):"进行中"}
耗时：${ht(Rt)}${te.note?`
说明：${te.note}`:""}`;return`<div class="gantt-seg" style="left:${Ne.toFixed(3)}%;width:${_e.toFixed(3)}%;background:${Pt};" title="${s(Oe)}"></div>`}).join(""),ue=Y.currentStatus==="Failed"?"task-key-err":Y.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${Y.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${Y.taskId}</span>
              <span class="gantt-title" title="${s(Y.title)}">${s(Y.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(Y.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(xt[Y.currentStatus]||Y.currentStatus)}</span>
              ${ae}
            </div>
          </div>
          <div class="gantt-track">
            ${X}
            <div class="gantt-bar-wrap">${re}</div>
          </div>
        </div>
      `}).join("")},T=()=>{S(),q(),y()},C=(G,ne)=>{let J=v(),de=B.getBoundingClientRect();if(J.width<=0)return;let ve=G-J.left;if(ve<0||ve>J.width){P();return}let me=J.left-de.left+ve,X=(Vt==="collapsed"?k:x).getBoundingClientRect().top-de.top,ge=p.getBoundingClientRect().bottom-de.top;A.style.top=`${Math.max(0,Math.round(X))}px`,A.style.height=`${Math.max(0,Math.round(ge-X))}px`,A.style.transform=`translateX(${me.toFixed(1)}px)`,A.classList.remove("hidden");let Y=ve/J.width,ae=vt+Y*(At-vt);E.textContent=Zs(ae);let re=Math.max(58,Math.min(J.width-58,ve));if(E.style.left=`${re.toFixed(0)}px`,E.classList.remove("hidden"),ne&&V.length>0&&Vt!=="collapsed"){let ue=0;for(let _e=0;_e<F.length&&F[_e]<=ae;_e++)ue=_e;let te=V[ue],$e=va.map(_e=>`
        <div class="chart-tooltip-row" ${Hn.has(_e.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${_e.color};"></i>${s(_e.label)}</span>
          <span class="chart-tooltip-val">${_e.pick(te)}</span>
        </div>
      `).join("");O.innerHTML=`
        <div class="chart-tooltip-time">${s(Zs(ae))}</div>
        ${$e}
      `,O.classList.remove("hidden");let be=O.offsetWidth||180,xe=x.getBoundingClientRect().top-de.top+8,Re=me+12,Ne=Re+be>de.width-8?Math.max(8,me-be-12):Re;O.style.top=`${Math.round(xe)}px`,O.style.left=`${Math.round(Ne)}px`}else O.classList.add("hidden")},P=()=>{A.classList.add("hidden"),E.classList.add("hidden"),O.classList.add("hidden")},D=(G,ne=.5)=>{let J=Math.max(6e4,d-c),de=At-vt,ve=Math.min(J,6e4),me=Math.max(ve,Math.min(J,de*G)),ge=vt+de*ne-me*ne,Y=ge+me;ge<c&&(ge=c,Y=Math.min(d,ge+me)),Y>d&&(Y=d,ge=Math.max(c,Y-me)),vt=ge,At=Y,T()},M=()=>{vt=c,At=d,T()},W=e.querySelector("#tlToggleArchivedBtn");W&&(W.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(G=>{G.onclick=()=>{let ne=G.dataset.tlRange;ne&&ne!==a.rangePreset&&a.onChangeRangePreset(ne)}}),e.querySelectorAll("[data-series-toggle]").forEach(G=>{G.onclick=()=>{let ne=G.dataset.seriesToggle;Hn.has(ne)?(Hn.delete(ne),G.classList.remove("is-hidden")):(Hn.add(ne),G.classList.add("is-hidden")),q()}}),e.querySelectorAll("[data-chart-mode]").forEach(G=>{G.onclick=()=>{Vt=G.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ne=>ne.classList.toggle("active",ne===G)),x.classList.toggle("is-mini",Vt==="mini"),x.classList.toggle("is-collapsed",Vt==="collapsed"),T()}}),e.querySelector("#tlZoomInBtn").onclick=()=>D(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>D(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>M(),k.ondblclick=()=>M();let R=null,Z=0,ee=0;k.onmousedown=G=>{R=G.clientX,Z=vt,ee=At;let ne=de=>{if(R===null)return;let ve=Math.max(1,k.clientWidth),me=de.clientX-R,X=ee-Z,ge=-(me/ve)*X,Y=Z+ge,ae=ee+ge;Y<c&&(Y=c,ae=c+X),ae>d&&(ae=d,Y=Math.max(c,d-X)),vt=Y,At=ae,T()},J=()=>{R=null,window.removeEventListener("mousemove",ne),window.removeEventListener("mouseup",J)};window.addEventListener("mousemove",ne),window.addEventListener("mouseup",J)};let N=(G,ne)=>{if(ne&&!G.ctrlKey&&!G.metaKey)return;G.preventDefault();let J=v(),de=J.width>0?Math.max(0,Math.min(1,(G.clientX-J.left)/J.width)):.5;D(G.deltaY>0?1.35:.74,de)};if(k.addEventListener("wheel",G=>N(G,!1),{passive:!1}),B.addEventListener("wheel",G=>N(G,!0),{passive:!1}),$.onmousemove=G=>C(G.clientX,!0),p.onmousemove=G=>C(G.clientX,!1),B.onmouseleave=()=>P(),w.onclick=G=>{let ne=G.target.closest(".gantt-row");ne&&ne.dataset.taskId&&a.onSelectTask(Number(ne.dataset.taskId))},p.onscroll=()=>{wa=p.scrollTop,o.length>ba&&y()},T(),p.scrollTop=wa,o.length>ba&&wa>0&&y(),typeof ResizeObserver<"u"){let G=Math.floor(k.clientWidth);hs=new ResizeObserver(()=>{let ne=Math.floor(k.clientWidth);ne>0&&Math.abs(ne-G)>=6&&(G=ne,T())}),hs.observe(k)}}var Xo="agentboard.workflow.nodes.v1",qs="agentboard.workflow.clipboard.v1",vn=null,ka=new Set,Yo=!1;function Mn(e){return JSON.parse(JSON.stringify(e))}function Ri(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Xo&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function $a(){for(let e of ka)try{e()}catch{}}function Zo(e){if(ka.add(e),!Yo&&typeof window<"u"){Yo=!0;try{window.addEventListener("storage",t=>{t.key===qs&&(vn=er(),$a())})}catch{}}return()=>{ka.delete(e)}}function er(){try{let e=window.localStorage.getItem(qs);if(!e)return null;let t=JSON.parse(e);return Ri(t)?t:null}catch{return null}}function Us(){if(vn)return vn;let e=er();return e&&(vn=e),vn}function tr(){vn=null;try{window.localStorage.removeItem(qs)}catch{}$a()}function nr(e){vn=Mn(e);try{window.localStorage.setItem(qs,JSON.stringify(vn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(vn,null,2)).catch(()=>{})}catch{}$a()}function Hi(e){let t=[],n=(a,i,o,r)=>{let c=(i||"").trim();c&&t.push({edgeKind:a,target:c,branchName:o,exitName:r})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,i]of Object.entries(e.exits||{}))n("subflowExit",i,void 0,a);return t}function Di(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,i;for(;(i=a.exec(n))!==null;)t.add(i[1]);for(let o of e){if(!o.when)continue;let r=/\binputs\.([a-zA-Z0-9_-]+)/g,c;for(;(c=r.exec(o.when))!==null;)t.add(c[1])}return t}function Sa(e,t,n){let a=new Set(t),i=(e.steps||[]).filter(H=>a.has(H.id));if(i.length===0)return null;let o=new Map,r=new Map;for(let H of i)o.set(H.id,0),r.set(H.id,[]);let c=[];for(let H of i)for(let $ of Hi(H))a.has($.target)?$.target!==H.id&&(r.get(H.id).push($.target),o.set($.target,(o.get($.target)||0)+1)):jn($.target)||c.push({fromStepId:H.id,edgeKind:$.edgeKind,branchName:$.branchName,exitName:$.exitName,originalTarget:$.target});let d=i.filter(H=>(o.get(H.id)||0)===0).map(H=>H.id),l=[],m=[...d],u=new Set(m),g=new Map(o);for(;m.length>0;){let H=m.shift();l.push(H);for(let $ of r.get(H)||[]){let k=(g.get($)||1)-1;g.set($,k),k<=0&&!u.has($)&&(u.add($),m.push($))}}for(let H of i)u.has(H.id)||l.push(H.id);let f=new Map(i.map(H=>[H.id,H])),L=l.map(H=>Mn(f.get(H))),B=Di(L),x={};for(let H of B)e.inputs&&e.inputs[H]&&(x[H]=Mn(e.inputs[H]));return{type:Xo,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:L,referencedInputs:x,entryStepIds:d.length>0?d:[L[0].id],danglingEdges:c}}function Jo(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function sr(e,t){let n=Object.keys(t).filter(r=>t[r]!==r);if(n.length===0)return e;n.sort((r,c)=>c.length-r.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(Jo).join("|")})(\\.|\\s*\\}\\})`,"g"),i=new RegExp(`(\\bsteps\\.)(${n.map(Jo).join("|")})(\\.)`,"g"),o=(r,c)=>{if(typeof r=="string"){let d=r.replace(a,(l,m,u,g)=>`${m}${t[u]||u}${g}`);return c==="expression"&&(d=d.replace(i,(l,m,u,g)=>`${m}${t[u]||u}${g}`)),d}if(Array.isArray(r))return r.map(d=>o(d));if(r&&typeof r=="object"){let d={};for(let[l,m]of Object.entries(r))l==="againstStepId"&&typeof m=="string"&&t[m]?d[l]=t[m]:d[l]=o(m,l);return d}return r};return o(e)}function Wi(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),i=2;for(;t.has(`${a}_${i}`);)i++;let o=`${a}_${i}`;return t.add(o),o}function ar(e,t,n={}){let a=Mn(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let i=new Set(a.steps.map($=>$.id)),o=new Set(i),r=new Set(t.steps.map($=>$.id)),c={};for(let $ of t.steps)c[$.id]=Wi($.id,o);let d={},l=($,k,K,j,p)=>{let w=d[$]||[];w.push({fromStepId:$,edgeKind:k,branchName:j,exitName:p,originalTarget:K,suggestedTarget:i.has(K)?K:void 0}),d[$]=w},m=($,k,K,j,p)=>{let w=(K||"").trim();if(w){if(jn(w))return w;if(r.has(w))return c[w];l($,k,w,j,p)}},u=[];for(let $ of t.steps){let k=sr(Mn($),c),K=c[$.id];if(k.id=K,k.next&&(k.next=m(K,"next",k.next)),k.onApprove&&(k.onApprove=m(K,"onApprove",k.onApprove)),k.onReject&&(k.onReject=m(K,"onReject",k.onReject)),k.onPass&&(k.onPass=m(K,"onPass",k.onPass)),k.onFail&&(k.onFail=m(K,"onFail",k.onFail)),k.onMergeFail&&(k.onMergeFail=m(K,"onMergeFail",k.onMergeFail)),k.onMaxIterations&&(k.onMaxIterations=m(K,"onMaxIterations",k.onMaxIterations)),Array.isArray(k.branches)&&(k.branches=k.branches.map(j=>({...j,target:m(K,"decisionBranch",j.target,j.name)||""}))),k.exits&&typeof k.exits=="object"){let j={};for(let[p,w]of Object.entries(k.exits)){let A=m(K,"subflowExit",w,void 0,p);A&&(j[p]=A)}k.exits=j}u.push(k)}let g=null,f=t.entryStepIds[0]?c[t.entryStepIds[0]]:u[0]?.id;if(n.anchorStepId&&f){let $=a.steps.find(k=>k.id===n.anchorStepId);if($){let k=Qt($.kind);k==="agent"?($.next=f,g=$.id):k==="approval"?($.onApprove=f,g=$.id):(k==="verify"||k==="publish")&&($.onPass=f,g=$.id)}}a.steps.push(...u),!a.entry&&f&&(a.entry=f);let L=[];for(let[$,k]of Object.entries(t.referencedInputs||{}))a.inputs[$]||(a.inputs[$]=Mn(k),L.push($));let B=Object.entries(c).filter(([$,k])=>$!==k).length,x=Object.values(d).reduce(($,k)=>$+k.length,0),H=[`已粘贴 ${u.length} 个节点`];return B>0&&H.push(`重命名 ${B} 个冲突 ID`),L.length>0&&H.push(`自动导入 ${L.length} 个 inputs`),g&&H.push(`已接在 ${g} 后`),x>0&&H.push(`${x} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:u.map($=>$.id),renamedMap:c,importedInputNames:L,danglingByStep:d,anchoredFrom:g,summary:H.join(" · ")}}function or(e,t,n,a){let i=Sa(e,t,e.id);if(!i||i.steps.length===0)return null;let o=new Set(i.steps.map(l=>l.id)),r=[],c=l=>{let m=l.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return r.includes(m)||r.push(m),m},d=Mn(i.steps).map(l=>{let m=(u,g,f)=>{let L=(g||"").trim();return L?o.has(L)||jn(L)?L:c(f||(u==="onFail"||u==="onReject"?"fail":"done")):void 0};if(l.next&&(l.next=m("next",l.next)),l.onApprove&&(l.onApprove=m("onApprove",l.onApprove)),l.onReject&&(l.onReject=m("onReject",l.onReject)),l.onPass&&(l.onPass=m("onPass",l.onPass)),l.onFail&&(l.onFail=m("onFail",l.onFail)),l.onMergeFail&&(l.onMergeFail=m("onMergeFail",l.onMergeFail)),l.onMaxIterations&&(l.onMaxIterations=m("onMaxIterations",l.onMaxIterations)),l.exits&&typeof l.exits=="object"){let u={};for(let[g,f]of Object.entries(l.exits)){let L=m("subflowExit",f,g);L&&(u[g]=L)}l.exits=u}return Array.isArray(l.branches)&&(l.branches=l.branches.map(u=>({...u,target:m("decisionBranch",u.target,u.name)||c(u.name||"done")}))),l});return r.length===0&&r.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:i.entryStepIds[0]||d[0].id,maxTotalSteps:25,inputs:i.referencedInputs,exits:r,steps:d}}function rr(e,t,n){let a=n.trim();if(!a||a===t)return e;let i={[t]:a},o=sr(Mn(e),i);o.entry===t&&(o.entry=a);for(let r of o.steps||[]){if(r.id===t&&(r.id=a),r.next===t&&(r.next=a),r.onApprove===t&&(r.onApprove=a),r.onReject===t&&(r.onReject=a),r.onPass===t&&(r.onPass=a),r.onFail===t&&(r.onFail=a),r.onMergeFail===t&&(r.onMergeFail=a),r.onMaxIterations===t&&(r.onMaxIterations=a),Array.isArray(r.branches))for(let c of r.branches)c.target===t&&(c.target=a);if(r.exits)for(let c of Object.keys(r.exits))r.exits[c]===t&&(r.exits[c]=a)}return o}var Fi=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function tn(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var dt=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),It=(e,t,n,a,i={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${i.type||"text"}"${i.cls?` class="${i.cls}"`:""} value="${s(String(n))}"${i.ph?` placeholder="${s(i.ph)}"`:""}${i.min!==void 0?` min="${i.min}"`:""}${i.max!==void 0?` max="${i.max}"`:""}${a?" disabled":""}/></label>`,ot=(e,t,n,a,i="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${i?` ${i}`:""}${a?" disabled":""}>${n}</select></label>`;function yn(e,t,n){let a=(t||"").trim(),i=[["","— 未连接 —"]],o=new Set(["","$escalate","$fail"]);for(let r of e.steps||[])r.id!==n&&(o.add(r.id),i.push([r.id,r.title?`${r.id} (${r.title})`:r.id]));if(e.kind?.toLowerCase()==="subflow")for(let r of e.exits||[])o.add(r),i.push([r,`出口: ${r}`]);return i.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!o.has(a)&&i.push([a,`${a} (未定义)`]),dt(i,a)}function ir(e,t,n,a){let i=e||[],o=i.map(d=>`<span class="wf-skill-tag"><span>${s(d)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(d)}">×</button>`}</span>`).join(""),r=t.filter(d=>!i.includes(d.canonicalRef)&&!i.includes(d.bareId)),c=!n&&i.length<5?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${i.length}/5)…</option>${r.map(d=>`<option value="${s(d.canonicalRef)}">[${s(d.layer)}] ${s(d.name||d.bareId)} (${(d.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${o||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${c}</div>`}function lr(e,t,n){let a=t?" disabled":"",i=e.map((o,r)=>{let c=tn(o.kind||"artifact_exists")||"artifact_exists",d="";return c==="artifact_exists"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${r}"${a}>${dt([["","scope: storage"],["workspace","workspace"],["auto","auto"]],tn(o.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${r}"${o.nonEmpty?" checked":""}${a}/>非空</label></div>`:c==="verdict"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${r}" value="${s((o.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${r}" value="${s((o.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`:c==="reviewer_independent"?d=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${r}" value="${s(o.againstStepId||"")}" placeholder="againstStepId"${a}/>`:c==="test_passed"?d=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${r}" value="${s(o.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:c==="expression"&&(d=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${r}" value="${s(o.expression||"")}" placeholder="安全布尔表达式"${a}/>`),`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${r}"${a}>${dt(Fi,c)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${r}" data-ck-group="${n}">✕</button>`}</div>${d}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${i||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function dr(e){let t=[],n=()=>{for(let d of t)try{d.destroy()}catch{}t=[]},a=(d,l,m,u,g)=>{let f=d.querySelector(`[data-ck-container="${l}"]`);f&&(f.querySelector(`[data-ck-add="${l}"]`)?.addEventListener("click",()=>{g.onMutate(L=>u(L,[...m(L),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),f.querySelectorAll(`[data-ck-rm][data-ck-group="${l}"]`).forEach(L=>{L.onclick=()=>{let B=Number(L.dataset.ckRm);g.onMutate(x=>u(x,m(x).filter((H,$)=>$!==B)))}}),f.querySelectorAll("[data-ck-field]").forEach(L=>{L.onchange=()=>{let B=Number(L.dataset.ckIdx),x=L.dataset.ckField;g.onMutate(H=>{let $=[...m(H)];if(x==="kind"){let k=L.value.trim()||"artifact_exists";$[B]=k==="artifact_exists"?{kind:k,artifactPath:"",nonEmpty:!0}:{kind:k}}else{let k={...$[B]||{kind:"artifact_exists"}};x==="nonEmpty"?k.nonEmpty=L.checked:x==="passValues"||x==="failValues"?k[x]=L.value.split(",").map(K=>K.trim()).filter(Boolean):k[x]=L.value.trim()||void 0,$[B]=k}u(H,$)})}}))},i=(d,l,m,u,g,f)=>{if(g.readOnly){l&&(l.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(u||"继承默认模型")}</div>`);return}d&&$n(d,g.boardState,{adapterName:m||"auto",model:u||""},{onSelectTier:L=>f(L),onOpenTierConfig:g.onOpenUserTierConfig}),l&&t.push(Ot(l,{transport:g.transport,boardState:g.boardState,adapterName:m||g.boardState?.config?.defaultAdapter||"antigravity",value:u||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:L=>f(L||void 0)}))},o=d=>{let{def:l,readOnly:m,skills:u,schema:g}=d,f=m?" disabled":"",L=l.defaults||{},B=L.knowledge||{},x=Object.entries(l.inputs||{}),H=l.exits||[],$=g?.availableAdapters?.length?g.availableAdapters:(d.boardState?.adapters||[]).map(p=>p.name),k=g?.verifyPresets?.length?g.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=(l.steps||[]).some(p=>Qt(p.kind)==="verify"&&(p.verifyMode==="Command"||(p.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${l.steps?.length||0} 步骤</span></div><div class="action-bar">${m?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(m?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(K?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+It("名称","wfMetaName",l.name||"",m)+`<div class="wf-insp-row">${It("流程 ID","wfMetaId",l.id||"",m,{cls:"mono"})}${ot("类型","wfMetaKind",dt([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(l.kind||"workflow").toLowerCase()),m)}</div><div class="wf-insp-row">${ot("入口步骤","wfMetaEntry",dt((l.steps||[]).map(p=>[p.id,p.id]),l.entry||""),m)}${It("最大步数","wfMetaMaxSteps",l.maxTotalSteps??50,m,{type:"number",min:1,max:200})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${f}>${s(l.description||"")}</textarea></label></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${ot("默认 Adapter","wfDefAdapter",dt([["","自动"],...$.map(p=>[p,p])],L.adapter||""),m)}${ot("VerifyPreset","wfDefVerifyPreset",dt([["","默认"],...k.map(p=>[p,p])],L.verifyPreset||""),m)}</div><div class="wf-insp-row">${ot("Workspace","wfDefWorkspace",dt([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],tn(L.workspace)),m)}${ot("Session","wfDefSession",dt([["","未指定"],["reuse","reuse"],["fresh","fresh"]],tn(L.session)),m)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills</span>${ir(L.skills||[],u,m,"defaults")}</div><div class="wf-insp-subbox"><label class="checkbox-inline"><input id="wfDefKnowEnabled" type="checkbox"${B.enabled?" checked":""}${f}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(B.enabled?`<div class="wf-insp-row" style="margin-top:6px;">${ot("来源","wfDefKnowSource",dt(["all","lesson","task","audit","workflow"].map(p=>[p,p]),B.sourceKind||"all"),m)}${It("条数","wfDefKnowMaxItems",B.maxItems??5,m,{type:"number",min:1,max:20})}${It("字节","wfDefKnowMaxBytes",B.maxBytes??2048,m,{type:"number",min:256,max:16384})}</div>${It("查询词","wfDefKnowQuery",B.query||"",m,{ph:"默认按任务标题检索"})}`:"")+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(x.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':x.map(([p,w])=>`<div class="wf-kv-card" data-input-name="${s(p)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(p)}" value="${s(p)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${f}/><select data-in-field="type"${f}>${dt([["string","string"],["boolean","boolean"],["number","number"]],w.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${w.required?" checked":""}${f}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(p)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(w.default??"")}" placeholder="默认值"${f}/><input type="text" data-in-field="description" value="${s(w.description||"")}" placeholder="说明"${f}/></div></div>`).join(""))+"</div></div>"+((l.kind||"").toLowerCase()==="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${H.map(p=>`<span class="wf-skill-tag mono">${s(p)}${m?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(p)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>d.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),i(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),L.adapter||"",L.model||"",d,p=>{d.onMutate(w=>{w.defaults={...w.defaults||{},model:p}})}),m)return;let j=(p,w)=>{let A=e.querySelector(`#${p}`);A&&(A.onchange=()=>d.onMutate(E=>w(E,A.value)))};j("wfMetaName",(p,w)=>{p.name=w.trim()}),j("wfMetaId",(p,w)=>{w.trim()&&(p.id=w.trim())}),j("wfMetaKind",(p,w)=>{p.kind=w,w==="subflow"&&(!p.exits||p.exits.length===0)&&(p.exits=["done"])}),j("wfMetaEntry",(p,w)=>{p.entry=w}),j("wfMetaMaxSteps",(p,w)=>{let A=Number(w);p.maxTotalSteps=Number.isFinite(A)&&A>0?A:50}),j("wfMetaDesc",(p,w)=>{p.description=w.trim()}),j("wfDefAdapter",(p,w)=>{p.defaults={...p.defaults||{},adapter:w||void 0}}),j("wfDefVerifyPreset",(p,w)=>{p.defaults={...p.defaults||{},verifyPreset:w||void 0}}),j("wfDefWorkspace",(p,w)=>{p.defaults={...p.defaults||{},workspace:w||void 0}}),j("wfDefSession",(p,w)=>{p.defaults={...p.defaults||{},session:w||void 0}}),e.querySelector("#wfDefKnowEnabled")?.addEventListener("change",p=>{let w=p.target.checked;d.onMutate(A=>{A.defaults={...A.defaults||{},knowledge:w?{...A.defaults?.knowledge||{},enabled:!0}:void 0}})}),j("wfDefKnowSource",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,sourceKind:w}}}),j("wfDefKnowMaxItems",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,maxItems:Number(w)||5}}}),j("wfDefKnowMaxBytes",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,maxBytes:Number(w)||2048}}}),j("wfDefKnowQuery",(p,w)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,query:w.trim()||void 0}}}),e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",p=>{let w=p.target.value;w&&d.onMutate(A=>{let E=[...A.defaults?.skills||[]];!E.includes(w)&&E.length<5&&E.push(w),A.defaults={...A.defaults||{},skills:E}})}),e.querySelectorAll("[data-rm-skill]").forEach(p=>{p.onclick=()=>d.onMutate(w=>{w.defaults={...w.defaults||{},skills:(w.defaults?.skills||[]).filter(A=>A!==p.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{d.onMutate(p=>{p.inputs=p.inputs||{};let w=Object.keys(p.inputs).length+1;for(;p.inputs[`param_${w}`];)w++;p.inputs[`param_${w}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(p=>{p.onclick=()=>d.onMutate(w=>{w.inputs&&delete w.inputs[p.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(p=>{let w=p.dataset.inputName,A=p.querySelector("[data-in-rename]");A&&(A.onchange=()=>{let E=A.value.trim();if(!E||E===w){A.value=w;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(E)){I("输入参数名仅支持字母、数字、下划线和短横线"),A.value=w;return}if(l.inputs&&l.inputs[E]!==void 0){I(`输入参数 '${E}' 已存在`),A.value=w;return}d.onMutate(O=>{if(!O.inputs||O.inputs[w]===void 0)return;let z={};for(let[V,F]of Object.entries(O.inputs))z[V===w?E:V]=F;O.inputs=z})}),p.querySelectorAll("[data-in-field]").forEach(E=>{E.onchange=()=>d.onMutate(O=>{O.inputs=O.inputs||{};let z={...O.inputs[w]||{type:"string"}},V=E.dataset.inField;V==="required"?z.required=E.checked:V==="default"?z.default=E.value===""?void 0:E.value:V==="type"?z.type=E.value:V==="description"&&(z.description=E.value.trim()||void 0),O.inputs[w]=z})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{d.onMutate(p=>{p.exits=[...p.exits||[]];let w=p.exits.length+1;for(;p.exits.includes(`exit_${w}`);)w++;p.exits.push(`exit_${w}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(p=>{p.onclick=()=>d.onMutate(w=>{w.exits=(w.exits||[]).filter(A=>A!==p.dataset.rmExit)})})},r=(d,l)=>{let{def:m,readOnly:u,skills:g,schema:f,subflows:L}=d,B=u?" disabled":"",x=Qt(l.kind),H=d.danglingByStep[l.id]||[],$=f?.availableAdapters?.length?f.availableAdapters:(d.boardState?.adapters||[]).map(v=>v.name),k=f?.verifyPresets?.length?f.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=f?.checkPresets||[],j=tn(l.verifyMode||l.mode||"test_queue")||"test_queue",p=tn(l.deliverMode||l.mode||"auto")||"auto",w=tn(l.publishMode||l.mode||"push_branch")||"push_branch",A=[...Object.keys(m.inputs||{}).map(v=>`{{inputs.${v}}}`),...(m.steps||[]).filter(v=>v.id!==l.id).slice(0,4).map(v=>`{{steps.${v.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}"],E=H.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${H.length} 条悬空出边</div>${H.map((v,h)=>`<div class="wf-dangling-row"><span><code>${s(v.edgeKind)}</code> 原→<code>${s(v.originalTarget)}</code></span><div class="action-bar">${!u&&v.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${h}">一键连向 ${s(v.suggestedTarget)}</button>`:""}${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${h}">忽略</button>`}</div></div>`).join("")}</div>`:"",O="";if(x==="agent"){let v=l.outputs||[];O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${ot("Adapter","wfStepAdapter",dt([["","继承"],...$.map(h=>[h,h])],l.adapter||""),u)}${ot("Workspace","wfStepWorkspace",dt([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],tn(l.workspace)),u)}${ot("Session","wfStepSession",dt([["","继承"],["reuse","reuse"],["fresh","fresh"]],tn(l.session)),u)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills</span>${ir(l.skills||[],g,u,"step")}</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>`+(u?"":`<div class="wf-var-chips">${A.map(h=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(h)}">${s(h)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${B}>${s(l.prompt||"")}</textarea><div class="wf-insp-row">${ot("证据类型","wfStepEvidence",dt(["","none","plan","review","code","walkthrough","artifact"].map(h=>[h,h||"默认"]),tn(l.evidenceKind)),u)}${ot("治理桥接","wfStepBridge",dt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(h=>[h,h||"无"]),tn(l.governanceBridge)),u)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(v.map((h,S)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${S}" value="${s(h.path)}" placeholder="plan.md"${B}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${S}"${h.required!==!1?" checked":""}${B}/>必填</label>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${S}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${ot("匹配模式","wfExitMatch",dt([["all","all (全部满足)"],["any","any (任一满足)"]],(l.exitConditions?.match||"all").toLowerCase()),u)}${It("最大拒退","wfExitMaxRej",l.exitConditions?.maxRejections??3,u,{type:"number",min:1,max:10})}</div>${lr(l.exitConditions?.checks||[],u,"exit")}</div>`}else if(x==="approval")O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${B}>${s(l.prompt||"")}</textarea></label>${It("关联产物路径（逗号分隔）","wfStepArtifacts",(l.artifactPaths||[]).join(", "),u,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${l.requireNoteOnReject?" checked":""}${B}/>驳回时必须填写原因说明</label></div>`;else if(x==="verify"){let v=l.checks?.length?l.checks:l.check?.checks||[],h=[["","— 选择预设 —"],...K.map(S=>[S.name,S.description?`${S.name} · ${S.description}`:S.name])];l.checkPreset&&!K.some(S=>S.name===l.checkPreset)&&h.push([l.checkPreset,l.checkPreset]),O='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+ot("验证模式 (mode)","wfVerifyMode",dt([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],j),u)+(j==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(j==="test_queue"?`<div class="wf-insp-row">${ot("VerifyPreset","wfStepVerifyPreset",dt([["","默认"],...k.map(S=>[S,S])],l.verifyPreset||""),u)}${It("Filter","wfStepFilter",l.filter||"",u,{cls:"mono"})}</div>`:"")+(j==="check_preset"?ot("CheckPreset","wfStepCheckPreset",dt(h,l.checkPreset||""),u):"")+(j==="check"?`${ot("匹配模式","wfVerifyMatch",dt([["all","all"],["any","any"]],(l.match||l.check?.match||"all").toLowerCase()),u)}${lr(v,u,"verify")}`:"")+(j==="command"?`${It("命令 (command)","wfStepCommand",l.command||"",u,{cls:"mono"})}<div class="wf-insp-row">${It("工作目录","wfStepWorkDir",l.workingDirectory||"",u,{cls:"mono"})}${It("超时(秒)","wfStepTimeout",l.timeoutSeconds??300,u,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(x==="decision"){let v=l.branches||[];O=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${B}>${s(l.prompt||"")}</textarea></label><div class="wf-kv-list">`+(v.map((h,S)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${S}" value="${s(h.name)}" placeholder="分支名"${B}/><select data-br-field="role" data-br-idx="${S}"${B}>${dt([["pass","pass"],["fail","fail"],["escalate","escalate"]],(h.role||"pass").toLowerCase())}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${S}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${S}"${B}>${yn(m,h.target,l.id)}</select><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${S}"${h.countsTowardLoop??h.role?.toLowerCase()==="fail"?" checked":""}${B}/>计入循环</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(x==="publish")O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${ot("发布模式","wfPublishMode",dt([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],w),u)}<div class="wf-insp-row">${It("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${It("远端分支","wfStepRemoteBranch",l.remoteBranch||"",u,{cls:"mono"})}</div></div>`;else if(x==="deliver")O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${ot("交付模式","wfDeliverMode",dt([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],p),u)}<div class="wf-insp-row">${It("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"默认主干"})}${It("Walkthrough","wfStepWalkthrough",l.walkthroughPath||"",u,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${l.pushBranch?" checked":""}${B}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${B}>${s(l.summaryTemplate||"")}</textarea></label></div>`;else if(x==="subflow"){let v=[["","— 选择子流程 —"],...L.map(S=>[S.canonicalRef,`${S.name||S.bareId} (${S.canonicalRef})`])];l.uses&&!L.some(S=>S.canonicalRef===l.uses||S.bareId===l.uses)&&v.push([l.uses,l.uses]);let h=Object.entries(l.exits||{});O=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${ot("引用子流程 (uses)","wfStepUses",dt(v,l.uses||""),u)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${h.map(([S,q])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s(S)}" value="${s(S)}" style="max-width:96px;"${B}/><select data-sf-exit="${s(S)}"${B}>${yn(m,q,l.id)}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(S)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let z="";if(x==="agent"?z=ot("下一步 (next)","",yn(m,l.next,l.id),u,'data-edge-field="next"'):x==="approval"?z=`<div class="wf-insp-row">${ot("批准 (onApprove)","",yn(m,l.onApprove,l.id),u,'data-edge-field="onApprove"')}${ot("驳回 (onReject)","",yn(m,l.onReject,l.id),u,'data-edge-field="onReject"')}</div>`:x==="verify"||x==="publish"?z=`<div class="wf-insp-row">${ot("通过 (onPass)","",yn(m,l.onPass,l.id),u,'data-edge-field="onPass"')}${ot("失败 (onFail)","",yn(m,l.onFail,l.id),u,'data-edge-field="onFail"')}</div>`:x==="deliver"&&(z=ot("合入失败 (onMergeFail)","",yn(m,l.onMergeFail,l.id),u,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(l.title||l.id)}</strong><span class="tag">${s(x)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${u?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${E}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${It("步骤 ID（级联重命名）","wfStepId",l.id,u,{cls:"mono"})}${ot("类型","wfStepKind",dt(["agent","approval","verify","decision","publish","deliver","subflow"].map(v=>[v,v]),x),u)}</div><div class="wf-insp-row">${It("显示标题","wfStepTitle",l.title||"",u,{ph:"步骤标题"})}${It("条件跳过 (when)","wfStepWhen",l.when||"",u,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+O+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${z}<div class="wf-insp-row" style="margin-top:4px;">${It("最大循环","wfStepMaxIter",l.maxIterations??"",u,{type:"number",min:1,max:50,ph:"无限制"})}${ot("超限逃逸","",yn(m,l.onMaxIterations,l.id),u,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(v=>{v.onclick=()=>{let h=H[Number(v.dataset.danglingConnect)];h?.suggestedTarget&&d.onResolveDangling(l.id,h,h.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(v=>{v.onclick=()=>d.onDismissDangling(l.id,Number(v.dataset.danglingDismiss))}),x==="agent"&&i(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),l.adapter||m.defaults?.adapter||"",l.model||"",d,v=>{d.onMutate(h=>{let S=h.steps.find(q=>q.id===l.id);S&&(S.model=v)})}),u)return;let V=v=>{d.onMutate(h=>{let S=h.steps.find(q=>q.id===l.id);S&&v(S)})},F=e.querySelector("#wfStepId");F&&(F.onchange=()=>{let v=F.value.trim();if(!(!v||v===l.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(v)){I("步骤 ID 仅支持字母、数字、下划线和短横线"),F.value=l.id;return}if(m.steps.some(h=>h.id===v)){I(`步骤 ID '${v}' 已存在`),F.value=l.id;return}d.onMutate(h=>{let S=rr(h,l.id,v);h.entry=S.entry,h.steps=S.steps}),d.onSelectSteps([v])}});let _=(v,h)=>{let S=e.querySelector(`#${v}`);S&&(S.onchange=()=>V(q=>h(q,S.value)))};_("wfStepKind",(v,h)=>{v.kind=h,v.mode=void 0,v.verifyMode=void 0,v.deliverMode=void 0,v.publishMode=void 0,h==="verify"?v.mode="test_queue":h==="deliver"?v.mode="auto":h==="publish"&&(v.mode="push_branch")}),_("wfStepTitle",(v,h)=>{v.title=h.trim()||void 0}),_("wfStepWhen",(v,h)=>{v.when=h.trim()||void 0}),_("wfStepAdapter",(v,h)=>{v.adapter=h||void 0}),_("wfStepWorkspace",(v,h)=>{v.workspace=h||void 0}),_("wfStepSession",(v,h)=>{v.session=h||void 0}),_("wfStepPrompt",(v,h)=>{v.prompt=h||void 0}),_("wfStepEvidence",(v,h)=>{v.evidenceKind=h||void 0}),_("wfStepBridge",(v,h)=>{v.governanceBridge=h||void 0}),_("wfStepArtifacts",(v,h)=>{v.artifactPaths=h.split(",").map(S=>S.trim()).filter(Boolean)}),_("wfVerifyMode",(v,h)=>{v.mode=h,v.verifyMode=void 0}),_("wfStepVerifyPreset",(v,h)=>{v.verifyPreset=h||void 0}),_("wfStepFilter",(v,h)=>{v.filter=h.trim()||void 0}),_("wfStepCheckPreset",(v,h)=>{v.checkPreset=h||void 0}),_("wfVerifyMatch",(v,h)=>{v.match=h}),_("wfStepCommand",(v,h)=>{v.command=h.trim()||void 0}),_("wfStepWorkDir",(v,h)=>{v.workingDirectory=h.trim()||void 0}),_("wfStepTimeout",(v,h)=>{v.timeoutSeconds=Number(h)||void 0}),_("wfPublishMode",(v,h)=>{v.mode=h,v.publishMode=void 0}),_("wfDeliverMode",(v,h)=>{v.mode=h,v.deliverMode=void 0}),_("wfStepTargetBranch",(v,h)=>{v.targetBranch=h.trim()||void 0}),_("wfStepRemoteBranch",(v,h)=>{v.remoteBranch=h.trim()||void 0}),_("wfStepWalkthrough",(v,h)=>{v.walkthroughPath=h.trim()||void 0}),_("wfStepSummaryTpl",(v,h)=>{v.summaryTemplate=h||void 0}),_("wfStepUses",(v,h)=>{v.uses=h||void 0}),_("wfStepMaxIter",(v,h)=>{let S=Number(h);v.maxIterations=Number.isFinite(S)&&S>=1?S:void 0}),_("wfExitMatch",(v,h)=>{v.exitConditions={...v.exitConditions||{},match:h}}),_("wfExitMaxRej",(v,h)=>{v.exitConditions={...v.exitConditions||{},maxRejections:Number(h)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",v=>V(h=>{h.requireNoteOnReject=v.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",v=>V(h=>{h.pushBranch=v.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(v=>{v.onclick=()=>{let h=e.querySelector("#wfStepPrompt"),S=v.dataset.insertVar||"";if(!h||!S)return;let q=h.selectionStart??h.value.length,y=h.selectionEnd??h.value.length;h.value=h.value.slice(0,q)+S+h.value.slice(y),h.focus(),h.setSelectionRange(q+S.length,q+S.length),V(T=>{T.prompt=h.value})}}),e.querySelector('[data-add-skill="step"]')?.addEventListener("change",v=>{let h=v.target.value;h&&V(S=>{let q=[...S.skills||[]];!q.includes(h)&&q.length<5&&q.push(h),S.skills=q})}),e.querySelectorAll("[data-rm-skill]").forEach(v=>{v.onclick=()=>V(h=>{h.skills=(h.skills||[]).filter(S=>S!==v.dataset.rmSkill)})}),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>V(v=>{v.outputs=[...v.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(v=>{v.onchange=()=>V(h=>{h.outputs?.[Number(v.dataset.outPath)]&&(h.outputs[Number(v.dataset.outPath)].path=v.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(v=>{v.onchange=()=>V(h=>{h.outputs?.[Number(v.dataset.outReq)]&&(h.outputs[Number(v.dataset.outReq)].required=v.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(v=>{v.onclick=()=>V(h=>{h.outputs=(h.outputs||[]).filter((S,q)=>q!==Number(v.dataset.outRm))})}),a(e,"exit",v=>v.steps.find(h=>h.id===l.id)?.exitConditions?.checks||[],(v,h)=>{let S=v.steps.find(q=>q.id===l.id);S&&(S.exitConditions=h.length>0?{...S.exitConditions||{},checks:h}:void 0)},d),a(e,"verify",v=>{let h=v.steps.find(S=>S.id===l.id);return h?.checks?.length?h.checks:h?.check?.checks||[]},(v,h)=>{let S=v.steps.find(q=>q.id===l.id);S&&(S.checks=h,S.check=void 0)},d),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>V(v=>{v.branches=[...v.branches||[],{name:`branch_${(v.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(v=>{v.onclick=()=>V(h=>{h.branches=(h.branches||[]).filter((S,q)=>q!==Number(v.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(v=>{v.onchange=()=>V(h=>{let S=h.branches?.[Number(v.dataset.brIdx)];if(!S)return;let q=v.dataset.brField;q==="countsTowardLoop"?S.countsTowardLoop=v.checked:q==="name"?S.name=v.value.trim():q==="role"?S.role=v.value:q==="target"&&(S.target=v.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>V(v=>{v.exits={...v.exits||{}};let h=Object.keys(v.exits).length+1,S=h===1?"done":`exit_${h}`;for(;v.exits[S]!==void 0;)h++,S=`exit_${h}`;v.exits[S]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(v=>{v.onchange=()=>{let h=v.dataset.sfExitRename,S=v.value.trim();if(!S||S===h){v.value=h;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(S)){I("出口名仅支持字母、数字、下划线和短横线"),v.value=h;return}if(l.exits&&l.exits[S]!==void 0){I(`出口 '${S}' 已存在`),v.value=h;return}V(q=>{if(!q.exits||q.exits[h]===void 0)return;let y={};for(let[T,C]of Object.entries(q.exits))y[T===h?S:T]=C;q.exits=y})}}),e.querySelectorAll("[data-sf-exit]").forEach(v=>{v.onchange=()=>V(h=>{h.exits={...h.exits||{},[v.dataset.sfExit]:v.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(v=>{v.onclick=()=>V(h=>{h.exits&&delete h.exits[v.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(v=>{v.onchange=()=>V(h=>{h[v.dataset.edgeField]=v.value||void 0})})},c=d=>{let{def:l,selectedStepIds:m,readOnly:u,skills:g}=d,f=new Set(m),L=(l.steps||[]).filter(x=>f.has(x.id)),B=L.filter(x=>Qt(x.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${L.length} 个节点</strong>${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${L.map(x=>`<span class="tag mono">${s(x.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${L.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${u?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!u&&B>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${B} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${g.map(x=>`<option value="${s(x.canonicalRef)}">[${s(x.layer)}] ${s(x.name||x.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>d.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(x=>{x.onclick=()=>{let H=x.dataset.batchTier||void 0;d.onMutate($=>{for(let k of $.steps)f.has(k.id)&&Qt(k.kind)==="agent"&&(k.model=H)}),I(`已批量设置 ${B} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",x=>{let H=x.target.value;H&&(d.onMutate($=>{for(let k of $.steps)if(f.has(k.id)&&Qt(k.kind)==="agent"){let K=[...k.skills||[]];!K.includes(H)&&K.length<5&&K.push(H),k.skills=K}}),I(`已向 ${B} 个节点追加 Skill`))})};return{render(d){if(n(),d.selectedStepIds.length>1)c(d);else if(d.selectedStepIds.length===1){let l=(d.def.steps||[]).find(m=>m.id===d.selectedStepIds[0]);l?r(d,l):o(d)}else o(d)},destroy(){n()}}}var Ni=50;function Qn(e){return JSON.parse(JSON.stringify(e))}function Oi(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function cr(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function ur(e,t={}){let n=null,a=null,i=[],o=!1,r=[],c=null,d=!1,l="",m="",u="",g=!0,f=null,L="Global",B=!1,x="",H=null,$=null,k=null,K="",j="global",p=!1,w=!1,A=!1,E=!1,O=!1,z=!1,V="",F=null,_=[],v=!1,h=!1,S="canvas",q="author",y="TD",T="pan",C=null,P=[],D=null,M={},W=[],R=[],Z=!1,ee=!1,N=null,G=null,ne,J=0,de=null,ve=null,me=()=>!!(n&&n.querySelector(".wf-studio")),X=()=>{window.clearTimeout(ne),ne=void 0,J++},ge=Q=>Q?JSON.stringify({repoId:Q.activeRepositoryId||"",defaultAdapter:Q.config?.defaultAdapter||"",defaultModel:Q.config?.defaultModel||"",verifyPresets:Q.config?.verifyPresets||[],tiers:Q.userConfig?.modelTiers||null,adapters:(Q.adapters||[]).map(oe=>`${oe.name}:${oe.isAvailable}:${oe.statusSummary||""}`)}):"",Y=()=>{k&&(W.push({def:Qn(k),selectedStepIds:[...P],danglingByStep:Qn(M)}),W.length>Ni&&W.shift(),R=[])},ae=async(Q=!1)=>{if(!k)return!1;window.clearTimeout(ne),ne=void 0;let oe=async()=>{if(!k)return!1;let se=++J;try{let le=await e.serializeWorkflow({definition:k,workflowId:k.id||"custom-flow",scope:j});return se!==J?!1:(K=le.yamlContent||K,E=!1,F=le.preview||null,_=le.diagnostics||[],v=!!le.hasCommandVerify,h=!!le.sessionLocalCompatible,Se(),Ve(),!0)}catch(le){return se!==J||(_=[{code:"SERIALIZE_ERROR",message:le.message}],fe()),!1}};return Q?await oe():(ne=window.setTimeout(()=>{oe()},220),!0)},re=async()=>{let Q=++J;try{let oe=await e.parseWorkflow({yamlContent:K,workflowId:k?.id||void 0,scope:j});return Q!==J?!1:(oe.definition&&(k=oe.definition),p=!!oe.hasComments,F=oe.preview||null,_=oe.diagnostics||[],v=!!oe.hasCommandVerify,h=!!oe.sessionLocalCompatible,Se(),Ue(),oe.valid)}catch(oe){return _=[{code:"PARSE_ERROR",message:oe.message}],fe(),!1}},ue=async(Q,oe,se={})=>{if(!k)return!1;if(B)return I("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(p&&!w&&!se.skipCommentPrompt){if(!await Ze(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;w=!0}return Y(),Q(k),se.nextSelection&&(P=se.nextSelection),se.nextDangling&&(M=se.nextDangling),A=!0,E=!0,ce(),Ue(),ae(!1),!0},te=Q=>{if(!k||B)return;let oe=Q==="undo"?W:R,se=Q==="undo"?R:W,le=oe.pop();le&&(se.push({def:Qn(k),selectedStepIds:[...P],danglingByStep:Qn(M)}),k=le.def,P=le.selectedStepIds,M=le.danglingByStep,D=null,A=!0,E=!0,ce(),Ue(),ae(!1))},$e=async()=>{if(!d){d=!0;try{let[Q,oe]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);Q?.skills&&(r=Q.skills),oe&&(c=oe),me()&&Ee()}catch{}}},be=async Q=>{try{let oe=await e.listWorkflows({includeShadowed:!0});if(i=oe.workflows||[],o=!!oe.hasRepoLibrary,!o&&j==="repo"&&(j="global"),f&&!O){let le=i.find(He=>He.canonicalRef===f);le&&x&&le.sourceSha256&&le.sourceSha256!==x&&le.sourceSha256!==$&&(H=le.sourceSha256)}me()&&(st(),it());let se=Q||(k?null:f||i[0]?.canonicalRef||null);se&&se!==f?await xe(se,!0):se&&!k&&await xe(se,!0)}catch(oe){if(me()){let se=n.querySelector("#wfStudioList");se&&(se.innerHTML=`<div class="banner banner-err">${s(oe.message)}</div>`)}}},xe=async(Q,oe=!1)=>{if(!(!oe&&A&&!await Ze("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){X();try{let se=await e.getWorkflow(Q);f=se.canonicalRef,L=se.layer,B=!!se.isReadOnly,x=se.sourceSha256||"",H=null,$=null,K=se.yamlContent||"",k=se.definition?Qn(se.definition):null,p=!!se.hasComments,w=!1,j=se.layer==="Repo"&&o?"repo":"global",A=!1,E=!1,O=!1,z=!1,F=se.preview||null,_=se.diagnostics||[],v=!!se.hasCommandVerify,h=typeof se.sessionLocalCompatible=="boolean"?se.sessionLocalCompatible:!!(se.valid&&!se.hasCommandVerify),P=[],D=null,M={},W=[],R=[],C=null,Z=!1,ee=!1,k||(S="yaml"),t.onSelectedRefChange?.(f),me()&&we(!0)}catch(se){I(`加载工作流失败：${se.message}`)}}},Re=async Q=>{if(A&&!await Ze("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;X();let oe=Oi(Q);f=null,L=o?"Repo":"Global",B=!1,x="",H=null,$=null,k=oe,j=o?"repo":"global",p=!1,w=!1,A=!0,E=!0,O=!0,z=!1,P=[],D=null,M={},W=[],R=[],C=null,S="canvas",q="author",Z=!1,t.onSelectedRefChange?.(null),me()&&we(!0),await ae(!0)},Ne=async()=>{if(!k)return!1;X();let Q=(k.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),oe=Q.endsWith("-custom")?`${Q}-2`:`${Q}-custom`;return k=Qn(k),k.id=oe,k.name=`${k.name||Q} (自定义副本)`,f=null,B=!1,x="",H=null,j=o?"repo":"global",L=j==="repo"?"Repo":"Global",A=!0,E=!0,O=!0,q="author",W=[],R=[],t.onSelectedRefChange?.(null),me()&&we(!1),await ae(!0),I(`已派生自定义副本 ${oe}，可自由编辑并保存`),!0},_e=()=>{if(!k||P.length===0){I("请先在画布中选中至少 1 个节点");return}let Q=Sa(k,P,f||k.id||"draft");Q&&(nr(Q),I(`已复制 ${Q.steps.length} 个节点（可跨工作流粘贴）`),tt())},Pt=async(Q=!1)=>{let oe=Us();if(!oe){I("剪贴板为空，请先在任意工作流中复制节点");return}if(k||await Re("workflow"),!k)return;if(B){if(!await Ze(`当前打开的是只读内置模板 (${f||k.id})。
是否一键派生自定义副本并将剪贴板中的 ${oe.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await Ne()}let se=Q&&P.length===1?P[0]:null,le=ar(k,oe,{anchorStepId:se}),He={...M};for(let[at,yt]of Object.entries(le.danglingByStep))He[at]=[...He[at]||[],...yt];await ue(at=>{at.entry=le.nextDef.entry,at.inputs=le.nextDef.inputs,at.steps=le.nextDef.steps},"智能粘贴节点",{nextSelection:le.pastedStepIds,nextDangling:He})&&(S="canvas",q="author",we(!1),window.requestAnimationFrame(()=>N?.centerOnNodes(le.pastedStepIds)),I(le.summary))},Rt=async()=>{if(!k||B)return;if(D){let oe=D;await ue(se=>{let le=se.steps.find(He=>He.id===oe.from);le&&(oe.kind==="next"&&le.next===oe.to?le.next=void 0:oe.kind==="onApprove"&&le.onApprove===oe.to?le.onApprove=void 0:oe.kind==="onReject"&&le.onReject===oe.to?le.onReject=void 0:oe.kind==="onPass"&&le.onPass===oe.to?le.onPass=void 0:oe.kind==="onFail"&&le.onFail===oe.to?le.onFail=void 0:oe.kind==="onMergeFail"&&le.onMergeFail===oe.to?le.onMergeFail=void 0:oe.kind==="decisionBranch"&&le.branches?le.branches=le.branches.filter(He=>!(He.target===oe.to&&(!oe.branchName||He.name===oe.branchName))):oe.kind==="subflowExit"&&le.exits&&oe.exitName&&delete le.exits[oe.exitName])},"删除连线"),D=null;return}if(P.length===0)return;let Q=new Set(P);await ue(oe=>{oe.steps=oe.steps.filter(se=>!Q.has(se.id));for(let se of oe.steps)if(se.next&&Q.has(se.next)&&(se.next=void 0),se.onApprove&&Q.has(se.onApprove)&&(se.onApprove=void 0),se.onReject&&Q.has(se.onReject)&&(se.onReject=void 0),se.onPass&&Q.has(se.onPass)&&(se.onPass=void 0),se.onFail&&Q.has(se.onFail)&&(se.onFail=void 0),se.onMergeFail&&Q.has(se.onMergeFail)&&(se.onMergeFail=void 0),se.onMaxIterations&&Q.has(se.onMaxIterations)&&(se.onMaxIterations=void 0),se.branches&&(se.branches=se.branches.map(le=>Q.has(le.target)?{...le,target:""}:le)),se.exits)for(let le of Object.keys(se.exits))Q.has(se.exits[le])&&delete se.exits[le];Q.has(oe.entry)&&(oe.entry=oe.steps[0]?.id||"")},"删除选中步骤",{nextSelection:[]});for(let oe of Q)delete M[oe]},Oe=async Q=>{if(k||await Re("workflow"),!k)return;if(B){if(!await Ze("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await Ne()}let oe=new Set(k.steps.map(ft=>ft.id)),se=1,le=`${Q}_${se}`;for(;oe.has(le);)se++,le=`${Q}_${se}`;let je={id:le,title:{agent:"执行步骤",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[Q]||Q,kind:Q};Q==="agent"?(je.workspace="isolated",je.session="fresh",je.prompt="请完成本步骤任务并汇报结果。"):Q==="verify"?(je.mode="test_queue",je.verifyPreset="default"):Q==="publish"?je.mode="push_branch":Q==="deliver"?je.mode="auto":Q==="decision"?je.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:Q==="subflow"&&(je.uses=i.find(ft=>ft.kind==="Subflow")?.canonicalRef||"",je.exits={done:""});let at=P.length===1?P[0]:null;await ue(ft=>{if(ft.steps.push(je),ft.entry||(ft.entry=le),at){let Te=ft.steps.find(Ye=>Ye.id===at);if(Te){let Ye=Qt(Te.kind);Ye==="agent"&&!Te.next?Te.next=le:Ye==="approval"&&!Te.onApprove?Te.onApprove=le:(Ye==="verify"||Ye==="publish")&&!Te.onPass&&(Te.onPass=le)}}},`添加节点 ${le}`,{nextSelection:[le]})&&(S="canvas",q="author",we(!1),window.requestAnimationFrame(()=>N?.centerOnNodes([le])))},zt=async()=>{if(!k||P.length===0)return;let Q=`${(k.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,oe=or(k,P,Q,`${k.name||"子流程"} · 提取`);oe&&(A&&!await Ze("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(f=null,B=!1,x="",H=null,k=oe,j=o?"repo":"global",L=j==="repo"?"Repo":"Global",X(),A=!0,E=!0,O=!0,P=[],M={},W=[],R=[],S="canvas",q="author",t.onSelectedRefChange?.(null),we(!0),await ae(!0),I(`已从选中节点提取子流程 ${oe.id}，请确认 exits 后保存`)))},qe=async(Q=!1)=>{if(S==="yaml")await re();else if(k){let le=n?.querySelector("#wfStudioInspector"),He=document.activeElement;if(le&&He&&le.contains(He)&&(He.blur(),await Promise.resolve()),(E||!K.trim())&&!await ae(!0)){I("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let oe=(k?.id||"").trim();if(!oe){I("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(j==="repo"&&!o){I("当前无活跃仓库，请保存至全局库 (Global)"),j="global";return}if(v&&e.mode==="mcp"){I("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(v&&!z){I("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let se=!Q&&!O&&f===`${j}:${oe}`&&x?x:void 0;try{let le=await e.saveWorkflow({workflowId:oe,yamlContent:K,scope:j,trustCommandVerify:e.mode==="web"&&v&&z,expectedSourceSha256:se});Fn(),x=le.sourceSha256||"",f=le.canonicalRef,L=le.layer,B=!1,A=!1,E=!1,O=!1,H=null,$=null,I(`已保存工作流：${le.canonicalRef}`),t.onSelectedRefChange?.(f),await be(le.canonicalRef),await t.onLibraryChanged?.(),ce(),it()}catch(le){let He=le;He.status===409||He.code==="WORKFLOW_CONFLICT"||He.message.includes("WORKFLOW_CONFLICT")?(H=He.actualSourceSha256||"updated",it(),I("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):I(`保存失败：${He.message}`)}},Ke=async()=>{if(!f||B||O)return;let Q=L==="Repo"?"repo":"global";if(await Ze(`确定删除工作流 ${f} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){X();try{await e.deleteWorkflow(f,Q),Fn(),I(`已删除工作流：${f}`),f=null,k=null,A=!1,E=!1,await be(),await t.onLibraryChanged?.()}catch(se){I(`删除失败：${se.message}`)}}},st=()=>{if(!n)return;let Q=n.querySelector("#wfStudioList");if(!Q)return;let oe=l.trim().toLowerCase(),se=i.filter(le=>!g&&le.shadowedBy||m&&le.layer!==m||u&&le.kind!==u?!1:oe?`${le.canonicalRef} ${le.bareId} ${le.name} ${le.description}`.toLowerCase().includes(oe):!0);if(se.length===0){Q.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}Q.innerHTML=se.map(le=>`
        <button type="button" class="wf-lib-item ${f===le.canonicalRef&&!O?"is-selected":""}" data-studio-ref="${s(le.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(le.name||le.bareId)}</strong>
            ${cr(le.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(le.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${le.kind==="Subflow"?"子流程":"主流程"}</span>
            ${le.isReadOnly?'<span class="tag">只读</span>':""}
            ${le.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${le.shadowedBy?`<span class="tag tag-warn">被 ${s(le.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),Q.querySelectorAll("[data-studio-ref]").forEach(le=>{le.onclick=()=>{let He=le.dataset.studioRef;He&&xe(He)}})},tt=()=>{if(!n)return;let Q=n.querySelector("#wfClipboardTray");if(!Q)return;let oe=Us();if(!oe){Q.classList.add("hidden"),Q.innerHTML="";return}let se=P.length===1;Q.classList.remove("hidden"),Q.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${oe.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(oe.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${se?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(P[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,Q.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{Pt(!1)}),Q.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{Pt(!0)}),Q.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{tr()})},it=()=>{if(!n)return;let Q=n.querySelector("#wfDiskConflictBanner");if(Q){if(!H){Q.classList.add("hidden"),Q.innerHTML="";return}Q.classList.remove("hidden"),Q.innerHTML=`
      <span>⚠ 磁盘版本已更新${A?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${A?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,Q.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{f&&xe(f,!0)}),Q.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{qe(!0)}),Q.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{$=H,H=null,it()})}},fe=()=>{if(!n)return;let Q=n.querySelector("#wfStudioDiagBar");if(!Q)return;if(_.length===0){Q.classList.add("hidden"),Q.innerHTML="";return}let oe=_.filter(se=>!se.isWarning).length;Q.classList.remove("hidden"),Q.innerHTML=`
      <div class="wf-diag-chips">
        ${_.slice(0,6).map(se=>`
          <button type="button" class="wf-diag-chip ${se.isWarning?"is-warn":"is-err"}" data-diag-step="${s(se.stepId||"")}" title="${s(se.message)}">
            ${se.isWarning?"⚠":"✕"} [${s(se.code)}] ${se.stepId?`${s(se.stepId)}: `:""}${s(se.message)}
          </button>
        `).join("")}
        ${_.length>6?`<span class="text-muted" style="font-size:11px;">+${_.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${oe>0?`${oe} 错误`:"仅警告"}</span>
    `,Q.querySelectorAll("[data-diag-step]").forEach(se=>{se.onclick=()=>{let le=se.dataset.diagStep?.split("/")[0];!le||!k||k.steps.some(He=>He.id===le)&&(P=[le],S="canvas",we(!1),N?.centerOnNodes([le]))}})},ce=()=>{if(!n)return;let Q=n.querySelector("#wfStudioTitle"),oe=n.querySelector("#wfStudioMeta");Q&&(Q.innerHTML=`
        <span>${s(k?.name||k?.id||"未选择工作流")}</span>
        ${A?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${cr(L)}
        ${B?'<span class="tag">只读</span>':""}
      `),oe&&(oe.textContent=f||(k?`${j}:${k.id} (草稿)`:""));let se=n.querySelector("#wfUndoBtn"),le=n.querySelector("#wfRedoBtn");se&&(se.disabled=B||W.length===0),le&&(le.disabled=B||R.length===0);let He=n.querySelector("#wfSaveBtn"),je=n.querySelector("#wfForkBtn"),at=n.querySelector("#wfDeleteBtn"),yt=n.querySelector("#wfRunLocalBtn"),ft=n.querySelector("#wfSaveScopeSel");if(He&&(He.classList.toggle("hidden",B),He.disabled=v&&e.mode==="mcp"),je&&je.classList.toggle("hidden",!B),at&&at.classList.toggle("hidden",B||O||!f),yt){let ct=!!(f&&!A&&h&&(k?.kind||"workflow").toLowerCase()!=="subflow");yt.classList.toggle("hidden",!ct)}if(ft){ft.classList.toggle("hidden",B);let ct=ft.querySelector('option[value="repo"]');ct&&(ct.disabled=!o),ft.value=j}let Te=n.querySelector("#wfTrustBar");if(Te){Te.classList.toggle("hidden",!v||B);let ct=Te.querySelector("#wfStudioTrustCommandVerify"),Je=Te.querySelector("#wfStudioTrustHint");ct&&(ct.disabled=e.mode==="mcp",ct.checked=z),Je&&(Je.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(ct=>{ct.classList.toggle("active",ct.dataset.studioPane===S)}),n.querySelectorAll("[data-graph-mode]").forEach(ct=>{ct.classList.toggle("active",ct.dataset.graphMode===q)});let Ye=n.querySelector("#wfDirToggleBtn");Ye&&(Ye.textContent=y==="TD"?"方向: 纵向":"方向: 横向");let pt=n.querySelector("#wfToolToggleBtn");pt&&(pt.textContent=T==="pan"?"抓手":"框选"),tt()},Se=()=>{if(!n)return;let Q=n.querySelector("#wfStudioYamlEditor");Q&&(Q.readOnly=B,document.activeElement!==Q&&(Q.value=K));let oe=n.querySelector("#wfStudioMermaidPre");oe&&(oe.textContent=F?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),fe(),ce()},Ee=()=>{if(!G||!k)return;let Q=i.filter(oe=>oe.kind==="Subflow");G.render({transport:e,boardState:a,def:k,selectedStepIds:P,readOnly:B,skills:r,schema:c,subflows:Q,danglingByStep:M,onMutate:(oe,se)=>{ue(oe,se)},onSelectSteps:oe=>{P=oe,Ue()},onResolveDangling:(oe,se,le)=>{ue(He=>{let je=He.steps.find(at=>at.id===oe);if(je)if(se.edgeKind==="next")je.next=le;else if(se.edgeKind==="onApprove")je.onApprove=le;else if(se.edgeKind==="onReject")je.onReject=le;else if(se.edgeKind==="onPass")je.onPass=le;else if(se.edgeKind==="onFail")je.onFail=le;else if(se.edgeKind==="onMergeFail")je.onMergeFail=le;else if(se.edgeKind==="onMaxIterations")je.onMaxIterations=le;else if(se.edgeKind==="decisionBranch"&&je.branches){let at=je.branches.find(yt=>yt.name===se.branchName);at&&(at.target=le)}else se.edgeKind==="subflowExit"&&se.exitName&&(je.exits={...je.exits||{},[se.exitName]:le})},"重连悬空边"),M[oe]=(M[oe]||[]).filter(He=>He!==se),M[oe].length===0&&delete M[oe]},onDismissDangling:(oe,se)=>{M[oe]=(M[oe]||[]).filter((le,He)=>He!==se),M[oe].length===0&&delete M[oe],Ue()},onCopySelection:_e,onDeleteSelection:()=>{Rt()},onSaveAsSubflow:()=>{zt()},onForkWorkflow:()=>{Ne()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{ee=!1,Fe()}})},Ve=(Q=!1)=>{if(n){if(N&&(k||F)){let oe=q==="flattened"&&F?En(F,k,_):k?Ga(k,_,M):En(F,null,_);N.render(oe,{direction:y,readOnly:B||q==="flattened",selectedStepIds:P,selectedEdgeId:D?.id||null,fitIfFirst:Q})}tt()}},Ue=(Q=!1)=>{n&&(Ve(Q),Ee())},Fe=()=>{if(!n)return;let Q=n.querySelector(".wf-studio");Q&&(Q.classList.toggle("is-lib-open",Z),Q.classList.toggle("is-sheet-open",ee))},we=(Q=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",S!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",S!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",S!=="mermaid"),st(),ce(),it(),Se(),Ue(Q),Fe())},Ie=()=>`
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
  `,ut=Q=>{let oe=Q.querySelector("#wfPaneCanvas"),se=Q.querySelector("#wfStudioInspector");N=_n(oe,{mode:"studio",direction:y,readOnly:B,initialViewport:C,onSelectionChange:(Te,Ye)=>{P=Te,D=Ye,Te.length>0&&Q.clientWidth<720&&(ee=!0,Fe()),Ee(),tt()},onConnectPort:(Te,Ye,pt)=>{!k||B||q==="flattened"||(ue(ct=>{let Je=ct.steps.find(Ge=>Ge.id===Te);if(Je){if(Ye==="next")Je.next=pt;else if(Ye==="onApprove")Je.onApprove=pt;else if(Ye==="onReject")Je.onReject=pt;else if(Ye==="onPass")Je.onPass=pt;else if(Ye==="onFail")Je.onFail=pt;else if(Ye==="onMergeFail")Je.onMergeFail=pt;else if(Ye==="decisionBranch"){Je.branches=[...Je.branches||[]];let Ge=Je.branches.find(ie=>!ie.target);Ge?Ge.target=pt:Je.branches.push({name:`to_${pt}`,target:pt,role:"pass"})}else if(Ye==="subflowExit"){let Ge={...Je.exits||{}},ie=Object.entries(Ge).find(([,_t])=>!_t||!String(_t).trim()),gt=ie?ie[0]:"done";Ge[gt]=pt,Je.exits=Ge}}},`连接 ${Te} → ${pt}`),M[Te]&&(M[Te]=M[Te].filter(ct=>ct.edgeKind!==Ye),M[Te].length===0&&delete M[Te]))},onDeleteEdge:Te=>{D=Te,Rt()},onNodeDoubleClick:Te=>{P=[Te],ee=!0,Fe(),Ee()},onViewportChange:Te=>{C=Te}}),N.setInteractionTool(T),G=dr(se);let le=Q.querySelector("#wfStudioSearch");le.oninput=()=>{l=le.value,st()};let He=Q.querySelector("#wfStudioLayerFilter");He.onchange=()=>{m=He.value,st()};let je=Q.querySelector("#wfStudioKindFilter");je.onchange=()=>{u=je.value,st()};let at=Q.querySelector("#wfStudioIncludeShadowed");at.onchange=()=>{g=at.checked,st()},Q.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{Re("workflow")}),Q.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{Re("subflow")}),Q.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Fn(),be()}),Q.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{Z=!Z,Fe()}),Q.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{Z=!1,Fe()}),Q.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{Z=!1,Fe()}),Q.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{ee=!ee,Fe()}),Q.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{qe(!1)}),Q.querySelector("#wfForkBtn")?.addEventListener("click",()=>{Ne()}),Q.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Ke()}),Q.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{f&&t.onStartSessionLocal?.(f)}),Q.querySelector("#wfSaveScopeSel")?.addEventListener("change",Te=>{j=Te.target.value==="repo"&&o?"repo":"global"}),Q.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",Te=>{z=Te.target.checked}),Q.querySelectorAll("[data-studio-pane]").forEach(Te=>{Te.onclick=()=>{let Ye=Te.dataset.studioPane;if(Ye===S)return;let pt=S==="yaml";S=Ye,we(!1),pt&&A&&re()}}),Q.querySelectorAll("[data-graph-mode]").forEach(Te=>{Te.onclick=()=>{let Ye=Te.dataset.graphMode;Ye!==q&&(q=Ye,Ye==="flattened"&&!F&&k?ae(!0):(ce(),Ue(!1)))}}),Q.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{y=y==="TD"?"LR":"TD",ce(),Ue(!1),window.requestAnimationFrame(()=>N?.fitToView())}),Q.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{T=T==="pan"?"select":"pan",N?.setInteractionTool(T),ce()}),Q.querySelector("#wfFitBtn")?.addEventListener("click",()=>N?.fitToView()),Q.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>N?.zoomBy(1.18)),Q.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>N?.zoomBy(1/1.18)),Q.querySelector("#wfUndoBtn")?.addEventListener("click",()=>te("undo")),Q.querySelector("#wfRedoBtn")?.addEventListener("click",()=>te("redo"));let yt=Q.querySelector("#wfAddStepSel");yt.onchange=()=>{let Te=yt.value;yt.value="",Te&&Oe(Te)};let ft=Q.querySelector("#wfStudioYamlEditor");ft.oninput=()=>{X(),K=ft.value,B||(A=!0,E=!1,ce())},Q.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{re().then(Te=>{I(Te?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),Q.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{kt(K,"已复制工作流 YAML")}),Q.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{F?.mermaid&&kt(F.mermaid,"已复制 Mermaid 源码")}),de=Zo(()=>{me()&&tt()}),ve=Te=>{if(!me()||Xn()!==null)return;let Ye=Te.target,pt=Ye?.tagName;if(pt==="INPUT"||pt==="TEXTAREA"||pt==="SELECT"||!!Ye?.isContentEditable){(Te.ctrlKey||Te.metaKey)&&Te.key.toLowerCase()==="s"&&(Te.preventDefault(),qe(!1));return}let Je=Te.ctrlKey||Te.metaKey,Ge=Te.key.toLowerCase();Je&&Ge==="z"&&!Te.shiftKey?(Te.preventDefault(),te("undo")):Je&&Ge==="z"&&Te.shiftKey||Je&&Ge==="y"?(Te.preventDefault(),te("redo")):Je&&Ge==="c"&&P.length>0?(Te.preventDefault(),_e()):Je&&Ge==="v"&&Us()?(Te.preventDefault(),Pt(!1)):Je&&Ge==="s"?(Te.preventDefault(),qe(!1)):Je&&Ge==="a"&&S==="canvas"&&k?(Te.preventDefault(),P=(k.steps||[]).map(ie=>ie.id),Ue(!1)):(Te.key==="Delete"||Te.key==="Backspace")&&S==="canvas"&&!B&&(P.length>0||D)?(Te.preventDefault(),Rt()):!Je&&Te.key==="0"&&S==="canvas"?(Te.preventDefault(),N?.fitToView()):Te.key==="Escape"&&(ee?(ee=!1,Fe()):Z?(Z=!1,Fe()):(P.length>0||D)&&(P=[],D=null,Ue(!1)))},window.addEventListener("keydown",ve)},Ce=()=>{X(),N&&(C=N.getViewport(),N.destroy(),N=null),G&&(G.destroy(),G=null),de&&(de(),de=null),ve&&(window.removeEventListener("keydown",ve),ve=null),n=null};return{async mount(Q,oe,se){Ce(),a=oe,V=ge(oe),n=Q,Q.className="wf-studio-host",Q.innerHTML=Ie(),ut(Q),$e(),k&&(!se||se===f)?(we(!1),be()):await be(se||f)},unmount:Ce,updateBoardState(Q){if(a=Q,!me())return;let oe=ge(Q);if(oe===V)return;V=oe;let se=n?.querySelector("#wfStudioInspector");se&&document.activeElement&&se.contains(document.activeElement)||Ee()},async openRef(Q){Q&&Q!==f&&await xe(Q)},async refreshCatalogOnly(){me()&&await be()},resetForRepositoryChange(){X(),d=!1,r=[],c=null,V="",L==="Repo"&&(f=null,k=null,K="",A=!1,E=!1,O=!1,x="",H=null,$=null,P=[],D=null,M={}),me()&&($e(),be())},getSelectedRef(){return f},hasUnsavedDraft(){return A}}}function pr(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function js(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function mr(e){Do();let t=null,n=null,a=null,i=null,o=pr(),r=o.view||"board",c=o.ref||null,d=!1,l=!1,m=new Set,u=new Set,g=null,f=!0,L="24h",B=new Map,x=0,H=!1,$=!1,k=!0,K=!1,j,p="",w="",A="",E=null,O=!1,z=!1,V="",F="normal",_="",v=null,h=null,S=null,q=!1,y={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},T=document.getElementById("mainContent"),C=document.getElementById("systemAlertBar"),P=document.getElementById("hibernateBanner"),D=document.getElementById("batchActionBar"),M=document.getElementById("hibernateBtn"),W=document.getElementById("pauseDispatchBtn"),R=document.getElementById("hibernateReportBody"),Z=document.getElementById("closeHibernateReportBtn"),ee=document.getElementById("repoPopover"),N=document.getElementById("queuePopover"),G=document.getElementById("resourcePopover"),ne=document.getElementById("toolsMenuPopover"),J=document.getElementById("filterPopover"),de=document.getElementById("repoBadge"),ve=document.querySelector(".view-switch"),me=document.getElementById("queuePillBtn"),X=document.getElementById("resourcePillBtn"),ge=document.getElementById("toolsMenuBtn"),Y=document.getElementById("moreFilterBtn"),ae=document.getElementById("refreshBtn"),re=document.getElementById("createBtn"),ue=document.querySelector(".filterbar"),te=document.getElementById("filterTimePreset"),$e=document.getElementById("customTimeWrap"),be=document.getElementById("filterCustomFrom"),xe=document.getElementById("filterCustomTo"),Re=document.getElementById("filterTerminalOnly"),Ne=document.getElementById("filterTagSelect"),_e=document.getElementById("filterIncludeChildTags"),Pt=document.getElementById("filterSearch"),Rt=document.getElementById("filterCountBadge"),Oe=document.getElementById("clearFilterBtn"),zt=document.getElementById("activeFilterCount"),qe=document.getElementById("archiveBoxBtn"),Ke=document.getElementById("sessionLocalBtn"),st=document.getElementById("sessionLocalBadge"),tt=()=>{ae.innerHTML=`${ye("refresh",13)}<span>刷新</span>`,re.innerHTML=`${ye("plus",13)}<span>新建</span>`,ne.querySelectorAll("[data-menu-icon]").forEach(U=>{let pe=U.dataset.menuIcon;if(pe){let ke=U.textContent||"";U.innerHTML=`${ye(pe,14)}<span>${s(ke)}</span>`}});let b={system:"monitor",light:"sun",dark:"moon"};ne.querySelectorAll("[data-theme-pref]").forEach(U=>{let pe=U.dataset.themePref,ke=U.textContent||"";U.innerHTML=`${ye(b[pe],12)}<span>${s(ke)}</span>`})},it=()=>{let b=Ho(),U=ma();ne.querySelectorAll("[data-theme-pref]").forEach(pe=>{pe.classList.toggle("active",pe.dataset.themePref===b)}),ge.title=`外观主题（${fa(b,U)}）、调度管理、仓库与维护`};tt(),it(),Fo(()=>{it(),r==="timeline"&&t&&n&&Ge(t)&&Ut()}),ne.querySelectorAll("[data-theme-pref]").forEach(b=>{b.onclick=()=>{let U=b.dataset.themePref,pe=Wo(U);I(`已切换主题：${fa(U,pe)}`)}}),uo();let fe=b=>{for(let U of[ee,N,G,ne,J])U!==b&&U.classList.add("hidden")},ce=()=>{Ee(),Za(),Fn(),Q.reset(),He.resetCaches(),l=!1,m.clear(),u.clear(),g=null,B.clear(),y.selectedTagId=null,y.search="",Ne.value="",Pt.value="",n=null,a=null,p="",w="",A="",je.resetForRepositoryChange()},Se=ko(e,{onRepositoryChanged:async()=>{ce(),await Pe(!1,!0)},onUserConfigUpdated:async()=>{await Pe(!1,!0)}}),Ee=()=>{i=null,Xa(),We("detailDrawer")};Qe({id:"detailDrawer",onClose:Ee,hasUnsavedChanges:eo,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Qe({id:"attachModal",onClose:()=>We("attachModal"),hasUnsavedChanges:()=>{let b=document.getElementById("attachModal");if(!b||b.classList.contains("hidden"))return!1;let U=document.getElementById("inAttachSessionId").value.trim(),pe=document.getElementById("inAttachTitle").value.trim(),ke=document.getElementById("inAttachDesc").value.trim();return!!(U||pe||ke)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Qe({id:"perfPlanModal",onClose:()=>We("perfPlanModal")}),Qe({id:"fastForwardModal",onClose:()=>We("fastForwardModal")});let Ve=()=>{Se.open(t,"user")},Ue=Bo(e,async()=>{await Pe(!1,!0)},Ve),Fe=Ra(e,async b=>{b&&(u.clear(),g=null),await Pe(!1,!0)},Ve),we=Eo(e,async()=>{await Pe(!1,!0)}),Ie=mo(e,async()=>{await Pe(!1,!0)},Ve),ut=lo(e),Ce=po(e),Q=Co(e,(b,U)=>{Ge(t)&&Ue.openCreate(t,null,{title:b,description:U})}),oe=To(e,{onOpenUpdateFeedSettings:()=>{Se.open(t,"user")},onReconnectingChange:(b,U)=>{z=b,V=U||"新版服务正在重启，预计 2~10 秒自动重连...";let pe=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);gt(pe)},onStatusLoaded:b=>{let U=document.getElementById("menuUpdateMeta");if(U){let pe=Mt(b.currentVersion);U.textContent=b.lastCheck?.hasUpdate?`${pe} · 有新版`:pe}},onUpdateCompleted:async()=>{await Pe(!1,!0)}}),se=Mo(e,{onLifecycleModeChange:(b,U)=>{F=b,_=U||"";let pe=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);gt(pe)},onRestartCompleted:async()=>{await Pe(!1,!0)}}),le=$o(e,async()=>{await Pe(!1,!0)},b=>{bn(b,!1)},Ve),He=So(e,{onCountsChanged:(b,U)=>{let pe=document.getElementById("menuSessionLocalMeta");pe&&(pe.textContent=U>0?`⚠ ${U} 待审`:b>0?`${b} 运行`:""),U>0?(st.textContent=String(U),st.classList.remove("hidden"),Ke.classList.add("btn-warn")):b>0?(st.textContent=String(b),st.classList.remove("hidden"),Ke.classList.remove("btn-warn")):(st.classList.add("hidden"),Ke.classList.remove("btn-warn"))},onOpenLibrary:b=>{at(b)}}),je=ur(e,{onLibraryChanged:async()=>{await Pe(!1,!0)},onStartSessionLocal:b=>{He.open(b)},onSelectedRefChange:b=>{r==="workflows"&&js("workflows",b)},onOpenUserTierConfig:Ve});function at(b){b&&(c=b),r!=="workflows"?(r="workflows",js("workflows",b||je.getSelectedRef()),Ut()):b&&(js("workflows",b),je.openRef(b))}let yt={onSelectTask:b=>{bn(b,!1)},onUpdateRuntime:async(b,U,pe,ke,Le)=>{try{await e.updateRuntime(b,U,pe,ke,Le),Le&&I("已手动解除合并独占锁"),await Pe(!1,!0)}catch(Be){I(`更新运行配置失败：${Be.message}`)}},onProbeAntigravity:async()=>{try{let b=await e.probeAntigravity();return I(b.message||(b.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Pe(!1,!0),b}catch(b){return I(`检测 Antigravity 连接失败：${b.message}`),null}},onConnectAntigravity:async b=>{try{let U=await e.connectAntigravity(b);return I(U.message||(U.connected?"Antigravity 已连接":"Antigravity 连接失败")),U.connected&&await Pe(!1,!0),U}catch(U){return I(`连接 Antigravity 失败：${U.message}`),null}},onProbeAdapter:async b=>{try{let U=await e.probeAdapter(b),pe=U.connected?`${b} 连接正常`:`${b} 未连接`,ke=typeof U.syncedModelCount=="number"&&U.syncedModelCount>0?`（已同步 ${U.syncedModelCount} 个模型）`:"";return I(`${U.message||pe}${ke}`),await Pe(!1,!0),U}catch(U){return I(`检测 ${b} 连接失败：${U.message}`),null}},onRefreshAdapterModels:async b=>{try{let U=await e.refreshAdapterModels(b),pe=U.models?.length??0;return I(`已刷新 ${U.adapterName||b} 模型列表（共 ${pe} 个模型）`),await Pe(!1,!0),U}catch(U){return I(`刷新 ${b} 模型失败：${U.message}`),null}},onApplyPerformancePreset:async b=>{try{let U=await e.applyPerformancePreset(b,!1);I(U.record.succeeded?`已应用性能预设「${U.record.presetName}」：${U.record.summary}`:`预设「${U.record.presetName}」部分失败：${U.record.errorMessage||U.record.summary}`),await Pe(!1,!0),Tt(!0)}catch(U){I(`应用性能预设失败：${U.message}`)}},onOpenPerformancePlanModal:()=>{fe(),Te()},onOpenTestProfilerModal:()=>{fe(),Ge(t)&&Q.open(t)},onShowToast:b=>{I(b)}},ft={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async b=>{let U=await e.setPerformancePlanEnabled(b);return await Pe(!0,!0),U},onSavePreset:async b=>{let U=await e.savePerformancePreset(b);return await Pe(!0,!0),U.snapshot},onDeletePreset:async b=>{let U=await e.deletePerformancePreset(b);return await Pe(!0,!0),U},onApplyPreset:async(b,U)=>{let pe=await e.applyPerformancePreset(b,U);return await Pe(!0,!0),Tt(!0),pe},onSaveRule:async b=>{let U=await e.savePerformanceRule(b);return await Pe(!0,!0),U.snapshot},onDeleteRule:async b=>{let U=await e.deletePerformanceRule(b);return await Pe(!0,!0),U},onToggleRule:async(b,U)=>{let pe=await e.togglePerformanceRule(b,U);return await Pe(!0,!0),pe.snapshot},onApplyTemplate:async b=>{let U=await e.applyPerformanceTemplate(b);return await Pe(!0,!0),U},onConfirm:(b,U,pe="确定",ke=!1)=>Ze(U,b,pe,ke),onShowToast:b=>I(b)};async function Te(){ze("perfPlanModal");try{t?.performancePlan&&Dt(t.performancePlan,ft);let b=await e.getPerformancePlans();Dt(b,ft)}catch(b){I(`加载性能计划失败：${b.message}`)}}function Ye(){if(!t||!t.snapshot){I("请先添加或选择一个 Git 仓库");return}let b=document.getElementById("fastForwardTargetHint");b&&(b.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,ze("fastForwardModal")}async function pt(){try{if(!Ge(t)){I("请先添加或选择一个 Git 仓库");return}r!=="board"&&(r="board"),l?Ut():(l=!0,await Pe(!1,!0)),window.requestAnimationFrame(()=>{_o(T,"archived")})}catch(b){I(`跳转归档区失败：${b.message}`)}}function ct(b){let U=b.snapshot?(()=>{let{generatedAtUtc:pe,...ke}=b.snapshot;return ke})():null;return JSON.stringify({hasActiveRepository:b.hasActiveRepository!==!1&&!!b.snapshot,activeRepositoryId:b.activeRepositoryId??null,repositories:b.repositories??[],userConfig:b.userConfig??null,snapshot:U,adapters:b.adapters,modelsByAdapter:b.modelsByAdapter,connectedWaiterTaskIds:b.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:b.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:b.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:b.pendingMergeRetryTaskIds,testQueue:b.testQueue,mergeQueue:b.mergeQueue,performancePlan:b.performancePlan})}function Je(b,U){if(t){I(`${b}：${U}`);return}Gn(T),T.className="tree-page",T.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(b)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(U)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let pe=document.getElementById("retryBootBtn");pe&&(pe.onclick=()=>{Pe(!1,!0)})}function Ge(b){return!!(b&&b.hasActiveRepository!==!1&&b.snapshot)}function ie(){if(!t)return;let b=t.repositories||[],U=document.getElementById("menuRepoMgrMeta");U&&(U.textContent=b.length>0?`${b.length} 仓库`:"未添加");let pe=document.getElementById("menuPerfPlanMeta");if(pe){let et=t.performancePlan;et?et.enabled?et.nextTrigger?pe.textContent=`下次 ${et.nextTrigger.displayText}`:pe.textContent=(et.presets||[]).length>0?`${et.presets.length} 预设`:"":pe.textContent="已停用":pe.textContent=""}if(!Ge(t)){de.textContent=b.length>0?`选择仓库 (${b.length}) ▾`:"+ 添加 / 新建仓库 ▾",ve.classList.remove("hidden"),ue.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),z||F!=="normal"?gt([]):C.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let et=(t.adapters||[]).filter(Js=>Js.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${et}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",me.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),qe.textContent="已归档 (0)",qe.classList.add("hidden"),Ht(),G.classList.contains("hidden")||Ds(G,t,yt),ee.classList.contains("hidden")||Fs(ee,t,Gs);return}ve.classList.remove("hidden"),ue.classList.toggle("hidden",r==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ke,testQueue:Le,mergeQueue:Be}=t;de.textContent=`${ke.repositoryName} · ${ke.baseBranch} ▾`;let nt=Math.max(1,ke.totalLogicalProcessors??16),mt=ke.testMaxCpuCores??0,lt=mt>0&&mt<nt?`${mt}核`:"满核",$t=document.getElementById("slotLiveDot");$t.className=ke.dispatchPaused?"live-dot is-warn":ke.activeSlotCount>0?"live-dot is-run":"live-dot";let Et=t.performancePlan?.currentMaxCpuPerformancePercent,Bt=Et!=null&&Et<100?` · CPU ${Et}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${ke.activeSlotCount}/${ke.maxConcurrency} · ${lt}${Bt}`;let St=t.performancePlan?.recentEvents?.[0];O?St&&St.eventId!==E&&(E=St.eventId,St.triggerSource==="schedule"&&I(`性能计划已自动触发「${St.presetName}」：${St.summary}`)):(O=!0,E=St?.eventId||null);let Ct=Be?.active,Me=Be?.queued?.length??0,Jt=Le?.running||[],Kt=Le?.queued?.length??0,Ae=document.getElementById("queueLiveDot"),bt=document.getElementById("queuePillText");if(me.classList.remove("is-active","is-test-running","is-warn"),Ct){me.classList.add("is-active"),Ae.className="live-dot is-merge";let et=Me+Kt;bt.textContent=`合入 #${Ct.taskId} ${Ct.stageLabel}${et>0?` (+${et})`:""}`}else if(Jt.length>0){me.classList.add("is-test-running"),Ae.className="live-dot is-test";let et=Jt[0],Js=(et.totalStepCount||0)>0?` ${Math.min(et.currentStepIndex||(et.completedStepCount||0)+1,et.totalStepCount)}/${et.totalStepCount}`:"",wr=et.estimatedRemainingMs?` ~${rt(et.estimatedRemainingMs)}`:"",Ia=Math.max(0,Jt.length-1)+Kt+Me;bt.textContent=`测试 #${et.taskId}${Js}${wr}${Ia>0?` (+${Ia})`:""}`}else Me>0||Kt>0?(me.classList.add("is-warn"),Ae.className="live-dot is-warn",bt.textContent=`队列等待 ${Me+Kt}`):(Ae.className="live-dot",bt.textContent="验证空闲");Ht();let Gt=ke.scheduledTasks||[],cn=Gt.filter(et=>et.hasOverlapWarning),Ta=Gt.filter(et=>et.enabled).length;document.getElementById("menuScheduleMeta").textContent=cn.length>0?`⚠ ${cn.length} 告警`:Ta>0?`${Ta} 启用`:"";let Qs=document.getElementById("toolsAlertBadge");cn.length>0?(Qs.textContent=String(cn.length),Qs.classList.remove("hidden")):Qs.classList.add("hidden");let hr=ke.archivedTaskCount??0;qe.textContent=`已归档 (${hr})`,qe.classList.toggle("hidden",r!=="board");let vr=Zt(ke.tags||[]),yr=y.selectedTagId!==null?String(y.selectedTagId):"";Ne.innerHTML=['<option value="">全部标签</option>',...vr.map(et=>`<option value="${et.tag.id}">${"　".repeat(et.depth)}${s(et.tag.name)}</option>`)].join(""),Ne.value=yr;let Dn=0;y.timePreset!=="all"&&Dn++,y.filterTerminalOnly||Dn++,y.includeChildTags||Dn++,zt.textContent=String(Dn),zt.classList.toggle("hidden",Dn===0);let br=Dn>0||!!y.search.trim()||y.selectedTagId!==null;Oe.classList.toggle("hidden",!br);let xa=Array.isArray(ke.tasks)?ke.tasks:[],Ys=ke.activeTotalTaskCount??xa.filter(et=>!et.isArchived).length,Ma=xa.filter(et=>!et.isArchived).length;Rt.textContent=Ma===Ys?`活跃 ${Ys} 条`:`显示 ${Ma} / ${Ys} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),gt(cn),zs(),N.classList.contains("hidden")||la(N,t,yt),G.classList.contains("hidden")||Ds(G,t,yt),ee.classList.contains("hidden")||Fs(ee,t,Gs)}function gt(b){if(z){C.classList.add("is-reconnecting"),C.classList.remove("hidden"),C.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(V||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let Be=C.querySelector("#alertOpenUpdateModalBtn");Be&&(Be.onclick=()=>oe.open());return}if(F==="restarting"){C.classList.add("is-reconnecting"),C.classList.remove("hidden"),C.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(_||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let Be=C.querySelector("#alertOpenSystemModalBtn");Be&&(Be.onclick=()=>se.open());return}if(F==="stopped"){C.classList.remove("is-reconnecting"),C.classList.remove("hidden"),C.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ye("power",12)}<span>${s(_||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let Be=C.querySelector("#alertOpenSystemModalBtn");Be&&(Be.onclick=()=>se.open());let nt=C.querySelector("#alertReconnectSystemBtn");nt&&(nt.onclick=()=>{se.reconnect()});return}if(C.classList.remove("is-reconnecting"),!t||!Ge(t)){C.classList.add("hidden"),C.innerHTML="";return}let{snapshot:U}=t,pe=[];U.mergeLockTaskId&&pe.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${U.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ye("lock",12)}<span>合并独占中 #${U.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let Be of b)pe.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Be.lastTaskId||0}" title="${s(Be.overlapWarningMessage||"")}">
          ${ye("alert",12)}<span>定时「${s(Be.name)}」阻塞（跳 ${Be.skippedCount} 次）</span>
        </button>
      `);let ke=U.staleSessionTaskIds||[];if(ke.length>0&&pe.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ke[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ye("alert",12)}<span>${ke.length} 个会话空闲疑卡住（#${ke.slice(0,3).join(", #")}${ke.length>3?"…":""}）</span>
        </button>
      `),pe.length===0){C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML=`
      <div class="alert-strip-items">${pe.join("")}</div>
      ${b.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `,C.querySelectorAll("[data-alert-unlock-lock]").forEach(Be=>{Be.onclick=()=>{let nt=Number(Be.dataset.alertUnlockLock);(async()=>await Ze(`确定手动解除工单 #${nt} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&yt.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),C.querySelectorAll("[data-alert-schedule-task]").forEach(Be=>{Be.onclick=()=>{let nt=Number(Be.dataset.alertScheduleTask);nt>0?bn(nt,!1):t&&le.open(t)}}),C.querySelectorAll("[data-alert-jump-task]").forEach(Be=>{Be.onclick=()=>{bn(Number(Be.dataset.alertJumpTask),!1)}});let Le=C.querySelector("#alertOpenScheduleBtn");Le&&(Le.onclick=()=>{t&&le.open(t)})}function _t(){return h||v?.lastSuspendReport||null}function Ft(){let b=Ge(t)?t.snapshot:null,U=!!b?.hibernateActive,pe=b?.userPausedTaskCount??0,ke=!!v?.hibernateActive,Le=v?.userPausedTaskCount??0,Be=U||ke,nt=Math.max(pe,Le),mt=Be?_t():null,lt=Be?v?.manualStopRequired!==void 0?v.manualStopRequired:mt?.manualStopRequired||[]:[],$t=Be?v?.pendingMerges!==void 0?v.pendingMerges:mt?.pendingMerges||[]:[],Et=Be&&mt?mt.errors||[]:[],Bt=v?v.activeMergeCount:b?.activeMergeTaskId?1:0,St=v?v.activeTestCount:t?.testQueue?.running?.length??0,Ct=v?v.runningTaskCount:(b?.tasks||[]).filter(Kt=>!Kt.isArchived&&Kt.executionMode!=="ExternalSession"&&(Kt.status==="Running"||Kt.status==="Planning")).length,Me=[];lt.length>0&&Me.push(`${lt.length} 个会话需人工停止`),($t.length>0||Bt>0)&&Me.push(`${Math.max($t.length,Bt)} 个原子合并进行中`),St>0&&Me.push(`${St} 个测试仍在运行`),Be&&Ct>0&&Me.push(`${Ct} 个运行中工单未挂起`);let Jt=Be&&Me.length===0&&(v?v.safeToShutdown:!0);return{activeRepo:b,isHibernated:Be,userPausedCount:nt,report:mt,manualStops:lt,pendingMerges:$t,errors:Et,activeMerges:Bt,activeTests:St,runningTasks:Ct,unsafeReasons:Me,safeToShutdown:Jt,hibernatedRepoCount:v?.hibernatedRepoCount??(U?1:0),totalRepoCount:v?.totalRepoCount??(t?.repositories?.length||(b?1:0))}}function Ht(){let b=Ft(),pe=b.totalRepoCount>0||!!b.activeRepo||b.isHibernated||b.userPausedCount>0;if(M.classList.toggle("hidden",!pe),M.disabled=S!==null,S==="suspend"?(M.innerHTML=`${ye("moon",12)}<span>休眠中…</span>`,M.className="btn btn-hibernate-active btn-sm"):S==="resume"?(M.innerHTML=`${ye("play",12)}<span>恢复中…</span>`,M.className="btn btn-hibernate-active btn-sm"):b.isHibernated||b.userPausedCount>0?(M.innerHTML=`${ye("play",12)}<span>恢复全部</span>`,M.className="btn btn-hibernate-active btn-sm",M.title=`一键恢复全部已休眠仓库与 ${b.userPausedCount} 个已挂起会话`):(M.innerHTML=`${ye("moon",12)}<span>休眠</span>`,M.className="btn btn-sm",M.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!b.activeRepo||b.activeRepo.hibernateActive?W.classList.add("hidden"):(W.classList.remove("hidden"),W.disabled=S!==null,W.innerHTML=b.activeRepo.dispatchPaused?`${ye("play",12)}<span>恢复派发</span>`:`${ye("pause",12)}<span>仅停派发</span>`,W.className=b.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",W.title=b.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(b.isHibernated||b.userPausedCount>0||b.manualStops.length>0||b.pendingMerges.length>0)){P.classList.add("hidden"),P.innerHTML="";return}let Le=b.manualStops.length+b.pendingMerges.length+b.errors.length;P.classList.remove("hidden"),P.classList.toggle("is-unsafe",b.isHibernated&&!b.safeToShutdown);let Be=b.totalRepoCount>1?`（${b.hibernatedRepoCount}/${b.totalRepoCount} 仓库已冻结）`:"",nt=b.isHibernated?b.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${s(b.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',mt=b.isHibernated?`💤 全局休眠中${Be}`:"💤 存在待续跑的休眠会话";P.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${s(mt)}</span>
        <span>已挂起 <strong>${b.userPausedCount}</strong> 个会话</span>
        ${nt}
      </div>
      <div class="hibernate-banner-actions">
        ${Le>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${Le})</button>`:b.report||v?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${S!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let lt=P.querySelector("#hibernateBannerDetailBtn");lt&&(lt.onclick=()=>qt());let $t=P.querySelector("#hibernateBannerRefreshBtn");$t&&($t.onclick=()=>{Tt(!1)});let Et=P.querySelector("#hibernateBannerResumeBtn");Et&&(Et.onclick=()=>{nn()})}function dn(){let b=Ft(),U=b.report,pe=v,ke=document.getElementById("hibernateReportSub");ke&&(ke.textContent=b.isHibernated?b.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let Le=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${pe?`${pe.hibernatedRepoCount}/${pe.totalRepoCount}`:U?.pausedRepoCount??b.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${b.userPausedCount}</span>
          ${U?`<span class="tag">已中止测试：${U.cancelledTestRunCount}</span>`:""}
          ${U?`<span class="tag">已排空合并：${U.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${b.safeToShutdown?"is-safe":"is-unsafe"}">
          ${b.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,Be=b.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${b.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${b.manualStops.map(Me=>`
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
      `:"",nt=b.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${b.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${b.pendingMerges.map(Me=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${Me.taskId} ${s(Me.title||"合并中工单")}</strong> <span class="tag">${s(Me.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(Me.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",mt=b.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${b.errors.length}）</div>
          ${b.errors.map(Me=>`<div style="font-size:12px;margin-bottom:4px;">• ${s(Me)}</div>`).join("")}
        </div>
      `:"",lt=U?.suspendedTasks||[],$t=lt.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${lt.length}）</div>
          ${lt.map(Me=>`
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
      `:"",Et=!Be&&!nt&&!mt&&!$t?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";R.innerHTML=`
      ${Le}
      ${Be}
      ${nt}
      ${mt}
      ${$t}
      ${Et}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${b.isHibernated||b.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${S!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,R.querySelectorAll(".hib-copy-sid-btn").forEach(Me=>{Me.onclick=()=>{let Jt=Me.dataset.sid||"";Jt&&kt(Jt,"已复制会话 ID")}});let Bt=R.querySelector("#hibModalRefreshBtn");Bt&&(Bt.onclick=()=>{Tt(!1).then(()=>dn())});let St=R.querySelector("#hibModalResumeBtn");St&&(St.onclick=()=>{We("hibernateReportModal"),nn()});let Ct=R.querySelector("#hibModalCloseBtn");Ct&&(Ct.onclick=()=>We("hibernateReportModal"))}function qt(){dn(),ze("hibernateReportModal")}Qe({id:"hibernateReportModal",onClose:()=>We("hibernateReportModal")}),Z.onclick=()=>We("hibernateReportModal");async function Tt(b=!0){if(q)return v;q=!0;try{let U=await e.getHibernateStatus({scope:"all"});if(v=U,h=U.hibernateActive?U.lastSuspendReport??null:null,Ht(),!b){let pe=Ft();I(U.hibernateActive?pe.safeToShutdown?`休眠状态已刷新：已挂起 ${U.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${pe.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return U}catch(U){return b||I(`查询休眠状态失败：${U.message}`,{isError:!0}),null}finally{q=!1}}async function Vs(){if(!(S||!await Ze("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){S="suspend",Ht();try{let U=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(h=U,await Promise.all([Tt(!0),Pe(!1,!0)]),(U.manualStopRequired?.length??0)>0||(U.pendingMerges?.length??0)>0||(U.errors?.length??0)>0||!U.safeToShutdown)I(`已休眠 ${U.suspendedTaskCount} 个会话，存在 ${(U.manualStopRequired?.length??0)+(U.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),qt();else{let ke=U.cancelledTestRunCount>0?`、中止 ${U.cancelledTestRunCount} 个测试`:"",Le=U.drainedMergeCount>0?`、排空 ${U.drainedMergeCount} 个合并`:"";I(`💤 已全局休眠：挂起 ${U.suspendedTaskCount} 个会话${ke}${Le}，当前可安全关机`,{durationMs:5e3})}}catch(U){I(`全局休眠失败：${U.message}`,{isError:!0})}finally{S=null,Ht()}}}async function nn(){if(!S){S="resume",Ht();try{let b=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});h=null,await Promise.all([Tt(!0),Pe(!1,!0)]);let U=[];b.resumedInPlaceCount>0&&U.push(`原地续跑 ${b.resumedInPlaceCount}`),b.resumedFreshSessionCount>0&&U.push(`新会话续跑 ${b.resumedFreshSessionCount}`),b.deferredByConcurrencyCount>0&&U.push(`并发延后 ${b.deferredByConcurrencyCount}`);let pe=U.length>0?`（${U.join("、")}）`:"";b.errors?.length>0?I(`已恢复 ${b.resumedRepoCount} 个仓库${pe}，但有 ${b.errors.length} 项错误：${b.errors[0]}`,{isError:!0,durationMs:6e3}):I(`▶ 已恢复 ${b.resumedRepoCount} 个仓库${pe}`,{durationMs:4500})}catch(b){I(`恢复休眠失败：${b.message}`,{isError:!0})}finally{S=null,Ht()}}}function zs(){if(!t||!Ge(t)||r!=="board"){D.classList.add("hidden"),D.innerHTML="";return}let b=t.snapshot.tasks||[],U=new Map(b.map(Ae=>[Ae.id,Ae]));for(let Ae of[...u])U.has(Ae)||u.delete(Ae);if(u.size===0){D.classList.add("hidden"),D.innerHTML="";return}let pe=[...u].map(Ae=>U.get(Ae)).filter(Ae=>!!Ae),ke=pe.filter(Ae=>Ae.status!=="Done"&&Ae.status!=="Cancelled"),Le=pe.filter(Ae=>!Ae.isArchived&&Ae.status==="Draft"),Be=pe.filter(Ae=>!Ae.isArchived&&(Ae.status==="Failed"||Ae.status==="Cancelled")),nt=pe.filter(Ae=>!Ae.isArchived),mt=pe.filter(Ae=>!!Ae.isArchived),lt=pe.filter(Ae=>!Ae.isArchived&&Ae.status!=="Done"&&Ae.status!=="Cancelled"),$t=b.filter(Ae=>!Ae.isArchived&&["Draft","Blocked","Queued"].includes(Ae.status));D.classList.remove("hidden"),D.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${pe.length}</strong> 条工单</span>
        ${$t.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${$t.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${b.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${ke.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ye("edit",12)}<span>批量编辑${ke.length>0?` (${ke.length})`:""}</span></button>
        ${Le.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ye("play",12)}<span>发布 (${Le.length})</span></button>`:""}
        ${Be.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ye("rotate-ccw",12)}<span>重激活 (${Be.length})</span></button>`:""}
        ${nt.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ye("archive",12)}<span>归档 (${nt.length})</span></button>`:""}
        ${mt.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ye("archive-restore",12)}<span>恢复 (${mt.length})</span></button>`:""}
        ${lt.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ye("x",12)}<span>撤销 (${lt.length})</span></button>`:""}
      </div>
    `;let Et=D.querySelector("#batchSelectNotStartedBtn");Et&&(Et.onclick=()=>{u.clear();for(let Ae of $t)u.add(Ae.id);Ut()}),D.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Ae of b)u.add(Ae.id);Ut()},D.querySelector("#batchClearSelectionBtn").onclick=()=>{u.clear(),g=null,Ut()};let Bt=D.querySelector("#batchOpenEditBtn");Bt&&(Bt.onclick=()=>{t&&pe.length>0&&Fe.open(t,pe)});let St=D.querySelector("#batchPublishBtn");St&&(St.onclick=()=>{(async()=>{try{let Ae=await e.batchUpdateTasks({taskIds:Le.map(bt=>bt.id),publishDrafts:!0});I(Ae.message||`已批量发布 ${Ae.updatedCount} 条草稿工单`),u.clear(),await Pe(!1,!0)}catch(Ae){I(`批量发布失败：${Ae.message}`)}})()});let Ct=D.querySelector("#batchRetryBtn");Ct&&(Ct.onclick=()=>{(async()=>{let Ae=0,bt=0;for(let Gt of Be)try{await e.retryTask(Gt.id),Ae++}catch{bt++}I(bt===0?`已批量重新激活 ${Ae} 条工单`:`已重新激活 ${Ae} 条工单，${bt} 条失败`),u.clear(),await Pe(!1,!0)})()});let Me=D.querySelector("#batchArchiveBtn");Me&&(Me.onclick=()=>{(async()=>{if(await Ze(`确定批量归档已选的 ${nt.length} 条工单吗？`,"批量归档工单","确认归档"))try{let bt=nt.map(cn=>cn.id),Gt=await e.archiveTasksBatch(bt,!0);i!==null&&bt.includes(i)&&Ee(),I(Gt.message||`已批量归档 ${bt.length} 条工单`),u.clear(),await Pe(!1,!0)}catch(bt){I(`批量归档失败：${bt.message}`)}})()});let Jt=D.querySelector("#batchUnarchiveBtn");Jt&&(Jt.onclick=()=>{(async()=>{try{let Ae=mt.map(Gt=>Gt.id),bt=await e.archiveTasksBatch(Ae,!1);I(bt.message||`已批量恢复 ${Ae.length} 条工单`),u.clear(),await Pe(!1,!0)}catch(Ae){I(`批量恢复失败：${Ae.message}`)}})()});let Kt=D.querySelector("#batchCancelBtn");Kt&&(Kt.onclick=()=>{(async()=>{if(!await Ze(`确定批量撤销已选的 ${lt.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let bt=0,Gt=0;for(let cn of lt)try{await e.cancelTask(cn.id,"KeepDependentsBlocked",!1),bt++}catch{Gt++}I(Gt===0?`已批量撤销 ${bt} 条工单`:`已撤销 ${bt} 条工单，${Gt} 条失败`),u.clear(),await Pe(!1,!0)})()})}function Ut(){if(t){if(ie(),r==="workflows"){D.classList.add("hidden"),Gn(T);let b=c;c=null,d?(je.updateBoardState(t),b&&je.openRef(b)):(d=!0,je.mount(T,t,b)),Ln();return}if(d&&(je.unmount(),d=!1),!Ge(t)){D.classList.add("hidden"),Gn(T),wo(T,t,e,{onRepositoryChanged:async()=>{ce(),await Pe(!1,!0)},onUserConfigUpdated:async()=>{await Pe(!1,!0)},onOpenWorkflowLibrary:()=>{at()},onOpenSessionLocal:()=>{He.open()}});return}r==="board"?Vo(T,t,{archivedSectionExpanded:l,collapsedTaskIds:m,selectedTaskIds:u},{onSelectTask:b=>{bn(b,!1)},onToggleTaskSelection:(b,U,pe,ke)=>{if(pe&&g!==null&&ke.length>0){let Le=ke.indexOf(g),Be=ke.indexOf(b);if(Le>=0&&Be>=0){let nt=Math.min(Le,Be),mt=Math.max(Le,Be);for(let lt=nt;lt<=mt;lt++)U?u.add(ke[lt]):u.delete(ke[lt])}else U?u.add(b):u.delete(b)}else U?u.add(b):u.delete(b);g=b,Ut()},onToggleSectionSelection:(b,U)=>{for(let pe of b)U?u.add(pe):u.delete(pe);Ut()},onOpenTaskFolder:b=>{(async()=>{try{let U=await e.openTaskStorageFolder(b);I(U.message||`已打开工单 #${b} 文件空间`)}catch(U){I(`打开文件空间失败：${U.message}`)}})()},onForceWake:b=>{(async()=>{try{await e.forceWake(b,"用户从看板卡片点击强制唤醒"),I(`工单 #${b} 已强制唤醒`),await Pe(!1,!0)}catch(U){I(`强制唤醒失败：${U.message}`)}})()},onApprovePlan:b=>{(async()=>{try{await e.approvePlan(b,!0),I(`工单 #${b} 已批准并开工`),await Pe(!1,!0)}catch(U){I(`批准失败：${U.message}`)}})()},onRetryTask:b=>{(async()=>{try{await e.retryTask(b),I(`工单 #${b} 已重新激活`),await Pe(!1,!0)}catch(U){I(`重新激活失败：${U.message}`)}})()},onStartTaskNow:b=>{(async()=>{try{await e.startTaskNow(b),I(`工单 #${b} 已手动开始执行`),await Pe(!1,!0)}catch(U){I(`手动开始执行失败：${U.message}`)}})()},onArchiveTask:(b,U)=>{(async()=>{try{let pe=await e.archiveTask(b,U);I(pe.message||(U?`工单 #${b} 已归档`:`工单 #${b} 已取消归档`)),U&&i===b&&Ee(),await Pe(!1,!0)}catch(pe){I(`归档操作失败：${pe.message}`)}})()},onBulkArchiveDone:b=>{b.length&&(async()=>{I(`正在归档 ${b.length} 条已完成工单...`);try{let U=await e.archiveTasksBatch(b,!0);i!==null&&b.includes(i)&&Ee(),I(U.message||`已归档 ${U.archivedTaskCount??b.length} 条已完成工单`),await Pe(!1,!0)}catch(U){I(`批量归档失败：${U.message}`)}})()},onToggleTreeNode:b=>{m.has(b)?m.delete(b):m.add(b),Ut()},onSetTreeCollapsedAll:(b,U)=>{for(let pe of b)U?m.add(pe):m.delete(pe);Ut()},onToggleArchivedSection:()=>{l=!l,Pe(!1,!0)}}):(Gn(T),n?Qo(T,n,t.snapshot.tags||[],{onSelectTask:b=>{bn(b,!1)},includeArchived:f,onToggleIncludeArchived:()=>{f=!f,Pe(!1,!0)},rangePreset:y.timePreset!=="all"?y.timePreset==="custom"?"custom":y.timePreset:L,onChangeRangePreset:b=>{L=b,y.timePreset!=="all"&&(y.timePreset="all",te.value="all",$e.classList.add("hidden")),Pe(!1,!0)},ledgerReport:a}):(T.className="tree-page",T.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),Ln(),Ue.refresh(t),Fe.refresh(t),we.refresh(t),Ie.refresh(t),le.refresh(t)}}function fr(b,U){if(B.delete(b),B.set(b,U),B.size>40){let pe=B.keys().next().value;pe!==void 0&&B.delete(pe)}}function gr(b){let U=t?.snapshot;if(!U)return null;let pe=U.tasks||[],ke=pe.find(Me=>Me.id===b);if(!ke)return null;let Le=new Map(pe.map(Me=>[Me.id,Me])),Be=new Map((U.tags||[]).map(Me=>[Me.id,Me])),nt=ke.parentTaskId?Le.get(ke.parentTaskId)??null:null,mt=pe.filter(Me=>Me.parentTaskId===b),lt=pe.filter(Me=>(Me.dependencyIds||[]).includes(b)),$t=(ke.dependencyIds||[]).map(Me=>Le.get(Me)).filter(Me=>!!Me).map(Me=>({taskId:Me.id,title:Me.title,status:Me.status,mergedCommitHash:Me.mergedCommitHash??null})),Et=(ke.tagIds||[]).map(Me=>Be.get(Me)).filter(Me=>!!Me),Bt=t?.testQueue,Ct=[...Bt?.running||[],...Bt?.queued||[],...Bt?.recentCompleted||[]].find(Me=>Me.taskId===b)??null;return{detail:{task:ke,parentTask:nt,subtasks:mt,subtaskProgress:U.subtaskProgressByTaskId?.[String(b)]??null,tags:Et,prerequisites:$t,dependents:lt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:U.unreadMessageCounts?.[String(b)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(b),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(b),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(b),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(b),isStaleSession:(U.staleSessionTaskIds||[]).includes(b),sessionActivity:U.sessionActivities?.[String(b)]??null,latestTestRun:Ct}}function Ks(b){if(!b?.detail?.task)throw new Error("工单详情数据不完整");let U=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),pe=t?.mergeQueue?.active??null,ke=t?.mergeQueue?.queued?.find(Le=>Le.taskId===b.detail.task.id);to(b,e,{onRefresh:()=>Pe(!0,!0),onSelectTask:Le=>{bn(Le,!1)},onEditTask:(Le,Be)=>{t&&Ue.openEdit(t,Le,Be)},onCreateSubtask:Le=>{t&&Ue.openCreate(t,Le)},onOpenDocument:Le=>{ut.openDocument(Le)},onOpenTaskLogs:Le=>{Ce.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let Be=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;Ce.openLogFile("test",Be)},onCloseDrawer:Ee},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:U,activeMerge:pe,mergeQueueEntry:ke,hibernateActive:!!t?.snapshot?.hibernateActive}),Ln()}async function bn(b,U){if(U){let ke=document.getElementById("detailDrawer");if(!ke||ke.classList.contains("hidden"))return}let pe=++x;if(i=b,!U){let ke=B.get(b),Le=!1;if(ke)try{Ks(ke),Le=!0}catch{B.delete(b)}if(!Le)try{let Be=gr(b);if(Be){Ks(Be);let nt=document.getElementById("detailSlotEvents");nt&&(nt.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ke=await e.getTask(b);if(pe!==x||i!==b)return;if(!ke?.detail?.task)throw new Error("服务端返回的工单详情格式异常");Ks(ke),fr(b,ke)}catch(ke){if(z||F!=="normal")return;!U&&pe===x&&i===b&&I(`读取详情失败：${ke.message}`)}}async function Pe(b=!1,U=!1){if(!(b&&F==="stopped")){if(H){$=!0,K=K||U,k=k&&b;return}H=!0;try{let pe=ea(y,l),ke=await e.getSnapshot(pe),Le=ct(ke),Be=U||!t||Le!==p;t=ke,p=Le;let nt=!1;if(r==="timeline"&&Ge(t)){let lt=y.timePreset==="all"?{...y,timePreset:L}:y,$t=ea(lt,f),[Et,Bt]=await Promise.all([e.getTimeline($t),e.getLedgerAnalytics({fromUtc:$t.fromUtc,toUtc:$t.toUtc}).catch(()=>null)]),St=JSON.stringify(Et),Ct=JSON.stringify(Bt);nt=U||!n||St!==w||Ct!==A,n=Et,a=Bt,w=St,A=Ct}Be||nt?Ut():ie(),(Ge(t)&&(!!t.snapshot.hibernateActive||(t.snapshot.userPausedTaskCount??0)>0)||v?.hibernateActive||(v?.userPausedTaskCount??0)>0)&&Tt(!0),i!==null&&Ge(t)&&await bn(i,!0),r==="workflows"&&d&&je.refreshCatalogOnly(),He.refreshIfOpen()}catch(pe){if(z||F!=="normal")return;let ke=pe.message||String(pe);t?b||I(`刷新失败：${ke}`):Je("暂时无法读取 AgentBoard 数据（将自动重试）",ke)}finally{if(H=!1,$){let pe=k,ke=K;$=!1,k=!0,K=!1,pe&&F==="stopped"||Pe(pe,ke)}}}}let Yn=(b,U,pe,ke="auto")=>{let Le=b.classList.contains("hidden");if(fe(b),!Le){b.classList.add("hidden");return}pe&&pe(),b.classList.remove("hidden"),ho(b,U,ke)},Gs={onSwitchRepo:async b=>{try{let U=await e.switchRepository(b);I(`已切换仓库：${U.repository.name}`),ce(),await Pe(!1,!0)}catch(U){I(`切换仓库失败：${U.message}`)}},onOpenManager:b=>{Se.open(t,b)}};de.onclick=b=>{b.stopPropagation(),Yn(ee,de,()=>{t&&Fs(ee,t,Gs)},"left")},me.onclick=b=>{if(b.stopPropagation(),!Ge(t)){Se.open(t,"repos");return}Yn(N,me,()=>{t&&la(N,t,yt)},"right")},X.onclick=b=>{b.stopPropagation(),Yn(G,X,()=>{t&&Ds(G,t,yt)},"right")},ge.onclick=b=>{b.stopPropagation(),Yn(ne,ge,void 0,"right")},Y.onclick=b=>{b.stopPropagation(),Yn(J,Y,void 0,"left")},window.addEventListener("resize",()=>fe()),document.addEventListener("click",b=>{let U=b.target;!ee.contains(U)&&!N.contains(U)&&!G.contains(U)&&!ne.contains(U)&&!J.contains(U)&&fe()}),ae.onclick=()=>{Pe(!1,!0)},re.onclick=()=>{fe(),Ge(t)&&Ue.openCreate(t,null)},Ke.onclick=()=>{fe(),He.open()},qe.onclick=()=>{fe(),pt()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{fe(),at()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{fe(),He.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{fe(),Se.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{fe(),Te()},document.getElementById("menuTestProfilerBtn").onclick=()=>{fe(),Ge(t)?Q.open(t):I("请先添加或选择一个 Git 仓库")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{fe(),Ye()},document.getElementById("menuScheduleBtn").onclick=()=>{fe(),Ge(t)?le.open(t):I("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{fe(),Ge(t)?we.open(t):I("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{fe(),Ge(t)?Ie.open(t):I("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{fe(),Ce.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{fe(),oe.open()},document.getElementById("menuSystemBtn").onclick=()=>{fe(),se.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(fe(),!Ge(t)){I("请先添加或选择一个 Git 仓库");return}ze("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>We("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>We("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>We("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>We("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>We("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let b=document.getElementById("confirmFastForwardBtn"),U=document.getElementById("fastForwardCleanUntracked").checked;b.disabled=!0,b.textContent="正在快进...",e.fastForwardMain(U).then(pe=>(We("fastForwardModal"),I(pe.message||"本地 main 已快进至远端"),Pe(!1,!0))).catch(pe=>{I(`快进本地 main 失败：${pe.message}`)}).finally(()=>{b.disabled=!1,b.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{bs("detailDrawer","button")};let In=b=>{r!==b&&(r=b,js(b,b==="workflows"?je.getSelectedRef():null),Ut(),b==="timeline"&&Pe(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>In("board"),document.getElementById("viewTimelineBtn").onclick=()=>In("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>In("workflows"),window.addEventListener("hashchange",()=>{let b=pr();b.view&&(b.view==="workflows"?at(b.ref):In(b.view))}),M.onclick=()=>{let b=Ft();b.isHibernated||b.userPausedCount>0?nn():Vs()},W.onclick=()=>{if(!Ge(t))return;let b=!t.snapshot.dispatchPaused;yt.onUpdateRuntime(b).then(()=>{I(b?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(U=>{I(`更新派发状态失败：${U.message}`)})},te.onchange=()=>{y.timePreset=te.value,$e.classList.toggle("hidden",y.timePreset!=="custom"),Pe(!1,!0)},be.onchange=()=>{y.customFrom=be.value,Pe(!1,!0)},xe.onchange=()=>{y.customTo=xe.value,Pe(!1,!0)},Re.onchange=()=>{y.filterTerminalOnly=Re.checked,Pe(!1,!0)},Ne.onchange=()=>{y.selectedTagId=Ne.value?Number(Ne.value):null,Pe(!1,!0)},_e.onchange=()=>{y.includeChildTags=_e.checked,Pe(!1,!0)},Pt.oninput=()=>{y.search=Pt.value,window.clearTimeout(j),j=window.setTimeout(()=>{Pe(!0,!0)},250)},Oe.onclick=()=>{y.timePreset="all",y.customFrom="",y.customTo="",y.filterTerminalOnly=!0,y.search="",y.selectedTagId=null,y.includeChildTags=!0,te.value="all",$e.classList.add("hidden"),be.value="",xe.value="",Re.checked=!0,Ne.value="",_e.checked=!0,Pt.value="",Pe(!1,!0)},document.getElementById("attachForm").addEventListener("submit",b=>{b.preventDefault(),(async()=>{try{let U=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,We("attachModal"),I(`已绑定现有会话为工单 #${U.id}`),await Pe(!1,!0)}catch(U){I(`绑定失败：${U.message}`)}})()}),window.addEventListener("keydown",b=>{if(b.key==="Escape"){fe(),Xn()===null&&u.size>0&&(u.clear(),g=null,Ut());return}if(Xn()!==null)return;let U=b.target?.tagName;U==="INPUT"||U==="TEXTAREA"||U==="SELECT"||b.ctrlKey||b.metaKey||b.altKey||(b.key==="/"?r!=="workflows"&&(b.preventDefault(),Pt.focus(),Pt.select()):b.key==="1"?In("board"):b.key==="2"?In("timeline"):b.key==="3"&&In("workflows"))}),window.addEventListener("error",b=>{Je("看板脚本运行异常",b.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",b=>{if(z||F!=="normal")return;let U=b.reason instanceof Error?b.reason.message:String(b.reason??"未知异步错误");Je("看板异步请求异常",U)}),(async()=>{try{await e.connect(b=>{!b||typeof b!="object"||!("snapshot"in b)&&!("hasActiveRepository"in b)||(t=b,p=ct(b),Ut())},()=>{Pe(!0,!1)},b=>{let U=document.getElementById("bootSubText");U&&!t&&(U.textContent=b)}),t||await Pe(!1,!0),oe.loadInitialStatus(),Tt(!0)}catch(b){Je("连接 AgentBoard 失败",b.message||String(b))}})()}function Nt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function he(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i={};if(a)try{i=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let o=new Error(typeof i.error=="string"&&i.error||`请求失败（HTTP ${n.status}）`);throw o.status=n.status,typeof i.code=="string"&&(o.code=i.code),typeof i.actualSourceSha256=="string"&&(o.actualSourceSha256=i.actualSourceSha256),o}return i}var _s=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return he(`/api/board${Nt(t)}`)}listArchivedTasks(t){return he(`/api/tasks/archived${Nt(t)}`)}getTask(t){return he(`/api/tasks/${t}`)}createTask(t){return he("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return he(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return he("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return he("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return he(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return he(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return he(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n,a=!1,i){return he(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:a,...i?.skipTestCheck!==void 0?{skipTestCheck:i.skipTestCheck}:{},...i?.selfReviewSummary!==void 0?{selfReviewSummary:i.selfReviewSummary}:{},...i?.reviewFindings!==void 0?{reviewFindings:i.reviewFindings}:{},...i?.walkthroughDocPath!==void 0?{walkthroughDocPath:i.walkthroughDocPath}:{},...i?.walkthroughContent!==void 0?{walkthroughContent:i.walkthroughContent}:{},...i?.unresolved!==void 0?{unresolved:i.unresolved}:{}})})}completeTask(t,n){return he(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return he(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return he(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return he(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return he(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return he(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return he("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return he(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return he(`/api/workflows${Nt(t)}`)}getWorkflow(t){return he(`/api/workflows/item${Nt({ref:t})}`)}parseWorkflow(t){return he("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return he("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return he("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return he("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return he("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return he(`/api/workflows/item${Nt({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return he(`/api/skills${Nt(t)}`)}getWorkflowSchema(){return he("/api/workflows/schema")}listWorkflowRuns(t={}){return he(`/api/workflows/runs${Nt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return he("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return he(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return he(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return he(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return he(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return he(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return he(`/api/analytics/timeline${Nt(t)}`)}getLedgerAnalytics(t={}){return he(`/api/analytics/ledger${Nt(t)}`)}inspectCommits(t){return he(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return he(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return he(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r={};if(o)try{r=JSON.parse(o)}catch{throw i.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${i.status}）`)}if(!i.ok)throw new Error(typeof r.error=="string"&&r.error||`上传附件失败（HTTP ${i.status}）`);return r}deleteAttachment(t){return he(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return he(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return he(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return he(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return he(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return he(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return he(`/api/logs${Nt(t)}`)}listLogFiles(t="all"){return he(`/api/logs/files${Nt({kind:t})}`)}readLogFileTail(t,n,a=400){return he(`/api/logs/files/content${Nt({kind:t,file:n,tailLines:a})}`)}createTag(t){return he("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return he(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return he(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return he("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return he("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return he(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return he("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}async listOrphanWorktrees(){let t=await he("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return he("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return he("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return he("/api/performance-plans")}setPerformancePlanEnabled(t){return he("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return he("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return he(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return he(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return he("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return he(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return he(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return he("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return he("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return he(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return he(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return he(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return he(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return he(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return he("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return he("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return he(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return he(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return he("/api/repos")}addOrCreateRepository(t){return he("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return he(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return he(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return he(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return he("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return he(`/api/fs/browse${Nt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return he("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return he("/api/update/status")}checkForUpdates(){return he("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return he("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return he("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return he("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return he("/api/system/status")}restartSystem(){return he("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return he("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return he(`/api/system/hibernate-status${Nt({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return he("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return he("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return he(`/api/tests/profiler${Nt({top:t,recentRuns:n})}`)}previewSmartTest(t){return he(`/api/tests/smart-config/preview${Nt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return he("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};mr(new _s);})();
