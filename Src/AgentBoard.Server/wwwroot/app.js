(()=>{var yr={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ye(e,t=14,n=""){let a=yr[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var br=1e3,wr=10,ys=new Map,Ct=[],Jn=new Map,Ia=!1;function Js(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Pa(){Ct.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(br+t*wr))})}function kr(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function Ea(){Ia||(Ia=!0,window.addEventListener("keydown",e=>{if(Ct.length===0)return;let t=Ct[Ct.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Ct.pop();return}if(e.key==="Escape"){if(ys.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),bs(t.id,"escape");return}if(e.key==="Tab"){let a=Js(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Je(e){Ea(),ys.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;Jn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{Jn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=Jn.get(e.id)===!0;Jn.set(e.id,!1),a&&n.target===t&&bs(e.id,"backdrop")}))}function ze(e,t){Ea(),ys.has(e)||Je({id:e});let n=document.getElementById(e);if(!n)return;let a=Ct.findIndex(r=>r.id===e),i=null;if(a>=0)i=Ct[a].openerEl,Ct.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if(Ct.push({id:e,openerEl:i}),Pa(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||Js(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function We(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Jn.delete(e);let n=Ct.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=Ct[n].openerEl,Ct.splice(n,1)),Pa(),a&&a.isConnected&&Ct.length===0)a.focus();else if(Ct.length>0){let i=document.getElementById(Ct[Ct.length-1].id);i&&!i.contains(document.activeElement)&&Js(i)[0]?.focus()}}function bs(e,t="button"){let n=ys.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(kr(a),M(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||We(e)):We(e),!0)}function Xt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Xn(){for(let e=Ct.length-1;e>=0;e--){let t=Ct[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function yt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var Tt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},Wn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},La={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function ws(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":Tt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function nn(e){return e?e.slice(0,10):""}function Ze(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ks(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function Xs(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function ft(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function rt(e){return e==null||!Number.isFinite(e)?"":ft(Math.max(0,e)/1e3)}function $s(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${ft(t)}`}var Ba=4500,$r=1e4;function Sr(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function M(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Sr(e),i=t?.durationMs??(a?$r:Ba);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??Ba)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let c=a?`<span class="toast-icon toast-icon-err">${ye("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ye("check",15)}</span>`;n.innerHTML=`${c}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ye("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function bt(e,t="已复制"){if(!navigator.clipboard){M(e);return}navigator.clipboard.writeText(e).then(()=>M(`${t}：${e}`)).catch(()=>M(e))}function Zt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let c=r.parentId&&n.has(r.parentId)?r.parentId:null,d=t.get(c)||[];d.push(r),t.set(c,d)}for(let r of t.values())r.sort((c,d)=>c.sortOrder-d.sortOrder||c.id-d.id);let a=[],i=new Set,o=(r,c,d)=>{let l=t.get(r)||[];for(let p of l){if(i.has(p.id))continue;i.add(p.id);let u=d?`${d} / ${p.name}`:p.name;a.push({tag:p,depth:c,fullPath:u}),o(p.id,c+1,u)}};return o(null,0,""),a}function Zs(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Zn=null,Ca=!1;function tt(e,t="确认操作",n="确定",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),c=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),l=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!c||!d||!l?Promise.resolve(!1):(Zn&&Zn(!1),Ca||(Ca=!0,Je({id:"confirmModal",onClose:()=>{Zn?.(!1)}})),o.textContent=t,r.textContent=e,c.textContent=n,c.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(p=>{let u=!1,h=g=>{u||(u=!0,Zn=null,c.onclick=null,d.onclick=null,l.onclick=null,We("confirmModal"),p(g))};Zn=h,c.onclick=()=>h(!0),d.onclick=()=>h(!1),l.onclick=()=>h(!1),ze("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function es(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function ts(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function Tr(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function xr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let c of t){let d=c.trim();if(!d||d.startsWith("#"))continue;let l=c.length-c.trimStart().length;if(!a){l===0&&/^inputs\s*:\s*(#.*)?$/.test(d)&&(a=!0,i=l);continue}if(l<=i)break;let p=Tr(d),u=p.indexOf(":");if(u<=0)continue;let h=p.slice(0,u).trim(),g=p.slice(u+1).trim();r===null||l<=o?(r&&n.push(r),o=l,r={name:ts(h),type:"string",required:!1,defaultValue:g?ts(g):void 0}):r&&(h==="type"&&g?r.type=ts(g):h==="required"?r.required=g.toLowerCase()==="true":h==="default"&&g!=="null"&&g!=="~"?r.defaultValue=ts(g):h==="description"&&g&&(r.description=ts(g)))}return r&&n.push(r),n}function Mr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function sn(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function an(e,t,n="— 请选择工作流模板 —"){let a=e.filter(c=>!c.kind||c.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(c=>c.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let c of i)o.push(`<option value="${s(c.canonicalRef)}">${s(Mr(c))}</option>`);return o.join("")}function wn(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",c=o.required?' <span style="color:var(--err);">*</span>':"",d=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",l=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${c} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(l)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`输入 ${o.name}`)}" ${n?"disabled":""} />
        ${d}
      </label>
    `}).join("")}</div>`}function _t(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function kn(e){let t={};for(let[n,a]of Object.entries(e)){let i=n.trim();i&&a!==""&&(t[i]=a)}return Object.keys(t).length>0?t:void 0}var ea=new Map,ta=new Map;function Fn(){ea.clear(),ta.clear()}function na(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function sa(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function on(e,t,n=!1){let a=t??"__global__";if(!n){let r=ea.get(a);if(r)return r}let i=await e.listWorkflows({kind:"workflow"}),o=Array.isArray(i?.workflows)?i.workflows:[];return ea.set(a,o),o}async function rn(e,t,n=!1){if(!t)return[];let a=n?void 0:ta.get(t);if(a)return a;let i=await e.getWorkflow(t),o;return i.definition&&i.definition.inputs&&typeof i.definition.inputs=="object"?o=Object.entries(i.definition.inputs).map(([r,c])=>({name:r,type:c?.type||"string",required:!!c?.required,defaultValue:c?.default!=null?String(c.default):"",description:c?.description||""})):o=xr(i.yamlContent),ta.set(t,o),o}var On=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Pn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function ns(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=yt(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(p=>p.name.toLowerCase()===o.toLowerCase()),c=a?.model?.trim()||t,l=(e?.modelsByAdapter?.[o]||[]).find(p=>p.modelId.toLowerCase()===c.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:c,modelDisplayName:l?.displayName||c}}function $n(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=Pn(o),c=On.map(l=>{let p=ns(t,l.key),u=p.isConfigured&&p.adapterName.toLowerCase()===i&&p.model.toLowerCase()===o,h=r===l.key&&(i==="auto"||i===""||!p.isConfigured),g=u||h,C=p.isConfigured?`${p.adapterDisplayName} · ${p.modelDisplayName}`:"未配置（点配置）",B=p.isConfigured?`${l.label} 档位 → ${p.adapterDisplayName} (${p.adapterName}) / ${p.modelDisplayName} (${p.model})`:`${l.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${l.badgeClass}${g?" is-active":""}${p.isConfigured?"":" is-unconfigured"}" data-tier-key="${l.key}" title="${s(B)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(l.label)}</span>
          ${g?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(C)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${c}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ye("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(l=>{l.onclick=()=>{let p=l.dataset.tierKey,u=ns(t,p);a.onSelectTier(p,u)}});let d=e.querySelector(".tier-config-link");d&&a.onOpenTierConfig&&(d.onclick=()=>a.onOpenTierConfig?.())}var Ir={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Pr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Er(e){return Ir[e]||e||"模型"}var Nn=null;function qt(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"（留空 / 跟随默认）",c=!!t.includeTierOptions,d=t.allowCustom!==!1,l=!!t.allowSaveCustom,p=t.placeholder||"选择模型...",u=!1,h=!1,g=!1,C=!1,B="",x=-1,D=null;e.classList.add("ms-host");let $=()=>a&&a!=="auto"&&a!=="tier"?a:yt(n),k=()=>{let b=$();return n?.adapters?.find(T=>T.name.toLowerCase()===b.toLowerCase())||null},K=()=>{let b=$();if(!n?.modelsByAdapter)return[];let T=n.modelsByAdapter[b];if(T)return T;let L=Object.keys(n.modelsByAdapter).find(I=>I.toLowerCase()===b.toLowerCase());return L?n.modelsByAdapter[L]:[]},V=()=>{let b=[],T=new Set;if(c)for(let I of On){let q=ns(n,I.key),P=q.isConfigured?`→ ${q.adapterDisplayName} / ${q.modelDisplayName}`:`→ 跟随默认环境 (${q.adapterDisplayName})`;b.push({group:"tier",value:I.key,displayName:`${I.label} 档位`,subtitle:I.key,description:`${I.shortDesc} ${P}`,sourceLabel:"用户档位",tierKey:I.key}),T.add(I.key.toLowerCase())}let L=K();for(let I of L){let q=I.modelId.toLowerCase();c&&T.has(q)||(T.add(q),b.push({group:Pr(I),value:I.modelId,displayName:I.displayName||I.modelId,subtitle:I.displayName&&I.displayName!==I.modelId?I.modelId:"",description:I.description||"",sourceLabel:Er(I.source)}))}return b},m=b=>{if(!b)return null;let T=V(),L=T.find(I=>I.value.toLowerCase()===b.toLowerCase());if(L)return L;if(c){let I=Pn(b);if(I)return T.find(q=>q.group==="tier"&&q.value===I)||null}return null},w=b=>b?m(b)!==null:o,A=()=>{t.onChange?.(i,{isCustom:u||!!i&&!w(i),saveCustom:h})},E=()=>{C&&(C=!1,B="",x=-1,D&&(D.remove(),D=null),document.removeEventListener("mousedown",F,!0),document.removeEventListener("keydown",z,!0),window.removeEventListener("resize",U),Nn===E&&(Nn=null),H())},F=b=>{let T=b.target;T&&(e.contains(T)||D?.contains(T)||E())},z=b=>{C&&b.key==="Escape"&&(b.preventDefault(),b.stopPropagation(),E())},U=()=>{if(!D)return;let b=e.querySelector(".ms-trigger");if(!b)return;let T=b.getBoundingClientRect(),L=Math.max(T.width,280),I=Math.min(L,window.innerWidth-20),q=Math.max(10,Math.min(T.left,window.innerWidth-I-10)),P=window.innerHeight-T.bottom-12,W=T.top-12,R=P<220&&W>P,X=Math.max(160,Math.min(340,R?W:P));D.style.width=`${I}px`,D.style.left=`${q}px`,R?(D.style.top="auto",D.style.bottom=`${window.innerHeight-T.top+4}px`):(D.style.bottom="auto",D.style.top=`${T.bottom+4}px`);let ee=D.querySelector(".ms-list");ee&&(ee.style.maxHeight=`${Math.max(120,X-92)}px`)},O=(b,T=!1)=>{i=b,u=T,T||(h=!1),E(),H(),A(),T&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},_=async()=>{let b=$();if(!(!b||g)){g=!0,H(),C&&f();try{let T=await t.transport.refreshAdapterModels(b);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[T.adapterName||b]:T.models||[]}),t.onModelsRefreshed?.(T.adapterName||b,T.models||[]),M(`已刷新 ${b} 模型列表（${(T.models||[]).length} 个）`)}catch(T){M(`刷新模型失败：${T.message}`)}finally{g=!1,H(),C&&f()}}},y=()=>{let b=B.trim().toLowerCase(),T=[];o&&(!b||r.toLowerCase().includes(b)||"默认".includes(b)||"留空".includes(b))&&T.push({type:"empty"});for(let L of V())(!b||L.displayName.toLowerCase().includes(b)||L.value.toLowerCase().includes(b)||L.description.toLowerCase().includes(b)||L.sourceLabel.toLowerCase().includes(b))&&T.push({type:"entry",entry:L});return T},f=()=>{if(!D)return;let b=D.querySelector(".ms-list");if(!b)return;let T=y();if(T.length===0){b.innerHTML=`<div class="ms-empty">未找到匹配「${s(B)}」的模型${d?"，可在下方手动输入自定义 ID":""}</div>`;return}let L={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},I=[],q=0,P=null;for(let W of T){if(W.type==="empty"){let G=!u&&i==="",ne=q===x;I.push(`
          <button type="button" class="ms-option${G?" is-selected":""}${ne?" is-highlighted":""}" data-ms-idx="${q}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${G?'<span class="ms-check">✓</span>':""}
          </button>
        `),q++;continue}let{entry:R}=W;R.group!==P&&(P=R.group,I.push(`<div class="ms-group-label">${s(L[R.group])}</div>`));let X=!u&&i.toLowerCase()===R.value.toLowerCase(),ee=q===x,N=R.tierKey?`<span class="ms-tier-tag tier-badge-${R.tierKey}">${s(R.tierKey.toUpperCase())}</span>`:"";I.push(`
        <button type="button" class="ms-option${X?" is-selected":""}${ee?" is-highlighted":""}" data-ms-idx="${q}" data-ms-val="${s(R.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${N}
              <span class="ms-option-name">${s(R.displayName)}</span>
              ${R.subtitle?`<span class="ms-option-id mono">${s(R.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(R.sourceLabel)}</span>
            </div>
            ${R.description?`<div class="ms-option-desc">${s(R.description)}</div>`:""}
          </div>
          ${X?'<span class="ms-check">✓</span>':""}
        </button>
      `),q++}b.innerHTML=I.join(""),b.querySelectorAll("[data-ms-val]").forEach(W=>{W.onclick=()=>{O(W.dataset.msVal??"",!1)}})},S=()=>{if(C){E();return}Nn&&Nn!==E&&Nn(),Nn=E,C=!0,B="",x=-1;let b=k(),T=!!b?.capabilities?.supportsDynamicModelSync,L=$();D=document.createElement("div"),D.className="ms-dropdown",D.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(b?.displayName||L||"")} 模型名称或 ID..." />
        ${T?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(b?.displayName||L)} 重新拉取模型列表">${ye("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${d?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(D),f(),U(),H();let I=D.querySelector(".ms-search-input");I.oninput=()=>{B=I.value,x=0,f()},I.onkeydown=W=>{let R=y();if(W.key==="ArrowDown")W.preventDefault(),R.length>0&&(x=(x+1)%R.length,f(),D?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(W.key==="ArrowUp")W.preventDefault(),R.length>0&&(x=x<=0?R.length-1:x-1,f(),D?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(W.key==="Enter"){W.preventDefault();let X=R[x>=0?x:0];X?O(X.type==="empty"?"":X.entry.value,!1):d&&B.trim()&&O(B.trim(),!0)}};let q=D.querySelector(".ms-dropdown-refresh");q&&(q.onclick=()=>{_()});let P=D.querySelector(".ms-custom-trigger");P&&(P.onclick=()=>{let W=B.trim()||i;O(W,!0)}),window.setTimeout(()=>I.focus(),0),document.addEventListener("mousedown",F,!0),document.addEventListener("keydown",z,!0),window.addEventListener("resize",U)},H=()=>{let T=!!k()?.capabilities?.supportsDynamicModelSync,L=m(i),I="";u?I=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(i||"手动输入中...")}</span></span>`:i?L?I=`
        <span class="ms-trigger-text">
          ${L.tierKey?`<span class="ms-tier-tag tier-badge-${L.tierKey}">${s(L.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(L.displayName)}</span>
          ${L.subtitle?`<span class="ms-trigger-id mono">${s(L.subtitle)}</span>`:""}
        </span>
      `:I=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">自定义</span></span>`:I=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:p)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${C?" is-open":""}" aria-expanded="${C?"true":"false"}">
          ${I}
          <span class="ms-chevron">▾</span>
        </button>
        ${T?`<button type="button" class="btn btn-sm ms-refresh-btn${g?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${g?"disabled":""}>${ye("refresh",13)}</button>`:""}
      </div>
      ${d&&u?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(i)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${l?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${h?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let q=e.querySelector(".ms-trigger");q.onclick=()=>S();let P=e.querySelector(".ms-refresh-btn");P&&(P.onclick=()=>{_()});let W=e.querySelector(".ms-custom-input");W&&(W.oninput=()=>{i=W.value.trim(),A()});let R=e.querySelector(".ms-save-custom-cb");R&&(R.onchange=()=>{h=R.checked,A()});let X=e.querySelector(".ms-back-picker-btn");X&&(X.onclick=()=>{u=!1,h=!1,H(),S()})};return H(),{getValue:()=>i.trim(),isCustomValue:()=>u||!!i.trim()&&!w(i.trim()),shouldSaveCustom:()=>u&&h,setState(b){b.boardState!==void 0&&(n=b.boardState),b.adapterName!==void 0&&(a=b.adapterName),b.includeTierOptions!==void 0&&(c=b.includeTierOptions),b.allowEmpty!==void 0&&(o=b.allowEmpty),b.value!==void 0&&(i=b.value,u=!1,h=!1),H(),C&&f()},destroy(){E(),e.innerHTML=""}}}function Aa(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),c=document.getElementById("batchEditForm"),d=document.getElementById("bePriority"),l=document.getElementById("bePriorityHint"),p=document.getElementById("beMode"),u=document.getElementById("beWorkflowWrap"),h=document.getElementById("beWorkflowId"),g=document.getElementById("beWorkflowMeta"),C=document.getElementById("beClearWorkflow"),B=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),D=document.getElementById("beRequireWalkthrough"),$=document.getElementById("bePreset"),k=document.getElementById("beParentTask"),K=document.getElementById("beModelMode"),V=document.getElementById("beTierShortcutHost"),m=document.getElementById("beModelCustomWrap"),w=document.getElementById("beAdapter"),A=document.getElementById("beModelSelectorHost"),E=document.getElementById("beModelHint"),F=document.getElementById("beTagMode"),z=document.getElementById("beTagPickerWrap"),U=document.getElementById("beTagPicker"),O=document.getElementById("bePublishDraftsWrap"),_=document.getElementById("bePublishDrafts"),y=document.getElementById("bePublishDraftsLabel"),f=document.getElementById("beChangeSummary"),S=document.getElementById("submitBatchEditBtn"),H=null,b=[],T="keep",L=null,I=new Set,q=null,P=[],W=[],R=0,X=()=>{let oe=N();return oe.length>0&&oe.every(re=>!!re.workflowRunId)},ee=async oe=>{try{let ue=N().some(je=>je.executionMode==="Workflow"||!!je.workflowId),te=p.value==="Workflow"||p.value===""&&ue;u.classList.toggle("hidden",!te);let $e=X();if(p.disabled=$e,h.disabled=$e||C.checked,C.disabled=$e||p.value==="Workflow",p.value==="Workflow"&&(C.checked=!1),!te){g.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let ve=++R,xe=oe!==void 0?oe||"":h.value;try{P=await on(e,H?.activeRepositoryId)}catch{P=[]}if(ve!==R)return;h.innerHTML=an(P,xe,"— 保持各工单原样 —"),h.value=xe;let Ce=P.find(je=>je.canonicalRef===xe);if(g.textContent=Ce?[Ce.description,Ce.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!xe||C.checked){W=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{W=await rn(e,xe)}catch{W=[]}if(ve!==R)return;B.innerHTML=wn(W,{},$e,"be"),fe()}catch{}},N=()=>b.filter(oe=>oe.status!=="Done"&&oe.status!=="Cancelled"),G=(oe,re)=>{let ue=oe?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",re)},ne=()=>{if(K.value=T,m.classList.toggle("hidden",T!=="custom"),G(K,T!=="keep"),H){let re=yt(H),ue=H.config?.defaultModel||"pro";T==="keep"?E.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":T==="default"?E.textContent=`将重置为跟随默认配置（当前：${re} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:T==="tier"&&L?E.textContent=`将绑定至用户级 ${L.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:E.textContent="将统一设为下方指定的具体运行环境与模型。"}$n(V,H,{adapterName:T==="custom"?w.value:"auto",model:T==="tier"?L||"":T==="custom"&&q?.getValue()||""},{onSelectTier:(re,ue)=>{T="tier",L=re,ue.isConfigured||M(`${re.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),ne(),fe()},onOpenTierConfig:n?()=>n():void 0});let oe=V.querySelector(".tier-shortcut-bar");if(oe){let re=document.createElement("button");re.type="button",re.className=`btn btn-xs${T==="keep"?" btn-primary":""}`,re.textContent=T==="keep"?"✓ 保持原样":"保持原样",re.onclick=()=>{T="keep",L=null,ne(),fe()},oe.prepend(re);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${T==="default"?" btn-primary":""}`,ue.textContent=T==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{T="default",L=null,ne(),fe()},oe.appendChild(ue)}},Y=(oe,re)=>{if(!H)return;let ue=H.modelsByAdapter?.[oe]||[],te=re||ue[0]?.modelId||"";q?q.setState({boardState:H,adapterName:oe,value:te}):q=qt(A,{transport:e,boardState:H,adapterName:oe,value:te,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{fe()}})},ce=()=>{let oe=F.value;if(z.classList.toggle("hidden",!oe),G(F,!!oe),!oe||!H)return;let re=Zt(H.snapshot?.tags||[]);if(re.length===0){U.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}U.innerHTML=re.map(({tag:ue,depth:te})=>{let $e=I.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${te*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${$e} />
          <span class="color-dot" style="background:${s(ue.color)};"></span>
          <span>${s(ue.name)}</span>
        </label>
      `}).join(""),U.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let te=Number(ue.value);ue.checked?I.add(te):I.delete(te),fe()}})},he=()=>{let re={taskIds:N().map(ve=>ve.id)},ue=[],te=d.value.trim();if(te!==""&&(re.priority=Number(te),ue.push(`优先级 → P${te}`)),G(d,te!==""),p.value){re.executionMode=p.value;let ve=p.value==="PlanOnly"?"仅制定方案":p.value==="Workflow"?"工作流编排":"自动开发";ue.push(`执行模式 → ${ve}`)}if(G(p,!!p.value),C.checked&&!C.disabled)re.clearWorkflowId=!0,re.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(h.value&&!u.classList.contains("hidden")&&(re.workflowId=h.value,ue.push(`工作流 → ${h.value}`),!X())){let ve=kn(_t(B));ve&&(re.workflowInputs=ve,ue.push(`工作流参数 (${Object.keys(ve).length} 项)`))}if(G(h,!!(h.value||C.checked)),x.value&&(re.autoMerge=x.value==="true",ue.push(`交付方式 → ${re.autoMerge?"验证合入主干":"仅保留分支"}`)),G(x,!!x.value),D.value&&(re.requireWalkthrough=D.value==="true",ue.push(`Walkthrough → ${re.requireWalkthrough?"必须提交":"不强制"}`)),G(D,!!D.value),T==="default")re.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(T==="tier"&&L)re.adapterName="auto",re.model=L,ue.push(`模型 → ${L.toUpperCase()} 档位`);else if(T==="custom"){let ve=q?.getValue()?.trim()||"";w.value&&ve&&(re.adapterName=w.value,re.model=ve,ue.push(`模型 → ${w.value} / ${ve}`))}$.value&&(re.verifyPreset=$.value,ue.push(`验证预设 → ${$.value}`)),G($,!!$.value),k.value==="__clear__"?(re.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):k.value&&(re.parentTaskId=Number(k.value),ue.push(`所属父工单 → #${k.value}`)),G(k,!!k.value);let $e=F.value;return $e==="replace"?(re.tagIds=[...I],ue.push(`标签覆盖 (${I.size} 项)`)):$e==="add"&&I.size>0?(re.addTagIds=[...I],ue.push(`追加标签 (+${I.size})`)):$e==="remove"&&I.size>0&&(re.removeTagIds=[...I],ue.push(`移除标签 (-${I.size})`)),_.checked&&!O.classList.contains("hidden")&&(re.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:re,labels:ue}},fe=()=>{let oe=N(),{labels:re}=he();if(oe.length===0){f.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",S.disabled=!0;return}if(re.length===0){f.textContent=`尚未改动任何字段（共 ${oe.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,S.disabled=!0;return}f.textContent=`将更新 ${oe.length} 条工单的 ${re.length} 项改动：${re.join(" · ")}（其余字段维持各工单原样）。`,S.disabled=!1};d.oninput=fe,p.onchange=()=>{ee(),fe()},h.onchange=()=>{ee(h.value),fe()},C.onchange=()=>{ee(),fe()},B.oninput=fe,x.onchange=fe,D.onchange=fe,$.onchange=fe,k.onchange=fe,_.onchange=fe,K.onchange=()=>{let oe=K.value;if(T=oe,oe==="tier"&&!L?L="pro":oe!=="tier"&&(L=null),oe==="custom"&&H){let re=w.value||yt(H),ue=H.modelsByAdapter?.[re]||[];Y(re,q?.getValue()||ue[0]?.modelId||H.config?.defaultModel||"pro")}ne(),fe()},w.onchange=()=>{let oe=w.value,re=q?.getValue()||"",ue=H?.modelsByAdapter?.[oe]||[],te=ue.some($e=>$e.modelId.toLowerCase()===re.toLowerCase());Y(oe,te?re:ue[0]?.modelId||re),fe()},F.onchange=()=>{ce(),fe()};let Z=(oe,re)=>{H=oe,b=[...re],T="keep",L=null,I=new Set;let ue=N(),te=b.length-ue.length,$e=ue.filter(Fe=>Fe.status==="Draft").length,ve=ue.filter(Fe=>!!Fe.workflowRunId).length;i.textContent=`批量编辑工单（已选 ${b.length} 条）`;let xe=b.slice(0,12).map(Fe=>`#${Fe.id}`).join("、");o.textContent=`${xe}${b.length>12?` 等共 ${b.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let Ce=[];te>0&&Ce.push(`包含 ${te} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),ve>0&&Ce.push(`其中 ${ve} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),Ce.length>0?(r.textContent=`提示：${Ce.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),c.reset(),d.value="";let je=[...new Set(ue.map(Fe=>Fe.priority))];je.length===1?l.textContent=`当前一致：P${je[0]}（留空保持原样）`:je.length>1?l.textContent=`当前混合：P${Math.min(...je)} ~ P${Math.max(...je)}（留空保持各自原样）`:l.textContent="留空保持各工单原样",p.value="",h.innerHTML='<option value="">— 保持各工单原样 —</option>',h.value="",C.checked=!1,W=[],x.value="",D.value="",w.innerHTML=(oe.adapters||[]).map(Fe=>`<option value="${s(Fe.name)}">${s(Fe.displayName||Fe.name)} (${Fe.isAvailable?"就绪":"未连"})</option>`).join(""),w.value=yt(oe);let Ve=[...new Set(["default",...oe.config?.verifyPresets||[],"skip"])];$.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Ve.map(Fe=>`<option value="${s(Fe)}">${Fe==="default"?"默认验证":Fe==="skip"?"跳过验证":s(Fe)}</option>`)].join(""),$.value="";let Ft=new Set(b.map(Fe=>Fe.id)),wt=(oe.snapshot?.tasks||[]).filter(Fe=>!Fe.isArchived&&!Ft.has(Fe.id)&&Fe.status!=="Cancelled");k.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...wt.map(Fe=>`<option value="${Fe.id}">#${Fe.id} [${s(Tt[Fe.status]||Fe.status)}] ${s(Fe.title)}</option>`)].join(""),k.value="",F.value="",z.classList.add("hidden"),$e>0?(O.classList.remove("hidden"),_.checked=!1,y.textContent=`同时发布其中 ${$e} 条草稿工单进入调度`):(O.classList.add("hidden"),_.checked=!1),ne(),ee(""),fe(),ze("batchEditModal")},ge=()=>{q?.destroy(),q=null,b=[],We("batchEditModal")};return Je({id:"batchEditModal",onClose:ge}),document.getElementById("closeBatchEditModalBtn").onclick=ge,document.getElementById("cancelBatchEditBtn").onclick=ge,c.addEventListener("submit",oe=>{oe.preventDefault(),(async()=>{try{let{payload:re,labels:ue}=he();if(re.taskIds.length===0){M("没有可编辑的未终结工单");return}if(ue.length===0){M("请至少修改一个字段后再保存");return}if(T==="custom"){let $e=!!q?.isCustomValue(),ve=!!q?.shouldSaveCustom();$e&&ve&&re.adapterName&&re.model&&await e.saveModel(re.adapterName,re.model,re.model,"批量编辑时保存的自定义模型")}S.disabled=!0,S.textContent="正在应用...";let te=await e.batchUpdateTasks(re);if(te.failedTasks&&te.failedTasks.length>0){let $e=te.failedTasks[0];M(`${te.message}（例如 #${$e.taskId}：${$e.error}）`)}else M(te.message||`已批量更新 ${te.updatedCount} 条工单`);ge(),await t(te.updatedCount>0)}catch(re){M(`批量修改失败：${re.message}`)}finally{S.disabled=!1,S.textContent="应用批量修改"}})()}),{open:Z,refresh:oe=>{H=oe,a.classList.contains("hidden")||(q?.setState({boardState:oe}),ne())},close:ge}}function Ra(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function Ha(e,t){if(e.length<=1)return{nodes:e.map(w=>({task:w,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(w.dependencyIds||[]).filter(A=>A!==w.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(w=>w.id)),a=new Map(e.map(w=>[w.id,w])),i=new Map,o=new Map,r=new Map,c=new Map,d=new Map;for(let w of e)i.set(w.id,[]),o.set(w.id,[]),r.set(w.id,[]),c.set(w.id,0),d.set(w.id,[]);let l=new Map,p=(w,A)=>{let E=l.get(w);if(E)return E;if(A.has(w))return new Set;A.add(w);let F=new Set,z=t?.get(w);if(z)for(let U of z.dependencyIds||[])if(n.has(U))F.add(U);else for(let O of p(U,A))F.add(O);return A.delete(w),l.set(w,F),F},u=!1;for(let w of e){let A=new Set,E=i.get(w.id),F=o.get(w.id),z=r.get(w.id);for(let U of w.dependencyIds||[])if(U!==w.id){if(n.has(U))E.includes(U)||E.push(U),A.add(U);else if(z.includes(U)||z.push(U),t){let O=p(U,new Set);for(let _ of O)_!==w.id&&!E.includes(_)&&!F.includes(_)&&(F.push(_),A.add(_))}}for(let U of A)u=!0,d.get(U).push(w.id),c.set(w.id,(c.get(w.id)||0)+1)}let h=new Map,g=[];for(let w of e)h.set(w.id,0),(c.get(w.id)||0)===0&&g.push(w);let C=()=>{g.sort((w,A)=>(h.get(w.id)||0)-(h.get(A.id)||0)||Ra(w,A))};C();let B=[];for(;g.length>0;){let w=g.shift();B.push(w.id);let A=h.get(w.id)||0,E=!1;for(let F of d.get(w.id)||[]){let z=Math.max(h.get(F)||0,A+1);h.set(F,z);let U=(c.get(F)||0)-1;c.set(F,U),U===0&&(g.push(a.get(F)),E=!0)}E&&C()}let x=new Set(B),D=B.reduce((w,A)=>Math.max(w,h.get(A)||0),0),$=e.filter(w=>!x.has(w.id)),k=$.length>0;k&&$.sort((w,A)=>(c.get(w.id)||0)-(c.get(A.id)||0)||Ra(w,A));let K=[];for(let w of B)K.push({task:a.get(w),waveIndex:h.get(w)||0,inSiblingDeps:i.get(w)||[],indirectSiblingDeps:o.get(w)||[],externalDeps:r.get(w)||[],inCycle:!1});let V=B.length>0?D+1:0;for(let w of $)K.push({task:w,waveIndex:V,inSiblingDeps:i.get(w.id)||[],indirectSiblingDeps:o.get(w.id)||[],externalDeps:r.get(w.id)||[],inCycle:!0});let m=K.length>0?Math.max(...K.map(w=>w.waveIndex))+1:0;return{nodes:K,waveCount:m,hasInternalDeps:u,hasCycle:k}}var Br=25*1024*1024;function ss(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Fa(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function Da(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=Cr(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function Cr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function qn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(Da(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Da(a))}return t}function Lr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function as(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){M(`最多可附带 ${i} 个附件，已忽略超出部分`,{isError:!0});break}if(r.size<=0){M(`已跳过空文件：${r.name}`,{isError:!0});continue}if(r.size>Br){M(`文件 ${r.name} 超过 25 MB 上限`,{isError:!0});continue}let c=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(c),o++}return a}function aa(e,t,n){if(!e||e.length===0)return"";let a=e.filter(l=>l.isImage),i=e.filter(l=>!l.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",c=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(l=>{let p=t.getCachedAttachmentPreviewUrl(l),u=p?`src="${s(p)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(l.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(l.id)}" title="点击放大预览 ${s(l.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(l.id)}" ${u} alt="${s(l.fileName)}" loading="lazy" />
                ${p?"":'<span class="att-img-loading">加载中...</span>'}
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
            <span class="att-file-icon">${Fa(l)}</span>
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
    `:"";return`<div class="att-gallery">${c}${d}</div>`}function Ss(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Fa(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${ss(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${ss(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Ar(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let c=n.getCachedAttachmentPreviewUrl(r);if(c){i.getAttribute("src")!==c&&(i.src=c),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(d=>{i.src=d,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=i.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="预览失败")}))})}function Un(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));Ar(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attPreview||"");c&&(c.isImage?os(c,n):n.downloadAttachment(c).catch(d=>M(`下载失败：${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attCopyPath||"");c&&bt(c.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDownload||"");c&&n.downloadAttachment(c).catch(d=>M(`下载失败：${d.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDelete||"");c&&Promise.resolve(a.onDelete(c)).catch(d=>M(`删除失败：${d.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attRemovePending||"");c&&Promise.resolve(a.onRemovePending(c)).catch(d=>M(`移除失败：${d.message}`))}})}var Wa=!1;function os(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),c=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),l=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${ss(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let p=n||t.getCachedAttachmentPreviewUrl(e);p?i.src=p:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(h=>{i.src=h}).catch(h=>{M(`加载图片预览失败：${h.message}`)}));let u=()=>{We("imageLightbox")};Wa||(Wa=!0,Je({id:"imageLightbox",onClose:u})),l&&(l.onclick=u),c&&(c.onclick=()=>bt(e.storagePath,"已复制图片本地路径")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(h=>M(`下载失败：${h.message}`))}),ze("imageLightbox")}function Sn(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=Lr(a.dataTransfer);i.length>0&&t(i)}}function Ts(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let c of e)c.status==="Done"?t++:c.status==="Cancelled"?n++:c.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function xs(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&r.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&r.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&r.push(`已撤销 ${e.cancelledCount}`);let c=r.join(" · "),d=i?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",l=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(c)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${o}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(l)} (${n}%)</span>
        ${d}
      </span>
    `;if(t==="detail"){let p=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&p.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&p.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&p.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(c)}">
        <div class="subtask-progress-head">
          <span>${p.join(" · ")}</span>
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
  `}function Na(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Oa(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function qa(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Ua(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,c=t.find(l=>l.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&c>0&&e.currentStepStartedAtUtc){let l=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),p=Math.min(.95,Math.max(.08,l/c));return{pct:Math.min(97,Math.max(5,Math.round(i+o*p))),basePct:i,spanPct:o,currentStepEstMs:c}}let d=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:i,spanPct:o,currentStepEstMs:c}}function rs(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return ft(Math.max(0,(a-n)/1e3))}function Rr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",o=t.actualDurationMs?` ${rt(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${rt(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function Ms(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(p,u)=>`<span class="merge-stage-seg ${u+1<i?"is-done":u+1===i?"is-active":""}"></span>`).join(""),r=rs(e.startedAtUtc),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${rt(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",l=n&&n.status==="Running"?is(n,"MergeQueued",!0):"";return`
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
    `}return""}function is(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=qa(e);if(e.status==="Running"){let o=Ua(e),r=e.totalStepCount||e.plannedSteps?.length||0,c=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),d=r>0?`${c}/${r}`:"执行中",p=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,u=e.startedAtUtc||"",h=e.estimatedTotalMs||0,g=rs(u),C=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${rt(e.estimatedRemainingMs)}`:"",B=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${d}
当前命令：${e.currentStepCommand||p}`)}">
        <div class="test-progress-head">
          <span>${s(i)} · <strong>${s(p)}</strong> (${s(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(u)}"
            data-live-est-ms="${h>0?h:""}">${s(g)}${s(C)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${B}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||u)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Rr(e.plannedSteps):""}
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
    `:""}function ja(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(c,d)=>`<span class="merge-stage-seg ${d+1<a?"is-done":d+1===a?"is-active":""}"></span>`).join(""),o=rs(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${rt(e.estimatedRemainingMs)}`:"";return`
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
  `}function _a(e){if(!e)return"";let t=qa(e),n=Ua(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=rs(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",c=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,l=d?`
      <div class="test-step-list">
        ${d.map(u=>{let h=u.status==="Succeeded"?"is-pass":u.status==="Running"?"is-run":u.status==="Failed"?"is-fail":"is-pending",g=u.status==="Succeeded"?"✓":u.status==="Running"?"⟳":u.status==="Failed"?"✕":"○",C="";if(u.actualDurationMs)C=`${(u.actualDurationMs/1e3).toFixed(1)}s${u.exitCode!==null&&u.exitCode!==void 0&&u.exitCode!==0?` · exit=${u.exitCode}`:""}`;else if(u.status==="Running"){let B=u.estimatedDurationMs?` / 预计 ~${rt(u.estimatedDurationMs)}`:"";C=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(B)}">进行中${s(B)}</span>`}else u.estimatedDurationMs?C=`预计 ~${rt(u.estimatedDurationMs)}`:C=u.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${h}" title="${s(u.command)}">
              <span>${g} [${u.index}] <strong>${s(u.shortLabel)}</strong> <span class="text-faint mono">${s(u.command)}</span></span>
              <span class="test-progress-meta">${C}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((u,h)=>`
            <div class="test-step-item ${u.succeeded?"is-pass":"is-fail"}">
              <span>${u.succeeded?"✓":"✕"} [${h+1}] ${s(u.command)}</span>
              <span class="test-progress-meta">exit=${u.exitCode} · ${(u.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",p=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${rt(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${rt(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${s(t)}进度（${s(r)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${s(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${s(e.runId)}${o?` · ${s(o)}`:""}${s(p)}</span>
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
  `}function Qt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"?t:"agent"}function jn(e){return e==="$escalate"||e==="$fail"}function Is(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"Skip":case"skip":return"跳过";default:return""}}function Va(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function za(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Ka(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],i=new Set(a.map($=>$.id)),o=new Set((e.exits||[]).map($=>$.trim()).filter(Boolean)),r=new Map,c=new Map;for(let $ of t){if(!$.stepId)continue;let k=$.stepId.split("/")[0];$.isWarning?c.set(k,(c.get(k)||0)+1):r.set(k,(r.get(k)||0)+1)}let d=[],l=[],p=0,u=($,k,K,V,m,w,A)=>{let E=(K||"").trim();if(!E)return;if(jn(E)){$.escapeBadges.push({label:V==="onMaxIterations"?`超限→${E}`:`${Is(V,m,A)||V}→${E}`,target:E,kind:E==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&o.has(E)&&!i.has(E)){$.escapeBadges.push({label:`出口:${E}`,target:E,kind:"max_iter"});return}if(V==="onMaxIterations"){$.escapeBadges.push({label:`超限→${E}`,target:E,kind:"max_iter"});return}if(!i.has(E))return;let{isHappy:F,isFail:z}=Va(V,w);l.push({id:`e_${p++}_${k}_${E}`,from:k,to:E,kind:V,label:Is(V,m,A),branchName:m||null,exitName:A||null,isHappy:F,isFail:z,isLoopEdge:!1,maxIterations:$.maxIterations})};for(let $ of a){let k=Qt($.kind),K=($.mode||"").trim().toLowerCase(),V={id:$.id,label:$.title?.trim()||$.id,kind:k,isEntry:$.id===e.entry,isTerminal:k==="deliver",model:$.model||e.defaults?.model||null,workspace:$.workspace||e.defaults?.workspace||null,session:$.session||e.defaults?.session||null,skills:($.skills&&$.skills.length>0?$.skills:e.defaults?.skills)||[],exitCheckCount:za($),verifyMode:k==="verify"?$.verifyMode||K||"test_queue":null,deliverMode:k==="deliver"?$.deliverMode||K||"auto":null,publishMode:k==="publish"?$.publishMode||K||"push_branch":null,targetBranch:$.targetBranch||null,when:$.when||null,uses:$.uses||null,maxIterations:$.maxIterations??null,onMaxIterations:$.onMaxIterations||null,escapeBadges:[],danglingEdges:n[$.id]||[],errorCount:r.get($.id)||0,warningCount:c.get($.id)||0};if($.onMaxIterations&&u(V,$.id,$.onMaxIterations,"onMaxIterations"),k==="agent")u(V,$.id,$.next,"next");else if(k==="approval")u(V,$.id,$.onApprove,"onApprove"),u(V,$.id,$.onReject,"onReject");else if(k==="verify"||k==="publish")u(V,$.id,$.onPass,"onPass"),u(V,$.id,$.onFail,"onFail");else if(k==="decision")for(let m of $.branches||[])u(V,$.id,m.target,"decisionBranch",m.name,m.role);else if(k==="deliver")u(V,$.id,$.onMergeFail,"onMergeFail");else if(k==="subflow"){for(let[m,w]of Object.entries($.exits||{}))u(V,$.id,w,"subflowExit",null,m==="fail"?"fail":"pass",m);$.next&&Object.keys($.exits||{}).length===0&&u(V,$.id,$.next,"next")}d.push(V)}let h=new Map;for(let $ of l){let k=h.get($.from)||[];k.push($),h.set($.from,k)}for(let $ of h.values())$.sort((k,K)=>k.isHappy===K.isHappy?0:k.isHappy?-1:1);let g=new Set,C=new Set,B=[],x=new Map,D=$=>{g.add($),C.add($),B.push($);for(let k of h.get($)||[])if(C.has(k.to)){k.isLoopEdge=!0,k.isBoundedLoopEdge=!!k.maxIterations;let K=B.indexOf(k.to);if(K>=0){let V=new Set(B.slice(K));for(let m of V){let w=x.get(m)||new Set;for(let A of V)w.add(A);x.set(m,w)}}}else g.has(k.to)||D(k.to);B.pop(),C.delete($)};e.entry&&i.has(e.entry)&&D(e.entry);for(let $ of d)g.has($.id)||D($.id);return{entryId:e.entry||d[0]?.id||"",nodes:d,edges:l,subflowDomains:[],loopCycleMap:x}}function En(e,t,n=[]){let a=new Map;for(let h of t?.steps||[])a.set(h.id,h);let i=new Map;for(let h of e.subflowDomains||[])i.set(h.domainId,h);let o=new Map,r=new Map;for(let h of n)h.stepId&&(h.isWarning?r.set(h.stepId,(r.get(h.stepId)||0)+1):o.set(h.stepId,(o.get(h.stepId)||0)+1));let c=new Map,d=[];for(let h of e.nodes||[]){let g=a.get(h.id)||(h.localStepId?a.get(h.localStepId):void 0),C=Qt(h.kind),B=h.subflowDomainId?i.get(h.subflowDomainId):void 0,x={id:h.id,label:h.title||h.label||h.localStepId||h.id,kind:C,isEntry:h.isEntry||h.id===e.entryStepId,isTerminal:h.isTerminal||C==="deliver",model:g?.model||t?.defaults?.model||null,workspace:h.workspace||g?.workspace||null,session:h.session||g?.session||null,skills:g?.skills||[],exitCheckCount:za(g),verifyMode:h.verifyMode||null,deliverMode:h.deliverMode||null,publishMode:h.publishMode||null,targetBranch:g?.targetBranch||null,when:h.when||g?.when||null,maxIterations:h.maxIterations??null,onMaxIterations:h.onMaxIterations||null,subflowDomainId:h.subflowDomainId||null,subflowRef:B?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:o.get(h.id)||0,warningCount:r.get(h.id)||0};d.push(x),c.set(x.id,x)}let l=[],p=0;for(let h of e.edges||[]){let g=c.get(h.fromStepId);if(!g)continue;let C=(h.kind||"").toLowerCase();if(C==="onmaxiterations"||jn(h.toStepId)){let D=h.toStepId,$=C==="onmaxiterations"?`超限→${D}`:`${Is(h.kind,h.branchName,h.sourceSubflowExit)||h.kind}→${D}`;g.escapeBadges.some(k=>k.label===$)||g.escapeBadges.push({label:$,target:D,kind:D==="$escalate"?"escalate":D==="$fail"?"fail":"max_iter"});continue}if(!c.has(h.toStepId))continue;let{isHappy:B,isFail:x}=Va(h.kind,h.decisionRole);l.push({id:`pe_${p++}_${h.fromStepId}_${h.toStepId}`,from:h.fromStepId,to:h.toStepId,kind:h.kind,label:Is(h.kind,h.branchName,h.sourceSubflowExit),branchName:h.branchName||null,exitName:h.sourceSubflowExit||null,isHappy:B,isFail:x,isLoopEdge:!!h.isLoopEdge,isBoundedLoopEdge:!!h.isBoundedLoopEdge,maxIterations:h.maxIterations??g.maxIterations})}let u=new Map;for(let h of e.loopBoundaries||[]){let g=new Set(h.cycleStepIds||[h.stepId]);for(let C of g){let B=u.get(C)||new Set;for(let x of g)B.add(x);u.set(C,B)}}return{entryId:e.entryStepId||d[0]?.id||"",nodes:d,edges:l,subflowDomains:e.subflowDomains||[],loopCycleMap:u}}function Hr(e){let t=76;return!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.uses||e.when)&&(t+=20),(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Ga(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,i=t==="TD"?42:34,o=36,r=36,c=e.nodes;if(c.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let d=e.edges.filter(R=>!R.isLoopEdge&&R.from!==R.to),l=e.edges.filter(R=>R.isLoopEdge||R.from===R.to),p=new Map,u=new Map;for(let R of c)p.set(R.id,[]),u.set(R.id,[]);for(let R of d)p.get(R.from)?.push(R),u.get(R.to)?.push(R);let h=new Map;for(let R of c)h.set(R.id,(u.get(R.id)||[]).length);let g=new Map,C=[];e.entryId&&h.get(e.entryId)===0&&(C.push(e.entryId),g.set(e.entryId,0));for(let R of c)R.id!==e.entryId&&(h.get(R.id)||0)===0&&(C.push(R.id),g.set(R.id,0));if(C.length===0){let R=e.entryId||c[0].id;C.push(R),g.set(R,0)}let B=new Set,x=0;for(;x<C.length;){let R=C[x++];if(B.has(R))continue;B.add(R);let X=g.get(R)??0;for(let ee of p.get(R)||[]){let N=g.get(ee.to)??-1;X+1>N&&g.set(ee.to,X+1);let G=(h.get(ee.to)||1)-1;h.set(ee.to,G),G<=0&&!B.has(ee.to)&&C.push(ee.to)}}for(let R of c)if(!g.has(R.id)){let X=(u.get(R.id)||[]).map(ee=>g.get(ee.from)).filter(ee=>ee!==void 0);g.set(R.id,X.length>0?Math.max(...X)+1:0)}let D=new Set,$=e.entryId||c[0].id;for(;$&&!D.has($);){D.add($);let R=p.get($)||[];$=(R.find(ee=>ee.isHappy)||R[0])?.to}let k=Math.max(0,...g.values()),K=Array.from({length:k+1},()=>[]);for(let R of c)K[g.get(R.id)??0].push(R);let V=new Map;for(let R=0;R<=k;R++){let X=K[R];X.sort((ee,N)=>{let G=D.has(ee.id)?0:1,ne=D.has(N.id)?0:1;if(G!==ne)return G-ne;let Y=he=>{let fe=(u.get(he)||[]).map(Z=>V.get(Z.from)).filter(Z=>Z!==void 0);return fe.length?fe.reduce((Z,ge)=>Z+ge,0)/fe.length:99},ce=Y(ee.id)-Y(N.id);return Math.abs(ce)>.01?ce:ee.id.localeCompare(N.id)}),X.forEach((ee,N)=>V.set(ee.id,N))}let m=new Map;for(let R of c)m.set(R.id,Hr(R));let w=K.map(R=>R.reduce((X,ee)=>Math.max(X,t==="TD"?m.get(ee.id)||88:n),88)),A=[],E=t==="TD"?r:o;for(let R=0;R<=k;R++)A.push(E),E+=w[R]+a;let F=Math.max(1,...K.map(R=>R.length)),z=Array.from({length:F},()=>t==="TD"?n:96);if(t==="LR")for(let R of c){let X=V.get(R.id)||0;z[X]=Math.max(z[X],m.get(R.id)||92)}let U=[],O=t==="TD"?o:r;for(let R=0;R<F;R++)U.push(O),O+=z[R]+i;let _=[],y=new Map;for(let R of c){let X=g.get(R.id)??0,ee=V.get(R.id)??0,N=m.get(R.id)||88,G=t==="TD"?U[ee]:A[X],ne=t==="TD"?A[X]:U[ee],Y={...R,x:G,y:ne,w:n,h:N,layer:X,lane:ee};_.push(Y),y.set(Y.id,Y)}let f=[];for(let R of e.subflowDomains){let X=R.stepIds.map(Y=>y.get(Y)).filter(Y=>!!Y);if(X.length===0)continue;let ee=Math.min(...X.map(Y=>Y.x))-14,N=Math.min(...X.map(Y=>Y.y))-26,G=Math.max(...X.map(Y=>Y.x+Y.w))+14,ne=Math.max(...X.map(Y=>Y.y+Y.h))+14;f.push({domainId:R.domainId,subflowRef:R.subflowRef,x:ee,y:N,w:G-ee,h:ne-N})}let S=[],H=new Map;for(let R of d){let X=H.get(R.from)||[];X.push(R),H.set(R.from,X)}for(let R of d){let X=y.get(R.from),ee=y.get(R.to);if(!X||!ee)continue;let N=H.get(R.from)||[R],G=N.indexOf(R),ne=N.length>1?(G-(N.length-1)/2)*20:0;if(t==="TD"){let Y=X.x+X.w/2+ne,ce=X.y+X.h,he=ee.x+ee.w/2,fe=ee.y,Z=Math.max(28,Math.abs(fe-ce)*.48),ge=`M ${Y} ${ce} C ${Y} ${ce+Z}, ${he} ${fe-Z}, ${he} ${fe}`;S.push({...R,path:ge,labelX:(Y+he)/2+(Math.abs(Y-he)<12?0:he>Y?8:-8),labelY:(ce+fe)/2})}else{let Y=X.x+X.w,ce=X.y+X.h/2+ne*.7,he=ee.x,fe=ee.y+ee.h/2,Z=Math.max(28,Math.abs(he-Y)*.48),ge=`M ${Y} ${ce} C ${Y+Z} ${ce}, ${he-Z} ${fe}, ${he} ${fe}`;S.push({...R,path:ge,labelX:(Y+he)/2,labelY:(ce+fe)/2-8})}}let b=Math.max(..._.map(R=>R.x+R.w)),T=Math.max(..._.map(R=>R.y+R.h)),L=[],I=[...l].sort((R,X)=>{let ee=y.get(R.from),N=y.get(R.to),G=y.get(X.from),ne=y.get(X.to),Y=ee&&N?Math.abs(ee.layer-N.layer):0,ce=G&&ne?Math.abs(G.layer-ne.layer):0;return Y-ce}),q=t==="TD"?b:T;for(let R of I){let X=y.get(R.from),ee=y.get(R.to);if(!X||!ee)continue;let N=Math.min(X.layer,ee.layer),G=Math.max(X.layer,ee.layer),ne=0;for(;ne<L.length&&L[ne].some(([ce,he])=>!(G<ce||N>he));)ne++;if(L[ne]||(L[ne]=[]),L[ne].push([N,G]),t==="TD"){let Y=b+36+ne*34;q=Math.max(q,Y+34);let ce=X.x+X.w,he=X.y+X.h*.62,fe=ee.x+ee.w,Z=ee.y+ee.h*.36,ge=Z<he?-1:1,J=Math.min(12,Math.abs(Z-he)/2),oe=he===Z?`M ${ce} ${he} C ${Y} ${he-28}, ${Y} ${Z+28}, ${fe} ${Z}`:`M ${ce} ${he} L ${Y-J} ${he} Q ${Y} ${he} ${Y} ${he+ge*J} L ${Y} ${Z-ge*J} Q ${Y} ${Z} ${Y-J} ${Z} L ${fe} ${Z}`;S.push({...R,path:oe,labelX:Y,labelY:(he+Z)/2,loopTrack:ne})}else{let Y=T+34+ne*30;q=Math.max(q,Y+26);let ce=X.x+X.w*.62,he=X.y+X.h,fe=ee.x+ee.w*.36,Z=ee.y+ee.h,ge=fe<ce?-1:1,J=Math.min(12,Math.abs(fe-ce)/2),oe=ce===fe?`M ${ce} ${he} C ${ce-28} ${Y}, ${fe+28} ${Y}, ${fe} ${Z}`:`M ${ce} ${he} L ${ce} ${Y-J} Q ${ce} ${Y} ${ce+ge*J} ${Y} L ${fe-ge*J} ${Y} Q ${fe} ${Y} ${fe} ${Y-J} L ${fe} ${Z}`;S.push({...R,path:oe,labelX:(ce+fe)/2,labelY:Y-4,loopTrack:ne})}}let P=Math.max(360,(t==="TD"?q:b)+o+20),W=Math.max(240,(t==="TD"?T:q)+r+20);return{direction:t,width:P,height:W,nodes:_,edges:S,subflowBoxes:f,nodeMap:y,loopCycleMap:e.loopCycleMap}}var Ps={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Dr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function Wr(e){if(!e)return"";let t=Pn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function Qa(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Fr(e,t){let n=t.executions.filter(B=>B.stepId===e.id),a=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),r=a?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?r="WaitingApproval":o&&i?.status==="WaitingVerify"?(!a||a.status==="Pending"||a.status==="Running"||a.status==="WaitingVerify")&&(r="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!a||a.status==="Pending"||a.status==="Running"||a.status==="WaitingMerge")&&(r="WaitingMerge"):o&&i?.status==="Running"&&(!a||a.status==="Pending"||a.status==="Running")&&(r="Running");let c="rt-pending",d="○",l="待执行";r==="Completed"||r==="Done"?(c="rt-done",d="✓",l="已完成"):r==="Running"?(c="rt-running",d="●",l="执行中"):r==="WaitingVerify"?(c="rt-running",d="🧪",l="验证中"):r==="WaitingMerge"?(c="rt-running",d="🔀",l="合入中"):r==="WaitingApproval"?(c="rt-approval",d="⏳",l="待审批"):r==="Skipped"?(c="rt-skipped",d="↷",l="已跳过"):r==="Failed"||r==="Escalated"?(c="rt-failed",d="✕",l=r==="Escalated"?"已升级":"失败"):r==="Cancelled"&&(c="rt-cancelled",d="⊘",l="已中止");let p=0;if(i?.loopDomainIterations)for(let[B,x]of Object.entries(i.loopDomainIterations))(B===e.id||B.endsWith(`::${e.id}`))&&(p=Math.max(p,x));let u=i?.stepGlobalAttempts?.[e.id]||n.length,h="";e.maxIterations&&(p>0||u>1)?h=`↺ ${Math.max(p,u)}/${e.maxIterations}`:u>1&&(h=`↺ ×${u}`);let g=[];if(a?.startedAtUtc){let B=new Date(a.startedAtUtc).getTime(),x=a.endedAtUtc?new Date(a.endedAtUtc).getTime():Date.now(),D=Math.max(0,(x-B)/1e3);Number.isFinite(D)&&g.push(ft(D))}let C=n.reduce((B,x)=>B+(x.inputTokens||0)+(x.outputTokens||0),0);return C>0&&g.push(`${Qa(C)} tok`),{statusCls:c,statusIcon:d,statusLabel:l,loopText:h,telemetryText:g.join(" · "),isCurrent:o}}function _n(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",i=!!t.readOnly,o="pan",r=null,c=new Set,d=null,l=null,p=!!t.initialViewport,u=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let h=e.querySelector(".wf-dag-stage"),g=e.querySelector(".wf-canvas-world"),C=e.querySelector(".wf-svg-layer"),B=e.querySelector(".wf-html-layer"),x=e.querySelector(".wf-marquee-box"),D=e.querySelector(".wf-edge-floating-bar"),$=e.querySelector(".wf-runtime-step-detail"),k=null,K={x:0,y:0},V={tx:0,ty:0},m=null,w=null,A=!1,E=()=>{g.style.transform=`translate3d(${u.tx.toFixed(1)}px, ${u.ty.toFixed(1)}px, 0) scale(${u.scale.toFixed(3)})`,t.onViewportChange?.({...u})},F=(P,W)=>{let R=h.getBoundingClientRect();return{x:(P-R.left-u.tx)/u.scale,y:(W-R.top-u.ty)/u.scale}},z=()=>{if(!r||r.nodes.length===0)return;let P=h.getBoundingClientRect(),W=Math.max(240,P.width||h.clientWidth||640),R=Math.max(180,P.height||h.clientHeight||360),X=24,ee=(W-X*2)/Math.max(1,r.width),N=(R-X*2)/Math.max(1,r.height),G=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(ee,N)));u={scale:G,tx:Math.max(X,(W-r.width*G)/2),ty:Math.max(X,(R-r.height*G)/2)},p=!0,E()},U=(P,W)=>{let R=h.getBoundingClientRect(),X=W?W.x-R.left:R.width/2,ee=W?W.y-R.top:R.height/2,N=u.scale,G=Math.max(.25,Math.min(2.2,N*P)),ne=G/N;u={scale:G,tx:X-(X-u.tx)*ne,ty:ee-(ee-u.ty)*ne},E()},O=P=>{if(!r||P.length===0)return;let W=P.map(ce=>r.nodeMap.get(ce)).filter(ce=>!!ce);if(W.length===0)return;let R=Math.min(...W.map(ce=>ce.x)),X=Math.min(...W.map(ce=>ce.y)),ee=Math.max(...W.map(ce=>ce.x+ce.w)),N=Math.max(...W.map(ce=>ce.y+ce.h)),G=(R+ee)/2,ne=(X+N)/2,Y=h.getBoundingClientRect();u.tx=Y.width/2-G*u.scale,u.ty=Y.height/2-ne*u.scale,E()},_=()=>{let P=d&&r&&r.edges.find(W=>W.id===d)||null;y(P),t.onSelectionChange?.([...c],P),t.mode==="runtime"&&H()},y=P=>{if(!P||t.mode!=="studio"||i||!t.onDeleteEdge){D.classList.add("hidden"),D.innerHTML="";return}D.classList.remove("hidden"),D.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(P.from)} → ${s(P.to)} (${s(P.label||P.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,D.querySelector(`#${n}_delEdge`)?.addEventListener("click",W=>{W.stopPropagation(),t.onDeleteEdge?.(P)})},f=()=>{if(!r)return;let P=B.querySelectorAll(".wf-node-card"),W=C.querySelectorAll("g[data-edge-id]");if(!w){P.forEach(N=>{N.classList.remove("is-related","is-dimmed","is-loop-member")}),W.forEach(N=>{N.classList.remove("is-related","is-dimmed")});return}let R=new Set([w]),X=r.loopCycleMap.get(w)||new Set;for(let N of X)R.add(N);let ee=new Set;for(let N of r.edges)(N.from===w||N.to===w||X.has(N.from)&&X.has(N.to))&&(ee.add(N.id),R.add(N.from),R.add(N.to));P.forEach(N=>{let G=N.dataset.stepId||"";N.classList.toggle("is-related",R.has(G)),N.classList.toggle("is-loop-member",X.has(G)&&G!==w),N.classList.toggle("is-dimmed",!R.has(G))}),W.forEach(N=>{let G=N.dataset.edgeId||"";N.classList.toggle("is-related",ee.has(G)),N.classList.toggle("is-dimmed",!ee.has(G))})},S=()=>{B.querySelectorAll(".wf-node-card").forEach(P=>{P.classList.toggle("is-selected",c.has(P.dataset.stepId||""))}),C.querySelectorAll("g[data-edge-id]").forEach(P=>{P.classList.toggle("is-selected",P.dataset.edgeId===d)})},H=()=>{if(!$||t.mode!=="runtime")return;let P=[...c][0];if(!P||!r||!l){$.classList.add("hidden"),$.innerHTML="";return}let W=r.nodeMap.get(P);if(!W){$.classList.add("hidden");return}let R=l.executions.filter(ne=>ne.stepId===P).slice().reverse(),X=l.currentPrompt?.stepId===P&&!l.run?.isTerminal,ee=Ps[W.kind]||Ps.agent,N=R.length>0?R.map(ne=>{let Y=ne.startedAtUtc?ft(Math.max(0,((ne.endedAtUtc?new Date(ne.endedAtUtc).getTime():Date.now())-new Date(ne.startedAtUtc).getTime())/1e3)):"-",ce=(ne.inputTokens||0)+(ne.outputTokens||0);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                <span class="tag">#${ne.globalAttempt}${ne.loopIteration>0?` / 环#${ne.loopIteration}`:""}</span>
                <span class="tag">${s(ne.status)}</span>
                ${ne.model?`<span class="tag mono">${s(ne.model)}</span>`:""}
                ${ne.verdict?`<span class="tag tag-plan">结论: ${s(ne.verdict)}</span>`:""}
                ${ne.nextStepId?`<span class="tag">→ ${s(ne.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(Y)}${ce>0?` · ${Qa(ce)} tok`:""} · ${s(Ze(ne.startedAtUtc))}</span>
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
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',G=X&&(l.currentPrompt?.fullPrompt||l.currentPrompt?.prompt)?`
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
    `,$.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{c.clear(),S(),$.classList.add("hidden")}),$.querySelectorAll("[data-open-artifact]").forEach(ne=>{ne.onclick=()=>{let Y=ne.dataset.openArtifact||"";Y&&(l?.onOpenArtifact?l.onOpenArtifact(Y):bt(Y,"已复制产物路径"))}})},b=P=>{r=Ga(P,a),C.setAttribute("width",String(r.width)),C.setAttribute("height",String(r.height)),C.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`),g.style.width=`${r.width}px`,g.style.height=`${r.height}px`;let W=l?.run&&!l.run.isTerminal?l.run.currentStepId:null,R=l?.executions[l.executions.length-1],X=r.subflowBoxes.map(N=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${N.x}" y="${N.y}" width="${N.w}" height="${N.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${N.x+10}" y="${N.y+16}">⧉ ${s(N.domainId)} (${s(N.subflowRef)})</text>
      </g>
    `).join(""),ee=r.edges.map(N=>{let G=N.id===d,ne=!!(W&&(N.to===W&&R?.stepId===N.from||N.from===W)),Y=N.isLoopEdge?`${n}_arr_loop`:N.isFail?`${n}_arr_fail`:N.isHappy?`${n}_arr_happy`:`${n}_arr_def`,ce=["wf-edge-group",N.isLoopEdge?"is-loop":"",N.isFail?"is-fail":"",N.isHappy?"is-happy":"",G?"is-selected":"",ne?"is-runtime-active":""].filter(Boolean).join(" "),he=N.isLoopEdge&&N.maxIterations?`${N.label||"回环"} ≤${N.maxIterations}`:N.label,fe=he?Math.max(32,he.length*10+14):0,Z=he?`<g class="wf-edge-label-g" transform="translate(${N.labelX.toFixed(1)}, ${N.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-fe/2).toFixed(1)}" y="-9" width="${fe}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(he)}</text>
           </g>`:"";return`
        <g class="${ce}" data-edge-id="${s(N.id)}">
          <path class="wf-edge-path" d="${N.path}" marker-end="url(#${Y})"></path>
          <path class="wf-edge-hit" d="${N.path}"></path>
          ${Z}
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
      ${X}
      ${ee}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,B.innerHTML=r.nodes.map(N=>{let G=Ps[N.kind]||Ps.agent,ne=c.has(N.id),Y=l?Fr(N,l):null,ce=[];if(N.kind==="agent"&&N.model&&ce.push(Wr(N.model)),N.skills&&N.skills.length>0){let ge=N.skills.slice(0,2).map(J=>J.replace(/^(repo|global|user|builtin):/i,""));for(let J of ge)ce.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(J)}">${s(J)}</span>`);N.skills.length>2&&ce.push(`<span class="wf-chip wf-chip-skill">+${N.skills.length-2}</span>`)}N.exitCheckCount&&N.exitCheckCount>0&&ce.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${N.exitCheckCount}</span>`),N.verifyMode&&ce.push(`<span class="wf-chip">${s(N.verifyMode)}</span>`),N.publishMode&&ce.push(`<span class="wf-chip wf-chip-branch">${s(N.publishMode)}</span>`),N.deliverMode&&ce.push(`<span class="wf-chip wf-chip-branch">${s(N.deliverMode)}</span>`),N.targetBranch&&ce.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(N.targetBranch)}</span>`),N.uses&&ce.push(`<span class="wf-chip wf-chip-subflow" title="${s(N.uses)}">uses:${s(N.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),N.when&&ce.push(`<span class="wf-chip" title="when: ${s(N.when)}">when</span>`),N.maxIterations&&!Y?.loopText&&ce.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${N.maxIterations}</span>`),Y?.loopText&&ce.push(`<span class="wf-chip wf-chip-loop">${s(Y.loopText)}</span>`),Y?.telemetryText&&ce.push(`<span class="wf-chip wf-chip-tel">${s(Y.telemetryText)}</span>`);let he=[];for(let ge of N.escapeBadges)he.push(`<span class="wf-esc-badge is-${ge.kind}" title="${s(ge.label)}">⚡ ${s(ge.label)}</span>`);for(let ge of N.danglingEdges)he.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(ge.originalTarget)})</span>`);let fe=t.mode==="studio"&&!i?`<div class="wf-node-ports">
             ${Dr(N.kind).map(ge=>`<button type="button" class="wf-port ${ge.cls}" data-port-from="${s(N.id)}" data-port-kind="${s(ge.portKind)}" title="拖拽连线：${s(ge.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",G.cls,ne?"is-selected":"",N.isEntry?"is-entry":"",N.errorCount>0?"has-error":"",Y?Y.statusCls:"",Y?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(N.id)}" style="left:${N.x}px;top:${N.y}px;width:${N.w}px;min-height:${N.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${Y?Y.statusIcon:G.icon}</span>
            <span class="wf-node-title" title="${s(N.label)}">${s(N.label)}</span>
            ${N.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${N.errorCount>0?`<span class="wf-node-err-dot" title="${N.errorCount} 个校验错误">!${N.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(N.id)} <span class="wf-node-kind-lbl">· ${s(G.label)}</span></div>
          ${ce.length>0?`<div class="wf-node-chips">${ce.join("")}</div>`:""}
          ${he.length>0?`<div class="wf-node-alerts">${he.join("")}</div>`:""}
          ${fe}
        </div>
      `}).join(""),B.querySelectorAll(".wf-node-card").forEach(N=>{let G=N.dataset.stepId||"";N.addEventListener("mouseenter",()=>{w=G,f()}),N.addEventListener("mouseleave",()=>{w===G&&(w=null,f())}),N.addEventListener("click",ne=>{ne.stopPropagation(),d=null,t.mode==="studio"&&(ne.shiftKey||ne.ctrlKey||ne.metaKey)?c.has(G)?c.delete(G):c.add(G):c=new Set([G]),S(),_()}),N.addEventListener("dblclick",ne=>{ne.stopPropagation(),t.onNodeDoubleClick?.(G)})}),B.querySelectorAll(".wf-port").forEach(N=>{N.addEventListener("pointerdown",G=>{G.stopPropagation(),G.preventDefault();let ne=N.dataset.portFrom||"",Y=N.dataset.portKind||"next",ce=F(G.clientX,G.clientY);k="connect",m={stepId:ne,portKind:Y,x:ce.x,y:ce.y},h.classList.add("is-connecting")})}),C.querySelectorAll("g[data-edge-id]").forEach(N=>{N.addEventListener("click",G=>{G.stopPropagation();let ne=N.dataset.edgeId||null;c.clear(),d=d===ne?null:ne,S(),_()})}),E(),t.mode==="runtime"&&H()},T=P=>{P.preventDefault();let W=P.deltaY<0?1.12:1/1.12;U(W,{x:P.clientX,y:P.clientY})},L=P=>{if(P.button!==0&&P.button!==1)return;let W=P.target;if(!(W?.closest(".wf-node-card")||W?.closest(".wf-runtime-mini-controls")||W?.closest(".wf-edge-floating-bar")))if(K={x:P.clientX,y:P.clientY},t.mode==="studio"&&(P.shiftKey||o==="select")&&P.button===0){k="marquee",x.classList.remove("hidden");let R=h.getBoundingClientRect();x.style.left=`${P.clientX-R.left}px`,x.style.top=`${P.clientY-R.top}px`,x.style.width="0px",x.style.height="0px"}else k="pan",V={tx:u.tx,ty:u.ty},h.classList.add("is-panning")},I=P=>{if(!(!k||A)){if(k==="pan")u.tx=V.tx+(P.clientX-K.x),u.ty=V.ty+(P.clientY-K.y),E();else if(k==="marquee"){let W=h.getBoundingClientRect(),R=Math.min(K.x,P.clientX)-W.left,X=Math.min(K.y,P.clientY)-W.top,ee=Math.abs(P.clientX-K.x),N=Math.abs(P.clientY-K.y);x.style.left=`${R}px`,x.style.top=`${X}px`,x.style.width=`${ee}px`,x.style.height=`${N}px`}else if(k==="connect"&&m){let W=F(P.clientX,P.clientY),R=C.querySelector(`#${n}_draftPath`);if(R){R.classList.remove("hidden");let X=m.x,ee=m.y,N=(W.x-X)*.45,G=(W.y-ee)*.45,ne=a==="TD"?`M ${X} ${ee} C ${X} ${ee+G}, ${W.x} ${W.y-G}, ${W.x} ${W.y}`:`M ${X} ${ee} C ${X+N} ${ee}, ${W.x-N} ${W.y}, ${W.x} ${W.y}`;R.setAttribute("d",ne)}}}},q=P=>{if(!k||A)return;let W=k;if(k=null,h.classList.remove("is-panning","is-connecting"),W==="pan")Math.hypot(P.clientX-K.x,P.clientY-K.y)<5&&(c.size>0||d)&&(c.clear(),d=null,S(),_());else if(W==="marquee"){if(x.classList.add("hidden"),r){let R=F(Math.min(K.x,P.clientX),Math.min(K.y,P.clientY)),X=F(Math.max(K.x,P.clientX),Math.max(K.y,P.clientY)),ee=P.shiftKey?new Set(c):new Set;for(let N of r.nodes)N.x<X.x&&N.x+N.w>R.x&&N.y<X.y&&N.y+N.h>R.y&&ee.add(N.id);c=ee,d=null,S(),_()}}else if(W==="connect"&&m){let R=C.querySelector(`#${n}_draftPath`);R&&R.classList.add("hidden");let ee=document.elementFromPoint(P.clientX,P.clientY)?.closest(".wf-node-card")?.dataset.stepId;ee&&ee!==m.stepId&&t.onConnectPort?.(m.stepId,m.portKind,ee),m=null}};return h.addEventListener("wheel",T,{passive:!1}),h.addEventListener("pointerdown",L),window.addEventListener("pointermove",I),window.addEventListener("pointerup",q),e.querySelectorAll("[data-rt-act]").forEach(P=>{P.onclick=W=>{W.stopPropagation();let R=P.dataset.rtAct;R==="fit"?z():R==="zoomIn"?U(1.18):R==="zoomOut"&&U(1/1.18)}}),{render(P,W={}){W.direction&&(a=W.direction),W.readOnly!==void 0&&(i=W.readOnly),W.selectedStepIds!==void 0&&(c=new Set(W.selectedStepIds)),W.selectedEdgeId!==void 0&&(d=W.selectedEdgeId),W.runtimeOverlay!==void 0&&(l=W.runtimeOverlay),b(P),W.fitIfFirst&&!p&&window.requestAnimationFrame(()=>{A||z()})},setInteractionTool(P){o=P,h.classList.toggle("is-select-tool",P==="select")},fitToView:z,zoomBy(P){U(P)},centerOnNodes:O,getViewport(){return{...u}},setViewport(P){u={...P},p=!0,E()},getLayout(){return r},destroy(){A=!0,h.removeEventListener("wheel",T),h.removeEventListener("pointerdown",L),window.removeEventListener("pointermove",I),window.removeEventListener("pointerup",q)}}}var Tn=null,Bs=new Map,ds=new Set,Vn=new Map,cn=0,Yt=new Map,ms=new Map,Cs=new Map,un=new Map,pn=new Map,dn=new Set,ls=new Map,Ls=new Map,cs=null,Es="graph";function As(){cs&&(cs.destroy(),cs=null)}function Bn(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function us(e){let t=`${e}:`;for(let a of[...un.keys()])(a===e||a.startsWith(t))&&un.delete(a);for(let a of[...pn.keys()])(a===e||a.startsWith(t))&&pn.delete(a);let n=Yt.get(e);n&&n.pendingApproval&&Yt.set(e,{...n,pendingApproval:null})}function Ja(){Tn=null,cn=0,As()}function Xa(){Bs.clear(),ds.clear(),Vn.clear(),Yt.clear(),ms.clear(),Cs.clear(),un.clear(),pn.clear(),ls.clear(),Ls.clear()}function Za(){if(Tn===null)return!1;if(cn>0)return!0;let e=Vn.get(Tn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function eo(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:i,sessionOpenHint:o}=e,r=i.task,c=document.getElementById("detailBody"),d=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",l=r.status==="Waiting"&&r.waitKind==="UserPaused",p=document.getElementById("detailId");p.textContent=`#${r.id}`,p.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||d?"task-key-warn":""}`,p.onclick=()=>bt(`#${r.id}`,"已复制工单编号");let u=document.getElementById("detailStatus");u.textContent=ws(r.status,r.waitKind),u.className=`status-badge st-${l?"UserPaused":r.status}`,document.getElementById("detailTitle").textContent=r.title;let h=Tn===r.id&&!!c.querySelector("#detailSlotTop");if(!h){As(),Tn=r.id,c.innerHTML=`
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
    `;let D=Bs.get(r.id);if(D){let $=document.getElementById("commitInspectArea");if($)try{$.innerHTML=to(D)}catch{Bs.delete(r.id)}}try{qr(r.id,t,n)}catch($){throw Tn=null,$}}let g=c.scrollTop,C=document.getElementById("detailMsgList"),B=C.scrollTop;try{oa(e,t,n,a,o)}catch(D){throw h||(Tn=null),D}c.scrollTop=g,C.scrollTop=B,document.getElementById("detailDrawer").classList.contains("hidden")&&ze("detailDrawer")}function oa(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:c,collabWaiterConnected:d,mergeWaiterConnected:l,pendingMergeRetry:p,isStaleSession:u,sessionActivity:h}=e,g=o.task,C=Array.isArray(o.subtasks)?o.subtasks:[],B=Array.isArray(o.prerequisites)?o.prerequisites:[],x=Array.isArray(o.dependents)?o.dependents:[],D=Array.isArray(o.events)?o.events:[],$=Array.isArray(o.messages)?o.messages:[],k=Array.isArray(o.tags)?o.tags:[],K=Array.isArray(o.stageSpans)?o.stageSpans:[],V=Array.isArray(o.attachments)?o.attachments:[],m=Array.isArray(o.workspaceFiles)?o.workspaceFiles:[],w=Array.isArray(a.schedules)?a.schedules:[],A=g.executionMode==="Workflow"||!!(g.workflowId||g.workflowRunId),E=g.status==="Waiting"&&g.waitKind==="WorkflowApproval",F=g.status==="Waiting"&&g.waitKind==="UserPaused",z=g.workflowRunId?Yt.get(g.workflowRunId):void 0,U=Array.isArray(z?.executions)?z.executions:[],_=(U.find(ie=>ie.stepId===z?.run?.currentStepId)||U[U.length-1])?.stepKind,y=A&&(z?.run?.status==="WaitingVerify"||h?.kind==="WaitingTest"||_==="Verify"),f=A&&(E||y||z?.run?.status==="WaitingApproval"||_==="Deliver"||_==="Approval"||g.status==="Running"&&!g.sessionId),S=f||F?void 0:r,H=f||F?!1:u,b=(f||F)&&h&&(h.kind==="SuspectedStale"||h.kind==="SessionNotFound")?void 0:h,T=[];if(["Done","Cancelled"].includes(g.status)||T.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),g.status==="Draft"&&T.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),g.status==="Queued"){let ie=B.filter(Pt=>Pt.status!=="Done"&&Pt.status!=="Cancelled"),dt=ie.length>0,Ut=!!snapshot.hibernateActive,jt=Ut?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":dt?`前置依赖 ${ie.map(Pt=>`#${Pt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";T.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${dt||Ut?"disabled":""} title="${s(jt)}">▶ 立即开始执行</button>`)}g.status==="Waiting"&&!E&&!F&&T.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!A&&g.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(g.status)&&T.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!A&&g.status==="PlanReady"&&T.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!A&&g.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(g.status)&&T.push(`<button type="button" class="btn btn-sm" id="actMerge">${g.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!A&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(g.status)&&T.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let L=!f&&g.executionMode!=="ExternalSession"&&["Running","Planning"].includes(g.status)&&!g.sessionId,I=S==="NotFound";if(!f&&g.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(g.status)&&(H||L||I)&&T.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),g.status==="Failed"||g.status==="Cancelled")if(A&&g.workflowRunId){let ie=Ls.get(g.id)||"ResumeFailedStep";T.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${ie==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${ie==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else T.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');A&&!["Done","Cancelled"].includes(g.status)&&T.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),T.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),T.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let P=C.length>0;g.isArchived?(T.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),P&&T.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${C.length})</button>`)):(T.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),P&&T.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${C.length})</button>`));let W=[];g.isArchived&&W.push(`<div class="banner banner-warn">📦 该工单已于 ${Ze(g.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),p&&W.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let R=w.filter(ie=>ie.hasOverlapWarning&&ie.lastTaskId===g.id);for(let ie of R)W.push(`<div class="banner banner-err">⚠ ${s(ie.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${ie.name}」创建新工单。`)}</div>`);L?W.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):I?W.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):H&&W.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),o.unreadMessageCount>0&&!d&&W.push(`<div class="banner banner-warn">✉ 当前有 ${o.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let X=a.activeMerge&&a.activeMerge.taskId===g.id?a.activeMerge:null,ee=g.status==="MergeQueued"||X?ja(X,a.mergeQueueEntry):"",N=_a(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${T.join("")}</div>
    ${W.join("")}
    ${ee}
    ${N}
  `,ps(e,t,n,a,i);let G=k.length?k.map(ie=>`<span class="tag tag-custom" style="border-color:${s(ie.color)};color:${s(ie.color)};">${s(ie.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',ne=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">↑ #${o.parentTask.id} [${s(Tt[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',Y=g.status==="Waiting"?F?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${s(g.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:E?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${s(g.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${g.waitingForTaskIds?.length?g.waitingForTaskIds.map(ie=>`#${ie}`).join(", "):"等待信箱消息"}（${s(g.waitMode||"All")}）<br/>
              倒计时：<strong>${s($s(g.waitTimeoutAtUtc))}</strong>（监听：${d?"在线":"离线"}）
              ${g.waitReason?`<br/>原因：${s(g.waitReason)}`:""}
            </div>
          `:"",ce=g.scheduledTaskId?w.find(ie=>ie.id===g.scheduledTaskId):null,he=g.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(ce?`${ce.name} (#${ce.id})`:`定时任务 #${g.scheduledTaskId}`)}</span>
        ${g.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(g.scheduledIssueKey)}</span>`:""}
        ${_r(ce)}
      </div>
    `:"",fe=g.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${l?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",Z=Array.from(new Set([...g.sessionIds||[],...g.sessionId?[g.sessionId]:[]].filter(Boolean))),ge=Z.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${Z.length} 个会话（归档时将一并归档）：${Z.map(ie=>`<code>${s(ie)}</code>`).join("、")}</div>`:"",J=Or(K),oe=o.storageDirPath||"",re=["Done","Cancelled"].includes(g.status),ue=!re&&!g.isArchived,te=g.walkthroughDocPath?m.find(ie=>ie.relativePath.toLowerCase()===g.walkthroughDocPath.toLowerCase()):m.find(ie=>ie.role==="walkthrough"),$e=g.planDocPath?m.find(ie=>ie.relativePath.toLowerCase()===g.planDocPath.toLowerCase()):m.find(ie=>ie.role==="plan"),ve=o.governance,xe=C.some(ie=>ie.status!=="Cancelled"),Ce=ve?.parentAuditRoundCount??0,je=ve?.latestParentAuditVerdict==="Passed"&&!ve?.parentAuditStale,Ve=ve?.latestParentAuditReportPath||null,wt=xe&&!!(ve?.requireParentAuditRound||Ce>0)?`
      <div class="section">
        <div class="wt-banner-card ${je?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${je?`✅ 父单独立审计已达成共识（第 ${Ce} 轮）`:Ce>0?ve?.parentAuditStale?`⚠️ 第 ${Ce} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${Ce} 轮独立审计未达成共识（${s(ve?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ve?.latestParentAuditorId?`最新审查：${s(ve.latestParentAuditorId)}${Ve?` · ${s(Ve)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Ve?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!re&&!g.isArchived&&!je?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Fe=g.requireWalkthrough||te?`
      <div class="section">
        <div class="wt-banner-card ${te?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${te?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${te?`${s(te.relativePath)} · ${(te.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(Ze(te.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${te?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${ue?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${te?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Nt=m.filter(ie=>!ie.isImage),Ue=Nt.length>0?`
      <div class="ws-file-list">
        ${Nt.map(ie=>{let dt=ie.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':ie.role==="plan"?'<span class="tag tag-warn">方案</span>':ie.isMarkdown?'<span class="tag">MD</span>':ie.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Ut=ie.sizeBytes<1024?`${ie.sizeBytes} B`:`${(ie.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(ie.relativePath)}" data-ws-istext="${ie.isText?"1":"0"}" title="${s(ie.storagePath)}">
                ${dt}
                <span class="ws-file-path">${s(ie.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ut}</span>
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
    `:"",Ge=V.filter(ie=>ie.isImage),Oe=m.filter(ie=>ie.isImage&&!Ge.some(dt=>dt.id===ie.attachmentId)),et=V.filter(ie=>!ie.isImage&&!m.some(dt=>dt.attachmentId===ie.id)),at=[...Ge,...et],we=at.length>0?aa(at,t,{canDelete:ue}):"",de=Oe.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Oe.map(ie=>`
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
    `:"",Se=Math.max(m.length,V.length),Le=Se===0?`<div class="text-muted" style="font-size:12px;">${ue?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Qe=g.contextRefs||[],_e=g.excludedScopes||[],Ne=g.changedFiles||[],be=o.parentContext,it=!!be?.sharedContextDocRelativePath||Qe.length>0||_e.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${be?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${be.parentTaskId}/${s(be.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${be?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${be.parentTaskId} / ${s(be.sharedContextDocRelativePath)}${be.sharedContextTotalBytes?` <span class="text-muted">（${(be.sharedContextTotalBytes/1024).toFixed(1)} KB${be.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${Qe.length>0?`<div class="kv-k">代码锚点（${Qe.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Qe.map(ie=>s(ie)).join(`
`)}</div>`:""}
          ${_e.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${_e.map(ie=>`<span class="tag">${s(ie)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Be=Ne.length>0?`<div class="kv-k">实际改动文件（${Ne.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Ne.map(ie=>s(ie)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${Fe}
    ${wt}
    <div class="section">
      <h3>需求描述</h3>
      <div class="desc-box">${s(g.description||"（无详细描述）")}</div>
    </div>
    ${it}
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
      ${oe?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(oe)}">📁 ${s(oe)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${Ue}
      <div id="detailTaskAttGallery">${we}</div>
      ${de}
      ${Le}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${G}</div>
        <div class="kv-k">所属父单</div><div>${ne}</div>
        ${he}
        <div class="kv-k">模式 / 交付</div><div>${g.executionMode==="PlanOnly"?"仅制定方案":g.executionMode==="ExternalSession"?"绑定现有会话":g.executionMode==="Workflow"?`工作流编排（${s(sn(g.workflowId)||g.workflowId||"默认")}）`:"自动开发"} · ${g.autoMerge?"验证合入主干":"仅分支交付"} · P${g.priority} · ${g.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}</div>
        <div class="kv-k">环境 / 模型</div><div>${s(g.adapterName)} / <strong>${s(g.model)}</strong>${Nr(g.modelSource)} · 验证：${s(g.verifyPreset)}</div>
        <div class="kv-k">派发方式</div><div>${g.dispatchMode==="WakeBoundSession"?`唤醒原会话（${c?"在线":"离线"}）`:"新开会话"}</div>
        ${fe}
        ${Y}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(g.sessionTitle||"-")}${S?` [${s(S)}]`:""}${jr(b)}<br/>
          ${b?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(Ze(b.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ge}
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
        ${Be}
        ${g.lastError?`<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${s(g.lastError)}</div>`:""}
      </div>
    </div>
    ${J}
  `,document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${$.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=$.some(ie=>!ie.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let Q=document.getElementById("detailMsgList"),ae=[];Q.innerHTML=$.length>0?$.map(ie=>{let dt=ie.senderRole==="User"?"用户":ie.fromTaskId?`工单 #${ie.fromTaskId}`:ie.senderRole,Ut=ie.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':ie.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',jt=ie.attachments||[];jt.length>0&&ae.push(...jt);let Pt=jt.length>0?`<div class="msg-attachments">${aa(jt,t,{canDelete:!1,compact:!0})}</div>`:"",vn=ie.content?`<div class="msg-body">${s(ie.content)}</div>`:jt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${ie.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(dt)}</strong> · <span class="tag">${s(La[ie.kind]||ie.kind)}</span> ${Ut}</span>
              <span class="text-muted">${Ze(ie.createdAtUtc)}</span>
            </div>
            ${vn}
            ${Pt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',ae.length>0&&Un(Q,ae,t);let se=new Map(a.allTasksById);for(let ie of C)se.set(ie.id,ie);let le=C.filter(ie=>!ie.isArchived),He=C.filter(ie=>ie.isArchived),Ye=o.subtaskProgress||Ts(C),lt=xs(Ye,"detail"),Ht=ie=>{if(ie.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let dt=Ha(ie,se),Ut=dt.hasInternalDeps&&dt.waveCount>1,jt=new Map;for(let Ot of dt.nodes)jt.set(Ot.waveIndex,(jt.get(Ot.waveIndex)||0)+1);let Pt=-1,vn=[];dt.hasCycle&&vn.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let Ot of dt.nodes){if(Ut&&Ot.waveIndex!==Pt){Pt=Ot.waveIndex;let yn=jt.get(Ot.waveIndex)||1,Vs=Ot.inCycle?"依赖环兜底":`第 ${Ot.waveIndex+1} 批${yn>1?` · 可并行 ×${yn}`:""}`;vn.push(`<div class="wave-group-head"><span class="wave-pill">${s(Vs)}</span></div>`)}let Vt=Ot.task,Dt=[...Ot.inSiblingDeps.map(yn=>Ya(yn,se,!1)),...Ot.externalDeps.map(yn=>Ya(yn,se,!0))].join("");vn.push(`
        <div class="subtask-row" data-jump-task="${Vt.id}">
          <span class="task-key task-key-sm">#${Vt.id}</span>
          <span class="status-badge st-${s(Vt.status)}">${s(Tt[Vt.status]||Vt.status)}</span>
          <span style="flex:1;min-width:120px;">${s(Vt.title)}</span>
          ${Dt}
          ${Vt.mergedCommitHash?`<span class="tag tag-hash">${s(nn(Vt.mergedCommitHash))}</span>`:""}
          ${!Vt.mergedCommitHash&&Vt.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(nn(Vt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return vn.join("")},ht=ds.has(g.id),Te=He.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${He.length})</span>
        <span>${ht?"▾":"▸"}</span>
      </button>
      ${ht?`<div class="stack-sm">${Ht(He)}</div>`:""}
    `:"",Ke=B.length?B.map(ie=>`
        <div class="subtask-row" data-jump-task="${ie.taskId}">
          <span class="task-key task-key-sm">#${ie.taskId}</span>
          <span class="status-badge st-${s(ie.status)}">${s(Tt[ie.status]||ie.status)}</span>
          <span>${s(ie.title)}</span>
          ${ie.mergedCommitHash?`<span class="tag tag-hash">${s(nn(ie.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',qe=x.length?x.map(ie=>`<button type="button" class="link-chip" data-jump-task="${ie.id}">#${ie.id} ${s(ie.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${le.length}${He.length>0?` · 已归档 ${He.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${lt}
      <div class="stack-sm">${Ht(le)}</div>
      ${Te}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${Ke}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${qe}</div>
    </div>
  `;let pt=g.status!=="Done"&&g.status!=="Cancelled",Xe=document.getElementById("detailSlotCancel");pt&&!Xe.querySelector("#actCancel")?Xe.innerHTML=`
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
    `:pt||(Xe.innerHTML="");let St=D.slice().reverse().map(ie=>`
    <div class="event-item">
      <div class="event-time">${Ze(ie.createdAtUtc)} · ${s(ie.kind)}</div>
      <div>${s(ie.message)}</div>
      ${ie.detail?`<pre class="event-detail">${s(ie.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${D.length} 条）</h3>
      <div>${St}</div>
    </div>
  `,Ur(g,i,t,n,e,a),Kr(e,t,n,a,i)}function Nr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function Ya(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"✓":n?"↗":"⏳";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${Tt[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function Or(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let c=new Date(r.startedAtUtc).getTime(),d=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(d-c)/1e3)}}),a=n.reduce((r,c)=>r+c.sec,0)||1,i=n.map(({span:r,sec:c})=>{let d=c/a*100,l=Wn[r.status]||"#64748b",p=`${Tt[r.status]||r.status}（第${r.attempt}次）：${ft(c)}`;return`<div style="width:${d.toFixed(2)}%;background:${l};height:100%;" title="${s(p)}"></div>`}).join(""),o=n.map(({span:r,sec:c})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Wn[r.status]||"#64748b"};margin-right:5px;"></i>${s(Tt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Ze(r.startedAtUtc)} → ${r.endedAtUtc?Ze(r.endedAtUtc):"进行中"}</span>
      <strong class="mono">${ft(c)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${ft(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function to(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',i=n.length>0?n.map(o=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(o.shortHash)}</span>
          <span>${s(o.subject)}</span>
          <span class="text-muted">${s(o.author)} · ${Ze(o.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${i}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function qr(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let B=document.getElementById("commitInspectArea");B.textContent="正在读取 Git 提交信息...";try{let x=await t.inspectCommits(e),D=to(x);Bs.set(e,x),B.innerHTML=D}catch(x){B.innerHTML=`<div class="banner banner-err">${s(x.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),c=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),l=document.getElementById("msgAddFileBtn"),p=document.getElementById("msgAttImageInput"),u=document.getElementById("msgAttFileInput"),h=()=>Vn.get(e)||[],g=()=>{if(!r)return;let B=h();r.classList.toggle("hidden",B.length===0&&cn===0);let x=cn>0?`<span class="tag tag-wait">⏳ 正在上传 ${cn} 个附件...</span>`:"";r.innerHTML=Ss(B,t)+x,Un(r,B,t,{onRemovePending:async D=>{let $=h().filter(k=>k.id!==D.id);Vn.set(e,$),g(),await t.deleteAttachment(D.id).catch(()=>{})}})},C=async B=>{if(B.length!==0){cn+=B.length,g();try{let x=h(),D=await as(B,t,{maxCount:10,currentCount:x.length});D.length>0&&(Vn.set(e,[...x,...D]),M(`已附加 ${D.length} 个文件，点击发送即可发出`))}catch(x){M(`附件上传失败：${x.message}`)}finally{cn=Math.max(0,cn-B.length),g()}}};g(),d&&p&&(d.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let B=p.files?Array.from(p.files):[];B.length>0&&C(B)}),l&&u&&(l.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let B=u.files?Array.from(u.files):[];B.length>0&&C(B)}),o&&Sn(o,B=>{C(B)}),c&&c.addEventListener("paste",B=>{let x=qn(B.clipboardData);x.length>0&&(B.preventDefault(),C(x))}),i&&(i.onsubmit=B=>{B.preventDefault(),(async()=>{try{if(cn>0){M("请等待附件上传完成后再发送");return}let x=document.getElementById("msgKind").value,D=document.getElementById("msgContent"),$=D.value.trim(),k=h();if(!$&&k.length===0){M("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,$,x,k.map(K=>K.id)),D.value="",Vn.delete(e),g(),M(k.length>0?`已发送消息（含 ${k.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(x){M(`发送失败：${x.message}`)}})()})}function Ur(e,t,n,a,i,o){let r=(f,S)=>{let H=document.getElementById(f);H&&(H.onclick=()=>{S().catch(b=>M(b.message))})},c=document.getElementById("actEdit");c&&(c.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),l=document.getElementById("detailTaskAttGallery"),p=i.detail.attachments||[];l&&p.length>0&&Un(l,p,n,{onDelete:async f=>{await n.deleteAttachment(f.id),M(`已移除附件：${f.fileName}`),await a.onRefresh()}});let h=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,g=i.detail.workspaceFiles||[],C=e.walkthroughDocPath?g.find(f=>f.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):g.find(f=>f.role==="walkthrough"),B=e.planDocPath?g.find(f=>f.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):g.find(f=>f.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(f=>{f.onclick=()=>{let S=f.dataset.openTestLog;S&&a.onOpenTestLogFile(S)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>a.onOpenTaskLogs(e.id));let D=async()=>{let f=await n.openTaskStorageFolder(e.id);M(f.message||`已打开工单 #${e.id} 文件空间`)};r("actOpenStorageDir",D),r("detailOpenStorageDirBtn",D);let $=document.getElementById("detailCopyStorageDirBtn");$&&i.detail.storageDirPath&&($.onclick=()=>bt(i.detail.storageDirPath,"已复制工单存储空间目录"));let k=document.getElementById("detailReadWalkthroughBtn");k&&C&&(k.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C.relativePath,mode:"preview",readOnly:!h,onSaved:a.onRefresh}));let K=document.getElementById("detailEditWalkthroughBtn");K&&(K.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:C?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let V=i.detail.governance?.latestParentAuditReportPath||null,m=document.getElementById("detailReadParentAuditBtn");m&&V&&(m.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:V,mode:"preview",readOnly:!0}));let w=document.getElementById("detailApproveParentAuditBtn");w&&(w.onclick=()=>{(async()=>{if(await tt(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){w.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),M(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(S){M(`记录父单审计失败：${S.message}`),w.disabled=!1}}})()});let A=document.getElementById("detailReadPlanBtn");A&&B&&(A.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B.relativePath,mode:"preview",readOnly:!h,onSaved:a.onRefresh}));let E=document.getElementById("detailReadParentContextBtn"),F=i.detail.parentContext;E&&F?.sharedContextDocRelativePath&&(E.onclick=()=>a.onOpenDocument({taskId:F.parentTaskId,taskTitle:F.parentTitle,relativePath:F.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let z=document.getElementById("detailNewDocBtn");if(z&&(z.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(f=>{f.onclick=()=>{let S=f.dataset.wsOpen||"",H=f.dataset.wsIstext==="1";S&&(H?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S,mode:"preview",readOnly:!h,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,S).catch(b=>M(`下载失败：${b.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(f=>{f.onclick=()=>{let S=f.dataset.wsPreview||"";S&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S,mode:"preview",readOnly:!h,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(f=>{f.onclick=()=>{let S=f.dataset.wsEdit||"";S&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:S,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(f=>{f.onclick=()=>{let S=f.dataset.wsOpenImg||"",H=g.find(b=>b.relativePath===S);!S||!H||n.getTaskFileUrl(e.id,S,H.mimeType).then(b=>{let T={id:H.attachmentId||`file:${e.id}:${S}`,taskId:e.id,ownerKind:"Task",fileName:H.fileName,mimeType:H.mimeType,sizeBytes:H.sizeBytes,isImage:!0,storagePath:H.storagePath,relativePath:H.relativePath,createdAtUtc:H.updatedAtUtc,downloadUrl:b};os(T,n,b)}).catch(b=>M(`预览图片失败：${b.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(f=>{f.onclick=()=>{let S=f.dataset.wsDownload||"";S&&n.downloadTaskFile(e.id,S).catch(H=>M(`下载失败：${H.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(f=>{f.onclick=()=>{let S=f.dataset.wsDelete||"";S&&n.deleteTaskFile(e.id,S).then(()=>(M(`已删除文件：${S}`),a.onRefresh())).catch(H=>M(`删除失败：${H.message}`))}})),h&&d){let f=async L=>{if(L.length!==0)try{let I=await as(L,n,{taskId:e.id,maxCount:50,currentCount:p.length});I.length>0&&(M(`已为工单 #${e.id} 添加 ${I.length} 个附件`),await a.onRefresh())}catch(I){M(`上传附件失败：${I.message}`)}};Sn(d,L=>{f(L)});let S=document.getElementById("detailAddImgBtn"),H=document.getElementById("detailAddFileBtn"),b=document.getElementById("detailAttImgInput"),T=document.getElementById("detailAttFileInput");S&&b&&(S.onclick=()=>{b.value="",b.click()},b.onchange=()=>{let L=b.files?Array.from(b.files):[];L.length>0&&f(L)}),H&&T&&(H.onclick=()=>{T.value="",T.click()},T.onchange=()=>{let L=T.files?Array.from(T.files):[];L.length>0&&f(L)})}let U=document.getElementById("actCreateSub");U&&(U.onclick=()=>a.onCreateSubtask(e.id));let O=document.getElementById("copySessionBtn");O&&(O.onclick=()=>bt(t,"已复制会话标识"));let _=document.getElementById("toggleArchivedSubsBtn");_&&(_.onclick=()=>{ds.has(e.id)?ds.delete(e.id):ds.add(e.id),oa(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(f=>{f.onclick=()=>a.onSelectTask(Number(f.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(f=>{f.onclick=S=>{S.stopPropagation(),a.onSelectTask(Number(f.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),M(`工单 #${e.id} 已发布`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),M(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),M(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),M(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),M(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}),r("actMerge",async()=>{let f=await n.submitForMerge(e.id,"人工手动触发交付",!0);f?.blockedByMissingTestVerification||f?.blockedByUnreadMessages?M(String(f.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):M(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),M(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let y=document.getElementById("wfRetryMode");y&&(y.onchange=()=>{Ls.set(e.id,y.value)}),r("actRetry",async()=>{let f=y?.value||Ls.get(e.id);await n.retryTask(e.id,f),M(`工单 #${e.id} 已重新激活${f?` (${f})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await tt(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),M(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),M(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),r("actArchive",async()=>{let f=await n.archiveTask(e.id,!0,!1);M(f.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let f=await n.archiveTask(e.id,!0,!0);M(f.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let f=await n.archiveTask(e.id,!1,!1);M(f.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let f=await n.archiveTask(e.id,!1,!0);M(f.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),r("actCancel",async()=>{let f=document.getElementById("cancelPolicy").value,S=document.getElementById("cancelCleanWt").checked,H=await n.cancelTask(e.id,f,S),b=Array.isArray(H?.cancelled)?H.cancelled.length:Array.isArray(H?.cancelledIds)?H.cancelledIds.length:1;M(b>1?`工单 #${e.id} 及关联的 ${b-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),M("已全部标为已确认"),await a.onRefresh()})}function jr(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function _r(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=es(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` · ${Ze(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function no(e){switch(e){case"Completed":case"Done":return{icon:"✓",cls:"is-done",label:"已完成"};case"Running":return{icon:"●",cls:"is-running",label:"执行中"};case"WaitingApproval":return{icon:"⏳",cls:"is-approval",label:"待审批"};case"Failed":return{icon:"✕",cls:"is-failed",label:"失败"};case"Cancelled":return{icon:"⊘",cls:"is-cancelled",label:"已中止"};default:return{icon:"○",cls:"is-pending",label:"待执行"}}}function Vr(e,t,n){let a=n?.preview,i=Array.isArray(t?.executions)?t.executions:[],o=new Map;for(let p of i)o.set(p.stepId,p);let r=[];if(a?.nodes?.length)for(let p of a.nodes)r.push({id:p.id,label:p.label||p.id,kind:p.kind||"step"});else{let p=new Set;for(let u of i)p.has(u.stepId)||(p.add(u.stepId),r.push({id:u.stepId,label:u.stepId,kind:u.stepKind}));t?.run?.currentStepId&&!p.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let c=t?.run?.currentStepId||"",d=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((p,u)=>{let h=o.get(p.id),g=c===p.id,C=h?.status||"Pending";g&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?C="WaitingApproval":g&&(d==="Running"||d==="WaitingVerify"||e.status==="Running")&&(!h||h.status==="Pending"||h.status==="Running")&&(C="Running");let B=no(C),x=h&&(h.globalAttempt>1||h.loopIteration>0)?`<span class="wf-step-iter">#${h.globalAttempt}${h.loopIteration>0?`/L${h.loopIteration}`:""}</span>`:"";return`
      ${u>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${B.cls}${g?" is-current":""}" title="${s(`${p.id} (${p.kind}) · ${B.label}`)}">
        <span class="wf-step-icon">${B.icon}</span>
        <span class="wf-step-name">${s(p.label)}</span>
        <span class="wf-step-kind">${s(p.kind)}</span>
        ${x}
      </div>
    `}).join("")}</div>`}function zr(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],i=Array.isArray(e.executions)?e.executions:[],o=n.map(([c,d])=>{let l=a.find(u=>u.loopKey===c||u.subflowDomainId===c||u.stepId===c),p=l?` / ${l.maxIterations} (超限→${l.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(c)}">🔁 ${s(c)}: ${d}${s(p)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(c=>{let d=no(c.status),l=c.transitionEdgeKind?`边:${c.transitionEdgeKind}`:"",p=c.verdict?`结论:${c.verdict}`:"",u=c.nextStepId?`→ ${c.nextStepId}`:"",h=c.loopIteration>0?`循环#${c.loopIteration}`:`第${c.globalAttempt}次`,g=c.error||c.summary||"",C=c.endedAtUtc?ft(Math.max(0,(new Date(c.endedAtUtc).getTime()-new Date(c.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${d.cls}">${d.icon} ${s(c.stepId)}</span>
        <span class="tag">${s(c.stepKind)}</span>
        <span class="tag">${s(h)}</span>
        ${l?`<span class="tag tag-plan">${s(l)}</span>`:""}
        ${p?`<span class="tag">${s(p)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(C)}</span>
        ${g?`<div class="wf-exec-note">${s(g)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${o.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${r?`<div class="wf-exec-list">${r}</div>`:""}
    </div>
  `}function ps(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){As(),o.innerHTML="",delete o.dataset.wfSig;return}let d=r.workflowRunId||"",l=d?Yt.get(d):void 0,p=Array.isArray(l?.executions)?l.executions:[],u=r.workflowId?Cs.get(r.workflowId):void 0,h=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",g=d?Bn(d,l):"",B=(g?un.get(g):void 0)||l?.pendingApproval||null,x=g?pn.get(g):void 0,D=l?.maxTotalSteps||u?.preview?.maxTotalSteps||50,$=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:d,runStatus:l?.run?.status,currentStepId:l?.run?.currentStepId,currentExecutionId:l?.run?.currentExecutionId,totalSteps:l?.run?.totalStepsExecuted,maxSteps:D,execLen:p.length,lastExec:p[p.length-1]?.status,lastExecUpdated:p[p.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:B?.stepId,approvalNonce:B?.approvalNonce||"",requireNoteOnReject:!!B?.requireNoteOnReject,approvalErr:x,viewMode:Es});if(o.dataset.wfSig===$)return;let k=document.getElementById("wfApprovalNote");k&&d&&ls.set(d,k.value),As(),o.dataset.wfSig=$;let K="";if(h&&d){let E=B?.approvalNonce||"",F=B?.prompt||r.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",z=ls.get(d)||"";K=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(B?.stepId||l?.run?.currentStepId||"approval")}</span>
            ${B?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(F)}</div>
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
    `}let V=l?.run?.totalStepsExecuted??0,m=l?.run?.status||(r.workflowRunId?"加载中…":"待启动"),w=!!u?.preview?.nodes?.length,A=w&&Es==="graph";if(o.innerHTML=`
    ${K}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(r.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(m)}</strong>
            · 步数 ${V}/${D}
            ${l?.run?.currentStepId?` · 当前 <code>${s(l.run.currentStepId)}</code>`:""}
          </span>
          ${w?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${A?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${A?'<div id="detailWfGraphHost"></div>':Vr(r,l,u)}
      ${zr(l,u)}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{Es=Es==="graph"?"strip":"graph",delete o.dataset.wfSig,ps(e,t,n,a,i)}),A&&u?.preview){let E=document.getElementById("detailWfGraphHost");E&&(cs=_n(E,{mode:"runtime",direction:"LR",readOnly:!0}),cs.render(En(u.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:l?.run,executions:p,currentPrompt:l?.currentPrompt,isApprovalWait:h,onOpenArtifact:F=>{n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:F,mode:"preview"})}}}))}if(h&&d){let E=document.getElementById("wfApprovalNote");E&&(E.oninput=()=>{ls.set(d,E.value)});let F=()=>{us(d);let y=Bn(d,Yt.get(d));t.getWorkflowApproval(d).then(f=>{un.set(y,f),pn.delete(y);try{ps(e,t,n,a,i)}catch(S){M(`刷新工作流视图失败：${S.message}`)}}).catch(f=>{pn.set(y,f.message);try{ps(e,t,n,a,i)}catch{}})},z=document.getElementById("actWfRefreshApproval");z&&(z.onclick=F);let U=async y=>{let f=document.getElementById("actWfApprove"),S=document.getElementById("actWfReject");try{let H=Yt.get(d),b=Bn(d,H),T=un.get(b)||H?.pendingApproval,L=T?.approvalNonce;if(!L){M("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let I=document.getElementById("wfApprovalNote"),q=I?.value.trim()||void 0;if(!y&&T?.requireNoteOnReject&&!q){M("该审批步骤要求驳回时必须填写原因说明"),I?.focus();return}f&&(f.disabled=!0),S&&(S.disabled=!0),await t.resolveWorkflowApproval(d,{approved:y,approvalNonce:L,note:q}),ls.delete(d),us(d),ms.delete(d),M(y?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(H){M(`工作流审批操作失败：${H.message}`),us(d),ms.delete(d),F(),f&&(f.disabled=!1),S&&(S.disabled=!1)}},O=document.getElementById("actWfApprove");O&&(O.onclick=()=>{U(!0)});let _=document.getElementById("actWfReject");_&&(_.onclick=()=>{U(!1)})}}async function Kr(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let c=[];if(o.workflowId&&!Cs.has(o.workflowId)){let l=`preview:${o.workflowId}`;dn.has(l)||(dn.add(l),c.push(t.validateWorkflow(o.workflowId).then(p=>(Cs.set(o.workflowId,p),!0)).catch(()=>!1).finally(()=>{dn.delete(l)})))}let d=!1;if(o.workflowRunId){let l=o.workflowRunId,p=Yt.get(l),u=ms.get(l)||0,h=["Done","Cancelled"].includes(o.status);if(!p||!h&&Date.now()-u>3e3){let B=`run:${l}`;dn.has(B)||(dn.add(B),ms.set(l,Date.now()),c.push(t.getWorkflowRun(l).then(x=>{if(!x?.run)return!1;if(Yt.set(l,x),x.run.status!=="WaitingApproval"&&!x.run.waitingApproval)us(l);else if(x.pendingApproval?.approvalNonce){let D=Bn(l,x);un.set(D,x.pendingApproval),pn.delete(D)}return d=!0,!0}).catch(()=>!1).finally(()=>{dn.delete(B)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let B=Yt.get(l),x=Bn(l,B),D=!!(B?.pendingApproval?.approvalNonce||un.get(x)?.approvalNonce),$=`approval:${x}`;!D&&!dn.has($)&&(dn.add($),c.push(t.getWorkflowApproval(l).then(k=>{let K=Bn(l,Yt.get(l));return un.set(K,k),pn.delete(K),!0}).catch(k=>{let K=Bn(l,Yt.get(l));return pn.set(K,k.message),!0}).finally(()=>{dn.delete($)})))}else us(l)}if(c.length!==0)try{let l=await Promise.all(c);if(Tn!==o.id)return;l.some(Boolean)&&(d?oa(e,t,n,a,i):ps(e,t,n,a,i))}catch(l){M(`同步工作流详情失败：${l.message}`)}}function so(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let c of o)if(!(!c||c===".")){if(c===".."){if(r.length===0)return null;r.pop();continue}r.push(c)}return r.length>0?r.join("/"):null}function ao(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Cn(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let c=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${c}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,p=so(t,c),u=s(r||""),h=d?` title="${s(d)}"`:"";return p?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(p)}" alt="${u}"${h} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):ao(c)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(c)}" alt="${u}"${h} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[图片: ${u||s(c)}]</span>`),`\0MEDIA${l}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,p=s(r),u=d?` title="${s(d)}"`:"",h=so(t,c);return h?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(h)}"${u}>${p}</a>`):ao(c)?i.push(`<a href="${s(c)}" target="_blank" rel="noopener noreferrer"${u}>${p}</a>`):c.startsWith("#")?i.push(`<a href="${s(c)}"${u}>${p}</a>`):i.push(`<span class="md-file-ref"${u}>${p} <span class="text-faint mono">(${s(c)})</span></span>`),`\0MEDIA${l}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function ra(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function oo(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=ra(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function Rs(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let c=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(c){let p=c[1],u=c[2]||"",h=[];for(o++;o<a.length&&!new RegExp(`^\\s*${p[0]}{${p.length},}\\s*$`).test(a[o]);)h.push(a[o]),o++;o<a.length&&o++;let g=u?`<div class="md-code-head"><span>${s(u)}</span></div>`:"";i.push(`<div class="md-code-block">${g}<pre><code>${s(h.join(`
`))}</code></pre></div>`);continue}let d=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let p=d[1].length;i.push(`<h${p}>${Cn(d[2],n)}</h${p}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let p=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)p.push(a[o].replace(/^\s*>\s?/,"")),o++;let u=p[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(u){let h=u[1].toUpperCase(),g={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},C=[u[2],...p.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${h.toLowerCase()}"><div class="md-alert-title">${g[h]||h}</div><div class="md-alert-body">${Rs(C,t)}</div></div>`)}else i.push(`<blockquote>${Rs(p.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&oo(a[o+1])){let p=ra(r);o+=2;let u=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)u.push(ra(a[o])),o++;let h=p.map(C=>`<th>${Cn(C,n)}</th>`).join(""),g=u.map(C=>`<tr>${p.map((B,x)=>`<td>${Cn(C[x]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${h}</tr></thead><tbody>${g}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let p=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let u=a[o].replace(/^\s*[-*+]\s+/,""),h=u.match(/^\[( |x|X)\]\s+(.*)$/);if(h){let g=h[1].toLowerCase()==="x";p.push(`<li class="md-task-item"><input type="checkbox" disabled ${g?"checked":""} /> <span>${Cn(h[2],n)}</span></li>`)}else p.push(`<li>${Cn(u,n)}</li>`);o++}i.push(`<ul>${p.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let p=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let u=a[o].replace(/^\s*\d+\.\s+/,"");p.push(`<li>${Cn(u,n)}</li>`),o++}i.push(`<ol>${p.join("")}</ol>`);continue}let l=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&oo(a[o+1]));)l.push(a[o]),o++;i.push(`<p>${l.map(p=>Cn(p,n)).join("<br/>")}</p>`)}return i.join(`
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
`,ro=`# 实现方案（Plan）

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
`;function io(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),c=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),l=document.getElementById("docInsertImgBtn"),p=document.getElementById("docInsertImgInput"),u=document.getElementById("docMarkPlanCb"),h=document.getElementById("docMarkWtCb"),g=document.getElementById("docRoleFlagsWrap"),C=document.getElementById("docPreviewPane"),B=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),D=document.getElementById("docSaveBtn"),$=document.getElementById("docCopyPathBtn"),k=document.getElementById("docDownloadBtn"),K=document.getElementById("closeDocViewerBtn"),V=0,m="",w=null,A="preview",E=!1,F=!1,z="",U="",O,_=()=>t.classList.contains("hidden")||E||A!=="edit"?!1:x.value!==U||i.value.trim()!==z,y=async(P,W)=>{if(o)try{let X=((await e.listTaskFiles(P)).files||[]).filter(ee=>ee.isText||ee.isMarkdown);if(o.innerHTML=['<option value="">已有文档快选...</option>',...X.map(ee=>`<option value="${s(ee.relativePath)}">${s(ee.relativePath)}</option>`)].join(""),W&&X.some(ee=>ee.relativePath.toLowerCase()===W.toLowerCase())){let ee=X.find(N=>N.relativePath.toLowerCase()===W.toLowerCase());o.value=ee?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">已有文档快选...</option>'}},f=(P,W)=>{P.querySelectorAll("img[data-md-rel-img]").forEach(R=>{let X=R.dataset.mdRelImg||"";X&&e.getTaskFileUrl(W,X).then(ee=>{R.src=ee,R.style.cursor="zoom-in",R.onclick=()=>{let N={id:`file:${W}:${X}`,ownerKind:"Task",fileName:X.split("/").pop()||X,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:X,createdAtUtc:"",downloadUrl:ee};os(N,e,ee)}}).catch(()=>{R.alt=`[图片未找到: ${X}]`})}),P.querySelectorAll("a[data-md-rel-link]").forEach(R=>{R.onclick=X=>{X.preventDefault();let ee=R.dataset.mdRelLink||"";if(!ee)return;let N=ee.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(N)?I({taskId:W,taskTitle:m,relativePath:ee,mode:"preview",readOnly:E,onSaved:O}):e.downloadTaskFile(W,ee).catch(ne=>M(`下载失败：${ne.message}`))}})},S=()=>{let P=(i.value||w?.relativePath||"").trim(),W=x.value;!P||/\.(md|markdown)$/i.test(P)?(C.innerHTML=W.trim()?`<article class="md-body">${Rs(W,{currentRelativePath:P})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',f(C,V)):C.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(P)}</span></div><pre><code>${s(W)}</code></pre></div>`},H=()=>{let P=!E;c.classList.toggle("hidden",!P),D.classList.toggle("hidden",!P||A!=="edit"),d.classList.toggle("hidden",!P||A!=="edit"),l.classList.toggle("hidden",!P||A!=="edit"),g.classList.toggle("hidden",!P||A!=="edit"),r.classList.toggle("active",A==="preview"),c.classList.toggle("active",A==="edit"),i.readOnly=!P||!F&&A==="preview",A==="preview"?(C.classList.remove("hidden"),B.classList.add("hidden"),S()):(C.classList.add("hidden"),B.classList.remove("hidden"),x.focus())},b=P=>{let W=x.selectionStart??x.value.length,R=x.selectionEnd??x.value.length,X=x.value.slice(0,W),ee=x.value.slice(R);x.value=`${X}${P}${ee}`;let N=W+P.length;x.selectionStart=N,x.selectionEnd=N,x.focus()},T=async P=>{if(!V||E||P.length===0)return;let W=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let R of P)try{let X=(R.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),ee=W?`${W}/assets/${X}`:`assets/${X}`,N=await e.uploadAttachment(R,{taskId:V,relativePath:ee,overwrite:!0}),G=N.relativePath||ee,ne=W&&G.startsWith(`${W}/`)?`./${G.slice(W.length+1)}`:`./${G}`,Y=N.isImage?`
![${N.fileName}](${ne})
`:`
[${N.fileName}](${ne})
`;b(Y),M(`已写入工单空间并插入相对路径：${G}`)}catch(X){M(`上传资源失败：${X.message}`)}},L=async()=>{let P=i.value.trim();if(!P){M("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),i.focus();return}D.disabled=!0;try{let W=await e.writeTaskTextFile(V,P,{content:x.value,markAsPlan:u.checked,markAsWalkthrough:h.checked});w=W.file,F=!1,i.value=W.file.relativePath,z=W.file.relativePath,U=x.value,a.textContent=W.file.storagePath,M(`已保存 ${W.file.relativePath}`),y(V,W.file.relativePath),O&&await O(),A="preview",H()}catch(W){M(`保存文档失败：${W.message}`)}finally{D.disabled=!1}},I=async P=>{try{if(V=P.taskId,m=P.taskTitle,E=!!P.readOnly,O=P.onSaved,w=null,n.textContent=`工单 #${P.taskId} 文档工作台 · ${P.taskTitle}`,u.checked=!!P.defaultMarkAsPlan,h.checked=!!P.defaultMarkAsWalkthrough,y(P.taskId,P.relativePath),P.relativePath){i.value=P.relativePath,a.textContent="加载中...",C.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',ze("docViewerModal");try{let W=await e.readTaskTextFile(P.taskId,P.relativePath);if(!W?.file)throw new Error("文档元数据缺失");w=W.file,F=!1,i.value=W.file.relativePath,a.textContent=W.file.storagePath,x.value=W.content??"",z=W.file.relativePath,U=W.content??"",u.checked=P.defaultMarkAsPlan||W.file.role==="plan",h.checked=P.defaultMarkAsWalkthrough||W.file.role==="walkthrough",A=E?"preview":P.mode||"preview"}catch(W){!E&&P.mode==="edit"?(F=!0,x.value=P.initialTemplate==="walkthrough"?Hs:P.initialTemplate==="plan"?ro:"",z=i.value.trim(),U=x.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",A="edit"):(C.innerHTML=`<div class="banner banner-err">读取文档失败：${s(W.message)}</div>`,A="preview")}}else F=!0,i.value=P.initialTemplate==="walkthrough"?"walkthrough.md":P.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=P.initialTemplate==="walkthrough"?Hs:P.initialTemplate==="plan"?ro:`# 文档标题

`,z=i.value.trim(),U=x.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",A=E?"preview":"edit",ze("docViewerModal");H()}catch(W){M(`打开文档失败：${W.message}`)}},q=()=>{We("docViewerModal")};return Je({id:"docViewerModal",onClose:q,hasUnsavedChanges:_,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),o&&(o.onchange=()=>{let P=o.value;if(!(!P||!V)){if(_()){M("当前文档有未保存修改，请先保存后再切换文件"),o.value=w?.relativePath||"";return}I({taskId:V,taskTitle:m,relativePath:P,mode:"preview",readOnly:E,onSaved:O})}}),r.onclick=()=>{A="preview",H()},c.onclick=()=>{E||(A="edit",H())},d.onclick=()=>{x.value.trim()&&!x.value.includes("## 一、核心结论")?b(`

${Hs}`):x.value.trim()||(x.value=Hs),h.checked=!0,i.value.trim()||(i.value="walkthrough.md")},l.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let P=p.files?Array.from(p.files):[];P.length>0&&T(P)},Sn(x,P=>{T(P)}),x.addEventListener("paste",P=>{let W=qn(P.clipboardData);W.length>0&&(P.preventDefault(),T(W))}),x.addEventListener("keydown",P=>{(P.ctrlKey||P.metaKey)&&P.key.toLowerCase()==="s"&&(P.preventDefault(),!E&&A==="edit"&&L())}),D.onclick=()=>{L()},$.onclick=()=>{let P=w?.storagePath||i.value.trim();P&&bt(P,"已复制文档路径")},k.onclick=()=>{let P=w?.relativePath||i.value.trim();!P||!V||e.downloadTaskFile(V,P).catch(W=>M(`下载失败：${W.message}`))},K.onclick=q,{openDocument:I,close:q}}var lo=null;function co(){lo===null&&(lo=window.setInterval(Ln,1e3))}function Ln(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",c=Number(t.dataset.liveEstMs||0);if(c>0){let d=c/1e3,l=Math.max(0,d-i);i>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${ft(i)} · 高于平时(~${ft(d)})${r}`):l>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${ft(i)} · 约剩 ${ft(l)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${ft(i)} · 即将完成${r}`)}else t.textContent=`${o}${ft(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let c=Math.min(.95,Math.max(.08,(e-r)/a)),d=Math.min(97,Math.max(4,Math.round(i+o*c)));t.style.width=`${d}%`})}function uo(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),c=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),l=document.getElementById("logAutoRefreshCb"),p=document.getElementById("logRefreshLiveBtn"),u=document.getElementById("logLiveMeta"),h=document.getElementById("logLiveList"),g=document.getElementById("logFileKindSelect"),C=document.getElementById("logFileSelect"),B=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),D=document.getElementById("logCopyPathBtn"),$=document.getElementById("logFileMeta"),k=document.getElementById("logFileContent"),K=document.getElementById("closeLogViewerBtn"),V="live",m=null,w=[],A="",E=()=>{m!==null&&(window.clearInterval(m),m=null)},F=()=>{E(),!t.classList.contains("hidden")&&V==="live"&&l.checked&&(m=window.setInterval(()=>{O()},3e3))},z=b=>{V=b,n.classList.toggle("active",b==="live"),a.classList.toggle("active",b==="files"),i.classList.toggle("hidden",b!=="live"),o.classList.toggle("hidden",b!=="files"),F()},U=b=>{if(b.length===0){h.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let T=[...b].reverse();h.innerHTML=T.map(L=>{let I=(L.level||"Information").toLowerCase(),q=I==="error"||I==="critical"?"log-lvl-err":I==="warning"?"log-lvl-warn":I==="debug"||I==="trace"?"log-lvl-dbg":"log-lvl-inf",P=(L.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${q}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Ze(L.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(L.level)}</span>
            <span class="mono text-muted" title="${s(L.category)}">${s(P)}</span>
            ${L.taskId?`<span class="tag tag-parent">#${L.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(L.message)}</div>
          ${L.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(L.exception)}</pre></details>`:""}
        </div>
      `}).join("")},O=async()=>{try{let b=c.value.trim().replace(/^#/,""),T=b&&/^\d+$/.test(b)?Number(b):void 0,L=await e.queryLogs({level:r.value||void 0,search:d.value.trim()||void 0,taskId:T,limit:300});u.textContent=`共 ${L.count} 条 · 服务端日志目录：${L.logsDirectory}`,U(L.entries||[])}catch(b){u.textContent=`读取日志失败：${b.message}`}},_=async(b,T)=>{try{let L=g.value||"all",I=await e.listLogFiles(L);if(w=I.files||[],w.length===0){C.innerHTML='<option value="">（暂无日志文件）</option>',$.textContent=`服务端目录：${I.logsDirectory} · 测试日志目录：${I.testLogsDirectory}`,k.textContent="暂无可查看的日志文件。";return}if(C.innerHTML=w.map(q=>{let P=(q.sizeBytes/1024).toFixed(1),W=q.kind==="test"?"[测试]":"[服务]",R=`${q.kind}::${q.fileName}`;return`<option value="${s(R)}">${s(W)} ${s(q.fileName)} (${P} KB)</option>`}).join(""),b&&T){let q=`${b}::${T}`,P=w.find(W=>`${W.kind}::${W.fileName}`.toLowerCase()===q.toLowerCase());P&&(C.value=`${P.kind}::${P.fileName}`)}await y()}catch(L){$.textContent=`加载日志文件列表失败：${L.message}`}},y=async()=>{let b=C.value;if(!b||!b.includes("::"))return;let[T,L]=b.split("::"),I=Number(B.value)||400;k.textContent="正在读取日志...";try{let q=await e.readLogFileTail(T==="test"?"test":"server",L,I);A=q.file.fullPath,$.textContent=`${q.file.fullPath} · 共 ${q.totalLines} 行${q.truncated?`（仅展示最后 ${I} 行）`:""}`,k.textContent=q.content||"（日志文件为空）",k.scrollTop=k.scrollHeight}catch(q){k.textContent=`读取日志文件失败：${q.message}`}},f=async b=>{c.value=b?String(b):"",ze("logViewerModal"),z("live"),await O()},S=async(b,T)=>{g.value=b,ze("logViewerModal"),z("files"),await _(b,T)},H=()=>{E(),We("logViewerModal")};return Je({id:"logViewerModal",onClose:H}),n.onclick=()=>{z("live"),O()},a.onclick=()=>{z("files"),_()},r.onchange=()=>{O()},p.onclick=()=>{O()},l.onchange=F,d.addEventListener("keydown",b=>{b.key==="Enter"&&O()}),c.addEventListener("keydown",b=>{b.key==="Enter"&&O()}),g.onchange=()=>{_()},C.onchange=()=>{y()},B.onchange=()=>{y()},x.onclick=()=>{y()},D.onclick=()=>{A?bt(A,"已复制日志路径"):M("当前没有选中的日志文件")},K.onclick=H,{openLiveLogs:f,openLogFile:S,close:H}}function po(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),c=document.getElementById("maintModelList"),d=document.getElementById("maintModelForm"),l=document.getElementById("maintModelId"),p=document.getElementById("maintModelName"),u=document.getElementById("maintModelDesc"),h=document.getElementById("maintWorktreeList"),g=document.getElementById("scanWorktreesBtn"),C=document.getElementById("cleanAllWorktreesBtn"),B=document.getElementById("cleanDeleteBranches"),x=null,D=[],$=()=>{if(!x)return;let V=i.value||yt(x),m=x.adapters?.find(A=>A.name===V);if(o){let A=!!m?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!A)}let w=x.modelsByAdapter?.[V]||[];c.innerHTML=w.length>0?w.map(A=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(A.displayName)}</strong>
              <span class="tag mono">${s(A.modelId)}</span>
              <span class="tag">${s(A.source)}</span>
              ${A.description?`<span class="task-id">${s(A.description)}</span>`:""}
            </div>
            ${A.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(A.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',c.querySelectorAll("[data-del-model]").forEach(A=>{A.onclick=()=>{let E=A.dataset.delModel;(async()=>{try{await e.deleteModel(V,E),M(`已移除自定义模型 ${E}`),await t()}catch(F){M(`删除失败：${F.message}`)}})()}})},k=()=>{if(D.length===0){h.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}h.innerHTML=D.map((V,m)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(V.worktreePath)}</div>
          <div class="task-id">${s(V.branchName||"(无分支)")} · ${s(V.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${m}">清理</button>
      </div>
    `).join(""),h.querySelectorAll("[data-clean-idx]").forEach(V=>{V.onclick=()=>{let m=D[Number(V.dataset.cleanIdx)];m&&(async()=>{try{let w=await e.cleanupOrphanWorktrees([m.worktreePath],B.checked);M(`已清理 ${w.cleaned} 个工作树`),await K()}catch(w){M(`清理失败：${w.message}`)}})()}})},K=async()=>{h.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let V=await e.listOrphanWorktrees();D=Array.isArray(V)?V:[],k()}catch(V){h.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(V.message)}</div>`}};return Je({id:"maintModal",onClose:()=>We("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>We("maintModal"),i.onchange=$,o&&(o.onclick=()=>{let V=i.value||yt(x);V&&(o.disabled=!0,o.textContent="刷新中...",(async()=>{try{let m=await e.refreshAdapterModels(V);M(`已刷新 ${V} 模型列表（${(m.models||[]).length} 个）`),await t()}catch(m){M(`刷新模型失败：${m.message}`)}finally{o.disabled=!1,o.textContent="刷新模型"}})())}),r&&n&&(r.onclick=()=>{We("maintModal"),n()}),g.onclick=()=>{K()},C.onclick=()=>{(async()=>{try{let V=await e.cleanupOrphanWorktrees([],B.checked);M(`共清理 ${V.cleaned} 个残留工作树`),await K()}catch(V){M(`批量清理失败：${V.message}`)}})()},d.addEventListener("submit",V=>{V.preventDefault(),(async()=>{try{let m=i.value||yt(x);await e.saveModel(m,l.value.trim(),p.value.trim(),u.value.trim()),d.reset(),M("模型选项已保存"),await t()}catch(m){M(`保存失败：${m.message}`)}})()}),{open(V){x=V;let m=yt(V);i.innerHTML=(V.adapters||[]).map(w=>`<option value="${s(w.name)}" ${w.name===m?"selected":""}>${s(w.displayName||w.name)}</option>`).join(""),$(),ze("maintModal"),K()},refresh(V){x=V,a.classList.contains("hidden")||$()}}}var Gr=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],mn=null,zn=!1,fn=null,Kn=!1;function Qr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((r,c)=>r-c),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let i=[1,2,3,4,5,6,0],o={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return i.filter(r=>n.includes(r)).map(r=>o[r]).join("、")}function Yr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function At(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",o=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${i} · ${o}`);let r=Array.isArray(e?.presets)?e.presets:[],c=Array.isArray(e?.rules)?e.rules:[],d=Array.isArray(e?.recentEvents)?e.recentEvents:[],l=mn&&r.find(O=>O.id===mn)||null,p=fn&&c.find(O=>O.id===fn)||null,u=r.length>0?r.map(O=>{let _=e.activePresetId===O.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${_?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(O.name)}</strong>
                ${_?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${O.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(O.description)}</div>`:""}
              <div class="card-meta">${Yr(O)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(O.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(O.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(O.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',h=new Map(r.map(O=>[O.id,O])),g=c.length>0?c.map(O=>{let _=h.get(O.presetId),y=O.timeOfDay==="00:00"?"00:00 (午夜/24:00)":O.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${O.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(y)}</span>
                <span class="tag">${s(Qr(O.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(_?_.name:O.presetId)}</strong>
                ${O.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(O.name||"")}${O.lastTriggeredAtUtc?` · 上次触发：${Ze(O.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(O.id)}" data-next-enabled="${O.enabled?"0":"1"}">${O.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(O.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(O.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',C=d.length>0?d.slice(0,10).map(O=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${O.triggerSource==="schedule"?"tag-branch":""}">${O.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(O.presetName)}</strong>
            <span class="text-muted"> · ${s(O.summary)}</span>
            ${O.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(O.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Ze(O.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',B=l?.dispatchPaused===!0?"pause":l?.dispatchPaused===!1?"resume":"keep",x=l?.suspendActiveSessions===!0?"suspend":l?.suspendActiveSessions===!1?"resume":"keep",D=zn?`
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
  `:"",$=p?.daysOfWeek||[1,2,3,4,5],k=Kn?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${p?`编辑规则：${s(p.name||p.timeOfDay)}`:"新增定时规则"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>触发时间（本地时间，00:00 即午夜 24:00）*</span>
          <input id="perfRuleTime" type="time" value="${s(p?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>应用预设 *</span>
          <select id="perfRulePreset" required>
            ${r.map(O=>`<option value="${s(O.id)}" ${p?.presetId===O.id?"selected":""}>${s(O.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>规则名称（可选，留空自动使用预设名）</span>
        <input id="perfRuleName" type="text" value="${s(p?.name||"")}" placeholder="如：工作日晚上停止派发" />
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
          ${Gr.map(O=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${O.value}" ${$.includes(O.value)?"checked":""} />
              <span>${O.label}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <label class="checkbox-inline" style="margin-top:6px;">
        <input id="perfRuleNotify" type="checkbox" ${p?.notifyOnTrigger??!0?"checked":""} />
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
      ${D}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${r.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${g}
      ${k}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${C}
    </div>
  `;let K=n.querySelector("#perfPlanGlobalEnabled");K&&(K.onchange=()=>{t.onSetEnabled(K.checked).then(O=>{t.onShowToast(O.enabled?"已启用自动性能计划":"已暂停自动性能计划"),At(O,t)}).catch(O=>t.onShowToast(`切换失败：${O.message}`))});let V=n.querySelector("#perfApplyTemplateBtn");V&&(V.onclick=async()=>{try{let O=r.length>0||c.length>0,_=!1;if(O){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;_=!1}let y=await t.onApplyTemplate(_);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),At(y,t)}catch(O){t.onShowToast(`载入模板失败：${O.message}`)}});let m=n.querySelector("#perfAddPresetBtn");m&&(m.onclick=()=>{mn=null,zn=!0,At(e,t)});let w=n.querySelector("#perfCancelPresetFormBtn");w&&(w.onclick=()=>{mn=null,zn=!1,At(e,t)});let A=n.querySelector("#perfPresetForm");A&&(A.onsubmit=async O=>{O.preventDefault();let _=(n.querySelector("#perfPresetName")?.value||"").trim(),y=(n.querySelector("#perfPresetDesc")?.value||"").trim(),f=n.querySelector("#perfPresetDispatch")?.value||"keep",S=n.querySelector("#perfPresetSessions")?.value||"keep",H=(n.querySelector("#perfPresetCpu")?.value||"").trim(),b=(n.querySelector("#perfPresetCores")?.value||"").trim(),T=(n.querySelector("#perfPresetConc")?.value||"").trim(),L=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),I={id:mn||"",name:_,description:y,dispatchPaused:f==="pause"?!0:f==="resume"?!1:null,suspendActiveSessions:S==="suspend"?!0:S==="resume"?!1:null,maxCpuPerformancePercent:H!==""?Number(H):null,testMaxCpuCores:b!==""?Number(b):null,maxConcurrency:T!==""?Number(T):null,maxConcurrentTestRuns:L!==""?Number(L):null};try{let q=await t.onSavePreset(I);mn=null,zn=!1,t.onShowToast(`已保存性能预设「${_}」`),At(q,t)}catch(q){t.onShowToast(`保存预设失败：${q.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(O=>{O.onclick=async()=>{let _=O.dataset.presetId||"";O.disabled=!0;try{let y=await t.onApplyPreset(_,!1);t.onShowToast(y.record.succeeded?`已应用预设「${y.record.presetName}」：${y.record.summary}`:`预设「${y.record.presetName}」部分失败：${y.record.errorMessage||y.record.summary}`),At(y.snapshot,t)}catch(y){t.onShowToast(`应用预设失败：${y.message}`)}finally{O.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(O=>{O.onclick=()=>{mn=O.dataset.presetId||null,zn=!0,At(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(O=>{O.onclick=async()=>{try{let _=O.dataset.presetId||"",y=r.find(H=>H.id===_);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${y?.name||_}」吗？`,"删除",!0))return;let S=await t.onDeletePreset(_);mn===_&&(mn=null,zn=!1),t.onShowToast("已删除性能预设"),At(S,t)}catch(_){t.onShowToast(`删除失败：${_.message}`)}}});let E=n.querySelector("#perfAddRuleBtn");E&&(E.onclick=()=>{fn=null,Kn=!0,At(e,t)});let F=n.querySelector("#perfCancelRuleFormBtn");F&&(F.onclick=()=>{fn=null,Kn=!1,At(e,t)});let z=O=>{n.querySelectorAll(".perf-rule-day-cb").forEach(_=>{_.checked=O.includes(Number(_.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>z([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>z([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>z([0,6]));let U=n.querySelector("#perfRuleForm");U&&(U.onsubmit=async O=>{O.preventDefault();let _=(n.querySelector("#perfRuleTime")?.value||"").trim(),y=n.querySelector("#perfRulePreset")?.value||"",f=(n.querySelector("#perfRuleName")?.value||"").trim(),S=n.querySelector("#perfRuleNotify")?.checked??!0,H=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(b=>b.checked).map(b=>Number(b.value));try{let b=await t.onSaveRule({id:fn||"",name:f,enabled:p?.enabled??!0,presetId:y,daysOfWeek:H,timeOfDay:_,notifyOnTrigger:S});fn=null,Kn=!1,t.onShowToast("已保存定时计划规则"),At(b,t)}catch(b){t.onShowToast(`保存规则失败：${b.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(O=>{O.onclick=async()=>{let _=O.dataset.ruleId||"",y=O.dataset.nextEnabled==="1";try{let f=await t.onToggleRule(_,y);t.onShowToast(y?"已启用定时规则":"已停用定时规则"),At(f,t)}catch(f){t.onShowToast(`操作失败：${f.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(O=>{O.onclick=()=>{fn=O.dataset.ruleId||null,Kn=!0,At(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(O=>{O.onclick=async()=>{let _=O.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let f=await t.onDeleteRule(_);fn===_&&(fn=null,Kn=!1),t.onShowToast("已删除定时规则"),At(f,t)}catch(f){t.onShowToast(`删除失败：${f.message}`)}}})}function mo(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let c=o.name===t?1:0,d=r.name===t?1:0;if(c!==d)return d-c;let l=o.isAvailable?1:0,p=r.isAvailable?1:0;return l!==p?p-l:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,c=!!(t&&o.name===t),d=!!o.capabilities?.supportsLiveProbe,l=!!o.capabilities?.supportsDynamicModelSync,p=!!o.capabilities?.supportsConnectionConfig,u=o.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(o.transportKind)}</span>`:"",h=c?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",g=d||l||p?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${d?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(o.name)}" title="探活检查 ${s(r)} 连接状态">探活</button>`:""}
           ${l?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(o.name)}" title="刷新并同步 ${s(r)} 可用模型列表">刷新模型</button>`:""}
           ${p?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${s(r)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${o.isAvailable?"tag-hash":"tag-warn"}" title="${s(o.statusSummary)}">
              ${s(r)}: ${o.isAvailable?"就绪":"未连"}
            </span>
            ${h}
            ${u}
          </div>
          ${g}
        </div>
        ${o.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(o.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function fo(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function Jr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Xr(e){return`pwsh -File "${e}"`}function Zr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function go(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let c=e.offsetWidth||320,d=e.offsetHeight||0,p=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-c,u=Math.max(r,i-c-r),h=Math.max(r,Math.min(p,u));e.style.left=`${Math.round(h)}px`,e.style.right="auto";let g=a.bottom+6,C=g;if(d>0&&g+d>o-r&&a.top-d-6>=r)C=a.top-d-6;else{let B=d>0?Math.min(d,o-r*2):Math.min(200,o-r*2),x=Math.max(r,o-B-r);C=Math.max(r,Math.min(g,x))}e.style.top=`${Math.round(C)}px`}function ia(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],c=i?.running||[],d=i?.queued||[],l=i?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,p=o?c.find(k=>k.taskId===o.taskId&&k.kind==="MergeVerify"):void 0,u=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${Ms(o,void 0,p)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',h=r.length>0?r.map(k=>`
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
      `).join(""):"",g=c.length>0?c.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${k.taskId}</span> <strong>${s(k.taskTitle)}</strong></span>
          </div>
          ${is(k,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',C=d.length>0?d.map(k=>`
        <div class="queue-entry" data-pop-task="${k.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${k.queuePosition} 位</strong> <span class="task-key task-key-sm">#${k.taskId}</span> ${s(k.taskTitle)}</span>
            <span class="test-progress-meta">${k.estimatedRemainingMs?`约等 ~${rt(k.estimatedRemainingMs)}`:s(k.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",B=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",x=(i?.diagnostics||[]).filter(k=>k.severity==="Warning"||k.severity==="Error"),D=x.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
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
    ${D}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(o?1:0)+r.length}</span>
        </div>
        ${u}
        ${h?`<div class="text-muted" style="margin-top:4px;">等待顺位（${r.length}）</div>${h}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${c.length}/${l} · 队 ${d.length}</span>
        </div>
        ${g}
        ${C?`<div class="text-muted" style="margin-top:4px;">排队名单（${d.length}）</div>${C}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(k=>{k.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(k.dataset.popTask))}});let $=e.querySelector("#popUnlockMergeBtn");if($&&a?.mergeLockTaskId){let k=a.mergeLockTaskId;$.onclick=()=>{(async()=>await tt(`确定手动解除工单 #${k} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let k of["popOpenProfilerBtn","popBannerProfilerBtn"]){let K=e.querySelector(`#${k}`);K&&n.onOpenTestProfilerModal&&(K.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Ds(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,c=t.hasActiveRepository!==!1&&!!i,d=i?.maxConcurrency??8,l=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,p=Math.max(1,i?.totalLogicalProcessors??16),u=i?.testMaxCpuCores??0,h=u>0&&u<p?`${u}/${p}`:`不限(${p})`,g=(o||[]).find(S=>S.name==="antigravity"),C=e.dataset.antigravityConnectOpen==="1",B=Jr(t),x=Xr(B),D=Zr(B),$=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",k=mo(o,$,C),K=c&&i?`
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
          <span class="stepper-val">${h}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${c&&i?`${s(i.repositoryName)} (${s(i.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${K}
    ${ei(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${$?`<span class="text-muted" style="font-size:11px;">默认：${s($)}</span>`:""}
      </div>
      ${k}
      ${g?`
      <div id="resAntigravityForm" class="${C?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(D)}">复制对话指令</button>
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
  `;let V=e.querySelector("#resDecConc");V&&(V.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let m=e.querySelector("#resIncConc");m&&(m.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let w=e.querySelector("#resDecTest");w&&(w.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,l-1))});let A=e.querySelector("#resIncTest");A&&(A.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,l+1))});let E=e.querySelector("#resDecCores");E&&(E.onclick=()=>{if(p<=1)return;let S=u<=0||u>=p?p-1:Math.max(1,u-1);n.onUpdateRuntime(void 0,void 0,void 0,S)});let F=e.querySelector("#resIncCores");F&&(F.onclick=()=>{if(u<=0||u>=p)return;let S=u+1>=p?0:u+1;n.onUpdateRuntime(void 0,void 0,void 0,S)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(S=>{S.onclick=()=>{let H=S.dataset.presetId||"";!H||!n.onApplyPerformancePreset||(S.disabled=!0,n.onApplyPerformancePreset(H).finally(()=>{S.disabled=!1}))}});let z=e.querySelector("#resProbeAntigravityBtn");z&&(z.onclick=()=>{n.onProbeAntigravity&&(z.disabled=!0,z.textContent="检测中...",n.onProbeAntigravity().finally(()=>{z.disabled=!1,z.textContent="重连检测"}))});let U=e.querySelector("#resToggleConnectBtn"),O=e.querySelector("#resAntigravityForm");U&&O&&(U.onclick=()=>{let S=O.classList.contains("hidden");e.dataset.antigravityConnectOpen=S?"1":"0",O.classList.toggle("hidden",!S),U.textContent=S?"收起配置":"连接配置"});let _=e.querySelector("#resCopyChatPromptBtn");_&&(_.onclick=()=>{navigator.clipboard?.writeText(D).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${D}`)})});let y=e.querySelector("#resCopySyncCmdBtn");y&&(y.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${x}`)})});let f=e.querySelector("#resAgSubmitBtn");f&&(f.onclick=()=>{if(!n.onConnectAntigravity)return;let S=e.querySelector("#resAgAddress")?.value.trim()??"",H=e.querySelector("#resAgToken")?.value.trim()??"",b=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!S||!H){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}f.disabled=!0,f.textContent="连接中...",n.onConnectAntigravity({lsAddress:S,csrfToken:H,projectId:b||void 0}).then(T=>{T?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{f.disabled=!1,f.textContent="连接"})}),fo(e,n)}function ei(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var ho=!1,De=null;function fs(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Ws(e){if(!De)return;let t=De.resolve;De=null,We("pathPickerModal"),t(e)}async function en(e){if(!De)return;let t=fs();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await De.transport.browseFileSystem({path:e,mode:De.mode,includeHidden:De.includeHidden});if(!De)return;De.lastResult=n,De.currentPath=n.currentPath||"",De.mode==="directory"&&(De.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),da()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function da(){if(!De||!De.lastResult)return;let e=fs(),t=De.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!De.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${ye(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{en(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ye("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((o,r,c)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===c.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";en(r==="__roots__"?"__roots__":r)}});let a=De.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(De?.selectedPath&&De.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),c=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",d=o.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",l=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",p=o.isDirectory||De?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">选中</button>`:"",u=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${r?"is-selected":""}" data-pp-row="${s(o.fullPath)}" data-pp-dir="${o.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${o.isGitRepository?"is-git":""}">${ye(c,15)}</span>
              <span class="path-entry-name" title="${s(o.fullPath)}">${s(o.name)}</span>
              ${d}
            </div>
            <div class="path-entry-actions">
              ${l}
              ${u}
              ${p}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",c=o.dataset.ppDir==="1";o.onclick=()=>{De&&(c?en(r):(De.selectedPath=r,la(),da()))},o.ondblclick=()=>{De&&(!c||De.mode==="directory")&&Ws(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),De&&(De.selectedPath=o.dataset.ppSelect||"",la(),e.listEl.querySelectorAll("[data-pp-row]").forEach(c=>{let d=(c.dataset.ppRow||"").toLowerCase()===De?.selectedPath.toLowerCase();c.classList.toggle("is-selected",d)}))}})),la()}function la(){if(!De)return;let e=fs(),t=De.selectedPath||De.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function ti(){if(ho)return;ho=!0;let e=fs();Je({id:"pathPickerModal",onClose:()=>{if(De){let n=De.resolve;De=null,n(null)}}}),e.closeBtn.onclick=()=>Ws(null),e.cancelBtn.onclick=()=>Ws(null),e.confirmBtn.onclick=()=>{let n=De?.selectedPath||De?.currentPath||"";n&&Ws(n)},e.goBtn.onclick=()=>{en(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),en(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{De?.lastResult&&en(De.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{en("__roots__")},e.refreshBtn.onclick=()=>{De&&en(De.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{De&&(De.includeHidden=e.hiddenCb.checked,en(De.currentPath||"__roots__"))},e.filterInput.oninput=()=>{De&&(De.filterText=e.filterInput.value,da())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!De||!De.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){M("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await De.transport.createDirectory(De.currentPath,n);e.newFolderWrap.classList.add("hidden"),M(`已创建目录：${a.name}`),await en(a.fullPath)}catch(a){M(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function ni(e,t={}){ti(),De&&(De.resolve(null),De=null);let n=fs();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{De={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},ze("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),en(t.initialPath?.trim()||void 0)})}function gs(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"浏览并选择路径",o.innerHTML=`${ye("folder",13)}<span>选择路径</span>`,o.onclick=()=>{ni(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function si(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function vo(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function yo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function Fs(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(r=>{let c=!!(i&&r.id===i),d=r.exists?r.loadError?'<span class="tag tag-warn">加载异常</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${r.runningTaskCount}${r.mergeQueuedCount>0?` · 合并 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${c?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${c?"✓ ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">· ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${vo(r.vcsKind)}
              ${yo(r)}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let c=r.dataset.switchRepo||"";if(!c||c===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(c).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function bo(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",c=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${r==="auto"?" selected":""}>自动选择可用运行环境${c?`（当前：${s(c)}）`:""}</option>`,...i.map(x=>{let D=x.displayName||x.name,$=x.isAvailable?"就绪":"未连";return`<option value="${s(x.name)}"${r===x.name?" selected":""}>${s(D)} (${$})</option>`})].join(""),l=i.map(x=>`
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
  `,gs(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),gs(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let p=e.querySelector("#emptyAddRepoForm");p.onsubmit=x=>{x.preventDefault();let D=e.querySelector("#emptyAddRepoBtn"),$=e.querySelector("#emptyAddRepoPath").value.trim(),k=e.querySelector("#emptyAddRepoName").value.trim(),K=e.querySelector("#emptyAddRepoBranch").value.trim(),V=e.querySelector("#emptyAddInitGit").checked;$&&(D.disabled=!0,D.textContent="添加中...",n.addOrCreateRepository({path:$,name:k||void 0,baseBranch:K||void 0,createDirectory:!1,initializeGit:V,createInitialCommit:!0,activate:!0}).then(async m=>{M(`已添加仓库：${m.repository.name}`),await a.onRepositoryChanged()}).catch(m=>{M(`添加仓库失败：${m.message}`)}).finally(()=>{D.disabled=!1,D.textContent="添加并进入看板"}))};let u=e.querySelector("#emptyCreateRepoForm");u.onsubmit=x=>{x.preventDefault();let D=e.querySelector("#emptyCreateRepoBtn"),$=e.querySelector("#emptyCreateRepoPath").value.trim(),k=e.querySelector("#emptyCreateRepoName").value.trim(),K=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",V=e.querySelector("#emptyCreateInitCommit").checked;$&&(D.disabled=!0,D.textContent="创建中...",n.addOrCreateRepository({path:$,name:k||void 0,baseBranch:K,createDirectory:!0,initializeGit:!0,createInitialCommit:V,activate:!0}).then(async m=>{M(`已新建并切换到仓库：${m.repository.name}`),await a.onRepositoryChanged()}).catch(m=>{M(`新建仓库失败：${m.message}`)}).finally(()=>{D.disabled=!1,D.textContent="新建并进入看板"}))};let h=e.querySelector("#emptyUserPrefForm"),g=e.querySelector("#emptyPrefAdapter"),C=e.querySelector("#emptyPrefModelHost"),B=qt(C,{transport:n,boardState:t,adapterName:g.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});g.onchange=()=>{B.setState({adapterName:g.value})},h.onsubmit=x=>{x.preventDefault();let D=g.value,$=B.getValue();n.updateUserConfig({defaultAdapter:D,defaultModel:$}).then(async()=>{M("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(k=>{M(`保存失败：${k.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function wo(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",c=null,d=[],l=null,p=null,u=[],h=()=>{for(let $ of u)$.destroy();u=[]},g=()=>{h(),We("repoManagerModal")};Je({id:"repoManagerModal",onClose:g}),document.getElementById("closeRepoManagerBtn").onclick=g,i.onclick=()=>{r="repos";try{B()}catch($){M(`渲染仓库配置面板失败：${$.message}`)}},o.onclick=()=>{r="user";try{B()}catch($){M(`渲染仓库配置面板失败：${$.message}`)}};async function C($){c=$;try{let k=await e.listRepositories();d=k.repositories||[],l=k.activeRepositoryId||null,p=k.userConfig||$?.userConfig||null}catch{d=$?.repositories||[],l=$?.activeRepositoryId||null,p=$?.userConfig||null}try{B()}catch(k){M(`渲染仓库配置面板失败：${k.message}`)}}function B(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?x():D()}function x(){h();let $=c?.adapters||[],k=d.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':d.map(m=>{let w=!!(l&&m.id===l),A=m.configuredDefaultAdapter||"",E=[`<option value=""${A?"":" selected"}>跟随用户默认${p?.effectiveDefaultAdapter?`（${s(p.effectiveDefaultAdapter)}）`:""}</option>`,...$.map(O=>{let _=O.displayName||O.name;return`<option value="${s(O.name)}"${A.toLowerCase()===O.name.toLowerCase()?" selected":""}>${s(_)}（${O.isAvailable?"就绪":"未连"}）</option>`})].join(""),F=!!(m.configuredDefaultAdapter||m.configuredDefaultModel),z=m.effectiveDefaultAdapter||p?.effectiveDefaultAdapter||"-",U=m.effectiveDefaultModel||p?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${w?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(m.name)}</strong>
                <span class="tag">${s(m.baseBranch||"main")}</span>
                ${vo(m.vcsKind)}
                ${yo(m)}
                ${F?`<span class="tag tag-plan" title="仓库级模型覆写：${s(z)} / ${s(U)}">仓级模型</span>`:""}
                ${w?'<span class="tag tag-hash">当前活跃</span>':""}
                ${m.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${m.loadError?`<span class="tag tag-warn" title="${s(m.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${m.activeTaskCount} · 运行 ${m.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(m.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(m.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(m.id)}">${E}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(m.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(m.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${F?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(m.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(z)}</code> / <code>${s(U)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(m.id)}" ${m.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(m.id)}" ${m.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${s(m.id)}">
                    <option value="Agent"${(m.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${m.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${m.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${s(m.id)}">
                    <option value="EnforceWhenDeclared"${(m.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${m.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${m.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${m.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${s(m.id)}">
                    <option value="Auto"${(m.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${m.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${m.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(m.id)}" ${m.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(m.id)}" value="${s((m.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(m.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${w?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(m.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(m.id)}" data-mgr-name="${s(m.name)}">移除</button>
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
    `;for(let m of d){let w=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(m.id)}"]`),A=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(m.id)}"]`),E=a.querySelector(`[data-mgr-save-model="${CSS.escape(m.id)}"]`),F=a.querySelector(`[data-mgr-reset-model="${CSS.escape(m.id)}"]`);if(!w||!A||!E)continue;let z=qt(A,{transport:e,boardState:c,adapterName:w.value||"auto",value:m.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});u.push(z),w.onchange=()=>{z.setState({adapterName:w.value||"auto"})},E.onclick=()=>{E.disabled=!0,E.textContent="保存中...",e.updateRepositorySettings(m.id,{defaultAdapter:w.value,defaultModel:z.getValue()}).then(async U=>{d=U.repositories||d;let O=U.syncedTaskCount??0,_=O>0?`（已同步更新 ${O} 个未开始工单）`:"";M(`已保存「${U.repository.name}」默认模型配置${_}`),await t.onUserConfigUpdated(),x()}).catch(U=>{M(`保存仓库模型配置失败：${U.message}`)}).finally(()=>{E.disabled=!1,E.textContent="保存模型"})},F&&(F.onclick=()=>{F.disabled=!0,e.updateRepositorySettings(m.id,{defaultAdapter:"",defaultModel:""}).then(async U=>{d=U.repositories||d;let O=U.syncedTaskCount??0,_=O>0?`（已同步更新 ${O} 个未开始工单）`:"";M(`已恢复「${U.repository.name}」跟随用户默认模型${_}`),await t.onUserConfigUpdated(),x()}).catch(U=>{M(`恢复默认失败：${U.message}`)}).finally(()=>{F.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(m=>{m.onchange=()=>{let w=m.dataset.mgrWtToggle||"";if(!w)return;let A=m.checked;m.disabled=!0,e.updateRepositorySettings(w,{requireWalkthrough:A}).then(async E=>{d=E.repositories||d,M(`已为仓库「${E.repository.name}」${A?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(E=>{m.checked=!A,M(`更新仓库 Walkthrough 开关失败：${E.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(m=>{m.onchange=()=>{let w=m.dataset.mgrAuditToggle||"";if(!w)return;let A=m.checked;m.disabled=!0,e.updateRepositorySettings(w,{requireParentAuditRound:A}).then(async E=>{d=E.repositories||d,M(`已为仓库「${E.repository.name}」${A?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(E=>{m.checked=!A,M(`更新父单独立审计开关失败：${E.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(m=>{let w=m.dataset.mgrReviewPolicy||"",A=m.value;m.dataset.prev=A,m.onchange=()=>{if(!w)return;let E=m.value,F=m.dataset.prev||"Agent";m.disabled=!0,e.updateRepositorySettings(w,{reviewPolicy:E}).then(async z=>{d=z.repositories||d,m.dataset.prev=E,M(`已将「${z.repository.name}」最低审阅策略设为 ${E}`),await t.onUserConfigUpdated()}).catch(z=>{m.value=F,M(`更新审阅策略失败：${z.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(m=>{let w=m.dataset.mgrScopeMode||"",A=m.value;m.dataset.prev=A,m.onchange=()=>{if(!w)return;let E=m.value,F=m.dataset.prev||"EnforceWhenDeclared";m.disabled=!0,e.updateRepositorySettings(w,{scopeEnforcement:E}).then(async z=>{d=z.repositories||d,m.dataset.prev=E,M(`已将「${z.repository.name}」范围校验模式设为 ${E}`),await t.onUserConfigUpdated()}).catch(z=>{m.value=F,M(`更新范围校验模式失败：${z.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(m=>{let w=m.dataset.mgrIsolationMode||"",A=m.value;m.dataset.prev=A,m.onchange=()=>{if(!w)return;let E=m.value,F=m.dataset.prev||"Auto";m.disabled=!0,e.updateRepositorySettings(w,{workspaceIsolationMode:E}).then(async z=>{d=z.repositories||d,m.dataset.prev=E,M(`已将「${z.repository.name}」隔离策略设为 ${E}`),await t.onUserConfigUpdated(),await C(c)}).catch(z=>{m.value=F,M(`更新隔离策略失败：${z.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(m=>{m.onchange=()=>{let w=m.dataset.mgrSelfExpand||"";if(!w)return;let A=m.checked;m.disabled=!0,e.updateRepositorySettings(w,{allowAgentSelfExpandScope:A}).then(async E=>{d=E.repositories||d,M(`已为「${E.repository.name}」${A?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(E=>{m.checked=!A,M(`更新自批扩范围开关失败：${E.message}`)}).finally(()=>{m.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(m=>{let w=m.dataset.mgrSaveScopes||"",A=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(w)}"]`),E=()=>{if(!w||!A)return;let F=si(A.value);m.disabled=!0,m.textContent="保存中...",e.updateRepositorySettings(w,{defaultAllowedScopes:F}).then(async z=>{d=z.repositories||d;let U=z.repository.defaultAllowedScopes||[];A.value=U.join(", "),M(U.length>0?`已保存「${z.repository.name}」默认允许范围（${U.length} 条）`:`已清空「${z.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(z=>{M(`保存默认范围失败：${z.message}`)}).finally(()=>{m.disabled=!1,m.textContent="保存范围"})};m.onclick=E,A&&(A.onkeydown=F=>{F.key==="Enter"&&(F.preventDefault(),E())})}),a.querySelectorAll("[data-mgr-switch]").forEach(m=>{m.onclick=()=>{let w=m.dataset.mgrSwitch||"";w&&(m.disabled=!0,e.switchRepository(w).then(async A=>{M(`已切换仓库：${A.repository.name}`),g(),await t.onRepositoryChanged()}).catch(A=>{M(`切换失败：${A.message}`),m.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(m=>{m.onclick=()=>{let w=m.dataset.mgrRemove||"",A=m.dataset.mgrName||w;w&&(async()=>{if(await tt(`确定将仓库「${A}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(w,!1),M(`已移除仓库登记：${A}`),await t.onRepositoryChanged(),await C(c)}catch(F){let z=F.message;if(z.includes("force=true"))try{if(!await tt(`${z}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(w,!0),M(`已强制移除仓库登记：${A}`),await t.onRepositoryChanged(),await C(c)}catch(U){M(`强制移除失败：${U.message}`)}else M(`移除失败：${z}`)}})()}});let K=a.querySelector("#mgrRepoPath");gs(K,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let V=a.querySelector("#mgrAddRepoForm");V.onsubmit=m=>{m.preventDefault();let w=a.querySelector("#mgrAddRepoSubmitBtn"),A=a.querySelector("#mgrRepoPath").value.trim(),E=a.querySelector("#mgrRepoName").value.trim(),F=a.querySelector("#mgrRepoBranch").value.trim(),z=a.querySelector("#mgrVcsKind")?.value||"Auto",U=a.querySelector("#mgrIsolationMode")?.value||"Auto",O=a.querySelector("#mgrCreateDir").checked,_=a.querySelector("#mgrInitGit").checked||O&&(z==="Auto"||z==="Git"),y=a.querySelector("#mgrInitCommit").checked;A&&(w.disabled=!0,w.textContent="处理中...",e.addOrCreateRepository({path:A,name:E||void 0,baseBranch:F||void 0,vcsKind:z,workspaceIsolationMode:U,createDirectory:O,initializeGit:_,createInitialCommit:y,activate:!0}).then(async f=>{M(`已登记并切换到仓库：${f.repository.name}`),g(),await t.onRepositoryChanged()}).catch(f=>{M(`登记仓库失败：${f.message}`)}).finally(()=>{w.disabled=!1,w.textContent="+ 登记并切换"}))}}function D(){h();let $=p,k=c?.adapters||[],K=$?.defaultAdapter||"auto",V=$?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"",m=[`<option value="auto"${K==="auto"?" selected":""}>自动选择可用运行环境${V?`（当前生效：${s(V)}）`:""}</option>`,...k.map(_=>{let y=_.displayName||_.name;return`<option value="${s(_.name)}"${K===_.name?" selected":""}>${s(y)}（${_.isAvailable?"就绪":"未连"}）</option>`})].join(""),w=_=>[`<option value=""${!_||_==="auto"?" selected":""}>跟随默认执行环境${V?`（${s(V)}）`:""}</option>`,...k.map(y=>{let f=y.displayName||y.name;return`<option value="${s(y.name)}"${_.toLowerCase()===y.name.toLowerCase()?" selected":""}>${s(f)}（${y.isAvailable?"就绪":"未连"}）</option>`})].join(""),A=On.map(_=>{let f=$?.modelTiers?.[_.key]?.adapterName||"";return`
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
              <select id="ucTierAdapter_${_.key}">${w(f)}</select>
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
            <select id="ucDefaultAdapter">${m}</select>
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
    `;let E=a.querySelector("#ucDefaultAdapter"),F=qt(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:c,adapterName:E.value,value:$?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});u.push(F);let z={};for(let _ of On){let y=a.querySelector(`#ucTierAdapter_${_.key}`),f=a.querySelector(`#ucTierModelHost_${_.key}`),S=$?.modelTiers?.[_.key],H=y.value||E.value||"auto",b=qt(f,{transport:e,boardState:c,adapterName:H,value:S?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${_.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});u.push(b),z[_.key]={adapterSelect:y,modelSelector:b},y.onchange=()=>{let L=y.value||E.value||"auto",I=L==="auto"?$?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"":L,q=c?.modelsByAdapter?.[I]||[],P=b.getValue(),W=!P||q.some(R=>R.modelId.toLowerCase()===P.toLowerCase());b.setState({adapterName:L,value:W?P:q[0]?.modelId||""})};let T=a.querySelector(`[data-clear-tier="${_.key}"]`);T&&(T.onclick=()=>{y.value="",b.setState({adapterName:E.value||"auto",value:""})})}E.onchange=()=>{F.setState({adapterName:E.value});for(let _ of On){let y=z[_.key];y.adapterSelect.value||y.modelSelector.setState({adapterName:E.value||"auto"})}};let U=a.querySelector("#ucDefaultWorktreeRoot");gs(U,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let O=a.querySelector("#userConfigForm");O.onsubmit=_=>{_.preventDefault();let y=a.querySelector("#ucSaveBtn"),f=E.value,S=F.getValue(),H=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),b=a.querySelector("#ucServerHost").value.trim(),T=Number(a.querySelector("#ucServerPort").value)||18490,L=a.querySelector("#ucUpdateFeedUrl").value,I={pro:{adapterName:z.pro.adapterSelect.value,model:z.pro.modelSelector.getValue()},flash:{adapterName:z.flash.adapterSelect.value,model:z.flash.modelSelector.getValue()},lite:{adapterName:z.lite.adapterSelect.value,model:z.lite.modelSelector.getValue()}};y.disabled=!0,e.updateUserConfig({defaultAdapter:f,defaultModel:S,modelTiers:I,defaultWorktreeRoot:H,serverHost:b,serverPort:T,updateFeedUrl:L.trim()}).then(async q=>{p=q,c&&(c.userConfig=q);let P=q.syncedTaskCount??0,W=P>0?`（已同步更新 ${P} 个未开始工单）`:"";M(`逐用户配置与模型档位已保存${W}`),await t.onUserConfigUpdated(),D()}).catch(q=>{M(`保存失败：${q.message}`)}).finally(()=>{y.disabled=!1})}}return{open($,k="repos"){r=k,ze("repoManagerModal"),C($)},close:g}}function ko(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),c=document.getElementById("scheduleFormTitle"),d=document.getElementById("schName"),l=document.getElementById("schKind"),p=document.getElementById("schIntervalWrap"),u=document.getElementById("schCronWrap"),h=document.getElementById("schIntervalMinutes"),g=document.getElementById("schCronExpr"),C=document.getElementById("schCronPreset"),B=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),D=document.getElementById("schTitleTemplate"),$=document.getElementById("schDesc"),k=document.getElementById("schPriority"),K=document.getElementById("schMode"),V=document.getElementById("schWorkflowWrap"),m=document.getElementById("schWorkflowId"),w=document.getElementById("schWorkflowMeta"),A=document.getElementById("schWorkflowInputsHost"),E=document.getElementById("schAutoMerge"),F=document.getElementById("schTierShortcutHost"),z=document.getElementById("schAdapter"),U=document.getElementById("schModelSelectorHost"),O=document.getElementById("schPreset"),_=document.getElementById("schTagPicker"),y=document.getElementById("schEnabled"),f=document.getElementById("schPublish"),S=null,H=null,b=new Set,T=null,L=[],I=[],q={},P=0,W=()=>{let Z=l.value==="Cron";p.classList.toggle("hidden",Z),u.classList.toggle("hidden",!Z)},R=async(Z,ge=!0)=>{try{let J=K.value==="Workflow";if(V.classList.toggle("hidden",!J),!J){w.textContent="",A.classList.add("hidden"),A.innerHTML="";return}let oe=++P;q=ge?{...q,..._t(A)}:{};let re=Z!==void 0?Z||"":m.value;re&&!Array.from(m.options).some(te=>te.value===re)&&(m.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(re)}">${s(re)}</option>`,m.value=re);try{L=await on(e,S?.activeRepositoryId)}catch{L=[]}if(oe!==P)return;m.innerHTML=an(L,re),m.value=re;let ue=L.find(te=>te.canonicalRef===re);if(w.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!re){I=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{I=await rn(e,re)}catch{I=[]}if(oe!==P)return;A.innerHTML=wn(I,q,!1,"sch")}catch{}},X=()=>{$n(F,S,{adapterName:z.value,model:T?.getValue()||""},{onSelectTier:(Z,ge)=>{if(z.value==="auto")ee("auto",Z);else if(ge.isConfigured){let J=(S?.adapters||[]).find(oe=>oe.name.toLowerCase()===ge.adapterName.toLowerCase());J&&(z.value=J.name),ee(z.value,ge.model)}else ee(z.value,Z),M(`${Z.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);X()},onOpenTierConfig:a})},ee=(Z,ge)=>{if(!S)return;let J=Z==="auto",oe=J?yt(S):Z,re=S.modelsByAdapter?.[oe]||[],ue=ge??(J?"flash":S.config.defaultModel||re[0]?.modelId||"pro");T?T.setState({boardState:S,adapterName:Z,value:ue,includeTierOptions:J}):T=qt(U,{transport:e,boardState:S,adapterName:Z,value:ue,allowEmpty:!1,includeTierOptions:J,allowCustom:!0,onChange:()=>X()}),X()},N=(Z,ge,J)=>{if(!S)return;let oe=yt(S),re=S.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(oe)}）</option>`,...re.map(xe=>`<option value="${s(xe.name)}">${s(xe.displayName||xe.name)} (${xe.isAvailable?"就绪":"未连"})</option>`)];Z&&Z!=="auto"&&!re.some(xe=>xe.name===Z)&&ue.push(`<option value="${s(Z)}">${s(Z)}</option>`),z.innerHTML=ue.join("");let te=Z||oe;z.value=te,ee(te,ge);let $e=[...new Set(["default",...S.config?.verifyPresets||[],"skip"])];O.innerHTML=$e.map(xe=>`<option value="${s(xe)}">${xe==="default"?"默认验证":xe==="skip"?"跳过验证":s(xe)}</option>`).join(""),O.value=J||"default";let ve=Zt(S.snapshot?.tags||[]);if(ve.length===0){_.innerHTML='<div class="empty-col">暂无标签</div>';return}_.innerHTML=ve.map(({tag:xe,depth:Ce})=>`
      <label class="picker-row" style="padding-left:${Ce*14+4}px;">
        <input type="checkbox" data-sch-tag="${xe.id}" ${b.has(xe.id)?"checked":""} />
        <span class="color-dot" style="background:${s(xe.color)};"></span>
        <span class="picker-text">${s(xe.name)}</span>
      </label>
    `).join(""),_.querySelectorAll("[data-sch-tag]").forEach(xe=>{xe.onchange=()=>{let Ce=Number(xe.dataset.schTag);xe.checked?b.add(Ce):b.delete(Ce)}})},G=()=>{H=null,b=new Set,c.textContent="新建定时任务",r.reset(),l.value="Interval",h.value="60",g.value="0 9 * * *",C.value="",B.value="",x.value="0",k.value="50",K.value="AutoImplement",m.innerHTML='<option value="">— 请选择工作流模板 —</option>',m.value="",I=[],q={},E.value=S?.config.autoMergeByDefault===!1?"false":"true",y.checked=!0,f.checked=!0,W(),R("",!1),N()},ne=Z=>{if(H=Z.id,b=new Set(Z.tagIds||[]),c.textContent=`编辑定时任务 #${Z.id}：${Z.name}`,d.value=Z.name,l.value=Z.scheduleKind,h.value=String(Z.intervalMinutes||60),g.value=Z.cronExpression||"0 9 * * *",C.value="",B.value=Z.precheckCommand||"",x.value=String(typeof Z.precheckTimeoutSeconds=="number"&&Z.precheckTimeoutSeconds>=0?Z.precheckTimeoutSeconds:0),D.value=Z.taskTitleTemplate,$.value=Z.taskDescription||"",k.value=String(Z.priority),!Array.from(K.options).some(J=>J.value===Z.executionMode)&&Z.executionMode){let J=document.createElement("option");J.value=Z.executionMode,J.textContent=Z.executionMode,J.hidden=!0,K.appendChild(J)}K.value=Z.executionMode||"AutoImplement";let ge=Z.workflowId||"";m.innerHTML=ge?`<option value="">— 请选择工作流模板 —</option><option value="${s(ge)}">${s(ge)}</option>`:'<option value="">— 请选择工作流模板 —</option>',m.value=ge,E.value=Z.autoMerge?"true":"false",y.checked=Z.enabled,f.checked=Z.publishImmediately,q=Z.workflowInputs?{...Z.workflowInputs}:{},W(),R(ge,!0),N(Z.adapterName,Z.model,Z.verifyPreset)},Y=Z=>{if(Z.scheduleKind==="Cron")return`Cron: ${Z.cronExpression||"-"}`;let ge=Z.intervalMinutes;return ge%1440===0?`每 ${ge/1440} 天`:ge%60===0?`每 ${ge/60} 小时`:`每 ${ge} 分钟`},ce=Z=>{let ge=!!(Z.precheckCommand&&Z.precheckCommand.trim()),J=Z.lastPrecheckOutcome&&Z.lastPrecheckOutcome!=="None";if(!ge&&!J&&(Z.healthySkipCount||0)<=0)return"";let oe=es(Z.lastPrecheckOutcome),re=Z.precheckTimeoutSeconds>0?`${Z.precheckTimeoutSeconds}s`:"不限时",ue=Z.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(Ze(Z.lastPrecheckAtUtc))}</span>`:"",te=ge?`<div class="schedule-precheck-cmd" title="${s(Z.precheckCommand)}">命令 (${re})：${s(Z.precheckCommand)}</div>`:"",$e=Z.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(Z.lastPrecheckSummary)}">${s(Z.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${oe.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${oe.tagClass}">${s(oe.label)}</span>
            <span class="tag">健康跳过 ${Z.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${te}
        ${$e}
      </div>
    `},he=()=>{if(!S)return;let Z=S.snapshot?.scheduledTasks||[];if(Z.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}o.innerHTML=Z.map(J=>{let oe=J.lastTaskStatus?Tt[J.lastTaskStatus]||J.lastTaskStatus:"已移除",re=!!(J.lastTaskId&&J.lastTaskStatus&&!["Done","Cancelled"].includes(J.lastTaskStatus)),ue=!!(J.precheckCommand&&J.precheckCommand.trim()),te=es(J.lastPrecheckOutcome),$e=J.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${J.lastTaskId}">上次工单 #${J.lastTaskId} [${s(oe)}]</button>`:'<span class="task-id">尚未触发建单</span>',ve=ce(J),xe=J.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(J.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${J.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${J.lastTaskId}">查看阻塞工单 #${J.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${J.id}">消除警告</button>
            </div>
          </div>
        `:"",Ce=ue||J.lastPrecheckOutcome&&J.lastPrecheckOutcome!=="None"?`<span class="tag ${te.tagClass}">${s(te.label)}</span>`:"",je=ue||(J.healthySkipCount||0)>0?` · 健康跳过 ${J.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${J.hasOverlapWarning||J.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(J.name)}</strong>
              <span class="tag ${J.enabled?"tag-hash":""}">${J.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(Y(J))}</span>
              ${J.executionMode==="Workflow"||J.workflowId?`<span class="tag tag-wf">WF:${s(sn(J.workflowId)||"Workflow")}</span>`:""}
              ${Ce}
              ${!ue&&re?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${J.id} · 建单 ${J.triggerCount} 次${je}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(J.taskTitleTemplate)} · ${s(J.model)} · P${J.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${J.enabled?s(Ze(J.nextRunAtUtc)):"已停用"}</strong>
            ${J.lastTriggeredAtUtc?` · 上次建单：${s(Ze(J.lastTriggeredAtUtc))}`:""}
          </div>
          ${ve}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${$e}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${J.id}" data-next-enabled="${J.enabled?"false":"true"}">${J.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${J.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${J.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${J.id}">删除</button>
            </div>
          </div>
          ${xe}
        </div>
      `}).join("");let ge=new Map(Z.map(J=>[J.id,J]));o.querySelectorAll("[data-jump-sch-task]").forEach(J=>{J.onclick=()=>{We("scheduleModal"),n(Number(J.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(J=>{J.onclick=()=>{let oe=Number(J.dataset.toggleSch),re=J.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(oe,re),M(re?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){M(`切换失败：${ue.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(J=>{J.onclick=()=>{let oe=Number(J.dataset.triggerSch),re=J.textContent||"立即触发";J.disabled=!0,J.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(oe);M(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){M(`触发失败：${ue.message}`)}finally{J.disabled=!1,J.textContent=re}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(J=>{J.onclick=()=>{let oe=Number(J.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(oe),M("警告标识已消除"),await t()}catch(re){M(`消除失败：${re.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(J=>{J.onclick=()=>{let oe=ge.get(Number(J.dataset.editSch));oe&&ne(oe)}}),o.querySelectorAll("[data-del-sch]").forEach(J=>{J.onclick=()=>{let oe=Number(J.dataset.delSch);(async()=>{try{await e.deleteSchedule(oe),M("定时任务已删除"),H===oe&&G(),await t()}catch(re){M(`删除失败：${re.message}`)}})()}})};l.onchange=W,K.onchange=()=>{R(void 0,!0)},m.onchange=()=>{q={},R(m.value,!1)},z.onchange=()=>{let Z=z.value,ge=T?.getValue()||"",J=Z==="auto"?yt(S):Z,oe=S?.modelsByAdapter?.[J]||[],re=Z==="auto"||oe.some(ue=>ue.modelId.toLowerCase()===ge.toLowerCase());ee(Z,re?ge:oe[0]?.modelId||ge)},C.onchange=()=>{C.value&&(g.value=C.value)};let fe=()=>{T?.destroy(),T=null,We("scheduleModal")};return Je({id:"scheduleModal",onClose:fe}),document.getElementById("closeScheduleModalBtn").onclick=fe,document.getElementById("resetScheduleFormBtn").onclick=()=>G(),r.addEventListener("submit",Z=>{Z.preventDefault(),(async()=>{try{if(K.value==="Workflow"&&!m.value){M("选择工作流编排模式时请选择工作流模板");return}let ge;if(K.value==="Workflow"&&m.value){let te={...q,..._t(A)};for(let $e of I)if($e.required&&!(te[$e.name]??"").trim()){M(`请填写工作流必填参数：${$e.name}`);return}ge=kn(te)}let J=B.value.trim(),oe=Number(x.value),re=Number.isFinite(oe)&&x.value.trim()!==""?Math.max(0,Math.round(oe)):0,ue={name:d.value.trim(),enabled:y.checked,scheduleKind:l.value,intervalMinutes:Number(h.value)||60,cronExpression:l.value==="Cron"?g.value.trim():null,taskTitleTemplate:D.value.trim(),taskDescription:$.value.trim(),priority:Number(k.value)||50,executionMode:K.value,workflowId:K.value==="Workflow"?m.value:null,clearWorkflowId:H!==null&&K.value!=="Workflow",...K.value==="Workflow"&&ge?{workflowInputs:ge}:{},clearWorkflowInputs:H!==null&&(K.value!=="Workflow"||!ge),autoMerge:E.value==="true",adapterName:z.value,model:T?.getValue()||"pro",verifyPreset:O.value,tagIds:[...b],publishImmediately:f.checked,precheckCommand:J||null,clearPrecheckCommand:H!==null&&!J,precheckTimeoutSeconds:re};H!==null?(await e.updateSchedule(H,ue),M("定时任务已更新")):(await e.createSchedule(ue),M("定时任务已创建")),G(),await t()}catch(ge){M(`保存定时任务失败：${ge.message}`)}})()}),{open(Z){S=Z,G(),he(),ze("scheduleModal",{focusSelector:"#schName"})},refresh(Z){S=Z,i.classList.contains("hidden")||(T?.setState({boardState:Z}),X(),he())}}}function ai(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function $o(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),c=document.getElementById("wfLocalLaunchWrap"),d=document.getElementById("wfLocalLaunchForm"),l=document.getElementById("wfLocalLaunchWfId"),p=document.getElementById("wfLocalLaunchMeta"),u=document.getElementById("wfLocalLaunchInputsHost"),h=document.getElementById("wfLocalLaunchSubmitBtn"),g=document.getElementById("wfLocalRunList"),C=document.getElementById("wfLocalDetailHost"),B=[],x=null,D=null,$=new Map,k=new Map,K=new Map,V=new Map,m=[],w=[],A=0,E=null,F="graph",z=()=>{E&&(E.destroy(),E=null)},U=(L,I)=>`${L}:${I?.run?.currentExecutionId||I?.run?.currentStepId||""}`,O=L=>{let I=`${L}:`;for(let q of[...$.keys()])(q===L||q.startsWith(I))&&$.delete(q);for(let q of[...k.keys()])(q===L||q.startsWith(I))&&k.delete(q)},_=L=>{let I=L.filter(P=>!P.isTerminal).length,q=L.filter(P=>P.waitingApproval||P.status==="WaitingApproval").length;t.onCountsChanged?.(I,q)},y=async L=>{let I=++A,q=L!==void 0?L:l.value;try{m=await on(e,null)}catch{m=[]}if(I!==A)return;let P=m.filter(R=>(!R.kind||R.kind==="Workflow")&&!R.hasCommandVerify);l.innerHTML=an(P,q,"— 选择可轻量运行的工作流 —"),l.value=q;let W=P.find(R=>R.canonicalRef===q);if(p.textContent=W?.description||"",!q){w=[],u.innerHTML="",u.classList.add("hidden");return}u.classList.remove("hidden"),u.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{w=await rn(e,q)}catch{w=[]}I===A&&(u.innerHTML=ai(w))},f=()=>{let L=o.checked?B.filter(I=>!I.isTerminal):B;if(L.length===0){g.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}g.innerHTML=L.map(I=>{let q=na(I.status),P=x===I.runId,W=I.waitingApproval||I.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${P?"is-selected":""}${W?" is-approval-item":""}" data-local-run="${s(I.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(I.workflowName||sn(I.workflowId))}</strong>
            <span class="tag ${q.cls}">${s(q.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(I.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${I.totalStepsExecuted}</span>
            ${I.currentStepId?`<span class="tag tag-plan">当前: ${s(I.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(Ze(I.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),g.querySelectorAll("[data-local-run]").forEach(I=>{I.onclick=()=>{let q=I.dataset.localRun;q&&H(q)}})},S=()=>{let L=document.getElementById("wfLocalApprovalNote");if(L&&x&&K.set(x,L.value),!D?.run){C.dataset.wfLocalSig!=="__empty__"&&(z(),C.dataset.wfLocalSig="__empty__",C.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:I,currentPrompt:q}=D,P=Array.isArray(D.executions)?D.executions:[],W=I.waitingApproval||I.status==="WaitingApproval",R=U(I.runId,D),X=D.pendingApproval||$.get(R)||null,ee=k.get(R),N=V.get(I.workflowId),G=na(I.status),ne=D.maxTotalSteps||N?.preview?.maxTotalSteps||50,Y=JSON.stringify({runId:I.runId,status:I.status,isTerminal:I.isTerminal,waitingApproval:W,currentStepId:I.currentStepId,currentExecutionId:I.currentExecutionId,totalStepsExecuted:I.totalStepsExecuted,maxSteps:ne,lastError:I.lastError,outcomeSummary:I.outcomeSummary,execLen:P.length,lastExecStatus:P[P.length-1]?.status,lastExecEnded:P[P.length-1]?.endedAtUtc,loopDomains:I.loopDomainIterations,hasPreview:!!N?.preview?.nodes?.length,approvalStep:X?.stepId,approvalNonce:X?.approvalNonce||"",requireNoteOnReject:!!X?.requireNoteOnReject,approvalErr:ee,promptStep:q?.stepId,promptText:q?.fullPrompt||q?.prompt||"",viewMode:F});if(C.dataset.wfLocalSig===Y)return;z(),C.dataset.wfLocalSig=Y;let ce="";if(W){let te=X?.approvalNonce||"",$e=X?.prompt||q?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",ve=K.get(I.runId)||"";ce=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(X?.stepId||I.currentStepId||"approval")})</span>
            ${X?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s($e)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${X?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(ve)}</textarea>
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
      `}let he=new Map(P.map(te=>[te.stepId,te])),fe=N?.preview?.nodes?.length?N.preview.nodes.map(te=>({id:te.id,label:te.label||te.id,kind:te.kind})):P.reduce((te,$e)=>(te.some(ve=>ve.id===$e.stepId)||te.push({id:$e.stepId,label:$e.stepId,kind:$e.stepKind}),te),[]),Z=fe.length>0?`<div class="wf-progress-strip">${fe.map((te,$e)=>{let ve=he.get(te.id),xe=I.currentStepId===te.id,Ce=ve?.status||"Pending";xe&&W?Ce="WaitingApproval":xe&&I.status==="Running"&&(!ve||ve.status==="Pending")&&(Ce="Running");let je=sa(Ce),Ve=ve&&(ve.globalAttempt>1||ve.loopIteration>0)?`<span class="wf-step-iter">#${ve.globalAttempt}${ve.loopIteration>0?`/L${ve.loopIteration}`:""}</span>`:"";return`
            ${$e>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${je.cls}${xe?" is-current":""}">
              <span>${je.icon}</span>
              <span class="wf-step-name">${s(te.label)}</span>
              <span class="wf-step-kind">${s(te.kind)}</span>
              ${Ve}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',J=Object.entries(I.loopDomainIterations||{}).map(([te,$e])=>`<span class="tag tag-wf">🔁 ${s(te)}: ${$e}</span>`).join(" "),oe=P.slice(-15).reverse().map(te=>{let $e=sa(te.status),ve=te.error||te.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${$e.cls}">${$e.icon} ${s(te.stepId)}</span>
          <span class="tag">${s(te.stepKind)}</span>
          <span class="tag">${te.loopIteration>0?`循环#${te.loopIteration}`:`第${te.globalAttempt}次`}</span>
          ${te.verdict?`<span class="tag">结论:${s(te.verdict)}</span>`:""}
          ${te.nextStepId?`<span class="tag">→ ${s(te.nextStepId)}</span>`:""}
          ${ve?`<div class="wf-exec-note">${s(ve)}</div>`:""}
        </div>
      `}).join(""),re=!!N?.preview?.nodes?.length,ue=re&&F==="graph";if(C.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(I.workflowName||I.workflowId)}</strong>
            <span class="tag ${G.cls}">${s(G.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(I.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(I.workflowId)}</code> · 步数 ${I.totalStepsExecuted}/${ne}
            ${I.storageDirPath?` · 存储: <code class="mono">${s(I.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${I.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${I.lastError?`<div class="banner banner-err">${s(I.lastError)}</div>`:""}
      ${I.outcomeSummary?`<div class="banner banner-info">${s(I.outcomeSummary)}</div>`:""}
      ${ce}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${J||'<span class="text-faint">无循环迭代</span>'}</div>
            ${re?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${ue?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${ue?'<div id="wfLocalGraphHost"></div>':Z}
      </div>

      ${q&&!I.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${s(q.stepId||"")})</h3>
            ${q.effectiveSessionMode?`<span class="tag">${s(q.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${s(q.fullPrompt||q.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${P.length})</h3>
        </div>
        <div class="wf-exec-list">${oe||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{F=F==="graph"?"strip":"graph",delete C.dataset.wfLocalSig,S()}),ue&&N?.preview){let te=document.getElementById("wfLocalGraphHost");te&&(E=_n(te,{mode:"runtime",direction:"LR",readOnly:!0}),E.render(En(N.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:I,executions:P,currentPrompt:q,isApprovalWait:W}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{bt(I.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{T(),t.onOpenLibrary?.(I.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await tt(`确定取消轻量流程 ${I.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(I.runId,"用户在轻量流程面板取消运行"),M(`已取消 ${I.runId}`),await b(I.runId)}catch($e){M(`取消失败：${$e.message}`)}})()}),W){let te=document.getElementById("wfLocalApprovalNote");te&&(te.oninput=()=>K.set(I.runId,te.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{O(I.runId),delete C.dataset.wfLocalSig,H(I.runId)});let $e=async ve=>{try{let xe=D?.pendingApproval||$.get(U(I.runId,D)),Ce=xe?.approvalNonce;if(!Ce){M("尚未获取到审批凭证 (approvalNonce)");return}let je=document.getElementById("wfLocalApprovalNote"),Ve=je?.value.trim()||void 0;if(!ve&&xe?.requireNoteOnReject&&!Ve){M("该审批步骤要求驳回时必须填写原因说明"),je?.focus();return}await e.resolveWorkflowApproval(I.runId,{approved:ve,approvalNonce:Ce,note:Ve}),K.delete(I.runId),O(I.runId),delete C.dataset.wfLocalSig,M(ve?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await b(I.runId)}catch(xe){M(`审批失败：${xe.message}`),O(I.runId),delete C.dataset.wfLocalSig,await H(I.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{$e(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{$e(!1)})}},H=async L=>{try{x=L,f();let I=await e.getWorkflowRun(L);if(x!==L)return;if(!I?.run)throw new Error("工作流运行详情数据不完整");D=I;let q=I.run.waitingApproval||I.run.status==="WaitingApproval",P=U(L,I);if(!q)O(L);else if(I.pendingApproval?.approvalNonce)$.set(P,I.pendingApproval),k.delete(P);else if(!$.get(P)?.approvalNonce)try{let W=await e.getWorkflowApproval(L);x===L&&($.set(P,W),k.delete(P))}catch(W){k.set(P,W.message)}if(I.run.workflowId&&!V.has(I.run.workflowId))try{let W=await e.validateWorkflow(I.run.workflowId);V.set(I.run.workflowId,W)}catch{}x===L&&S()}catch(I){z(),delete C.dataset.wfLocalSig,C.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(I.message)}</div>`}},b=async L=>{try{B=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],_(B),f();let q=L||(x&&B.some(P=>P.runId===x)?x:null)||B.find(P=>!P.isTerminal)?.runId||B[0]?.runId||null;q?await H(q):(x=null,D=null,S())}catch(I){g.innerHTML=`<div class="banner banner-err">${s(I.message)}</div>`}},T=()=>{z(),We("sessionLocalModal")};return Je({id:"sessionLocalModal",onClose:T}),a.onclick=T,i.onclick=()=>{b()},o.onchange=f,r.onclick=()=>{let L=c.classList.contains("hidden");c.classList.toggle("hidden",!L),L&&y()},l.onchange=()=>{y(l.value)},d.addEventListener("submit",L=>{L.preventDefault(),(async()=>{let I=l.value;if(!I){M("请选择要启动的工作流模板");return}let q=_t(u);for(let P of w)if(P.required&&!(q[P.name]??"").trim()){M(`请填写必填参数：${P.name}`);return}h.disabled=!0,h.textContent="启动中…";try{let W=(await e.startSessionLocalWorkflow({workflowId:I,inputs:Object.keys(q).length>0?q:void 0})).run?.runId;c.classList.add("hidden"),M(W?`已启动轻量流程 ${W}`:"已启动轻量流程"),await b(W)}catch(P){M(`启动失败：${P.message}`)}finally{h.disabled=!1,h.textContent="启动 wfl_* 运行"}})()}),{async open(L){ze("sessionLocalModal");try{L?(c.classList.remove("hidden"),await y(L)):c.classList.add("hidden"),await b()}catch(I){M(`打开轻量流程面板失败：${I.message}`)}},async refreshBadge(){try{let L=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});_(Array.isArray(L?.runs)?L.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await b()}catch{}},resetCaches(){z(),V.clear(),$.clear(),k.clear(),K.clear(),x=null,D=null,B=[],delete C.dataset.wfLocalSig},close:T}}var oi=600,ri=18e4,An=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),ii=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function xt(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Ns(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function li(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Ns(e)}/s`}function di(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Ns(e.downloadedBytes),i=e.totalBytes?` / ${Ns(e.totalBytes)}`:"",o=li(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${i}${o?` (${o})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function So(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,c=!1,d=!1,l=!1,p=null,u=!1,h=null,g=null,C=!1,B=null,x=null,D,$=!1,k=!1,K=(b,T)=>{if(!b)return!1;if(T!==null&&b.finishedAtUtc){let L=Date.parse(b.finishedAtUtc);if(Number.isFinite(L)&&L<T-5e3)return!1}return!0},V=()=>{We("updateModal")};Je({id:"updateModal",onClose:V}),a.onclick=V;let m=(b,T)=>{C===b&&!T||(C=b,b&&B===null?B=Date.now():b||(B=null),t.onReconnectingChange(b,T))},w=()=>{D!==void 0&&(window.clearTimeout(D),D=void 0)},A=()=>{w(),D=window.setTimeout(()=>{z()},oi)},E=b=>{i=b,p=null,t.onStatusLoaded?.(b)},F=b=>{let T=g,L=K(b.lastResult,T)?b.lastResult:null,I=L?b:{...b,lastResult:null};if(w(),u=!1,h=null,g=null,x=null,m(!1),E(I),H(),L&&(L.rolledBack||!L.succeeded)){let P=L.message||(L.rolledBack?`更新失败并已自动回滚至 ${xt(L.fromVersion)}`:`更新未成功（${xt(L.fromVersion)} → ${xt(L.toVersion)}）`);M(P,{isError:!0,durationMs:12e3});return}let q=xt(L?.toVersion||I.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),M(`已热更新至 ${q}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(I),M(`已更新至 ${q}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function z(){if(!$){$=!0;try{let b=await e.getUpdateStatus();if(u&&h&&b.bootId&&b.bootId!==h){F(b);return}if(E(b),b.state==="Switching"){u=!0,h||(h=b.bootId),g===null&&(g=Date.now()),m(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),H(),A();return}if(An.has(b.state)){H(),A();return}w();let T=u;u=!1,h=null,g=null,m(!1),H(),T&&b.state==="Failed"&&b.errorMessage&&M(`更新失败：${b.errorMessage}`,{isError:!0})}catch{if(u||C||i?.state==="Switching"){if(C||m(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(B?Date.now()-B:0)>=ri){w(),u=!1,m(!1),x="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",H(),M(x,{isError:!0});return}H(),A()}else w()}finally{$=!1}}}function U(){w(),A()}async function O(){o=!0,p=null,Xt("updateModal")&&H();try{let b=await e.getUpdateStatus();return E(b),An.has(b.state)&&(b.state!=="Checking"&&(u=!0,h||(h=b.bootId),g===null&&(g=Date.now())),b.state==="Switching"&&m(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),U()),b}catch(b){return p=b.message||"读取更新状态失败",null}finally{o=!1,Xt("updateModal")&&H()}}async function _(){if(!(r||u||C)){r=!0,x=null,p=null,H();try{let b=await e.checkForUpdates();E(b),b.state==="Failed"&&b.errorMessage?M(`检查更新失败：${b.errorMessage}`,{isError:!0}):b.lastCheck&&(b.lastCheck.hasUpdate?M(`发现新版本 ${xt(b.lastCheck.latestVersion)}`):M("当前已是最新版本"))}catch(b){let T=b.message||"检查更新失败";p=T,M(`检查更新失败：${T}`,{isError:!0})}finally{r=!1,H()}}}async function y(){if(!i||!i.lastCheck?.canApply||u||C)return;let b=i.activeMergeCount>0||i.activeTestCount>0;if(!(l&&b&&!await tt(`当前仍有 ${i.activeMergeCount} 个在途合并与 ${i.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){h=i.bootId,u=!0,g=Date.now(),x=null,p=null,H();try{let T=await e.applyUpdate(l);if(E(T),T.bootId&&h&&T.bootId!==h){F(T);return}T.state==="Switching"&&m(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),An.has(T.state)?(H(),U()):(u=!1,h=null,g=null,H(),T.state==="Failed"&&T.errorMessage&&M(`启动热更新失败：${T.errorMessage}`,{isError:!0}))}catch(T){let L=T.message||"触发更新失败";u=!1,h=null,g=null,p=L,H(),M(`触发更新失败：${L}`,{isError:!0})}}}async function f(){if(!c){c=!0,H();try{let b=await e.cancelUpdate();E(b),An.has(b.state)||(w(),u=!1,h=null,g=null,m(!1)),M("已请求取消更新")}catch(b){M(`取消更新失败：${b.message}`,{isError:!0})}finally{c=!1,H()}}}async function S(){if(!d){d=!0,H();try{let b=await e.dismissUpdateResult();E(b)}catch(b){M(`关闭更新结果提示失败：${b.message}`,{isError:!0})}finally{d=!1,H()}}}function H(){if(!Xt("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(p||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let te=n.querySelector("#updateRetryLoadBtn");te&&(te.onclick=()=>{O()});return}let b=i,T=b.installMode==="ReleaseBundle",L=T?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',I=nn(b.currentCommit),q=r||C||An.has(b.state),P=C||An.has(b.state),W=!C&&ii.has(b.state),R=T?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(b.effectiveFeedUrl||b.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${q?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(b.gitBranch||"未知分支")}${b.gitUpstream?` → ${s(b.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,X="";if(b.lastResult){let te=b.lastResult,ve=te.rolledBack||!te.succeeded?"banner-err":"banner-ok",xe=te.rolledBack?`上次更新失败，已自动回滚至 ${xt(te.fromVersion)}`:te.succeeded?`已成功更新：${xt(te.fromVersion)} → ${xt(te.toVersion)}`:`上次更新未成功（${xt(te.fromVersion)} → ${xt(te.toVersion)}）`;X=`
        <div class="banner ${ve} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(xe)}</strong></div>
            ${te.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(te.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(Ze(te.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${d?"disabled":""}>知道了</button>
        </div>
      `}let ee=x||p||(b.state==="Failed"?b.errorMessage:null),N=ee?`<div class="banner banner-err">${s(ee)}</div>`:"",G="";if(P){let te=di(b,C),$e=te.percent!==null?`${Math.max(2,Math.min(100,te.percent))}%`:"100%",ve=C||b.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",xe=C||b.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Ce=C||b.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${b.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";G=`
        <div class="${xe}">
          <div class="test-progress-head">
            <span><strong>${s(te.title)}</strong></span>
            <span class="test-progress-meta">${s(te.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${ve}" style="width:${$e};"></span>
          </div>
          ${Ce}
          ${W?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${c?"disabled":""}>${c?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let ne="",Y=b.lastCheck;if(Y&&!C&&b.state!=="Switching")if(!Y.hasUpdate)ne=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(xt(Y.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(Ze(Y.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let te=[];Y.assetSizeBytes&&te.push(`<span class="tag">包体积 ${s(Ns(Y.assetSizeBytes))}</span>`),Y.latestCommit&&te.push(`<span class="tag mono">${s(nn(Y.latestCommit))}</span>`),!T&&Y.behindCount>0&&te.push(`<span class="tag tag-hash">落后 ${Y.behindCount} 提交</span>`),!T&&Y.aheadCount>0&&te.push(`<span class="tag tag-warn">领先 ${Y.aheadCount} 提交</span>`),!T&&Y.dirtyFileCount>0&&te.push(`<span class="tag tag-warn">未提交改动 ${Y.dirtyFileCount} 项</span>`),Y.publishedAtUtc&&te.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(Ze(Y.publishedAtUtc))}</span>`);let $e=b.activeMergeCount>0||b.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${b.activeMergeCount}</strong> 个在途合并、<strong>${b.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",ve=Y.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(Y.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,xe=Y.canApply&&!P?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${l?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";ne=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(Ze(Y.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(xt(Y.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(xt(Y.latestVersion))}</strong>
              ${te.join("")}
            </div>
            ${Y.releaseNotes?`<pre class="update-notes-pre">${s(Y.releaseNotes)}</pre>`:""}
            ${$e}
            ${ve}
            ${xe}
          </div>
        `}else!Y&&!P&&(ne=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let ce=!!(Y?.hasUpdate&&Y?.canApply&&!q),he=!!Y?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(xt(b.currentVersion))}</span>
            ${I?`<span class="tag mono" title="${s(b.currentCommit)}">${s(I)}</span>`:""}
            ${L}
          </div>
          ${b.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(Ze(b.builtAtUtc))}</span>`:""}
        </div>
        ${b.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(b.installDirectory)}</div>`:""}
        ${R}
      </div>

      ${X}
      ${N}
      ${G}
      ${ne}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${q?"disabled":""}>
          ${ye("refresh",13)}<span>${r?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${he?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ce?"":"disabled"}>
              ${ye("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let fe=n.querySelector("#updateEditFeedBtn");fe&&(fe.onclick=()=>{V(),t.onOpenUpdateFeedSettings()});let Z=n.querySelector("#updateDismissResultBtn");Z&&(Z.onclick=()=>{S()});let ge=n.querySelector("#updateCancelBtn");ge&&(ge.onclick=()=>{f()});let J=n.querySelector("#updateForceDuringMergeCb");J&&(J.onchange=()=>{l=J.checked});let oe=n.querySelector("#updateCheckBtn");oe&&(oe.onclick=()=>{_()});let re=n.querySelector("#updateApplyBtn");re&&(re.onclick=()=>{y()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=V)}return{open(){ze("updateModal"),H(),O()},close:V,async loadInitialStatus(){try{let b=await e.getUpdateStatus();if(E(b),An.has(b.state)&&(b.state!=="Checking"&&(u=!0,h=b.bootId,g===null&&(g=Date.now())),b.state==="Switching"&&m(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),U()),!k&&b.lastResult){k=!0;let T=b.lastResult;T.rolledBack?M(`上次更新失败，已自动回滚至 ${xt(T.fromVersion)}${T.message?`：${T.message}`:""}`,{isError:!0,durationMs:12e3}):T.succeeded?M(`已成功热更新至 ${xt(T.toVersion)}`,{durationMs:6e3}):M(`上次更新未完成：${T.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return b}catch{return null}}}}var ci=600,To=6e4;function ui(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} 小时 ${o} 分钟`:`${i} 小时`;let r=Math.floor(i/24),c=i%24;return c>0?`${r} 天 ${c} 小时`:`${r} 天`}function xo(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,c=null,d="normal",l=null,p=null,u=null,h,g=!1,C=()=>{We("systemModal")};Je({id:"systemModal",onClose:C}),a.onclick=C;let B=()=>{h!==void 0&&(window.clearTimeout(h),h=void 0)},x=(E,F)=>{d=E,t.onLifecycleModeChange(E,F)},D=()=>{B(),h=window.setTimeout(()=>{$()},ci)};async function $(){if(!(g||d!=="restarting")){g=!0;try{let E=await e.getSystemStatus();if(l&&E.bootId&&E.bootId!==l){B(),i=E,r=null,u=null,l=null,p=null,c=null,x("normal"),e.resumeAutoSync(),Xt("systemModal")&&A(),M(`AgentBoard 已重启完成（PID ${E.pid}）`),await t.onRestartCompleted();return}if((p?Date.now()-p:0)>=To){B(),u="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",x("normal"),Xt("systemModal")&&A(),M(u,{isError:!0});return}D()}catch{if((p?Date.now()-p:0)>=To){B(),u="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",x("normal"),Xt("systemModal")&&A(),M(u,{isError:!0});return}D()}finally{g=!1}}}async function k(){if(d!=="restarting"){o=!0,r=null,Xt("systemModal")&&A();try{i=await e.getSystemStatus(),r=null,u=null,d==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(E){r=E.message||"无法连接到 AgentBoard 服务"}finally{o=!1,Xt("systemModal")&&A()}}}function K(E){if(!E)return"";let F=[];return E.runningTaskCount>0&&F.push(`${E.runningTaskCount} 个进行中工单`),E.activeMergeCount>0&&F.push(`${E.activeMergeCount} 个在途合并`),E.activeTestCount>0&&F.push(`${E.activeTestCount} 个在途测试`),F.join("、")}async function V(){if(c||d==="restarting")return;let E=K(i),F=E?`当前仍有 ${E}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await tt(F,"重启 AgentBoard","确认重启",!1)){c="restart",r=null,u=null,l=i?.bootId||null,A();try{let U=await e.restartSystem();!l&&U.bootId&&(l=U.bootId),c=null,p=Date.now(),x("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),A(),D()}catch(U){c=null;let O=U.message||"发起重启失败";r=O,A(),M(`重启失败：${O}`,{isError:!0})}}}async function m(){if(c||d==="restarting")return;let E=K(i),F=E?`当前仍有 ${E}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await tt(F,"关闭 AgentBoard","确认关闭",!0)){c="shutdown",r=null,u=null,A();try{await e.shutdownSystem(),c=null,B(),e.stopAutoSync(),x("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),A(),M("已发送关闭指令，AgentBoard 服务正在停止")}catch(U){c=null;let O=U.message||"发起关闭失败";r=O,A(),M(`关闭失败：${O}`,{isError:!0})}}}async function w(){if(!o){o=!0,r=null,A();try{let E=await e.getSystemStatus();i=E,x("normal"),e.resumeAutoSync(),M(`已重新连接到 AgentBoard（PID ${E.pid}）`),await t.onRestartCompleted()}catch(E){r=E.message||"服务尚未启动，暂时无法连接",M("AgentBoard 服务尚未运行",{isError:!0})}finally{o=!1,Xt("systemModal")&&A()}}}function A(){let E=i,F=d==="restarting",z=d==="stopped",U=!!E?.isUpdating,O=F||z||U||c!==null,_=E?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(xt(E.version))}</span>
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
              <span title="启动于 ${s(Ze(E.startedAtUtc))}">${s(ui(E.startedAtUtc))}</span>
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
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",y="";if(F)y=`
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
      `;else if(z)y=`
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
      `;else if(U)y=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let I=K(E);I&&(y=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(I)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let f=u||r,S=f?`<div class="banner banner-err">${s(f)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${_}
        ${y}
        ${S}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ye("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${O?"disabled":""}>
              ${ye("refresh",13)}<span>${c==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ye("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${O?"disabled":""}>
              ${ye("power",13)}<span>${c==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${z?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||F?"disabled":""}>
              ${ye("refresh",12)}<span>${o?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let H=n.querySelector("#systemRestartBtn");H&&(H.onclick=()=>{V()});let b=n.querySelector("#systemShutdownBtn");b&&(b.onclick=()=>{m()});let T=n.querySelector("#systemRefreshBtn");T&&(T.onclick=()=>{k()});let L=n.querySelector("#systemReconnectBtn");L&&(L.onclick=()=>{w()})}return{open(){ze("systemModal"),A(),d!=="restarting"&&d!=="stopped"&&k()},reconnect(){return w()},getMode(){return d}}}var Rn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Mo(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function Io(e,t={}){let n=Mo(t.initialColor||Rn[0]);e.innerHTML=`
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
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),c=(d,l)=>{n=Mo(d,n),a.value=n,o.value=n,i.style.background=n;for(let p of r)p.classList.toggle("is-active",(p.dataset.presetColor||"").toLowerCase()===n);l&&t.onChange?.(n)};a.addEventListener("input",()=>{c(a.value,!0)}),o.addEventListener("input",()=>{let d=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&c(d,!0)}),o.addEventListener("blur",()=>{c(o.value,!0)});for(let d of r)d.onclick=()=>{c(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>c(d,!1)}}function Po(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),c=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),l=document.getElementById("tagDesc"),p=document.getElementById("tagDefaultModelHost"),u=document.getElementById("tagDefaultPreset"),h=document.getElementById("tagDefaultWalkthrough"),g=document.getElementById("tagDefaultWorkflowId"),C=document.getElementById("tagWorkflowMeta"),B=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),D=document.getElementById("tagSortOrder"),$=document.getElementById("tagDeletePolicy"),k=Io(d,{initialColor:Rn[0]}),K=null,V=null,m=null,w=[],A=[],E={},F=0,z=async(S=!0,H)=>{try{let b=++F;E=S?{...E,..._t(B)}:{};let T=H!==void 0?H||"":g.value;T&&!Array.from(g.options).some(I=>I.value===T)&&(g.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(T)}">${s(T)}</option>`,g.value=T);try{w=await on(e,K?.activeRepositoryId)}catch{w=[]}if(b!==F)return;g.innerHTML=an(w,T,"（不指定 / 继承父级或默认）"),g.value=T;let L=w.find(I=>I.canonicalRef===T);if(C.textContent=L?[L.description,L.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!T){A=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{A=await rn(e,T)}catch{A=[]}if(b!==F)return;B.innerHTML=wn(A,E,!1,"tag")}catch{}},U=(S,H="")=>{if(!K)return;let b=Zt(K.snapshot?.tags||[]);c.innerHTML=['<option value="">（根级标签）</option>',...b.filter(I=>I.tag.id!==S).map(I=>`<option value="${I.tag.id}">${"　".repeat(I.depth)}${s(I.tag.name)}</option>`)].join("");let T=yt(K);m?m.setState({boardState:K,adapterName:T,value:H,includeTierOptions:!0}):m=qt(p,{transport:e,boardState:K,adapterName:T,value:H,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let L=[...new Set(["default",...K.config?.verifyPresets||[],"skip"])];u.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...L.map(I=>`<option value="${s(I)}">${I==="default"?"默认验证":I==="skip"?"跳过验证":s(I)}</option>`)].join("")},O=(S=null)=>{V=null,o.textContent=S?`新建子标签（父标签 #${S}）`:"新建标签",i.reset(),k.setValue(Rn[0]),D.value="0",h.value="",E={},g.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',g.value="",U(null,""),c.value=S?String(S):"",z(!1,"")},_=S=>{V=S.id,o.textContent=`编辑标签 #${S.id}：${S.name}`,U(S.id,S.defaultModel||""),r.value=S.name,c.value=S.parentId?String(S.parentId):"",k.setValue(S.color||Rn[0]),l.value=S.description||"",u.value=S.defaultVerifyPreset||"",h.value=S.defaultRequireWalkthrough===!0?"true":S.defaultRequireWalkthrough===!1?"false":"",E=S.defaultWorkflowInputs?{...S.defaultWorkflowInputs}:{},x.value=S.promptHint||"",D.value=String(S.sortOrder||0),z(!0,S.defaultWorkflowId||"")},y=()=>{if(!K)return;let S=K.snapshot?.tags||[],H=Zt(S);if(H.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=H.map(({tag:T,depth:L})=>`
      <div class="tag-tree-row" style="padding-left:${L*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(T.color)};"></span>
          <strong>${s(T.name)}</strong>
          ${T.defaultModel?`<span class="tag">${s(T.defaultModel)}</span>`:""}
          ${T.defaultVerifyPreset?`<span class="tag">${s(T.defaultVerifyPreset)}</span>`:""}
          ${T.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(sn(T.defaultWorkflowId))}</span>`:""}
          ${T.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':T.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${T.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${T.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${T.id}">删</button>
        </div>
      </div>
    `).join("");let b=new Map((K.snapshot?.tags||[]).map(T=>[T.id,T]));a.querySelectorAll("[data-add-child]").forEach(T=>{T.onclick=()=>O(Number(T.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(T=>{T.onclick=()=>{let L=b.get(Number(T.dataset.editTag));L&&_(L)}}),a.querySelectorAll("[data-del-tag]").forEach(T=>{T.onclick=()=>{let L=Number(T.dataset.delTag);(async()=>{try{await e.deleteTag(L,$.value),M("标签已移除"),V===L&&O(),await t()}catch(I){M(`删除失败：${I.message}`)}})()}})},f=()=>{m?.destroy(),m=null,We("tagModal")};return Je({id:"tagModal",onClose:f}),document.getElementById("closeTagModalBtn").onclick=f,document.getElementById("resetTagFormBtn").onclick=()=>O(),g.onchange=()=>{E={},z(!1,g.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let S=await e.seedDefaultTags();M(S.createdCount>0?`已补充导入 ${S.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(S){M(`导入默认标签失败：${S.message}`)}})()},i.addEventListener("submit",S=>{S.preventDefault(),(async()=>{try{let H=c.value?Number(c.value):null,b={name:r.value.trim(),color:k.getValue()||Rn[0],description:l.value.trim(),sortOrder:Number(D.value)||0},T=m?.getValue()||"",L=g.value?kn({...E,..._t(B)}):void 0;V!==null?(H!==null?b.parentId=H:b.clearParentId=!0,T?b.defaultModel=T:b.clearDefaultModel=!0,u.value?b.defaultVerifyPreset=u.value:b.clearDefaultVerifyPreset=!0,h.value==="true"?b.defaultRequireWalkthrough=!0:h.value==="false"?b.defaultRequireWalkthrough=!1:b.clearDefaultRequireWalkthrough=!0,g.value?(b.defaultWorkflowId=g.value,L?b.defaultWorkflowInputs=L:b.clearDefaultWorkflowInputs=!0):(b.clearDefaultWorkflowId=!0,b.clearDefaultWorkflowInputs=!0),x.value.trim()?b.promptHint=x.value.trim():b.clearPromptHint=!0,await e.updateTag(V,b),M("标签已更新")):(H!==null&&(b.parentId=H),T&&(b.defaultModel=T),u.value&&(b.defaultVerifyPreset=u.value),h.value==="true"?b.defaultRequireWalkthrough=!0:h.value==="false"&&(b.defaultRequireWalkthrough=!1),g.value&&(b.defaultWorkflowId=g.value,L&&(b.defaultWorkflowInputs=L)),x.value.trim()&&(b.promptHint=x.value.trim()),await e.createTag(b),M("标签已创建")),O(),await t()}catch(H){M(`保存标签失败：${H.message}`)}})()}),{open(S){K=S,O(),y(),ze("tagModal",{focusSelector:"#tagName"})},refresh(S){K=S,n.classList.contains("hidden")||(m?.setState({boardState:S}),y())}}}function Eo(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),c=document.getElementById("inDesc"),d=document.getElementById("inPriority"),l=document.getElementById("inMode"),p=document.getElementById("taskWorkflowLockNotice"),u=document.getElementById("taskWorkflowWrap"),h=document.getElementById("inWorkflowId"),g=document.getElementById("inWorkflowMeta"),C=document.getElementById("inWorkflowInputsHost"),B=document.getElementById("inAutoMerge"),x=document.getElementById("inParentTask"),D=document.getElementById("taskTierShortcutHost"),$=document.getElementById("inAdapter"),k=document.getElementById("inModelSelectorHost"),K=document.getElementById("inPreset"),V=document.getElementById("inRequireWalkthrough"),m=document.getElementById("publishFieldWrap"),w=document.getElementById("inPublish"),A=document.getElementById("tagPicker"),E=document.getElementById("depSearchInput"),F=document.getElementById("depShowDone"),z=document.getElementById("depSelectedChips"),U=document.getElementById("depPicker"),O=document.getElementById("submitTaskBtn"),_=document.getElementById("taskAddImgBtn"),y=document.getElementById("taskAddFileBtn"),f=document.getElementById("taskAttImageInput"),S=document.getElementById("taskAttFileInput"),H=document.getElementById("taskAttDropZone"),b=document.getElementById("taskAttEmptyHint"),T=document.getElementById("taskAttList"),L=null,I=null,q=new Set,P=new Set,W=[],R=new Set,X=0,ee=!1,N=!1,G=!1,ne=!1,Y=!1,ce=null,he=!0,fe="",Z=null,ge=[],J=[],oe={},re=0;V.onchange=()=>{G=!0};let ue=()=>!!I?.workflowRunId,te=async(we=!0,de)=>{try{let Se=l.value==="Workflow",Le=ue();if(p.classList.toggle("hidden",!Le),l.disabled=Le,h.disabled=Le,u.classList.toggle("hidden",!Se),!Se){g.textContent="",C.classList.add("hidden"),C.innerHTML="";return}let Qe=++re;oe=we?{...oe,..._t(C)}:{};let Ne=de!==void 0?de||"":h.value||I?.workflowId||"";Ne&&!Array.from(h.options).some(Ie=>Ie.value===Ne)&&(h.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(Ne)}">${s(Ne)}</option>`,h.value=Ne);try{ge=await on(e,L?.activeRepositoryId)}catch{ge=[]}if(Qe!==re)return;h.innerHTML=an(ge,Ne),h.value=Ne;let be=ge.find(Ie=>Ie.canonicalRef===Ne);if(g.textContent=be?[be.description,be.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Ne?"":"请选择要执行的工作流模板",!Ne){J=[],C.classList.add("hidden"),C.innerHTML="";return}C.classList.remove("hidden"),C.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{J=await rn(e,Ne)}catch{J=[]}if(Qe!==re)return;C.innerHTML=wn(J,oe,Le,"task")}catch{}},$e=()=>{$n(D,L,{adapterName:$.value,model:ce||Z?.getValue()||""},{onSelectTier:(de,Se)=>{if(ee=!0,he=!1,ce=de,Se.isConfigured){if(L?.adapters?.some(Le=>Le.name.toLowerCase()===Se.adapterName.toLowerCase())){let Le=L.adapters.find(Qe=>Qe.name.toLowerCase()===Se.adapterName.toLowerCase()).name;$.value=Le}Ve($.value,Se.model)}else Ve($.value,de),M(`${de.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);$e()},onOpenTierConfig:n?()=>{n()}:void 0});let we=D.querySelector(".tier-shortcut-bar");if(we&&L){let de=yt(L),Se=L.config?.defaultModel||"pro",Le=document.createElement("button");Le.type="button",Le.className=`btn btn-xs${he?" btn-primary":""}`,Le.title=`跟随当前默认配置（${de} / ${Se}），默认配置变更时未开始工单会自动同步`,Le.textContent=he?"✓ 跟随默认":"跟随默认",Le.onclick=()=>{ee=!0,he=!0,ce=null,$.value=de,Ve(de,Se)},we.appendChild(Le)}},ve=()=>JSON.stringify({title:r.value,desc:c.value,priority:d.value,mode:l.value,workflowId:h.value,workflowInputs:l.value==="Workflow"?{...oe,..._t(C)}:{},autoMerge:B.value,parent:x.value,adapter:$.value,model:Z?.getValue()||"",preset:K.value,walkthrough:V.checked,publish:w.checked,deps:[...q].sort((we,de)=>we-de),tags:[...P].sort((we,de)=>we-de),attIds:W.map(we=>we.id)}),xe=()=>a.classList.contains("hidden")?!1:X>0||R.size>0?!0:ve()!==fe,Ce=()=>{b.classList.toggle("hidden",W.length>0||X>0);let we=X>0?`<span class="tag tag-wait">⏳ 正在上传 ${X} 个附件...</span>`:"";T.innerHTML=Ss(W,e)+we,Un(T,W,e,{onRemovePending:async de=>{W=W.filter(Se=>Se.id!==de.id),Ce(),R.has(de.id)&&(R.delete(de.id),await e.deleteAttachment(de.id).catch(()=>{}))}})},je=async we=>{if(we.length!==0){X+=we.length,Ce();try{let de=await as(we,e,{maxCount:50,currentCount:W.length});for(let Se of de)W.push(Se),R.add(Se.id);de.length>0&&M(`已添加 ${de.length} 个附件`)}catch(de){M(`上传附件失败：${de.message}`)}finally{X=Math.max(0,X-we.length),Ce()}}};_.onclick=()=>{f.value="",f.click()},y.onclick=()=>{S.value="",S.click()},f.onchange=()=>{let we=f.files?Array.from(f.files):[];we.length>0&&je(we)},S.onchange=()=>{let we=S.files?Array.from(S.files):[];we.length>0&&je(we)},Sn(H,we=>{je(we)}),Sn(c,we=>{je(we)}),c.addEventListener("paste",we=>{let de=qn(we.clipboardData);de.length>0&&(we.preventDefault(),je(de))});let Ve=(we,de)=>{if(!L)return;let Se=L.modelsByAdapter?.[we]||[],Le=de||Se[0]?.modelId||"";Z?Z.setState({boardState:L,adapterName:we,value:Le}):Z=qt(k,{transport:e,boardState:L,adapterName:we,value:Le,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ee=!0,he=!1,ce=null,$e()}}),$e()},Ft=()=>{if(!L)return;let we=Zt(L.snapshot.tags||[]);if(we.length===0){A.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}A.innerHTML=we.map(({tag:de,depth:Se})=>{let Le=P.has(de.id)?"checked":"",Qe=[de.defaultModel?`模型:${de.defaultModel}`:"",de.defaultVerifyPreset?`验证:${de.defaultVerifyPreset}`:"",de.defaultWorkflowId?`工作流:${de.defaultWorkflowId}`:"",de.defaultRequireWalkthrough===!0?"需WT":de.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Se*14+4}px;">
          <input type="checkbox" value="${de.id}" ${Le} />
          <span class="color-dot" style="background:${s(de.color)};"></span>
          <span>${s(de.name)}</span>
          ${Qe?`<span class="task-id">(${s(Qe)})</span>`:""}
        </label>
      `}).join(""),A.querySelectorAll('input[type="checkbox"]').forEach(de=>{de.onchange=()=>{let Se=Number(de.value);de.checked?P.add(Se):P.delete(Se),!I&&L&&wt(L.snapshot?.tags||[])}})},wt=we=>{let de=new Map(we.map(be=>[be.id,be])),Se=null,Le=null,Qe=null,_e=null,Ne=null;for(let be of P){let Ie=be,it=new Set;for(;Ie&&!it.has(Ie);){it.add(Ie);let Be=de.get(Ie);if(!Be)break;!Se&&Be.defaultModel&&(Se=Be.defaultModel),!Le&&Be.defaultVerifyPreset&&(Le=Be.defaultVerifyPreset),!_e&&Be.defaultWorkflowId?(_e=Be.defaultWorkflowId,Be.defaultWorkflowInputs&&Object.keys(Be.defaultWorkflowInputs).length>0&&(Ne={...Be.defaultWorkflowInputs})):!Ne&&Be.defaultWorkflowInputs&&Object.keys(Be.defaultWorkflowInputs).length>0&&(Ne={...Be.defaultWorkflowInputs}),Qe===null&&typeof Be.defaultRequireWalkthrough=="boolean"&&(Qe=Be.defaultRequireWalkthrough),Ie=Be.parentId}}if(!ee&&Se){let be=Pn(Se);if(be&&L){he=!1,ce=be;let Ie=ns(L,be);if(Ie.isConfigured){let it=(L.adapters||[]).find(Be=>Be.name.toLowerCase()===Ie.adapterName.toLowerCase());it&&($.value=it.name),Ve($.value,Ie.model)}else Ve($.value,Se)}else he=!1,ce=null,Ve($.value,Se)}else if(!ee&&!Se&&L){he=!0,ce=null;let be=yt(L);$.value=be,Ve(be,L.config?.defaultModel||"pro")}if(!N&&Le&&(K.value=Le),!G){let be=!!x.value;V.checked=be?!1:Qe!==null?Qe:!!L?.config?.requireWalkthroughByDefault}!ne&&!Y&&(_e?(l.value="Workflow",oe=Ne?{...Ne}:{},te(!0,_e)):l.value==="Workflow"&&(l.value="AutoImplement",h.value="",oe={},te(!1,"")))},Fe=()=>{if(!L)return;let we=L.snapshot?.tasks||[],de=new Map((L.snapshot?.tags||[]).map(be=>[be.id,be])),Se=new Map(we.map(be=>[be.id,be])),Le=E.value.trim().toLowerCase(),Qe=F.checked,_e=I?.id??-1;q.size===0?z.innerHTML='<span class="task-id">未选择前置工单</span>':(z.innerHTML=[...q].map(be=>{let Ie=Se.get(be),it=Ie?`#${Ie.id} ${Ie.title}`:`#${be}`;return`<span class="chip">#${be} ${s(Ie?Ie.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${be}" title="${s(it)}">×</button></span>`}).join(""),z.querySelectorAll("[data-remove-dep]").forEach(be=>{be.onclick=()=>{q.delete(Number(be.dataset.removeDep)),Fe()}}));let Ne=we.filter(be=>!be.isArchived&&be.id!==_e&&be.status!=="Cancelled").filter(be=>Qe||be.status!=="Done"||q.has(be.id)).filter(be=>{if(!Le)return!0;let Ie=Le.startsWith("#")?Le.slice(1):Le,it=(be.tagIds||[]).map(Be=>de.get(Be)?.name||"").join(" ").toLowerCase();return String(be.id).includes(Ie)||be.title.toLowerCase().includes(Le)||(Tt[be.status]||be.status).toLowerCase().includes(Le)||it.includes(Le)}).sort((be,Ie)=>{let it=be.status==="Done"?1:0,Be=Ie.status==="Done"?1:0;return it!==Be?it-Be:Ie.id-be.id});U.innerHTML=Ne.length>0?Ne.slice(0,80).map(be=>{let Ie=q.has(be.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${be.id}" ${Ie} />
              <span class="status-badge st-${s(be.status)}">${s(Tt[be.status]||be.status)}</span>
              <span class="task-key task-key-sm">#${be.id}</span>
              <span class="picker-text">${s(be.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',U.querySelectorAll('input[type="checkbox"]').forEach(be=>{be.onchange=()=>{let Ie=Number(be.value);be.checked?q.add(Ie):q.delete(Ie),Fe()}})};$.onchange=()=>{ee=!0,he=!1,ce=null;let we=$.value,de=Z?.getValue()||"",Se=L?.modelsByAdapter?.[we]||[],Le=Se.some(Qe=>Qe.modelId.toLowerCase()===de.toLowerCase());Ve(we,Le?de:Se[0]?.modelId||de)},K.onchange=()=>{N=!0},l.onchange=()=>{ne=!0,te(!0)},h.onchange=()=>{Y=!0,oe={},te(!1,h.value)},x.onchange=()=>{!I&&L&&wt(L.snapshot?.tags||[])},E.oninput=Fe,F.onchange=Fe;let Nt=(we,de,Se,Le,Qe,_e)=>{L=we,$.innerHTML=(we.adapters||[]).map(Ie=>`<option value="${s(Ie.name)}">${s(Ie.displayName||Ie.name)} (${Ie.isAvailable?"就绪":"未连"})</option>`).join(""),$.value=Le;let Ne=[...new Set(["default",...we.config?.verifyPresets||[],"skip"])];K.innerHTML=Ne.map(Ie=>`<option value="${s(Ie)}">${Ie==="default"?"默认验证":Ie==="skip"?"跳过验证":s(Ie)}</option>`).join(""),K.value=Ne.includes(_e)?_e:"default";let be=(we.snapshot?.tasks||[]).filter(Ie=>!Ie.isArchived&&Ie.id!==de&&Ie.status!=="Cancelled");x.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...be.map(Ie=>`<option value="${Ie.id}">#${Ie.id} [${s(Tt[Ie.status]||Ie.status)}] ${s(Ie.title)}</option>`)].join(""),x.value=Se?String(Se):"",Ve(Le,Qe),E.value="",F.checked=!1,Ft(),Fe()},Ue=(we,de=null,Se)=>{I=null,ee=!1,N=!1,G=!1,ne=!1,Y=!1,he=!0,ce=null,q=new Set,P=new Set,W=[],R=new Set,X=0,J=[],oe={},i.textContent=de?`派发子工单（父工单 #${de}）`:"新建工单",O.textContent="创建工单",m.classList.remove("hidden"),o.reset(),d.value="50",l.value="AutoImplement",l.disabled=!1,h.disabled=!1,h.innerHTML='<option value="">— 请选择工作流模板 —</option>',h.value="",B.value=we.config.autoMergeByDefault?"true":"false",V.checked=de?!1:!!we.config.requireWalkthroughByDefault,w.checked=!0,Nt(we,null,de,yt(we),we.config.defaultModel||"pro","default"),te(!1,""),Ce(),Se?.title&&(r.value=Se.title),Se?.description&&(c.value=Se.description),fe=ve(),ze("taskModal",{focusSelector:"#inTitle"})},Ge=(we,de,Se)=>{if(I=de,ee=!1,N=!0,G=!0,ne=!0,Y=!!de.workflowId,J=[],oe=de.workflowInputs?{...de.workflowInputs}:{},he=de.modelSource==="default",ce=de.modelSource?.startsWith("tier:")?Pn(de.modelSource.slice(5)):null,q=new Set(de.dependencyIds||[]),P=new Set(de.tagIds||[]),W=Se?[...Se]:[],R=new Set,X=0,i.textContent=`编辑工单 #${de.id}`,O.textContent="保存修改",m.classList.add("hidden"),r.value=de.title,c.value=de.description,d.value=String(de.priority),!Array.from(l.options).some(_e=>_e.value===de.executionMode)&&de.executionMode){let _e=document.createElement("option");_e.value=de.executionMode,_e.textContent=de.executionMode,_e.hidden=!0,l.appendChild(_e)}l.value=de.executionMode||"AutoImplement";let Qe=de.workflowId||"";if(h.innerHTML=Qe?`<option value="">— 请选择工作流模板 —</option><option value="${s(Qe)}">${s(Qe)}</option>`:'<option value="">— 请选择工作流模板 —</option>',h.value=Qe,B.value=de.autoMerge?"true":"false",V.checked=!!de.requireWalkthrough,Nt(we,de.id,de.parentTaskId??null,de.adapterName,de.model,de.verifyPreset),te(!0,Qe),Ce(),fe=ve(),ze("taskModal",{focusSelector:"#inTitle"}),!Se){let _e=de.id;e.getTask(_e).then(Ne=>{if(I?.id===_e&&Ne?.detail?.attachments){let be=W.filter(Ie=>R.has(Ie.id));W=[...Ne.detail.attachments,...be],Ce(),fe=ve()}}).catch(()=>{})}},Oe=()=>{let we=[...R];R.clear();for(let de of we)e.deleteAttachment(de).catch(()=>{})},et=()=>{Oe(),Z?.destroy(),Z=null,We("taskModal"),I=null,W=[]};return Je({id:"taskModal",onClose:et,hasUnsavedChanges:xe,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=et,document.getElementById("cancelTaskModalBtn").onclick=et,o.addEventListener("submit",we=>{we.preventDefault(),(async()=>{try{let de=$.value,Se=Z?.getValue()||"",Le=!!Z?.isCustomValue(),Qe=!!Z?.shouldSaveCustom();if(!Se){M("请选择或输入有效的模型 ID");return}if(Le&&Qe&&await e.saveModel(de,Se,Se,"开单时保存的自定义模型"),X>0){M("请等待附件上传完成后再提交");return}let _e=x.value,Ne=_e?Number(_e):void 0,be=W.map(Q=>Q.id),Ie=ue();if(l.value==="Workflow"&&!h.value&&!Ie){M("选择工作流编排模式时必须指定工作流模板");return}let it;if(!Ie&&l.value==="Workflow"&&h.value){let Q={...oe,..._t(C)};for(let ae of J)if(ae.required&&!(Q[ae.name]??"").trim()){M(`请填写工作流必填参数：${ae.name}`);return}it=kn(Q)}let Be={title:r.value.trim(),description:c.value.trim(),priority:Number(d.value),executionMode:l.value,autoMerge:B.value==="true",requireWalkthrough:V.checked,verifyPreset:K.value,dependencyIds:[...q],tagIds:[...P],attachmentIds:be};if(I)Ie?delete Be.executionMode:l.value==="Workflow"&&h.value?(Be.workflowId=h.value,it?Be.workflowInputs=it:I.workflowInputs&&Object.keys(I.workflowInputs).length>0&&(Be.clearWorkflowInputs=!0)):(I.workflowId&&(Be.clearWorkflowId=!0),I.workflowInputs&&Object.keys(I.workflowInputs).length>0&&(Be.clearWorkflowInputs=!0)),ee&&(he?Be.useDefaultModel=!0:ce?(Be.adapterName="auto",Be.model=ce):(Be.adapterName=de,Be.model=Se)),Ne?Be.parentTaskId=Ne:Be.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(I.status)||delete Be.dependencyIds,await e.updateTask(I.id,Be),R.clear(),M(`工单 #${I.id} 已保存修改`);else{he||(ce?(Be.adapterName="auto",Be.model=ce):ee&&(Be.adapterName=de,Be.model=Se)),Ne&&(Be.parentTaskId=Ne),l.value==="Workflow"&&h.value&&(Be.workflowId=h.value,it&&(Be.workflowInputs=it)),Be.publishImmediately=w.checked;let Q=await e.createTask(Be);R.clear(),M(`已创建工单 #${Q.id}`)}et(),await t()}catch(de){M(`操作失败：${de.message}`)}})()}),{openCreate:Ue,openEdit:Ge,refresh:we=>{L=we,a.classList.contains("hidden")||(Z?.setState({boardState:we}),$e())},close:et}}function Bo(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),c=document.getElementById("closeTestProfilerBtn"),d="radar",l=null,p=null,u=null,h="",g="",C=!1,B="Tools/Testing/SmartTest.json",x=!1,D=()=>{a.classList.toggle("active",d==="radar"),i.classList.toggle("active",d==="slow"),o.classList.toggle("active",d==="smart")},$=()=>{if(D(),x&&!l&&d!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}d==="radar"?k():d==="slow"?K():V()},k=()=>{if(!l){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let F=l.latestProfile,z=l.activeDiagnostics||[],U=l.recentRuns||[],O=(l.flakyTests||[]).filter(q=>q.flakyTransitions>0).length,_=F?`${Number(F.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(F.parallelismEfficiencyRatio??0)*100)}%)`:"-",y=F?rt(F.wallDurationMs):"-",f=F?`${F.totalCases} 项（${F.failedCases} 失败）`:"暂无明细",S=z.length>0?z.map(q=>`
            <div class="prof-diag-card ${q.severity==="Error"?"prof-diag-err":q.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(q.code)}</span>
                <strong>${s(q.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(q.message)}</div>
              ${q.suggestion?`<div class="prof-diag-sug">💡 ${s(q.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',H=Array.isArray(F?.stepProfiles)?F.stepProfiles:[],b=F&&H.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${F.taskId} · ${s(F.runId)}）</span></div>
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
              ${H.map(q=>`
                <tr class="${q.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(q.stepCommand)}">${q.isSerialBottleneck?"⚠ ":""}${s(q.shortLabel)}</td>
                  <td>${s(rt(q.wallDurationMs))}</td>
                  <td>${q.cumulativeCaseDurationMs>0?s(rt(q.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${q.allocatedCores} 核</td>
                  <td>${(q.effectiveParallelism??0)>0?`${Number(q.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${q.totalCases>0?`${q.totalCases}${q.failedCases>0?` (${q.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",T=Math.max(1,...U.map(q=>q.wallDurationMs)),L=U.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${U.length} 次）</span></div>
        <div class="prof-trend-list">
          ${U.slice().reverse().map(q=>{let P=Math.max(4,Math.round(q.wallDurationMs/T*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${q.taskId} · ${s(q.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${q.failedCases>0?"is-fail":""}" style="width:${P}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(rt(q.wallDurationMs))} · ${Number(q.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(y)}</div>
          <div class="prof-kpi-sub">${s(f)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(_)}</div>
          <div class="prof-kpi-sub">${F?`配额 ${F.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${z.length}</div>
          <div class="prof-kpi-sub">${l.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${O}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${S}</div>
      ${b}
      ${L}
    `;let I=document.getElementById("profCreateOptTaskBtn");I&&(I.onclick=()=>{let q=[];if(z.length>0){q.push("## 检测到的测试瓶颈告警");for(let P of z)q.push(`- [${P.code}] ${P.title}: ${P.message}${P.suggestion?`（建议：${P.suggestion}）`:""}`);q.push("")}if((l?.slowestSuites||[]).length>0){q.push("## Top 慢测试套件/类");for(let P of(l?.slowestSuites||[]).slice(0,8))q.push(`- ${P.suiteKey}: 中位 ${(P.medianDurationMs/1e3).toFixed(1)}s（占比 ${P.sharePercent}% / ${P.caseCount} 用例）`)}E(),t("优化高耗时测试套件与并行分片效率",q.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},K=()=>{let F=l?.slowestSuites||[],z=l?.latestProfile?.topSlowCases||[],U=l?.flakyTests||[],O=F.length>0?`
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
              ${F.map(f=>{let S=f.deltaVsBaselineMs?`${f.deltaVsBaselineMs>0?"+":""}${rt(f.deltaVsBaselineMs)}`:"-",H=(f.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(f.suiteKey)}</td>
                    <td>${s(rt(f.medianDurationMs))}</td>
                    <td>${s(rt(f.latestDurationMs))}</td>
                    <td ${H}>${s(S)}</td>
                    <td>${f.caseCount}</td>
                    <td>${Number(f.sharePercent??0).toFixed(1)}%</td>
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
              ${z.map(f=>`
                <tr>
                  <td class="mono">${s(f.suiteKey)}</td>
                  <td class="mono">${s(f.caseName)}</td>
                  <td>${s(rt(f.durationMs))}</td>
                  <td>${s(f.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",y=U.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${U.map(f=>`
                <tr>
                  <td class="mono">${s(`${f.suiteKey}.${f.caseName}`)}</td>
                  <td><strong style="color:${f.flakyTransitions>0?"var(--warn)":"inherit"};">${f.flakyTransitions}</strong></td>
                  <td>${f.passCount} / ${f.failCount}</td>
                  <td class="text-muted">${s(f.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${O}
      ${_}
      ${y}
    `},V=()=>{let F=p?.configHealth||l?.configHealth,z=F?`${F.status}${F.hotReloaded?" · 已热重载":""}`:"未检测",U=p?.previewSteps||[],O=(u?.projectGraph?.length?u.projectGraph:p?.projectGraph)||[],_=u?JSON.stringify(u.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(z)}</strong>
          ${F?.preset?`<span class="tag">preset: ${s(F.preset)}</span>`:""}
          ${F?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${s(F?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${s(F?.externalSmartTestPath||"未独立外置")}
        </div>
        ${F?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${F.warnings.map(s).join("；")}</div>`:""}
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
          <input id="profForceFullCb" type="checkbox" ${C?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${U.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${U.length} 步${p?.detectedPreset?` · 识别生态 ${s(p.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${U.map(L=>`
                <tr>
                  <td>${L.index}</td>
                  <td>${s(L.shortLabel)}</td>
                  <td class="mono">${L.parallelBatchId?s(L.parallelBatchId):"串行"}${L.overrideMaxCpuCores?` · ${L.overrideMaxCpuCores}核(off=${L.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(L.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${O.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${O.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${O.slice(0,20).map(L=>{let I=Array.isArray(L.coveredTestIds)?L.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(L.name)}</strong></td>
                    <td>${L.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(L.directoryPrefix||L.relativePath)}</td>
                    <td class="mono">${I.length>0?s(I.join(", ")):"-"}</td>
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
    `;let y=document.getElementById("profPresetSelect");y.value=h,y.onchange=()=>{h=y.value};let f=document.getElementById("profChangedPathsInput");f.onchange=()=>{g=f.value};let S=document.getElementById("profForceFullCb");S.onchange=()=>{C=S.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{w()},document.getElementById("profGenerateDraftBtn").onclick=()=>{A(!1)};let H=document.getElementById("profWritePathInput");H&&(H.onchange=()=>{B=H.value.trim()||"Tools/Testing/SmartTest.json"});let b=document.getElementById("profCopyDraftBtn");b&&_&&(b.onclick=()=>{bt(_,"已复制推荐 SmartTest JSON")});let T=document.getElementById("profWriteDraftBtn");T&&(T.onclick=()=>{(async()=>{let L=(H?.value||B).trim()||"Tools/Testing/SmartTest.json";await tt(`确定将自动生成的推荐分片配置写入仓库文件 ${L} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await A(!0,L)})()})},m=async()=>{x=!0;try{$(),l=await e.getTestProfiler(15,15)}catch(F){M(`加载测试性能画像失败：${F.message}`)}finally{x=!1;try{$()}catch(F){M(`渲染测试性能画像失败：${F.message}`)}}},w=async()=>{try{let F=g.split(/[,;\n]/).map(z=>z.trim()).filter(Boolean);p=await e.previewSmartTest({preset:h||void 0,changedPaths:F.length>0?F:void 0,forceFull:C}),$()}catch(F){M(`预览智能分片失败：${F.message}`)}},A=async(F,z)=>{try{u=await e.generateSmartTest({preset:h||void 0,writeFile:F,outputPath:z||B}),F?(M(u.writtenFilePath?`已写入 ${u.writtenFilePath}`:"已写入推荐配置文件"),await w()):$()}catch(U){M(`生成推荐分片配置失败：${U.message}`)}},E=()=>{We("testProfilerModal")};return Je({id:"testProfilerModal",onClose:E}),c.onclick=E,r.onclick=()=>{d==="smart"?w():m()},a.onclick=()=>{d="radar",$()},i.onclick=()=>{d="slow",$()},o.onclick=()=>{d="smart",$(),p||w()},{open:async()=>{d="radar",ze("testProfilerModal"),await m()},reset:()=>{l=null,p=null,u=null},close:E}}var Ao="agentboard.theme",ca=new Set,xn=pi(),Co=null,Lo=!1;function pi(){try{let e=window.localStorage.getItem(Ao);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function mi(e){try{window.localStorage.setItem(Ao,e)}catch{}}function Ro(){return xn}function pa(){return xn==="light"||xn==="dark"?xn:Co||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function ua(){let e=pa(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=xn,t.style.colorScheme=e;for(let n of ca)n(e,xn);return e}function Ho(){if(!Lo&&(Lo=!0,ua(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{xn==="system"&&ua()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Do(e){return xn=e,mi(e),ua()}function Wo(e){return ca.add(e),()=>ca.delete(e)}function ma(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var fi=new Set(["Draft","Blocked","Queued"]),gi=new Set(["Planning","Running","Waiting","MergeQueued"]),hi=new Set(["Done","Cancelled"]),Fo=8,Rt=null;function Gn(e){Rt&&Rt.container===e&&(e.removeEventListener("scroll",Rt.onScroll),e.removeEventListener("click",Rt.onClick),e.removeEventListener("keydown",Rt.onKeyDown),Rt.resizeObserver&&Rt.resizeObserver.disconnect(),Rt.scrollRafId!==null&&window.cancelAnimationFrame(Rt.scrollRafId),Rt.measureRafId!==null&&window.cancelAnimationFrame(Rt.measureRafId),Rt=null),delete e.dataset.vboardMounted}function jo(e,t){let n=Rt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function _o(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=Array.isArray(i?.tasks)?i.tasks:[],c=Array.isArray(i?.tags)?i.tags:[],d=new Map(c.map(T=>[T.id,T])),l=new Map;for(let T of i?.scheduledTasks||[])if(T.hasOverlapWarning&&T.lastTaskId){let L=l.get(T.lastTaskId)||[];L.push(T),l.set(T.lastTaskId,L)}let p=new Set(i?.staleSessionTaskIds||[]),u=i?.sessionActivities||{},h=i?.unreadMessageCounts||{},g=xi(r,i?.subtaskProgressByTaskId),C=Na(t.testQueue),B=Oa(o),x=o?.active??null,D=new Map(r.map(T=>[T.id,T])),$=i?.statusEnteredAtUtcByTaskId||{},k={boardState:t,taskById:D,tagById:d,blockingSchedulesByTaskId:l,staleSet:p,sessionActivities:u,unreadCounts:h,subtaskProgressMap:g,testRunByTaskMap:C,mergeEntryByTaskMap:B,activeMerge:x,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},K=T=>!T.isArchived&&(T.status==="Failed"||T.status==="PlanReady"||T.status==="Waiting"&&T.waitKind==="WorkflowApproval"),V=r.filter(K).sort((T,L)=>{let I=Oo(T,$),q=Oo(L,$);return I-q||T.id-L.id}),m=r.filter(T=>!T.isArchived&&!K(T)),w=qo(m),A=Uo(w),E=m.filter(T=>fi.has(T.status)).length,F=m.filter(T=>gi.has(T.status)).length,z=m.filter(T=>hi.has(T.status)).length,U=m.filter(T=>T.status==="Done").map(T=>T.id),O=r.filter(T=>!!T.isArchived),_=n.archivedSectionExpanded?O.length:i.archivedTaskCount??O.length,y=n.archivedSectionExpanded?qo(O,"desc"):[],f=Uo(y),S=vi(e,k,a),H=e.clientWidth||window.innerWidth||1024;S.lastContainerWidth>0&&Math.abs(H-S.lastContainerWidth)>12&&S.measuredHeights.clear(),S.lastContainerWidth=H,S.ctx=k,S.callbacks=a,S.mainParentIds=A,S.archivedParentIds=f,S.doneIds=U,S.sectionTaskIds={attention:V.map(T=>T.id),main:m.map(T=>T.id),archived:n.archivedSectionExpanded?O.map(T=>T.id):[]};let b=yi({attentionTasks:V,mainTasksCount:m.length,mainForest:w,mainParentIds:A,notStartedCount:E,inProgressCount:F,completedCount:z,doneIds:U,archivedCountDisplay:_,archivedForest:y,archivedParentIds:f,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:S.sectionTaskIds,containerWidth:H});S.orderedVisibleTaskIds=b.filter(T=>T.kind==="task-row").map(T=>T.task.id),S.items=b,ga(S),Os(S,!0)}function vi(e,t,n){if(Rt&&Rt.container===e&&e.dataset.vboardMounted==="1")return Rt;Gn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Os(o,!1)}))},onClick:r=>$i(r,o),onKeyDown:r=>Si(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),ga(o),Os(o,!0)):Os(o,!1)}),o.resizeObserver.observe(e)),Rt=o,o}function yi(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:c,completedCount:d,doneIds:l,archivedCountDisplay:p,archivedForest:u,archivedParentIds:h,archivedExpanded:g,collapsedTaskIds:C,selectedTaskIds:B,sectionTaskIds:x,containerWidth:D}=e,$=m=>{let w=x[m]||[];if(w.length===0)return"";let A=w.filter(z=>B.has(z)).length,E=A>0&&A===w.length,F=A>0&&A<w.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${m}" title="${E?"取消全选本分区工单":`全选本分区全部 ${w.length} 条工单`}">
        <input type="checkbox" class="section-select-check${F?" is-partial":""}" data-section-select="${m}" ${E?"checked":""} />
      </label>
    `},k=n.filter(m=>m.status==="Failed").length,K=n.filter(m=>m.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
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
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ye("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((m,w)=>{t.push({kind:"task-row",key:`task:att:${m.id}`,section:"attention",task:m,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:w===n.length-1,estimatedHeight:fa(m,D)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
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
    `});let V=No(i,C);if(V.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):V.forEach((m,w)=>{t.push({kind:"task-row",key:`task:main:${m.node.task.id}`,section:"main",task:m.node.task,depth:m.depth,hasChildren:m.hasChildren,isExpanded:m.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:m.node.parentInSameSection,isLastInSection:w===V.length-1,estimatedHeight:fa(m.node.task,D)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:g?48:44,isSolo:!g,hasItems:g&&u.length>0,isCollapsed:!g,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${g?"true":"false"}">
        <div class="board-section-title-group">
          ${g?$("archived"):""}
          <span class="section-collapse-caret">${ye(g?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${p}</span>
          <span class="text-faint">${g?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${g&&h.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ye("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ye("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),g){let m=No(u,C);m.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):m.forEach((w,A)=>{t.push({kind:"task-row",key:`task:arch:${w.node.task.id}`,section:"archived",task:w.node.task,depth:w.depth,hasChildren:w.hasChildren,isExpanded:w.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:w.node.parentInSameSection,isLastInSection:A===m.length-1,estimatedHeight:fa(w.node.task,D)})})}return t}function fa(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function ga(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function bi(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function Os(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=bi(e.offsets,a,n),c=r;for(;c<n-1&&e.offsets[c+1]<o;)c++;let d=Math.max(0,r-Fo),l=Math.min(n-1,c+Fo);if(!t&&d===e.lastRenderStart&&l===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=l;let p=[];for(let h=d;h<=l;h++)p.push(ki(e.items[h],e.ctx));let u=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(u)}px, 0)`,e.windowEl.innerHTML=p.join(""),Ln(),wi(e,d)}function wi(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let c=0;c<n.length;c++){let d=n[c],l=d.dataset.vkey;if(!l)continue;let p=d.offsetHeight;if(p>0){let u=e.measuredHeights.get(l);(u===void 0||Math.abs(u-p)>=1)&&(e.measuredHeights.set(l,p),i=!0)}}if(!i)return;ga(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function ki(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let c=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",l=e.hasItems?"is-has-items":"is-empty",p=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${c} ${l} ${p} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let c=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${c} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let c=0;c<n;c++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=Ti(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function $i(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let B=a.dataset.sectionSelect,x=t.sectionTaskIds[B]||[];t.callbacks.onToggleSectionSelection(x,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let c=n.closest(".card-open-folder-btn");if(c){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(c.dataset.taskId));return}let d=n.closest("[data-toggle-tree]");if(d){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(d.dataset.toggleTree));return}let l=n.closest(".card-force-wake");if(l){e.stopPropagation(),t.callbacks.onForceWake(Number(l.dataset.taskId));return}let p=n.closest(".card-archive-btn");if(p){e.stopPropagation(),t.callbacks.onArchiveTask(Number(p.dataset.taskId),p.dataset.nextArchived==="true");return}let u=n.closest(".card-approve-btn");if(u){e.stopPropagation(),t.callbacks.onApprovePlan(Number(u.dataset.taskId));return}let h=n.closest(".card-retry-btn");if(h){e.stopPropagation(),t.callbacks.onRetryTask(Number(h.dataset.taskId));return}let g=n.closest(".card-start-now-btn");if(g){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(g.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let B=[...t.doneIds];if(B.length===0)return;(async()=>await tt(`确定将当前看板中全部 ${B.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(B))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let C=n.closest(".task-row-card");if(C&&C.dataset.taskId){let B=Number(C.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(B,!t.ctx.selectedTaskIds.has(B),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(B)}}function Si(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function No(e,t){let n=[],a=(i,o)=>{for(let r of i){let c=r.children.length>0,d=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:c,isExpanded:d}),c&&d&&a(r.children,o+1)}};return a(e,0),n}function Oo(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function qo(e,t="asc"){let n=new Map(e.map(p=>[p.id,p])),a=new Map,i=[];for(let p of e)if(p.parentTaskId&&n.has(p.parentTaskId)&&p.parentTaskId!==p.id){let u=a.get(p.parentTaskId)||[];u.push(p),a.set(p.parentTaskId,u)}else i.push(p);let o=t==="desc"?(p,u)=>u.id-p.id:(p,u)=>p.id-u.id;i.sort(o);for(let p of a.values())p.sort((u,h)=>u.id-h.id);let r=new Set,c=(p,u)=>{r.add(p.id);let h=a.get(p.id)||[],g=[];for(let C of h)r.has(C.id)||g.push(c(C,!0));return{task:p,children:g,parentInSameSection:u}},d=i.map(p=>c(p,!1)),l=e.filter(p=>!r.has(p.id)).sort(o);for(let p of l)r.has(p.id)||d.push(c(p,!1));return d}function Uo(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function Ti(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",r=e.status==="Waiting"&&e.waitKind==="UserPaused",c=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],l=i&&(c==="WaitingVerify"||d?.kind==="WaitingTest"),p=i&&(o||l||c==="WaitingApproval"||e.status==="Running"&&!e.sessionId),u=p||r?!1:t.staleSet.has(e.id),h=(p||r)&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,g=t.unreadCounts[String(e.id)]||0,C=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,B=t.boardState.snapshot.mergeLockTaskId===e.id,x=t.testRunByTaskMap.get(e.id),D=r?"card-st-UserPaused":`card-st-${e.status}`,$=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",k=a.length>0?"card-schedule-warn":"",K=e.isArchived?"card-is-archived":"",V=t.selectedTaskIds.has(e.id),m=V?"card-is-selected":"",w="";n.isTreeSection&&(n.hasChildren?w=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ye(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:w='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let A="";e.status==="Failed"&&e.lastError?A=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(A=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let E=[];if(n.showEnteredWait){let y=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,f=Math.max(0,(Date.now()-new Date(y).getTime())/1e3);E.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ye("clock",12)}
        <span data-live-since="${s(y)}" data-live-prefix="已等待 ">已等待 ${s(ft(f))}</span>
      </span>
    `)}if(e.status==="Waiting")if(r){let y=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";E.push(`
        <span class="telemetry-pill is-paused" title="${s(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${ye("moon",12)}
          <span>💤 已休眠 · ${s(y)}</span>
        </span>
      `)}else if(o)E.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${ye("check",12)}
          <span>待人工审批</span>
        </span>
      `);else{let y=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(f=>`#${f}`).join(","):"信箱";E.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${ye("clock",12)}
          <span>等 ${s(y)} · ${s($s(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let F=xs(t.subtaskProgressMap.get(e.id),"row");if(F&&E.push(F),e.status==="MergeQueued"){let y=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,f=t.mergeEntryByTaskMap.get(e.id),S=Ms(y,f,x);S&&E.push(`<div class="row-progress-slot">${S}</div>`)}else{let y=is(x,e.status,!0);y&&E.push(`<div class="row-progress-slot">${y}</div>`)}let z=Ii(h,u);z&&E.push(z);let U=[];e.parentTaskId&&!n.parentInSameSection&&U.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ye("arrow-up",10)}#${e.parentTaskId}</span>`),g>0&&U.push(`<span class="tag tag-msg">${ye("mail",11)}<span>${g}</span></span>`),C>0&&U.push(`<span class="tag" title="含 ${C} 个附件">${ye("paperclip",11)}<span>${C}</span></span>`),e.requireWalkthrough?U.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${ye("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ye("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&U.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${ye("file-text",11)}<span>WT</span></span>`),B&&U.push(`<span class="tag tag-warn">${ye("lock",11)}<span>合并锁</span></span>`);for(let y of a)U.push(`<span class="tag tag-err" title="${s(y.overlapWarningMessage||"")}">${ye("alert",11)}<span>阻塞:${s(y.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&U.push('<span class="tag tag-plan">仅Plan</span>'),i){let y=sn(e.workflowId)||"Workflow";U.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(y)}</span>`),l?U.push('<span class="tag tag-plan">Verify步骤</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&U.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&U.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(y=>`#${y}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?U.push(`<span class="tag tag-hash">${s(nn(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&U.push(`<span class="tag tag-branch">分支@${s(nn(e.deliveredBranchHash))}</span>`);let O=(e.tagIds||[]).map(y=>t.tagById.get(y)).filter(y=>!!y);for(let y of O.slice(0,2))U.push(`<span class="tag tag-custom" style="border-color:${s(y.color)};color:${s(y.color)};">${s(y.name)}</span>`);O.length>2&&U.push(`<span class="tag">+${O.length-2}</span>`);let _=[];return _.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ye("folder",12)}</button>`),!e.isArchived&&Mi(e,t)&&_.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ye("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&_.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ye("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&_.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ye("check",11)}<span>批准开工</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&_.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ye("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&_.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ye("archive",12)}<span>归档</span></button>`),e.isArchived&&_.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ye("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${D} ${k} ${K} ${m}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${V?"checked":""} />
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
        <div class="row-meta">${U.join("")}</div>
        <span class="row-model-hint" title="优先级 P${e.priority} · 模型 ${s(e.model)}">P${e.priority} · ${s(e.model)}</span>
        ${_.length>0?`<div class="row-actions">${_.join("")}</div>`:""}
      </div>
    </article>
  `}function xi(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=Ts(o);r&&n.set(i,r)}return n}function Mi(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function Ii(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ye("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ye("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ye("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ye("alert",11)}<span>疑卡住</span></span>`:""}}var ha=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],va=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],ya=80,Hn=new Set,zt="full",Vo="",zo=0,Ko=0,gt=0,Lt=0,ba=0,hs=null;function vs(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Pi(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(i=>`<span class="badge badge-muted" title="输入 ${(i.inputTokens??0).toLocaleString()} / 输出 ${(i.outputTokens??0).toLocaleString()} / 缓存 ${(i.cachedTokens??0).toLocaleString()}">${s(i.key)}: ${vs(i.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(i=>`<span class="badge badge-info">${s(i.key)} (${i.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${vs(e.totalTokens)}</strong> <span class="text-faint">(入 ${vs(e.totalInputTokens)} / 出 ${vs(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${vs(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Ei=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Bi(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=va[va.length-1];for(let p of va)if(p>=o){r=p;break}let c=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/r)*r,l=[];for(let p=d;p<=t;p+=r){let u=(p-e)/a*100;u>=0&&u<=100&&l.push({ms:p,pct:u,label:ks(p,c)})}return(l.length===0||l[0].pct>14)&&l.unshift({ms:e,pct:0,label:ks(e,c)}),l[l.length-1].pct<86&&l.push({ms:t,pct:100,label:ks(t,c)}),l}function Go(e,t,n,a){hs&&(hs.disconnect(),hs=null),e.className="timeline-page";let i=Array.isArray(n)?n:[],o=Array.isArray(t?.tasks)?t.tasks:[],r=new Map(i.map(G=>[G.id,G])),c=new Date(t.windowStartUtc).getTime(),d=Math.max(c+6e4,new Date(t.windowEndUtc).getTime()),l=`${a.rangePreset}|${a.includeArchived}`;Vo!==l||Lt<=gt||gt<c-12e4||Lt>d+3e5?(Vo=l,gt=c,Lt=d):Math.abs(Lt-Ko)<9e4&&Math.abs(gt-zo)<9e4?(gt=c,Lt=d):(gt=Math.max(c,Math.min(gt,d-6e4)),Lt=Math.min(d,Math.max(gt+6e4,Lt))),zo=c,Ko=d;let p=t.excludedArchivedTaskCount??0,u=Ei.map(G=>`
    <button type="button" class="view-btn ${a.rangePreset===G.key?"active":""}" data-tl-range="${G.key}">${G.label}</button>
  `).join(""),h=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${p>0?` (${p})`:""}</button>`,g=ha.map(G=>`
      <button type="button" class="legend-item legend-toggle ${Hn.has(G.key)?"is-hidden":""}" data-series-toggle="${G.key}" title="点击开关该曲线">
        <i class="${G.swatchClass}" style="border-top-color:${G.color};"></i>
        <span>${s(G.label)}</span>
      </button>
    `).join(""),C=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(G=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Wn[G]};"></i>
      ${s(Tt[G])}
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
        ${h}
      </div>
    </section>

    ${Pi(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${g}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${zt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${zt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${zt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${zt==="mini"?"is-mini":zt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${C}
    </div>
  `;let B=e.querySelector("#tlWorkspace"),x=e.querySelector("#tlChartBand"),D=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),k=e.querySelector("#tlTopAxisTrack"),K=e.querySelector("#tlTopTicks"),V=e.querySelector("#tlBottomTicks"),m=e.querySelector("#tlScroll"),w=e.querySelector("#tlRowsHost"),A=e.querySelector("#tlCrosshairLine"),E=e.querySelector("#tlCrosshairPill"),F=e.querySelector("#tlChartTooltip"),z=Date.now(),U=t.concurrencySeries||[],O=U.map(G=>new Date(G.atUtc).getTime()),_=[],y=()=>k.getBoundingClientRect(),f=()=>window.innerWidth<=640?60:44,S=()=>{let G=Math.max(240,k.clientWidth||640);_=Bi(gt,Lt,G);let ne=_.map((Y,ce)=>`<span class="tl-tick-label ${ce===0&&Y.pct<4?"is-first":ce===_.length-1&&Y.pct>96?"is-last":""}" style="left:${Y.pct.toFixed(3)}%;">${s(Y.label)}</span>`).join("");K.innerHTML=ne,V.innerHTML=ne},H=()=>{if(zt==="collapsed")return;let G=Math.max(240,Math.floor($.clientWidth||k.clientWidth||640)),ne=zt==="mini"?64:154,Y=10,he=Math.max(24,ne-Y-8),fe=Math.max(1,Lt-gt),Z=ha.filter(Ue=>!Hn.has(Ue.key)),ge=U.reduce((Ue,Ge)=>Math.max(Ue,Ge.activeExecutionCount,Ge.activeTestCount??0,Ge.queuedTestCount??0,Ge.waitingCount,Ge.mergeQueuedCount,Ge.planReadyCount),0),J=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ge+1,2),oe=Ue=>(Ue-gt)/fe*G,re=Ue=>Y+he-Ue/J*he;D.innerHTML=`<span>${J}</span>${zt==="full"?`<span>${Math.round(J/2)}</span>`:""}<span>0</span>`;let ue=he/J,te=Math.min(3.2,Math.max(1.8,ue*.22)),$e=Y+2,ve=Y+he-1.5,xe=new Map;for(let Ue of Z)xe.set(Ue.key,new Array(U.length));for(let Ue=0;Ue<U.length;Ue++){let Ge=U[Ue],Oe=new Map;for(let et of Z){let at=et.pick(Ge),we=Oe.get(at)||[];we.push(et),Oe.set(at,we)}for(let[et,at]of Oe.entries()){let we=re(et),de=at.length;for(let Se=0;Se<de;Se++){let Le=we;de>1?Le=et===0?ve-(de-1-Se)*te:we+(Se-(de-1)/2)*te:et===0&&(Le=ve),xe.get(at[Se].key)[Ue]=Math.max($e,Math.min(ve,Le))}}}let Ce=Ue=>{if(U.length===0)return"";let Ge=xe.get(Ue.key);if(!Ge||Ge.length===0)return"";let Oe=`M ${oe(O[0]).toFixed(1)} ${Ge[0].toFixed(1)}`;for(let et=1;et<U.length;et++){let at=Ge[et-1].toFixed(1),we=oe(O[et]).toFixed(1),de=Ge[et].toFixed(1);Oe+=` L ${we} ${at} L ${we} ${de}`}return Oe},je=()=>{if(U.length===0||Hn.has("active"))return"";let Ue=`M ${oe(O[0]).toFixed(1)} ${re(U[0].activeExecutionCount).toFixed(1)}`;for(let at=1;at<U.length;at++){let we=re(U[at-1].activeExecutionCount).toFixed(1),de=oe(O[at]).toFixed(1),Se=re(U[at].activeExecutionCount).toFixed(1);Ue+=` L ${de} ${we} L ${de} ${Se}`}let Ge=oe(O[U.length-1]).toFixed(1),Oe=oe(O[0]).toFixed(1),et=(Y+he).toFixed(1);return`${Ue} L ${Ge} ${et} L ${Oe} ${et} Z`},Ve=_.map(Ue=>{let Ge=Ue.pct/100*G;return`<line x1="${Ge.toFixed(1)}" y1="${Y}" x2="${Ge.toFixed(1)}" y2="${(Y+he).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ft=[0,Math.round(J/2),J].filter((Ue,Ge,Oe)=>Oe.indexOf(Ue)===Ge).map(Ue=>{let Ge=re(Ue);return`<line x1="0" y1="${Ge.toFixed(1)}" x2="${G}" y2="${Ge.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),wt=re(t.maxConcurrency),Fe=je(),Nt=Z.map(Ue=>{let Ge=Ce(Ue);if(!Ge)return"";let Oe=Ue.dashArray?` stroke-dasharray="${Ue.dashArray}"`:"";return`<path d="${Ge}" fill="none" stroke="${Ue.color}" stroke-width="${Ue.strokeWidth}"${Oe} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${G}" height="${ne}" viewBox="0 0 ${G} ${ne}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ft}
        ${Ve}
        <line x1="0" y1="${wt.toFixed(1)}" x2="${G}" y2="${wt.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Fe?`<path d="${Fe}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Nt}
      </svg>
    `},b=()=>{let G=o.length;if(G===0){w.style.paddingTop="0px",w.style.paddingBottom="0px",w.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let ne=f(),Y=Math.max(1,Lt-gt),ce=G>ya,he=0,fe=G;if(ce){let J=m.clientHeight||480,oe=Math.ceil(J/ne);he=Math.max(0,Math.floor(m.scrollTop/ne)-8),fe=Math.min(G,he+oe+16),w.style.paddingTop=`${he*ne}px`,w.style.paddingBottom=`${Math.max(0,G-fe)*ne}px`}else w.style.paddingTop="0px",w.style.paddingBottom="0px";let Z=_.map(J=>`<span class="gantt-gridline" style="left:${J.pct.toFixed(3)}%;"></span>`).join(""),ge=o.slice(he,fe);w.innerHTML=ge.map(J=>{let oe=(J.tagIds||[]).slice(0,1).map(te=>{let $e=r.get(te);return $e?`<span class="tag tag-custom" style="border-color:${s($e.color)};color:${s($e.color)};">${s($e.name)}</span>`:""}).join(""),re=(J.spans||[]).map(te=>{let $e=new Date(te.startedAtUtc).getTime(),ve=te.endedAtUtc?new Date(te.endedAtUtc).getTime():z;if(ve<=gt||$e>=Lt)return"";let xe=Math.max(gt,$e),Ce=Math.min(Lt,ve);if(Ce<=xe)return"";let je=(xe-gt)/Y*100,Ve=Math.max(.45,(Ce-xe)/Y*100),Ft=Wn[te.status]||"#64748b",wt=Math.max(0,(ve-$e)/1e3),Fe=`${Tt[te.status]||te.status}（第 ${te.attempt} 次）
${Ze(te.startedAtUtc)} ~ ${te.endedAtUtc?Ze(te.endedAtUtc):"进行中"}
耗时：${ft(wt)}${te.note?`
说明：${te.note}`:""}`;return`<div class="gantt-seg" style="left:${je.toFixed(3)}%;width:${Ve.toFixed(3)}%;background:${Ft};" title="${s(Fe)}"></div>`}).join(""),ue=J.currentStatus==="Failed"?"task-key-err":J.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${J.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${J.taskId}</span>
              <span class="gantt-title" title="${s(J.title)}">${s(J.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(J.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(Tt[J.currentStatus]||J.currentStatus)}</span>
              ${oe}
            </div>
          </div>
          <div class="gantt-track">
            ${Z}
            <div class="gantt-bar-wrap">${re}</div>
          </div>
        </div>
      `}).join("")},T=()=>{S(),H(),b()},L=(G,ne)=>{let Y=y(),ce=B.getBoundingClientRect();if(Y.width<=0)return;let he=G-Y.left;if(he<0||he>Y.width){I();return}let fe=Y.left-ce.left+he,Z=(zt==="collapsed"?k:x).getBoundingClientRect().top-ce.top,ge=m.getBoundingClientRect().bottom-ce.top;A.style.top=`${Math.max(0,Math.round(Z))}px`,A.style.height=`${Math.max(0,Math.round(ge-Z))}px`,A.style.transform=`translateX(${fe.toFixed(1)}px)`,A.classList.remove("hidden");let J=he/Y.width,oe=gt+J*(Lt-gt);E.textContent=Xs(oe);let re=Math.max(58,Math.min(Y.width-58,he));if(E.style.left=`${re.toFixed(0)}px`,E.classList.remove("hidden"),ne&&U.length>0&&zt!=="collapsed"){let ue=0;for(let Ve=0;Ve<O.length&&O[Ve]<=oe;Ve++)ue=Ve;let te=U[ue],$e=ha.map(Ve=>`
        <div class="chart-tooltip-row" ${Hn.has(Ve.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ve.color};"></i>${s(Ve.label)}</span>
          <span class="chart-tooltip-val">${Ve.pick(te)}</span>
        </div>
      `).join("");F.innerHTML=`
        <div class="chart-tooltip-time">${s(Xs(oe))}</div>
        ${$e}
      `,F.classList.remove("hidden");let ve=F.offsetWidth||180,xe=x.getBoundingClientRect().top-ce.top+8,Ce=fe+12,je=Ce+ve>ce.width-8?Math.max(8,fe-ve-12):Ce;F.style.top=`${Math.round(xe)}px`,F.style.left=`${Math.round(je)}px`}else F.classList.add("hidden")},I=()=>{A.classList.add("hidden"),E.classList.add("hidden"),F.classList.add("hidden")},q=(G,ne=.5)=>{let Y=Math.max(6e4,d-c),ce=Lt-gt,he=Math.min(Y,6e4),fe=Math.max(he,Math.min(Y,ce*G)),ge=gt+ce*ne-fe*ne,J=ge+fe;ge<c&&(ge=c,J=Math.min(d,ge+fe)),J>d&&(J=d,ge=Math.max(c,J-fe)),gt=ge,Lt=J,T()},P=()=>{gt=c,Lt=d,T()},W=e.querySelector("#tlToggleArchivedBtn");W&&(W.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(G=>{G.onclick=()=>{let ne=G.dataset.tlRange;ne&&ne!==a.rangePreset&&a.onChangeRangePreset(ne)}}),e.querySelectorAll("[data-series-toggle]").forEach(G=>{G.onclick=()=>{let ne=G.dataset.seriesToggle;Hn.has(ne)?(Hn.delete(ne),G.classList.remove("is-hidden")):(Hn.add(ne),G.classList.add("is-hidden")),H()}}),e.querySelectorAll("[data-chart-mode]").forEach(G=>{G.onclick=()=>{zt=G.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ne=>ne.classList.toggle("active",ne===G)),x.classList.toggle("is-mini",zt==="mini"),x.classList.toggle("is-collapsed",zt==="collapsed"),T()}}),e.querySelector("#tlZoomInBtn").onclick=()=>q(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>q(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>P(),k.ondblclick=()=>P();let R=null,X=0,ee=0;k.onmousedown=G=>{R=G.clientX,X=gt,ee=Lt;let ne=ce=>{if(R===null)return;let he=Math.max(1,k.clientWidth),fe=ce.clientX-R,Z=ee-X,ge=-(fe/he)*Z,J=X+ge,oe=ee+ge;J<c&&(J=c,oe=c+Z),oe>d&&(oe=d,J=Math.max(c,d-Z)),gt=J,Lt=oe,T()},Y=()=>{R=null,window.removeEventListener("mousemove",ne),window.removeEventListener("mouseup",Y)};window.addEventListener("mousemove",ne),window.addEventListener("mouseup",Y)};let N=(G,ne)=>{if(ne&&!G.ctrlKey&&!G.metaKey)return;G.preventDefault();let Y=y(),ce=Y.width>0?Math.max(0,Math.min(1,(G.clientX-Y.left)/Y.width)):.5;q(G.deltaY>0?1.35:.74,ce)};if(k.addEventListener("wheel",G=>N(G,!1),{passive:!1}),B.addEventListener("wheel",G=>N(G,!0),{passive:!1}),$.onmousemove=G=>L(G.clientX,!0),m.onmousemove=G=>L(G.clientX,!1),B.onmouseleave=()=>I(),w.onclick=G=>{let ne=G.target.closest(".gantt-row");ne&&ne.dataset.taskId&&a.onSelectTask(Number(ne.dataset.taskId))},m.onscroll=()=>{ba=m.scrollTop,o.length>ya&&b()},T(),m.scrollTop=ba,o.length>ya&&ba>0&&b(),typeof ResizeObserver<"u"){let G=Math.floor(k.clientWidth);hs=new ResizeObserver(()=>{let ne=Math.floor(k.clientWidth);ne>0&&Math.abs(ne-G)>=6&&(G=ne,T())}),hs.observe(k)}}var Jo="agentboard.workflow.nodes.v1",qs="agentboard.workflow.clipboard.v1",gn=null,wa=new Set,Qo=!1;function Mn(e){return JSON.parse(JSON.stringify(e))}function Ci(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Jo&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function ka(){for(let e of wa)try{e()}catch{}}function Xo(e){if(wa.add(e),!Qo&&typeof window<"u"){Qo=!0;try{window.addEventListener("storage",t=>{t.key===qs&&(gn=Zo(),ka())})}catch{}}return()=>{wa.delete(e)}}function Zo(){try{let e=window.localStorage.getItem(qs);if(!e)return null;let t=JSON.parse(e);return Ci(t)?t:null}catch{return null}}function Us(){if(gn)return gn;let e=Zo();return e&&(gn=e),gn}function er(){gn=null;try{window.localStorage.removeItem(qs)}catch{}ka()}function tr(e){gn=Mn(e);try{window.localStorage.setItem(qs,JSON.stringify(gn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(gn,null,2)).catch(()=>{})}catch{}ka()}function Li(e){let t=[],n=(a,i,o,r)=>{let c=(i||"").trim();c&&t.push({edgeKind:a,target:c,branchName:o,exitName:r})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,i]of Object.entries(e.exits||{}))n("subflowExit",i,void 0,a);return t}function Ai(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,i;for(;(i=a.exec(n))!==null;)t.add(i[1]);for(let o of e){if(!o.when)continue;let r=/\binputs\.([a-zA-Z0-9_-]+)/g,c;for(;(c=r.exec(o.when))!==null;)t.add(c[1])}return t}function $a(e,t,n){let a=new Set(t),i=(e.steps||[]).filter(D=>a.has(D.id));if(i.length===0)return null;let o=new Map,r=new Map;for(let D of i)o.set(D.id,0),r.set(D.id,[]);let c=[];for(let D of i)for(let $ of Li(D))a.has($.target)?$.target!==D.id&&(r.get(D.id).push($.target),o.set($.target,(o.get($.target)||0)+1)):jn($.target)||c.push({fromStepId:D.id,edgeKind:$.edgeKind,branchName:$.branchName,exitName:$.exitName,originalTarget:$.target});let d=i.filter(D=>(o.get(D.id)||0)===0).map(D=>D.id),l=[],p=[...d],u=new Set(p),h=new Map(o);for(;p.length>0;){let D=p.shift();l.push(D);for(let $ of r.get(D)||[]){let k=(h.get($)||1)-1;h.set($,k),k<=0&&!u.has($)&&(u.add($),p.push($))}}for(let D of i)u.has(D.id)||l.push(D.id);let g=new Map(i.map(D=>[D.id,D])),C=l.map(D=>Mn(g.get(D))),B=Ai(C),x={};for(let D of B)e.inputs&&e.inputs[D]&&(x[D]=Mn(e.inputs[D]));return{type:Jo,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:C,referencedInputs:x,entryStepIds:d.length>0?d:[C[0].id],danglingEdges:c}}function Yo(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function nr(e,t){let n=Object.keys(t).filter(r=>t[r]!==r);if(n.length===0)return e;n.sort((r,c)=>c.length-r.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(Yo).join("|")})(\\.|\\s*\\}\\})`,"g"),i=new RegExp(`(\\bsteps\\.)(${n.map(Yo).join("|")})(\\.)`,"g"),o=(r,c)=>{if(typeof r=="string"){let d=r.replace(a,(l,p,u,h)=>`${p}${t[u]||u}${h}`);return c==="expression"&&(d=d.replace(i,(l,p,u,h)=>`${p}${t[u]||u}${h}`)),d}if(Array.isArray(r))return r.map(d=>o(d));if(r&&typeof r=="object"){let d={};for(let[l,p]of Object.entries(r))l==="againstStepId"&&typeof p=="string"&&t[p]?d[l]=t[p]:d[l]=o(p,l);return d}return r};return o(e)}function Ri(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),i=2;for(;t.has(`${a}_${i}`);)i++;let o=`${a}_${i}`;return t.add(o),o}function sr(e,t,n={}){let a=Mn(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let i=new Set(a.steps.map($=>$.id)),o=new Set(i),r=new Set(t.steps.map($=>$.id)),c={};for(let $ of t.steps)c[$.id]=Ri($.id,o);let d={},l=($,k,K,V,m)=>{let w=d[$]||[];w.push({fromStepId:$,edgeKind:k,branchName:V,exitName:m,originalTarget:K,suggestedTarget:i.has(K)?K:void 0}),d[$]=w},p=($,k,K,V,m)=>{let w=(K||"").trim();if(w){if(jn(w))return w;if(r.has(w))return c[w];l($,k,w,V,m)}},u=[];for(let $ of t.steps){let k=nr(Mn($),c),K=c[$.id];if(k.id=K,k.next&&(k.next=p(K,"next",k.next)),k.onApprove&&(k.onApprove=p(K,"onApprove",k.onApprove)),k.onReject&&(k.onReject=p(K,"onReject",k.onReject)),k.onPass&&(k.onPass=p(K,"onPass",k.onPass)),k.onFail&&(k.onFail=p(K,"onFail",k.onFail)),k.onMergeFail&&(k.onMergeFail=p(K,"onMergeFail",k.onMergeFail)),k.onMaxIterations&&(k.onMaxIterations=p(K,"onMaxIterations",k.onMaxIterations)),Array.isArray(k.branches)&&(k.branches=k.branches.map(V=>({...V,target:p(K,"decisionBranch",V.target,V.name)||""}))),k.exits&&typeof k.exits=="object"){let V={};for(let[m,w]of Object.entries(k.exits)){let A=p(K,"subflowExit",w,void 0,m);A&&(V[m]=A)}k.exits=V}u.push(k)}let h=null,g=t.entryStepIds[0]?c[t.entryStepIds[0]]:u[0]?.id;if(n.anchorStepId&&g){let $=a.steps.find(k=>k.id===n.anchorStepId);if($){let k=Qt($.kind);k==="agent"?($.next=g,h=$.id):k==="approval"?($.onApprove=g,h=$.id):(k==="verify"||k==="publish")&&($.onPass=g,h=$.id)}}a.steps.push(...u),!a.entry&&g&&(a.entry=g);let C=[];for(let[$,k]of Object.entries(t.referencedInputs||{}))a.inputs[$]||(a.inputs[$]=Mn(k),C.push($));let B=Object.entries(c).filter(([$,k])=>$!==k).length,x=Object.values(d).reduce(($,k)=>$+k.length,0),D=[`已粘贴 ${u.length} 个节点`];return B>0&&D.push(`重命名 ${B} 个冲突 ID`),C.length>0&&D.push(`自动导入 ${C.length} 个 inputs`),h&&D.push(`已接在 ${h} 后`),x>0&&D.push(`${x} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:u.map($=>$.id),renamedMap:c,importedInputNames:C,danglingByStep:d,anchoredFrom:h,summary:D.join(" · ")}}function ar(e,t,n,a){let i=$a(e,t,e.id);if(!i||i.steps.length===0)return null;let o=new Set(i.steps.map(l=>l.id)),r=[],c=l=>{let p=l.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return r.includes(p)||r.push(p),p},d=Mn(i.steps).map(l=>{let p=(u,h,g)=>{let C=(h||"").trim();return C?o.has(C)||jn(C)?C:c(g||(u==="onFail"||u==="onReject"?"fail":"done")):void 0};if(l.next&&(l.next=p("next",l.next)),l.onApprove&&(l.onApprove=p("onApprove",l.onApprove)),l.onReject&&(l.onReject=p("onReject",l.onReject)),l.onPass&&(l.onPass=p("onPass",l.onPass)),l.onFail&&(l.onFail=p("onFail",l.onFail)),l.onMergeFail&&(l.onMergeFail=p("onMergeFail",l.onMergeFail)),l.onMaxIterations&&(l.onMaxIterations=p("onMaxIterations",l.onMaxIterations)),l.exits&&typeof l.exits=="object"){let u={};for(let[h,g]of Object.entries(l.exits)){let C=p("subflowExit",g,h);C&&(u[h]=C)}l.exits=u}return Array.isArray(l.branches)&&(l.branches=l.branches.map(u=>({...u,target:p("decisionBranch",u.target,u.name)||c(u.name||"done")}))),l});return r.length===0&&r.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:i.entryStepIds[0]||d[0].id,maxTotalSteps:25,inputs:i.referencedInputs,exits:r,steps:d}}function or(e,t,n){let a=n.trim();if(!a||a===t)return e;let i={[t]:a},o=nr(Mn(e),i);o.entry===t&&(o.entry=a);for(let r of o.steps||[]){if(r.id===t&&(r.id=a),r.next===t&&(r.next=a),r.onApprove===t&&(r.onApprove=a),r.onReject===t&&(r.onReject=a),r.onPass===t&&(r.onPass=a),r.onFail===t&&(r.onFail=a),r.onMergeFail===t&&(r.onMergeFail=a),r.onMaxIterations===t&&(r.onMaxIterations=a),Array.isArray(r.branches))for(let c of r.branches)c.target===t&&(c.target=a);if(r.exits)for(let c of Object.keys(r.exits))r.exits[c]===t&&(r.exits[c]=a)}return o}var Hi=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function tn(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var ut=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),Mt=(e,t,n,a,i={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${i.type||"text"}"${i.cls?` class="${i.cls}"`:""} value="${s(String(n))}"${i.ph?` placeholder="${s(i.ph)}"`:""}${i.min!==void 0?` min="${i.min}"`:""}${i.max!==void 0?` max="${i.max}"`:""}${a?" disabled":""}/></label>`,ot=(e,t,n,a,i="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${i?` ${i}`:""}${a?" disabled":""}>${n}</select></label>`;function hn(e,t,n){let a=(t||"").trim(),i=[["","— 未连接 —"]],o=new Set(["","$escalate","$fail"]);for(let r of e.steps||[])r.id!==n&&(o.add(r.id),i.push([r.id,r.title?`${r.id} (${r.title})`:r.id]));if(e.kind?.toLowerCase()==="subflow")for(let r of e.exits||[])o.add(r),i.push([r,`出口: ${r}`]);return i.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!o.has(a)&&i.push([a,`${a} (未定义)`]),ut(i,a)}function rr(e,t,n,a){let i=e||[],o=i.map(d=>`<span class="wf-skill-tag"><span>${s(d)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(d)}">×</button>`}</span>`).join(""),r=t.filter(d=>!i.includes(d.canonicalRef)&&!i.includes(d.bareId)),c=!n&&i.length<5?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${i.length}/5)…</option>${r.map(d=>`<option value="${s(d.canonicalRef)}">[${s(d.layer)}] ${s(d.name||d.bareId)} (${(d.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${o||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${c}</div>`}function ir(e,t,n){let a=t?" disabled":"",i=e.map((o,r)=>{let c=tn(o.kind||"artifact_exists")||"artifact_exists",d="";return c==="artifact_exists"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${r}"${a}>${ut([["","scope: storage"],["workspace","workspace"],["auto","auto"]],tn(o.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${r}"${o.nonEmpty?" checked":""}${a}/>非空</label></div>`:c==="verdict"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${r}" value="${s((o.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${r}" value="${s((o.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`:c==="reviewer_independent"?d=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${r}" value="${s(o.againstStepId||"")}" placeholder="againstStepId"${a}/>`:c==="test_passed"?d=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${r}" value="${s(o.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:c==="expression"&&(d=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${r}" value="${s(o.expression||"")}" placeholder="安全布尔表达式"${a}/>`),`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${r}"${a}>${ut(Hi,c)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${r}" data-ck-group="${n}">✕</button>`}</div>${d}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${i||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function lr(e){let t=[],n=()=>{for(let d of t)try{d.destroy()}catch{}t=[]},a=(d,l,p,u,h)=>{let g=d.querySelector(`[data-ck-container="${l}"]`);g&&(g.querySelector(`[data-ck-add="${l}"]`)?.addEventListener("click",()=>{h.onMutate(C=>u(C,[...p(C),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),g.querySelectorAll(`[data-ck-rm][data-ck-group="${l}"]`).forEach(C=>{C.onclick=()=>{let B=Number(C.dataset.ckRm);h.onMutate(x=>u(x,p(x).filter((D,$)=>$!==B)))}}),g.querySelectorAll("[data-ck-field]").forEach(C=>{C.onchange=()=>{let B=Number(C.dataset.ckIdx),x=C.dataset.ckField;h.onMutate(D=>{let $=[...p(D)];if(x==="kind"){let k=C.value.trim()||"artifact_exists";$[B]=k==="artifact_exists"?{kind:k,artifactPath:"",nonEmpty:!0}:{kind:k}}else{let k={...$[B]||{kind:"artifact_exists"}};x==="nonEmpty"?k.nonEmpty=C.checked:x==="passValues"||x==="failValues"?k[x]=C.value.split(",").map(K=>K.trim()).filter(Boolean):k[x]=C.value.trim()||void 0,$[B]=k}u(D,$)})}}))},i=(d,l,p,u,h,g)=>{if(h.readOnly){l&&(l.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(u||"继承默认模型")}</div>`);return}d&&$n(d,h.boardState,{adapterName:p||"auto",model:u||""},{onSelectTier:C=>g(C),onOpenTierConfig:h.onOpenUserTierConfig}),l&&t.push(qt(l,{transport:h.transport,boardState:h.boardState,adapterName:p||h.boardState?.config?.defaultAdapter||"antigravity",value:u||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:C=>g(C||void 0)}))},o=d=>{let{def:l,readOnly:p,skills:u,schema:h}=d,g=p?" disabled":"",C=l.defaults||{},B=C.knowledge||{},x=Object.entries(l.inputs||{}),D=l.exits||[],$=h?.availableAdapters?.length?h.availableAdapters:(d.boardState?.adapters||[]).map(m=>m.name),k=h?.verifyPresets?.length?h.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=(l.steps||[]).some(m=>Qt(m.kind)==="verify"&&(m.verifyMode==="Command"||(m.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${l.steps?.length||0} 步骤</span></div><div class="action-bar">${p?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(p?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(K?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+Mt("名称","wfMetaName",l.name||"",p)+`<div class="wf-insp-row">${Mt("流程 ID","wfMetaId",l.id||"",p,{cls:"mono"})}${ot("类型","wfMetaKind",ut([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(l.kind||"workflow").toLowerCase()),p)}</div><div class="wf-insp-row">${ot("入口步骤","wfMetaEntry",ut((l.steps||[]).map(m=>[m.id,m.id]),l.entry||""),p)}${Mt("最大步数","wfMetaMaxSteps",l.maxTotalSteps??50,p,{type:"number",min:1,max:200})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${g}>${s(l.description||"")}</textarea></label></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${ot("默认 Adapter","wfDefAdapter",ut([["","自动"],...$.map(m=>[m,m])],C.adapter||""),p)}${ot("VerifyPreset","wfDefVerifyPreset",ut([["","默认"],...k.map(m=>[m,m])],C.verifyPreset||""),p)}</div><div class="wf-insp-row">${ot("Workspace","wfDefWorkspace",ut([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],tn(C.workspace)),p)}${ot("Session","wfDefSession",ut([["","未指定"],["reuse","reuse"],["fresh","fresh"]],tn(C.session)),p)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills</span>${rr(C.skills||[],u,p,"defaults")}</div><div class="wf-insp-subbox"><label class="checkbox-inline"><input id="wfDefKnowEnabled" type="checkbox"${B.enabled?" checked":""}${g}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(B.enabled?`<div class="wf-insp-row" style="margin-top:6px;">${ot("来源","wfDefKnowSource",ut(["all","lesson","task","audit","workflow"].map(m=>[m,m]),B.sourceKind||"all"),p)}${Mt("条数","wfDefKnowMaxItems",B.maxItems??5,p,{type:"number",min:1,max:20})}${Mt("字节","wfDefKnowMaxBytes",B.maxBytes??2048,p,{type:"number",min:256,max:16384})}</div>${Mt("查询词","wfDefKnowQuery",B.query||"",p,{ph:"默认按任务标题检索"})}`:"")+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${p?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(x.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':x.map(([m,w])=>`<div class="wf-kv-card" data-input-name="${s(m)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(m)}" value="${s(m)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${g}/><select data-in-field="type"${g}>${ut([["string","string"],["boolean","boolean"],["number","number"]],w.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${w.required?" checked":""}${g}/>必填</label>${p?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(m)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(w.default??"")}" placeholder="默认值"${g}/><input type="text" data-in-field="description" value="${s(w.description||"")}" placeholder="说明"${g}/></div></div>`).join(""))+"</div></div>"+((l.kind||"").toLowerCase()==="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${p?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${D.map(m=>`<span class="wf-skill-tag mono">${s(m)}${p?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(m)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>d.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),i(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),C.adapter||"",C.model||"",d,m=>{d.onMutate(w=>{w.defaults={...w.defaults||{},model:m}})}),p)return;let V=(m,w)=>{let A=e.querySelector(`#${m}`);A&&(A.onchange=()=>d.onMutate(E=>w(E,A.value)))};V("wfMetaName",(m,w)=>{m.name=w.trim()}),V("wfMetaId",(m,w)=>{w.trim()&&(m.id=w.trim())}),V("wfMetaKind",(m,w)=>{m.kind=w,w==="subflow"&&(!m.exits||m.exits.length===0)&&(m.exits=["done"])}),V("wfMetaEntry",(m,w)=>{m.entry=w}),V("wfMetaMaxSteps",(m,w)=>{let A=Number(w);m.maxTotalSteps=Number.isFinite(A)&&A>0?A:50}),V("wfMetaDesc",(m,w)=>{m.description=w.trim()}),V("wfDefAdapter",(m,w)=>{m.defaults={...m.defaults||{},adapter:w||void 0}}),V("wfDefVerifyPreset",(m,w)=>{m.defaults={...m.defaults||{},verifyPreset:w||void 0}}),V("wfDefWorkspace",(m,w)=>{m.defaults={...m.defaults||{},workspace:w||void 0}}),V("wfDefSession",(m,w)=>{m.defaults={...m.defaults||{},session:w||void 0}}),e.querySelector("#wfDefKnowEnabled")?.addEventListener("change",m=>{let w=m.target.checked;d.onMutate(A=>{A.defaults={...A.defaults||{},knowledge:w?{...A.defaults?.knowledge||{},enabled:!0}:void 0}})}),V("wfDefKnowSource",(m,w)=>{m.defaults={...m.defaults||{},knowledge:{...m.defaults?.knowledge||{},enabled:!0,sourceKind:w}}}),V("wfDefKnowMaxItems",(m,w)=>{m.defaults={...m.defaults||{},knowledge:{...m.defaults?.knowledge||{},enabled:!0,maxItems:Number(w)||5}}}),V("wfDefKnowMaxBytes",(m,w)=>{m.defaults={...m.defaults||{},knowledge:{...m.defaults?.knowledge||{},enabled:!0,maxBytes:Number(w)||2048}}}),V("wfDefKnowQuery",(m,w)=>{m.defaults={...m.defaults||{},knowledge:{...m.defaults?.knowledge||{},enabled:!0,query:w.trim()||void 0}}}),e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",m=>{let w=m.target.value;w&&d.onMutate(A=>{let E=[...A.defaults?.skills||[]];!E.includes(w)&&E.length<5&&E.push(w),A.defaults={...A.defaults||{},skills:E}})}),e.querySelectorAll("[data-rm-skill]").forEach(m=>{m.onclick=()=>d.onMutate(w=>{w.defaults={...w.defaults||{},skills:(w.defaults?.skills||[]).filter(A=>A!==m.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{d.onMutate(m=>{m.inputs=m.inputs||{};let w=Object.keys(m.inputs).length+1;for(;m.inputs[`param_${w}`];)w++;m.inputs[`param_${w}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(m=>{m.onclick=()=>d.onMutate(w=>{w.inputs&&delete w.inputs[m.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(m=>{let w=m.dataset.inputName,A=m.querySelector("[data-in-rename]");A&&(A.onchange=()=>{let E=A.value.trim();if(!E||E===w){A.value=w;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(E)){M("输入参数名仅支持字母、数字、下划线和短横线"),A.value=w;return}if(l.inputs&&l.inputs[E]!==void 0){M(`输入参数 '${E}' 已存在`),A.value=w;return}d.onMutate(F=>{if(!F.inputs||F.inputs[w]===void 0)return;let z={};for(let[U,O]of Object.entries(F.inputs))z[U===w?E:U]=O;F.inputs=z})}),m.querySelectorAll("[data-in-field]").forEach(E=>{E.onchange=()=>d.onMutate(F=>{F.inputs=F.inputs||{};let z={...F.inputs[w]||{type:"string"}},U=E.dataset.inField;U==="required"?z.required=E.checked:U==="default"?z.default=E.value===""?void 0:E.value:U==="type"?z.type=E.value:U==="description"&&(z.description=E.value.trim()||void 0),F.inputs[w]=z})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{d.onMutate(m=>{m.exits=[...m.exits||[]];let w=m.exits.length+1;for(;m.exits.includes(`exit_${w}`);)w++;m.exits.push(`exit_${w}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(m=>{m.onclick=()=>d.onMutate(w=>{w.exits=(w.exits||[]).filter(A=>A!==m.dataset.rmExit)})})},r=(d,l)=>{let{def:p,readOnly:u,skills:h,schema:g,subflows:C}=d,B=u?" disabled":"",x=Qt(l.kind),D=d.danglingByStep[l.id]||[],$=g?.availableAdapters?.length?g.availableAdapters:(d.boardState?.adapters||[]).map(y=>y.name),k=g?.verifyPresets?.length?g.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],K=g?.checkPresets||[],V=tn(l.verifyMode||l.mode||"test_queue")||"test_queue",m=tn(l.deliverMode||l.mode||"auto")||"auto",w=tn(l.publishMode||l.mode||"push_branch")||"push_branch",A=[...Object.keys(p.inputs||{}).map(y=>`{{inputs.${y}}}`),...(p.steps||[]).filter(y=>y.id!==l.id).slice(0,4).map(y=>`{{steps.${y.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}"],E=D.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${D.length} 条悬空出边</div>${D.map((y,f)=>`<div class="wf-dangling-row"><span><code>${s(y.edgeKind)}</code> 原→<code>${s(y.originalTarget)}</code></span><div class="action-bar">${!u&&y.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${f}">一键连向 ${s(y.suggestedTarget)}</button>`:""}${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${f}">忽略</button>`}</div></div>`).join("")}</div>`:"",F="";if(x==="agent"){let y=l.outputs||[];F=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${ot("Adapter","wfStepAdapter",ut([["","继承"],...$.map(f=>[f,f])],l.adapter||""),u)}${ot("Workspace","wfStepWorkspace",ut([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],tn(l.workspace)),u)}${ot("Session","wfStepSession",ut([["","继承"],["reuse","reuse"],["fresh","fresh"]],tn(l.session)),u)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills</span>${rr(l.skills||[],h,u,"step")}</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>`+(u?"":`<div class="wf-var-chips">${A.map(f=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(f)}">${s(f)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${B}>${s(l.prompt||"")}</textarea><div class="wf-insp-row">${ot("证据类型","wfStepEvidence",ut(["","none","plan","review","code","walkthrough","artifact"].map(f=>[f,f||"默认"]),tn(l.evidenceKind)),u)}${ot("治理桥接","wfStepBridge",ut(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(f=>[f,f||"无"]),tn(l.governanceBridge)),u)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(y.map((f,S)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${S}" value="${s(f.path)}" placeholder="plan.md"${B}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${S}"${f.required!==!1?" checked":""}${B}/>必填</label>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${S}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${ot("匹配模式","wfExitMatch",ut([["all","all (全部满足)"],["any","any (任一满足)"]],(l.exitConditions?.match||"all").toLowerCase()),u)}${Mt("最大拒退","wfExitMaxRej",l.exitConditions?.maxRejections??3,u,{type:"number",min:1,max:10})}</div>${ir(l.exitConditions?.checks||[],u,"exit")}</div>`}else if(x==="approval")F=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${B}>${s(l.prompt||"")}</textarea></label>${Mt("关联产物路径（逗号分隔）","wfStepArtifacts",(l.artifactPaths||[]).join(", "),u,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${l.requireNoteOnReject?" checked":""}${B}/>驳回时必须填写原因说明</label></div>`;else if(x==="verify"){let y=l.checks?.length?l.checks:l.check?.checks||[],f=[["","— 选择预设 —"],...K.map(S=>[S.name,S.description?`${S.name} · ${S.description}`:S.name])];l.checkPreset&&!K.some(S=>S.name===l.checkPreset)&&f.push([l.checkPreset,l.checkPreset]),F='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+ot("验证模式 (mode)","wfVerifyMode",ut([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],V),u)+(V==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(V==="test_queue"?`<div class="wf-insp-row">${ot("VerifyPreset","wfStepVerifyPreset",ut([["","默认"],...k.map(S=>[S,S])],l.verifyPreset||""),u)}${Mt("Filter","wfStepFilter",l.filter||"",u,{cls:"mono"})}</div>`:"")+(V==="check_preset"?ot("CheckPreset","wfStepCheckPreset",ut(f,l.checkPreset||""),u):"")+(V==="check"?`${ot("匹配模式","wfVerifyMatch",ut([["all","all"],["any","any"]],(l.match||l.check?.match||"all").toLowerCase()),u)}${ir(y,u,"verify")}`:"")+(V==="command"?`${Mt("命令 (command)","wfStepCommand",l.command||"",u,{cls:"mono"})}<div class="wf-insp-row">${Mt("工作目录","wfStepWorkDir",l.workingDirectory||"",u,{cls:"mono"})}${Mt("超时(秒)","wfStepTimeout",l.timeoutSeconds??300,u,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(x==="decision"){let y=l.branches||[];F=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${B}>${s(l.prompt||"")}</textarea></label><div class="wf-kv-list">`+(y.map((f,S)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${S}" value="${s(f.name)}" placeholder="分支名"${B}/><select data-br-field="role" data-br-idx="${S}"${B}>${ut([["pass","pass"],["fail","fail"],["escalate","escalate"]],(f.role||"pass").toLowerCase())}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${S}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${S}"${B}>${hn(p,f.target,l.id)}</select><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${S}"${f.countsTowardLoop??f.role?.toLowerCase()==="fail"?" checked":""}${B}/>计入循环</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(x==="publish")F=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${ot("发布模式","wfPublishMode",ut([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],w),u)}<div class="wf-insp-row">${Mt("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${Mt("远端分支","wfStepRemoteBranch",l.remoteBranch||"",u,{cls:"mono"})}</div></div>`;else if(x==="deliver")F=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${ot("交付模式","wfDeliverMode",ut([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],m),u)}<div class="wf-insp-row">${Mt("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"默认主干"})}${Mt("Walkthrough","wfStepWalkthrough",l.walkthroughPath||"",u,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${l.pushBranch?" checked":""}${B}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${B}>${s(l.summaryTemplate||"")}</textarea></label></div>`;else if(x==="subflow"){let y=[["","— 选择子流程 —"],...C.map(S=>[S.canonicalRef,`${S.name||S.bareId} (${S.canonicalRef})`])];l.uses&&!C.some(S=>S.canonicalRef===l.uses||S.bareId===l.uses)&&y.push([l.uses,l.uses]);let f=Object.entries(l.exits||{});F=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${ot("引用子流程 (uses)","wfStepUses",ut(y,l.uses||""),u)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${f.map(([S,H])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s(S)}" value="${s(S)}" style="max-width:96px;"${B}/><select data-sf-exit="${s(S)}"${B}>${hn(p,H,l.id)}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(S)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let z="";if(x==="agent"?z=ot("下一步 (next)","",hn(p,l.next,l.id),u,'data-edge-field="next"'):x==="approval"?z=`<div class="wf-insp-row">${ot("批准 (onApprove)","",hn(p,l.onApprove,l.id),u,'data-edge-field="onApprove"')}${ot("驳回 (onReject)","",hn(p,l.onReject,l.id),u,'data-edge-field="onReject"')}</div>`:x==="verify"||x==="publish"?z=`<div class="wf-insp-row">${ot("通过 (onPass)","",hn(p,l.onPass,l.id),u,'data-edge-field="onPass"')}${ot("失败 (onFail)","",hn(p,l.onFail,l.id),u,'data-edge-field="onFail"')}</div>`:x==="deliver"&&(z=ot("合入失败 (onMergeFail)","",hn(p,l.onMergeFail,l.id),u,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(l.title||l.id)}</strong><span class="tag">${s(x)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${u?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${E}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${Mt("步骤 ID（级联重命名）","wfStepId",l.id,u,{cls:"mono"})}${ot("类型","wfStepKind",ut(["agent","approval","verify","decision","publish","deliver","subflow"].map(y=>[y,y]),x),u)}</div><div class="wf-insp-row">${Mt("显示标题","wfStepTitle",l.title||"",u,{ph:"步骤标题"})}${Mt("条件跳过 (when)","wfStepWhen",l.when||"",u,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+F+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${z}<div class="wf-insp-row" style="margin-top:4px;">${Mt("最大循环","wfStepMaxIter",l.maxIterations??"",u,{type:"number",min:1,max:50,ph:"无限制"})}${ot("超限逃逸","",hn(p,l.onMaxIterations,l.id),u,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(y=>{y.onclick=()=>{let f=D[Number(y.dataset.danglingConnect)];f?.suggestedTarget&&d.onResolveDangling(l.id,f,f.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(y=>{y.onclick=()=>d.onDismissDangling(l.id,Number(y.dataset.danglingDismiss))}),x==="agent"&&i(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),l.adapter||p.defaults?.adapter||"",l.model||"",d,y=>{d.onMutate(f=>{let S=f.steps.find(H=>H.id===l.id);S&&(S.model=y)})}),u)return;let U=y=>{d.onMutate(f=>{let S=f.steps.find(H=>H.id===l.id);S&&y(S)})},O=e.querySelector("#wfStepId");O&&(O.onchange=()=>{let y=O.value.trim();if(!(!y||y===l.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(y)){M("步骤 ID 仅支持字母、数字、下划线和短横线"),O.value=l.id;return}if(p.steps.some(f=>f.id===y)){M(`步骤 ID '${y}' 已存在`),O.value=l.id;return}d.onMutate(f=>{let S=or(f,l.id,y);f.entry=S.entry,f.steps=S.steps}),d.onSelectSteps([y])}});let _=(y,f)=>{let S=e.querySelector(`#${y}`);S&&(S.onchange=()=>U(H=>f(H,S.value)))};_("wfStepKind",(y,f)=>{y.kind=f,y.mode=void 0,y.verifyMode=void 0,y.deliverMode=void 0,y.publishMode=void 0,f==="verify"?y.mode="test_queue":f==="deliver"?y.mode="auto":f==="publish"&&(y.mode="push_branch")}),_("wfStepTitle",(y,f)=>{y.title=f.trim()||void 0}),_("wfStepWhen",(y,f)=>{y.when=f.trim()||void 0}),_("wfStepAdapter",(y,f)=>{y.adapter=f||void 0}),_("wfStepWorkspace",(y,f)=>{y.workspace=f||void 0}),_("wfStepSession",(y,f)=>{y.session=f||void 0}),_("wfStepPrompt",(y,f)=>{y.prompt=f||void 0}),_("wfStepEvidence",(y,f)=>{y.evidenceKind=f||void 0}),_("wfStepBridge",(y,f)=>{y.governanceBridge=f||void 0}),_("wfStepArtifacts",(y,f)=>{y.artifactPaths=f.split(",").map(S=>S.trim()).filter(Boolean)}),_("wfVerifyMode",(y,f)=>{y.mode=f,y.verifyMode=void 0}),_("wfStepVerifyPreset",(y,f)=>{y.verifyPreset=f||void 0}),_("wfStepFilter",(y,f)=>{y.filter=f.trim()||void 0}),_("wfStepCheckPreset",(y,f)=>{y.checkPreset=f||void 0}),_("wfVerifyMatch",(y,f)=>{y.match=f}),_("wfStepCommand",(y,f)=>{y.command=f.trim()||void 0}),_("wfStepWorkDir",(y,f)=>{y.workingDirectory=f.trim()||void 0}),_("wfStepTimeout",(y,f)=>{y.timeoutSeconds=Number(f)||void 0}),_("wfPublishMode",(y,f)=>{y.mode=f,y.publishMode=void 0}),_("wfDeliverMode",(y,f)=>{y.mode=f,y.deliverMode=void 0}),_("wfStepTargetBranch",(y,f)=>{y.targetBranch=f.trim()||void 0}),_("wfStepRemoteBranch",(y,f)=>{y.remoteBranch=f.trim()||void 0}),_("wfStepWalkthrough",(y,f)=>{y.walkthroughPath=f.trim()||void 0}),_("wfStepSummaryTpl",(y,f)=>{y.summaryTemplate=f||void 0}),_("wfStepUses",(y,f)=>{y.uses=f||void 0}),_("wfStepMaxIter",(y,f)=>{let S=Number(f);y.maxIterations=Number.isFinite(S)&&S>=1?S:void 0}),_("wfExitMatch",(y,f)=>{y.exitConditions={...y.exitConditions||{},match:f}}),_("wfExitMaxRej",(y,f)=>{y.exitConditions={...y.exitConditions||{},maxRejections:Number(f)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",y=>U(f=>{f.requireNoteOnReject=y.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",y=>U(f=>{f.pushBranch=y.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(y=>{y.onclick=()=>{let f=e.querySelector("#wfStepPrompt"),S=y.dataset.insertVar||"";if(!f||!S)return;let H=f.selectionStart??f.value.length,b=f.selectionEnd??f.value.length;f.value=f.value.slice(0,H)+S+f.value.slice(b),f.focus(),f.setSelectionRange(H+S.length,H+S.length),U(T=>{T.prompt=f.value})}}),e.querySelector('[data-add-skill="step"]')?.addEventListener("change",y=>{let f=y.target.value;f&&U(S=>{let H=[...S.skills||[]];!H.includes(f)&&H.length<5&&H.push(f),S.skills=H})}),e.querySelectorAll("[data-rm-skill]").forEach(y=>{y.onclick=()=>U(f=>{f.skills=(f.skills||[]).filter(S=>S!==y.dataset.rmSkill)})}),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>U(y=>{y.outputs=[...y.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(y=>{y.onchange=()=>U(f=>{f.outputs?.[Number(y.dataset.outPath)]&&(f.outputs[Number(y.dataset.outPath)].path=y.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(y=>{y.onchange=()=>U(f=>{f.outputs?.[Number(y.dataset.outReq)]&&(f.outputs[Number(y.dataset.outReq)].required=y.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(y=>{y.onclick=()=>U(f=>{f.outputs=(f.outputs||[]).filter((S,H)=>H!==Number(y.dataset.outRm))})}),a(e,"exit",y=>y.steps.find(f=>f.id===l.id)?.exitConditions?.checks||[],(y,f)=>{let S=y.steps.find(H=>H.id===l.id);S&&(S.exitConditions=f.length>0?{...S.exitConditions||{},checks:f}:void 0)},d),a(e,"verify",y=>{let f=y.steps.find(S=>S.id===l.id);return f?.checks?.length?f.checks:f?.check?.checks||[]},(y,f)=>{let S=y.steps.find(H=>H.id===l.id);S&&(S.checks=f,S.check=void 0)},d),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>U(y=>{y.branches=[...y.branches||[],{name:`branch_${(y.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(y=>{y.onclick=()=>U(f=>{f.branches=(f.branches||[]).filter((S,H)=>H!==Number(y.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(y=>{y.onchange=()=>U(f=>{let S=f.branches?.[Number(y.dataset.brIdx)];if(!S)return;let H=y.dataset.brField;H==="countsTowardLoop"?S.countsTowardLoop=y.checked:H==="name"?S.name=y.value.trim():H==="role"?S.role=y.value:H==="target"&&(S.target=y.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>U(y=>{y.exits={...y.exits||{}};let f=Object.keys(y.exits).length+1,S=f===1?"done":`exit_${f}`;for(;y.exits[S]!==void 0;)f++,S=`exit_${f}`;y.exits[S]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(y=>{y.onchange=()=>{let f=y.dataset.sfExitRename,S=y.value.trim();if(!S||S===f){y.value=f;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(S)){M("出口名仅支持字母、数字、下划线和短横线"),y.value=f;return}if(l.exits&&l.exits[S]!==void 0){M(`出口 '${S}' 已存在`),y.value=f;return}U(H=>{if(!H.exits||H.exits[f]===void 0)return;let b={};for(let[T,L]of Object.entries(H.exits))b[T===f?S:T]=L;H.exits=b})}}),e.querySelectorAll("[data-sf-exit]").forEach(y=>{y.onchange=()=>U(f=>{f.exits={...f.exits||{},[y.dataset.sfExit]:y.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(y=>{y.onclick=()=>U(f=>{f.exits&&delete f.exits[y.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(y=>{y.onchange=()=>U(f=>{f[y.dataset.edgeField]=y.value||void 0})})},c=d=>{let{def:l,selectedStepIds:p,readOnly:u,skills:h}=d,g=new Set(p),C=(l.steps||[]).filter(x=>g.has(x.id)),B=C.filter(x=>Qt(x.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${C.length} 个节点</strong>${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${C.map(x=>`<span class="tag mono">${s(x.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${C.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${u?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!u&&B>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${B} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${h.map(x=>`<option value="${s(x.canonicalRef)}">[${s(x.layer)}] ${s(x.name||x.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>d.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(x=>{x.onclick=()=>{let D=x.dataset.batchTier||void 0;d.onMutate($=>{for(let k of $.steps)g.has(k.id)&&Qt(k.kind)==="agent"&&(k.model=D)}),M(`已批量设置 ${B} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",x=>{let D=x.target.value;D&&(d.onMutate($=>{for(let k of $.steps)if(g.has(k.id)&&Qt(k.kind)==="agent"){let K=[...k.skills||[]];!K.includes(D)&&K.length<5&&K.push(D),k.skills=K}}),M(`已向 ${B} 个节点追加 Skill`))})};return{render(d){if(n(),d.selectedStepIds.length>1)c(d);else if(d.selectedStepIds.length===1){let l=(d.def.steps||[]).find(p=>p.id===d.selectedStepIds[0]);l?r(d,l):o(d)}else o(d)},destroy(){n()}}}var Di=50;function Qn(e){return JSON.parse(JSON.stringify(e))}function Wi(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function dr(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function cr(e,t={}){let n=null,a=null,i=[],o=!1,r=[],c=null,d=!1,l="",p="",u="",h=!0,g=null,C="Global",B=!1,x="",D=null,$=null,k=null,K="",V="global",m=!1,w=!1,A=!1,E=!1,F=!1,z=!1,U="",O=null,_=[],y=!1,f=!1,S="canvas",H="author",b="TD",T="pan",L=null,I=[],q=null,P={},W=[],R=[],X=!1,ee=!1,N=null,G=null,ne,Y=0,ce=null,he=null,fe=()=>!!(n&&n.querySelector(".wf-studio")),Z=()=>{window.clearTimeout(ne),ne=void 0,Y++},ge=Q=>Q?JSON.stringify({repoId:Q.activeRepositoryId||"",defaultAdapter:Q.config?.defaultAdapter||"",defaultModel:Q.config?.defaultModel||"",verifyPresets:Q.config?.verifyPresets||[],tiers:Q.userConfig?.modelTiers||null,adapters:(Q.adapters||[]).map(ae=>`${ae.name}:${ae.isAvailable}:${ae.statusSummary||""}`)}):"",J=()=>{k&&(W.push({def:Qn(k),selectedStepIds:[...I],danglingByStep:Qn(P)}),W.length>Di&&W.shift(),R=[])},oe=async(Q=!1)=>{if(!k)return!1;window.clearTimeout(ne),ne=void 0;let ae=async()=>{if(!k)return!1;let se=++Y;try{let le=await e.serializeWorkflow({definition:k,workflowId:k.id||"custom-flow",scope:V});return se!==Y?!1:(K=le.yamlContent||K,E=!1,O=le.preview||null,_=le.diagnostics||[],y=!!le.hasCommandVerify,f=!!le.sessionLocalCompatible,Se(),Qe(),!0)}catch(le){return se!==Y||(_=[{code:"SERIALIZE_ERROR",message:le.message}],we()),!1}};return Q?await ae():(ne=window.setTimeout(()=>{ae()},220),!0)},re=async()=>{let Q=++Y;try{let ae=await e.parseWorkflow({yamlContent:K,workflowId:k?.id||void 0,scope:V});return Q!==Y?!1:(ae.definition&&(k=ae.definition),m=!!ae.hasComments,O=ae.preview||null,_=ae.diagnostics||[],y=!!ae.hasCommandVerify,f=!!ae.sessionLocalCompatible,Se(),_e(),ae.valid)}catch(ae){return _=[{code:"PARSE_ERROR",message:ae.message}],we(),!1}},ue=async(Q,ae,se={})=>{if(!k)return!1;if(B)return M("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(m&&!w&&!se.skipCommentPrompt){if(!await tt(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;w=!0}return J(),Q(k),se.nextSelection&&(I=se.nextSelection),se.nextDangling&&(P=se.nextDangling),A=!0,E=!0,de(),_e(),oe(!1),!0},te=Q=>{if(!k||B)return;let ae=Q==="undo"?W:R,se=Q==="undo"?R:W,le=ae.pop();le&&(se.push({def:Qn(k),selectedStepIds:[...I],danglingByStep:Qn(P)}),k=le.def,I=le.selectedStepIds,P=le.danglingByStep,q=null,A=!0,E=!0,de(),_e(),oe(!1))},$e=async()=>{if(!d){d=!0;try{let[Q,ae]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);Q?.skills&&(r=Q.skills),ae&&(c=ae),fe()&&Le()}catch{}}},ve=async Q=>{try{let ae=await e.listWorkflows({includeShadowed:!0});if(i=ae.workflows||[],o=!!ae.hasRepoLibrary,!o&&V==="repo"&&(V="global"),g&&!F){let le=i.find(He=>He.canonicalRef===g);le&&x&&le.sourceSha256&&le.sourceSha256!==x&&le.sourceSha256!==$&&(D=le.sourceSha256)}fe()&&(Oe(),at());let se=Q||(k?null:g||i[0]?.canonicalRef||null);se&&se!==g?await xe(se,!0):se&&!k&&await xe(se,!0)}catch(ae){if(fe()){let se=n.querySelector("#wfStudioList");se&&(se.innerHTML=`<div class="banner banner-err">${s(ae.message)}</div>`)}}},xe=async(Q,ae=!1)=>{if(!(!ae&&A&&!await tt("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){Z();try{let se=await e.getWorkflow(Q);g=se.canonicalRef,C=se.layer,B=!!se.isReadOnly,x=se.sourceSha256||"",D=null,$=null,K=se.yamlContent||"",k=se.definition?Qn(se.definition):null,m=!!se.hasComments,w=!1,V=se.layer==="Repo"&&o?"repo":"global",A=!1,E=!1,F=!1,z=!1,O=se.preview||null,_=se.diagnostics||[],y=!!se.hasCommandVerify,f=typeof se.sessionLocalCompatible=="boolean"?se.sessionLocalCompatible:!!(se.valid&&!se.hasCommandVerify),I=[],q=null,P={},W=[],R=[],L=null,X=!1,ee=!1,k||(S="yaml"),t.onSelectedRefChange?.(g),fe()&&be(!0)}catch(se){M(`加载工作流失败：${se.message}`)}}},Ce=async Q=>{if(A&&!await tt("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;Z();let ae=Wi(Q);g=null,C=o?"Repo":"Global",B=!1,x="",D=null,$=null,k=ae,V=o?"repo":"global",m=!1,w=!1,A=!0,E=!0,F=!0,z=!1,I=[],q=null,P={},W=[],R=[],L=null,S="canvas",H="author",X=!1,t.onSelectedRefChange?.(null),fe()&&be(!0),await oe(!0)},je=async()=>{if(!k)return!1;Z();let Q=(k.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),ae=Q.endsWith("-custom")?`${Q}-2`:`${Q}-custom`;return k=Qn(k),k.id=ae,k.name=`${k.name||Q} (自定义副本)`,g=null,B=!1,x="",D=null,V=o?"repo":"global",C=V==="repo"?"Repo":"Global",A=!0,E=!0,F=!0,H="author",W=[],R=[],t.onSelectedRefChange?.(null),fe()&&be(!1),await oe(!0),M(`已派生自定义副本 ${ae}，可自由编辑并保存`),!0},Ve=()=>{if(!k||I.length===0){M("请先在画布中选中至少 1 个节点");return}let Q=$a(k,I,g||k.id||"draft");Q&&(tr(Q),M(`已复制 ${Q.steps.length} 个节点（可跨工作流粘贴）`),et())},Ft=async(Q=!1)=>{let ae=Us();if(!ae){M("剪贴板为空，请先在任意工作流中复制节点");return}if(k||await Ce("workflow"),!k)return;if(B){if(!await tt(`当前打开的是只读内置模板 (${g||k.id})。
是否一键派生自定义副本并将剪贴板中的 ${ae.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await je()}let se=Q&&I.length===1?I[0]:null,le=sr(k,ae,{anchorStepId:se}),He={...P};for(let[lt,Ht]of Object.entries(le.danglingByStep))He[lt]=[...He[lt]||[],...Ht];await ue(lt=>{lt.entry=le.nextDef.entry,lt.inputs=le.nextDef.inputs,lt.steps=le.nextDef.steps},"智能粘贴节点",{nextSelection:le.pastedStepIds,nextDangling:He})&&(S="canvas",H="author",be(!1),window.requestAnimationFrame(()=>N?.centerOnNodes(le.pastedStepIds)),M(le.summary))},wt=async()=>{if(!k||B)return;if(q){let ae=q;await ue(se=>{let le=se.steps.find(He=>He.id===ae.from);le&&(ae.kind==="next"&&le.next===ae.to?le.next=void 0:ae.kind==="onApprove"&&le.onApprove===ae.to?le.onApprove=void 0:ae.kind==="onReject"&&le.onReject===ae.to?le.onReject=void 0:ae.kind==="onPass"&&le.onPass===ae.to?le.onPass=void 0:ae.kind==="onFail"&&le.onFail===ae.to?le.onFail=void 0:ae.kind==="onMergeFail"&&le.onMergeFail===ae.to?le.onMergeFail=void 0:ae.kind==="decisionBranch"&&le.branches?le.branches=le.branches.filter(He=>!(He.target===ae.to&&(!ae.branchName||He.name===ae.branchName))):ae.kind==="subflowExit"&&le.exits&&ae.exitName&&delete le.exits[ae.exitName])},"删除连线"),q=null;return}if(I.length===0)return;let Q=new Set(I);await ue(ae=>{ae.steps=ae.steps.filter(se=>!Q.has(se.id));for(let se of ae.steps)if(se.next&&Q.has(se.next)&&(se.next=void 0),se.onApprove&&Q.has(se.onApprove)&&(se.onApprove=void 0),se.onReject&&Q.has(se.onReject)&&(se.onReject=void 0),se.onPass&&Q.has(se.onPass)&&(se.onPass=void 0),se.onFail&&Q.has(se.onFail)&&(se.onFail=void 0),se.onMergeFail&&Q.has(se.onMergeFail)&&(se.onMergeFail=void 0),se.onMaxIterations&&Q.has(se.onMaxIterations)&&(se.onMaxIterations=void 0),se.branches&&(se.branches=se.branches.map(le=>Q.has(le.target)?{...le,target:""}:le)),se.exits)for(let le of Object.keys(se.exits))Q.has(se.exits[le])&&delete se.exits[le];Q.has(ae.entry)&&(ae.entry=ae.steps[0]?.id||"")},"删除选中步骤",{nextSelection:[]});for(let ae of Q)delete P[ae]},Fe=async Q=>{if(k||await Ce("workflow"),!k)return;if(B){if(!await tt("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await je()}let ae=new Set(k.steps.map(ht=>ht.id)),se=1,le=`${Q}_${se}`;for(;ae.has(le);)se++,le=`${Q}_${se}`;let Ye={id:le,title:{agent:"执行步骤",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[Q]||Q,kind:Q};Q==="agent"?(Ye.workspace="isolated",Ye.session="fresh",Ye.prompt="请完成本步骤任务并汇报结果。"):Q==="verify"?(Ye.mode="test_queue",Ye.verifyPreset="default"):Q==="publish"?Ye.mode="push_branch":Q==="deliver"?Ye.mode="auto":Q==="decision"?Ye.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:Q==="subflow"&&(Ye.uses=i.find(ht=>ht.kind==="Subflow")?.canonicalRef||"",Ye.exits={done:""});let lt=I.length===1?I[0]:null;await ue(ht=>{if(ht.steps.push(Ye),ht.entry||(ht.entry=le),lt){let Te=ht.steps.find(Ke=>Ke.id===lt);if(Te){let Ke=Qt(Te.kind);Ke==="agent"&&!Te.next?Te.next=le:Ke==="approval"&&!Te.onApprove?Te.onApprove=le:(Ke==="verify"||Ke==="publish")&&!Te.onPass&&(Te.onPass=le)}}},`添加节点 ${le}`,{nextSelection:[le]})&&(S="canvas",H="author",be(!1),window.requestAnimationFrame(()=>N?.centerOnNodes([le])))},Nt=async()=>{if(!k||I.length===0)return;let Q=`${(k.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,ae=ar(k,I,Q,`${k.name||"子流程"} · 提取`);ae&&(A&&!await tt("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(g=null,B=!1,x="",D=null,k=ae,V=o?"repo":"global",C=V==="repo"?"Repo":"Global",Z(),A=!0,E=!0,F=!0,I=[],P={},W=[],R=[],S="canvas",H="author",t.onSelectedRefChange?.(null),be(!0),await oe(!0),M(`已从选中节点提取子流程 ${ae.id}，请确认 exits 后保存`)))},Ue=async(Q=!1)=>{if(S==="yaml")await re();else if(k){let le=n?.querySelector("#wfStudioInspector"),He=document.activeElement;if(le&&He&&le.contains(He)&&(He.blur(),await Promise.resolve()),(E||!K.trim())&&!await oe(!0)){M("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let ae=(k?.id||"").trim();if(!ae){M("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(V==="repo"&&!o){M("当前无活跃仓库，请保存至全局库 (Global)"),V="global";return}if(y&&e.mode==="mcp"){M("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(y&&!z){M("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let se=!Q&&!F&&g===`${V}:${ae}`&&x?x:void 0;try{let le=await e.saveWorkflow({workflowId:ae,yamlContent:K,scope:V,trustCommandVerify:e.mode==="web"&&y&&z,expectedSourceSha256:se});Fn(),x=le.sourceSha256||"",g=le.canonicalRef,C=le.layer,B=!1,A=!1,E=!1,F=!1,D=null,$=null,M(`已保存工作流：${le.canonicalRef}`),t.onSelectedRefChange?.(g),await ve(le.canonicalRef),await t.onLibraryChanged?.(),de(),at()}catch(le){let He=le;He.status===409||He.code==="WORKFLOW_CONFLICT"||He.message.includes("WORKFLOW_CONFLICT")?(D=He.actualSourceSha256||"updated",at(),M("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):M(`保存失败：${He.message}`)}},Ge=async()=>{if(!g||B||F)return;let Q=C==="Repo"?"repo":"global";if(await tt(`确定删除工作流 ${g} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){Z();try{await e.deleteWorkflow(g,Q),Fn(),M(`已删除工作流：${g}`),g=null,k=null,A=!1,E=!1,await ve(),await t.onLibraryChanged?.()}catch(se){M(`删除失败：${se.message}`)}}},Oe=()=>{if(!n)return;let Q=n.querySelector("#wfStudioList");if(!Q)return;let ae=l.trim().toLowerCase(),se=i.filter(le=>!h&&le.shadowedBy||p&&le.layer!==p||u&&le.kind!==u?!1:ae?`${le.canonicalRef} ${le.bareId} ${le.name} ${le.description}`.toLowerCase().includes(ae):!0);if(se.length===0){Q.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}Q.innerHTML=se.map(le=>`
        <button type="button" class="wf-lib-item ${g===le.canonicalRef&&!F?"is-selected":""}" data-studio-ref="${s(le.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(le.name||le.bareId)}</strong>
            ${dr(le.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(le.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${le.kind==="Subflow"?"子流程":"主流程"}</span>
            ${le.isReadOnly?'<span class="tag">只读</span>':""}
            ${le.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${le.shadowedBy?`<span class="tag tag-warn">被 ${s(le.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),Q.querySelectorAll("[data-studio-ref]").forEach(le=>{le.onclick=()=>{let He=le.dataset.studioRef;He&&xe(He)}})},et=()=>{if(!n)return;let Q=n.querySelector("#wfClipboardTray");if(!Q)return;let ae=Us();if(!ae){Q.classList.add("hidden"),Q.innerHTML="";return}let se=I.length===1;Q.classList.remove("hidden"),Q.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${ae.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(ae.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${se?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(I[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,Q.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{Ft(!1)}),Q.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{Ft(!0)}),Q.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{er()})},at=()=>{if(!n)return;let Q=n.querySelector("#wfDiskConflictBanner");if(Q){if(!D){Q.classList.add("hidden"),Q.innerHTML="";return}Q.classList.remove("hidden"),Q.innerHTML=`
      <span>⚠ 磁盘版本已更新${A?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${A?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,Q.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{g&&xe(g,!0)}),Q.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{Ue(!0)}),Q.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{$=D,D=null,at()})}},we=()=>{if(!n)return;let Q=n.querySelector("#wfStudioDiagBar");if(!Q)return;if(_.length===0){Q.classList.add("hidden"),Q.innerHTML="";return}let ae=_.filter(se=>!se.isWarning).length;Q.classList.remove("hidden"),Q.innerHTML=`
      <div class="wf-diag-chips">
        ${_.slice(0,6).map(se=>`
          <button type="button" class="wf-diag-chip ${se.isWarning?"is-warn":"is-err"}" data-diag-step="${s(se.stepId||"")}" title="${s(se.message)}">
            ${se.isWarning?"⚠":"✕"} [${s(se.code)}] ${se.stepId?`${s(se.stepId)}: `:""}${s(se.message)}
          </button>
        `).join("")}
        ${_.length>6?`<span class="text-muted" style="font-size:11px;">+${_.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${ae>0?`${ae} 错误`:"仅警告"}</span>
    `,Q.querySelectorAll("[data-diag-step]").forEach(se=>{se.onclick=()=>{let le=se.dataset.diagStep?.split("/")[0];!le||!k||k.steps.some(He=>He.id===le)&&(I=[le],S="canvas",be(!1),N?.centerOnNodes([le]))}})},de=()=>{if(!n)return;let Q=n.querySelector("#wfStudioTitle"),ae=n.querySelector("#wfStudioMeta");Q&&(Q.innerHTML=`
        <span>${s(k?.name||k?.id||"未选择工作流")}</span>
        ${A?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${dr(C)}
        ${B?'<span class="tag">只读</span>':""}
      `),ae&&(ae.textContent=g||(k?`${V}:${k.id} (草稿)`:""));let se=n.querySelector("#wfUndoBtn"),le=n.querySelector("#wfRedoBtn");se&&(se.disabled=B||W.length===0),le&&(le.disabled=B||R.length===0);let He=n.querySelector("#wfSaveBtn"),Ye=n.querySelector("#wfForkBtn"),lt=n.querySelector("#wfDeleteBtn"),Ht=n.querySelector("#wfRunLocalBtn"),ht=n.querySelector("#wfSaveScopeSel");if(He&&(He.classList.toggle("hidden",B),He.disabled=y&&e.mode==="mcp"),Ye&&Ye.classList.toggle("hidden",!B),lt&&lt.classList.toggle("hidden",B||F||!g),Ht){let pt=!!(g&&!A&&f&&(k?.kind||"workflow").toLowerCase()!=="subflow");Ht.classList.toggle("hidden",!pt)}if(ht){ht.classList.toggle("hidden",B);let pt=ht.querySelector('option[value="repo"]');pt&&(pt.disabled=!o),ht.value=V}let Te=n.querySelector("#wfTrustBar");if(Te){Te.classList.toggle("hidden",!y||B);let pt=Te.querySelector("#wfStudioTrustCommandVerify"),Xe=Te.querySelector("#wfStudioTrustHint");pt&&(pt.disabled=e.mode==="mcp",pt.checked=z),Xe&&(Xe.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(pt=>{pt.classList.toggle("active",pt.dataset.studioPane===S)}),n.querySelectorAll("[data-graph-mode]").forEach(pt=>{pt.classList.toggle("active",pt.dataset.graphMode===H)});let Ke=n.querySelector("#wfDirToggleBtn");Ke&&(Ke.textContent=b==="TD"?"方向: 纵向":"方向: 横向");let qe=n.querySelector("#wfToolToggleBtn");qe&&(qe.textContent=T==="pan"?"抓手":"框选"),et()},Se=()=>{if(!n)return;let Q=n.querySelector("#wfStudioYamlEditor");Q&&(Q.readOnly=B,document.activeElement!==Q&&(Q.value=K));let ae=n.querySelector("#wfStudioMermaidPre");ae&&(ae.textContent=O?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),we(),de()},Le=()=>{if(!G||!k)return;let Q=i.filter(ae=>ae.kind==="Subflow");G.render({transport:e,boardState:a,def:k,selectedStepIds:I,readOnly:B,skills:r,schema:c,subflows:Q,danglingByStep:P,onMutate:(ae,se)=>{ue(ae,se)},onSelectSteps:ae=>{I=ae,_e()},onResolveDangling:(ae,se,le)=>{ue(He=>{let Ye=He.steps.find(lt=>lt.id===ae);if(Ye)if(se.edgeKind==="next")Ye.next=le;else if(se.edgeKind==="onApprove")Ye.onApprove=le;else if(se.edgeKind==="onReject")Ye.onReject=le;else if(se.edgeKind==="onPass")Ye.onPass=le;else if(se.edgeKind==="onFail")Ye.onFail=le;else if(se.edgeKind==="onMergeFail")Ye.onMergeFail=le;else if(se.edgeKind==="onMaxIterations")Ye.onMaxIterations=le;else if(se.edgeKind==="decisionBranch"&&Ye.branches){let lt=Ye.branches.find(Ht=>Ht.name===se.branchName);lt&&(lt.target=le)}else se.edgeKind==="subflowExit"&&se.exitName&&(Ye.exits={...Ye.exits||{},[se.exitName]:le})},"重连悬空边"),P[ae]=(P[ae]||[]).filter(He=>He!==se),P[ae].length===0&&delete P[ae]},onDismissDangling:(ae,se)=>{P[ae]=(P[ae]||[]).filter((le,He)=>He!==se),P[ae].length===0&&delete P[ae],_e()},onCopySelection:Ve,onDeleteSelection:()=>{wt()},onSaveAsSubflow:()=>{Nt()},onForkWorkflow:()=>{je()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{ee=!1,Ne()}})},Qe=(Q=!1)=>{if(n){if(N&&(k||O)){let ae=H==="flattened"&&O?En(O,k,_):k?Ka(k,_,P):En(O,null,_);N.render(ae,{direction:b,readOnly:B||H==="flattened",selectedStepIds:I,selectedEdgeId:q?.id||null,fitIfFirst:Q})}et()}},_e=(Q=!1)=>{n&&(Qe(Q),Le())},Ne=()=>{if(!n)return;let Q=n.querySelector(".wf-studio");Q&&(Q.classList.toggle("is-lib-open",X),Q.classList.toggle("is-sheet-open",ee))},be=(Q=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",S!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",S!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",S!=="mermaid"),Oe(),de(),at(),Se(),_e(Q),Ne())},Ie=()=>`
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
              <option value="Repo" ${p==="Repo"?"selected":""}>仓库 (Repo)</option>
              <option value="Global" ${p==="Global"?"selected":""}>全局 (Global)</option>
              <option value="Builtin" ${p==="Builtin"?"selected":""}>内置 (Builtin)</option>
            </select>
            <select id="wfStudioKindFilter">
              <option value="">全部类型</option>
              <option value="Workflow" ${u==="Workflow"?"selected":""}>主流程</option>
              <option value="Subflow" ${u==="Subflow"?"selected":""}>子流程</option>
            </select>
          </div>
          <label class="checkbox-inline" style="font-size:11px;">
            <input id="wfStudioIncludeShadowed" type="checkbox" ${h?"checked":""} />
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
  `,it=Q=>{let ae=Q.querySelector("#wfPaneCanvas"),se=Q.querySelector("#wfStudioInspector");N=_n(ae,{mode:"studio",direction:b,readOnly:B,initialViewport:L,onSelectionChange:(Te,Ke)=>{I=Te,q=Ke,Te.length>0&&Q.clientWidth<720&&(ee=!0,Ne()),Le(),et()},onConnectPort:(Te,Ke,qe)=>{!k||B||H==="flattened"||(ue(pt=>{let Xe=pt.steps.find(St=>St.id===Te);if(Xe){if(Ke==="next")Xe.next=qe;else if(Ke==="onApprove")Xe.onApprove=qe;else if(Ke==="onReject")Xe.onReject=qe;else if(Ke==="onPass")Xe.onPass=qe;else if(Ke==="onFail")Xe.onFail=qe;else if(Ke==="onMergeFail")Xe.onMergeFail=qe;else if(Ke==="decisionBranch"){Xe.branches=[...Xe.branches||[]];let St=Xe.branches.find(ie=>!ie.target);St?St.target=qe:Xe.branches.push({name:`to_${qe}`,target:qe,role:"pass"})}else if(Ke==="subflowExit"){let St={...Xe.exits||{}},ie=Object.entries(St).find(([,Ut])=>!Ut||!String(Ut).trim()),dt=ie?ie[0]:"done";St[dt]=qe,Xe.exits=St}}},`连接 ${Te} → ${qe}`),P[Te]&&(P[Te]=P[Te].filter(pt=>pt.edgeKind!==Ke),P[Te].length===0&&delete P[Te]))},onDeleteEdge:Te=>{q=Te,wt()},onNodeDoubleClick:Te=>{I=[Te],ee=!0,Ne(),Le()},onViewportChange:Te=>{L=Te}}),N.setInteractionTool(T),G=lr(se);let le=Q.querySelector("#wfStudioSearch");le.oninput=()=>{l=le.value,Oe()};let He=Q.querySelector("#wfStudioLayerFilter");He.onchange=()=>{p=He.value,Oe()};let Ye=Q.querySelector("#wfStudioKindFilter");Ye.onchange=()=>{u=Ye.value,Oe()};let lt=Q.querySelector("#wfStudioIncludeShadowed");lt.onchange=()=>{h=lt.checked,Oe()},Q.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{Ce("workflow")}),Q.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{Ce("subflow")}),Q.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Fn(),ve()}),Q.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{X=!X,Ne()}),Q.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{X=!1,Ne()}),Q.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{X=!1,Ne()}),Q.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{ee=!ee,Ne()}),Q.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{Ue(!1)}),Q.querySelector("#wfForkBtn")?.addEventListener("click",()=>{je()}),Q.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Ge()}),Q.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{g&&t.onStartSessionLocal?.(g)}),Q.querySelector("#wfSaveScopeSel")?.addEventListener("change",Te=>{V=Te.target.value==="repo"&&o?"repo":"global"}),Q.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",Te=>{z=Te.target.checked}),Q.querySelectorAll("[data-studio-pane]").forEach(Te=>{Te.onclick=()=>{let Ke=Te.dataset.studioPane;if(Ke===S)return;let qe=S==="yaml";S=Ke,be(!1),qe&&A&&re()}}),Q.querySelectorAll("[data-graph-mode]").forEach(Te=>{Te.onclick=()=>{let Ke=Te.dataset.graphMode;Ke!==H&&(H=Ke,Ke==="flattened"&&!O&&k?oe(!0):(de(),_e(!1)))}}),Q.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{b=b==="TD"?"LR":"TD",de(),_e(!1),window.requestAnimationFrame(()=>N?.fitToView())}),Q.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{T=T==="pan"?"select":"pan",N?.setInteractionTool(T),de()}),Q.querySelector("#wfFitBtn")?.addEventListener("click",()=>N?.fitToView()),Q.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>N?.zoomBy(1.18)),Q.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>N?.zoomBy(1/1.18)),Q.querySelector("#wfUndoBtn")?.addEventListener("click",()=>te("undo")),Q.querySelector("#wfRedoBtn")?.addEventListener("click",()=>te("redo"));let Ht=Q.querySelector("#wfAddStepSel");Ht.onchange=()=>{let Te=Ht.value;Ht.value="",Te&&Fe(Te)};let ht=Q.querySelector("#wfStudioYamlEditor");ht.oninput=()=>{Z(),K=ht.value,B||(A=!0,E=!1,de())},Q.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{re().then(Te=>{M(Te?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),Q.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{bt(K,"已复制工作流 YAML")}),Q.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{O?.mermaid&&bt(O.mermaid,"已复制 Mermaid 源码")}),ce=Xo(()=>{fe()&&et()}),he=Te=>{if(!fe()||Xn()!==null)return;let Ke=Te.target,qe=Ke?.tagName;if(qe==="INPUT"||qe==="TEXTAREA"||qe==="SELECT"||!!Ke?.isContentEditable){(Te.ctrlKey||Te.metaKey)&&Te.key.toLowerCase()==="s"&&(Te.preventDefault(),Ue(!1));return}let Xe=Te.ctrlKey||Te.metaKey,St=Te.key.toLowerCase();Xe&&St==="z"&&!Te.shiftKey?(Te.preventDefault(),te("undo")):Xe&&St==="z"&&Te.shiftKey||Xe&&St==="y"?(Te.preventDefault(),te("redo")):Xe&&St==="c"&&I.length>0?(Te.preventDefault(),Ve()):Xe&&St==="v"&&Us()?(Te.preventDefault(),Ft(!1)):Xe&&St==="s"?(Te.preventDefault(),Ue(!1)):Xe&&St==="a"&&S==="canvas"&&k?(Te.preventDefault(),I=(k.steps||[]).map(ie=>ie.id),_e(!1)):(Te.key==="Delete"||Te.key==="Backspace")&&S==="canvas"&&!B&&(I.length>0||q)?(Te.preventDefault(),wt()):!Xe&&Te.key==="0"&&S==="canvas"?(Te.preventDefault(),N?.fitToView()):Te.key==="Escape"&&(ee?(ee=!1,Ne()):X?(X=!1,Ne()):(I.length>0||q)&&(I=[],q=null,_e(!1)))},window.addEventListener("keydown",he)},Be=()=>{Z(),N&&(L=N.getViewport(),N.destroy(),N=null),G&&(G.destroy(),G=null),ce&&(ce(),ce=null),he&&(window.removeEventListener("keydown",he),he=null),n=null};return{async mount(Q,ae,se){Be(),a=ae,U=ge(ae),n=Q,Q.className="wf-studio-host",Q.innerHTML=Ie(),it(Q),$e(),k&&(!se||se===g)?(be(!1),ve()):await ve(se||g)},unmount:Be,updateBoardState(Q){if(a=Q,!fe())return;let ae=ge(Q);if(ae===U)return;U=ae;let se=n?.querySelector("#wfStudioInspector");se&&document.activeElement&&se.contains(document.activeElement)||Le()},async openRef(Q){Q&&Q!==g&&await xe(Q)},async refreshCatalogOnly(){fe()&&await ve()},resetForRepositoryChange(){Z(),d=!1,r=[],c=null,U="",C==="Repo"&&(g=null,k=null,K="",A=!1,E=!1,F=!1,x="",D=null,$=null,I=[],q=null,P={}),fe()&&($e(),ve())},getSelectedRef(){return g},hasUnsavedDraft(){return A}}}function ur(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function js(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function pr(e){Ho();let t=null,n=null,a=null,i=null,o=ur(),r=o.view||"board",c=o.ref||null,d=!1,l=!1,p=new Set,u=new Set,h=null,g=!0,C="24h",B=new Map,x=0,D=!1,$,k="",K="",V="",m=null,w=!1,A=!1,E="",F="normal",z="",U=null,O=null,_=null,y=!1,f={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},S=document.getElementById("mainContent"),H=document.getElementById("systemAlertBar"),b=document.getElementById("hibernateBanner"),T=document.getElementById("batchActionBar"),L=document.getElementById("hibernateBtn"),I=document.getElementById("pauseDispatchBtn"),q=document.getElementById("hibernateReportBody"),P=document.getElementById("closeHibernateReportBtn"),W=document.getElementById("repoPopover"),R=document.getElementById("queuePopover"),X=document.getElementById("resourcePopover"),ee=document.getElementById("toolsMenuPopover"),N=document.getElementById("filterPopover"),G=document.getElementById("repoBadge"),ne=document.querySelector(".view-switch"),Y=document.getElementById("queuePillBtn"),ce=document.getElementById("resourcePillBtn"),he=document.getElementById("toolsMenuBtn"),fe=document.getElementById("moreFilterBtn"),Z=document.getElementById("refreshBtn"),ge=document.getElementById("createBtn"),J=document.querySelector(".filterbar"),oe=document.getElementById("filterTimePreset"),re=document.getElementById("customTimeWrap"),ue=document.getElementById("filterCustomFrom"),te=document.getElementById("filterCustomTo"),$e=document.getElementById("filterTerminalOnly"),ve=document.getElementById("filterTagSelect"),xe=document.getElementById("filterIncludeChildTags"),Ce=document.getElementById("filterSearch"),je=document.getElementById("filterCountBadge"),Ve=document.getElementById("clearFilterBtn"),Ft=document.getElementById("activeFilterCount"),wt=document.getElementById("archiveBoxBtn"),Fe=document.getElementById("sessionLocalBtn"),Nt=document.getElementById("sessionLocalBadge"),Ue=()=>{Z.innerHTML=`${ye("refresh",13)}<span>刷新</span>`,ge.innerHTML=`${ye("plus",13)}<span>新建</span>`,ee.querySelectorAll("[data-menu-icon]").forEach(j=>{let pe=j.dataset.menuIcon;if(pe){let ke=j.textContent||"";j.innerHTML=`${ye(pe,14)}<span>${s(ke)}</span>`}});let v={system:"monitor",light:"sun",dark:"moon"};ee.querySelectorAll("[data-theme-pref]").forEach(j=>{let pe=j.dataset.themePref,ke=j.textContent||"";j.innerHTML=`${ye(v[pe],12)}<span>${s(ke)}</span>`})},Ge=()=>{let v=Ro(),j=pa();ee.querySelectorAll("[data-theme-pref]").forEach(pe=>{pe.classList.toggle("active",pe.dataset.themePref===v)}),he.title=`外观主题（${ma(v,j)}）、调度管理、仓库与维护`};Ue(),Ge(),Wo(()=>{Ge(),r==="timeline"&&t&&n&&qe(t)&&Dt()}),ee.querySelectorAll("[data-theme-pref]").forEach(v=>{v.onclick=()=>{let j=v.dataset.themePref,pe=Do(j);M(`已切换主题：${ma(j,pe)}`)}}),co();let Oe=v=>{for(let j of[W,R,X,ee,N])j!==v&&j.classList.add("hidden")},et=()=>{we(),Xa(),Fn(),Ie.reset(),ae.resetCaches(),l=!1,p.clear(),u.clear(),h=null,B.clear(),f.selectedTagId=null,f.search="",ve.value="",Ce.value="",n=null,a=null,k="",K="",V="",se.resetForRepositoryChange()},at=wo(e,{onRepositoryChanged:async()=>{et(),await Pe(!1,!0)},onUserConfigUpdated:async()=>{await Pe(!1,!0)}}),we=()=>{i=null,Ja(),We("detailDrawer")};Je({id:"detailDrawer",onClose:we,hasUnsavedChanges:Za,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Je({id:"attachModal",onClose:()=>We("attachModal"),hasUnsavedChanges:()=>{let v=document.getElementById("attachModal");if(!v||v.classList.contains("hidden"))return!1;let j=document.getElementById("inAttachSessionId").value.trim(),pe=document.getElementById("inAttachTitle").value.trim(),ke=document.getElementById("inAttachDesc").value.trim();return!!(j||pe||ke)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Je({id:"perfPlanModal",onClose:()=>We("perfPlanModal")}),Je({id:"fastForwardModal",onClose:()=>We("fastForwardModal")});let de=()=>{at.open(t,"user")},Se=Eo(e,async()=>{await Pe(!1,!0)},de),Le=Aa(e,async v=>{v&&(u.clear(),h=null),await Pe(!1,!0)},de),Qe=Po(e,async()=>{await Pe(!1,!0)}),_e=po(e,async()=>{await Pe(!1,!0)},de),Ne=io(e),be=uo(e),Ie=Bo(e,(v,j)=>{qe(t)&&Se.openCreate(t,null,{title:v,description:j})}),it=So(e,{onOpenUpdateFeedSettings:()=>{at.open(t,"user")},onReconnectingChange:(v,j)=>{A=v,E=j||"新版服务正在重启，预计 2~10 秒自动重连...";let pe=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);Xe(pe)},onStatusLoaded:v=>{let j=document.getElementById("menuUpdateMeta");if(j){let pe=xt(v.currentVersion);j.textContent=v.lastCheck?.hasUpdate?`${pe} · 有新版`:pe}},onUpdateCompleted:async()=>{await Pe(!1,!0)}}),Be=xo(e,{onLifecycleModeChange:(v,j)=>{F=v,z=j||"";let pe=(t?.snapshot?.scheduledTasks||[]).filter(ke=>ke.hasOverlapWarning);Xe(pe)},onRestartCompleted:async()=>{await Pe(!1,!0)}}),Q=ko(e,async()=>{await Pe(!1,!0)},v=>{bn(v,!1)},de),ae=$o(e,{onCountsChanged:(v,j)=>{let pe=document.getElementById("menuSessionLocalMeta");pe&&(pe.textContent=j>0?`⚠ ${j} 待审`:v>0?`${v} 运行`:""),j>0?(Nt.textContent=String(j),Nt.classList.remove("hidden"),Fe.classList.add("btn-warn")):v>0?(Nt.textContent=String(v),Nt.classList.remove("hidden"),Fe.classList.remove("btn-warn")):(Nt.classList.add("hidden"),Fe.classList.remove("btn-warn"))},onOpenLibrary:v=>{le(v)}}),se=cr(e,{onLibraryChanged:async()=>{await Pe(!1,!0)},onStartSessionLocal:v=>{ae.open(v)},onSelectedRefChange:v=>{r==="workflows"&&js("workflows",v)},onOpenUserTierConfig:de});function le(v){v&&(c=v),r!=="workflows"?(r="workflows",js("workflows",v||se.getSelectedRef()),Dt()):v&&(js("workflows",v),se.openRef(v))}let He={onSelectTask:v=>{bn(v,!1)},onUpdateRuntime:async(v,j,pe,ke,Ae)=>{try{await e.updateRuntime(v,j,pe,ke,Ae),Ae&&M("已手动解除合并独占锁"),await Pe(!1,!0)}catch(Ee){M(`更新运行配置失败：${Ee.message}`)}},onProbeAntigravity:async()=>{try{let v=await e.probeAntigravity();return M(v.message||(v.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Pe(!1,!0),v}catch(v){return M(`检测 Antigravity 连接失败：${v.message}`),null}},onConnectAntigravity:async v=>{try{let j=await e.connectAntigravity(v);return M(j.message||(j.connected?"Antigravity 已连接":"Antigravity 连接失败")),j.connected&&await Pe(!1,!0),j}catch(j){return M(`连接 Antigravity 失败：${j.message}`),null}},onProbeAdapter:async v=>{try{let j=await e.probeAdapter(v),pe=j.connected?`${v} 连接正常`:`${v} 未连接`,ke=typeof j.syncedModelCount=="number"&&j.syncedModelCount>0?`（已同步 ${j.syncedModelCount} 个模型）`:"";return M(`${j.message||pe}${ke}`),await Pe(!1,!0),j}catch(j){return M(`检测 ${v} 连接失败：${j.message}`),null}},onRefreshAdapterModels:async v=>{try{let j=await e.refreshAdapterModels(v),pe=j.models?.length??0;return M(`已刷新 ${j.adapterName||v} 模型列表（共 ${pe} 个模型）`),await Pe(!1,!0),j}catch(j){return M(`刷新 ${v} 模型失败：${j.message}`),null}},onApplyPerformancePreset:async v=>{try{let j=await e.applyPerformancePreset(v,!1);M(j.record.succeeded?`已应用性能预设「${j.record.presetName}」：${j.record.summary}`:`预设「${j.record.presetName}」部分失败：${j.record.errorMessage||j.record.summary}`),await Pe(!1,!0),Pt(!0)}catch(j){M(`应用性能预设失败：${j.message}`)}},onOpenPerformancePlanModal:()=>{Oe(),lt()},onOpenTestProfilerModal:()=>{Oe(),qe(t)&&Ie.open(t)},onShowToast:v=>{M(v)}},Ye={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async v=>{let j=await e.setPerformancePlanEnabled(v);return await Pe(!0,!0),j},onSavePreset:async v=>{let j=await e.savePerformancePreset(v);return await Pe(!0,!0),j.snapshot},onDeletePreset:async v=>{let j=await e.deletePerformancePreset(v);return await Pe(!0,!0),j},onApplyPreset:async(v,j)=>{let pe=await e.applyPerformancePreset(v,j);return await Pe(!0,!0),Pt(!0),pe},onSaveRule:async v=>{let j=await e.savePerformanceRule(v);return await Pe(!0,!0),j.snapshot},onDeleteRule:async v=>{let j=await e.deletePerformanceRule(v);return await Pe(!0,!0),j},onToggleRule:async(v,j)=>{let pe=await e.togglePerformanceRule(v,j);return await Pe(!0,!0),pe.snapshot},onApplyTemplate:async v=>{let j=await e.applyPerformanceTemplate(v);return await Pe(!0,!0),j},onConfirm:(v,j,pe="确定",ke=!1)=>tt(j,v,pe,ke),onShowToast:v=>M(v)};async function lt(){ze("perfPlanModal");try{t?.performancePlan&&At(t.performancePlan,Ye);let v=await e.getPerformancePlans();At(v,Ye)}catch(v){M(`加载性能计划失败：${v.message}`)}}function Ht(){if(!t||!t.snapshot){M("请先添加或选择一个 Git 仓库");return}let v=document.getElementById("fastForwardTargetHint");v&&(v.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,ze("fastForwardModal")}async function ht(){try{if(!qe(t)){M("请先添加或选择一个 Git 仓库");return}r!=="board"&&(r="board"),l?Dt():(l=!0,await Pe(!1,!0)),window.requestAnimationFrame(()=>{jo(S,"archived")})}catch(v){M(`跳转归档区失败：${v.message}`)}}function Te(v){let j=v.snapshot?(()=>{let{generatedAtUtc:pe,...ke}=v.snapshot;return ke})():null;return JSON.stringify({hasActiveRepository:v.hasActiveRepository!==!1&&!!v.snapshot,activeRepositoryId:v.activeRepositoryId??null,repositories:v.repositories??[],userConfig:v.userConfig??null,snapshot:j,adapters:v.adapters,modelsByAdapter:v.modelsByAdapter,connectedWaiterTaskIds:v.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:v.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:v.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:v.pendingMergeRetryTaskIds,testQueue:v.testQueue,mergeQueue:v.mergeQueue,performancePlan:v.performancePlan})}function Ke(v,j){if(t){M(`${v}：${j}`);return}Gn(S),S.className="tree-page",S.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(v)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(j)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let pe=document.getElementById("retryBootBtn");pe&&(pe.onclick=()=>{Pe(!1,!0)})}function qe(v){return!!(v&&v.hasActiveRepository!==!1&&v.snapshot)}function pt(){if(!t)return;let v=t.repositories||[],j=document.getElementById("menuRepoMgrMeta");j&&(j.textContent=v.length>0?`${v.length} 仓库`:"未添加");let pe=document.getElementById("menuPerfPlanMeta");if(pe){let nt=t.performancePlan;nt?nt.enabled?nt.nextTrigger?pe.textContent=`下次 ${nt.nextTrigger.displayText}`:pe.textContent=(nt.presets||[]).length>0?`${nt.presets.length} 预设`:"":pe.textContent="已停用":pe.textContent=""}if(!qe(t)){G.textContent=v.length>0?`选择仓库 (${v.length}) ▾`:"+ 添加 / 新建仓库 ▾",ne.classList.remove("hidden"),J.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),A||F!=="normal"?Xe([]):H.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let nt=(t.adapters||[]).filter(Ys=>Ys.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${nt}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",Y.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),wt.textContent="已归档 (0)",wt.classList.add("hidden"),dt(),X.classList.contains("hidden")||Ds(X,t,He),W.classList.contains("hidden")||Fs(W,t,Ks);return}ne.classList.remove("hidden"),J.classList.toggle("hidden",r==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:ke,testQueue:Ae,mergeQueue:Ee}=t;G.textContent=`${ke.repositoryName} · ${ke.baseBranch} ▾`;let st=Math.max(1,ke.totalLogicalProcessors??16),mt=ke.testMaxCpuCores??0,ct=mt>0&&mt<st?`${mt}核`:"满核",kt=document.getElementById("slotLiveDot");kt.className=ke.dispatchPaused?"live-dot is-warn":ke.activeSlotCount>0?"live-dot is-run":"live-dot";let It=t.performancePlan?.currentMaxCpuPerformancePercent,Et=It!=null&&It<100?` · CPU ${It}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${ke.activeSlotCount}/${ke.maxConcurrency} · ${ct}${Et}`;let $t=t.performancePlan?.recentEvents?.[0];w?$t&&$t.eventId!==m&&(m=$t.eventId,$t.triggerSource==="schedule"&&M(`性能计划已自动触发「${$t.presetName}」：${$t.summary}`)):(w=!0,m=$t?.eventId||null);let Bt=Ee?.active,Me=Ee?.queued?.length??0,Jt=Ae?.running||[],Kt=Ae?.queued?.length??0,Re=document.getElementById("queueLiveDot"),vt=document.getElementById("queuePillText");if(Y.classList.remove("is-active","is-test-running","is-warn"),Bt){Y.classList.add("is-active"),Re.className="live-dot is-merge";let nt=Me+Kt;vt.textContent=`合入 #${Bt.taskId} ${Bt.stageLabel}${nt>0?` (+${nt})`:""}`}else if(Jt.length>0){Y.classList.add("is-test-running"),Re.className="live-dot is-test";let nt=Jt[0],Ys=(nt.totalStepCount||0)>0?` ${Math.min(nt.currentStepIndex||(nt.completedStepCount||0)+1,nt.totalStepCount)}/${nt.totalStepCount}`:"",vr=nt.estimatedRemainingMs?` ~${rt(nt.estimatedRemainingMs)}`:"",Ma=Math.max(0,Jt.length-1)+Kt+Me;vt.textContent=`测试 #${nt.taskId}${Ys}${vr}${Ma>0?` (+${Ma})`:""}`}else Me>0||Kt>0?(Y.classList.add("is-warn"),Re.className="live-dot is-warn",vt.textContent=`队列等待 ${Me+Kt}`):(Re.className="live-dot",vt.textContent="验证空闲");dt();let Gt=ke.scheduledTasks||[],ln=Gt.filter(nt=>nt.hasOverlapWarning),Sa=Gt.filter(nt=>nt.enabled).length;document.getElementById("menuScheduleMeta").textContent=ln.length>0?`⚠ ${ln.length} 告警`:Sa>0?`${Sa} 启用`:"";let Gs=document.getElementById("toolsAlertBadge");ln.length>0?(Gs.textContent=String(ln.length),Gs.classList.remove("hidden")):Gs.classList.add("hidden");let mr=ke.archivedTaskCount??0;wt.textContent=`已归档 (${mr})`,wt.classList.toggle("hidden",r!=="board");let fr=Zt(ke.tags||[]),gr=f.selectedTagId!==null?String(f.selectedTagId):"";ve.innerHTML=['<option value="">全部标签</option>',...fr.map(nt=>`<option value="${nt.tag.id}">${"　".repeat(nt.depth)}${s(nt.tag.name)}</option>`)].join(""),ve.value=gr;let Dn=0;f.timePreset!=="all"&&Dn++,f.filterTerminalOnly||Dn++,f.includeChildTags||Dn++,Ft.textContent=String(Dn),Ft.classList.toggle("hidden",Dn===0);let hr=Dn>0||!!f.search.trim()||f.selectedTagId!==null;Ve.classList.toggle("hidden",!hr);let Ta=Array.isArray(ke.tasks)?ke.tasks:[],Qs=ke.activeTotalTaskCount??Ta.filter(nt=>!nt.isArchived).length,xa=Ta.filter(nt=>!nt.isArchived).length;je.textContent=xa===Qs?`活跃 ${Qs} 条`:`显示 ${xa} / ${Qs} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),Xe(ln),Vt(),R.classList.contains("hidden")||ia(R,t,He),X.classList.contains("hidden")||Ds(X,t,He),W.classList.contains("hidden")||Fs(W,t,Ks)}function Xe(v){if(A){H.classList.add("is-reconnecting"),H.classList.remove("hidden"),H.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(E||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let Ee=H.querySelector("#alertOpenUpdateModalBtn");Ee&&(Ee.onclick=()=>it.open());return}if(F==="restarting"){H.classList.add("is-reconnecting"),H.classList.remove("hidden"),H.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(z||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let Ee=H.querySelector("#alertOpenSystemModalBtn");Ee&&(Ee.onclick=()=>Be.open());return}if(F==="stopped"){H.classList.remove("is-reconnecting"),H.classList.remove("hidden"),H.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ye("power",12)}<span>${s(z||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let Ee=H.querySelector("#alertOpenSystemModalBtn");Ee&&(Ee.onclick=()=>Be.open());let st=H.querySelector("#alertReconnectSystemBtn");st&&(st.onclick=()=>{Be.reconnect()});return}if(H.classList.remove("is-reconnecting"),!t||!qe(t)){H.classList.add("hidden"),H.innerHTML="";return}let{snapshot:j}=t,pe=[];j.mergeLockTaskId&&pe.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${j.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ye("lock",12)}<span>合并独占中 #${j.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let Ee of v)pe.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Ee.lastTaskId||0}" title="${s(Ee.overlapWarningMessage||"")}">
          ${ye("alert",12)}<span>定时「${s(Ee.name)}」阻塞（跳 ${Ee.skippedCount} 次）</span>
        </button>
      `);let ke=j.staleSessionTaskIds||[];if(ke.length>0&&pe.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${ke[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ye("alert",12)}<span>${ke.length} 个会话空闲疑卡住（#${ke.slice(0,3).join(", #")}${ke.length>3?"…":""}）</span>
        </button>
      `),pe.length===0){H.classList.add("hidden"),H.innerHTML="";return}H.classList.remove("hidden"),H.innerHTML=`
      <div class="alert-strip-items">${pe.join("")}</div>
      ${v.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `,H.querySelectorAll("[data-alert-unlock-lock]").forEach(Ee=>{Ee.onclick=()=>{let st=Number(Ee.dataset.alertUnlockLock);(async()=>await tt(`确定手动解除工单 #${st} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&He.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),H.querySelectorAll("[data-alert-schedule-task]").forEach(Ee=>{Ee.onclick=()=>{let st=Number(Ee.dataset.alertScheduleTask);st>0?bn(st,!1):t&&Q.open(t)}}),H.querySelectorAll("[data-alert-jump-task]").forEach(Ee=>{Ee.onclick=()=>{bn(Number(Ee.dataset.alertJumpTask),!1)}});let Ae=H.querySelector("#alertOpenScheduleBtn");Ae&&(Ae.onclick=()=>{t&&Q.open(t)})}function St(){return O||U?.lastSuspendReport||null}function ie(){let v=qe(t)?t.snapshot:null,j=!!v?.hibernateActive,pe=v?.userPausedTaskCount??0,ke=!!U?.hibernateActive,Ae=U?.userPausedTaskCount??0,Ee=j||ke,st=Math.max(pe,Ae),mt=Ee?St():null,ct=Ee?U?.manualStopRequired!==void 0?U.manualStopRequired:mt?.manualStopRequired||[]:[],kt=Ee?U?.pendingMerges!==void 0?U.pendingMerges:mt?.pendingMerges||[]:[],It=Ee&&mt?mt.errors||[]:[],Et=U?U.activeMergeCount:v?.activeMergeTaskId?1:0,$t=U?U.activeTestCount:t?.testQueue?.running?.length??0,Bt=U?U.runningTaskCount:(v?.tasks||[]).filter(Kt=>!Kt.isArchived&&Kt.executionMode!=="ExternalSession"&&(Kt.status==="Running"||Kt.status==="Planning")).length,Me=[];ct.length>0&&Me.push(`${ct.length} 个会话需人工停止`),(kt.length>0||Et>0)&&Me.push(`${Math.max(kt.length,Et)} 个原子合并进行中`),$t>0&&Me.push(`${$t} 个测试仍在运行`),Ee&&Bt>0&&Me.push(`${Bt} 个运行中工单未挂起`);let Jt=Ee&&Me.length===0&&(U?U.safeToShutdown:!0);return{activeRepo:v,isHibernated:Ee,userPausedCount:st,report:mt,manualStops:ct,pendingMerges:kt,errors:It,activeMerges:Et,activeTests:$t,runningTasks:Bt,unsafeReasons:Me,safeToShutdown:Jt,hibernatedRepoCount:U?.hibernatedRepoCount??(j?1:0),totalRepoCount:U?.totalRepoCount??(t?.repositories?.length||(v?1:0))}}function dt(){let v=ie(),pe=v.totalRepoCount>0||!!v.activeRepo||v.isHibernated||v.userPausedCount>0;if(L.classList.toggle("hidden",!pe),L.disabled=_!==null,_==="suspend"?(L.innerHTML=`${ye("moon",12)}<span>休眠中…</span>`,L.className="btn btn-hibernate-active btn-sm"):_==="resume"?(L.innerHTML=`${ye("play",12)}<span>恢复中…</span>`,L.className="btn btn-hibernate-active btn-sm"):v.isHibernated||v.userPausedCount>0?(L.innerHTML=`${ye("play",12)}<span>恢复全部</span>`,L.className="btn btn-hibernate-active btn-sm",L.title=`一键恢复全部已休眠仓库与 ${v.userPausedCount} 个已挂起会话`):(L.innerHTML=`${ye("moon",12)}<span>休眠</span>`,L.className="btn btn-sm",L.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!v.activeRepo||v.activeRepo.hibernateActive?I.classList.add("hidden"):(I.classList.remove("hidden"),I.disabled=_!==null,I.innerHTML=v.activeRepo.dispatchPaused?`${ye("play",12)}<span>恢复派发</span>`:`${ye("pause",12)}<span>仅停派发</span>`,I.className=v.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",I.title=v.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(v.isHibernated||v.userPausedCount>0||v.manualStops.length>0||v.pendingMerges.length>0)){b.classList.add("hidden"),b.innerHTML="";return}let Ae=v.manualStops.length+v.pendingMerges.length+v.errors.length;b.classList.remove("hidden"),b.classList.toggle("is-unsafe",v.isHibernated&&!v.safeToShutdown);let Ee=v.totalRepoCount>1?`（${v.hibernatedRepoCount}/${v.totalRepoCount} 仓库已冻结）`:"",st=v.isHibernated?v.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${s(v.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',mt=v.isHibernated?`💤 全局休眠中${Ee}`:"💤 存在待续跑的休眠会话";b.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${s(mt)}</span>
        <span>已挂起 <strong>${v.userPausedCount}</strong> 个会话</span>
        ${st}
      </div>
      <div class="hibernate-banner-actions">
        ${Ae>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${Ae})</button>`:v.report||U?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${_!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let ct=b.querySelector("#hibernateBannerDetailBtn");ct&&(ct.onclick=()=>jt());let kt=b.querySelector("#hibernateBannerRefreshBtn");kt&&(kt.onclick=()=>{Pt(!1)});let It=b.querySelector("#hibernateBannerResumeBtn");It&&(It.onclick=()=>{Ot()})}function Ut(){let v=ie(),j=v.report,pe=U,ke=document.getElementById("hibernateReportSub");ke&&(ke.textContent=v.isHibernated?v.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let Ae=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${pe?`${pe.hibernatedRepoCount}/${pe.totalRepoCount}`:j?.pausedRepoCount??v.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${v.userPausedCount}</span>
          ${j?`<span class="tag">已中止测试：${j.cancelledTestRunCount}</span>`:""}
          ${j?`<span class="tag">已排空合并：${j.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${v.safeToShutdown?"is-safe":"is-unsafe"}">
          ${v.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,Ee=v.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${v.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${v.manualStops.map(Me=>`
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
      `:"",st=v.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${v.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${v.pendingMerges.map(Me=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${Me.taskId} ${s(Me.title||"合并中工单")}</strong> <span class="tag">${s(Me.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(Me.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",mt=v.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${v.errors.length}）</div>
          ${v.errors.map(Me=>`<div style="font-size:12px;margin-bottom:4px;">• ${s(Me)}</div>`).join("")}
        </div>
      `:"",ct=j?.suspendedTasks||[],kt=ct.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${ct.length}）</div>
          ${ct.map(Me=>`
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
      `:"",It=!Ee&&!st&&!mt&&!kt?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";q.innerHTML=`
      ${Ae}
      ${Ee}
      ${st}
      ${mt}
      ${kt}
      ${It}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${v.isHibernated||v.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${_!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,q.querySelectorAll(".hib-copy-sid-btn").forEach(Me=>{Me.onclick=()=>{let Jt=Me.dataset.sid||"";Jt&&bt(Jt,"已复制会话 ID")}});let Et=q.querySelector("#hibModalRefreshBtn");Et&&(Et.onclick=()=>{Pt(!1).then(()=>Ut())});let $t=q.querySelector("#hibModalResumeBtn");$t&&($t.onclick=()=>{We("hibernateReportModal"),Ot()});let Bt=q.querySelector("#hibModalCloseBtn");Bt&&(Bt.onclick=()=>We("hibernateReportModal"))}function jt(){Ut(),ze("hibernateReportModal")}Je({id:"hibernateReportModal",onClose:()=>We("hibernateReportModal")}),P.onclick=()=>We("hibernateReportModal");async function Pt(v=!0){if(y)return U;y=!0;try{let j=await e.getHibernateStatus({scope:"all"});if(U=j,O=j.hibernateActive?j.lastSuspendReport??null:null,dt(),!v){let pe=ie();M(j.hibernateActive?pe.safeToShutdown?`休眠状态已刷新：已挂起 ${j.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${pe.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return j}catch(j){return v||M(`查询休眠状态失败：${j.message}`,{isError:!0}),null}finally{y=!1}}async function vn(){if(!(_||!await tt("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){_="suspend",dt();try{let j=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(O=j,await Promise.all([Pt(!0),Pe(!1,!0)]),(j.manualStopRequired?.length??0)>0||(j.pendingMerges?.length??0)>0||(j.errors?.length??0)>0||!j.safeToShutdown)M(`已休眠 ${j.suspendedTaskCount} 个会话，存在 ${(j.manualStopRequired?.length??0)+(j.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),jt();else{let ke=j.cancelledTestRunCount>0?`、中止 ${j.cancelledTestRunCount} 个测试`:"",Ae=j.drainedMergeCount>0?`、排空 ${j.drainedMergeCount} 个合并`:"";M(`💤 已全局休眠：挂起 ${j.suspendedTaskCount} 个会话${ke}${Ae}，当前可安全关机`,{durationMs:5e3})}}catch(j){M(`全局休眠失败：${j.message}`,{isError:!0})}finally{_=null,dt()}}}async function Ot(){if(!_){_="resume",dt();try{let v=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});O=null,await Promise.all([Pt(!0),Pe(!1,!0)]);let j=[];v.resumedInPlaceCount>0&&j.push(`原地续跑 ${v.resumedInPlaceCount}`),v.resumedFreshSessionCount>0&&j.push(`新会话续跑 ${v.resumedFreshSessionCount}`),v.deferredByConcurrencyCount>0&&j.push(`并发延后 ${v.deferredByConcurrencyCount}`);let pe=j.length>0?`（${j.join("、")}）`:"";v.errors?.length>0?M(`已恢复 ${v.resumedRepoCount} 个仓库${pe}，但有 ${v.errors.length} 项错误：${v.errors[0]}`,{isError:!0,durationMs:6e3}):M(`▶ 已恢复 ${v.resumedRepoCount} 个仓库${pe}`,{durationMs:4500})}catch(v){M(`恢复休眠失败：${v.message}`,{isError:!0})}finally{_=null,dt()}}}function Vt(){if(!t||!qe(t)||r!=="board"){T.classList.add("hidden"),T.innerHTML="";return}let v=t.snapshot.tasks||[],j=new Map(v.map(Re=>[Re.id,Re]));for(let Re of[...u])j.has(Re)||u.delete(Re);if(u.size===0){T.classList.add("hidden"),T.innerHTML="";return}let pe=[...u].map(Re=>j.get(Re)).filter(Re=>!!Re),ke=pe.filter(Re=>Re.status!=="Done"&&Re.status!=="Cancelled"),Ae=pe.filter(Re=>!Re.isArchived&&Re.status==="Draft"),Ee=pe.filter(Re=>!Re.isArchived&&(Re.status==="Failed"||Re.status==="Cancelled")),st=pe.filter(Re=>!Re.isArchived),mt=pe.filter(Re=>!!Re.isArchived),ct=pe.filter(Re=>!Re.isArchived&&Re.status!=="Done"&&Re.status!=="Cancelled"),kt=v.filter(Re=>!Re.isArchived&&["Draft","Blocked","Queued"].includes(Re.status));T.classList.remove("hidden"),T.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${pe.length}</strong> 条工单</span>
        ${kt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${kt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${v.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${ke.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ye("edit",12)}<span>批量编辑${ke.length>0?` (${ke.length})`:""}</span></button>
        ${Ae.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ye("play",12)}<span>发布 (${Ae.length})</span></button>`:""}
        ${Ee.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ye("rotate-ccw",12)}<span>重激活 (${Ee.length})</span></button>`:""}
        ${st.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ye("archive",12)}<span>归档 (${st.length})</span></button>`:""}
        ${mt.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ye("archive-restore",12)}<span>恢复 (${mt.length})</span></button>`:""}
        ${ct.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ye("x",12)}<span>撤销 (${ct.length})</span></button>`:""}
      </div>
    `;let It=T.querySelector("#batchSelectNotStartedBtn");It&&(It.onclick=()=>{u.clear();for(let Re of kt)u.add(Re.id);Dt()}),T.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Re of v)u.add(Re.id);Dt()},T.querySelector("#batchClearSelectionBtn").onclick=()=>{u.clear(),h=null,Dt()};let Et=T.querySelector("#batchOpenEditBtn");Et&&(Et.onclick=()=>{t&&pe.length>0&&Le.open(t,pe)});let $t=T.querySelector("#batchPublishBtn");$t&&($t.onclick=()=>{(async()=>{try{let Re=await e.batchUpdateTasks({taskIds:Ae.map(vt=>vt.id),publishDrafts:!0});M(Re.message||`已批量发布 ${Re.updatedCount} 条草稿工单`),u.clear(),await Pe(!1,!0)}catch(Re){M(`批量发布失败：${Re.message}`)}})()});let Bt=T.querySelector("#batchRetryBtn");Bt&&(Bt.onclick=()=>{(async()=>{let Re=0,vt=0;for(let Gt of Ee)try{await e.retryTask(Gt.id),Re++}catch{vt++}M(vt===0?`已批量重新激活 ${Re} 条工单`:`已重新激活 ${Re} 条工单，${vt} 条失败`),u.clear(),await Pe(!1,!0)})()});let Me=T.querySelector("#batchArchiveBtn");Me&&(Me.onclick=()=>{(async()=>{if(await tt(`确定批量归档已选的 ${st.length} 条工单吗？`,"批量归档工单","确认归档"))try{let vt=st.map(ln=>ln.id),Gt=await e.archiveTasksBatch(vt,!0);i!==null&&vt.includes(i)&&we(),M(Gt.message||`已批量归档 ${vt.length} 条工单`),u.clear(),await Pe(!1,!0)}catch(vt){M(`批量归档失败：${vt.message}`)}})()});let Jt=T.querySelector("#batchUnarchiveBtn");Jt&&(Jt.onclick=()=>{(async()=>{try{let Re=mt.map(Gt=>Gt.id),vt=await e.archiveTasksBatch(Re,!1);M(vt.message||`已批量恢复 ${Re.length} 条工单`),u.clear(),await Pe(!1,!0)}catch(Re){M(`批量恢复失败：${Re.message}`)}})()});let Kt=T.querySelector("#batchCancelBtn");Kt&&(Kt.onclick=()=>{(async()=>{if(!await tt(`确定批量撤销已选的 ${ct.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let vt=0,Gt=0;for(let ln of ct)try{await e.cancelTask(ln.id,"KeepDependentsBlocked",!1),vt++}catch{Gt++}M(Gt===0?`已批量撤销 ${vt} 条工单`:`已撤销 ${vt} 条工单，${Gt} 条失败`),u.clear(),await Pe(!1,!0)})()})}function Dt(){if(t){if(pt(),r==="workflows"){T.classList.add("hidden"),Gn(S);let v=c;c=null,d?(se.updateBoardState(t),v&&se.openRef(v)):(d=!0,se.mount(S,t,v)),Ln();return}if(d&&(se.unmount(),d=!1),!qe(t)){T.classList.add("hidden"),Gn(S),bo(S,t,e,{onRepositoryChanged:async()=>{et(),await Pe(!1,!0)},onUserConfigUpdated:async()=>{await Pe(!1,!0)},onOpenWorkflowLibrary:()=>{le()},onOpenSessionLocal:()=>{ae.open()}});return}r==="board"?_o(S,t,{archivedSectionExpanded:l,collapsedTaskIds:p,selectedTaskIds:u},{onSelectTask:v=>{bn(v,!1)},onToggleTaskSelection:(v,j,pe,ke)=>{if(pe&&h!==null&&ke.length>0){let Ae=ke.indexOf(h),Ee=ke.indexOf(v);if(Ae>=0&&Ee>=0){let st=Math.min(Ae,Ee),mt=Math.max(Ae,Ee);for(let ct=st;ct<=mt;ct++)j?u.add(ke[ct]):u.delete(ke[ct])}else j?u.add(v):u.delete(v)}else j?u.add(v):u.delete(v);h=v,Dt()},onToggleSectionSelection:(v,j)=>{for(let pe of v)j?u.add(pe):u.delete(pe);Dt()},onOpenTaskFolder:v=>{(async()=>{try{let j=await e.openTaskStorageFolder(v);M(j.message||`已打开工单 #${v} 文件空间`)}catch(j){M(`打开文件空间失败：${j.message}`)}})()},onForceWake:v=>{(async()=>{try{await e.forceWake(v,"用户从看板卡片点击强制唤醒"),M(`工单 #${v} 已强制唤醒`),await Pe(!1,!0)}catch(j){M(`强制唤醒失败：${j.message}`)}})()},onApprovePlan:v=>{(async()=>{try{await e.approvePlan(v,!0),M(`工单 #${v} 已批准并开工`),await Pe(!1,!0)}catch(j){M(`批准失败：${j.message}`)}})()},onRetryTask:v=>{(async()=>{try{await e.retryTask(v),M(`工单 #${v} 已重新激活`),await Pe(!1,!0)}catch(j){M(`重新激活失败：${j.message}`)}})()},onStartTaskNow:v=>{(async()=>{try{await e.startTaskNow(v),M(`工单 #${v} 已手动开始执行`),await Pe(!1,!0)}catch(j){M(`手动开始执行失败：${j.message}`)}})()},onArchiveTask:(v,j)=>{(async()=>{try{let pe=await e.archiveTask(v,j);M(pe.message||(j?`工单 #${v} 已归档`:`工单 #${v} 已取消归档`)),j&&i===v&&we(),await Pe(!1,!0)}catch(pe){M(`归档操作失败：${pe.message}`)}})()},onBulkArchiveDone:v=>{v.length&&(async()=>{M(`正在归档 ${v.length} 条已完成工单...`);try{let j=await e.archiveTasksBatch(v,!0);i!==null&&v.includes(i)&&we(),M(j.message||`已归档 ${j.archivedTaskCount??v.length} 条已完成工单`),await Pe(!1,!0)}catch(j){M(`批量归档失败：${j.message}`)}})()},onToggleTreeNode:v=>{p.has(v)?p.delete(v):p.add(v),Dt()},onSetTreeCollapsedAll:(v,j)=>{for(let pe of v)j?p.add(pe):p.delete(pe);Dt()},onToggleArchivedSection:()=>{l=!l,Pe(!1,!0)}}):(Gn(S),n?Go(S,n,t.snapshot.tags||[],{onSelectTask:v=>{bn(v,!1)},includeArchived:g,onToggleIncludeArchived:()=>{g=!g,Pe(!1,!0)},rangePreset:f.timePreset!=="all"?f.timePreset==="custom"?"custom":f.timePreset:C,onChangeRangePreset:v=>{C=v,f.timePreset!=="all"&&(f.timePreset="all",oe.value="all",re.classList.add("hidden")),Pe(!1,!0)},ledgerReport:a}):(S.className="tree-page",S.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),Ln(),Se.refresh(t),Le.refresh(t),Qe.refresh(t),_e.refresh(t),Q.refresh(t)}}function yn(v,j){if(B.delete(v),B.set(v,j),B.size>40){let pe=B.keys().next().value;pe!==void 0&&B.delete(pe)}}function Vs(v){let j=t?.snapshot;if(!j)return null;let pe=j.tasks||[],ke=pe.find(Me=>Me.id===v);if(!ke)return null;let Ae=new Map(pe.map(Me=>[Me.id,Me])),Ee=new Map((j.tags||[]).map(Me=>[Me.id,Me])),st=ke.parentTaskId?Ae.get(ke.parentTaskId)??null:null,mt=pe.filter(Me=>Me.parentTaskId===v),ct=pe.filter(Me=>(Me.dependencyIds||[]).includes(v)),kt=(ke.dependencyIds||[]).map(Me=>Ae.get(Me)).filter(Me=>!!Me).map(Me=>({taskId:Me.id,title:Me.title,status:Me.status,mergedCommitHash:Me.mergedCommitHash??null})),It=(ke.tagIds||[]).map(Me=>Ee.get(Me)).filter(Me=>!!Me),Et=t?.testQueue,Bt=[...Et?.running||[],...Et?.queued||[],...Et?.recentCompleted||[]].find(Me=>Me.taskId===v)??null;return{detail:{task:ke,parentTask:st,subtasks:mt,subtaskProgress:j.subtaskProgressByTaskId?.[String(v)]??null,tags:It,prerequisites:kt,dependents:ct,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:j.unreadMessageCounts?.[String(v)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(v),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(v),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(v),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(v),isStaleSession:(j.staleSessionTaskIds||[]).includes(v),sessionActivity:j.sessionActivities?.[String(v)]??null,latestTestRun:Bt}}function zs(v){if(!v?.detail?.task)throw new Error("工单详情数据不完整");let j=new Map((t?.snapshot?.tasks||[]).map(Ae=>[Ae.id,Ae])),pe=t?.mergeQueue?.active??null,ke=t?.mergeQueue?.queued?.find(Ae=>Ae.taskId===v.detail.task.id);eo(v,e,{onRefresh:()=>Pe(!0,!0),onSelectTask:Ae=>{bn(Ae,!1)},onEditTask:(Ae,Ee)=>{t&&Se.openEdit(t,Ae,Ee)},onCreateSubtask:Ae=>{t&&Se.openCreate(t,Ae)},onOpenDocument:Ae=>{Ne.openDocument(Ae)},onOpenTaskLogs:Ae=>{be.openLiveLogs(Ae)},onOpenTestLogFile:Ae=>{let Ee=Ae.startsWith("run-")?`${Ae}.log`:`run-${Ae}.log`;be.openLogFile("test",Ee)},onCloseDrawer:we},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:j,activeMerge:pe,mergeQueueEntry:ke}),Ln()}async function bn(v,j){if(j){let ke=document.getElementById("detailDrawer");if(!ke||ke.classList.contains("hidden"))return}let pe=++x;if(i=v,!j){let ke=B.get(v),Ae=!1;if(ke)try{zs(ke),Ae=!0}catch{B.delete(v)}if(!Ae)try{let Ee=Vs(v);if(Ee){zs(Ee);let st=document.getElementById("detailSlotEvents");st&&(st.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ke=await e.getTask(v);if(pe!==x||i!==v)return;if(!ke?.detail?.task)throw new Error("服务端返回的工单详情格式异常");zs(ke),yn(v,ke)}catch(ke){if(A||F!=="normal")return;!j&&pe===x&&i===v&&M(`读取详情失败：${ke.message}`)}}async function Pe(v=!1,j=!1){if(!D&&!(v&&F==="stopped")){D=!0;try{let pe=Zs(f,l),ke=await e.getSnapshot(pe),Ae=Te(ke),Ee=j||!t||Ae!==k;t=ke,k=Ae;let st=!1;if(r==="timeline"&&qe(t)){let ct=f.timePreset==="all"?{...f,timePreset:C}:f,kt=Zs(ct,g),[It,Et]=await Promise.all([e.getTimeline(kt),e.getLedgerAnalytics({fromUtc:kt.fromUtc,toUtc:kt.toUtc}).catch(()=>null)]),$t=JSON.stringify(It),Bt=JSON.stringify(Et);st=j||!n||$t!==K||Bt!==V,n=It,a=Et,K=$t,V=Bt}Ee||st?Dt():pt(),(qe(t)&&(!!t.snapshot.hibernateActive||(t.snapshot.userPausedTaskCount??0)>0)||U?.hibernateActive||(U?.userPausedTaskCount??0)>0)&&Pt(!0),i!==null&&qe(t)&&await bn(i,!0),r==="workflows"&&d&&se.refreshCatalogOnly(),ae.refreshIfOpen()}catch(pe){if(A||F!=="normal")return;let ke=pe.message||String(pe);t?v||M(`刷新失败：${ke}`):Ke("暂时无法读取 AgentBoard 数据（将自动重试）",ke)}finally{D=!1}}}let Yn=(v,j,pe,ke="auto")=>{let Ae=v.classList.contains("hidden");if(Oe(v),!Ae){v.classList.add("hidden");return}pe&&pe(),v.classList.remove("hidden"),go(v,j,ke)},Ks={onSwitchRepo:async v=>{try{let j=await e.switchRepository(v);M(`已切换仓库：${j.repository.name}`),et(),await Pe(!1,!0)}catch(j){M(`切换仓库失败：${j.message}`)}},onOpenManager:v=>{at.open(t,v)}};G.onclick=v=>{v.stopPropagation(),Yn(W,G,()=>{t&&Fs(W,t,Ks)},"left")},Y.onclick=v=>{if(v.stopPropagation(),!qe(t)){at.open(t,"repos");return}Yn(R,Y,()=>{t&&ia(R,t,He)},"right")},ce.onclick=v=>{v.stopPropagation(),Yn(X,ce,()=>{t&&Ds(X,t,He)},"right")},he.onclick=v=>{v.stopPropagation(),Yn(ee,he,void 0,"right")},fe.onclick=v=>{v.stopPropagation(),Yn(N,fe,void 0,"left")},window.addEventListener("resize",()=>Oe()),document.addEventListener("click",v=>{let j=v.target;!W.contains(j)&&!R.contains(j)&&!X.contains(j)&&!ee.contains(j)&&!N.contains(j)&&Oe()}),Z.onclick=()=>{Pe(!1,!0)},ge.onclick=()=>{Oe(),qe(t)&&Se.openCreate(t,null)},Fe.onclick=()=>{Oe(),ae.open()},wt.onclick=()=>{Oe(),ht()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{Oe(),le()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{Oe(),ae.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{Oe(),at.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{Oe(),lt()},document.getElementById("menuTestProfilerBtn").onclick=()=>{Oe(),qe(t)?Ie.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{Oe(),Ht()},document.getElementById("menuScheduleBtn").onclick=()=>{Oe(),qe(t)?Q.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{Oe(),qe(t)?Qe.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{Oe(),qe(t)?_e.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{Oe(),be.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{Oe(),it.open()},document.getElementById("menuSystemBtn").onclick=()=>{Oe(),Be.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(Oe(),!qe(t)){M("请先添加或选择一个 Git 仓库");return}ze("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>We("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>We("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>We("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>We("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>We("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let v=document.getElementById("confirmFastForwardBtn"),j=document.getElementById("fastForwardCleanUntracked").checked;v.disabled=!0,v.textContent="正在快进...",e.fastForwardMain(j).then(pe=>(We("fastForwardModal"),M(pe.message||"本地 main 已快进至远端"),Pe(!1,!0))).catch(pe=>{M(`快进本地 main 失败：${pe.message}`)}).finally(()=>{v.disabled=!1,v.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{bs("detailDrawer","button")};let In=v=>{r!==v&&(r=v,js(v,v==="workflows"?se.getSelectedRef():null),Dt(),v==="timeline"&&Pe(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>In("board"),document.getElementById("viewTimelineBtn").onclick=()=>In("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>In("workflows"),window.addEventListener("hashchange",()=>{let v=ur();v.view&&(v.view==="workflows"?le(v.ref):In(v.view))}),L.onclick=()=>{let v=ie();v.isHibernated||v.userPausedCount>0?Ot():vn()},I.onclick=()=>{if(!qe(t))return;let v=!t.snapshot.dispatchPaused;He.onUpdateRuntime(v).then(()=>{M(v?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(j=>{M(`更新派发状态失败：${j.message}`)})},oe.onchange=()=>{f.timePreset=oe.value,re.classList.toggle("hidden",f.timePreset!=="custom"),Pe(!1,!0)},ue.onchange=()=>{f.customFrom=ue.value,Pe(!1,!0)},te.onchange=()=>{f.customTo=te.value,Pe(!1,!0)},$e.onchange=()=>{f.filterTerminalOnly=$e.checked,Pe(!1,!0)},ve.onchange=()=>{f.selectedTagId=ve.value?Number(ve.value):null,Pe(!1,!0)},xe.onchange=()=>{f.includeChildTags=xe.checked,Pe(!1,!0)},Ce.oninput=()=>{f.search=Ce.value,window.clearTimeout($),$=window.setTimeout(()=>{Pe(!0,!0)},250)},Ve.onclick=()=>{f.timePreset="all",f.customFrom="",f.customTo="",f.filterTerminalOnly=!0,f.search="",f.selectedTagId=null,f.includeChildTags=!0,oe.value="all",re.classList.add("hidden"),ue.value="",te.value="",$e.checked=!0,ve.value="",xe.checked=!0,Ce.value="",Pe(!1,!0)},document.getElementById("attachForm").addEventListener("submit",v=>{v.preventDefault(),(async()=>{try{let j=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,We("attachModal"),M(`已绑定现有会话为工单 #${j.id}`),await Pe(!1,!0)}catch(j){M(`绑定失败：${j.message}`)}})()}),window.addEventListener("keydown",v=>{if(v.key==="Escape"){Oe(),Xn()===null&&u.size>0&&(u.clear(),h=null,Dt());return}if(Xn()!==null)return;let j=v.target?.tagName;j==="INPUT"||j==="TEXTAREA"||j==="SELECT"||v.ctrlKey||v.metaKey||v.altKey||(v.key==="/"?r!=="workflows"&&(v.preventDefault(),Ce.focus(),Ce.select()):v.key==="1"?In("board"):v.key==="2"?In("timeline"):v.key==="3"&&In("workflows"))}),window.addEventListener("error",v=>{Ke("看板脚本运行异常",v.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",v=>{if(A||F!=="normal")return;let j=v.reason instanceof Error?v.reason.message:String(v.reason??"未知异步错误");Ke("看板异步请求异常",j)}),(async()=>{try{await e.connect(v=>{!v||typeof v!="object"||!("snapshot"in v)&&!("hasActiveRepository"in v)||(t=v,k=Te(v),Dt())},()=>{Pe(!0,!1)},v=>{let j=document.getElementById("bootSubText");j&&!t&&(j.textContent=v)}),t||await Pe(!1,!0),it.loadInitialStatus(),Pt(!0)}catch(v){Ke("连接 AgentBoard 失败",v.message||String(v))}})()}function Wt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function me(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i={};if(a)try{i=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let o=new Error(typeof i.error=="string"&&i.error||`请求失败（HTTP ${n.status}）`);throw o.status=n.status,typeof i.code=="string"&&(o.code=i.code),typeof i.actualSourceSha256=="string"&&(o.actualSourceSha256=i.actualSourceSha256),o}return i}var _s=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return me(`/api/board${Wt(t)}`)}listArchivedTasks(t){return me(`/api/tasks/archived${Wt(t)}`)}getTask(t){return me(`/api/tasks/${t}`)}createTask(t){return me("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return me(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return me("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return me("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return me(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return me(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return me(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return me(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return me(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return me(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return me(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return me(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return me(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return me(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return me("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return me(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return me(`/api/workflows${Wt(t)}`)}getWorkflow(t){return me(`/api/workflows/item${Wt({ref:t})}`)}parseWorkflow(t){return me("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return me("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return me("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return me("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return me("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return me(`/api/workflows/item${Wt({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return me(`/api/skills${Wt(t)}`)}getWorkflowSchema(){return me("/api/workflows/schema")}listWorkflowRuns(t={}){return me(`/api/workflows/runs${Wt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return me("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return me(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return me(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return me(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return me(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return me(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return me(`/api/analytics/timeline${Wt(t)}`)}getLedgerAnalytics(t={}){return me(`/api/analytics/ledger${Wt(t)}`)}inspectCommits(t){return me(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return me(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return me(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r={};if(o)try{r=JSON.parse(o)}catch{throw i.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${i.status}）`)}if(!i.ok)throw new Error(typeof r.error=="string"&&r.error||`上传附件失败（HTTP ${i.status}）`);return r}deleteAttachment(t){return me(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return me(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return me(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return me(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return me(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return me(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return me(`/api/logs${Wt(t)}`)}listLogFiles(t="all"){return me(`/api/logs/files${Wt({kind:t})}`)}readLogFileTail(t,n,a=400){return me(`/api/logs/files/content${Wt({kind:t,file:n,tailLines:a})}`)}createTag(t){return me("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return me(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return me(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return me("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return me("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return me(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return me("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}async listOrphanWorktrees(){let t=await me("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return me("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return me("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return me("/api/performance-plans")}setPerformancePlanEnabled(t){return me("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return me("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return me(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return me(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return me("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return me(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return me(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return me("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return me("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return me(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return me(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return me(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return me(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return me(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return me("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return me("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return me(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return me(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return me("/api/repos")}addOrCreateRepository(t){return me("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return me(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return me(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return me(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return me("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return me(`/api/fs/browse${Wt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return me("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return me("/api/update/status")}checkForUpdates(){return me("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return me("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return me("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return me("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return me("/api/system/status")}restartSystem(){return me("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return me("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return me(`/api/system/hibernate-status${Wt({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return me("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return me("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return me(`/api/tests/profiler${Wt({top:t,recentRuns:n})}`)}previewSmartTest(t){return me(`/api/tests/smart-config/preview${Wt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return me("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};pr(new _s);})();
