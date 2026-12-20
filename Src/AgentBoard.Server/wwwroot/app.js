(()=>{var nr={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ye(e,t=14,n=""){let a=nr[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var sr=1e3,ar=10,os=new Map,$t=[],Fn=new Map,ua=!1;function Hs(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function pa(){$t.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(sr+t*ar))})}function or(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function ma(){ua||(ua=!0,window.addEventListener("keydown",e=>{if($t.length===0)return;let t=$t[$t.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){$t.pop();return}if(e.key==="Escape"){if(os.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),rs(t.id,"escape");return}if(e.key==="Tab"){let a=Hs(n);if(a.length===0)return;let i=a[0],o=a[a.length-1],r=document.activeElement;!r||!n.contains(r)?(e.preventDefault(),(e.shiftKey?o:i).focus()):e.shiftKey&&r===i?(e.preventDefault(),o.focus()):!e.shiftKey&&r===o&&(e.preventDefault(),i.focus())}},!0))}function Ye(e){ma(),os.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;Fn.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{Fn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=Fn.get(e.id)===!0;Fn.set(e.id,!1),a&&n.target===t&&rs(e.id,"backdrop")}))}function ze(e,t){ma(),os.has(e)||Ye({id:e});let n=document.getElementById(e);if(!n)return;let a=$t.findIndex(r=>r.id===e),i=null;if(a>=0)i=$t[a].openerEl,$t.splice(a,1);else{let r=document.activeElement;r&&!n.contains(r)&&(i=r)}if($t.push({id:e,openerEl:i}),pa(),n.classList.remove("hidden"),t?.focusSelector){let r=n.querySelector(t.focusSelector);if(r){r.focus();return}}let o=document.activeElement;if(!o||!n.contains(o)){let r=n.querySelector("[autofocus]")||Hs(n)[0];r?r.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Fe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),Fn.delete(e);let n=$t.findIndex(i=>i.id===e),a=null;if(n>=0&&(a=$t[n].openerEl,$t.splice(n,1)),pa(),a&&a.isConnected&&$t.length===0)a.focus();else if($t.length>0){let i=document.getElementById($t[$t.length-1].id);i&&!i.contains(document.activeElement)&&Hs(i)[0]?.focus()}}function rs(e,t="button"){let n=os.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(or(a),M(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||Fe(e)):Fe(e),!0)}function Ot(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Nn(){for(let e=$t.length-1;e>=0;e--){let t=$t[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}function ft(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(o=>o.isAvailable)?.name?.trim();if(a)return a;let i=e?.adapters?.[0]?.name?.trim();return i||"paseo"}var yt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},Tn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},ha={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function is(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":yt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function jt(e){return e?e.slice(0,10):""}function Ze(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ls(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),i=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${i}`;let o=String(n.getMonth()+1).padStart(2,"0"),r=String(n.getDate()).padStart(2,"0");return`${o}-${r} ${a}:${i}`}function Ds(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),i=String(t.getHours()).padStart(2,"0"),o=String(t.getMinutes()).padStart(2,"0"),r=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${i}:${o}:${r}`}function ut(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let i=Math.floor(n/60),o=n%60;return o>0?`${i}h ${o}m`:`${i}h`}function ot(e){return e==null||!Number.isFinite(e)?"":ut(Math.max(0,e)/1e3)}function ds(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${ut(t)}`}var fa=4500,rr=1e4;function ir(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function M(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??ir(e),i=t?.durationMs??(a?rr:fa);n._duration=i;let o=()=>{window.clearTimeout(n._t),n._t=void 0},r=()=>{o(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??fa)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,o()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||r()})),n.classList.toggle("toast-error",a);let c=a?`<span class="toast-icon toast-icon-err">${ye("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ye("check",15)}</span>`;n.innerHTML=`${c}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ye("x",13)}</button>`;let d=n.querySelector(".toast-close-btn");d&&(d.onclick=()=>{o(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||r()}function bt(e,t="已复制"){if(!navigator.clipboard){M(e);return}navigator.clipboard.writeText(e).then(()=>M(`${t}：${e}`)).catch(()=>M(e))}function qt(e){let t=new Map,n=new Set(e.map(r=>r.id));for(let r of e){let c=r.parentId&&n.has(r.parentId)?r.parentId:null,d=t.get(c)||[];d.push(r),t.set(c,d)}for(let r of t.values())r.sort((c,d)=>c.sortOrder-d.sortOrder||c.id-d.id);let a=[],i=new Set,o=(r,c,d)=>{let l=t.get(r)||[];for(let m of l){if(i.has(m.id))continue;i.add(m.id);let u=d?`${d} / ${m.name}`:m.name;a.push({tag:m,depth:c,fullPath:u}),o(m.id,c+1,u)}};return o(null,0,""),a}function Ws(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,i=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let o=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(o-24*36e5).toISOString(),n.toUtc=new Date(o).toISOString()}else if(e.timePreset==="today"){let o=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=o.toISOString(),n.toUtc=i}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=i;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let o=new Date(e.customTo);o.setHours(23,59,59,999),n.toUtc=o.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var On=null,ga=!1;function tt(e,t="确认操作",n="确定",a=!1){let i=document.getElementById("confirmModal"),o=document.getElementById("confirmModalTitle"),r=document.getElementById("confirmModalMessage"),c=document.getElementById("confirmModalOkBtn"),d=document.getElementById("confirmModalCancelBtn"),l=document.getElementById("confirmModalCloseBtn");return!i||!o||!r||!c||!d||!l?Promise.resolve(!1):(On&&On(!1),ga||(ga=!0,Ye({id:"confirmModal",onClose:()=>{On?.(!1)}})),o.textContent=t,r.textContent=e,c.textContent=n,c.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(m=>{let u=!1,g=f=>{u||(u=!0,On=null,c.onclick=null,d.onclick=null,l.onclick=null,Fe("confirmModal"),m(f))};On=g,c.onclick=()=>g(!0),d.onclick=()=>g(!1),l.onclick=()=>g(!1),ze("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function qn(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function Un(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function lr(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let i=e[a];if(i==="'"&&!n)t=!t;else if(i==='"'&&!t)n=!n;else if(i==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function dr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,i=-1,o=-1,r=null;for(let c of t){let d=c.trim();if(!d||d.startsWith("#"))continue;let l=c.length-c.trimStart().length;if(!a){l===0&&/^inputs\s*:\s*(#.*)?$/.test(d)&&(a=!0,i=l);continue}if(l<=i)break;let m=lr(d),u=m.indexOf(":");if(u<=0)continue;let g=m.slice(0,u).trim(),f=m.slice(u+1).trim();r===null||l<=o?(r&&n.push(r),o=l,r={name:Un(g),type:"string",required:!1,defaultValue:f?Un(f):void 0}):r&&(g==="type"&&f?r.type=Un(f):g==="required"?r.required=f.toLowerCase()==="true":g==="default"&&f!=="null"&&f!=="~"?r.defaultValue=Un(f):g==="description"&&f&&(r.description=Un(f)))}return r&&n.push(r),n}function cr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Vt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function zt(e,t,n="— 请选择工作流模板 —"){let a=e.filter(c=>!c.kind||c.kind==="Workflow"),i=a.length>0?a:e,o=[`<option value="">${s(n)}</option>`],r=!!(t&&i.some(c=>c.canonicalRef===t));t&&!r&&o.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let c of i)o.push(`<option value="${s(c.canonicalRef)}">${s(cr(c))}</option>`);return o.join("")}function an(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(o=>{let r=t[o.name]??o.defaultValue??"",c=o.required?' <span style="color:var(--err);">*</span>':"",d=o.description?`<span class="text-faint" style="font-size:11px;">${s(o.description)}</span>`:"",l=`${a}_wfInput_${o.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(o.name)}${c} <code class="text-faint">(${s(o.type||"string")})</code></span>
        <input id="${s(l)}" type="text" data-wf-input="${s(o.name)}" value="${s(r)}" placeholder="${s(o.defaultValue??`输入 ${o.name}`)}" ${n?"disabled":""} />
        ${d}
      </label>
    `}).join("")}</div>`}function Ct(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function on(e){let t={};for(let[n,a]of Object.entries(e)){let i=n.trim();i&&a!==""&&(t[i]=a)}return Object.keys(t).length>0?t:void 0}var Fs=new Map,Ns=new Map;function xn(){Fs.clear(),Ns.clear()}function Os(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function qs(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function Kt(e,t,n=!1){let a=t??"__global__";if(!n){let r=Fs.get(a);if(r)return r}let i=await e.listWorkflows({kind:"workflow"}),o=Array.isArray(i?.workflows)?i.workflows:[];return Fs.set(a,o),o}async function Gt(e,t,n=!1){if(!t)return[];let a=n?void 0:Ns.get(t);if(a)return a;let i=await e.getWorkflow(t),o;return i.definition&&i.definition.inputs&&typeof i.definition.inputs=="object"?o=Object.entries(i.definition.inputs).map(([r,c])=>({name:r,type:c?.type||"string",required:!!c?.required,defaultValue:c?.default!=null?String(c.default):"",description:c?.description||""})):o=dr(i.yamlContent),Ns.set(t,o),o}var In=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function mn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function _n(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],i=ft(e),o=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:i,r=e?.adapters?.find(m=>m.name.toLowerCase()===o.toLowerCase()),c=a?.model?.trim()||t,l=(e?.modelsByAdapter?.[o]||[]).find(m=>m.modelId.toLowerCase()===c.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:o,adapterDisplayName:r?.displayName||o,model:c,modelDisplayName:l?.displayName||c}}function rn(e,t,n,a){let i=(n.adapterName||"").trim().toLowerCase(),o=(n.model||"").trim().toLowerCase(),r=mn(o),c=In.map(l=>{let m=_n(t,l.key),u=m.isConfigured&&m.adapterName.toLowerCase()===i&&m.model.toLowerCase()===o,g=r===l.key&&(i==="auto"||i===""||!m.isConfigured),f=u||g,A=m.isConfigured?`${m.adapterDisplayName} · ${m.modelDisplayName}`:"未配置（点配置）",B=m.isConfigured?`${l.label} 档位 → ${m.adapterDisplayName} (${m.adapterName}) / ${m.modelDisplayName} (${m.model})`:`${l.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${l.badgeClass}${f?" is-active":""}${m.isConfigured?"":" is-unconfigured"}" data-tier-key="${l.key}" title="${s(B)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(l.label)}</span>
          ${f?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(A)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${c}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ye("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(l=>{l.onclick=()=>{let m=l.dataset.tierKey,u=_n(t,m);a.onSelectTier(m,u)}});let d=e.querySelector(".tier-config-link");d&&a.onOpenTierConfig&&(d.onclick=()=>a.onOpenTierConfig?.())}var ur={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function pr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function mr(e){return ur[e]||e||"模型"}var Mn=null;function Et(e,t){let n=t.boardState,a=t.adapterName||"",i=t.value??"",o=!!t.allowEmpty,r=t.emptyLabel||"（留空 / 跟随默认）",c=!!t.includeTierOptions,d=t.allowCustom!==!1,l=!!t.allowSaveCustom,m=t.placeholder||"选择模型...",u=!1,g=!1,f=!1,A=!1,B="",T=-1,D=null;e.classList.add("ms-host");let k=()=>a&&a!=="auto"&&a!=="tier"?a:ft(n),y=()=>{let v=k();return n?.adapters?.find(E=>E.name.toLowerCase()===v.toLowerCase())||null},z=()=>{let v=k();if(!n?.modelsByAdapter)return[];let E=n.modelsByAdapter[v];if(E)return E;let R=Object.keys(n.modelsByAdapter).find(I=>I.toLowerCase()===v.toLowerCase());return R?n.modelsByAdapter[R]:[]},_=()=>{let v=[],E=new Set;if(c)for(let I of In){let q=_n(n,I.key),x=q.isConfigured?`→ ${q.adapterDisplayName} / ${q.modelDisplayName}`:`→ 跟随默认环境 (${q.adapterDisplayName})`;v.push({group:"tier",value:I.key,displayName:`${I.label} 档位`,subtitle:I.key,description:`${I.shortDesc} ${x}`,sourceLabel:"用户档位",tierKey:I.key}),E.add(I.key.toLowerCase())}let R=z();for(let I of R){let q=I.modelId.toLowerCase();c&&E.has(q)||(E.add(q),v.push({group:pr(I),value:I.modelId,displayName:I.displayName||I.modelId,subtitle:I.displayName&&I.displayName!==I.modelId?I.modelId:"",description:I.description||"",sourceLabel:mr(I.source)}))}return v},p=v=>{if(!v)return null;let E=_(),R=E.find(I=>I.value.toLowerCase()===v.toLowerCase());if(R)return R;if(c){let I=mn(v);if(I)return E.find(q=>q.group==="tier"&&q.value===I)||null}return null},b=v=>v?p(v)!==null:o,L=()=>{t.onChange?.(i,{isCustom:u||!!i&&!b(i),saveCustom:g})},C=()=>{A&&(A=!1,B="",T=-1,D&&(D.remove(),D=null),document.removeEventListener("mousedown",N,!0),document.removeEventListener("keydown",j,!0),window.removeEventListener("resize",P),Mn===C&&(Mn=null),F())},N=v=>{let E=v.target;E&&(e.contains(E)||D?.contains(E)||C())},j=v=>{A&&v.key==="Escape"&&(v.preventDefault(),v.stopPropagation(),C())},P=()=>{if(!D)return;let v=e.querySelector(".ms-trigger");if(!v)return;let E=v.getBoundingClientRect(),R=Math.max(E.width,280),I=Math.min(R,window.innerWidth-20),q=Math.max(10,Math.min(E.left,window.innerWidth-I-10)),x=window.innerHeight-E.bottom-12,U=E.top-12,H=x<220&&U>x,X=Math.max(160,Math.min(340,H?U:x));D.style.width=`${I}px`,D.style.left=`${q}px`,H?(D.style.top="auto",D.style.bottom=`${window.innerHeight-E.top+4}px`):(D.style.bottom="auto",D.style.top=`${E.bottom+4}px`);let ee=D.querySelector(".ms-list");ee&&(ee.style.maxHeight=`${Math.max(120,X-92)}px`)},V=(v,E=!1)=>{i=v,u=E,E||(g=!1),C(),F(),L(),E&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},W=async()=>{let v=k();if(!(!v||f)){f=!0,F(),A&&h();try{let E=await t.transport.refreshAdapterModels(v);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[E.adapterName||v]:E.models||[]}),t.onModelsRefreshed?.(E.adapterName||v,E.models||[]),M(`已刷新 ${v} 模型列表（${(E.models||[]).length} 个）`)}catch(E){M(`刷新模型失败：${E.message}`)}finally{f=!1,F(),A&&h()}}},w=()=>{let v=B.trim().toLowerCase(),E=[];o&&(!v||r.toLowerCase().includes(v)||"默认".includes(v)||"留空".includes(v))&&E.push({type:"empty"});for(let R of _())(!v||R.displayName.toLowerCase().includes(v)||R.value.toLowerCase().includes(v)||R.description.toLowerCase().includes(v)||R.sourceLabel.toLowerCase().includes(v))&&E.push({type:"entry",entry:R});return E},h=()=>{if(!D)return;let v=D.querySelector(".ms-list");if(!v)return;let E=w();if(E.length===0){v.innerHTML=`<div class="ms-empty">未找到匹配「${s(B)}」的模型${d?"，可在下方手动输入自定义 ID":""}</div>`;return}let R={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},I=[],q=0,x=null;for(let U of E){if(U.type==="empty"){let G=!u&&i==="",te=q===T;I.push(`
          <button type="button" class="ms-option${G?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${q}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(r)}</span>
            </div>
            ${G?'<span class="ms-check">✓</span>':""}
          </button>
        `),q++;continue}let{entry:H}=U;H.group!==x&&(x=H.group,I.push(`<div class="ms-group-label">${s(R[H.group])}</div>`));let X=!u&&i.toLowerCase()===H.value.toLowerCase(),ee=q===T,O=H.tierKey?`<span class="ms-tier-tag tier-badge-${H.tierKey}">${s(H.tierKey.toUpperCase())}</span>`:"";I.push(`
        <button type="button" class="ms-option${X?" is-selected":""}${ee?" is-highlighted":""}" data-ms-idx="${q}" data-ms-val="${s(H.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${O}
              <span class="ms-option-name">${s(H.displayName)}</span>
              ${H.subtitle?`<span class="ms-option-id mono">${s(H.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(H.sourceLabel)}</span>
            </div>
            ${H.description?`<div class="ms-option-desc">${s(H.description)}</div>`:""}
          </div>
          ${X?'<span class="ms-check">✓</span>':""}
        </button>
      `),q++}v.innerHTML=I.join(""),v.querySelectorAll("[data-ms-val]").forEach(U=>{U.onclick=()=>{V(U.dataset.msVal??"",!1)}})},$=()=>{if(A){C();return}Mn&&Mn!==C&&Mn(),Mn=C,A=!0,B="",T=-1;let v=y(),E=!!v?.capabilities?.supportsDynamicModelSync,R=k();D=document.createElement("div"),D.className="ms-dropdown",D.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(v?.displayName||R||"")} 模型名称或 ID..." />
        ${E?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(v?.displayName||R)} 重新拉取模型列表">${ye("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${d?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(D),h(),P(),F();let I=D.querySelector(".ms-search-input");I.oninput=()=>{B=I.value,T=0,h()},I.onkeydown=U=>{let H=w();if(U.key==="ArrowDown")U.preventDefault(),H.length>0&&(T=(T+1)%H.length,h(),D?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(U.key==="ArrowUp")U.preventDefault(),H.length>0&&(T=T<=0?H.length-1:T-1,h(),D?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(U.key==="Enter"){U.preventDefault();let X=H[T>=0?T:0];X?V(X.type==="empty"?"":X.entry.value,!1):d&&B.trim()&&V(B.trim(),!0)}};let q=D.querySelector(".ms-dropdown-refresh");q&&(q.onclick=()=>{W()});let x=D.querySelector(".ms-custom-trigger");x&&(x.onclick=()=>{let U=B.trim()||i;V(U,!0)}),window.setTimeout(()=>I.focus(),0),document.addEventListener("mousedown",N,!0),document.addEventListener("keydown",j,!0),window.addEventListener("resize",P)},F=()=>{let E=!!y()?.capabilities?.supportsDynamicModelSync,R=p(i),I="";u?I=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(i||"手动输入中...")}</span></span>`:i?R?I=`
        <span class="ms-trigger-text">
          ${R.tierKey?`<span class="ms-tier-tag tier-badge-${R.tierKey}">${s(R.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(R.displayName)}</span>
          ${R.subtitle?`<span class="ms-trigger-id mono">${s(R.subtitle)}</span>`:""}
        </span>
      `:I=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(i)}</span><span class="ms-option-source">自定义</span></span>`:I=`<span class="ms-trigger-text ms-trigger-placeholder">${s(o?r:m)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${A?" is-open":""}" aria-expanded="${A?"true":"false"}">
          ${I}
          <span class="ms-chevron">▾</span>
        </button>
        ${E?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${f?"disabled":""}>${ye("refresh",13)}</button>`:""}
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
    `;let q=e.querySelector(".ms-trigger");q.onclick=()=>$();let x=e.querySelector(".ms-refresh-btn");x&&(x.onclick=()=>{W()});let U=e.querySelector(".ms-custom-input");U&&(U.oninput=()=>{i=U.value.trim(),L()});let H=e.querySelector(".ms-save-custom-cb");H&&(H.onchange=()=>{g=H.checked,L()});let X=e.querySelector(".ms-back-picker-btn");X&&(X.onclick=()=>{u=!1,g=!1,F(),$()})};return F(),{getValue:()=>i.trim(),isCustomValue:()=>u||!!i.trim()&&!b(i.trim()),shouldSaveCustom:()=>u&&g,setState(v){v.boardState!==void 0&&(n=v.boardState),v.adapterName!==void 0&&(a=v.adapterName),v.includeTierOptions!==void 0&&(c=v.includeTierOptions),v.allowEmpty!==void 0&&(o=v.allowEmpty),v.value!==void 0&&(i=v.value,u=!1,g=!1),F(),A&&h()},destroy(){C(),e.innerHTML=""}}}function va(e,t,n){let a=document.getElementById("batchEditModal"),i=document.getElementById("batchEditModalTitle"),o=document.getElementById("batchEditModalSub"),r=document.getElementById("batchEditNotice"),c=document.getElementById("batchEditForm"),d=document.getElementById("bePriority"),l=document.getElementById("bePriorityHint"),m=document.getElementById("beMode"),u=document.getElementById("beWorkflowWrap"),g=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),A=document.getElementById("beClearWorkflow"),B=document.getElementById("beWorkflowInputsHost"),T=document.getElementById("beAutoMerge"),D=document.getElementById("beRequireWalkthrough"),k=document.getElementById("bePreset"),y=document.getElementById("beParentTask"),z=document.getElementById("beModelMode"),_=document.getElementById("beTierShortcutHost"),p=document.getElementById("beModelCustomWrap"),b=document.getElementById("beAdapter"),L=document.getElementById("beModelSelectorHost"),C=document.getElementById("beModelHint"),N=document.getElementById("beTagMode"),j=document.getElementById("beTagPickerWrap"),P=document.getElementById("beTagPicker"),V=document.getElementById("bePublishDraftsWrap"),W=document.getElementById("bePublishDrafts"),w=document.getElementById("bePublishDraftsLabel"),h=document.getElementById("beChangeSummary"),$=document.getElementById("submitBatchEditBtn"),F=null,v=[],E="keep",R=null,I=new Set,q=null,x=[],U=[],H=0,X=()=>{let ie=O();return ie.length>0&&ie.every(re=>!!re.workflowRunId)},ee=async ie=>{try{let de=O().some(Oe=>Oe.executionMode==="Workflow"||!!Oe.workflowId),ne=m.value==="Workflow"||m.value===""&&de;u.classList.toggle("hidden",!ne);let ve=X();if(m.disabled=ve,g.disabled=ve||A.checked,A.disabled=ve||m.value==="Workflow",m.value==="Workflow"&&(A.checked=!1),!ne){f.textContent="",B.classList.add("hidden"),B.innerHTML="";return}let $e=++H,xe=ie!==void 0?ie||"":g.value;try{x=await Kt(e,F?.activeRepositoryId)}catch{x=[]}if($e!==H)return;g.innerHTML=zt(x,xe,"— 保持各工单原样 —"),g.value=xe;let Ie=x.find(Oe=>Oe.canonicalRef===xe);if(f.textContent=Ie?[Ie.description,Ie.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!xe||A.checked){U=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{U=await Gt(e,xe)}catch{U=[]}if($e!==H)return;B.innerHTML=an(U,{},ve,"be"),me()}catch{}},O=()=>v.filter(ie=>ie.status!=="Done"&&ie.status!=="Cancelled"),G=(ie,re)=>{let de=ie?.closest(".field");de&&de.classList.toggle("is-batch-modified",re)},te=()=>{if(z.value=E,p.classList.toggle("hidden",E!=="custom"),G(z,E!=="keep"),F){let re=ft(F),de=F.config?.defaultModel||"pro";E==="keep"?C.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":E==="default"?C.textContent=`将重置为跟随默认配置（当前：${re} / ${de}），后续默认模型变更时未开始工单会自动同步。`:E==="tier"&&R?C.textContent=`将绑定至用户级 ${R.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:C.textContent="将统一设为下方指定的具体运行环境与模型。"}rn(_,F,{adapterName:E==="custom"?b.value:"auto",model:E==="tier"?R||"":E==="custom"&&q?.getValue()||""},{onSelectTier:(re,de)=>{E="tier",R=re,de.isConfigured||M(`${re.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),te(),me()},onOpenTierConfig:n?()=>n():void 0});let ie=_.querySelector(".tier-shortcut-bar");if(ie){let re=document.createElement("button");re.type="button",re.className=`btn btn-xs${E==="keep"?" btn-primary":""}`,re.textContent=E==="keep"?"✓ 保持原样":"保持原样",re.onclick=()=>{E="keep",R=null,te(),me()},ie.prepend(re);let de=document.createElement("button");de.type="button",de.className=`btn btn-xs${E==="default"?" btn-primary":""}`,de.textContent=E==="default"?"✓ 跟随默认":"跟随默认",de.onclick=()=>{E="default",R=null,te(),me()},ie.appendChild(de)}},J=(ie,re)=>{if(!F)return;let de=F.modelsByAdapter?.[ie]||[],ne=re||de[0]?.modelId||"";q?q.setState({boardState:F,adapterName:ie,value:ne}):q=Et(L,{transport:e,boardState:F,adapterName:ie,value:ne,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{me()}})},ue=()=>{let ie=N.value;if(j.classList.toggle("hidden",!ie),G(N,!!ie),!ie||!F)return;let re=qt(F.snapshot?.tags||[]);if(re.length===0){P.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}P.innerHTML=re.map(({tag:de,depth:ne})=>{let ve=I.has(de.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${ne*14+4}px;">
          <input type="checkbox" value="${de.id}" ${ve} />
          <span class="color-dot" style="background:${s(de.color)};"></span>
          <span>${s(de.name)}</span>
        </label>
      `}).join(""),P.querySelectorAll('input[type="checkbox"]').forEach(de=>{de.onchange=()=>{let ne=Number(de.value);de.checked?I.add(ne):I.delete(ne),me()}})},he=()=>{let re={taskIds:O().map($e=>$e.id)},de=[],ne=d.value.trim();if(ne!==""&&(re.priority=Number(ne),de.push(`优先级 → P${ne}`)),G(d,ne!==""),m.value){re.executionMode=m.value;let $e=m.value==="PlanOnly"?"仅制定方案":m.value==="Workflow"?"工作流编排":"自动开发";de.push(`执行模式 → ${$e}`)}if(G(m,!!m.value),A.checked&&!A.disabled)re.clearWorkflowId=!0,re.clearWorkflowInputs=!0,de.push("清空工作流绑定");else if(g.value&&!u.classList.contains("hidden")&&(re.workflowId=g.value,de.push(`工作流 → ${g.value}`),!X())){let $e=on(Ct(B));$e&&(re.workflowInputs=$e,de.push(`工作流参数 (${Object.keys($e).length} 项)`))}if(G(g,!!(g.value||A.checked)),T.value&&(re.autoMerge=T.value==="true",de.push(`交付方式 → ${re.autoMerge?"验证合入主干":"仅保留分支"}`)),G(T,!!T.value),D.value&&(re.requireWalkthrough=D.value==="true",de.push(`Walkthrough → ${re.requireWalkthrough?"必须提交":"不强制"}`)),G(D,!!D.value),E==="default")re.useDefaultModel=!0,de.push("模型 → 跟随默认");else if(E==="tier"&&R)re.adapterName="auto",re.model=R,de.push(`模型 → ${R.toUpperCase()} 档位`);else if(E==="custom"){let $e=q?.getValue()?.trim()||"";b.value&&$e&&(re.adapterName=b.value,re.model=$e,de.push(`模型 → ${b.value} / ${$e}`))}k.value&&(re.verifyPreset=k.value,de.push(`验证预设 → ${k.value}`)),G(k,!!k.value),y.value==="__clear__"?(re.clearParentTaskId=!0,de.push("所属父工单 → 设为顶层")):y.value&&(re.parentTaskId=Number(y.value),de.push(`所属父工单 → #${y.value}`)),G(y,!!y.value);let ve=N.value;return ve==="replace"?(re.tagIds=[...I],de.push(`标签覆盖 (${I.size} 项)`)):ve==="add"&&I.size>0?(re.addTagIds=[...I],de.push(`追加标签 (+${I.size})`)):ve==="remove"&&I.size>0&&(re.removeTagIds=[...I],de.push(`移除标签 (-${I.size})`)),W.checked&&!V.classList.contains("hidden")&&(re.publishDrafts=!0,de.push("同时发布草稿工单")),{payload:re,labels:de}},me=()=>{let ie=O(),{labels:re}=he();if(ie.length===0){h.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",$.disabled=!0;return}if(re.length===0){h.textContent=`尚未改动任何字段（共 ${ie.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,$.disabled=!0;return}h.textContent=`将更新 ${ie.length} 条工单的 ${re.length} 项改动：${re.join(" · ")}（其余字段维持各工单原样）。`,$.disabled=!1};d.oninput=me,m.onchange=()=>{ee(),me()},g.onchange=()=>{ee(g.value),me()},A.onchange=()=>{ee(),me()},B.oninput=me,T.onchange=me,D.onchange=me,k.onchange=me,y.onchange=me,W.onchange=me,z.onchange=()=>{let ie=z.value;if(E=ie,ie==="tier"&&!R?R="pro":ie!=="tier"&&(R=null),ie==="custom"&&F){let re=b.value||ft(F),de=F.modelsByAdapter?.[re]||[];J(re,q?.getValue()||de[0]?.modelId||F.config?.defaultModel||"pro")}te(),me()},b.onchange=()=>{let ie=b.value,re=q?.getValue()||"",de=F?.modelsByAdapter?.[ie]||[],ne=de.some(ve=>ve.modelId.toLowerCase()===re.toLowerCase());J(ie,ne?re:de[0]?.modelId||re),me()},N.onchange=()=>{ue(),me()};let Z=(ie,re)=>{F=ie,v=[...re],E="keep",R=null,I=new Set;let de=O(),ne=v.length-de.length,ve=de.filter(De=>De.status==="Draft").length,$e=de.filter(De=>!!De.workflowRunId).length;i.textContent=`批量编辑工单（已选 ${v.length} 条）`;let xe=v.slice(0,12).map(De=>`#${De.id}`).join("、");o.textContent=`${xe}${v.length>12?` 等共 ${v.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let Ie=[];ne>0&&Ie.push(`包含 ${ne} 条已终结工单，提交时将自动跳过，仅更新其余 ${de.length} 条未终结工单。`),$e>0&&Ie.push(`其中 ${$e} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),Ie.length>0?(r.textContent=`提示：${Ie.join(" ")}`,r.classList.remove("hidden")):r.classList.add("hidden"),c.reset(),d.value="";let Oe=[...new Set(de.map(De=>De.priority))];Oe.length===1?l.textContent=`当前一致：P${Oe[0]}（留空保持原样）`:Oe.length>1?l.textContent=`当前混合：P${Math.min(...Oe)} ~ P${Math.max(...Oe)}（留空保持各自原样）`:l.textContent="留空保持各工单原样",m.value="",g.innerHTML='<option value="">— 保持各工单原样 —</option>',g.value="",A.checked=!1,U=[],T.value="",D.value="",b.innerHTML=(ie.adapters||[]).map(De=>`<option value="${s(De.name)}">${s(De.displayName||De.name)} (${De.isAvailable?"就绪":"未连"})</option>`).join(""),b.value=ft(ie);let je=[...new Set(["default",...ie.config?.verifyPresets||[],"skip"])];k.innerHTML=['<option value="">— 保持各工单原样 —</option>',...je.map(De=>`<option value="${s(De)}">${De==="default"?"默认验证":De==="skip"?"跳过验证":s(De)}</option>`)].join(""),k.value="";let vt=new Set(v.map(De=>De.id)),gt=(ie.snapshot?.tasks||[]).filter(De=>!De.isArchived&&!vt.has(De.id)&&De.status!=="Cancelled");y.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...gt.map(De=>`<option value="${De.id}">#${De.id} [${s(yt[De.status]||De.status)}] ${s(De.title)}</option>`)].join(""),y.value="",N.value="",j.classList.add("hidden"),ve>0?(V.classList.remove("hidden"),W.checked=!1,w.textContent=`同时发布其中 ${ve} 条草稿工单进入调度`):(V.classList.add("hidden"),W.checked=!1),te(),ee(""),me(),ze("batchEditModal")},fe=()=>{q?.destroy(),q=null,v=[],Fe("batchEditModal")};return Ye({id:"batchEditModal",onClose:fe}),document.getElementById("closeBatchEditModalBtn").onclick=fe,document.getElementById("cancelBatchEditBtn").onclick=fe,c.addEventListener("submit",ie=>{ie.preventDefault(),(async()=>{try{let{payload:re,labels:de}=he();if(re.taskIds.length===0){M("没有可编辑的未终结工单");return}if(de.length===0){M("请至少修改一个字段后再保存");return}if(E==="custom"){let ve=!!q?.isCustomValue(),$e=!!q?.shouldSaveCustom();ve&&$e&&re.adapterName&&re.model&&await e.saveModel(re.adapterName,re.model,re.model,"批量编辑时保存的自定义模型")}$.disabled=!0,$.textContent="正在应用...";let ne=await e.batchUpdateTasks(re);if(ne.failedTasks&&ne.failedTasks.length>0){let ve=ne.failedTasks[0];M(`${ne.message}（例如 #${ve.taskId}：${ve.error}）`)}else M(ne.message||`已批量更新 ${ne.updatedCount} 条工单`);fe(),await t(ne.updatedCount>0)}catch(re){M(`批量修改失败：${re.message}`)}finally{$.disabled=!1,$.textContent="应用批量修改"}})()}),{open:Z,refresh:ie=>{F=ie,a.classList.contains("hidden")||(q?.setState({boardState:ie}),te())},close:fe}}function ya(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function ba(e,t){if(e.length<=1)return{nodes:e.map(b=>({task:b,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(b.dependencyIds||[]).filter(L=>L!==b.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(b=>b.id)),a=new Map(e.map(b=>[b.id,b])),i=new Map,o=new Map,r=new Map,c=new Map,d=new Map;for(let b of e)i.set(b.id,[]),o.set(b.id,[]),r.set(b.id,[]),c.set(b.id,0),d.set(b.id,[]);let l=new Map,m=(b,L)=>{let C=l.get(b);if(C)return C;if(L.has(b))return new Set;L.add(b);let N=new Set,j=t?.get(b);if(j)for(let P of j.dependencyIds||[])if(n.has(P))N.add(P);else for(let V of m(P,L))N.add(V);return L.delete(b),l.set(b,N),N},u=!1;for(let b of e){let L=new Set,C=i.get(b.id),N=o.get(b.id),j=r.get(b.id);for(let P of b.dependencyIds||[])if(P!==b.id){if(n.has(P))C.includes(P)||C.push(P),L.add(P);else if(j.includes(P)||j.push(P),t){let V=m(P,new Set);for(let W of V)W!==b.id&&!C.includes(W)&&!N.includes(W)&&(N.push(W),L.add(W))}}for(let P of L)u=!0,d.get(P).push(b.id),c.set(b.id,(c.get(b.id)||0)+1)}let g=new Map,f=[];for(let b of e)g.set(b.id,0),(c.get(b.id)||0)===0&&f.push(b);let A=()=>{f.sort((b,L)=>(g.get(b.id)||0)-(g.get(L.id)||0)||ya(b,L))};A();let B=[];for(;f.length>0;){let b=f.shift();B.push(b.id);let L=g.get(b.id)||0,C=!1;for(let N of d.get(b.id)||[]){let j=Math.max(g.get(N)||0,L+1);g.set(N,j);let P=(c.get(N)||0)-1;c.set(N,P),P===0&&(f.push(a.get(N)),C=!0)}C&&A()}let T=new Set(B),D=B.reduce((b,L)=>Math.max(b,g.get(L)||0),0),k=e.filter(b=>!T.has(b.id)),y=k.length>0;y&&k.sort((b,L)=>(c.get(b.id)||0)-(c.get(L.id)||0)||ya(b,L));let z=[];for(let b of B)z.push({task:a.get(b),waveIndex:g.get(b)||0,inSiblingDeps:i.get(b)||[],indirectSiblingDeps:o.get(b)||[],externalDeps:r.get(b)||[],inCycle:!1});let _=B.length>0?D+1:0;for(let b of k)z.push({task:b,waveIndex:_,inSiblingDeps:i.get(b.id)||[],indirectSiblingDeps:o.get(b.id)||[],externalDeps:r.get(b.id)||[],inCycle:!0});let p=z.length>0?Math.max(...z.map(b=>b.waveIndex))+1:0;return{nodes:z,waveCount:p,hasInternalDeps:u,hasCycle:y}}var fr=25*1024*1024;function jn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function $a(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function wa(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),i=gr(e.type,t),o=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${o}_${a}${i}`,{type:e.type||"application/octet-stream"})}function gr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function En(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let i=a.getAsFile();i&&i.size>0&&t.push(wa(i))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(wa(a))}return t}function hr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function Vn(e,t,n){let a=[],i=n?.maxCount??50,o=n?.currentCount??0;for(let r of e){if(o>=i){M(`最多可附带 ${i} 个附件，已忽略超出部分`,{isError:!0});break}if(r.size<=0){M(`已跳过空文件：${r.name}`,{isError:!0});continue}if(r.size>fr){M(`文件 ${r.name} 超过 25 MB 上限`,{isError:!0});continue}let c=await t.uploadAttachment(r,{taskId:n?.taskId});a.push(c),o++}return a}function Us(e,t,n){if(!e||e.length===0)return"";let a=e.filter(l=>l.isImage),i=e.filter(l=>!l.isImage),o=!!n?.canDelete,r=n?.compact?"att-gallery-compact":"",c=a.length>0?`
      <div class="att-image-grid ${r}">
        ${a.map(l=>{let m=t.getCachedAttachmentPreviewUrl(l),u=m?`src="${s(m)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(l.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(l.id)}" title="点击放大预览 ${s(l.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(l.id)}" ${u} alt="${s(l.fileName)}" loading="lazy" />
                ${m?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(l.fileName)} (${jn(l.sizeBytes)})">${s(l.fileName)}</span>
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
            <span class="att-file-icon">${$a(l)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(l.fileName)}">${s(l.fileName)}</span>
              <span class="att-size">${jn(l.sizeBytes)} · ${s(l.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(l.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(l.id)}" title="下载文件">下载</button>
              ${o?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(l.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${c}${d}</div>`}function cs(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,i=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${$a(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${jn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${i}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${jn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function vr(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(i=>[i.id,i]));e.querySelectorAll("img[data-att-img-id]").forEach(i=>{let o=i.dataset.attImgId;if(!o)return;let r=a.get(o);if(!r||!r.isImage)return;let c=n.getCachedAttachmentPreviewUrl(r);if(c){i.getAttribute("src")!==c&&(i.src=c),i.parentElement?.querySelector(".att-img-loading")?.remove();return}i.dataset.loading!=="1"&&(i.dataset.loading="1",n.getAttachmentPreviewUrl(r).then(d=>{i.src=d,i.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let d=i.parentElement?.querySelector(".att-img-loading");d&&(d.textContent="预览失败")}))})}function Pn(e,t,n,a){let i=new Map(t.map(o=>[o.id,o]));vr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attPreview||"");c&&(c.isImage?zn(c,n):n.downloadAttachment(c).catch(d=>M(`下载失败：${d.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attCopyPath||"");c&&bt(c.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDownload||"");c&&n.downloadAttachment(c).catch(d=>M(`下载失败：${d.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attDelete||"");c&&Promise.resolve(a.onDelete(c)).catch(d=>M(`删除失败：${d.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(o=>{o.onclick=r=>{r.stopPropagation();let c=i.get(o.dataset.attRemovePending||"");c&&Promise.resolve(a.onRemovePending(c)).catch(d=>M(`移除失败：${d.message}`))}})}var ka=!1;function zn(e,t,n){let a=document.getElementById("imageLightbox"),i=document.getElementById("lightboxImage"),o=document.getElementById("lightboxTitle"),r=document.getElementById("lightboxPath"),c=document.getElementById("lightboxCopyPathBtn"),d=document.getElementById("lightboxDownloadBtn"),l=document.getElementById("closeLightboxBtn");if(!a||!i||!o||!r)return;o.textContent=`${e.fileName} (${jn(e.sizeBytes)})`,r.textContent=e.storagePath,i.alt=e.fileName;let m=n||t.getCachedAttachmentPreviewUrl(e);m?i.src=m:(i.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(g=>{i.src=g}).catch(g=>{M(`加载图片预览失败：${g.message}`)}));let u=()=>{Fe("imageLightbox")};ka||(ka=!0,Ye({id:"imageLightbox",onClose:u})),l&&(l.onclick=u),c&&(c.onclick=()=>bt(e.storagePath,"已复制图片本地路径")),d&&(d.onclick=()=>{t.downloadAttachment(e).catch(g=>M(`下载失败：${g.message}`))}),ze("imageLightbox")}function ln(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let i=hr(a.dataTransfer);i.length>0&&t(i)}}function us(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,i=0;for(let c of e)c.status==="Done"?t++:c.status==="Cancelled"?n++:c.status==="Failed"?a++:i++;let o=e.length-n,r=o>0?Math.round(t*1e3/o)/10:0;return{totalCount:e.length,effectiveTotalCount:o,completedCount:t,cancelledCount:n,activeCount:i,failedCount:a,completionPercent:r}}function ps(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,i=e.failedCount>0,o=a?"subtask-progress-fill is-done":i?"subtask-progress-fill is-warn":"subtask-progress-fill",r=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&r.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&r.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&r.push(`已撤销 ${e.cancelledCount}`);let c=r.join(" · "),d=i?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",l=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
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
  `}function Sa(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Ta(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function xa(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Ma(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let i=a/n*100,o=1/n*100,c=t.find(l=>l.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&c>0&&e.currentStepStartedAtUtc){let l=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),m=Math.min(.95,Math.max(.08,l/c));return{pct:Math.min(97,Math.max(5,Math.round(i+o*m))),basePct:i,spanPct:o,currentStepEstMs:c}}let d=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(d/n*100))),basePct:i,spanPct:o,currentStepEstMs:c}}function Kn(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return ut(Math.max(0,(a-n)/1e3))}function yr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",i=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",o=t.actualDurationMs?` ${ot(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ot(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(i)}${s(o)}</span>`}).join("")}
    </div>
  `}function ms(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),i=Math.min(a,Math.max(1,e.stageIndex||1)),o=Array.from({length:a},(m,u)=>`<span class="merge-stage-seg ${u+1<i?"is-done":u+1===i?"is-active":""}"></span>`).join(""),r=Kn(e.startedAtUtc),c=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ot(e.estimatedRemainingMs)}`:"",d=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",l=n&&n.status==="Running"?Gn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${i}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(c)}">${s(r)}${s(c)}</span>
        </div>
        <div class="merge-stage-segs">${o}</div>
        ${d}
      </div>
      ${l}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",i=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${ot(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${i}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Gn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let i=xa(e);if(e.status==="Running"){let o=Ma(e),r=e.totalStepCount||e.plannedSteps?.length||0,c=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,r)),d=r>0?`${c}/${r}`:"执行中",m=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,u=e.startedAtUtc||"",g=e.estimatedTotalMs||0,f=Kn(u),A=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ot(e.estimatedRemainingMs)}`:"",B=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${i} ${d}
当前命令：${e.currentStepCommand||m}`)}">
        <div class="test-progress-head">
          <span>${s(i)} · <strong>${s(m)}</strong> (${s(d)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(u)}"
            data-live-est-ms="${g>0?g:""}">${s(f)}${s(A)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${B}"
            style="width:${o.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||u)}"
            data-live-bar-est-ms="${o.currentStepEstMs}"
            data-live-bar-base-pct="${o.basePct.toFixed(1)}"
            data-live-bar-span-pct="${o.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?yr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let o=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",r=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${ot(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${i}排队 ${o}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(i)}排队 <strong>${s(o)}</strong></span>
          <span class="test-progress-meta">${s(r)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let o=e.reusableForMerge?" · 合并可复用":"",r=Kn(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Ia(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),i=Array.from({length:n},(c,d)=>`<span class="merge-stage-seg ${d+1<a?"is-done":d+1===a?"is-active":""}"></span>`).join(""),o=Kn(e.startedAtUtc),r=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ot(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${ot(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Ea(e){if(!e)return"";let t=xa(e),n=Ma(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,i=e.completedStepCount||0,o=Kn(e.startedAtUtc,e.completedAtUtc),r=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",c=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",d=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,l=d?`
      <div class="test-step-list">
        ${d.map(u=>{let g=u.status==="Succeeded"?"is-pass":u.status==="Running"?"is-run":u.status==="Failed"?"is-fail":"is-pending",f=u.status==="Succeeded"?"✓":u.status==="Running"?"⟳":u.status==="Failed"?"✕":"○",A="";if(u.actualDurationMs)A=`${(u.actualDurationMs/1e3).toFixed(1)}s${u.exitCode!==null&&u.exitCode!==void 0&&u.exitCode!==0?` · exit=${u.exitCode}`:""}`;else if(u.status==="Running"){let B=u.estimatedDurationMs?` / 预计 ~${ot(u.estimatedDurationMs)}`:"";A=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(B)}">进行中${s(B)}</span>`}else u.estimatedDurationMs?A=`预计 ~${ot(u.estimatedDurationMs)}`:A=u.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${g}" title="${s(u.command)}">
              <span>${f} [${u.index}] <strong>${s(u.shortLabel)}</strong> <span class="text-faint mono">${s(u.command)}</span></span>
              <span class="test-progress-meta">${A}</span>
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
      `:"",m=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${ot(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${ot(e.estimatedRemainingMs)}`:"";return`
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
  `}function Dt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"?t:"agent"}function Bn(e){return e==="$escalate"||e==="$fail"}function fs(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"Skip":case"skip":return"跳过";default:return""}}function Pa(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Ba(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Ca(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],i=new Set(a.map(k=>k.id)),o=new Set((e.exits||[]).map(k=>k.trim()).filter(Boolean)),r=new Map,c=new Map;for(let k of t){if(!k.stepId)continue;let y=k.stepId.split("/")[0];k.isWarning?c.set(y,(c.get(y)||0)+1):r.set(y,(r.get(y)||0)+1)}let d=[],l=[],m=0,u=(k,y,z,_,p,b,L)=>{let C=(z||"").trim();if(!C)return;if(Bn(C)){k.escapeBadges.push({label:_==="onMaxIterations"?`超限→${C}`:`${fs(_,p,L)||_}→${C}`,target:C,kind:C==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&o.has(C)&&!i.has(C)){k.escapeBadges.push({label:`出口:${C}`,target:C,kind:"max_iter"});return}if(_==="onMaxIterations"){k.escapeBadges.push({label:`超限→${C}`,target:C,kind:"max_iter"});return}if(!i.has(C))return;let{isHappy:N,isFail:j}=Pa(_,b);l.push({id:`e_${m++}_${y}_${C}`,from:y,to:C,kind:_,label:fs(_,p,L),branchName:p||null,exitName:L||null,isHappy:N,isFail:j,isLoopEdge:!1,maxIterations:k.maxIterations})};for(let k of a){let y=Dt(k.kind),z=(k.mode||"").trim().toLowerCase(),_={id:k.id,label:k.title?.trim()||k.id,kind:y,isEntry:k.id===e.entry,isTerminal:y==="deliver",model:k.model||e.defaults?.model||null,workspace:k.workspace||e.defaults?.workspace||null,session:k.session||e.defaults?.session||null,skills:(k.skills&&k.skills.length>0?k.skills:e.defaults?.skills)||[],exitCheckCount:Ba(k),verifyMode:y==="verify"?k.verifyMode||z||"test_queue":null,deliverMode:y==="deliver"?k.deliverMode||z||"auto":null,publishMode:y==="publish"?k.publishMode||z||"push_branch":null,targetBranch:k.targetBranch||null,when:k.when||null,uses:k.uses||null,maxIterations:k.maxIterations??null,onMaxIterations:k.onMaxIterations||null,escapeBadges:[],danglingEdges:n[k.id]||[],errorCount:r.get(k.id)||0,warningCount:c.get(k.id)||0};if(k.onMaxIterations&&u(_,k.id,k.onMaxIterations,"onMaxIterations"),y==="agent")u(_,k.id,k.next,"next");else if(y==="approval")u(_,k.id,k.onApprove,"onApprove"),u(_,k.id,k.onReject,"onReject");else if(y==="verify"||y==="publish")u(_,k.id,k.onPass,"onPass"),u(_,k.id,k.onFail,"onFail");else if(y==="decision")for(let p of k.branches||[])u(_,k.id,p.target,"decisionBranch",p.name,p.role);else if(y==="deliver")u(_,k.id,k.onMergeFail,"onMergeFail");else if(y==="subflow"){for(let[p,b]of Object.entries(k.exits||{}))u(_,k.id,b,"subflowExit",null,p==="fail"?"fail":"pass",p);k.next&&Object.keys(k.exits||{}).length===0&&u(_,k.id,k.next,"next")}d.push(_)}let g=new Map;for(let k of l){let y=g.get(k.from)||[];y.push(k),g.set(k.from,y)}for(let k of g.values())k.sort((y,z)=>y.isHappy===z.isHappy?0:y.isHappy?-1:1);let f=new Set,A=new Set,B=[],T=new Map,D=k=>{f.add(k),A.add(k),B.push(k);for(let y of g.get(k)||[])if(A.has(y.to)){y.isLoopEdge=!0,y.isBoundedLoopEdge=!!y.maxIterations;let z=B.indexOf(y.to);if(z>=0){let _=new Set(B.slice(z));for(let p of _){let b=T.get(p)||new Set;for(let L of _)b.add(L);T.set(p,b)}}}else f.has(y.to)||D(y.to);B.pop(),A.delete(k)};e.entry&&i.has(e.entry)&&D(e.entry);for(let k of d)f.has(k.id)||D(k.id);return{entryId:e.entry||d[0]?.id||"",nodes:d,edges:l,subflowDomains:[],loopCycleMap:T}}function fn(e,t,n=[]){let a=new Map;for(let g of t?.steps||[])a.set(g.id,g);let i=new Map;for(let g of e.subflowDomains||[])i.set(g.domainId,g);let o=new Map,r=new Map;for(let g of n)g.stepId&&(g.isWarning?r.set(g.stepId,(r.get(g.stepId)||0)+1):o.set(g.stepId,(o.get(g.stepId)||0)+1));let c=new Map,d=[];for(let g of e.nodes||[]){let f=a.get(g.id)||(g.localStepId?a.get(g.localStepId):void 0),A=Dt(g.kind),B=g.subflowDomainId?i.get(g.subflowDomainId):void 0,T={id:g.id,label:g.title||g.label||g.localStepId||g.id,kind:A,isEntry:g.isEntry||g.id===e.entryStepId,isTerminal:g.isTerminal||A==="deliver",model:f?.model||t?.defaults?.model||null,workspace:g.workspace||f?.workspace||null,session:g.session||f?.session||null,skills:f?.skills||[],exitCheckCount:Ba(f),verifyMode:g.verifyMode||null,deliverMode:g.deliverMode||null,publishMode:g.publishMode||null,targetBranch:f?.targetBranch||null,when:g.when||f?.when||null,maxIterations:g.maxIterations??null,onMaxIterations:g.onMaxIterations||null,subflowDomainId:g.subflowDomainId||null,subflowRef:B?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:o.get(g.id)||0,warningCount:r.get(g.id)||0};d.push(T),c.set(T.id,T)}let l=[],m=0;for(let g of e.edges||[]){let f=c.get(g.fromStepId);if(!f)continue;let A=(g.kind||"").toLowerCase();if(A==="onmaxiterations"||Bn(g.toStepId)){let D=g.toStepId,k=A==="onmaxiterations"?`超限→${D}`:`${fs(g.kind,g.branchName,g.sourceSubflowExit)||g.kind}→${D}`;f.escapeBadges.some(y=>y.label===k)||f.escapeBadges.push({label:k,target:D,kind:D==="$escalate"?"escalate":D==="$fail"?"fail":"max_iter"});continue}if(!c.has(g.toStepId))continue;let{isHappy:B,isFail:T}=Pa(g.kind,g.decisionRole);l.push({id:`pe_${m++}_${g.fromStepId}_${g.toStepId}`,from:g.fromStepId,to:g.toStepId,kind:g.kind,label:fs(g.kind,g.branchName,g.sourceSubflowExit),branchName:g.branchName||null,exitName:g.sourceSubflowExit||null,isHappy:B,isFail:T,isLoopEdge:!!g.isLoopEdge,isBoundedLoopEdge:!!g.isBoundedLoopEdge,maxIterations:g.maxIterations??f.maxIterations})}let u=new Map;for(let g of e.loopBoundaries||[]){let f=new Set(g.cycleStepIds||[g.stepId]);for(let A of f){let B=u.get(A)||new Set;for(let T of f)B.add(T);u.set(A,B)}}return{entryId:e.entryStepId||d[0]?.id||"",nodes:d,edges:l,subflowDomains:e.subflowDomains||[],loopCycleMap:u}}function br(e){let t=76;return!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.uses||e.when)&&(t+=20),(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function La(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,i=t==="TD"?42:34,o=36,r=36,c=e.nodes;if(c.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let d=e.edges.filter(H=>!H.isLoopEdge&&H.from!==H.to),l=e.edges.filter(H=>H.isLoopEdge||H.from===H.to),m=new Map,u=new Map;for(let H of c)m.set(H.id,[]),u.set(H.id,[]);for(let H of d)m.get(H.from)?.push(H),u.get(H.to)?.push(H);let g=new Map;for(let H of c)g.set(H.id,(u.get(H.id)||[]).length);let f=new Map,A=[];e.entryId&&g.get(e.entryId)===0&&(A.push(e.entryId),f.set(e.entryId,0));for(let H of c)H.id!==e.entryId&&(g.get(H.id)||0)===0&&(A.push(H.id),f.set(H.id,0));if(A.length===0){let H=e.entryId||c[0].id;A.push(H),f.set(H,0)}let B=new Set,T=0;for(;T<A.length;){let H=A[T++];if(B.has(H))continue;B.add(H);let X=f.get(H)??0;for(let ee of m.get(H)||[]){let O=f.get(ee.to)??-1;X+1>O&&f.set(ee.to,X+1);let G=(g.get(ee.to)||1)-1;g.set(ee.to,G),G<=0&&!B.has(ee.to)&&A.push(ee.to)}}for(let H of c)if(!f.has(H.id)){let X=(u.get(H.id)||[]).map(ee=>f.get(ee.from)).filter(ee=>ee!==void 0);f.set(H.id,X.length>0?Math.max(...X)+1:0)}let D=new Set,k=e.entryId||c[0].id;for(;k&&!D.has(k);){D.add(k);let H=m.get(k)||[];k=(H.find(ee=>ee.isHappy)||H[0])?.to}let y=Math.max(0,...f.values()),z=Array.from({length:y+1},()=>[]);for(let H of c)z[f.get(H.id)??0].push(H);let _=new Map;for(let H=0;H<=y;H++){let X=z[H];X.sort((ee,O)=>{let G=D.has(ee.id)?0:1,te=D.has(O.id)?0:1;if(G!==te)return G-te;let J=he=>{let me=(u.get(he)||[]).map(Z=>_.get(Z.from)).filter(Z=>Z!==void 0);return me.length?me.reduce((Z,fe)=>Z+fe,0)/me.length:99},ue=J(ee.id)-J(O.id);return Math.abs(ue)>.01?ue:ee.id.localeCompare(O.id)}),X.forEach((ee,O)=>_.set(ee.id,O))}let p=new Map;for(let H of c)p.set(H.id,br(H));let b=z.map(H=>H.reduce((X,ee)=>Math.max(X,t==="TD"?p.get(ee.id)||88:n),88)),L=[],C=t==="TD"?r:o;for(let H=0;H<=y;H++)L.push(C),C+=b[H]+a;let N=Math.max(1,...z.map(H=>H.length)),j=Array.from({length:N},()=>t==="TD"?n:96);if(t==="LR")for(let H of c){let X=_.get(H.id)||0;j[X]=Math.max(j[X],p.get(H.id)||92)}let P=[],V=t==="TD"?o:r;for(let H=0;H<N;H++)P.push(V),V+=j[H]+i;let W=[],w=new Map;for(let H of c){let X=f.get(H.id)??0,ee=_.get(H.id)??0,O=p.get(H.id)||88,G=t==="TD"?P[ee]:L[X],te=t==="TD"?L[X]:P[ee],J={...H,x:G,y:te,w:n,h:O,layer:X,lane:ee};W.push(J),w.set(J.id,J)}let h=[];for(let H of e.subflowDomains){let X=H.stepIds.map(J=>w.get(J)).filter(J=>!!J);if(X.length===0)continue;let ee=Math.min(...X.map(J=>J.x))-14,O=Math.min(...X.map(J=>J.y))-26,G=Math.max(...X.map(J=>J.x+J.w))+14,te=Math.max(...X.map(J=>J.y+J.h))+14;h.push({domainId:H.domainId,subflowRef:H.subflowRef,x:ee,y:O,w:G-ee,h:te-O})}let $=[],F=new Map;for(let H of d){let X=F.get(H.from)||[];X.push(H),F.set(H.from,X)}for(let H of d){let X=w.get(H.from),ee=w.get(H.to);if(!X||!ee)continue;let O=F.get(H.from)||[H],G=O.indexOf(H),te=O.length>1?(G-(O.length-1)/2)*20:0;if(t==="TD"){let J=X.x+X.w/2+te,ue=X.y+X.h,he=ee.x+ee.w/2,me=ee.y,Z=Math.max(28,Math.abs(me-ue)*.48),fe=`M ${J} ${ue} C ${J} ${ue+Z}, ${he} ${me-Z}, ${he} ${me}`;$.push({...H,path:fe,labelX:(J+he)/2+(Math.abs(J-he)<12?0:he>J?8:-8),labelY:(ue+me)/2})}else{let J=X.x+X.w,ue=X.y+X.h/2+te*.7,he=ee.x,me=ee.y+ee.h/2,Z=Math.max(28,Math.abs(he-J)*.48),fe=`M ${J} ${ue} C ${J+Z} ${ue}, ${he-Z} ${me}, ${he} ${me}`;$.push({...H,path:fe,labelX:(J+he)/2,labelY:(ue+me)/2-8})}}let v=Math.max(...W.map(H=>H.x+H.w)),E=Math.max(...W.map(H=>H.y+H.h)),R=[],I=[...l].sort((H,X)=>{let ee=w.get(H.from),O=w.get(H.to),G=w.get(X.from),te=w.get(X.to),J=ee&&O?Math.abs(ee.layer-O.layer):0,ue=G&&te?Math.abs(G.layer-te.layer):0;return J-ue}),q=t==="TD"?v:E;for(let H of I){let X=w.get(H.from),ee=w.get(H.to);if(!X||!ee)continue;let O=Math.min(X.layer,ee.layer),G=Math.max(X.layer,ee.layer),te=0;for(;te<R.length&&R[te].some(([ue,he])=>!(G<ue||O>he));)te++;if(R[te]||(R[te]=[]),R[te].push([O,G]),t==="TD"){let J=v+36+te*34;q=Math.max(q,J+34);let ue=X.x+X.w,he=X.y+X.h*.62,me=ee.x+ee.w,Z=ee.y+ee.h*.36,fe=Z<he?-1:1,Y=Math.min(12,Math.abs(Z-he)/2),ie=he===Z?`M ${ue} ${he} C ${J} ${he-28}, ${J} ${Z+28}, ${me} ${Z}`:`M ${ue} ${he} L ${J-Y} ${he} Q ${J} ${he} ${J} ${he+fe*Y} L ${J} ${Z-fe*Y} Q ${J} ${Z} ${J-Y} ${Z} L ${me} ${Z}`;$.push({...H,path:ie,labelX:J,labelY:(he+Z)/2,loopTrack:te})}else{let J=E+34+te*30;q=Math.max(q,J+26);let ue=X.x+X.w*.62,he=X.y+X.h,me=ee.x+ee.w*.36,Z=ee.y+ee.h,fe=me<ue?-1:1,Y=Math.min(12,Math.abs(me-ue)/2),ie=ue===me?`M ${ue} ${he} C ${ue-28} ${J}, ${me+28} ${J}, ${me} ${Z}`:`M ${ue} ${he} L ${ue} ${J-Y} Q ${ue} ${J} ${ue+fe*Y} ${J} L ${me-fe*Y} ${J} Q ${me} ${J} ${me} ${J-Y} L ${me} ${Z}`;$.push({...H,path:ie,labelX:(ue+me)/2,labelY:J-4,loopTrack:te})}}let x=Math.max(360,(t==="TD"?q:v)+o+20),U=Math.max(240,(t==="TD"?E:q)+r+20);return{direction:t,width:x,height:U,nodes:W,edges:$,subflowBoxes:h,nodeMap:w,loopCycleMap:e.loopCycleMap}}var gs={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function wr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function kr(e){if(!e)return"";let t=mn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function Aa(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function $r(e,t){let n=t.executions.filter(B=>B.stepId===e.id),a=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),r=a?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?r="WaitingApproval":o&&i?.status==="WaitingVerify"?(!a||a.status==="Pending"||a.status==="Running"||a.status==="WaitingVerify")&&(r="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!a||a.status==="Pending"||a.status==="Running"||a.status==="WaitingMerge")&&(r="WaitingMerge"):o&&i?.status==="Running"&&(!a||a.status==="Pending"||a.status==="Running")&&(r="Running");let c="rt-pending",d="○",l="待执行";r==="Completed"||r==="Done"?(c="rt-done",d="✓",l="已完成"):r==="Running"?(c="rt-running",d="●",l="执行中"):r==="WaitingVerify"?(c="rt-running",d="🧪",l="验证中"):r==="WaitingMerge"?(c="rt-running",d="🔀",l="合入中"):r==="WaitingApproval"?(c="rt-approval",d="⏳",l="待审批"):r==="Skipped"?(c="rt-skipped",d="↷",l="已跳过"):r==="Failed"||r==="Escalated"?(c="rt-failed",d="✕",l=r==="Escalated"?"已升级":"失败"):r==="Cancelled"&&(c="rt-cancelled",d="⊘",l="已中止");let m=0;if(i?.loopDomainIterations)for(let[B,T]of Object.entries(i.loopDomainIterations))(B===e.id||B.endsWith(`::${e.id}`))&&(m=Math.max(m,T));let u=i?.stepGlobalAttempts?.[e.id]||n.length,g="";e.maxIterations&&(m>0||u>1)?g=`↺ ${Math.max(m,u)}/${e.maxIterations}`:u>1&&(g=`↺ ×${u}`);let f=[];if(a?.startedAtUtc){let B=new Date(a.startedAtUtc).getTime(),T=a.endedAtUtc?new Date(a.endedAtUtc).getTime():Date.now(),D=Math.max(0,(T-B)/1e3);Number.isFinite(D)&&f.push(ut(D))}let A=n.reduce((B,T)=>B+(T.inputTokens||0)+(T.outputTokens||0),0);return A>0&&f.push(`${Aa(A)} tok`),{statusCls:c,statusIcon:d,statusLabel:l,loopText:g,telemetryText:f.join(" · "),isCurrent:o}}function Cn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",i=!!t.readOnly,o="pan",r=null,c=new Set,d=null,l=null,m=!!t.initialViewport,u=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let g=e.querySelector(".wf-dag-stage"),f=e.querySelector(".wf-canvas-world"),A=e.querySelector(".wf-svg-layer"),B=e.querySelector(".wf-html-layer"),T=e.querySelector(".wf-marquee-box"),D=e.querySelector(".wf-edge-floating-bar"),k=e.querySelector(".wf-runtime-step-detail"),y=null,z={x:0,y:0},_={tx:0,ty:0},p=null,b=null,L=!1,C=()=>{f.style.transform=`translate3d(${u.tx.toFixed(1)}px, ${u.ty.toFixed(1)}px, 0) scale(${u.scale.toFixed(3)})`,t.onViewportChange?.({...u})},N=(x,U)=>{let H=g.getBoundingClientRect();return{x:(x-H.left-u.tx)/u.scale,y:(U-H.top-u.ty)/u.scale}},j=()=>{if(!r||r.nodes.length===0)return;let x=g.getBoundingClientRect(),U=Math.max(240,x.width||g.clientWidth||640),H=Math.max(180,x.height||g.clientHeight||360),X=24,ee=(U-X*2)/Math.max(1,r.width),O=(H-X*2)/Math.max(1,r.height),G=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(ee,O)));u={scale:G,tx:Math.max(X,(U-r.width*G)/2),ty:Math.max(X,(H-r.height*G)/2)},m=!0,C()},P=(x,U)=>{let H=g.getBoundingClientRect(),X=U?U.x-H.left:H.width/2,ee=U?U.y-H.top:H.height/2,O=u.scale,G=Math.max(.25,Math.min(2.2,O*x)),te=G/O;u={scale:G,tx:X-(X-u.tx)*te,ty:ee-(ee-u.ty)*te},C()},V=x=>{if(!r||x.length===0)return;let U=x.map(ue=>r.nodeMap.get(ue)).filter(ue=>!!ue);if(U.length===0)return;let H=Math.min(...U.map(ue=>ue.x)),X=Math.min(...U.map(ue=>ue.y)),ee=Math.max(...U.map(ue=>ue.x+ue.w)),O=Math.max(...U.map(ue=>ue.y+ue.h)),G=(H+ee)/2,te=(X+O)/2,J=g.getBoundingClientRect();u.tx=J.width/2-G*u.scale,u.ty=J.height/2-te*u.scale,C()},W=()=>{let x=d&&r&&r.edges.find(U=>U.id===d)||null;w(x),t.onSelectionChange?.([...c],x),t.mode==="runtime"&&F()},w=x=>{if(!x||t.mode!=="studio"||i||!t.onDeleteEdge){D.classList.add("hidden"),D.innerHTML="";return}D.classList.remove("hidden"),D.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(x.from)} → ${s(x.to)} (${s(x.label||x.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,D.querySelector(`#${n}_delEdge`)?.addEventListener("click",U=>{U.stopPropagation(),t.onDeleteEdge?.(x)})},h=()=>{if(!r)return;let x=B.querySelectorAll(".wf-node-card"),U=A.querySelectorAll("g[data-edge-id]");if(!b){x.forEach(O=>{O.classList.remove("is-related","is-dimmed","is-loop-member")}),U.forEach(O=>{O.classList.remove("is-related","is-dimmed")});return}let H=new Set([b]),X=r.loopCycleMap.get(b)||new Set;for(let O of X)H.add(O);let ee=new Set;for(let O of r.edges)(O.from===b||O.to===b||X.has(O.from)&&X.has(O.to))&&(ee.add(O.id),H.add(O.from),H.add(O.to));x.forEach(O=>{let G=O.dataset.stepId||"";O.classList.toggle("is-related",H.has(G)),O.classList.toggle("is-loop-member",X.has(G)&&G!==b),O.classList.toggle("is-dimmed",!H.has(G))}),U.forEach(O=>{let G=O.dataset.edgeId||"";O.classList.toggle("is-related",ee.has(G)),O.classList.toggle("is-dimmed",!ee.has(G))})},$=()=>{B.querySelectorAll(".wf-node-card").forEach(x=>{x.classList.toggle("is-selected",c.has(x.dataset.stepId||""))}),A.querySelectorAll("g[data-edge-id]").forEach(x=>{x.classList.toggle("is-selected",x.dataset.edgeId===d)})},F=()=>{if(!k||t.mode!=="runtime")return;let x=[...c][0];if(!x||!r||!l){k.classList.add("hidden"),k.innerHTML="";return}let U=r.nodeMap.get(x);if(!U){k.classList.add("hidden");return}let H=l.executions.filter(te=>te.stepId===x).slice().reverse(),X=l.currentPrompt?.stepId===x&&!l.run?.isTerminal,ee=gs[U.kind]||gs.agent,O=H.length>0?H.map(te=>{let J=te.startedAtUtc?ut(Math.max(0,((te.endedAtUtc?new Date(te.endedAtUtc).getTime():Date.now())-new Date(te.startedAtUtc).getTime())/1e3)):"-",ue=(te.inputTokens||0)+(te.outputTokens||0);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                <span class="tag">#${te.globalAttempt}${te.loopIteration>0?` / 环#${te.loopIteration}`:""}</span>
                <span class="tag">${s(te.status)}</span>
                ${te.model?`<span class="tag mono">${s(te.model)}</span>`:""}
                ${te.verdict?`<span class="tag tag-plan">结论: ${s(te.verdict)}</span>`:""}
                ${te.nextStepId?`<span class="tag">→ ${s(te.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(J)}${ue>0?` · ${Aa(ue)} tok`:""} · ${s(Ze(te.startedAtUtc))}</span>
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
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',G=X&&(l.currentPrompt?.fullPrompt||l.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(l.currentPrompt.fullPrompt||l.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";k.classList.remove("hidden"),k.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${ee.icon}</span>
          <strong>${s(U.label)}</strong>
          <code class="text-muted">${s(U.id)}</code>
          <span class="tag">${s(ee.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${O}</div>
      ${G}
    `,k.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{c.clear(),$(),k.classList.add("hidden")}),k.querySelectorAll("[data-open-artifact]").forEach(te=>{te.onclick=()=>{let J=te.dataset.openArtifact||"";J&&(l?.onOpenArtifact?l.onOpenArtifact(J):bt(J,"已复制产物路径"))}})},v=x=>{r=La(x,a),A.setAttribute("width",String(r.width)),A.setAttribute("height",String(r.height)),A.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`),f.style.width=`${r.width}px`,f.style.height=`${r.height}px`;let U=l?.run&&!l.run.isTerminal?l.run.currentStepId:null,H=l?.executions[l.executions.length-1],X=r.subflowBoxes.map(O=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${O.x}" y="${O.y}" width="${O.w}" height="${O.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${O.x+10}" y="${O.y+16}">⧉ ${s(O.domainId)} (${s(O.subflowRef)})</text>
      </g>
    `).join(""),ee=r.edges.map(O=>{let G=O.id===d,te=!!(U&&(O.to===U&&H?.stepId===O.from||O.from===U)),J=O.isLoopEdge?`${n}_arr_loop`:O.isFail?`${n}_arr_fail`:O.isHappy?`${n}_arr_happy`:`${n}_arr_def`,ue=["wf-edge-group",O.isLoopEdge?"is-loop":"",O.isFail?"is-fail":"",O.isHappy?"is-happy":"",G?"is-selected":"",te?"is-runtime-active":""].filter(Boolean).join(" "),he=O.isLoopEdge&&O.maxIterations?`${O.label||"回环"} ≤${O.maxIterations}`:O.label,me=he?Math.max(32,he.length*10+14):0,Z=he?`<g class="wf-edge-label-g" transform="translate(${O.labelX.toFixed(1)}, ${O.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-me/2).toFixed(1)}" y="-9" width="${me}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(he)}</text>
           </g>`:"";return`
        <g class="${ue}" data-edge-id="${s(O.id)}">
          <path class="wf-edge-path" d="${O.path}" marker-end="url(#${J})"></path>
          <path class="wf-edge-hit" d="${O.path}"></path>
          ${Z}
        </g>
      `}).join("");A.innerHTML=`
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
    `,B.innerHTML=r.nodes.map(O=>{let G=gs[O.kind]||gs.agent,te=c.has(O.id),J=l?$r(O,l):null,ue=[];if(O.kind==="agent"&&O.model&&ue.push(kr(O.model)),O.skills&&O.skills.length>0){let fe=O.skills.slice(0,2).map(Y=>Y.replace(/^(repo|global|user|builtin):/i,""));for(let Y of fe)ue.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(Y)}">${s(Y)}</span>`);O.skills.length>2&&ue.push(`<span class="wf-chip wf-chip-skill">+${O.skills.length-2}</span>`)}O.exitCheckCount&&O.exitCheckCount>0&&ue.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${O.exitCheckCount}</span>`),O.verifyMode&&ue.push(`<span class="wf-chip">${s(O.verifyMode)}</span>`),O.publishMode&&ue.push(`<span class="wf-chip wf-chip-branch">${s(O.publishMode)}</span>`),O.deliverMode&&ue.push(`<span class="wf-chip wf-chip-branch">${s(O.deliverMode)}</span>`),O.targetBranch&&ue.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(O.targetBranch)}</span>`),O.uses&&ue.push(`<span class="wf-chip wf-chip-subflow" title="${s(O.uses)}">uses:${s(O.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),O.when&&ue.push(`<span class="wf-chip" title="when: ${s(O.when)}">when</span>`),O.maxIterations&&!J?.loopText&&ue.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${O.maxIterations}</span>`),J?.loopText&&ue.push(`<span class="wf-chip wf-chip-loop">${s(J.loopText)}</span>`),J?.telemetryText&&ue.push(`<span class="wf-chip wf-chip-tel">${s(J.telemetryText)}</span>`);let he=[];for(let fe of O.escapeBadges)he.push(`<span class="wf-esc-badge is-${fe.kind}" title="${s(fe.label)}">⚡ ${s(fe.label)}</span>`);for(let fe of O.danglingEdges)he.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(fe.originalTarget)})</span>`);let me=t.mode==="studio"&&!i?`<div class="wf-node-ports">
             ${wr(O.kind).map(fe=>`<button type="button" class="wf-port ${fe.cls}" data-port-from="${s(O.id)}" data-port-kind="${s(fe.portKind)}" title="拖拽连线：${s(fe.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",G.cls,te?"is-selected":"",O.isEntry?"is-entry":"",O.errorCount>0?"has-error":"",J?J.statusCls:"",J?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(O.id)}" style="left:${O.x}px;top:${O.y}px;width:${O.w}px;min-height:${O.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${J?J.statusIcon:G.icon}</span>
            <span class="wf-node-title" title="${s(O.label)}">${s(O.label)}</span>
            ${O.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${O.errorCount>0?`<span class="wf-node-err-dot" title="${O.errorCount} 个校验错误">!${O.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(O.id)} <span class="wf-node-kind-lbl">· ${s(G.label)}</span></div>
          ${ue.length>0?`<div class="wf-node-chips">${ue.join("")}</div>`:""}
          ${he.length>0?`<div class="wf-node-alerts">${he.join("")}</div>`:""}
          ${me}
        </div>
      `}).join(""),B.querySelectorAll(".wf-node-card").forEach(O=>{let G=O.dataset.stepId||"";O.addEventListener("mouseenter",()=>{b=G,h()}),O.addEventListener("mouseleave",()=>{b===G&&(b=null,h())}),O.addEventListener("click",te=>{te.stopPropagation(),d=null,t.mode==="studio"&&(te.shiftKey||te.ctrlKey||te.metaKey)?c.has(G)?c.delete(G):c.add(G):c=new Set([G]),$(),W()}),O.addEventListener("dblclick",te=>{te.stopPropagation(),t.onNodeDoubleClick?.(G)})}),B.querySelectorAll(".wf-port").forEach(O=>{O.addEventListener("pointerdown",G=>{G.stopPropagation(),G.preventDefault();let te=O.dataset.portFrom||"",J=O.dataset.portKind||"next",ue=N(G.clientX,G.clientY);y="connect",p={stepId:te,portKind:J,x:ue.x,y:ue.y},g.classList.add("is-connecting")})}),A.querySelectorAll("g[data-edge-id]").forEach(O=>{O.addEventListener("click",G=>{G.stopPropagation();let te=O.dataset.edgeId||null;c.clear(),d=d===te?null:te,$(),W()})}),C(),t.mode==="runtime"&&F()},E=x=>{x.preventDefault();let U=x.deltaY<0?1.12:1/1.12;P(U,{x:x.clientX,y:x.clientY})},R=x=>{if(x.button!==0&&x.button!==1)return;let U=x.target;if(!(U?.closest(".wf-node-card")||U?.closest(".wf-runtime-mini-controls")||U?.closest(".wf-edge-floating-bar")))if(z={x:x.clientX,y:x.clientY},t.mode==="studio"&&(x.shiftKey||o==="select")&&x.button===0){y="marquee",T.classList.remove("hidden");let H=g.getBoundingClientRect();T.style.left=`${x.clientX-H.left}px`,T.style.top=`${x.clientY-H.top}px`,T.style.width="0px",T.style.height="0px"}else y="pan",_={tx:u.tx,ty:u.ty},g.classList.add("is-panning")},I=x=>{if(!(!y||L)){if(y==="pan")u.tx=_.tx+(x.clientX-z.x),u.ty=_.ty+(x.clientY-z.y),C();else if(y==="marquee"){let U=g.getBoundingClientRect(),H=Math.min(z.x,x.clientX)-U.left,X=Math.min(z.y,x.clientY)-U.top,ee=Math.abs(x.clientX-z.x),O=Math.abs(x.clientY-z.y);T.style.left=`${H}px`,T.style.top=`${X}px`,T.style.width=`${ee}px`,T.style.height=`${O}px`}else if(y==="connect"&&p){let U=N(x.clientX,x.clientY),H=A.querySelector(`#${n}_draftPath`);if(H){H.classList.remove("hidden");let X=p.x,ee=p.y,O=(U.x-X)*.45,G=(U.y-ee)*.45,te=a==="TD"?`M ${X} ${ee} C ${X} ${ee+G}, ${U.x} ${U.y-G}, ${U.x} ${U.y}`:`M ${X} ${ee} C ${X+O} ${ee}, ${U.x-O} ${U.y}, ${U.x} ${U.y}`;H.setAttribute("d",te)}}}},q=x=>{if(!y||L)return;let U=y;if(y=null,g.classList.remove("is-panning","is-connecting"),U==="pan")Math.hypot(x.clientX-z.x,x.clientY-z.y)<5&&(c.size>0||d)&&(c.clear(),d=null,$(),W());else if(U==="marquee"){if(T.classList.add("hidden"),r){let H=N(Math.min(z.x,x.clientX),Math.min(z.y,x.clientY)),X=N(Math.max(z.x,x.clientX),Math.max(z.y,x.clientY)),ee=x.shiftKey?new Set(c):new Set;for(let O of r.nodes)O.x<X.x&&O.x+O.w>H.x&&O.y<X.y&&O.y+O.h>H.y&&ee.add(O.id);c=ee,d=null,$(),W()}}else if(U==="connect"&&p){let H=A.querySelector(`#${n}_draftPath`);H&&H.classList.add("hidden");let ee=document.elementFromPoint(x.clientX,x.clientY)?.closest(".wf-node-card")?.dataset.stepId;ee&&ee!==p.stepId&&t.onConnectPort?.(p.stepId,p.portKind,ee),p=null}};return g.addEventListener("wheel",E,{passive:!1}),g.addEventListener("pointerdown",R),window.addEventListener("pointermove",I),window.addEventListener("pointerup",q),e.querySelectorAll("[data-rt-act]").forEach(x=>{x.onclick=U=>{U.stopPropagation();let H=x.dataset.rtAct;H==="fit"?j():H==="zoomIn"?P(1.18):H==="zoomOut"&&P(1/1.18)}}),{render(x,U={}){U.direction&&(a=U.direction),U.readOnly!==void 0&&(i=U.readOnly),U.selectedStepIds!==void 0&&(c=new Set(U.selectedStepIds)),U.selectedEdgeId!==void 0&&(d=U.selectedEdgeId),U.runtimeOverlay!==void 0&&(l=U.runtimeOverlay),v(x),U.fitIfFirst&&!m&&window.requestAnimationFrame(()=>{L||j()})},setInteractionTool(x){o=x,g.classList.toggle("is-select-tool",x==="select")},fitToView:j,zoomBy(x){P(x)},centerOnNodes:V,getViewport(){return{...u}},setViewport(x){u={...x},m=!0,C()},getLayout(){return r},destroy(){L=!0,g.removeEventListener("wheel",E),g.removeEventListener("pointerdown",R),window.removeEventListener("pointermove",I),window.removeEventListener("pointerup",q)}}}var dn=null,vs=new Map,Yn=new Set,Ln=new Map,Yt=0,Wt=new Map,es=new Map,ys=new Map,Jt=new Map,Xt=new Map,Qt=new Set,Qn=new Map,bs=new Map,Jn=null,hs="graph";function ws(){Jn&&(Jn.destroy(),Jn=null)}function gn(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function Xn(e){let t=`${e}:`;for(let a of[...Jt.keys()])(a===e||a.startsWith(t))&&Jt.delete(a);for(let a of[...Xt.keys()])(a===e||a.startsWith(t))&&Xt.delete(a);let n=Wt.get(e);n&&n.pendingApproval&&Wt.set(e,{...n,pendingApproval:null})}function Ha(){dn=null,Yt=0,ws()}function Da(){vs.clear(),Yn.clear(),Ln.clear(),Wt.clear(),es.clear(),ys.clear(),Jt.clear(),Xt.clear(),Qn.clear(),bs.clear()}function Wa(){if(dn===null)return!1;if(Yt>0)return!0;let e=Ln.get(dn);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Fa(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:i,sessionOpenHint:o}=e,r=i.task,c=document.getElementById("detailBody"),d=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",l=document.getElementById("detailId");l.textContent=`#${r.id}`,l.className=`task-key task-key-lg ${r.status==="Failed"?"task-key-err":r.status==="PlanReady"||d?"task-key-warn":""}`,l.onclick=()=>bt(`#${r.id}`,"已复制工单编号");let m=document.getElementById("detailStatus");m.textContent=is(r.status,r.waitKind),m.className=`status-badge st-${r.status}`,document.getElementById("detailTitle").textContent=r.title;let u=dn===r.id&&!!c.querySelector("#detailSlotTop");if(!u){ws(),dn=r.id,c.innerHTML=`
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
    `;let T=vs.get(r.id);if(T){let D=document.getElementById("commitInspectArea");if(D)try{D.innerHTML=Na(T)}catch{vs.delete(r.id)}}try{xr(r.id,t,n)}catch(D){throw dn=null,D}}let g=c.scrollTop,f=document.getElementById("detailMsgList"),A=f.scrollTop;try{_s(e,t,n,a,o)}catch(T){throw u||(dn=null),T}c.scrollTop=g,f.scrollTop=A,document.getElementById("detailDrawer").classList.contains("hidden")&&ze("detailDrawer")}function _s(e,t,n,a,i){let{detail:o,liveSessionState:r,waiterConnected:c,collabWaiterConnected:d,mergeWaiterConnected:l,pendingMergeRetry:m,isStaleSession:u,sessionActivity:g}=e,f=o.task,A=Array.isArray(o.subtasks)?o.subtasks:[],B=Array.isArray(o.prerequisites)?o.prerequisites:[],T=Array.isArray(o.dependents)?o.dependents:[],D=Array.isArray(o.events)?o.events:[],k=Array.isArray(o.messages)?o.messages:[],y=Array.isArray(o.tags)?o.tags:[],z=Array.isArray(o.stageSpans)?o.stageSpans:[],_=Array.isArray(o.attachments)?o.attachments:[],p=Array.isArray(o.workspaceFiles)?o.workspaceFiles:[],b=Array.isArray(a.schedules)?a.schedules:[],L=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),C=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",N=f.workflowRunId?Wt.get(f.workflowRunId):void 0,j=Array.isArray(N?.executions)?N.executions:[],V=(j.find(ae=>ae.stepId===N?.run?.currentStepId)||j[j.length-1])?.stepKind,W=L&&(N?.run?.status==="WaitingVerify"||g?.kind==="WaitingTest"||V==="Verify"),w=L&&(C||W||N?.run?.status==="WaitingApproval"||V==="Deliver"||V==="Approval"||f.status==="Running"&&!f.sessionId),h=w?void 0:r,$=w?!1:u,F=w&&g&&(g.kind==="SuspectedStale"||g.kind==="SessionNotFound")?void 0:g,v=[];if(["Done","Cancelled"].includes(f.status)||v.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),f.status==="Draft"&&v.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),f.status==="Queued"){let ae=B.filter(pe=>pe.status!=="Done"&&pe.status!=="Cancelled"),S=ae.length>0,K=S?`前置依赖 ${ae.map(pe=>`#${pe.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";v.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${S?"disabled":""} title="${s(K)}">▶ 立即开始执行</button>`)}f.status==="Waiting"&&!C&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!L&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&v.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!L&&f.status==="PlanReady"&&v.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!L&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&v.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!L&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&v.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let E=!w&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,R=h==="NotFound";if(!w&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&($||E||R)&&v.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),f.status==="Failed"||f.status==="Cancelled")if(L&&f.workflowRunId){let ae=bs.get(f.id)||"ResumeFailedStep";v.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${ae==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${ae==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else v.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');L&&!["Done","Cancelled"].includes(f.status)&&v.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),v.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),v.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let q=A.length>0;f.isArchived?(v.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),q&&v.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${A.length})</button>`)):(v.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),q&&v.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${A.length})</button>`));let x=[];f.isArchived&&x.push(`<div class="banner banner-warn">📦 该工单已于 ${Ze(f.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`),m&&x.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let U=b.filter(ae=>ae.hasOverlapWarning&&ae.lastTaskId===f.id);for(let ae of U)x.push(`<div class="banner banner-err">⚠ ${s(ae.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${ae.name}」创建新工单。`)}</div>`);E?x.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):R?x.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):$&&x.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),o.unreadMessageCount>0&&!d&&x.push(`<div class="banner banner-warn">✉ 当前有 ${o.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let H=a.activeMerge&&a.activeMerge.taskId===f.id?a.activeMerge:null,X=f.status==="MergeQueued"||H?Ia(H,a.mergeQueueEntry):"",ee=Ea(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${v.join("")}</div>
    ${x.join("")}
    ${X}
    ${ee}
  `,Zn(e,t,n,a,i);let O=y.length?y.map(ae=>`<span class="tag tag-custom" style="border-color:${s(ae.color)};color:${s(ae.color)};">${s(ae.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',G=o.parentTask?`<button type="button" class="link-chip" data-jump-task="${o.parentTask.id}">↑ #${o.parentTask.id} [${s(yt[o.parentTask.status]||o.parentTask.status)}] ${s(o.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',te=f.status==="Waiting"?C?`
          <div class="kv-k">审批等待</div>
          <div>
            <strong>工作流人工审批关卡</strong>（<code>${s(f.waitReason||"WorkflowApproval")}</code>）
          </div>
        `:`
          <div class="kv-k">协作等待</div>
          <div>
            目标：${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(ae=>`#${ae}`).join(", "):"等待信箱消息"}（${s(f.waitMode||"All")}）<br/>
            倒计时：<strong>${s(ds(f.waitTimeoutAtUtc))}</strong>（监听：${d?"在线":"离线"}）
            ${f.waitReason?`<br/>原因：${s(f.waitReason)}`:""}
          </div>
        `:"",J=f.scheduledTaskId?b.find(ae=>ae.id===f.scheduledTaskId):null,ue=f.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(J?`${J.name} (#${J.id})`:`定时任务 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(f.scheduledIssueKey)}</span>`:""}
        ${Er(J)}
      </div>
    `:"",he=f.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${l?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",me=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),Z=me.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${me.length} 个会话（归档时将一并归档）：${me.map(ae=>`<code>${s(ae)}</code>`).join("、")}</div>`:"",fe=Tr(z),Y=o.storageDirPath||"",ie=["Done","Cancelled"].includes(f.status),re=!ie&&!f.isArchived,de=f.walkthroughDocPath?p.find(ae=>ae.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):p.find(ae=>ae.role==="walkthrough"),ne=f.planDocPath?p.find(ae=>ae.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):p.find(ae=>ae.role==="plan"),ve=o.governance,$e=A.some(ae=>ae.status!=="Cancelled"),xe=ve?.parentAuditRoundCount??0,Ie=ve?.latestParentAuditVerdict==="Passed"&&!ve?.parentAuditStale,Oe=ve?.latestParentAuditReportPath||null,vt=$e&&!!(ve?.requireParentAuditRound||xe>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ie?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ie?`✅ 父单独立审计已达成共识（第 ${xe} 轮）`:xe>0?ve?.parentAuditStale?`⚠️ 第 ${xe} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${xe} 轮独立审计未达成共识（${s(ve?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ve?.latestParentAuditorId?`最新审查：${s(ve.latestParentAuditorId)}${Oe?` · ${s(Oe)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Oe?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!ie&&!f.isArchived&&!Ie?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",gt=f.requireWalkthrough||de?`
      <div class="section">
        <div class="wt-banner-card ${de?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${de?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${de?`${s(de.relativePath)} · ${(de.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(Ze(de.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${de?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${re?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${de?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",De=p.filter(ae=>!ae.isImage),Ft=De.length>0?`
      <div class="ws-file-list">
        ${De.map(ae=>{let S=ae.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':ae.role==="plan"?'<span class="tag tag-warn">方案</span>':ae.isMarkdown?'<span class="tag">MD</span>':ae.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',K=ae.sizeBytes<1024?`${ae.sizeBytes} B`:`${(ae.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(ae.relativePath)}" data-ws-istext="${ae.isText?"1":"0"}" title="${s(ae.storagePath)}">
                ${S}
                <span class="ws-file-path">${s(ae.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${K}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${ae.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(ae.relativePath)}">📖 阅读</button>`:""}
                ${ae.isText&&re?`<button type="button" class="btn btn-xs" data-ws-edit="${s(ae.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(ae.relativePath)}" title="下载">⬇</button>
                ${re?`<button type="button" class="btn btn-xs" data-ws-delete="${s(ae.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",Ne=_.filter(ae=>ae.isImage),Ke=p.filter(ae=>ae.isImage&&!Ne.some(S=>S.id===ae.attachmentId)),lt=_.filter(ae=>!ae.isImage&&!p.some(S=>S.attachmentId===ae.id)),Je=[...Ne,...lt],rt=Je.length>0?Us(Je,t,{canDelete:re}):"",be=Ke.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Ke.map(ae=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(ae.relativePath)}" title="${s(ae.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${s(ae.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(ae.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(ae.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(ae.relativePath)}">⬇</button>
              ${re?`<button type="button" class="btn btn-xs" data-ws-delete="${s(ae.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",ce=Math.max(p.length,_.length),Me=ce===0?`<div class="text-muted" style="font-size:12px;">${re?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Ee=f.contextRefs||[],qe=f.excludedScopes||[],Ue=f.changedFiles||[],Be=o.parentContext,Pe=!!Be?.sharedContextDocRelativePath||Ee.length>0||qe.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${Be?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${Be.parentTaskId}/${s(Be.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${Be?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Be.parentTaskId} / ${s(Be.sharedContextDocRelativePath)}${Be.sharedContextTotalBytes?` <span class="text-muted">（${(Be.sharedContextTotalBytes/1024).toFixed(1)} KB${Be.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${Ee.length>0?`<div class="kv-k">代码锚点（${Ee.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Ee.map(ae=>s(ae)).join(`
`)}</div>`:""}
          ${qe.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${qe.map(ae=>`<span class="tag">${s(ae)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",dt=Ue.length>0?`<div class="kv-k">实际改动文件（${Ue.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Ue.map(ae=>s(ae)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${gt}
    ${vt}
    <div class="section">
      <h3>需求描述</h3>
      <div class="desc-box">${s(f.description||"（无详细描述）")}</div>
    </div>
    ${Pe}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${ce}）</h3>
        <div class="action-bar">
          ${ne?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${re?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${Y?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(Y)}">📁 ${s(Y)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${Ft}
      <div id="detailTaskAttGallery">${rt}</div>
      ${be}
      ${Me}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${O}</div>
        <div class="kv-k">所属父单</div><div>${G}</div>
        ${ue}
        <div class="kv-k">模式 / 交付</div><div>${f.executionMode==="PlanOnly"?"仅制定方案":f.executionMode==="ExternalSession"?"绑定现有会话":f.executionMode==="Workflow"?`工作流编排（${s(Vt(f.workflowId)||f.workflowId||"默认")}）`:"自动开发"} · ${f.autoMerge?"验证合入主干":"仅分支交付"} · P${f.priority} · ${f.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}</div>
        <div class="kv-k">环境 / 模型</div><div>${s(f.adapterName)} / <strong>${s(f.model)}</strong>${Sr(f.modelSource)} · 验证：${s(f.verifyPreset)}</div>
        <div class="kv-k">派发方式</div><div>${f.dispatchMode==="WakeBoundSession"?`唤醒原会话（${c?"在线":"离线"}）`:"新开会话"}</div>
        ${he}
        ${te}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(f.sessionTitle||"-")}${h?` [${s(h)}]`:""}${Ir(F)}<br/>
          ${F?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(Ze(F.lastUpdateTimeUtc))}</span><br/>`:""}
          ${i?`${s(i)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${Z}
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
        ${dt}
        ${f.lastError?`<div class="kv-k">最近异常</div><div style="color:var(--err);white-space:pre-wrap;">${s(f.lastError)}</div>`:""}
      </div>
    </div>
    ${fe}
  `,document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${k.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=k.some(ae=>!ae.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let Le=document.getElementById("detailMsgList"),Q=[];Le.innerHTML=k.length>0?k.map(ae=>{let S=ae.senderRole==="User"?"用户":ae.fromTaskId?`工单 #${ae.fromTaskId}`:ae.senderRole,K=ae.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':ae.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',pe=ae.attachments||[];pe.length>0&&Q.push(...pe);let we=pe.length>0?`<div class="msg-attachments">${Us(pe,t,{canDelete:!1,compact:!0})}</div>`:"",Re=ae.content?`<div class="msg-body">${s(ae.content)}</div>`:pe.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${ae.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(S)}</strong> · <span class="tag">${s(ha[ae.kind]||ae.kind)}</span> ${K}</span>
              <span class="text-muted">${Ze(ae.createdAtUtc)}</span>
            </div>
            ${Re}
            ${we}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',Q.length>0&&Pn(Le,Q,t);let oe=new Map(a.allTasksById);for(let ae of A)oe.set(ae.id,ae);let se=A.filter(ae=>!ae.isArchived),le=A.filter(ae=>ae.isArchived),We=o.subtaskProgress||us(A),Ge=ps(We,"detail"),Ve=ae=>{if(ae.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let S=ba(ae,oe),K=S.hasInternalDeps&&S.waveCount>1,pe=new Map;for(let Ce of S.nodes)pe.set(Ce.waveIndex,(pe.get(Ce.waveIndex)||0)+1);let we=-1,Re=[];S.hasCycle&&Re.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let Ce of S.nodes){if(K&&Ce.waveIndex!==we){we=Ce.waveIndex;let ct=pe.get(Ce.waveIndex)||1,At=Ce.inCycle?"依赖环兜底":`第 ${Ce.waveIndex+1} 批${ct>1?` · 可并行 ×${ct}`:""}`;Re.push(`<div class="wave-group-head"><span class="wave-pill">${s(At)}</span></div>`)}let Qe=Ce.task,It=[...Ce.inSiblingDeps.map(ct=>Ra(ct,oe,!1)),...Ce.externalDeps.map(ct=>Ra(ct,oe,!0))].join("");Re.push(`
        <div class="subtask-row" data-jump-task="${Qe.id}">
          <span class="task-key task-key-sm">#${Qe.id}</span>
          <span class="status-badge st-${s(Qe.status)}">${s(yt[Qe.status]||Qe.status)}</span>
          <span style="flex:1;min-width:120px;">${s(Qe.title)}</span>
          ${It}
          ${Qe.mergedCommitHash?`<span class="tag tag-hash">${s(jt(Qe.mergedCommitHash))}</span>`:""}
          ${!Qe.mergedCommitHash&&Qe.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(jt(Qe.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Re.join("")},Mt=Yn.has(f.id),ht=le.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${le.length})</span>
        <span>${Mt?"▾":"▸"}</span>
      </button>
      ${Mt?`<div class="stack-sm">${Ve(le)}</div>`:""}
    `:"",Te=B.length?B.map(ae=>`
        <div class="subtask-row" data-jump-task="${ae.taskId}">
          <span class="task-key task-key-sm">#${ae.taskId}</span>
          <span class="status-badge st-${s(ae.status)}">${s(yt[ae.status]||ae.status)}</span>
          <span>${s(ae.title)}</span>
          ${ae.mergedCommitHash?`<span class="tag tag-hash">${s(jt(ae.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',_e=T.length?T.map(ae=>`<button type="button" class="link-chip" data-jump-task="${ae.id}">#${ae.id} ${s(ae.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${se.length}${le.length>0?` · 已归档 ${le.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${Ge}
      <div class="stack-sm">${Ve(se)}</div>
      ${ht}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${Te}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${_e}</div>
    </div>
  `;let ke=f.status!=="Done"&&f.status!=="Cancelled",st=document.getElementById("detailSlotCancel");ke&&!st.querySelector("#actCancel")?st.innerHTML=`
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
    `:ke||(st.innerHTML="");let nt=D.slice().reverse().map(ae=>`
    <div class="event-item">
      <div class="event-time">${Ze(ae.createdAtUtc)} · ${s(ae.kind)}</div>
      <div>${s(ae.message)}</div>
      ${ae.detail?`<pre class="event-detail">${s(ae.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${D.length} 条）</h3>
      <div>${nt}</div>
    </div>
  `,Mr(f,i,t,n,e,a),Cr(e,t,n,a,i)}function Sr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function Ra(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let i=a.status==="Done",o=i?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",r=i?"✓":n?"↗":"⏳";return`<span class="dep-pill ${o}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${yt[a.status]||a.status}] ${a.title}`)}">${r} #${a.id}</span>`}function Tr(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(r=>{let c=new Date(r.startedAtUtc).getTime(),d=r.endedAtUtc?new Date(r.endedAtUtc).getTime():t;return{span:r,sec:Math.max(.5,(d-c)/1e3)}}),a=n.reduce((r,c)=>r+c.sec,0)||1,i=n.map(({span:r,sec:c})=>{let d=c/a*100,l=Tn[r.status]||"#64748b",m=`${yt[r.status]||r.status}（第${r.attempt}次）：${ut(c)}`;return`<div style="width:${d.toFixed(2)}%;background:${l};height:100%;" title="${s(m)}"></div>`}).join(""),o=n.map(({span:r,sec:c})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${Tn[r.status]||"#64748b"};margin-right:5px;"></i>${s(yt[r.status]||r.status)} #${r.attempt}</span>
      <span class="text-muted">${Ze(r.startedAtUtc)} → ${r.endedAtUtc?Ze(r.endedAtUtc):"进行中"}</span>
      <strong class="mono">${ut(c)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${ut(a)}）</h3>
      </div>
      <div class="mini-stage-bar">${i}</div>
      <div class="span-list">${o}</div>
    </div>
  `}function Na(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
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
  `}function xr(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let B=document.getElementById("commitInspectArea");B.textContent="正在读取 Git 提交信息...";try{let T=await t.inspectCommits(e),D=Na(T);vs.set(e,T),B.innerHTML=D}catch(T){B.innerHTML=`<div class="banner banner-err">${s(T.message)}</div>`}})()});let i=document.getElementById("sendMsgForm"),o=document.getElementById("msgComposerWrap"),r=document.getElementById("msgPendingAtts"),c=document.getElementById("msgContent"),d=document.getElementById("msgAddImgBtn"),l=document.getElementById("msgAddFileBtn"),m=document.getElementById("msgAttImageInput"),u=document.getElementById("msgAttFileInput"),g=()=>Ln.get(e)||[],f=()=>{if(!r)return;let B=g();r.classList.toggle("hidden",B.length===0&&Yt===0);let T=Yt>0?`<span class="tag tag-wait">⏳ 正在上传 ${Yt} 个附件...</span>`:"";r.innerHTML=cs(B,t)+T,Pn(r,B,t,{onRemovePending:async D=>{let k=g().filter(y=>y.id!==D.id);Ln.set(e,k),f(),await t.deleteAttachment(D.id).catch(()=>{})}})},A=async B=>{if(B.length!==0){Yt+=B.length,f();try{let T=g(),D=await Vn(B,t,{maxCount:10,currentCount:T.length});D.length>0&&(Ln.set(e,[...T,...D]),M(`已附加 ${D.length} 个文件，点击发送即可发出`))}catch(T){M(`附件上传失败：${T.message}`)}finally{Yt=Math.max(0,Yt-B.length),f()}}};f(),d&&m&&(d.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let B=m.files?Array.from(m.files):[];B.length>0&&A(B)}),l&&u&&(l.onclick=()=>{u.value="",u.click()},u.onchange=()=>{let B=u.files?Array.from(u.files):[];B.length>0&&A(B)}),o&&ln(o,B=>{A(B)}),c&&c.addEventListener("paste",B=>{let T=En(B.clipboardData);T.length>0&&(B.preventDefault(),A(T))}),i&&(i.onsubmit=B=>{B.preventDefault(),(async()=>{try{if(Yt>0){M("请等待附件上传完成后再发送");return}let T=document.getElementById("msgKind").value,D=document.getElementById("msgContent"),k=D.value.trim(),y=g();if(!k&&y.length===0){M("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,k,T,y.map(z=>z.id)),D.value="",Ln.delete(e),f(),M(y.length>0?`已发送消息（含 ${y.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(T){M(`发送失败：${T.message}`)}})()})}function Mr(e,t,n,a,i,o){let r=(h,$)=>{let F=document.getElementById(h);F&&(F.onclick=()=>{$().catch(v=>M(v.message))})},c=document.getElementById("actEdit");c&&(c.onclick=()=>a.onEditTask(e,i.detail.attachments||[]));let d=document.getElementById("detailTaskAttSection"),l=document.getElementById("detailTaskAttGallery"),m=i.detail.attachments||[];l&&m.length>0&&Pn(l,m,n,{onDelete:async h=>{await n.deleteAttachment(h.id),M(`已移除附件：${h.fileName}`),await a.onRefresh()}});let g=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=i.detail.workspaceFiles||[],A=e.walkthroughDocPath?f.find(h=>h.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(h=>h.role==="walkthrough"),B=e.planDocPath?f.find(h=>h.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(h=>h.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(h=>{h.onclick=()=>{let $=h.dataset.openTestLog;$&&a.onOpenTestLogFile($)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>a.onOpenTaskLogs(e.id));let D=async()=>{let h=await n.openTaskStorageFolder(e.id);M(h.message||`已打开工单 #${e.id} 文件空间`)};r("actOpenStorageDir",D),r("detailOpenStorageDirBtn",D);let k=document.getElementById("detailCopyStorageDirBtn");k&&i.detail.storageDirPath&&(k.onclick=()=>bt(i.detail.storageDirPath,"已复制工单存储空间目录"));let y=document.getElementById("detailReadWalkthroughBtn");y&&A&&(y.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A.relativePath,mode:"preview",readOnly:!g,onSaved:a.onRefresh}));let z=document.getElementById("detailEditWalkthroughBtn");z&&(z.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:A?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let _=i.detail.governance?.latestParentAuditReportPath||null,p=document.getElementById("detailReadParentAuditBtn");p&&_&&(p.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:_,mode:"preview",readOnly:!0}));let b=document.getElementById("detailApproveParentAuditBtn");b&&(b.onclick=()=>{(async()=>{if(await tt(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){b.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),M(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch($){M(`记录父单审计失败：${$.message}`),b.disabled=!1}}})()});let L=document.getElementById("detailReadPlanBtn");L&&B&&(L.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B.relativePath,mode:"preview",readOnly:!g,onSaved:a.onRefresh}));let C=document.getElementById("detailReadParentContextBtn"),N=i.detail.parentContext;C&&N?.sharedContextDocRelativePath&&(C.onclick=()=>a.onOpenDocument({taskId:N.parentTaskId,taskTitle:N.parentTitle,relativePath:N.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let j=document.getElementById("detailNewDocBtn");if(j&&(j.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),d&&(d.querySelectorAll("[data-ws-open]").forEach(h=>{h.onclick=()=>{let $=h.dataset.wsOpen||"",F=h.dataset.wsIstext==="1";$&&(F?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:$,mode:"preview",readOnly:!g,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,$).catch(v=>M(`下载失败：${v.message}`)))}}),d.querySelectorAll("[data-ws-preview]").forEach(h=>{h.onclick=()=>{let $=h.dataset.wsPreview||"";$&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:$,mode:"preview",readOnly:!g,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-edit]").forEach(h=>{h.onclick=()=>{let $=h.dataset.wsEdit||"";$&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:$,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),d.querySelectorAll("[data-ws-open-img]").forEach(h=>{h.onclick=()=>{let $=h.dataset.wsOpenImg||"",F=f.find(v=>v.relativePath===$);!$||!F||n.getTaskFileUrl(e.id,$,F.mimeType).then(v=>{let E={id:F.attachmentId||`file:${e.id}:${$}`,taskId:e.id,ownerKind:"Task",fileName:F.fileName,mimeType:F.mimeType,sizeBytes:F.sizeBytes,isImage:!0,storagePath:F.storagePath,relativePath:F.relativePath,createdAtUtc:F.updatedAtUtc,downloadUrl:v};zn(E,n,v)}).catch(v=>M(`预览图片失败：${v.message}`))}}),d.querySelectorAll("[data-ws-download]").forEach(h=>{h.onclick=()=>{let $=h.dataset.wsDownload||"";$&&n.downloadTaskFile(e.id,$).catch(F=>M(`下载失败：${F.message}`))}}),d.querySelectorAll("[data-ws-delete]").forEach(h=>{h.onclick=()=>{let $=h.dataset.wsDelete||"";$&&n.deleteTaskFile(e.id,$).then(()=>(M(`已删除文件：${$}`),a.onRefresh())).catch(F=>M(`删除失败：${F.message}`))}})),g&&d){let h=async R=>{if(R.length!==0)try{let I=await Vn(R,n,{taskId:e.id,maxCount:50,currentCount:m.length});I.length>0&&(M(`已为工单 #${e.id} 添加 ${I.length} 个附件`),await a.onRefresh())}catch(I){M(`上传附件失败：${I.message}`)}};ln(d,R=>{h(R)});let $=document.getElementById("detailAddImgBtn"),F=document.getElementById("detailAddFileBtn"),v=document.getElementById("detailAttImgInput"),E=document.getElementById("detailAttFileInput");$&&v&&($.onclick=()=>{v.value="",v.click()},v.onchange=()=>{let R=v.files?Array.from(v.files):[];R.length>0&&h(R)}),F&&E&&(F.onclick=()=>{E.value="",E.click()},E.onchange=()=>{let R=E.files?Array.from(E.files):[];R.length>0&&h(R)})}let P=document.getElementById("actCreateSub");P&&(P.onclick=()=>a.onCreateSubtask(e.id));let V=document.getElementById("copySessionBtn");V&&(V.onclick=()=>bt(t,"已复制会话标识"));let W=document.getElementById("toggleArchivedSubsBtn");W&&(W.onclick=()=>{Yn.has(e.id)?Yn.delete(e.id):Yn.add(e.id),_s(i,n,a,o,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(h=>{h.onclick=()=>a.onSelectTask(Number(h.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(h=>{h.onclick=$=>{$.stopPropagation(),a.onSelectTask(Number(h.dataset.depJump))}}),r("actPublish",async()=>{await n.publishTask(e.id),M(`工单 #${e.id} 已发布`),await a.onRefresh()}),r("actStartNow",async()=>{await n.startTaskNow(e.id),M(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),r("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),M(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),r("actSwitchNew",async()=>{await n.switchToNewSession(e.id),M(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),r("actApprove",async()=>{await n.approvePlan(e.id,!0),M(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}),r("actMerge",async()=>{let h=await n.submitForMerge(e.id,"人工手动触发交付",!0);h?.blockedByMissingTestVerification||h?.blockedByUnreadMessages?M(String(h.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):M(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),r("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),M(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let w=document.getElementById("wfRetryMode");w&&(w.onchange=()=>{bs.set(e.id,w.value)}),r("actRetry",async()=>{let h=w?.value||bs.get(e.id);await n.retryTask(e.id,h),M(`工单 #${e.id} 已重新激活${h?` (${h})`:""}`),await a.onRefresh()}),r("actWorkflowAbort",async()=>{await tt(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),M(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),r("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),M(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),r("actArchive",async()=>{let h=await n.archiveTask(e.id,!0,!1);M(h.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actArchiveTree",async()=>{let h=await n.archiveTask(e.id,!0,!0);M(h.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),r("actUnarchive",async()=>{let h=await n.archiveTask(e.id,!1,!1);M(h.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),r("actUnarchiveTree",async()=>{let h=await n.archiveTask(e.id,!1,!0);M(h.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),r("actCancel",async()=>{let h=document.getElementById("cancelPolicy").value,$=document.getElementById("cancelCleanWt").checked,F=await n.cancelTask(e.id,h,$),v=Array.isArray(F?.cancelled)?F.cancelled.length:Array.isArray(F?.cancelledIds)?F.cancelledIds.length:1;M(v>1?`工单 #${e.id} 及关联的 ${v-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),r("actAckMsgs",async()=>{await n.ackMessages(e.id),M("已全部标为已确认"),await a.onRefresh()})}function Ir(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Er(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=qn(e.lastPrecheckOutcome),i=e.lastPrecheckAtUtc?` · ${Ze(e.lastPrecheckAtUtc)}`:"",o=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function Oa(e){switch(e){case"Completed":case"Done":return{icon:"✓",cls:"is-done",label:"已完成"};case"Running":return{icon:"●",cls:"is-running",label:"执行中"};case"WaitingApproval":return{icon:"⏳",cls:"is-approval",label:"待审批"};case"Failed":return{icon:"✕",cls:"is-failed",label:"失败"};case"Cancelled":return{icon:"⊘",cls:"is-cancelled",label:"已中止"};default:return{icon:"○",cls:"is-pending",label:"待执行"}}}function Pr(e,t,n){let a=n?.preview,i=Array.isArray(t?.executions)?t.executions:[],o=new Map;for(let m of i)o.set(m.stepId,m);let r=[];if(a?.nodes?.length)for(let m of a.nodes)r.push({id:m.id,label:m.label||m.id,kind:m.kind||"step"});else{let m=new Set;for(let u of i)m.has(u.stepId)||(m.add(u.stepId),r.push({id:u.stepId,label:u.stepId,kind:u.stepKind}));t?.run?.currentStepId&&!m.has(t.run.currentStepId)&&r.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(r.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let c=t?.run?.currentStepId||"",d=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${r.map((m,u)=>{let g=o.get(m.id),f=c===m.id,A=g?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?A="WaitingApproval":f&&(d==="Running"||d==="WaitingVerify"||e.status==="Running")&&(!g||g.status==="Pending"||g.status==="Running")&&(A="Running");let B=Oa(A),T=g&&(g.globalAttempt>1||g.loopIteration>0)?`<span class="wf-step-iter">#${g.globalAttempt}${g.loopIteration>0?`/L${g.loopIteration}`:""}</span>`:"";return`
      ${u>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${B.cls}${f?" is-current":""}" title="${s(`${m.id} (${m.kind}) · ${B.label}`)}">
        <span class="wf-step-icon">${B.icon}</span>
        <span class="wf-step-name">${s(m.label)}</span>
        <span class="wf-step-kind">${s(m.kind)}</span>
        ${T}
      </div>
    `}).join("")}</div>`}function Br(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],i=Array.isArray(e.executions)?e.executions:[],o=n.map(([c,d])=>{let l=a.find(u=>u.loopKey===c||u.subflowDomainId===c||u.stepId===c),m=l?` / ${l.maxIterations} (超限→${l.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(c)}">🔁 ${s(c)}: ${d}${s(m)}</span>`});if(o.length===0&&i.length===0)return"";let r=i.slice(-12).reverse().map(c=>{let d=Oa(c.status),l=c.transitionEdgeKind?`边:${c.transitionEdgeKind}`:"",m=c.verdict?`结论:${c.verdict}`:"",u=c.nextStepId?`→ ${c.nextStepId}`:"",g=c.loopIteration>0?`循环#${c.loopIteration}`:`第${c.globalAttempt}次`,f=c.error||c.summary||"",A=c.endedAtUtc?ut(Math.max(0,(new Date(c.endedAtUtc).getTime()-new Date(c.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${d.cls}">${d.icon} ${s(c.stepId)}</span>
        <span class="tag">${s(c.stepKind)}</span>
        <span class="tag">${s(g)}</span>
        ${l?`<span class="tag tag-plan">${s(l)}</span>`:""}
        ${m?`<span class="tag">${s(m)}</span>`:""}
        ${u?`<span class="tag">${s(u)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(A)}</span>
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
  `}function Zn(e,t,n,a,i){let o=document.getElementById("detailSlotWorkflow");if(!o)return;let r=e.detail.task;if(!(r.executionMode==="Workflow"||!!(r.workflowId||r.workflowRunId))){ws(),o.innerHTML="",delete o.dataset.wfSig;return}let d=r.workflowRunId||"",l=d?Wt.get(d):void 0,m=Array.isArray(l?.executions)?l.executions:[],u=r.workflowId?ys.get(r.workflowId):void 0,g=r.status==="Waiting"&&r.waitKind==="WorkflowApproval",f=d?gn(d,l):"",B=(f?Jt.get(f):void 0)||l?.pendingApproval||null,T=f?Xt.get(f):void 0,D=l?.maxTotalSteps||u?.preview?.maxTotalSteps||50,k=JSON.stringify({taskId:r.id,status:r.status,waitKind:r.waitKind,waitReason:r.waitReason,workflowId:r.workflowId,runId:d,runStatus:l?.run?.status,currentStepId:l?.run?.currentStepId,currentExecutionId:l?.run?.currentExecutionId,totalSteps:l?.run?.totalStepsExecuted,maxSteps:D,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!u?.preview?.nodes?.length,approvalStep:B?.stepId,approvalNonce:B?.approvalNonce||"",requireNoteOnReject:!!B?.requireNoteOnReject,approvalErr:T,viewMode:hs});if(o.dataset.wfSig===k)return;let y=document.getElementById("wfApprovalNote");y&&d&&Qn.set(d,y.value),ws(),o.dataset.wfSig=k;let z="";if(g&&d){let C=B?.approvalNonce||"",N=B?.prompt||r.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",j=Qn.get(d)||"";z=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(B?.stepId||l?.run?.currentStepId||"approval")}</span>
            ${B?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(N)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${B?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(j)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${C?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":T?`获取审批凭证失败：${s(T)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${C?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${C?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${C?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let _=l?.run?.totalStepsExecuted??0,p=l?.run?.status||(r.workflowRunId?"加载中…":"待启动"),b=!!u?.preview?.nodes?.length,L=b&&hs==="graph";if(o.innerHTML=`
    ${z}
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
          ${b?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${L?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${L?'<div id="detailWfGraphHost"></div>':Pr(r,l,u)}
      ${Br(l,u)}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{hs=hs==="graph"?"strip":"graph",delete o.dataset.wfSig,Zn(e,t,n,a,i)}),L&&u?.preview){let C=document.getElementById("detailWfGraphHost");C&&(Jn=Cn(C,{mode:"runtime",direction:"LR",readOnly:!0}),Jn.render(fn(u.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:l?.run,executions:m,currentPrompt:l?.currentPrompt,isApprovalWait:g,onOpenArtifact:N=>{n.onOpenDocument({taskId:r.id,taskTitle:r.title,relativePath:N,mode:"preview"})}}}))}if(g&&d){let C=document.getElementById("wfApprovalNote");C&&(C.oninput=()=>{Qn.set(d,C.value)});let N=()=>{Xn(d);let w=gn(d,Wt.get(d));t.getWorkflowApproval(d).then(h=>{Jt.set(w,h),Xt.delete(w);try{Zn(e,t,n,a,i)}catch($){M(`刷新工作流视图失败：${$.message}`)}}).catch(h=>{Xt.set(w,h.message);try{Zn(e,t,n,a,i)}catch{}})},j=document.getElementById("actWfRefreshApproval");j&&(j.onclick=N);let P=async w=>{let h=document.getElementById("actWfApprove"),$=document.getElementById("actWfReject");try{let F=Wt.get(d),v=gn(d,F),E=Jt.get(v)||F?.pendingApproval,R=E?.approvalNonce;if(!R){M("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let I=document.getElementById("wfApprovalNote"),q=I?.value.trim()||void 0;if(!w&&E?.requireNoteOnReject&&!q){M("该审批步骤要求驳回时必须填写原因说明"),I?.focus();return}h&&(h.disabled=!0),$&&($.disabled=!0),await t.resolveWorkflowApproval(d,{approved:w,approvalNonce:R,note:q}),Qn.delete(d),Xn(d),es.delete(d),M(w?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(F){M(`工作流审批操作失败：${F.message}`),Xn(d),es.delete(d),N(),h&&(h.disabled=!1),$&&($.disabled=!1)}},V=document.getElementById("actWfApprove");V&&(V.onclick=()=>{P(!0)});let W=document.getElementById("actWfReject");W&&(W.onclick=()=>{P(!1)})}}async function Cr(e,t,n,a,i){let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId)))return;let c=[];if(o.workflowId&&!ys.has(o.workflowId)){let l=`preview:${o.workflowId}`;Qt.has(l)||(Qt.add(l),c.push(t.validateWorkflow(o.workflowId).then(m=>(ys.set(o.workflowId,m),!0)).catch(()=>!1).finally(()=>{Qt.delete(l)})))}let d=!1;if(o.workflowRunId){let l=o.workflowRunId,m=Wt.get(l),u=es.get(l)||0,g=["Done","Cancelled"].includes(o.status);if(!m||!g&&Date.now()-u>3e3){let B=`run:${l}`;Qt.has(B)||(Qt.add(B),es.set(l,Date.now()),c.push(t.getWorkflowRun(l).then(T=>{if(!T?.run)return!1;if(Wt.set(l,T),T.run.status!=="WaitingApproval"&&!T.run.waitingApproval)Xn(l);else if(T.pendingApproval?.approvalNonce){let D=gn(l,T);Jt.set(D,T.pendingApproval),Xt.delete(D)}return d=!0,!0}).catch(()=>!1).finally(()=>{Qt.delete(B)})))}if(o.status==="Waiting"&&o.waitKind==="WorkflowApproval"){let B=Wt.get(l),T=gn(l,B),D=!!(B?.pendingApproval?.approvalNonce||Jt.get(T)?.approvalNonce),k=`approval:${T}`;!D&&!Qt.has(k)&&(Qt.add(k),c.push(t.getWorkflowApproval(l).then(y=>{let z=gn(l,Wt.get(l));return Jt.set(z,y),Xt.delete(z),!0}).catch(y=>{let z=gn(l,Wt.get(l));return Xt.set(z,y.message),!0}).finally(()=>{Qt.delete(k)})))}else Xn(l)}if(c.length!==0)try{let l=await Promise.all(c);if(dn!==o.id)return;l.some(Boolean)&&(d?_s(e,t,n,a,i):Zn(e,t,n,a,i))}catch(l){M(`同步工作流详情失败：${l.message}`)}}function qa(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let i=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);i.length>0&&i.pop();let o=a.startsWith("/")?a.slice(1).split("/"):[...i,...a.split("/")],r=[];for(let c of o)if(!(!c||c===".")){if(c===".."){if(r.length===0)return null;r.pop();continue}r.push(c)}return r.length>0?r.join("/"):null}function Ua(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function hn(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(o,r)=>{let c=n.length;return n.push(`<code>${s(r)}</code>`),`\0CODE${c}\0`}),i=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,m=qa(t,c),u=s(r||""),g=d?` title="${s(d)}"`:"";return m?i.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(m)}" alt="${u}"${g} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):Ua(c)?i.push(`<span class="md-img-wrap"><img class="md-img" src="${s(c)}" alt="${u}"${g} loading="lazy" />${u?`<span class="md-img-caption">${u}</span>`:""}</span>`):i.push(`<span class="md-broken-ref">[图片: ${u||s(c)}]</span>`),`\0MEDIA${l}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(o,r,c,d)=>{let l=i.length,m=s(r),u=d?` title="${s(d)}"`:"",g=qa(t,c);return g?i.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(g)}"${u}>${m}</a>`):Ua(c)?i.push(`<a href="${s(c)}" target="_blank" rel="noopener noreferrer"${u}>${m}</a>`):c.startsWith("#")?i.push(`<a href="${s(c)}"${u}>${m}</a>`):i.push(`<span class="md-file-ref"${u}>${m} <span class="text-faint mono">(${s(c)})</span></span>`),`\0MEDIA${l}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(o,r)=>i[Number(r)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(o,r)=>n[Number(r)]||""),a}function js(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function _a(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=js(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function ks(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),i=[],o=0;for(;o<a.length;){let r=a[o];if(!r.trim()){o++;continue}let c=r.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(c){let m=c[1],u=c[2]||"",g=[];for(o++;o<a.length&&!new RegExp(`^\\s*${m[0]}{${m.length},}\\s*$`).test(a[o]);)g.push(a[o]),o++;o<a.length&&o++;let f=u?`<div class="md-code-head"><span>${s(u)}</span></div>`:"";i.push(`<div class="md-code-block">${f}<pre><code>${s(g.join(`
`))}</code></pre></div>`);continue}let d=r.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(d){let m=d[1].length;i.push(`<h${m}>${hn(d[2],n)}</h${m}>`),o++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(r)){i.push("<hr />"),o++;continue}if(/^\s*>\s?/.test(r)){let m=[];for(;o<a.length&&/^\s*>\s?/.test(a[o]);)m.push(a[o].replace(/^\s*>\s?/,"")),o++;let u=m[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(u){let g=u[1].toUpperCase(),f={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},A=[u[2],...m.slice(1)].filter(Boolean).join(`
`);i.push(`<div class="md-alert md-alert-${g.toLowerCase()}"><div class="md-alert-title">${f[g]||g}</div><div class="md-alert-body">${ks(A,t)}</div></div>`)}else i.push(`<blockquote>${ks(m.join(`
`),t)}</blockquote>`);continue}if(r.includes("|")&&o+1<a.length&&_a(a[o+1])){let m=js(r);o+=2;let u=[];for(;o<a.length&&a[o].trim()&&a[o].includes("|");)u.push(js(a[o])),o++;let g=m.map(A=>`<th>${hn(A,n)}</th>`).join(""),f=u.map(A=>`<tr>${m.map((B,T)=>`<td>${hn(A[T]??"",n)}</td>`).join("")}</tr>`).join("");i.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${g}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(r)){let m=[];for(;o<a.length&&/^\s*[-*+]\s+/.test(a[o]);){let u=a[o].replace(/^\s*[-*+]\s+/,""),g=u.match(/^\[( |x|X)\]\s+(.*)$/);if(g){let f=g[1].toLowerCase()==="x";m.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${hn(g[2],n)}</span></li>`)}else m.push(`<li>${hn(u,n)}</li>`);o++}i.push(`<ul>${m.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(r)){let m=[];for(;o<a.length&&/^\s*\d+\.\s+/.test(a[o]);){let u=a[o].replace(/^\s*\d+\.\s+/,"");m.push(`<li>${hn(u,n)}</li>`),o++}i.push(`<ol>${m.join("")}</ol>`);continue}let l=[];for(;o<a.length&&a[o].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[o])&&!/^#{1,6}\s+/.test(a[o])&&!/^\s*>\s?/.test(a[o])&&!/^\s*[-*+]\s+/.test(a[o])&&!/^\s*\d+\.\s+/.test(a[o])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[o])&&!(a[o].includes("|")&&o+1<a.length&&_a(a[o+1]));)l.push(a[o]),o++;i.push(`<p>${l.map(m=>hn(m,n)).join("<br/>")}</p>`)}return i.join(`
`)}var $s=`# 改动总结（Walkthrough）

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
`,ja=`# 实现方案（Plan）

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
`;function Va(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),i=document.getElementById("docViewerPathInput"),o=document.getElementById("docViewerFileSelect"),r=document.getElementById("docModePreviewBtn"),c=document.getElementById("docModeEditBtn"),d=document.getElementById("docInsertWtTplBtn"),l=document.getElementById("docInsertImgBtn"),m=document.getElementById("docInsertImgInput"),u=document.getElementById("docMarkPlanCb"),g=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),A=document.getElementById("docPreviewPane"),B=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),D=document.getElementById("docSaveBtn"),k=document.getElementById("docCopyPathBtn"),y=document.getElementById("docDownloadBtn"),z=document.getElementById("closeDocViewerBtn"),_=0,p="",b=null,L="preview",C=!1,N=!1,j="",P="",V,W=()=>t.classList.contains("hidden")||C||L!=="edit"?!1:T.value!==P||i.value.trim()!==j,w=async(x,U)=>{if(o)try{let X=((await e.listTaskFiles(x)).files||[]).filter(ee=>ee.isText||ee.isMarkdown);if(o.innerHTML=['<option value="">已有文档快选...</option>',...X.map(ee=>`<option value="${s(ee.relativePath)}">${s(ee.relativePath)}</option>`)].join(""),U&&X.some(ee=>ee.relativePath.toLowerCase()===U.toLowerCase())){let ee=X.find(O=>O.relativePath.toLowerCase()===U.toLowerCase());o.value=ee?.relativePath||""}else o.value=""}catch{o.innerHTML='<option value="">已有文档快选...</option>'}},h=(x,U)=>{x.querySelectorAll("img[data-md-rel-img]").forEach(H=>{let X=H.dataset.mdRelImg||"";X&&e.getTaskFileUrl(U,X).then(ee=>{H.src=ee,H.style.cursor="zoom-in",H.onclick=()=>{let O={id:`file:${U}:${X}`,ownerKind:"Task",fileName:X.split("/").pop()||X,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:X,createdAtUtc:"",downloadUrl:ee};zn(O,e,ee)}}).catch(()=>{H.alt=`[图片未找到: ${X}]`})}),x.querySelectorAll("a[data-md-rel-link]").forEach(H=>{H.onclick=X=>{X.preventDefault();let ee=H.dataset.mdRelLink||"";if(!ee)return;let O=ee.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(O)?I({taskId:U,taskTitle:p,relativePath:ee,mode:"preview",readOnly:C,onSaved:V}):e.downloadTaskFile(U,ee).catch(te=>M(`下载失败：${te.message}`))}})},$=()=>{let x=(i.value||b?.relativePath||"").trim(),U=T.value;!x||/\.(md|markdown)$/i.test(x)?(A.innerHTML=U.trim()?`<article class="md-body">${ks(U,{currentRelativePath:x})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',h(A,_)):A.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(x)}</span></div><pre><code>${s(U)}</code></pre></div>`},F=()=>{let x=!C;c.classList.toggle("hidden",!x),D.classList.toggle("hidden",!x||L!=="edit"),d.classList.toggle("hidden",!x||L!=="edit"),l.classList.toggle("hidden",!x||L!=="edit"),f.classList.toggle("hidden",!x||L!=="edit"),r.classList.toggle("active",L==="preview"),c.classList.toggle("active",L==="edit"),i.readOnly=!x||!N&&L==="preview",L==="preview"?(A.classList.remove("hidden"),B.classList.add("hidden"),$()):(A.classList.add("hidden"),B.classList.remove("hidden"),T.focus())},v=x=>{let U=T.selectionStart??T.value.length,H=T.selectionEnd??T.value.length,X=T.value.slice(0,U),ee=T.value.slice(H);T.value=`${X}${x}${ee}`;let O=U+x.length;T.selectionStart=O,T.selectionEnd=O,T.focus()},E=async x=>{if(!_||C||x.length===0)return;let U=(i.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let H of x)try{let X=(H.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),ee=U?`${U}/assets/${X}`:`assets/${X}`,O=await e.uploadAttachment(H,{taskId:_,relativePath:ee,overwrite:!0}),G=O.relativePath||ee,te=U&&G.startsWith(`${U}/`)?`./${G.slice(U.length+1)}`:`./${G}`,J=O.isImage?`
![${O.fileName}](${te})
`:`
[${O.fileName}](${te})
`;v(J),M(`已写入工单空间并插入相对路径：${G}`)}catch(X){M(`上传资源失败：${X.message}`)}},R=async()=>{let x=i.value.trim();if(!x){M("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),i.focus();return}D.disabled=!0;try{let U=await e.writeTaskTextFile(_,x,{content:T.value,markAsPlan:u.checked,markAsWalkthrough:g.checked});b=U.file,N=!1,i.value=U.file.relativePath,j=U.file.relativePath,P=T.value,a.textContent=U.file.storagePath,M(`已保存 ${U.file.relativePath}`),w(_,U.file.relativePath),V&&await V(),L="preview",F()}catch(U){M(`保存文档失败：${U.message}`)}finally{D.disabled=!1}},I=async x=>{try{if(_=x.taskId,p=x.taskTitle,C=!!x.readOnly,V=x.onSaved,b=null,n.textContent=`工单 #${x.taskId} 文档工作台 · ${x.taskTitle}`,u.checked=!!x.defaultMarkAsPlan,g.checked=!!x.defaultMarkAsWalkthrough,w(x.taskId,x.relativePath),x.relativePath){i.value=x.relativePath,a.textContent="加载中...",A.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',ze("docViewerModal");try{let U=await e.readTaskTextFile(x.taskId,x.relativePath);if(!U?.file)throw new Error("文档元数据缺失");b=U.file,N=!1,i.value=U.file.relativePath,a.textContent=U.file.storagePath,T.value=U.content??"",j=U.file.relativePath,P=U.content??"",u.checked=x.defaultMarkAsPlan||U.file.role==="plan",g.checked=x.defaultMarkAsWalkthrough||U.file.role==="walkthrough",L=C?"preview":x.mode||"preview"}catch(U){!C&&x.mode==="edit"?(N=!0,T.value=x.initialTemplate==="walkthrough"?$s:x.initialTemplate==="plan"?ja:"",j=i.value.trim(),P=T.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",L="edit"):(A.innerHTML=`<div class="banner banner-err">读取文档失败：${s(U.message)}</div>`,L="preview")}}else N=!0,i.value=x.initialTemplate==="walkthrough"?"walkthrough.md":x.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=x.initialTemplate==="walkthrough"?$s:x.initialTemplate==="plan"?ja:`# 文档标题

`,j=i.value.trim(),P=T.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",L=C?"preview":"edit",ze("docViewerModal");F()}catch(U){M(`打开文档失败：${U.message}`)}},q=()=>{Fe("docViewerModal")};return Ye({id:"docViewerModal",onClose:q,hasUnsavedChanges:W,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),o&&(o.onchange=()=>{let x=o.value;if(!(!x||!_)){if(W()){M("当前文档有未保存修改，请先保存后再切换文件"),o.value=b?.relativePath||"";return}I({taskId:_,taskTitle:p,relativePath:x,mode:"preview",readOnly:C,onSaved:V})}}),r.onclick=()=>{L="preview",F()},c.onclick=()=>{C||(L="edit",F())},d.onclick=()=>{T.value.trim()&&!T.value.includes("## 一、核心结论")?v(`

${$s}`):T.value.trim()||(T.value=$s),g.checked=!0,i.value.trim()||(i.value="walkthrough.md")},l.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let x=m.files?Array.from(m.files):[];x.length>0&&E(x)},ln(T,x=>{E(x)}),T.addEventListener("paste",x=>{let U=En(x.clipboardData);U.length>0&&(x.preventDefault(),E(U))}),T.addEventListener("keydown",x=>{(x.ctrlKey||x.metaKey)&&x.key.toLowerCase()==="s"&&(x.preventDefault(),!C&&L==="edit"&&R())}),D.onclick=()=>{R()},k.onclick=()=>{let x=b?.storagePath||i.value.trim();x&&bt(x,"已复制文档路径")},y.onclick=()=>{let x=b?.relativePath||i.value.trim();!x||!_||e.downloadTaskFile(_,x).catch(U=>M(`下载失败：${U.message}`))},z.onclick=q,{openDocument:I,close:q}}var za=null;function Ka(){za===null&&(za=window.setInterval(vn,1e3))}function vn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let i=Math.max(0,(e-a)/1e3),o=t.dataset.livePrefix||"",r=t.dataset.liveSuffix||"",c=Number(t.dataset.liveEstMs||0);if(c>0){let d=c/1e3,l=Math.max(0,d-i);i>d*1.5?(t.classList.add("is-overtime"),t.textContent=`${o}${ut(i)} · 高于平时(~${ut(d)})${r}`):l>=2?(t.classList.remove("is-overtime"),t.textContent=`${o}${ut(i)} · 约剩 ${ut(l)}${r}`):(t.classList.remove("is-overtime"),t.textContent=`${o}${ut(i)} · 即将完成${r}`)}else t.textContent=`${o}${ut(i)}${r}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),i=Number(t.dataset.liveBarBasePct||0),o=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||o<=0)return;let r=new Date(n).getTime();if(!Number.isFinite(r))return;let c=Math.min(.95,Math.max(.08,(e-r)/a)),d=Math.min(97,Math.max(4,Math.round(i+o*c)));t.style.width=`${d}%`})}function Ga(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),i=document.getElementById("logLivePanel"),o=document.getElementById("logFilesPanel"),r=document.getElementById("logLevelSelect"),c=document.getElementById("logTaskIdInput"),d=document.getElementById("logSearchInput"),l=document.getElementById("logAutoRefreshCb"),m=document.getElementById("logRefreshLiveBtn"),u=document.getElementById("logLiveMeta"),g=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),A=document.getElementById("logFileSelect"),B=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),D=document.getElementById("logCopyPathBtn"),k=document.getElementById("logFileMeta"),y=document.getElementById("logFileContent"),z=document.getElementById("closeLogViewerBtn"),_="live",p=null,b=[],L="",C=()=>{p!==null&&(window.clearInterval(p),p=null)},N=()=>{C(),!t.classList.contains("hidden")&&_==="live"&&l.checked&&(p=window.setInterval(()=>{V()},3e3))},j=v=>{_=v,n.classList.toggle("active",v==="live"),a.classList.toggle("active",v==="files"),i.classList.toggle("hidden",v!=="live"),o.classList.toggle("hidden",v!=="files"),N()},P=v=>{if(v.length===0){g.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let E=[...v].reverse();g.innerHTML=E.map(R=>{let I=(R.level||"Information").toLowerCase(),q=I==="error"||I==="critical"?"log-lvl-err":I==="warning"?"log-lvl-warn":I==="debug"||I==="trace"?"log-lvl-dbg":"log-lvl-inf",x=(R.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${q}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Ze(R.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(R.level)}</span>
            <span class="mono text-muted" title="${s(R.category)}">${s(x)}</span>
            ${R.taskId?`<span class="tag tag-parent">#${R.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(R.message)}</div>
          ${R.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(R.exception)}</pre></details>`:""}
        </div>
      `}).join("")},V=async()=>{try{let v=c.value.trim().replace(/^#/,""),E=v&&/^\d+$/.test(v)?Number(v):void 0,R=await e.queryLogs({level:r.value||void 0,search:d.value.trim()||void 0,taskId:E,limit:300});u.textContent=`共 ${R.count} 条 · 服务端日志目录：${R.logsDirectory}`,P(R.entries||[])}catch(v){u.textContent=`读取日志失败：${v.message}`}},W=async(v,E)=>{try{let R=f.value||"all",I=await e.listLogFiles(R);if(b=I.files||[],b.length===0){A.innerHTML='<option value="">（暂无日志文件）</option>',k.textContent=`服务端目录：${I.logsDirectory} · 测试日志目录：${I.testLogsDirectory}`,y.textContent="暂无可查看的日志文件。";return}if(A.innerHTML=b.map(q=>{let x=(q.sizeBytes/1024).toFixed(1),U=q.kind==="test"?"[测试]":"[服务]",H=`${q.kind}::${q.fileName}`;return`<option value="${s(H)}">${s(U)} ${s(q.fileName)} (${x} KB)</option>`}).join(""),v&&E){let q=`${v}::${E}`,x=b.find(U=>`${U.kind}::${U.fileName}`.toLowerCase()===q.toLowerCase());x&&(A.value=`${x.kind}::${x.fileName}`)}await w()}catch(R){k.textContent=`加载日志文件列表失败：${R.message}`}},w=async()=>{let v=A.value;if(!v||!v.includes("::"))return;let[E,R]=v.split("::"),I=Number(B.value)||400;y.textContent="正在读取日志...";try{let q=await e.readLogFileTail(E==="test"?"test":"server",R,I);L=q.file.fullPath,k.textContent=`${q.file.fullPath} · 共 ${q.totalLines} 行${q.truncated?`（仅展示最后 ${I} 行）`:""}`,y.textContent=q.content||"（日志文件为空）",y.scrollTop=y.scrollHeight}catch(q){y.textContent=`读取日志文件失败：${q.message}`}},h=async v=>{c.value=v?String(v):"",ze("logViewerModal"),j("live"),await V()},$=async(v,E)=>{f.value=v,ze("logViewerModal"),j("files"),await W(v,E)},F=()=>{C(),Fe("logViewerModal")};return Ye({id:"logViewerModal",onClose:F}),n.onclick=()=>{j("live"),V()},a.onclick=()=>{j("files"),W()},r.onchange=()=>{V()},m.onclick=()=>{V()},l.onchange=N,d.addEventListener("keydown",v=>{v.key==="Enter"&&V()}),c.addEventListener("keydown",v=>{v.key==="Enter"&&V()}),f.onchange=()=>{W()},A.onchange=()=>{w()},B.onchange=()=>{w()},T.onclick=()=>{w()},D.onclick=()=>{L?bt(L,"已复制日志路径"):M("当前没有选中的日志文件")},z.onclick=F,{openLiveLogs:h,openLogFile:$,close:F}}function Qa(e,t,n){let a=document.getElementById("maintModal"),i=document.getElementById("maintModelAdapter"),o=document.getElementById("maintRefreshModelsBtn"),r=document.getElementById("maintOpenTierConfigBtn"),c=document.getElementById("maintModelList"),d=document.getElementById("maintModelForm"),l=document.getElementById("maintModelId"),m=document.getElementById("maintModelName"),u=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),A=document.getElementById("cleanAllWorktreesBtn"),B=document.getElementById("cleanDeleteBranches"),T=null,D=[],k=()=>{if(!T)return;let _=i.value||ft(T),p=T.adapters?.find(L=>L.name===_);if(o){let L=!!p?.capabilities?.supportsDynamicModelSync;o.classList.toggle("hidden",!L)}let b=T.modelsByAdapter?.[_]||[];c.innerHTML=b.length>0?b.map(L=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(L.displayName)}</strong>
              <span class="tag mono">${s(L.modelId)}</span>
              <span class="tag">${s(L.source)}</span>
              ${L.description?`<span class="task-id">${s(L.description)}</span>`:""}
            </div>
            ${L.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(L.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',c.querySelectorAll("[data-del-model]").forEach(L=>{L.onclick=()=>{let C=L.dataset.delModel;(async()=>{try{await e.deleteModel(_,C),M(`已移除自定义模型 ${C}`),await t()}catch(N){M(`删除失败：${N.message}`)}})()}})},y=()=>{if(D.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}g.innerHTML=D.map((_,p)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(_.worktreePath)}</div>
          <div class="task-id">${s(_.branchName||"(无分支)")} · ${s(_.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${p}">清理</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(_=>{_.onclick=()=>{let p=D[Number(_.dataset.cleanIdx)];p&&(async()=>{try{let b=await e.cleanupOrphanWorktrees([p.worktreePath],B.checked);M(`已清理 ${b.cleaned} 个工作树`),await z()}catch(b){M(`清理失败：${b.message}`)}})()}})},z=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let _=await e.listOrphanWorktrees();D=Array.isArray(_)?_:[],y()}catch(_){g.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(_.message)}</div>`}};return Ye({id:"maintModal",onClose:()=>Fe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Fe("maintModal"),i.onchange=k,o&&(o.onclick=()=>{let _=i.value||ft(T);_&&(o.disabled=!0,o.textContent="刷新中...",(async()=>{try{let p=await e.refreshAdapterModels(_);M(`已刷新 ${_} 模型列表（${(p.models||[]).length} 个）`),await t()}catch(p){M(`刷新模型失败：${p.message}`)}finally{o.disabled=!1,o.textContent="刷新模型"}})())}),r&&n&&(r.onclick=()=>{Fe("maintModal"),n()}),f.onclick=()=>{z()},A.onclick=()=>{(async()=>{try{let _=await e.cleanupOrphanWorktrees([],B.checked);M(`共清理 ${_.cleaned} 个残留工作树`),await z()}catch(_){M(`批量清理失败：${_.message}`)}})()},d.addEventListener("submit",_=>{_.preventDefault(),(async()=>{try{let p=i.value||ft(T);await e.saveModel(p,l.value.trim(),m.value.trim(),u.value.trim()),d.reset(),M("模型选项已保存"),await t()}catch(p){M(`保存失败：${p.message}`)}})()}),{open(_){T=_;let p=ft(_);i.innerHTML=(_.adapters||[]).map(b=>`<option value="${s(b.name)}" ${b.name===p?"selected":""}>${s(b.displayName||b.name)}</option>`).join(""),k(),ze("maintModal"),z()},refresh(_){T=_,a.classList.contains("hidden")||k()}}}var Lr=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Zt=null,An=!1,en=null,Rn=!1;function Ar(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((r,c)=>r-c),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let i=[1,2,3,4,5,6,0],o={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return i.filter(r=>n.includes(r)).map(r=>o[r]).join("、")}function Rr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Tt(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let i=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",o=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${i} · ${o}`);let r=Array.isArray(e?.presets)?e.presets:[],c=Array.isArray(e?.rules)?e.rules:[],d=Array.isArray(e?.recentEvents)?e.recentEvents:[],l=Zt&&r.find(P=>P.id===Zt)||null,m=en&&c.find(P=>P.id===en)||null,u=r.length>0?r.map(P=>{let V=e.activePresetId===P.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${V?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(P.name)}</strong>
                ${V?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${P.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(P.description)}</div>`:""}
              <div class="card-meta">${Rr(P)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(P.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(P.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(P.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',g=new Map(r.map(P=>[P.id,P])),f=c.length>0?c.map(P=>{let V=g.get(P.presetId),W=P.timeOfDay==="00:00"?"00:00 (午夜/24:00)":P.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${P.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(W)}</span>
                <span class="tag">${s(Ar(P.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(V?V.name:P.presetId)}</strong>
                ${P.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(P.name||"")}${P.lastTriggeredAtUtc?` · 上次触发：${Ze(P.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(P.id)}" data-next-enabled="${P.enabled?"0":"1"}">${P.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(P.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(P.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',A=d.length>0?d.slice(0,10).map(P=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${P.triggerSource==="schedule"?"tag-branch":""}">${P.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(P.presetName)}</strong>
            <span class="text-muted"> · ${s(P.summary)}</span>
            ${P.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(P.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Ze(P.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',B=l?.dispatchPaused===!0?"pause":l?.dispatchPaused===!1?"resume":"keep",T=An?`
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
  `:"",D=m?.daysOfWeek||[1,2,3,4,5],k=Rn?`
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
            ${r.map(P=>`<option value="${s(P.id)}" ${m?.presetId===P.id?"selected":""}>${s(P.name)}</option>`).join("")}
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
          ${Lr.map(P=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${P.value}" ${D.includes(P.value)?"checked":""} />
              <span>${P.label}</span>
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
      ${T}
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
      ${A}
    </div>
  `;let y=n.querySelector("#perfPlanGlobalEnabled");y&&(y.onchange=()=>{t.onSetEnabled(y.checked).then(P=>{t.onShowToast(P.enabled?"已启用自动性能计划":"已暂停自动性能计划"),Tt(P,t)}).catch(P=>t.onShowToast(`切换失败：${P.message}`))});let z=n.querySelector("#perfApplyTemplateBtn");z&&(z.onclick=async()=>{try{let P=r.length>0||c.length>0,V=!1;if(P){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;V=!1}let W=await t.onApplyTemplate(V);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),Tt(W,t)}catch(P){t.onShowToast(`载入模板失败：${P.message}`)}});let _=n.querySelector("#perfAddPresetBtn");_&&(_.onclick=()=>{Zt=null,An=!0,Tt(e,t)});let p=n.querySelector("#perfCancelPresetFormBtn");p&&(p.onclick=()=>{Zt=null,An=!1,Tt(e,t)});let b=n.querySelector("#perfPresetForm");b&&(b.onsubmit=async P=>{P.preventDefault();let V=(n.querySelector("#perfPresetName")?.value||"").trim(),W=(n.querySelector("#perfPresetDesc")?.value||"").trim(),w=n.querySelector("#perfPresetDispatch")?.value||"keep",h=(n.querySelector("#perfPresetCpu")?.value||"").trim(),$=(n.querySelector("#perfPresetCores")?.value||"").trim(),F=(n.querySelector("#perfPresetConc")?.value||"").trim(),v=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),E={id:Zt||"",name:V,description:W,dispatchPaused:w==="pause"?!0:w==="resume"?!1:null,maxCpuPerformancePercent:h!==""?Number(h):null,testMaxCpuCores:$!==""?Number($):null,maxConcurrency:F!==""?Number(F):null,maxConcurrentTestRuns:v!==""?Number(v):null};try{let R=await t.onSavePreset(E);Zt=null,An=!1,t.onShowToast(`已保存性能预设「${V}」`),Tt(R,t)}catch(R){t.onShowToast(`保存预设失败：${R.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(P=>{P.onclick=async()=>{let V=P.dataset.presetId||"";P.disabled=!0;try{let W=await t.onApplyPreset(V,!1);t.onShowToast(W.record.succeeded?`已应用预设「${W.record.presetName}」：${W.record.summary}`:`预设「${W.record.presetName}」部分失败：${W.record.errorMessage||W.record.summary}`),Tt(W.snapshot,t)}catch(W){t.onShowToast(`应用预设失败：${W.message}`)}finally{P.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(P=>{P.onclick=()=>{Zt=P.dataset.presetId||null,An=!0,Tt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(P=>{P.onclick=async()=>{try{let V=P.dataset.presetId||"",W=r.find($=>$.id===V);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${W?.name||V}」吗？`,"删除",!0))return;let h=await t.onDeletePreset(V);Zt===V&&(Zt=null,An=!1),t.onShowToast("已删除性能预设"),Tt(h,t)}catch(V){t.onShowToast(`删除失败：${V.message}`)}}});let L=n.querySelector("#perfAddRuleBtn");L&&(L.onclick=()=>{en=null,Rn=!0,Tt(e,t)});let C=n.querySelector("#perfCancelRuleFormBtn");C&&(C.onclick=()=>{en=null,Rn=!1,Tt(e,t)});let N=P=>{n.querySelectorAll(".perf-rule-day-cb").forEach(V=>{V.checked=P.includes(Number(V.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>N([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>N([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>N([0,6]));let j=n.querySelector("#perfRuleForm");j&&(j.onsubmit=async P=>{P.preventDefault();let V=(n.querySelector("#perfRuleTime")?.value||"").trim(),W=n.querySelector("#perfRulePreset")?.value||"",w=(n.querySelector("#perfRuleName")?.value||"").trim(),h=n.querySelector("#perfRuleNotify")?.checked??!0,$=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(F=>F.checked).map(F=>Number(F.value));try{let F=await t.onSaveRule({id:en||"",name:w,enabled:m?.enabled??!0,presetId:W,daysOfWeek:$,timeOfDay:V,notifyOnTrigger:h});en=null,Rn=!1,t.onShowToast("已保存定时计划规则"),Tt(F,t)}catch(F){t.onShowToast(`保存规则失败：${F.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(P=>{P.onclick=async()=>{let V=P.dataset.ruleId||"",W=P.dataset.nextEnabled==="1";try{let w=await t.onToggleRule(V,W);t.onShowToast(W?"已启用定时规则":"已停用定时规则"),Tt(w,t)}catch(w){t.onShowToast(`操作失败：${w.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(P=>{P.onclick=()=>{en=P.dataset.ruleId||null,Rn=!0,Tt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(P=>{P.onclick=async()=>{let V=P.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let w=await t.onDeleteRule(V);en===V&&(en=null,Rn=!1),t.onShowToast("已删除定时规则"),Tt(w,t)}catch(w){t.onShowToast(`删除失败：${w.message}`)}}})}function Ya(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((o,r)=>{let c=o.name===t?1:0,d=r.name===t?1:0;if(c!==d)return d-c;let l=o.isAvailable?1:0,m=r.isAvailable?1:0;return l!==m?m-l:o.name.localeCompare(r.name)}).map(o=>{let r=o.displayName?.trim()||o.name,c=!!(t&&o.name===t),d=!!o.capabilities?.supportsLiveProbe,l=!!o.capabilities?.supportsDynamicModelSync,m=!!o.capabilities?.supportsConnectionConfig,u=o.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(o.transportKind)}</span>`:"",g=c?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",f=d||l||m?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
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
    `}).join("")}</div>`}function Ja(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function Hr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function Dr(e){return`pwsh -File "${e}"`}function Wr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function Xa(e,t,n="auto"){let a=t.getBoundingClientRect(),i=window.innerWidth,o=window.innerHeight,r=10;e.style.left="0px",e.style.right="auto";let c=e.offsetWidth||320,d=e.offsetHeight||0,m=n==="left"||n==="auto"&&a.left+a.width/2<i/2?a.left:a.right-c,u=Math.max(r,i-c-r),g=Math.max(r,Math.min(m,u));e.style.left=`${Math.round(g)}px`,e.style.right="auto";let f=a.bottom+6,A=f;if(d>0&&f+d>o-r&&a.top-d-6>=r)A=a.top-d-6;else{let B=d>0?Math.min(d,o-r*2):Math.min(200,o-r*2),T=Math.max(r,o-B-r);A=Math.max(r,Math.min(f,T))}e.style.top=`${Math.round(A)}px`}function Vs(e,t,n){let a=t.mergeQueue,i=t.testQueue,o=a?.active,r=a?.queued||[],c=i?.running||[],d=i?.queued||[],l=i?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,m=o?c.find(y=>y.taskId===o.taskId&&y.kind==="MergeVerify"):void 0,u=o?`<div class="queue-entry" data-pop-task="${o.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${o.taskId}</span> <strong>${s(o.taskTitle)}</strong></span>
         </div>
         ${ms(o,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',g=r.length>0?r.map(y=>`
        <div class="queue-entry" data-pop-task="${y.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${y.queuePosition}</strong> <span class="task-key task-key-sm">#${y.taskId}</span> ${s(y.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${y.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${y.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${y.estimatedWaitMs?`<span class="text-muted">预计等 ~${ot(y.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${y.priority}</span>
          </div>
        </div>
      `).join(""):"",f=c.length>0?c.map(y=>`
        <div class="queue-entry" data-pop-task="${y.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${y.taskId}</span> <strong>${s(y.taskTitle)}</strong></span>
          </div>
          ${Gn(y,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',A=d.length>0?d.map(y=>`
        <div class="queue-entry" data-pop-task="${y.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${y.queuePosition} 位</strong> <span class="task-key task-key-sm">#${y.taskId}</span> ${s(y.taskTitle)}</span>
            <span class="test-progress-meta">${y.estimatedRemainingMs?`约等 ~${ot(y.estimatedRemainingMs)}`:s(y.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",B=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",T=(i?.diagnostics||[]).filter(y=>y.severity==="Warning"||y.severity==="Error"),D=T.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${T.length} 项测试效能告警：${s(T[0].title)}</span>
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
        ${A?`<div class="text-muted" style="margin-top:4px;">排队名单（${d.length}）</div>${A}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(y=>{y.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(y.dataset.popTask))}});let k=e.querySelector("#popUnlockMergeBtn");if(k&&a?.mergeLockTaskId){let y=a.mergeLockTaskId;k.onclick=()=>{(async()=>await tt(`确定手动解除工单 #${y} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let y of["popOpenProfilerBtn","popBannerProfilerBtn"]){let z=e.querySelector(`#${y}`);z&&n.onOpenTestProfilerModal&&(z.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function Ss(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:i,adapters:o,testQueue:r}=t,c=t.hasActiveRepository!==!1&&!!i,d=i?.maxConcurrency??8,l=r?.maxConcurrentTestRuns??i?.maxConcurrentTestRuns??1,m=Math.max(1,i?.totalLogicalProcessors??16),u=i?.testMaxCpuCores??0,g=u>0&&u<m?`${u}/${m}`:`不限(${m})`,f=(o||[]).find($=>$.name==="antigravity"),A=e.dataset.antigravityConnectOpen==="1",B=Hr(t),T=Dr(B),D=Wr(B),k=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",y=Ya(o,k,A),z=c&&i?`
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
    ${z}
    ${Fr(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${k?`<span class="text-muted" style="font-size:11px;">默认：${s(k)}</span>`:""}
      </div>
      ${y}
      ${f?`
      <div id="resAntigravityForm" class="${A?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(D)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(T)}">复制脚本命令</button>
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
  `;let _=e.querySelector("#resDecConc");_&&(_.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,d-1))});let p=e.querySelector("#resIncConc");p&&(p.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,d+1))});let b=e.querySelector("#resDecTest");b&&(b.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,l-1))});let L=e.querySelector("#resIncTest");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,l+1))});let C=e.querySelector("#resDecCores");C&&(C.onclick=()=>{if(m<=1)return;let $=u<=0||u>=m?m-1:Math.max(1,u-1);n.onUpdateRuntime(void 0,void 0,void 0,$)});let N=e.querySelector("#resIncCores");N&&(N.onclick=()=>{if(u<=0||u>=m)return;let $=u+1>=m?0:u+1;n.onUpdateRuntime(void 0,void 0,void 0,$)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach($=>{$.onclick=()=>{let F=$.dataset.presetId||"";!F||!n.onApplyPerformancePreset||($.disabled=!0,n.onApplyPerformancePreset(F).finally(()=>{$.disabled=!1}))}});let j=e.querySelector("#resProbeAntigravityBtn");j&&(j.onclick=()=>{n.onProbeAntigravity&&(j.disabled=!0,j.textContent="检测中...",n.onProbeAntigravity().finally(()=>{j.disabled=!1,j.textContent="重连检测"}))});let P=e.querySelector("#resToggleConnectBtn"),V=e.querySelector("#resAntigravityForm");P&&V&&(P.onclick=()=>{let $=V.classList.contains("hidden");e.dataset.antigravityConnectOpen=$?"1":"0",V.classList.toggle("hidden",!$),P.textContent=$?"收起配置":"连接配置"});let W=e.querySelector("#resCopyChatPromptBtn");W&&(W.onclick=()=>{navigator.clipboard?.writeText(D).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${D}`)})});let w=e.querySelector("#resCopySyncCmdBtn");w&&(w.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${T}`)})});let h=e.querySelector("#resAgSubmitBtn");h&&(h.onclick=()=>{if(!n.onConnectAntigravity)return;let $=e.querySelector("#resAgAddress")?.value.trim()??"",F=e.querySelector("#resAgToken")?.value.trim()??"",v=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!$||!F){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}h.disabled=!0,h.textContent="连接中...",n.onConnectAntigravity({lsAddress:$,csrfToken:F,projectId:v||void 0}).then(E=>{E?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{h.disabled=!1,h.textContent="连接"})}),Ja(e,n)}function Fr(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",i=(t.presets||[]).slice(0,6).map(o=>`<button type="button" class="btn btn-xs ${t.activePresetId===o.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(o.id)}" title="${s(o.description||o.name)}">${s(o.name)}</button>`).join("");return`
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
  `}var Za=!1,He=null;function ts(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function Ts(e){if(!He)return;let t=He.resolve;He=null,Fe("pathPickerModal"),t(e)}async function Ut(e){if(!He)return;let t=ts();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await He.transport.browseFileSystem({path:e,mode:He.mode,includeHidden:He.includeHidden});if(!He)return;He.lastResult=n,He.currentPath=n.currentPath||"",He.mode==="directory"&&(He.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Ks()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function Ks(){if(!He||!He.lastResult)return;let e=ts(),t=He.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!He.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(o=>{let r=o.kind==="home"?"home":o.kind==="drive"?"hard-drive":o.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===o.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(o.fullPath)}" title="${s(o.fullPath)}">${ye(r,12)}<span>${s(o.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(o=>{o.onclick=()=>{Ut(o.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ye("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((o,r,c)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${r===c.length-1?"is-active":""}" data-pp-crumb="${s(o.fullPath)}" title="${s(o.fullPath)}">${s(o.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(o=>{o.onclick=()=>{let r=o.dataset.ppCrumb||"";Ut(r==="__roots__"?"__roots__":r)}});let a=He.filterText.trim().toLowerCase(),i=(t.entries||[]).filter(o=>!a||o.name.toLowerCase().includes(a));i.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=i.map(o=>{let r=!!(He?.selectedPath&&He.selectedPath.toLowerCase()===o.fullPath.toLowerCase()),c=o.isDirectory?o.isGitRepository?"git-branch":"folder":"file-text",d=o.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",l=!o.isDirectory&&typeof o.sizeBytes=="number"?`<span class="text-faint mono">${o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",m=o.isDirectory||He?.mode==="all"?`<button type="button" class="btn btn-xs ${r?"btn-primary":""}" data-pp-select="${s(o.fullPath)}">选中</button>`:"",u=o.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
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
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(o=>{let r=o.dataset.ppRow||"",c=o.dataset.ppDir==="1";o.onclick=()=>{He&&(c?Ut(r):(He.selectedPath=r,zs(),Ks()))},o.ondblclick=()=>{He&&(!c||He.mode==="directory")&&Ts(r)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(o=>{o.onclick=r=>{r.stopPropagation(),He&&(He.selectedPath=o.dataset.ppSelect||"",zs(),e.listEl.querySelectorAll("[data-pp-row]").forEach(c=>{let d=(c.dataset.ppRow||"").toLowerCase()===He?.selectedPath.toLowerCase();c.classList.toggle("is-selected",d)}))}})),zs()}function zs(){if(!He)return;let e=ts(),t=He.selectedPath||He.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function Nr(){if(Za)return;Za=!0;let e=ts();Ye({id:"pathPickerModal",onClose:()=>{if(He){let n=He.resolve;He=null,n(null)}}}),e.closeBtn.onclick=()=>Ts(null),e.cancelBtn.onclick=()=>Ts(null),e.confirmBtn.onclick=()=>{let n=He?.selectedPath||He?.currentPath||"";n&&Ts(n)},e.goBtn.onclick=()=>{Ut(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Ut(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{He?.lastResult&&Ut(He.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Ut("__roots__")},e.refreshBtn.onclick=()=>{He&&Ut(He.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{He&&(He.includeHidden=e.hiddenCb.checked,Ut(He.currentPath||"__roots__"))},e.filterInput.oninput=()=>{He&&(He.filterText=e.filterInput.value,Ks())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!He||!He.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){M("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await He.transport.createDirectory(He.currentPath,n);e.newFolderWrap.classList.add("hidden"),M(`已创建目录：${a.name}`),await Ut(a.fullPath)}catch(a){M(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Or(e,t={}){Nr(),He&&(He.resolve(null),He=null);let n=ts();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{He={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},ze("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Ut(t.initialPath?.trim()||void 0)})}function ns(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let i=e.parentElement;i&&(i.insertBefore(a,e),a.appendChild(e));let o=document.createElement("button");o.type="button",o.className="btn btn-sm path-browse-btn",o.title=n.title||"浏览并选择路径",o.innerHTML=`${ye("folder",13)}<span>选择路径</span>`,o.onclick=()=>{Or(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(r=>{r&&(e.value=r,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(o)}function qr(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function eo(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function to(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function xs(e,t,n){let a=t.repositories||[],i=t.activeRepositoryId||null,o=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(r=>{let c=!!(i&&r.id===i),d=r.exists?r.loadError?'<span class="tag tag-warn">加载异常</span>':r.runningTaskCount>0||r.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${r.runningTaskCount}${r.mergeQueuedCount>0?` · 合并 ${r.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${r.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${c?"is-active":""}" data-switch-repo="${s(r.id)}" title="${s(r.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${c?"✓ ":""}${s(r.name)} <span class="text-muted" style="font-weight:400;">· ${s(r.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${eo(r.vcsKind)}
              ${to(r)}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(r=>{r.onclick=()=>{let c=r.dataset.switchRepo||"";if(!c||c===i){e.classList.add("hidden");return}r.disabled=!0,n.onSwitchRepo(c).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function no(e,t,n,a){let i=t.adapters||[],o=t.userConfig,r=o?.defaultAdapter||"auto",c=o?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",d=[`<option value="auto"${r==="auto"?" selected":""}>自动选择可用运行环境${c?`（当前：${s(c)}）`:""}</option>`,...i.map(T=>{let D=T.displayName||T.name,k=T.isAvailable?"就绪":"未连";return`<option value="${s(T.name)}"${r===T.name?" selected":""}>${s(D)} (${k})</option>`})].join(""),l=i.map(T=>`
    <span class="tag ${T.isAvailable?"tag-hash":""}" title="${s(T.statusSummary)}">
      ${s(T.displayName||T.name)}: ${T.isAvailable?"就绪":"未连"}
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
  `,ns(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),ns(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let m=e.querySelector("#emptyAddRepoForm");m.onsubmit=T=>{T.preventDefault();let D=e.querySelector("#emptyAddRepoBtn"),k=e.querySelector("#emptyAddRepoPath").value.trim(),y=e.querySelector("#emptyAddRepoName").value.trim(),z=e.querySelector("#emptyAddRepoBranch").value.trim(),_=e.querySelector("#emptyAddInitGit").checked;k&&(D.disabled=!0,D.textContent="添加中...",n.addOrCreateRepository({path:k,name:y||void 0,baseBranch:z||void 0,createDirectory:!1,initializeGit:_,createInitialCommit:!0,activate:!0}).then(async p=>{M(`已添加仓库：${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{M(`添加仓库失败：${p.message}`)}).finally(()=>{D.disabled=!1,D.textContent="添加并进入看板"}))};let u=e.querySelector("#emptyCreateRepoForm");u.onsubmit=T=>{T.preventDefault();let D=e.querySelector("#emptyCreateRepoBtn"),k=e.querySelector("#emptyCreateRepoPath").value.trim(),y=e.querySelector("#emptyCreateRepoName").value.trim(),z=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",_=e.querySelector("#emptyCreateInitCommit").checked;k&&(D.disabled=!0,D.textContent="创建中...",n.addOrCreateRepository({path:k,name:y||void 0,baseBranch:z,createDirectory:!0,initializeGit:!0,createInitialCommit:_,activate:!0}).then(async p=>{M(`已新建并切换到仓库：${p.repository.name}`),await a.onRepositoryChanged()}).catch(p=>{M(`新建仓库失败：${p.message}`)}).finally(()=>{D.disabled=!1,D.textContent="新建并进入看板"}))};let g=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),A=e.querySelector("#emptyPrefModelHost"),B=Et(A,{transport:n,boardState:t,adapterName:f.value,value:o?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{B.setState({adapterName:f.value})},g.onsubmit=T=>{T.preventDefault();let D=f.value,k=B.getValue();n.updateUserConfig({defaultAdapter:D,defaultModel:k}).then(async()=>{M("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(y=>{M(`保存失败：${y.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function so(e,t){let n=document.getElementById("repoManagerModal"),a=document.getElementById("repoManagerBody"),i=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",c=null,d=[],l=null,m=null,u=[],g=()=>{for(let k of u)k.destroy();u=[]},f=()=>{g(),Fe("repoManagerModal")};Ye({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,i.onclick=()=>{r="repos";try{B()}catch(k){M(`渲染仓库配置面板失败：${k.message}`)}},o.onclick=()=>{r="user";try{B()}catch(k){M(`渲染仓库配置面板失败：${k.message}`)}};async function A(k){c=k;try{let y=await e.listRepositories();d=y.repositories||[],l=y.activeRepositoryId||null,m=y.userConfig||k?.userConfig||null}catch{d=k?.repositories||[],l=k?.activeRepositoryId||null,m=k?.userConfig||null}try{B()}catch(y){M(`渲染仓库配置面板失败：${y.message}`)}}function B(){i.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?T():D()}function T(){g();let k=c?.adapters||[],y=d.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':d.map(p=>{let b=!!(l&&p.id===l),L=p.configuredDefaultAdapter||"",C=[`<option value=""${L?"":" selected"}>跟随用户默认${m?.effectiveDefaultAdapter?`（${s(m.effectiveDefaultAdapter)}）`:""}</option>`,...k.map(V=>{let W=V.displayName||V.name;return`<option value="${s(V.name)}"${L.toLowerCase()===V.name.toLowerCase()?" selected":""}>${s(W)}（${V.isAvailable?"就绪":"未连"}）</option>`})].join(""),N=!!(p.configuredDefaultAdapter||p.configuredDefaultModel),j=p.effectiveDefaultAdapter||m?.effectiveDefaultAdapter||"-",P=p.effectiveDefaultModel||m?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${b?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(p.name)}</strong>
                <span class="tag">${s(p.baseBranch||"main")}</span>
                ${eo(p.vcsKind)}
                ${to(p)}
                ${N?`<span class="tag tag-plan" title="仓库级模型覆写：${s(j)} / ${s(P)}">仓级模型</span>`:""}
                ${b?'<span class="tag tag-hash">当前活跃</span>':""}
                ${p.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${p.loadError?`<span class="tag tag-warn" title="${s(p.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${p.activeTaskCount} · 运行 ${p.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(p.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(p.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(p.id)}">${C}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(p.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(p.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${N?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(p.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(j)}</code> / <code>${s(P)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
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
              ${b?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(p.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(p.id)}" data-mgr-name="${s(p.name)}">移除</button>
            </div>
          </div>
        `}).join("");a.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${d.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${y}</div>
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
    `;for(let p of d){let b=a.querySelector(`[data-mgr-default-adapter="${CSS.escape(p.id)}"]`),L=a.querySelector(`[data-mgr-default-model-host="${CSS.escape(p.id)}"]`),C=a.querySelector(`[data-mgr-save-model="${CSS.escape(p.id)}"]`),N=a.querySelector(`[data-mgr-reset-model="${CSS.escape(p.id)}"]`);if(!b||!L||!C)continue;let j=Et(L,{transport:e,boardState:c,adapterName:b.value||"auto",value:p.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});u.push(j),b.onchange=()=>{j.setState({adapterName:b.value||"auto"})},C.onclick=()=>{C.disabled=!0,C.textContent="保存中...",e.updateRepositorySettings(p.id,{defaultAdapter:b.value,defaultModel:j.getValue()}).then(async P=>{d=P.repositories||d;let V=P.syncedTaskCount??0,W=V>0?`（已同步更新 ${V} 个未开始工单）`:"";M(`已保存「${P.repository.name}」默认模型配置${W}`),await t.onUserConfigUpdated(),T()}).catch(P=>{M(`保存仓库模型配置失败：${P.message}`)}).finally(()=>{C.disabled=!1,C.textContent="保存模型"})},N&&(N.onclick=()=>{N.disabled=!0,e.updateRepositorySettings(p.id,{defaultAdapter:"",defaultModel:""}).then(async P=>{d=P.repositories||d;let V=P.syncedTaskCount??0,W=V>0?`（已同步更新 ${V} 个未开始工单）`:"";M(`已恢复「${P.repository.name}」跟随用户默认模型${W}`),await t.onUserConfigUpdated(),T()}).catch(P=>{M(`恢复默认失败：${P.message}`)}).finally(()=>{N.disabled=!1})})}a.querySelectorAll("[data-mgr-wt-toggle]").forEach(p=>{p.onchange=()=>{let b=p.dataset.mgrWtToggle||"";if(!b)return;let L=p.checked;p.disabled=!0,e.updateRepositorySettings(b,{requireWalkthrough:L}).then(async C=>{d=C.repositories||d,M(`已为仓库「${C.repository.name}」${L?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(C=>{p.checked=!L,M(`更新仓库 Walkthrough 开关失败：${C.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-audit-toggle]").forEach(p=>{p.onchange=()=>{let b=p.dataset.mgrAuditToggle||"";if(!b)return;let L=p.checked;p.disabled=!0,e.updateRepositorySettings(b,{requireParentAuditRound:L}).then(async C=>{d=C.repositories||d,M(`已为仓库「${C.repository.name}」${L?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(C=>{p.checked=!L,M(`更新父单独立审计开关失败：${C.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-review-policy]").forEach(p=>{let b=p.dataset.mgrReviewPolicy||"",L=p.value;p.dataset.prev=L,p.onchange=()=>{if(!b)return;let C=p.value,N=p.dataset.prev||"Agent";p.disabled=!0,e.updateRepositorySettings(b,{reviewPolicy:C}).then(async j=>{d=j.repositories||d,p.dataset.prev=C,M(`已将「${j.repository.name}」最低审阅策略设为 ${C}`),await t.onUserConfigUpdated()}).catch(j=>{p.value=N,M(`更新审阅策略失败：${j.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-scope-mode]").forEach(p=>{let b=p.dataset.mgrScopeMode||"",L=p.value;p.dataset.prev=L,p.onchange=()=>{if(!b)return;let C=p.value,N=p.dataset.prev||"EnforceWhenDeclared";p.disabled=!0,e.updateRepositorySettings(b,{scopeEnforcement:C}).then(async j=>{d=j.repositories||d,p.dataset.prev=C,M(`已将「${j.repository.name}」范围校验模式设为 ${C}`),await t.onUserConfigUpdated()}).catch(j=>{p.value=N,M(`更新范围校验模式失败：${j.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-isolation-mode]").forEach(p=>{let b=p.dataset.mgrIsolationMode||"",L=p.value;p.dataset.prev=L,p.onchange=()=>{if(!b)return;let C=p.value,N=p.dataset.prev||"Auto";p.disabled=!0,e.updateRepositorySettings(b,{workspaceIsolationMode:C}).then(async j=>{d=j.repositories||d,p.dataset.prev=C,M(`已将「${j.repository.name}」隔离策略设为 ${C}`),await t.onUserConfigUpdated(),await A(c)}).catch(j=>{p.value=N,M(`更新隔离策略失败：${j.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-self-expand]").forEach(p=>{p.onchange=()=>{let b=p.dataset.mgrSelfExpand||"";if(!b)return;let L=p.checked;p.disabled=!0,e.updateRepositorySettings(b,{allowAgentSelfExpandScope:L}).then(async C=>{d=C.repositories||d,M(`已为「${C.repository.name}」${L?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(C=>{p.checked=!L,M(`更新自批扩范围开关失败：${C.message}`)}).finally(()=>{p.disabled=!1})}}),a.querySelectorAll("[data-mgr-save-scopes]").forEach(p=>{let b=p.dataset.mgrSaveScopes||"",L=a.querySelector(`[data-mgr-scopes-input="${CSS.escape(b)}"]`),C=()=>{if(!b||!L)return;let N=qr(L.value);p.disabled=!0,p.textContent="保存中...",e.updateRepositorySettings(b,{defaultAllowedScopes:N}).then(async j=>{d=j.repositories||d;let P=j.repository.defaultAllowedScopes||[];L.value=P.join(", "),M(P.length>0?`已保存「${j.repository.name}」默认允许范围（${P.length} 条）`:`已清空「${j.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(j=>{M(`保存默认范围失败：${j.message}`)}).finally(()=>{p.disabled=!1,p.textContent="保存范围"})};p.onclick=C,L&&(L.onkeydown=N=>{N.key==="Enter"&&(N.preventDefault(),C())})}),a.querySelectorAll("[data-mgr-switch]").forEach(p=>{p.onclick=()=>{let b=p.dataset.mgrSwitch||"";b&&(p.disabled=!0,e.switchRepository(b).then(async L=>{M(`已切换仓库：${L.repository.name}`),f(),await t.onRepositoryChanged()}).catch(L=>{M(`切换失败：${L.message}`),p.disabled=!1}))}}),a.querySelectorAll("[data-mgr-remove]").forEach(p=>{p.onclick=()=>{let b=p.dataset.mgrRemove||"",L=p.dataset.mgrName||b;b&&(async()=>{if(await tt(`确定将仓库「${L}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(b,!1),M(`已移除仓库登记：${L}`),await t.onRepositoryChanged(),await A(c)}catch(N){let j=N.message;if(j.includes("force=true"))try{if(!await tt(`${j}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(b,!0),M(`已强制移除仓库登记：${L}`),await t.onRepositoryChanged(),await A(c)}catch(P){M(`强制移除失败：${P.message}`)}else M(`移除失败：${j}`)}})()}});let z=a.querySelector("#mgrRepoPath");ns(z,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let _=a.querySelector("#mgrAddRepoForm");_.onsubmit=p=>{p.preventDefault();let b=a.querySelector("#mgrAddRepoSubmitBtn"),L=a.querySelector("#mgrRepoPath").value.trim(),C=a.querySelector("#mgrRepoName").value.trim(),N=a.querySelector("#mgrRepoBranch").value.trim(),j=a.querySelector("#mgrVcsKind")?.value||"Auto",P=a.querySelector("#mgrIsolationMode")?.value||"Auto",V=a.querySelector("#mgrCreateDir").checked,W=a.querySelector("#mgrInitGit").checked||V&&(j==="Auto"||j==="Git"),w=a.querySelector("#mgrInitCommit").checked;L&&(b.disabled=!0,b.textContent="处理中...",e.addOrCreateRepository({path:L,name:C||void 0,baseBranch:N||void 0,vcsKind:j,workspaceIsolationMode:P,createDirectory:V,initializeGit:W,createInitialCommit:w,activate:!0}).then(async h=>{M(`已登记并切换到仓库：${h.repository.name}`),f(),await t.onRepositoryChanged()}).catch(h=>{M(`登记仓库失败：${h.message}`)}).finally(()=>{b.disabled=!1,b.textContent="+ 登记并切换"}))}}function D(){g();let k=m,y=c?.adapters||[],z=k?.defaultAdapter||"auto",_=k?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"",p=[`<option value="auto"${z==="auto"?" selected":""}>自动选择可用运行环境${_?`（当前生效：${s(_)}）`:""}</option>`,...y.map(W=>{let w=W.displayName||W.name;return`<option value="${s(W.name)}"${z===W.name?" selected":""}>${s(w)}（${W.isAvailable?"就绪":"未连"}）</option>`})].join(""),b=W=>[`<option value=""${!W||W==="auto"?" selected":""}>跟随默认执行环境${_?`（${s(_)}）`:""}</option>`,...y.map(w=>{let h=w.displayName||w.name;return`<option value="${s(w.name)}"${W.toLowerCase()===w.name.toLowerCase()?" selected":""}>${s(h)}（${w.isAvailable?"就绪":"未连"}）</option>`})].join(""),L=In.map(W=>{let h=k?.modelTiers?.[W.key]?.adapterName||"";return`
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
              <select id="ucTierAdapter_${W.key}">${b(h)}</select>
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
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${s(k?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${s(k?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ye("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${L}</div>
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
    `;let C=a.querySelector("#ucDefaultAdapter"),N=Et(a.querySelector("#ucDefaultModelHost"),{transport:e,boardState:c,adapterName:C.value,value:k?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});u.push(N);let j={};for(let W of In){let w=a.querySelector(`#ucTierAdapter_${W.key}`),h=a.querySelector(`#ucTierModelHost_${W.key}`),$=k?.modelTiers?.[W.key],F=w.value||C.value||"auto",v=Et(h,{transport:e,boardState:c,adapterName:F,value:$?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${W.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});u.push(v),j[W.key]={adapterSelect:w,modelSelector:v},w.onchange=()=>{let R=w.value||C.value||"auto",I=R==="auto"?k?.effectiveDefaultAdapter||c?.config?.defaultAdapter||"":R,q=c?.modelsByAdapter?.[I]||[],x=v.getValue(),U=!x||q.some(H=>H.modelId.toLowerCase()===x.toLowerCase());v.setState({adapterName:R,value:U?x:q[0]?.modelId||""})};let E=a.querySelector(`[data-clear-tier="${W.key}"]`);E&&(E.onclick=()=>{w.value="",v.setState({adapterName:C.value||"auto",value:""})})}C.onchange=()=>{N.setState({adapterName:C.value});for(let W of In){let w=j[W.key];w.adapterSelect.value||w.modelSelector.setState({adapterName:C.value||"auto"})}};let P=a.querySelector("#ucDefaultWorktreeRoot");ns(P,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let V=a.querySelector("#userConfigForm");V.onsubmit=W=>{W.preventDefault();let w=a.querySelector("#ucSaveBtn"),h=C.value,$=N.getValue(),F=a.querySelector("#ucDefaultWorktreeRoot").value.trim(),v=a.querySelector("#ucServerHost").value.trim(),E=Number(a.querySelector("#ucServerPort").value)||18490,R=a.querySelector("#ucUpdateFeedUrl").value,I={pro:{adapterName:j.pro.adapterSelect.value,model:j.pro.modelSelector.getValue()},flash:{adapterName:j.flash.adapterSelect.value,model:j.flash.modelSelector.getValue()},lite:{adapterName:j.lite.adapterSelect.value,model:j.lite.modelSelector.getValue()}};w.disabled=!0,e.updateUserConfig({defaultAdapter:h,defaultModel:$,modelTiers:I,defaultWorktreeRoot:F,serverHost:v,serverPort:E,updateFeedUrl:R.trim()}).then(async q=>{m=q,c&&(c.userConfig=q);let x=q.syncedTaskCount??0,U=x>0?`（已同步更新 ${x} 个未开始工单）`:"";M(`逐用户配置与模型档位已保存${U}`),await t.onUserConfigUpdated(),D()}).catch(q=>{M(`保存失败：${q.message}`)}).finally(()=>{w.disabled=!1})}}return{open(k,y="repos"){r=y,ze("repoManagerModal"),A(k)},close:f}}function ao(e,t,n,a){let i=document.getElementById("scheduleModal"),o=document.getElementById("scheduleList"),r=document.getElementById("scheduleForm"),c=document.getElementById("scheduleFormTitle"),d=document.getElementById("schName"),l=document.getElementById("schKind"),m=document.getElementById("schIntervalWrap"),u=document.getElementById("schCronWrap"),g=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),A=document.getElementById("schCronPreset"),B=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),D=document.getElementById("schTitleTemplate"),k=document.getElementById("schDesc"),y=document.getElementById("schPriority"),z=document.getElementById("schMode"),_=document.getElementById("schWorkflowWrap"),p=document.getElementById("schWorkflowId"),b=document.getElementById("schWorkflowMeta"),L=document.getElementById("schWorkflowInputsHost"),C=document.getElementById("schAutoMerge"),N=document.getElementById("schTierShortcutHost"),j=document.getElementById("schAdapter"),P=document.getElementById("schModelSelectorHost"),V=document.getElementById("schPreset"),W=document.getElementById("schTagPicker"),w=document.getElementById("schEnabled"),h=document.getElementById("schPublish"),$=null,F=null,v=new Set,E=null,R=[],I=[],q={},x=0,U=()=>{let Z=l.value==="Cron";m.classList.toggle("hidden",Z),u.classList.toggle("hidden",!Z)},H=async(Z,fe=!0)=>{try{let Y=z.value==="Workflow";if(_.classList.toggle("hidden",!Y),!Y){b.textContent="",L.classList.add("hidden"),L.innerHTML="";return}let ie=++x;q=fe?{...q,...Ct(L)}:{};let re=Z!==void 0?Z||"":p.value;re&&!Array.from(p.options).some(ne=>ne.value===re)&&(p.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(re)}">${s(re)}</option>`,p.value=re);try{R=await Kt(e,$?.activeRepositoryId)}catch{R=[]}if(ie!==x)return;p.innerHTML=zt(R,re),p.value=re;let de=R.find(ne=>ne.canonicalRef===re);if(b.textContent=de?[de.description,de.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!re){I=[],L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{I=await Gt(e,re)}catch{I=[]}if(ie!==x)return;L.innerHTML=an(I,q,!1,"sch")}catch{}},X=()=>{rn(N,$,{adapterName:j.value,model:E?.getValue()||""},{onSelectTier:(Z,fe)=>{if(j.value==="auto")ee("auto",Z);else if(fe.isConfigured){let Y=($?.adapters||[]).find(ie=>ie.name.toLowerCase()===fe.adapterName.toLowerCase());Y&&(j.value=Y.name),ee(j.value,fe.model)}else ee(j.value,Z),M(`${Z.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);X()},onOpenTierConfig:a})},ee=(Z,fe)=>{if(!$)return;let Y=Z==="auto",ie=Y?ft($):Z,re=$.modelsByAdapter?.[ie]||[],de=fe??(Y?"flash":$.config.defaultModel||re[0]?.modelId||"pro");E?E.setState({boardState:$,adapterName:Z,value:de,includeTierOptions:Y}):E=Et(P,{transport:e,boardState:$,adapterName:Z,value:de,allowEmpty:!1,includeTierOptions:Y,allowCustom:!0,onChange:()=>X()}),X()},O=(Z,fe,Y)=>{if(!$)return;let ie=ft($),re=$.adapters||[],de=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(ie)}）</option>`,...re.map(xe=>`<option value="${s(xe.name)}">${s(xe.displayName||xe.name)} (${xe.isAvailable?"就绪":"未连"})</option>`)];Z&&Z!=="auto"&&!re.some(xe=>xe.name===Z)&&de.push(`<option value="${s(Z)}">${s(Z)}</option>`),j.innerHTML=de.join("");let ne=Z||ie;j.value=ne,ee(ne,fe);let ve=[...new Set(["default",...$.config?.verifyPresets||[],"skip"])];V.innerHTML=ve.map(xe=>`<option value="${s(xe)}">${xe==="default"?"默认验证":xe==="skip"?"跳过验证":s(xe)}</option>`).join(""),V.value=Y||"default";let $e=qt($.snapshot?.tags||[]);if($e.length===0){W.innerHTML='<div class="empty-col">暂无标签</div>';return}W.innerHTML=$e.map(({tag:xe,depth:Ie})=>`
      <label class="picker-row" style="padding-left:${Ie*14+4}px;">
        <input type="checkbox" data-sch-tag="${xe.id}" ${v.has(xe.id)?"checked":""} />
        <span class="color-dot" style="background:${s(xe.color)};"></span>
        <span class="picker-text">${s(xe.name)}</span>
      </label>
    `).join(""),W.querySelectorAll("[data-sch-tag]").forEach(xe=>{xe.onchange=()=>{let Ie=Number(xe.dataset.schTag);xe.checked?v.add(Ie):v.delete(Ie)}})},G=()=>{F=null,v=new Set,c.textContent="新建定时任务",r.reset(),l.value="Interval",g.value="60",f.value="0 9 * * *",A.value="",B.value="",T.value="0",y.value="50",z.value="AutoImplement",p.innerHTML='<option value="">— 请选择工作流模板 —</option>',p.value="",I=[],q={},C.value=$?.config.autoMergeByDefault===!1?"false":"true",w.checked=!0,h.checked=!0,U(),H("",!1),O()},te=Z=>{if(F=Z.id,v=new Set(Z.tagIds||[]),c.textContent=`编辑定时任务 #${Z.id}：${Z.name}`,d.value=Z.name,l.value=Z.scheduleKind,g.value=String(Z.intervalMinutes||60),f.value=Z.cronExpression||"0 9 * * *",A.value="",B.value=Z.precheckCommand||"",T.value=String(typeof Z.precheckTimeoutSeconds=="number"&&Z.precheckTimeoutSeconds>=0?Z.precheckTimeoutSeconds:0),D.value=Z.taskTitleTemplate,k.value=Z.taskDescription||"",y.value=String(Z.priority),!Array.from(z.options).some(Y=>Y.value===Z.executionMode)&&Z.executionMode){let Y=document.createElement("option");Y.value=Z.executionMode,Y.textContent=Z.executionMode,Y.hidden=!0,z.appendChild(Y)}z.value=Z.executionMode||"AutoImplement";let fe=Z.workflowId||"";p.innerHTML=fe?`<option value="">— 请选择工作流模板 —</option><option value="${s(fe)}">${s(fe)}</option>`:'<option value="">— 请选择工作流模板 —</option>',p.value=fe,C.value=Z.autoMerge?"true":"false",w.checked=Z.enabled,h.checked=Z.publishImmediately,q=Z.workflowInputs?{...Z.workflowInputs}:{},U(),H(fe,!0),O(Z.adapterName,Z.model,Z.verifyPreset)},J=Z=>{if(Z.scheduleKind==="Cron")return`Cron: ${Z.cronExpression||"-"}`;let fe=Z.intervalMinutes;return fe%1440===0?`每 ${fe/1440} 天`:fe%60===0?`每 ${fe/60} 小时`:`每 ${fe} 分钟`},ue=Z=>{let fe=!!(Z.precheckCommand&&Z.precheckCommand.trim()),Y=Z.lastPrecheckOutcome&&Z.lastPrecheckOutcome!=="None";if(!fe&&!Y&&(Z.healthySkipCount||0)<=0)return"";let ie=qn(Z.lastPrecheckOutcome),re=Z.precheckTimeoutSeconds>0?`${Z.precheckTimeoutSeconds}s`:"不限时",de=Z.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(Ze(Z.lastPrecheckAtUtc))}</span>`:"",ne=fe?`<div class="schedule-precheck-cmd" title="${s(Z.precheckCommand)}">命令 (${re})：${s(Z.precheckCommand)}</div>`:"",ve=Z.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(Z.lastPrecheckSummary)}">${s(Z.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${ie.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${ie.tagClass}">${s(ie.label)}</span>
            <span class="tag">健康跳过 ${Z.healthySkipCount||0} 次</span>
          </span>
          ${de}
        </div>
        ${ne}
        ${ve}
      </div>
    `},he=()=>{if(!$)return;let Z=$.snapshot?.scheduledTasks||[];if(Z.length===0){o.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}o.innerHTML=Z.map(Y=>{let ie=Y.lastTaskStatus?yt[Y.lastTaskStatus]||Y.lastTaskStatus:"已移除",re=!!(Y.lastTaskId&&Y.lastTaskStatus&&!["Done","Cancelled"].includes(Y.lastTaskStatus)),de=!!(Y.precheckCommand&&Y.precheckCommand.trim()),ne=qn(Y.lastPrecheckOutcome),ve=Y.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${Y.lastTaskId}">上次工单 #${Y.lastTaskId} [${s(ie)}]</button>`:'<span class="task-id">尚未触发建单</span>',$e=ue(Y),xe=Y.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(Y.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${Y.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${Y.lastTaskId}">查看阻塞工单 #${Y.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${Y.id}">消除警告</button>
            </div>
          </div>
        `:"",Ie=de||Y.lastPrecheckOutcome&&Y.lastPrecheckOutcome!=="None"?`<span class="tag ${ne.tagClass}">${s(ne.label)}</span>`:"",Oe=de||(Y.healthySkipCount||0)>0?` · 健康跳过 ${Y.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${Y.hasOverlapWarning||Y.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(Y.name)}</strong>
              <span class="tag ${Y.enabled?"tag-hash":""}">${Y.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(J(Y))}</span>
              ${Y.executionMode==="Workflow"||Y.workflowId?`<span class="tag tag-wf">WF:${s(Vt(Y.workflowId)||"Workflow")}</span>`:""}
              ${Ie}
              ${!de&&re?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${Y.id} · 建单 ${Y.triggerCount} 次${Oe}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(Y.taskTitleTemplate)} · ${s(Y.model)} · P${Y.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${Y.enabled?s(Ze(Y.nextRunAtUtc)):"已停用"}</strong>
            ${Y.lastTriggeredAtUtc?` · 上次建单：${s(Ze(Y.lastTriggeredAtUtc))}`:""}
          </div>
          ${$e}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${ve}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${Y.id}" data-next-enabled="${Y.enabled?"false":"true"}">${Y.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${Y.id}">${de?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${Y.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${Y.id}">删除</button>
            </div>
          </div>
          ${xe}
        </div>
      `}).join("");let fe=new Map(Z.map(Y=>[Y.id,Y]));o.querySelectorAll("[data-jump-sch-task]").forEach(Y=>{Y.onclick=()=>{Fe("scheduleModal"),n(Number(Y.dataset.jumpSchTask))}}),o.querySelectorAll("[data-toggle-sch]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.toggleSch),re=Y.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(ie,re),M(re?"定时任务已启用":"定时任务已停用"),await t()}catch(de){M(`切换失败：${de.message}`)}})()}}),o.querySelectorAll("[data-trigger-sch]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.triggerSch),re=Y.textContent||"立即触发";Y.disabled=!0,Y.textContent="执行中…",(async()=>{try{let de=await e.triggerScheduleNow(ie);M(de.message||(de.created?"已触发创建工单":"检查完成")),await t()}catch(de){M(`触发失败：${de.message}`)}finally{Y.disabled=!1,Y.textContent=re}})()}}),o.querySelectorAll("[data-clear-sch-warn]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(ie),M("警告标识已消除"),await t()}catch(re){M(`消除失败：${re.message}`)}})()}}),o.querySelectorAll("[data-edit-sch]").forEach(Y=>{Y.onclick=()=>{let ie=fe.get(Number(Y.dataset.editSch));ie&&te(ie)}}),o.querySelectorAll("[data-del-sch]").forEach(Y=>{Y.onclick=()=>{let ie=Number(Y.dataset.delSch);(async()=>{try{await e.deleteSchedule(ie),M("定时任务已删除"),F===ie&&G(),await t()}catch(re){M(`删除失败：${re.message}`)}})()}})};l.onchange=U,z.onchange=()=>{H(void 0,!0)},p.onchange=()=>{q={},H(p.value,!1)},j.onchange=()=>{let Z=j.value,fe=E?.getValue()||"",Y=Z==="auto"?ft($):Z,ie=$?.modelsByAdapter?.[Y]||[],re=Z==="auto"||ie.some(de=>de.modelId.toLowerCase()===fe.toLowerCase());ee(Z,re?fe:ie[0]?.modelId||fe)},A.onchange=()=>{A.value&&(f.value=A.value)};let me=()=>{E?.destroy(),E=null,Fe("scheduleModal")};return Ye({id:"scheduleModal",onClose:me}),document.getElementById("closeScheduleModalBtn").onclick=me,document.getElementById("resetScheduleFormBtn").onclick=()=>G(),r.addEventListener("submit",Z=>{Z.preventDefault(),(async()=>{try{if(z.value==="Workflow"&&!p.value){M("选择工作流编排模式时请选择工作流模板");return}let fe;if(z.value==="Workflow"&&p.value){let ne={...q,...Ct(L)};for(let ve of I)if(ve.required&&!(ne[ve.name]??"").trim()){M(`请填写工作流必填参数：${ve.name}`);return}fe=on(ne)}let Y=B.value.trim(),ie=Number(T.value),re=Number.isFinite(ie)&&T.value.trim()!==""?Math.max(0,Math.round(ie)):0,de={name:d.value.trim(),enabled:w.checked,scheduleKind:l.value,intervalMinutes:Number(g.value)||60,cronExpression:l.value==="Cron"?f.value.trim():null,taskTitleTemplate:D.value.trim(),taskDescription:k.value.trim(),priority:Number(y.value)||50,executionMode:z.value,workflowId:z.value==="Workflow"?p.value:null,clearWorkflowId:F!==null&&z.value!=="Workflow",...z.value==="Workflow"&&fe?{workflowInputs:fe}:{},clearWorkflowInputs:F!==null&&(z.value!=="Workflow"||!fe),autoMerge:C.value==="true",adapterName:j.value,model:E?.getValue()||"pro",verifyPreset:V.value,tagIds:[...v],publishImmediately:h.checked,precheckCommand:Y||null,clearPrecheckCommand:F!==null&&!Y,precheckTimeoutSeconds:re};F!==null?(await e.updateSchedule(F,de),M("定时任务已更新")):(await e.createSchedule(de),M("定时任务已创建")),G(),await t()}catch(fe){M(`保存定时任务失败：${fe.message}`)}})()}),{open(Z){$=Z,G(),he(),ze("scheduleModal",{focusSelector:"#schName"})},refresh(Z){$=Z,i.classList.contains("hidden")||(E?.setState({boardState:Z}),X(),he())}}}function Ur(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",i=n.required?' <span style="color:var(--err);">*</span>':"",o=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${i} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${o}
      </label>
    `}).join("")}</div>`}function oo(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),i=document.getElementById("wfLocalRefreshBtn"),o=document.getElementById("wfLocalActiveOnly"),r=document.getElementById("wfLocalToggleLaunchBtn"),c=document.getElementById("wfLocalLaunchWrap"),d=document.getElementById("wfLocalLaunchForm"),l=document.getElementById("wfLocalLaunchWfId"),m=document.getElementById("wfLocalLaunchMeta"),u=document.getElementById("wfLocalLaunchInputsHost"),g=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),A=document.getElementById("wfLocalDetailHost"),B=[],T=null,D=null,k=new Map,y=new Map,z=new Map,_=new Map,p=[],b=[],L=0,C=null,N="graph",j=()=>{C&&(C.destroy(),C=null)},P=(R,I)=>`${R}:${I?.run?.currentExecutionId||I?.run?.currentStepId||""}`,V=R=>{let I=`${R}:`;for(let q of[...k.keys()])(q===R||q.startsWith(I))&&k.delete(q);for(let q of[...y.keys()])(q===R||q.startsWith(I))&&y.delete(q)},W=R=>{let I=R.filter(x=>!x.isTerminal).length,q=R.filter(x=>x.waitingApproval||x.status==="WaitingApproval").length;t.onCountsChanged?.(I,q)},w=async R=>{let I=++L,q=R!==void 0?R:l.value;try{p=await Kt(e,null)}catch{p=[]}if(I!==L)return;let x=p.filter(H=>(!H.kind||H.kind==="Workflow")&&!H.hasCommandVerify);l.innerHTML=zt(x,q,"— 选择可轻量运行的工作流 —"),l.value=q;let U=x.find(H=>H.canonicalRef===q);if(m.textContent=U?.description||"",!q){b=[],u.innerHTML="",u.classList.add("hidden");return}u.classList.remove("hidden"),u.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{b=await Gt(e,q)}catch{b=[]}I===L&&(u.innerHTML=Ur(b))},h=()=>{let R=o.checked?B.filter(I=>!I.isTerminal):B;if(R.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${o.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}f.innerHTML=R.map(I=>{let q=Os(I.status),x=T===I.runId,U=I.waitingApproval||I.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${x?"is-selected":""}${U?" is-approval-item":""}" data-local-run="${s(I.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(I.workflowName||Vt(I.workflowId))}</strong>
            <span class="tag ${q.cls}">${s(q.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(I.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${I.totalStepsExecuted}</span>
            ${I.currentStepId?`<span class="tag tag-plan">当前: ${s(I.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(Ze(I.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(I=>{I.onclick=()=>{let q=I.dataset.localRun;q&&F(q)}})},$=()=>{let R=document.getElementById("wfLocalApprovalNote");if(R&&T&&z.set(T,R.value),!D?.run){A.dataset.wfLocalSig!=="__empty__"&&(j(),A.dataset.wfLocalSig="__empty__",A.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:I,currentPrompt:q}=D,x=Array.isArray(D.executions)?D.executions:[],U=I.waitingApproval||I.status==="WaitingApproval",H=P(I.runId,D),X=D.pendingApproval||k.get(H)||null,ee=y.get(H),O=_.get(I.workflowId),G=Os(I.status),te=D.maxTotalSteps||O?.preview?.maxTotalSteps||50,J=JSON.stringify({runId:I.runId,status:I.status,isTerminal:I.isTerminal,waitingApproval:U,currentStepId:I.currentStepId,currentExecutionId:I.currentExecutionId,totalStepsExecuted:I.totalStepsExecuted,maxSteps:te,lastError:I.lastError,outcomeSummary:I.outcomeSummary,execLen:x.length,lastExecStatus:x[x.length-1]?.status,lastExecEnded:x[x.length-1]?.endedAtUtc,loopDomains:I.loopDomainIterations,hasPreview:!!O?.preview?.nodes?.length,approvalStep:X?.stepId,approvalNonce:X?.approvalNonce||"",requireNoteOnReject:!!X?.requireNoteOnReject,approvalErr:ee,promptStep:q?.stepId,promptText:q?.fullPrompt||q?.prompt||"",viewMode:N});if(A.dataset.wfLocalSig===J)return;j(),A.dataset.wfLocalSig=J;let ue="";if(U){let ne=X?.approvalNonce||"",ve=X?.prompt||q?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",$e=z.get(I.runId)||"";ue=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(X?.stepId||I.currentStepId||"approval")})</span>
            ${X?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(ve)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${X?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s($e)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${ne?"审批凭证 (approvalNonce) 已就绪":ee?`获取审批凭证失败：${s(ee)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${ne?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${ne?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${ne?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let he=new Map(x.map(ne=>[ne.stepId,ne])),me=O?.preview?.nodes?.length?O.preview.nodes.map(ne=>({id:ne.id,label:ne.label||ne.id,kind:ne.kind})):x.reduce((ne,ve)=>(ne.some($e=>$e.id===ve.stepId)||ne.push({id:ve.stepId,label:ve.stepId,kind:ve.stepKind}),ne),[]),Z=me.length>0?`<div class="wf-progress-strip">${me.map((ne,ve)=>{let $e=he.get(ne.id),xe=I.currentStepId===ne.id,Ie=$e?.status||"Pending";xe&&U?Ie="WaitingApproval":xe&&I.status==="Running"&&(!$e||$e.status==="Pending")&&(Ie="Running");let Oe=qs(Ie),je=$e&&($e.globalAttempt>1||$e.loopIteration>0)?`<span class="wf-step-iter">#${$e.globalAttempt}${$e.loopIteration>0?`/L${$e.loopIteration}`:""}</span>`:"";return`
            ${ve>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Oe.cls}${xe?" is-current":""}">
              <span>${Oe.icon}</span>
              <span class="wf-step-name">${s(ne.label)}</span>
              <span class="wf-step-kind">${s(ne.kind)}</span>
              ${je}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',Y=Object.entries(I.loopDomainIterations||{}).map(([ne,ve])=>`<span class="tag tag-wf">🔁 ${s(ne)}: ${ve}</span>`).join(" "),ie=x.slice(-15).reverse().map(ne=>{let ve=qs(ne.status),$e=ne.error||ne.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${ve.cls}">${ve.icon} ${s(ne.stepId)}</span>
          <span class="tag">${s(ne.stepKind)}</span>
          <span class="tag">${ne.loopIteration>0?`循环#${ne.loopIteration}`:`第${ne.globalAttempt}次`}</span>
          ${ne.verdict?`<span class="tag">结论:${s(ne.verdict)}</span>`:""}
          ${ne.nextStepId?`<span class="tag">→ ${s(ne.nextStepId)}</span>`:""}
          ${$e?`<div class="wf-exec-note">${s($e)}</div>`:""}
        </div>
      `}).join(""),re=!!O?.preview?.nodes?.length,de=re&&N==="graph";if(A.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(I.workflowName||I.workflowId)}</strong>
            <span class="tag ${G.cls}">${s(G.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${s(I.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${s(I.workflowId)}</code> · 步数 ${I.totalStepsExecuted}/${te}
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
      ${ue}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${Y||'<span class="text-faint">无循环迭代</span>'}</div>
            ${re?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${de?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${de?'<div id="wfLocalGraphHost"></div>':Z}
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
          <h3>执行历史 (${x.length})</h3>
        </div>
        <div class="wf-exec-list">${ie||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{N=N==="graph"?"strip":"graph",delete A.dataset.wfLocalSig,$()}),de&&O?.preview){let ne=document.getElementById("wfLocalGraphHost");ne&&(C=Cn(ne,{mode:"runtime",direction:"LR",readOnly:!0}),C.render(fn(O.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:I,executions:x,currentPrompt:q,isApprovalWait:U}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{bt(I.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{E(),t.onOpenLibrary?.(I.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await tt(`确定取消轻量流程 ${I.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(I.runId,"用户在轻量流程面板取消运行"),M(`已取消 ${I.runId}`),await v(I.runId)}catch(ve){M(`取消失败：${ve.message}`)}})()}),U){let ne=document.getElementById("wfLocalApprovalNote");ne&&(ne.oninput=()=>z.set(I.runId,ne.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{V(I.runId),delete A.dataset.wfLocalSig,F(I.runId)});let ve=async $e=>{try{let xe=D?.pendingApproval||k.get(P(I.runId,D)),Ie=xe?.approvalNonce;if(!Ie){M("尚未获取到审批凭证 (approvalNonce)");return}let Oe=document.getElementById("wfLocalApprovalNote"),je=Oe?.value.trim()||void 0;if(!$e&&xe?.requireNoteOnReject&&!je){M("该审批步骤要求驳回时必须填写原因说明"),Oe?.focus();return}await e.resolveWorkflowApproval(I.runId,{approved:$e,approvalNonce:Ie,note:je}),z.delete(I.runId),V(I.runId),delete A.dataset.wfLocalSig,M($e?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await v(I.runId)}catch(xe){M(`审批失败：${xe.message}`),V(I.runId),delete A.dataset.wfLocalSig,await F(I.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{ve(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{ve(!1)})}},F=async R=>{try{T=R,h();let I=await e.getWorkflowRun(R);if(T!==R)return;if(!I?.run)throw new Error("工作流运行详情数据不完整");D=I;let q=I.run.waitingApproval||I.run.status==="WaitingApproval",x=P(R,I);if(!q)V(R);else if(I.pendingApproval?.approvalNonce)k.set(x,I.pendingApproval),y.delete(x);else if(!k.get(x)?.approvalNonce)try{let U=await e.getWorkflowApproval(R);T===R&&(k.set(x,U),y.delete(x))}catch(U){y.set(x,U.message)}if(I.run.workflowId&&!_.has(I.run.workflowId))try{let U=await e.validateWorkflow(I.run.workflowId);_.set(I.run.workflowId,U)}catch{}T===R&&$()}catch(I){j(),delete A.dataset.wfLocalSig,A.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(I.message)}</div>`}},v=async R=>{try{B=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],W(B),h();let q=R||(T&&B.some(x=>x.runId===T)?T:null)||B.find(x=>!x.isTerminal)?.runId||B[0]?.runId||null;q?await F(q):(T=null,D=null,$())}catch(I){f.innerHTML=`<div class="banner banner-err">${s(I.message)}</div>`}},E=()=>{j(),Fe("sessionLocalModal")};return Ye({id:"sessionLocalModal",onClose:E}),a.onclick=E,i.onclick=()=>{v()},o.onchange=h,r.onclick=()=>{let R=c.classList.contains("hidden");c.classList.toggle("hidden",!R),R&&w()},l.onchange=()=>{w(l.value)},d.addEventListener("submit",R=>{R.preventDefault(),(async()=>{let I=l.value;if(!I){M("请选择要启动的工作流模板");return}let q=Ct(u);for(let x of b)if(x.required&&!(q[x.name]??"").trim()){M(`请填写必填参数：${x.name}`);return}g.disabled=!0,g.textContent="启动中…";try{let U=(await e.startSessionLocalWorkflow({workflowId:I,inputs:Object.keys(q).length>0?q:void 0})).run?.runId;c.classList.add("hidden"),M(U?`已启动轻量流程 ${U}`:"已启动轻量流程"),await v(U)}catch(x){M(`启动失败：${x.message}`)}finally{g.disabled=!1,g.textContent="启动 wfl_* 运行"}})()}),{async open(R){ze("sessionLocalModal");try{R?(c.classList.remove("hidden"),await w(R)):c.classList.add("hidden"),await v()}catch(I){M(`打开轻量流程面板失败：${I.message}`)}},async refreshBadge(){try{let R=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});W(Array.isArray(R?.runs)?R.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await v()}catch{}},resetCaches(){j(),_.clear(),k.clear(),y.clear(),z.clear(),T=null,D=null,B=[],delete A.dataset.wfLocalSig},close:E}}var _r=600,jr=18e4,yn=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Vr=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function wt(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function Ms(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function zr(e){return e==null||!Number.isFinite(e)||e<=0?"":`${Ms(e)}/s`}function Kr(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=Ms(e.downloadedBytes),i=e.totalBytes?` / ${Ms(e.totalBytes)}`:"",o=zr(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${i}${o?` (${o})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function ro(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),i=null,o=!1,r=!1,c=!1,d=!1,l=!1,m=null,u=!1,g=null,f=null,A=!1,B=null,T=null,D,k=!1,y=!1,z=(v,E)=>{if(!v)return!1;if(E!==null&&v.finishedAtUtc){let R=Date.parse(v.finishedAtUtc);if(Number.isFinite(R)&&R<E-5e3)return!1}return!0},_=()=>{Fe("updateModal")};Ye({id:"updateModal",onClose:_}),a.onclick=_;let p=(v,E)=>{A===v&&!E||(A=v,v&&B===null?B=Date.now():v||(B=null),t.onReconnectingChange(v,E))},b=()=>{D!==void 0&&(window.clearTimeout(D),D=void 0)},L=()=>{b(),D=window.setTimeout(()=>{j()},_r)},C=v=>{i=v,m=null,t.onStatusLoaded?.(v)},N=v=>{let E=f,R=z(v.lastResult,E)?v.lastResult:null,I=R?v:{...v,lastResult:null};if(b(),u=!1,g=null,f=null,T=null,p(!1),C(I),F(),R&&(R.rolledBack||!R.succeeded)){let x=R.message||(R.rolledBack?`更新失败并已自动回滚至 ${wt(R.fromVersion)}`:`更新未成功（${wt(R.fromVersion)} → ${wt(R.toVersion)}）`);M(x,{isError:!0,durationMs:12e3});return}let q=wt(R?.toVersion||I.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),M(`已热更新至 ${q}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(I),M(`已更新至 ${q}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function j(){if(!k){k=!0;try{let v=await e.getUpdateStatus();if(u&&g&&v.bootId&&v.bootId!==g){N(v);return}if(C(v),v.state==="Switching"){u=!0,g||(g=v.bootId),f===null&&(f=Date.now()),p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),F(),L();return}if(yn.has(v.state)){F(),L();return}b();let E=u;u=!1,g=null,f=null,p(!1),F(),E&&v.state==="Failed"&&v.errorMessage&&M(`更新失败：${v.errorMessage}`,{isError:!0})}catch{if(u||A||i?.state==="Switching"){if(A||p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(B?Date.now()-B:0)>=jr){b(),u=!1,p(!1),T="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",F(),M(T,{isError:!0});return}F(),L()}else b()}finally{k=!1}}}function P(){b(),L()}async function V(){o=!0,m=null,Ot("updateModal")&&F();try{let v=await e.getUpdateStatus();return C(v),yn.has(v.state)&&(v.state!=="Checking"&&(u=!0,g||(g=v.bootId),f===null&&(f=Date.now())),v.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),P()),v}catch(v){return m=v.message||"读取更新状态失败",null}finally{o=!1,Ot("updateModal")&&F()}}async function W(){if(!(r||u||A)){r=!0,T=null,m=null,F();try{let v=await e.checkForUpdates();C(v),v.state==="Failed"&&v.errorMessage?M(`检查更新失败：${v.errorMessage}`,{isError:!0}):v.lastCheck&&(v.lastCheck.hasUpdate?M(`发现新版本 ${wt(v.lastCheck.latestVersion)}`):M("当前已是最新版本"))}catch(v){let E=v.message||"检查更新失败";m=E,M(`检查更新失败：${E}`,{isError:!0})}finally{r=!1,F()}}}async function w(){if(!i||!i.lastCheck?.canApply||u||A)return;let v=i.activeMergeCount>0||i.activeTestCount>0;if(!(l&&v&&!await tt(`当前仍有 ${i.activeMergeCount} 个在途合并与 ${i.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){g=i.bootId,u=!0,f=Date.now(),T=null,m=null,F();try{let E=await e.applyUpdate(l);if(C(E),E.bootId&&g&&E.bootId!==g){N(E);return}E.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),yn.has(E.state)?(F(),P()):(u=!1,g=null,f=null,F(),E.state==="Failed"&&E.errorMessage&&M(`启动热更新失败：${E.errorMessage}`,{isError:!0}))}catch(E){let R=E.message||"触发更新失败";u=!1,g=null,f=null,m=R,F(),M(`触发更新失败：${R}`,{isError:!0})}}}async function h(){if(!c){c=!0,F();try{let v=await e.cancelUpdate();C(v),yn.has(v.state)||(b(),u=!1,g=null,f=null,p(!1)),M("已请求取消更新")}catch(v){M(`取消更新失败：${v.message}`,{isError:!0})}finally{c=!1,F()}}}async function $(){if(!d){d=!0,F();try{let v=await e.dismissUpdateResult();C(v)}catch(v){M(`关闭更新结果提示失败：${v.message}`,{isError:!0})}finally{d=!1,F()}}}function F(){if(!Ot("updateModal"))return;if(o&&!i){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!i){n.innerHTML=`
        <div class="banner banner-err">${s(m||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let ne=n.querySelector("#updateRetryLoadBtn");ne&&(ne.onclick=()=>{V()});return}let v=i,E=v.installMode==="ReleaseBundle",R=E?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',I=jt(v.currentCommit),q=r||A||yn.has(v.state),x=A||yn.has(v.state),U=!A&&Vr.has(v.state),H=E?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(v.effectiveFeedUrl||v.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${q?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(v.gitBranch||"未知分支")}${v.gitUpstream?` → ${s(v.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,X="";if(v.lastResult){let ne=v.lastResult,$e=ne.rolledBack||!ne.succeeded?"banner-err":"banner-ok",xe=ne.rolledBack?`上次更新失败，已自动回滚至 ${wt(ne.fromVersion)}`:ne.succeeded?`已成功更新：${wt(ne.fromVersion)} → ${wt(ne.toVersion)}`:`上次更新未成功（${wt(ne.fromVersion)} → ${wt(ne.toVersion)}）`;X=`
        <div class="banner ${$e} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(xe)}</strong></div>
            ${ne.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(ne.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(Ze(ne.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${d?"disabled":""}>知道了</button>
        </div>
      `}let ee=T||m||(v.state==="Failed"?v.errorMessage:null),O=ee?`<div class="banner banner-err">${s(ee)}</div>`:"",G="";if(x){let ne=Kr(v,A),ve=ne.percent!==null?`${Math.max(2,Math.min(100,ne.percent))}%`:"100%",$e=A||v.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",xe=A||v.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",Ie=A||v.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${v.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";G=`
        <div class="${xe}">
          <div class="test-progress-head">
            <span><strong>${s(ne.title)}</strong></span>
            <span class="test-progress-meta">${s(ne.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${$e}" style="width:${ve};"></span>
          </div>
          ${Ie}
          ${U?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${c?"disabled":""}>${c?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let te="",J=v.lastCheck;if(J&&!A&&v.state!=="Switching")if(!J.hasUpdate)te=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(wt(J.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(Ze(J.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let ne=[];J.assetSizeBytes&&ne.push(`<span class="tag">包体积 ${s(Ms(J.assetSizeBytes))}</span>`),J.latestCommit&&ne.push(`<span class="tag mono">${s(jt(J.latestCommit))}</span>`),!E&&J.behindCount>0&&ne.push(`<span class="tag tag-hash">落后 ${J.behindCount} 提交</span>`),!E&&J.aheadCount>0&&ne.push(`<span class="tag tag-warn">领先 ${J.aheadCount} 提交</span>`),!E&&J.dirtyFileCount>0&&ne.push(`<span class="tag tag-warn">未提交改动 ${J.dirtyFileCount} 项</span>`),J.publishedAtUtc&&ne.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(Ze(J.publishedAtUtc))}</span>`);let ve=v.activeMergeCount>0||v.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${v.activeMergeCount}</strong> 个在途合并、<strong>${v.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",$e=J.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(J.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,xe=J.canApply&&!x?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${l?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";te=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(Ze(J.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(wt(J.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(wt(J.latestVersion))}</strong>
              ${ne.join("")}
            </div>
            ${J.releaseNotes?`<pre class="update-notes-pre">${s(J.releaseNotes)}</pre>`:""}
            ${ve}
            ${$e}
            ${xe}
          </div>
        `}else!J&&!x&&(te=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let ue=!!(J?.hasUpdate&&J?.canApply&&!q),he=!!J?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(wt(v.currentVersion))}</span>
            ${I?`<span class="tag mono" title="${s(v.currentCommit)}">${s(I)}</span>`:""}
            ${R}
          </div>
          ${v.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(Ze(v.builtAtUtc))}</span>`:""}
        </div>
        ${v.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(v.installDirectory)}</div>`:""}
        ${H}
      </div>

      ${X}
      ${O}
      ${G}
      ${te}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${q?"disabled":""}>
          ${ye("refresh",13)}<span>${r?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${he?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${ue?"":"disabled"}>
              ${ye("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let me=n.querySelector("#updateEditFeedBtn");me&&(me.onclick=()=>{_(),t.onOpenUpdateFeedSettings()});let Z=n.querySelector("#updateDismissResultBtn");Z&&(Z.onclick=()=>{$()});let fe=n.querySelector("#updateCancelBtn");fe&&(fe.onclick=()=>{h()});let Y=n.querySelector("#updateForceDuringMergeCb");Y&&(Y.onchange=()=>{l=Y.checked});let ie=n.querySelector("#updateCheckBtn");ie&&(ie.onclick=()=>{W()});let re=n.querySelector("#updateApplyBtn");re&&(re.onclick=()=>{w()});let de=n.querySelector("#updateCloseFootBtn");de&&(de.onclick=_)}return{open(){ze("updateModal"),F(),V()},close:_,async loadInitialStatus(){try{let v=await e.getUpdateStatus();if(C(v),yn.has(v.state)&&(v.state!=="Checking"&&(u=!0,g=v.bootId,f===null&&(f=Date.now())),v.state==="Switching"&&p(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),P()),!y&&v.lastResult){y=!0;let E=v.lastResult;E.rolledBack?M(`上次更新失败，已自动回滚至 ${wt(E.fromVersion)}${E.message?`：${E.message}`:""}`,{isError:!0,durationMs:12e3}):E.succeeded?M(`已成功热更新至 ${wt(E.toVersion)}`,{durationMs:6e3}):M(`上次更新未完成：${E.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return v}catch{return null}}}}var Gr=600,io=6e4;function Qr(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let i=Math.floor(a/60),o=a%60;if(i<24)return o>0?`${i} 小时 ${o} 分钟`:`${i} 小时`;let r=Math.floor(i/24),c=i%24;return c>0?`${r} 天 ${c} 小时`:`${r} 天`}function lo(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),i=null,o=!1,r=null,c=null,d="normal",l=null,m=null,u=null,g,f=!1,A=()=>{Fe("systemModal")};Ye({id:"systemModal",onClose:A}),a.onclick=A;let B=()=>{g!==void 0&&(window.clearTimeout(g),g=void 0)},T=(C,N)=>{d=C,t.onLifecycleModeChange(C,N)},D=()=>{B(),g=window.setTimeout(()=>{k()},Gr)};async function k(){if(!(f||d!=="restarting")){f=!0;try{let C=await e.getSystemStatus();if(l&&C.bootId&&C.bootId!==l){B(),i=C,r=null,u=null,l=null,m=null,c=null,T("normal"),e.resumeAutoSync(),Ot("systemModal")&&L(),M(`AgentBoard 已重启完成（PID ${C.pid}）`),await t.onRestartCompleted();return}if((m?Date.now()-m:0)>=io){B(),u="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",T("normal"),Ot("systemModal")&&L(),M(u,{isError:!0});return}D()}catch{if((m?Date.now()-m:0)>=io){B(),u="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",T("normal"),Ot("systemModal")&&L(),M(u,{isError:!0});return}D()}finally{f=!1}}}async function y(){if(d!=="restarting"){o=!0,r=null,Ot("systemModal")&&L();try{i=await e.getSystemStatus(),r=null,u=null,d==="stopped"&&(T("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(C){r=C.message||"无法连接到 AgentBoard 服务"}finally{o=!1,Ot("systemModal")&&L()}}}function z(C){if(!C)return"";let N=[];return C.runningTaskCount>0&&N.push(`${C.runningTaskCount} 个进行中工单`),C.activeMergeCount>0&&N.push(`${C.activeMergeCount} 个在途合并`),C.activeTestCount>0&&N.push(`${C.activeTestCount} 个在途测试`),N.join("、")}async function _(){if(c||d==="restarting")return;let C=z(i),N=C?`当前仍有 ${C}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await tt(N,"重启 AgentBoard","确认重启",!1)){c="restart",r=null,u=null,l=i?.bootId||null,L();try{let P=await e.restartSystem();!l&&P.bootId&&(l=P.bootId),c=null,m=Date.now(),T("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),L(),D()}catch(P){c=null;let V=P.message||"发起重启失败";r=V,L(),M(`重启失败：${V}`,{isError:!0})}}}async function p(){if(c||d==="restarting")return;let C=z(i),N=C?`当前仍有 ${C}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await tt(N,"关闭 AgentBoard","确认关闭",!0)){c="shutdown",r=null,u=null,L();try{await e.shutdownSystem(),c=null,B(),e.stopAutoSync(),T("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),L(),M("已发送关闭指令，AgentBoard 服务正在停止")}catch(P){c=null;let V=P.message||"发起关闭失败";r=V,L(),M(`关闭失败：${V}`,{isError:!0})}}}async function b(){if(!o){o=!0,r=null,L();try{let C=await e.getSystemStatus();i=C,T("normal"),e.resumeAutoSync(),M(`已重新连接到 AgentBoard（PID ${C.pid}）`),await t.onRestartCompleted()}catch(C){r=C.message||"服务尚未启动，暂时无法连接",M("AgentBoard 服务尚未运行",{isError:!0})}finally{o=!1,Ot("systemModal")&&L()}}}function L(){let C=i,N=d==="restarting",j=d==="stopped",P=!!C?.isUpdating,V=N||j||P||c!==null,W=C?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(wt(C.version))}</span>
              <span class="tag">${C.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${C.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${C.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${s(C.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${s(Ze(C.startedAtUtc))}">${s(Qr(C.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${C.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${C.runningTaskCount} 工单 · ${C.activeMergeCount} 合并 · ${C.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `:o?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",w="";if(N)w=`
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
      `;else if(j)w=`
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
      `;else if(P)w=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let I=z(C);I&&(w=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(I)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let h=u||r,$=h?`<div class="banner banner-err">${s(h)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${W}
        ${w}
        ${$}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ye("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${V?"disabled":""}>
              ${ye("refresh",13)}<span>${c==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ye("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${V?"disabled":""}>
              ${ye("power",13)}<span>${c==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${j?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${o||N?"disabled":""}>
              ${ye("refresh",12)}<span>${o?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let F=n.querySelector("#systemRestartBtn");F&&(F.onclick=()=>{_()});let v=n.querySelector("#systemShutdownBtn");v&&(v.onclick=()=>{p()});let E=n.querySelector("#systemRefreshBtn");E&&(E.onclick=()=>{y()});let R=n.querySelector("#systemReconnectBtn");R&&(R.onclick=()=>{b()})}return{open(){ze("systemModal"),L(),d!=="restarting"&&d!=="stopped"&&y()},reconnect(){return b()},getMode(){return d}}}var bn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function co(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],i=n[2],o=n[3];return`#${a}${a}${i}${i}${o}${o}`.toLowerCase()}return t}function uo(e,t={}){let n=co(t.initialColor||bn[0]);e.innerHTML=`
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
        ${bn.map(d=>`
          <button type="button" class="color-preset-dot ${d.toLowerCase()===n?"is-active":""}" data-preset-color="${d}" style="background:${d};" title="${d}" aria-label="选择颜色 ${d}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),i=e.querySelector(".color-swatch-preview"),o=e.querySelector(".color-hex-input"),r=Array.from(e.querySelectorAll("[data-preset-color]")),c=(d,l)=>{n=co(d,n),a.value=n,o.value=n,i.style.background=n;for(let m of r)m.classList.toggle("is-active",(m.dataset.presetColor||"").toLowerCase()===n);l&&t.onChange?.(n)};a.addEventListener("input",()=>{c(a.value,!0)}),o.addEventListener("input",()=>{let d=o.value.trim();/^#[0-9a-fA-F]{6}$/.test(d)&&c(d,!0)}),o.addEventListener("blur",()=>{c(o.value,!0)});for(let d of r)d.onclick=()=>{c(d.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:d=>c(d,!1)}}function po(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),i=document.getElementById("tagForm"),o=document.getElementById("tagFormTitle"),r=document.getElementById("tagName"),c=document.getElementById("tagParent"),d=document.getElementById("tagColorPickerHost"),l=document.getElementById("tagDesc"),m=document.getElementById("tagDefaultModelHost"),u=document.getElementById("tagDefaultPreset"),g=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),A=document.getElementById("tagWorkflowMeta"),B=document.getElementById("tagWorkflowInputsHost"),T=document.getElementById("tagPromptHint"),D=document.getElementById("tagSortOrder"),k=document.getElementById("tagDeletePolicy"),y=uo(d,{initialColor:bn[0]}),z=null,_=null,p=null,b=[],L=[],C={},N=0,j=async($=!0,F)=>{try{let v=++N;C=$?{...C,...Ct(B)}:{};let E=F!==void 0?F||"":f.value;E&&!Array.from(f.options).some(I=>I.value===E)&&(f.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(E)}">${s(E)}</option>`,f.value=E);try{b=await Kt(e,z?.activeRepositoryId)}catch{b=[]}if(v!==N)return;f.innerHTML=zt(b,E,"（不指定 / 继承父级或默认）"),f.value=E;let R=b.find(I=>I.canonicalRef===E);if(A.textContent=R?[R.description,R.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!E){L=[],B.classList.add("hidden"),B.innerHTML="";return}B.classList.remove("hidden"),B.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{L=await Gt(e,E)}catch{L=[]}if(v!==N)return;B.innerHTML=an(L,C,!1,"tag")}catch{}},P=($,F="")=>{if(!z)return;let v=qt(z.snapshot?.tags||[]);c.innerHTML=['<option value="">（根级标签）</option>',...v.filter(I=>I.tag.id!==$).map(I=>`<option value="${I.tag.id}">${"　".repeat(I.depth)}${s(I.tag.name)}</option>`)].join("");let E=ft(z);p?p.setState({boardState:z,adapterName:E,value:F,includeTierOptions:!0}):p=Et(m,{transport:e,boardState:z,adapterName:E,value:F,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let R=[...new Set(["default",...z.config?.verifyPresets||[],"skip"])];u.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...R.map(I=>`<option value="${s(I)}">${I==="default"?"默认验证":I==="skip"?"跳过验证":s(I)}</option>`)].join("")},V=($=null)=>{_=null,o.textContent=$?`新建子标签（父标签 #${$}）`:"新建标签",i.reset(),y.setValue(bn[0]),D.value="0",g.value="",C={},f.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',f.value="",P(null,""),c.value=$?String($):"",j(!1,"")},W=$=>{_=$.id,o.textContent=`编辑标签 #${$.id}：${$.name}`,P($.id,$.defaultModel||""),r.value=$.name,c.value=$.parentId?String($.parentId):"",y.setValue($.color||bn[0]),l.value=$.description||"",u.value=$.defaultVerifyPreset||"",g.value=$.defaultRequireWalkthrough===!0?"true":$.defaultRequireWalkthrough===!1?"false":"",C=$.defaultWorkflowInputs?{...$.defaultWorkflowInputs}:{},T.value=$.promptHint||"",D.value=String($.sortOrder||0),j(!0,$.defaultWorkflowId||"")},w=()=>{if(!z)return;let $=z.snapshot?.tags||[],F=qt($);if(F.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=F.map(({tag:E,depth:R})=>`
      <div class="tag-tree-row" style="padding-left:${R*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(E.color)};"></span>
          <strong>${s(E.name)}</strong>
          ${E.defaultModel?`<span class="tag">${s(E.defaultModel)}</span>`:""}
          ${E.defaultVerifyPreset?`<span class="tag">${s(E.defaultVerifyPreset)}</span>`:""}
          ${E.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(Vt(E.defaultWorkflowId))}</span>`:""}
          ${E.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':E.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${E.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${E.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${E.id}">删</button>
        </div>
      </div>
    `).join("");let v=new Map((z.snapshot?.tags||[]).map(E=>[E.id,E]));a.querySelectorAll("[data-add-child]").forEach(E=>{E.onclick=()=>V(Number(E.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(E=>{E.onclick=()=>{let R=v.get(Number(E.dataset.editTag));R&&W(R)}}),a.querySelectorAll("[data-del-tag]").forEach(E=>{E.onclick=()=>{let R=Number(E.dataset.delTag);(async()=>{try{await e.deleteTag(R,k.value),M("标签已移除"),_===R&&V(),await t()}catch(I){M(`删除失败：${I.message}`)}})()}})},h=()=>{p?.destroy(),p=null,Fe("tagModal")};return Ye({id:"tagModal",onClose:h}),document.getElementById("closeTagModalBtn").onclick=h,document.getElementById("resetTagFormBtn").onclick=()=>V(),f.onchange=()=>{C={},j(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let $=await e.seedDefaultTags();M($.createdCount>0?`已补充导入 ${$.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch($){M(`导入默认标签失败：${$.message}`)}})()},i.addEventListener("submit",$=>{$.preventDefault(),(async()=>{try{let F=c.value?Number(c.value):null,v={name:r.value.trim(),color:y.getValue()||bn[0],description:l.value.trim(),sortOrder:Number(D.value)||0},E=p?.getValue()||"",R=f.value?on({...C,...Ct(B)}):void 0;_!==null?(F!==null?v.parentId=F:v.clearParentId=!0,E?v.defaultModel=E:v.clearDefaultModel=!0,u.value?v.defaultVerifyPreset=u.value:v.clearDefaultVerifyPreset=!0,g.value==="true"?v.defaultRequireWalkthrough=!0:g.value==="false"?v.defaultRequireWalkthrough=!1:v.clearDefaultRequireWalkthrough=!0,f.value?(v.defaultWorkflowId=f.value,R?v.defaultWorkflowInputs=R:v.clearDefaultWorkflowInputs=!0):(v.clearDefaultWorkflowId=!0,v.clearDefaultWorkflowInputs=!0),T.value.trim()?v.promptHint=T.value.trim():v.clearPromptHint=!0,await e.updateTag(_,v),M("标签已更新")):(F!==null&&(v.parentId=F),E&&(v.defaultModel=E),u.value&&(v.defaultVerifyPreset=u.value),g.value==="true"?v.defaultRequireWalkthrough=!0:g.value==="false"&&(v.defaultRequireWalkthrough=!1),f.value&&(v.defaultWorkflowId=f.value,R&&(v.defaultWorkflowInputs=R)),T.value.trim()&&(v.promptHint=T.value.trim()),await e.createTag(v),M("标签已创建")),V(),await t()}catch(F){M(`保存标签失败：${F.message}`)}})()}),{open($){z=$,V(),w(),ze("tagModal",{focusSelector:"#tagName"})},refresh($){z=$,n.classList.contains("hidden")||(p?.setState({boardState:$}),w())}}}function mo(e,t,n){let a=document.getElementById("taskModal"),i=document.getElementById("taskModalTitle"),o=document.getElementById("taskForm"),r=document.getElementById("inTitle"),c=document.getElementById("inDesc"),d=document.getElementById("inPriority"),l=document.getElementById("inMode"),m=document.getElementById("taskWorkflowLockNotice"),u=document.getElementById("taskWorkflowWrap"),g=document.getElementById("inWorkflowId"),f=document.getElementById("inWorkflowMeta"),A=document.getElementById("inWorkflowInputsHost"),B=document.getElementById("inAutoMerge"),T=document.getElementById("inParentTask"),D=document.getElementById("taskTierShortcutHost"),k=document.getElementById("inAdapter"),y=document.getElementById("inModelSelectorHost"),z=document.getElementById("inPreset"),_=document.getElementById("inRequireWalkthrough"),p=document.getElementById("publishFieldWrap"),b=document.getElementById("inPublish"),L=document.getElementById("tagPicker"),C=document.getElementById("depSearchInput"),N=document.getElementById("depShowDone"),j=document.getElementById("depSelectedChips"),P=document.getElementById("depPicker"),V=document.getElementById("submitTaskBtn"),W=document.getElementById("taskAddImgBtn"),w=document.getElementById("taskAddFileBtn"),h=document.getElementById("taskAttImageInput"),$=document.getElementById("taskAttFileInput"),F=document.getElementById("taskAttDropZone"),v=document.getElementById("taskAttEmptyHint"),E=document.getElementById("taskAttList"),R=null,I=null,q=new Set,x=new Set,U=[],H=new Set,X=0,ee=!1,O=!1,G=!1,te=!1,J=!1,ue=null,he=!0,me="",Z=null,fe=[],Y=[],ie={},re=0;_.onchange=()=>{G=!0};let de=()=>!!I?.workflowRunId,ne=async(be=!0,ce)=>{try{let Me=l.value==="Workflow",Ee=de();if(m.classList.toggle("hidden",!Ee),l.disabled=Ee,g.disabled=Ee,u.classList.toggle("hidden",!Me),!Me){f.textContent="",A.classList.add("hidden"),A.innerHTML="";return}let qe=++re;ie=be?{...ie,...Ct(A)}:{};let Be=ce!==void 0?ce||"":g.value||I?.workflowId||"";Be&&!Array.from(g.options).some(Pe=>Pe.value===Be)&&(g.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(Be)}">${s(Be)}</option>`,g.value=Be);try{fe=await Kt(e,R?.activeRepositoryId)}catch{fe=[]}if(qe!==re)return;g.innerHTML=zt(fe,Be),g.value=Be;let Se=fe.find(Pe=>Pe.canonicalRef===Be);if(f.textContent=Se?[Se.description,Se.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Be?"":"请选择要执行的工作流模板",!Be){Y=[],A.classList.add("hidden"),A.innerHTML="";return}A.classList.remove("hidden"),A.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{Y=await Gt(e,Be)}catch{Y=[]}if(qe!==re)return;A.innerHTML=an(Y,ie,Ee,"task")}catch{}},ve=()=>{rn(D,R,{adapterName:k.value,model:ue||Z?.getValue()||""},{onSelectTier:(ce,Me)=>{if(ee=!0,he=!1,ue=ce,Me.isConfigured){if(R?.adapters?.some(Ee=>Ee.name.toLowerCase()===Me.adapterName.toLowerCase())){let Ee=R.adapters.find(qe=>qe.name.toLowerCase()===Me.adapterName.toLowerCase()).name;k.value=Ee}je(k.value,Me.model)}else je(k.value,ce),M(`${ce.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);ve()},onOpenTierConfig:n?()=>{n()}:void 0});let be=D.querySelector(".tier-shortcut-bar");if(be&&R){let ce=ft(R),Me=R.config?.defaultModel||"pro",Ee=document.createElement("button");Ee.type="button",Ee.className=`btn btn-xs${he?" btn-primary":""}`,Ee.title=`跟随当前默认配置（${ce} / ${Me}），默认配置变更时未开始工单会自动同步`,Ee.textContent=he?"✓ 跟随默认":"跟随默认",Ee.onclick=()=>{ee=!0,he=!0,ue=null,k.value=ce,je(ce,Me)},be.appendChild(Ee)}},$e=()=>JSON.stringify({title:r.value,desc:c.value,priority:d.value,mode:l.value,workflowId:g.value,workflowInputs:l.value==="Workflow"?{...ie,...Ct(A)}:{},autoMerge:B.value,parent:T.value,adapter:k.value,model:Z?.getValue()||"",preset:z.value,walkthrough:_.checked,publish:b.checked,deps:[...q].sort((be,ce)=>be-ce),tags:[...x].sort((be,ce)=>be-ce),attIds:U.map(be=>be.id)}),xe=()=>a.classList.contains("hidden")?!1:X>0||H.size>0?!0:$e()!==me,Ie=()=>{v.classList.toggle("hidden",U.length>0||X>0);let be=X>0?`<span class="tag tag-wait">⏳ 正在上传 ${X} 个附件...</span>`:"";E.innerHTML=cs(U,e)+be,Pn(E,U,e,{onRemovePending:async ce=>{U=U.filter(Me=>Me.id!==ce.id),Ie(),H.has(ce.id)&&(H.delete(ce.id),await e.deleteAttachment(ce.id).catch(()=>{}))}})},Oe=async be=>{if(be.length!==0){X+=be.length,Ie();try{let ce=await Vn(be,e,{maxCount:50,currentCount:U.length});for(let Me of ce)U.push(Me),H.add(Me.id);ce.length>0&&M(`已添加 ${ce.length} 个附件`)}catch(ce){M(`上传附件失败：${ce.message}`)}finally{X=Math.max(0,X-be.length),Ie()}}};W.onclick=()=>{h.value="",h.click()},w.onclick=()=>{$.value="",$.click()},h.onchange=()=>{let be=h.files?Array.from(h.files):[];be.length>0&&Oe(be)},$.onchange=()=>{let be=$.files?Array.from($.files):[];be.length>0&&Oe(be)},ln(F,be=>{Oe(be)}),ln(c,be=>{Oe(be)}),c.addEventListener("paste",be=>{let ce=En(be.clipboardData);ce.length>0&&(be.preventDefault(),Oe(ce))});let je=(be,ce)=>{if(!R)return;let Me=R.modelsByAdapter?.[be]||[],Ee=ce||Me[0]?.modelId||"";Z?Z.setState({boardState:R,adapterName:be,value:Ee}):Z=Et(y,{transport:e,boardState:R,adapterName:be,value:Ee,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ee=!0,he=!1,ue=null,ve()}}),ve()},vt=()=>{if(!R)return;let be=qt(R.snapshot.tags||[]);if(be.length===0){L.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}L.innerHTML=be.map(({tag:ce,depth:Me})=>{let Ee=x.has(ce.id)?"checked":"",qe=[ce.defaultModel?`模型:${ce.defaultModel}`:"",ce.defaultVerifyPreset?`验证:${ce.defaultVerifyPreset}`:"",ce.defaultWorkflowId?`工作流:${ce.defaultWorkflowId}`:"",ce.defaultRequireWalkthrough===!0?"需WT":ce.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Me*14+4}px;">
          <input type="checkbox" value="${ce.id}" ${Ee} />
          <span class="color-dot" style="background:${s(ce.color)};"></span>
          <span>${s(ce.name)}</span>
          ${qe?`<span class="task-id">(${s(qe)})</span>`:""}
        </label>
      `}).join(""),L.querySelectorAll('input[type="checkbox"]').forEach(ce=>{ce.onchange=()=>{let Me=Number(ce.value);ce.checked?x.add(Me):x.delete(Me),!I&&R&&gt(R.snapshot?.tags||[])}})},gt=be=>{let ce=new Map(be.map(Se=>[Se.id,Se])),Me=null,Ee=null,qe=null,Ue=null,Be=null;for(let Se of x){let Pe=Se,dt=new Set;for(;Pe&&!dt.has(Pe);){dt.add(Pe);let Le=ce.get(Pe);if(!Le)break;!Me&&Le.defaultModel&&(Me=Le.defaultModel),!Ee&&Le.defaultVerifyPreset&&(Ee=Le.defaultVerifyPreset),!Ue&&Le.defaultWorkflowId?(Ue=Le.defaultWorkflowId,Le.defaultWorkflowInputs&&Object.keys(Le.defaultWorkflowInputs).length>0&&(Be={...Le.defaultWorkflowInputs})):!Be&&Le.defaultWorkflowInputs&&Object.keys(Le.defaultWorkflowInputs).length>0&&(Be={...Le.defaultWorkflowInputs}),qe===null&&typeof Le.defaultRequireWalkthrough=="boolean"&&(qe=Le.defaultRequireWalkthrough),Pe=Le.parentId}}if(!ee&&Me){let Se=mn(Me);if(Se&&R){he=!1,ue=Se;let Pe=_n(R,Se);if(Pe.isConfigured){let dt=(R.adapters||[]).find(Le=>Le.name.toLowerCase()===Pe.adapterName.toLowerCase());dt&&(k.value=dt.name),je(k.value,Pe.model)}else je(k.value,Me)}else he=!1,ue=null,je(k.value,Me)}else if(!ee&&!Me&&R){he=!0,ue=null;let Se=ft(R);k.value=Se,je(Se,R.config?.defaultModel||"pro")}if(!O&&Ee&&(z.value=Ee),!G){let Se=!!T.value;_.checked=Se?!1:qe!==null?qe:!!R?.config?.requireWalkthroughByDefault}!te&&!J&&(Ue?(l.value="Workflow",ie=Be?{...Be}:{},ne(!0,Ue)):l.value==="Workflow"&&(l.value="AutoImplement",g.value="",ie={},ne(!1,"")))},De=()=>{if(!R)return;let be=R.snapshot?.tasks||[],ce=new Map((R.snapshot?.tags||[]).map(Se=>[Se.id,Se])),Me=new Map(be.map(Se=>[Se.id,Se])),Ee=C.value.trim().toLowerCase(),qe=N.checked,Ue=I?.id??-1;q.size===0?j.innerHTML='<span class="task-id">未选择前置工单</span>':(j.innerHTML=[...q].map(Se=>{let Pe=Me.get(Se),dt=Pe?`#${Pe.id} ${Pe.title}`:`#${Se}`;return`<span class="chip">#${Se} ${s(Pe?Pe.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${Se}" title="${s(dt)}">×</button></span>`}).join(""),j.querySelectorAll("[data-remove-dep]").forEach(Se=>{Se.onclick=()=>{q.delete(Number(Se.dataset.removeDep)),De()}}));let Be=be.filter(Se=>!Se.isArchived&&Se.id!==Ue&&Se.status!=="Cancelled").filter(Se=>qe||Se.status!=="Done"||q.has(Se.id)).filter(Se=>{if(!Ee)return!0;let Pe=Ee.startsWith("#")?Ee.slice(1):Ee,dt=(Se.tagIds||[]).map(Le=>ce.get(Le)?.name||"").join(" ").toLowerCase();return String(Se.id).includes(Pe)||Se.title.toLowerCase().includes(Ee)||(yt[Se.status]||Se.status).toLowerCase().includes(Ee)||dt.includes(Ee)}).sort((Se,Pe)=>{let dt=Se.status==="Done"?1:0,Le=Pe.status==="Done"?1:0;return dt!==Le?dt-Le:Pe.id-Se.id});P.innerHTML=Be.length>0?Be.slice(0,80).map(Se=>{let Pe=q.has(Se.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${Se.id}" ${Pe} />
              <span class="status-badge st-${s(Se.status)}">${s(yt[Se.status]||Se.status)}</span>
              <span class="task-key task-key-sm">#${Se.id}</span>
              <span class="picker-text">${s(Se.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',P.querySelectorAll('input[type="checkbox"]').forEach(Se=>{Se.onchange=()=>{let Pe=Number(Se.value);Se.checked?q.add(Pe):q.delete(Pe),De()}})};k.onchange=()=>{ee=!0,he=!1,ue=null;let be=k.value,ce=Z?.getValue()||"",Me=R?.modelsByAdapter?.[be]||[],Ee=Me.some(qe=>qe.modelId.toLowerCase()===ce.toLowerCase());je(be,Ee?ce:Me[0]?.modelId||ce)},z.onchange=()=>{O=!0},l.onchange=()=>{te=!0,ne(!0)},g.onchange=()=>{J=!0,ie={},ne(!1,g.value)},T.onchange=()=>{!I&&R&&gt(R.snapshot?.tags||[])},C.oninput=De,N.onchange=De;let Ft=(be,ce,Me,Ee,qe,Ue)=>{R=be,k.innerHTML=(be.adapters||[]).map(Pe=>`<option value="${s(Pe.name)}">${s(Pe.displayName||Pe.name)} (${Pe.isAvailable?"就绪":"未连"})</option>`).join(""),k.value=Ee;let Be=[...new Set(["default",...be.config?.verifyPresets||[],"skip"])];z.innerHTML=Be.map(Pe=>`<option value="${s(Pe)}">${Pe==="default"?"默认验证":Pe==="skip"?"跳过验证":s(Pe)}</option>`).join(""),z.value=Be.includes(Ue)?Ue:"default";let Se=(be.snapshot?.tasks||[]).filter(Pe=>!Pe.isArchived&&Pe.id!==ce&&Pe.status!=="Cancelled");T.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...Se.map(Pe=>`<option value="${Pe.id}">#${Pe.id} [${s(yt[Pe.status]||Pe.status)}] ${s(Pe.title)}</option>`)].join(""),T.value=Me?String(Me):"",je(Ee,qe),C.value="",N.checked=!1,vt(),De()},Ne=(be,ce=null,Me)=>{I=null,ee=!1,O=!1,G=!1,te=!1,J=!1,he=!0,ue=null,q=new Set,x=new Set,U=[],H=new Set,X=0,Y=[],ie={},i.textContent=ce?`派发子工单（父工单 #${ce}）`:"新建工单",V.textContent="创建工单",p.classList.remove("hidden"),o.reset(),d.value="50",l.value="AutoImplement",l.disabled=!1,g.disabled=!1,g.innerHTML='<option value="">— 请选择工作流模板 —</option>',g.value="",B.value=be.config.autoMergeByDefault?"true":"false",_.checked=ce?!1:!!be.config.requireWalkthroughByDefault,b.checked=!0,Ft(be,null,ce,ft(be),be.config.defaultModel||"pro","default"),ne(!1,""),Ie(),Me?.title&&(r.value=Me.title),Me?.description&&(c.value=Me.description),me=$e(),ze("taskModal",{focusSelector:"#inTitle"})},Ke=(be,ce,Me)=>{if(I=ce,ee=!1,O=!0,G=!0,te=!0,J=!!ce.workflowId,Y=[],ie=ce.workflowInputs?{...ce.workflowInputs}:{},he=ce.modelSource==="default",ue=ce.modelSource?.startsWith("tier:")?mn(ce.modelSource.slice(5)):null,q=new Set(ce.dependencyIds||[]),x=new Set(ce.tagIds||[]),U=Me?[...Me]:[],H=new Set,X=0,i.textContent=`编辑工单 #${ce.id}`,V.textContent="保存修改",p.classList.add("hidden"),r.value=ce.title,c.value=ce.description,d.value=String(ce.priority),!Array.from(l.options).some(Ue=>Ue.value===ce.executionMode)&&ce.executionMode){let Ue=document.createElement("option");Ue.value=ce.executionMode,Ue.textContent=ce.executionMode,Ue.hidden=!0,l.appendChild(Ue)}l.value=ce.executionMode||"AutoImplement";let qe=ce.workflowId||"";if(g.innerHTML=qe?`<option value="">— 请选择工作流模板 —</option><option value="${s(qe)}">${s(qe)}</option>`:'<option value="">— 请选择工作流模板 —</option>',g.value=qe,B.value=ce.autoMerge?"true":"false",_.checked=!!ce.requireWalkthrough,Ft(be,ce.id,ce.parentTaskId??null,ce.adapterName,ce.model,ce.verifyPreset),ne(!0,qe),Ie(),me=$e(),ze("taskModal",{focusSelector:"#inTitle"}),!Me){let Ue=ce.id;e.getTask(Ue).then(Be=>{if(I?.id===Ue&&Be?.detail?.attachments){let Se=U.filter(Pe=>H.has(Pe.id));U=[...Be.detail.attachments,...Se],Ie(),me=$e()}}).catch(()=>{})}},lt=()=>{let be=[...H];H.clear();for(let ce of be)e.deleteAttachment(ce).catch(()=>{})},Je=()=>{lt(),Z?.destroy(),Z=null,Fe("taskModal"),I=null,U=[]};return Ye({id:"taskModal",onClose:Je,hasUnsavedChanges:xe,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=Je,document.getElementById("cancelTaskModalBtn").onclick=Je,o.addEventListener("submit",be=>{be.preventDefault(),(async()=>{try{let ce=k.value,Me=Z?.getValue()||"",Ee=!!Z?.isCustomValue(),qe=!!Z?.shouldSaveCustom();if(!Me){M("请选择或输入有效的模型 ID");return}if(Ee&&qe&&await e.saveModel(ce,Me,Me,"开单时保存的自定义模型"),X>0){M("请等待附件上传完成后再提交");return}let Ue=T.value,Be=Ue?Number(Ue):void 0,Se=U.map(Q=>Q.id),Pe=de();if(l.value==="Workflow"&&!g.value&&!Pe){M("选择工作流编排模式时必须指定工作流模板");return}let dt;if(!Pe&&l.value==="Workflow"&&g.value){let Q={...ie,...Ct(A)};for(let oe of Y)if(oe.required&&!(Q[oe.name]??"").trim()){M(`请填写工作流必填参数：${oe.name}`);return}dt=on(Q)}let Le={title:r.value.trim(),description:c.value.trim(),priority:Number(d.value),executionMode:l.value,autoMerge:B.value==="true",requireWalkthrough:_.checked,verifyPreset:z.value,dependencyIds:[...q],tagIds:[...x],attachmentIds:Se};if(I)Pe?delete Le.executionMode:l.value==="Workflow"&&g.value?(Le.workflowId=g.value,dt?Le.workflowInputs=dt:I.workflowInputs&&Object.keys(I.workflowInputs).length>0&&(Le.clearWorkflowInputs=!0)):(I.workflowId&&(Le.clearWorkflowId=!0),I.workflowInputs&&Object.keys(I.workflowInputs).length>0&&(Le.clearWorkflowInputs=!0)),ee&&(he?Le.useDefaultModel=!0:ue?(Le.adapterName="auto",Le.model=ue):(Le.adapterName=ce,Le.model=Me)),Be?Le.parentTaskId=Be:Le.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(I.status)||delete Le.dependencyIds,await e.updateTask(I.id,Le),H.clear(),M(`工单 #${I.id} 已保存修改`);else{he||(ue?(Le.adapterName="auto",Le.model=ue):ee&&(Le.adapterName=ce,Le.model=Me)),Be&&(Le.parentTaskId=Be),l.value==="Workflow"&&g.value&&(Le.workflowId=g.value,dt&&(Le.workflowInputs=dt)),Le.publishImmediately=b.checked;let Q=await e.createTask(Le);H.clear(),M(`已创建工单 #${Q.id}`)}Je(),await t()}catch(ce){M(`操作失败：${ce.message}`)}})()}),{openCreate:Ne,openEdit:Ke,refresh:be=>{R=be,a.classList.contains("hidden")||(Z?.setState({boardState:be}),ve())},close:Je}}function fo(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),i=document.getElementById("profTabSlowBtn"),o=document.getElementById("profTabSmartBtn"),r=document.getElementById("profRefreshBtn"),c=document.getElementById("closeTestProfilerBtn"),d="radar",l=null,m=null,u=null,g="",f="",A=!1,B="Tools/Testing/SmartTest.json",T=!1,D=()=>{a.classList.toggle("active",d==="radar"),i.classList.toggle("active",d==="slow"),o.classList.toggle("active",d==="smart")},k=()=>{if(D(),T&&!l&&d!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}d==="radar"?y():d==="slow"?z():_()},y=()=>{if(!l){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let N=l.latestProfile,j=l.activeDiagnostics||[],P=l.recentRuns||[],V=(l.flakyTests||[]).filter(q=>q.flakyTransitions>0).length,W=N?`${Number(N.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(N.parallelismEfficiencyRatio??0)*100)}%)`:"-",w=N?ot(N.wallDurationMs):"-",h=N?`${N.totalCases} 项（${N.failedCases} 失败）`:"暂无明细",$=j.length>0?j.map(q=>`
            <div class="prof-diag-card ${q.severity==="Error"?"prof-diag-err":q.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(q.code)}</span>
                <strong>${s(q.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(q.message)}</div>
              ${q.suggestion?`<div class="prof-diag-sug">💡 ${s(q.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',F=Array.isArray(N?.stepProfiles)?N.stepProfiles:[],v=N&&F.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${N.taskId} · ${s(N.runId)}）</span></div>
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
              ${F.map(q=>`
                <tr class="${q.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${s(q.stepCommand)}">${q.isSerialBottleneck?"⚠ ":""}${s(q.shortLabel)}</td>
                  <td>${s(ot(q.wallDurationMs))}</td>
                  <td>${q.cumulativeCaseDurationMs>0?s(ot(q.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${q.allocatedCores} 核</td>
                  <td>${(q.effectiveParallelism??0)>0?`${Number(q.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${q.totalCases>0?`${q.totalCases}${q.failedCases>0?` (${q.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",E=Math.max(1,...P.map(q=>q.wallDurationMs)),R=P.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${P.length} 次）</span></div>
        <div class="prof-trend-list">
          ${P.slice().reverse().map(q=>{let x=Math.max(4,Math.round(q.wallDurationMs/E*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${q.taskId} · ${s(q.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${q.failedCases>0?"is-fail":""}" style="width:${x}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(ot(q.wallDurationMs))} · ${Number(q.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(w)}</div>
          <div class="prof-kpi-sub">${s(h)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(W)}</div>
          <div class="prof-kpi-sub">${N?`配额 ${N.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${j.length}</div>
          <div class="prof-kpi-sub">${l.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${V}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${$}</div>
      ${v}
      ${R}
    `;let I=document.getElementById("profCreateOptTaskBtn");I&&(I.onclick=()=>{let q=[];if(j.length>0){q.push("## 检测到的测试瓶颈告警");for(let x of j)q.push(`- [${x.code}] ${x.title}: ${x.message}${x.suggestion?`（建议：${x.suggestion}）`:""}`);q.push("")}if((l?.slowestSuites||[]).length>0){q.push("## Top 慢测试套件/类");for(let x of(l?.slowestSuites||[]).slice(0,8))q.push(`- ${x.suiteKey}: 中位 ${(x.medianDurationMs/1e3).toFixed(1)}s（占比 ${x.sharePercent}% / ${x.caseCount} 用例）`)}C(),t("优化高耗时测试套件与并行分片效率",q.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},z=()=>{let N=l?.slowestSuites||[],j=l?.latestProfile?.topSlowCases||[],P=l?.flakyTests||[],V=N.length>0?`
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
              ${N.map(h=>{let $=h.deltaVsBaselineMs?`${h.deltaVsBaselineMs>0?"+":""}${ot(h.deltaVsBaselineMs)}`:"-",F=(h.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(h.suiteKey)}</td>
                    <td>${s(ot(h.medianDurationMs))}</td>
                    <td>${s(ot(h.latestDurationMs))}</td>
                    <td ${F}>${s($)}</td>
                    <td>${h.caseCount}</td>
                    <td>${Number(h.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',W=j.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${j.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${j.map(h=>`
                <tr>
                  <td class="mono">${s(h.suiteKey)}</td>
                  <td class="mono">${s(h.caseName)}</td>
                  <td>${s(ot(h.durationMs))}</td>
                  <td>${s(h.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",w=P.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${P.map(h=>`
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
      ${V}
      ${W}
      ${w}
    `},_=()=>{let N=m?.configHealth||l?.configHealth,j=N?`${N.status}${N.hotReloaded?" · 已热重载":""}`:"未检测",P=m?.previewSteps||[],V=(u?.projectGraph?.length?u.projectGraph:m?.projectGraph)||[],W=u?JSON.stringify(u.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(j)}</strong>
          ${N?.preset?`<span class="tag">preset: ${s(N.preset)}</span>`:""}
          ${N?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${s(N?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${s(N?.externalSmartTestPath||"未独立外置")}
        </div>
        ${N?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${N.warnings.map(s).join("；")}</div>`:""}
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
          <input id="profForceFullCb" type="checkbox" ${A?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${P.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${P.length} 步${m?.detectedPreset?` · 识别生态 ${s(m.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${P.map(R=>`
                <tr>
                  <td>${R.index}</td>
                  <td>${s(R.shortLabel)}</td>
                  <td class="mono">${R.parallelBatchId?s(R.parallelBatchId):"串行"}${R.overrideMaxCpuCores?` · ${R.overrideMaxCpuCores}核(off=${R.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${s(R.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${V.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${V.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${V.slice(0,20).map(R=>{let I=Array.isArray(R.coveredTestIds)?R.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${s(R.name)}</strong></td>
                    <td>${R.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${s(R.directoryPrefix||R.relativePath)}</td>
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
        <pre class="log-file-pre mono" style="max-height:220px;">${s(W)}</pre>
      `:""}
    `;let w=document.getElementById("profPresetSelect");w.value=g,w.onchange=()=>{g=w.value};let h=document.getElementById("profChangedPathsInput");h.onchange=()=>{f=h.value};let $=document.getElementById("profForceFullCb");$.onchange=()=>{A=$.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{b()},document.getElementById("profGenerateDraftBtn").onclick=()=>{L(!1)};let F=document.getElementById("profWritePathInput");F&&(F.onchange=()=>{B=F.value.trim()||"Tools/Testing/SmartTest.json"});let v=document.getElementById("profCopyDraftBtn");v&&W&&(v.onclick=()=>{bt(W,"已复制推荐 SmartTest JSON")});let E=document.getElementById("profWriteDraftBtn");E&&(E.onclick=()=>{(async()=>{let R=(F?.value||B).trim()||"Tools/Testing/SmartTest.json";await tt(`确定将自动生成的推荐分片配置写入仓库文件 ${R} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await L(!0,R)})()})},p=async()=>{T=!0;try{k(),l=await e.getTestProfiler(15,15)}catch(N){M(`加载测试性能画像失败：${N.message}`)}finally{T=!1;try{k()}catch(N){M(`渲染测试性能画像失败：${N.message}`)}}},b=async()=>{try{let N=f.split(/[,;\n]/).map(j=>j.trim()).filter(Boolean);m=await e.previewSmartTest({preset:g||void 0,changedPaths:N.length>0?N:void 0,forceFull:A}),k()}catch(N){M(`预览智能分片失败：${N.message}`)}},L=async(N,j)=>{try{u=await e.generateSmartTest({preset:g||void 0,writeFile:N,outputPath:j||B}),N?(M(u.writtenFilePath?`已写入 ${u.writtenFilePath}`:"已写入推荐配置文件"),await b()):k()}catch(P){M(`生成推荐分片配置失败：${P.message}`)}},C=()=>{Fe("testProfilerModal")};return Ye({id:"testProfilerModal",onClose:C}),c.onclick=C,r.onclick=()=>{d==="smart"?b():p()},a.onclick=()=>{d="radar",k()},i.onclick=()=>{d="slow",k()},o.onclick=()=>{d="smart",k(),m||b()},{open:async()=>{d="radar",ze("testProfilerModal"),await p()},reset:()=>{l=null,m=null,u=null},close:C}}var vo="agentboard.theme",Gs=new Set,cn=Yr(),go=null,ho=!1;function Yr(){try{let e=window.localStorage.getItem(vo);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Jr(e){try{window.localStorage.setItem(vo,e)}catch{}}function yo(){return cn}function Ys(){return cn==="light"||cn==="dark"?cn:go||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Qs(){let e=Ys(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=cn,t.style.colorScheme=e;for(let n of Gs)n(e,cn);return e}function bo(){if(!ho&&(ho=!0,Qs(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{cn==="system"&&Qs()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function wo(e){return cn=e,Jr(e),Qs()}function ko(e){return Gs.add(e),()=>Gs.delete(e)}function Js(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var Xr=new Set(["Draft","Blocked","Queued"]),Zr=new Set(["Planning","Running","Waiting","MergeQueued"]),ei=new Set(["Done","Cancelled"]),$o=8,xt=null;function Hn(e){xt&&xt.container===e&&(e.removeEventListener("scroll",xt.onScroll),e.removeEventListener("click",xt.onClick),e.removeEventListener("keydown",xt.onKeyDown),xt.resizeObserver&&xt.resizeObserver.disconnect(),xt.scrollRafId!==null&&window.cancelAnimationFrame(xt.scrollRafId),xt.measureRafId!==null&&window.cancelAnimationFrame(xt.measureRafId),xt=null),delete e.dataset.vboardMounted}function Io(e,t){let n=xt;if(!n||n.container!==e)return;let a=n.items.findIndex(o=>o.kind==="section-head"&&o.section===t);if(a<0)return;let i=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:i,behavior:"smooth"})}function Eo(e,t,n,a){let{snapshot:i,mergeQueue:o}=t,r=Array.isArray(i?.tasks)?i.tasks:[],c=Array.isArray(i?.tags)?i.tags:[],d=new Map(c.map(E=>[E.id,E])),l=new Map;for(let E of i?.scheduledTasks||[])if(E.hasOverlapWarning&&E.lastTaskId){let R=l.get(E.lastTaskId)||[];R.push(E),l.set(E.lastTaskId,R)}let m=new Set(i?.staleSessionTaskIds||[]),u=i?.sessionActivities||{},g=i?.unreadMessageCounts||{},f=di(r,i?.subtaskProgressByTaskId),A=Sa(t.testQueue),B=Ta(o),T=o?.active??null,D=new Map(r.map(E=>[E.id,E])),k=i?.statusEnteredAtUtcByTaskId||{},y={boardState:t,taskById:D,tagById:d,blockingSchedulesByTaskId:l,staleSet:m,sessionActivities:u,unreadCounts:g,subtaskProgressMap:f,testRunByTaskMap:A,mergeEntryByTaskMap:B,activeMerge:T,statusEnteredAtByTask:k,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},z=E=>!E.isArchived&&(E.status==="Failed"||E.status==="PlanReady"||E.status==="Waiting"&&E.waitKind==="WorkflowApproval"),_=r.filter(z).sort((E,R)=>{let I=To(E,k),q=To(R,k);return I-q||E.id-R.id}),p=r.filter(E=>!E.isArchived&&!z(E)),b=xo(p),L=Mo(b),C=p.filter(E=>Xr.has(E.status)).length,N=p.filter(E=>Zr.has(E.status)).length,j=p.filter(E=>ei.has(E.status)).length,P=p.filter(E=>E.status==="Done").map(E=>E.id),V=r.filter(E=>!!E.isArchived),W=n.archivedSectionExpanded?V.length:i.archivedTaskCount??V.length,w=n.archivedSectionExpanded?xo(V,"desc"):[],h=Mo(w),$=ti(e,y,a),F=e.clientWidth||window.innerWidth||1024;$.lastContainerWidth>0&&Math.abs(F-$.lastContainerWidth)>12&&$.measuredHeights.clear(),$.lastContainerWidth=F,$.ctx=y,$.callbacks=a,$.mainParentIds=L,$.archivedParentIds=h,$.doneIds=P,$.sectionTaskIds={attention:_.map(E=>E.id),main:p.map(E=>E.id),archived:n.archivedSectionExpanded?V.map(E=>E.id):[]};let v=ni({attentionTasks:_,mainTasksCount:p.length,mainForest:b,mainParentIds:L,notStartedCount:C,inProgressCount:N,completedCount:j,doneIds:P,archivedCountDisplay:W,archivedForest:w,archivedParentIds:h,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:$.sectionTaskIds,containerWidth:F});$.orderedVisibleTaskIds=v.filter(E=>E.kind==="task-row").map(E=>E.task.id),$.items=v,Zs($),Is($,!0)}function ti(e,t,n){if(xt&&xt.container===e&&e.dataset.vboardMounted==="1")return xt;Hn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),i=e.querySelector(".vboard-window"),o={container:e,spacerEl:a,windowEl:i,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{o.scrollRafId===null&&(o.scrollRafId=window.requestAnimationFrame(()=>{o.scrollRafId=null,Is(o,!1)}))},onClick:r=>ri(r,o),onKeyDown:r=>ii(r,o)};return e.addEventListener("scroll",o.onScroll,{passive:!0}),e.addEventListener("click",o.onClick),e.addEventListener("keydown",o.onKeyDown),typeof ResizeObserver<"u"&&(o.resizeObserver=new ResizeObserver(()=>{let r=e.clientWidth||0;r>0&&Math.abs(r-o.lastContainerWidth)>12?(o.lastContainerWidth=r,o.measuredHeights.clear(),Zs(o),Is(o,!0)):Is(o,!1)}),o.resizeObserver.observe(e)),xt=o,o}function ni(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:i,mainParentIds:o,notStartedCount:r,inProgressCount:c,completedCount:d,doneIds:l,archivedCountDisplay:m,archivedForest:u,archivedParentIds:g,archivedExpanded:f,collapsedTaskIds:A,selectedTaskIds:B,sectionTaskIds:T,containerWidth:D}=e,k=p=>{let b=T[p]||[];if(b.length===0)return"";let L=b.filter(j=>B.has(j)).length,C=L>0&&L===b.length,N=L>0&&L<b.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${p}" title="${C?"取消全选本分区工单":`全选本分区全部 ${b.length} 条工单`}">
        <input type="checkbox" class="section-select-check${N?" is-partial":""}" data-section-select="${p}" ${C?"checked":""} />
      </label>
    `},y=n.filter(p=>p.status==="Failed").length,z=n.filter(p=>p.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${k("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${y>0?`<span class="tag tag-err">需介入 ${y}</span>`:""}
          ${z>0?`<span class="tag tag-warn">待审核 ${z}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ye("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((p,b)=>{t.push({kind:"task-row",key:`task:att:${p.id}`,section:"attention",task:p,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:b===n.length-1,estimatedHeight:Xs(p,D)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:i.length>0,isCollapsed:!1,html:`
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
    `});let _=So(i,A);if(_.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):_.forEach((p,b)=>{t.push({kind:"task-row",key:`task:main:${p.node.task.id}`,section:"main",task:p.node.task,depth:p.depth,hasChildren:p.hasChildren,isExpanded:p.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:p.node.parentInSameSection,isLastInSection:b===_.length-1,estimatedHeight:Xs(p.node.task,D)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&u.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?k("archived"):""}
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
    `}),f){let p=So(u,A);p.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):p.forEach((b,L)=>{t.push({kind:"task-row",key:`task:arch:${b.node.task.id}`,section:"archived",task:b.node.task,depth:b.depth,hasChildren:b.hasChildren,isExpanded:b.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:b.node.parentInSameSection,isLastInSection:L===p.length-1,estimatedHeight:Xs(b.node.task,D)})})}return t}function Xs(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Zs(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],i=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+i}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function si(e,t,n){if(n<=0)return 0;let a=0,i=n-1;for(;a<i;){let o=a+i+1>>1;e[o]<=t?a=o:i=o-1}return a}function Is(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),i=Math.max(200,e.container.clientHeight||window.innerHeight||640),o=a+i,r=si(e.offsets,a,n),c=r;for(;c<n-1&&e.offsets[c+1]<o;)c++;let d=Math.max(0,r-$o),l=Math.min(n-1,c+$o);if(!t&&d===e.lastRenderStart&&l===e.lastRenderEnd)return;e.lastRenderStart=d,e.lastRenderEnd=l;let m=[];for(let g=d;g<=l;g++)m.push(oi(e.items[g],e.ctx));let u=e.offsets[d]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(u)}px, 0)`,e.windowEl.innerHTML=m.join(""),vn(),ai(e,d)}function ai(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,i=!1;for(let c=0;c<n.length;c++){let d=n[c],l=d.dataset.vkey;if(!l)continue;let m=d.offsetHeight;if(m>0){let u=e.measuredHeights.get(l);(u===void 0||Math.abs(u-m)>=1)&&(e.measuredHeights.set(l,m),i=!0)}}if(!i)return;Zs(e);let o=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(o)}px, 0)`;let r=o-a;e.container.scrollTop>0&&Math.abs(r)>=1&&Math.abs(r)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+r))})}function oi(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let c=`vsec-${e.section}`,d=e.isSolo?"is-last-in-section":"",l=e.hasItems?"is-has-items":"is-empty",m=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${c} ${l} ${m} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let c=`vsec-${e.section}`,d=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${c} ${d}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let c=0;c<n;c++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let i=li(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),o=`vsec-${e.section}`,r=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${o} ${r}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${i}</div>
      </div>
    </div>
  `}function ri(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let B=a.dataset.sectionSelect,T=t.sectionTaskIds[B]||[];t.callbacks.onToggleSectionSelection(T,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let o=n.closest(".card-select-check");if(o){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(o.dataset.taskId),o.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let c=n.closest(".card-open-folder-btn");if(c){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(c.dataset.taskId));return}let d=n.closest("[data-toggle-tree]");if(d){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(d.dataset.toggleTree));return}let l=n.closest(".card-force-wake");if(l){e.stopPropagation(),t.callbacks.onForceWake(Number(l.dataset.taskId));return}let m=n.closest(".card-archive-btn");if(m){e.stopPropagation(),t.callbacks.onArchiveTask(Number(m.dataset.taskId),m.dataset.nextArchived==="true");return}let u=n.closest(".card-approve-btn");if(u){e.stopPropagation(),t.callbacks.onApprovePlan(Number(u.dataset.taskId));return}let g=n.closest(".card-retry-btn");if(g){e.stopPropagation(),t.callbacks.onRetryTask(Number(g.dataset.taskId));return}let f=n.closest(".card-start-now-btn");if(f){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(f.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let B=[...t.doneIds];if(B.length===0)return;(async()=>await tt(`确定将当前看板中全部 ${B.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(B))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let A=n.closest(".task-row-card");if(A&&A.dataset.taskId){let B=Number(A.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(B,!t.ctx.selectedTaskIds.has(B),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(B)}}function ii(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function So(e,t){let n=[],a=(i,o)=>{for(let r of i){let c=r.children.length>0,d=!t.has(r.task.id);n.push({node:r,depth:o,hasChildren:c,isExpanded:d}),c&&d&&a(r.children,o+1)}};return a(e,0),n}function To(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function xo(e,t="asc"){let n=new Map(e.map(m=>[m.id,m])),a=new Map,i=[];for(let m of e)if(m.parentTaskId&&n.has(m.parentTaskId)&&m.parentTaskId!==m.id){let u=a.get(m.parentTaskId)||[];u.push(m),a.set(m.parentTaskId,u)}else i.push(m);let o=t==="desc"?(m,u)=>u.id-m.id:(m,u)=>m.id-u.id;i.sort(o);for(let m of a.values())m.sort((u,g)=>u.id-g.id);let r=new Set,c=(m,u)=>{r.add(m.id);let g=a.get(m.id)||[],f=[];for(let A of g)r.has(A.id)||f.push(c(A,!0));return{task:m,children:f,parentInSameSection:u}},d=i.map(m=>c(m,!1)),l=e.filter(m=>!r.has(m.id)).sort(o);for(let m of l)r.has(m.id)||d.push(c(m,!1));return d}function Mo(e){let t=[],n=a=>{for(let i of a)i.children.length>0&&(t.push(i.task.id),n(i.children))};return n(e),t}function li(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),o=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",r=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],d=i&&(r==="WaitingVerify"||c?.kind==="WaitingTest"),l=i&&(o||d||r==="WaitingApproval"||e.status==="Running"&&!e.sessionId),m=l?!1:t.staleSet.has(e.id),u=l&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,g=t.unreadCounts[String(e.id)]||0,f=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,A=t.boardState.snapshot.mergeLockTaskId===e.id,B=t.testRunByTaskMap.get(e.id),T=`card-st-${e.status}`,D=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||o?"task-key-warn":"",k=a.length>0?"card-schedule-warn":"",y=e.isArchived?"card-is-archived":"",z=t.selectedTaskIds.has(e.id),_=z?"card-is-selected":"",p="";n.isTreeSection&&(n.hasChildren?p=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ye(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:p='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let b="";e.status==="Failed"&&e.lastError?b=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${s(e.lastError)}</div>`:e.status==="PlanReady"&&e.planSummary&&(b=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`);let L=[];if(n.showEnteredWait){let W=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,w=Math.max(0,(Date.now()-new Date(W).getTime())/1e3);L.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ye("clock",12)}
        <span data-live-since="${s(W)}" data-live-prefix="已等待 ">已等待 ${s(ut(w))}</span>
      </span>
    `)}if(e.status==="Waiting")if(o)L.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${ye("check",12)}
          <span>待人工审批</span>
        </span>
      `);else{let W=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(w=>`#${w}`).join(","):"信箱";L.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${ye("clock",12)}
          <span>等 ${s(W)} · ${s(ds(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let C=ps(t.subtaskProgressMap.get(e.id),"row");if(C&&L.push(C),e.status==="MergeQueued"){let W=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,w=t.mergeEntryByTaskMap.get(e.id),h=ms(W,w,B);h&&L.push(`<div class="row-progress-slot">${h}</div>`)}else{let W=Gn(B,e.status,!0);W&&L.push(`<div class="row-progress-slot">${W}</div>`)}let N=ui(u,m);N&&L.push(N);let j=[];e.parentTaskId&&!n.parentInSameSection&&j.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ye("arrow-up",10)}#${e.parentTaskId}</span>`),g>0&&j.push(`<span class="tag tag-msg">${ye("mail",11)}<span>${g}</span></span>`),f>0&&j.push(`<span class="tag" title="含 ${f} 个附件">${ye("paperclip",11)}<span>${f}</span></span>`),e.requireWalkthrough?j.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${ye("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ye("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&j.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${ye("file-text",11)}<span>WT</span></span>`),A&&j.push(`<span class="tag tag-warn">${ye("lock",11)}<span>合并锁</span></span>`);for(let W of a)j.push(`<span class="tag tag-err" title="${s(W.overlapWarningMessage||"")}">${ye("alert",11)}<span>阻塞:${s(W.name)}</span></span>`);if(e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&j.push('<span class="tag tag-plan">仅Plan</span>'),i){let W=Vt(e.workflowId)||"Workflow";j.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(W)}</span>`),d?j.push('<span class="tag tag-plan">Verify步骤</span>'):!o&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&j.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&j.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(W=>`#${W}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?j.push(`<span class="tag tag-hash">${s(jt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&j.push(`<span class="tag tag-branch">分支@${s(jt(e.deliveredBranchHash))}</span>`);let P=(e.tagIds||[]).map(W=>t.tagById.get(W)).filter(W=>!!W);for(let W of P.slice(0,2))j.push(`<span class="tag tag-custom" style="border-color:${s(W.color)};color:${s(W.color)};">${s(W.name)}</span>`);P.length>2&&j.push(`<span class="tag">+${P.length-2}</span>`);let V=[];return V.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ye("folder",12)}</button>`),!e.isArchived&&ci(e,t)&&V.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ye("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&V.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ye("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&V.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ye("check",11)}<span>批准开工</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&V.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ye("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&V.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ye("archive",12)}<span>归档</span></button>`),e.isArchived&&V.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ye("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${T} ${k} ${y} ${_}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${z?"checked":""} />
        </label>
        ${p}
        <span class="task-key ${D}">#${e.id}</span>
        <span class="status-badge st-${s(e.status)}">${s(is(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${b}
        </div>
      </div>
      <div class="row-center">
        ${L.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${j.join("")}</div>
        <span class="row-model-hint" title="优先级 P${e.priority} · 模型 ${s(e.model)}">P${e.priority} · ${s(e.model)}</span>
        ${V.length>0?`<div class="row-actions">${V.join("")}</div>`:""}
      </div>
    </article>
  `}function di(e,t){let n=new Map;if(t){for(let[i,o]of Object.entries(t)){let r=Number(i);Number.isFinite(r)&&o&&o.totalCount>0&&n.set(r,o)}return n}let a=new Map;for(let i of e){if(!i.parentTaskId)continue;let o=a.get(i.parentTaskId)||[];o.push(i),a.set(i.parentTaskId,o)}for(let[i,o]of a.entries()){let r=us(o);r&&n.set(i,r)}return n}function ci(e,t){if(e.status!=="Queued"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let i=t.taskById.get(a);if(i&&i.status!=="Done"&&i.status!=="Cancelled")return!1}return!0}function ui(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ye("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ye("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ye("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ye("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ye("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ye("alert",11)}<span>疑卡住</span></span>`:""}}var ea=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ta=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],na=80,wn=new Set,Lt="full",Po="",Bo=0,Co=0,pt=0,St=0,sa=0,ss=null;function as(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function pi(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(i=>`<span class="badge badge-muted" title="输入 ${(i.inputTokens??0).toLocaleString()} / 输出 ${(i.outputTokens??0).toLocaleString()} / 缓存 ${(i.cachedTokens??0).toLocaleString()}">${s(i.key)}: ${as(i.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(i=>`<span class="badge badge-info">${s(i.key)} (${i.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${as(e.totalTokens)}</strong> <span class="text-faint">(入 ${as(e.totalInputTokens)} / 出 ${as(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${as(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var mi=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function fi(e,t,n){let a=Math.max(6e4,t-e),i=Math.max(3,Math.min(10,Math.floor(n/108))),o=a/i,r=ta[ta.length-1];for(let m of ta)if(m>=o){r=m;break}let c=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),d=Math.ceil(e/r)*r,l=[];for(let m=d;m<=t;m+=r){let u=(m-e)/a*100;u>=0&&u<=100&&l.push({ms:m,pct:u,label:ls(m,c)})}return(l.length===0||l[0].pct>14)&&l.unshift({ms:e,pct:0,label:ls(e,c)}),l[l.length-1].pct<86&&l.push({ms:t,pct:100,label:ls(t,c)}),l}function Lo(e,t,n,a){ss&&(ss.disconnect(),ss=null),e.className="timeline-page";let i=Array.isArray(n)?n:[],o=Array.isArray(t?.tasks)?t.tasks:[],r=new Map(i.map(G=>[G.id,G])),c=new Date(t.windowStartUtc).getTime(),d=Math.max(c+6e4,new Date(t.windowEndUtc).getTime()),l=`${a.rangePreset}|${a.includeArchived}`;Po!==l||St<=pt||pt<c-12e4||St>d+3e5?(Po=l,pt=c,St=d):Math.abs(St-Co)<9e4&&Math.abs(pt-Bo)<9e4?(pt=c,St=d):(pt=Math.max(c,Math.min(pt,d-6e4)),St=Math.min(d,Math.max(pt+6e4,St))),Bo=c,Co=d;let m=t.excludedArchivedTaskCount??0,u=mi.map(G=>`
    <button type="button" class="view-btn ${a.rangePreset===G.key?"active":""}" data-tl-range="${G.key}">${G.label}</button>
  `).join(""),g=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${m>0?` (${m})`:""}</button>`,f=ea.map(G=>`
      <button type="button" class="legend-item legend-toggle ${wn.has(G.key)?"is-hidden":""}" data-series-toggle="${G.key}" title="点击开关该曲线">
        <i class="${G.swatchClass}" style="border-top-color:${G.color};"></i>
        <span>${s(G.label)}</span>
      </button>
    `).join(""),A=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(G=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${Tn[G]};"></i>
      ${s(yt[G])}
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

    ${pi(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${f}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${Lt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${Lt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${Lt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${Lt==="mini"?"is-mini":Lt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${A}
    </div>
  `;let B=e.querySelector("#tlWorkspace"),T=e.querySelector("#tlChartBand"),D=e.querySelector("#tlYAxisCol"),k=e.querySelector("#tlChartWrap"),y=e.querySelector("#tlTopAxisTrack"),z=e.querySelector("#tlTopTicks"),_=e.querySelector("#tlBottomTicks"),p=e.querySelector("#tlScroll"),b=e.querySelector("#tlRowsHost"),L=e.querySelector("#tlCrosshairLine"),C=e.querySelector("#tlCrosshairPill"),N=e.querySelector("#tlChartTooltip"),j=Date.now(),P=t.concurrencySeries||[],V=P.map(G=>new Date(G.atUtc).getTime()),W=[],w=()=>y.getBoundingClientRect(),h=()=>window.innerWidth<=640?60:44,$=()=>{let G=Math.max(240,y.clientWidth||640);W=fi(pt,St,G);let te=W.map((J,ue)=>`<span class="tl-tick-label ${ue===0&&J.pct<4?"is-first":ue===W.length-1&&J.pct>96?"is-last":""}" style="left:${J.pct.toFixed(3)}%;">${s(J.label)}</span>`).join("");z.innerHTML=te,_.innerHTML=te},F=()=>{if(Lt==="collapsed")return;let G=Math.max(240,Math.floor(k.clientWidth||y.clientWidth||640)),te=Lt==="mini"?64:154,J=10,he=Math.max(24,te-J-8),me=Math.max(1,St-pt),Z=ea.filter(Ne=>!wn.has(Ne.key)),fe=P.reduce((Ne,Ke)=>Math.max(Ne,Ke.activeExecutionCount,Ke.activeTestCount??0,Ke.queuedTestCount??0,Ke.waitingCount,Ke.mergeQueuedCount,Ke.planReadyCount),0),Y=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,fe+1,2),ie=Ne=>(Ne-pt)/me*G,re=Ne=>J+he-Ne/Y*he;D.innerHTML=`<span>${Y}</span>${Lt==="full"?`<span>${Math.round(Y/2)}</span>`:""}<span>0</span>`;let de=he/Y,ne=Math.min(3.2,Math.max(1.8,de*.22)),ve=J+2,$e=J+he-1.5,xe=new Map;for(let Ne of Z)xe.set(Ne.key,new Array(P.length));for(let Ne=0;Ne<P.length;Ne++){let Ke=P[Ne],lt=new Map;for(let Je of Z){let rt=Je.pick(Ke),be=lt.get(rt)||[];be.push(Je),lt.set(rt,be)}for(let[Je,rt]of lt.entries()){let be=re(Je),ce=rt.length;for(let Me=0;Me<ce;Me++){let Ee=be;ce>1?Ee=Je===0?$e-(ce-1-Me)*ne:be+(Me-(ce-1)/2)*ne:Je===0&&(Ee=$e),xe.get(rt[Me].key)[Ne]=Math.max(ve,Math.min($e,Ee))}}}let Ie=Ne=>{if(P.length===0)return"";let Ke=xe.get(Ne.key);if(!Ke||Ke.length===0)return"";let lt=`M ${ie(V[0]).toFixed(1)} ${Ke[0].toFixed(1)}`;for(let Je=1;Je<P.length;Je++){let rt=Ke[Je-1].toFixed(1),be=ie(V[Je]).toFixed(1),ce=Ke[Je].toFixed(1);lt+=` L ${be} ${rt} L ${be} ${ce}`}return lt},Oe=()=>{if(P.length===0||wn.has("active"))return"";let Ne=`M ${ie(V[0]).toFixed(1)} ${re(P[0].activeExecutionCount).toFixed(1)}`;for(let rt=1;rt<P.length;rt++){let be=re(P[rt-1].activeExecutionCount).toFixed(1),ce=ie(V[rt]).toFixed(1),Me=re(P[rt].activeExecutionCount).toFixed(1);Ne+=` L ${ce} ${be} L ${ce} ${Me}`}let Ke=ie(V[P.length-1]).toFixed(1),lt=ie(V[0]).toFixed(1),Je=(J+he).toFixed(1);return`${Ne} L ${Ke} ${Je} L ${lt} ${Je} Z`},je=W.map(Ne=>{let Ke=Ne.pct/100*G;return`<line x1="${Ke.toFixed(1)}" y1="${J}" x2="${Ke.toFixed(1)}" y2="${(J+he).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),vt=[0,Math.round(Y/2),Y].filter((Ne,Ke,lt)=>lt.indexOf(Ne)===Ke).map(Ne=>{let Ke=re(Ne);return`<line x1="0" y1="${Ke.toFixed(1)}" x2="${G}" y2="${Ke.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),gt=re(t.maxConcurrency),De=Oe(),Ft=Z.map(Ne=>{let Ke=Ie(Ne);if(!Ke)return"";let lt=Ne.dashArray?` stroke-dasharray="${Ne.dashArray}"`:"";return`<path d="${Ke}" fill="none" stroke="${Ne.color}" stroke-width="${Ne.strokeWidth}"${lt} stroke-linejoin="round" stroke-linecap="round" />`}).join("");k.innerHTML=`
      <svg width="${G}" height="${te}" viewBox="0 0 ${G} ${te}" class="concurrency-svg" preserveAspectRatio="none">
        ${vt}
        ${je}
        <line x1="0" y1="${gt.toFixed(1)}" x2="${G}" y2="${gt.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${De?`<path d="${De}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ft}
      </svg>
    `},v=()=>{let G=o.length;if(G===0){b.style.paddingTop="0px",b.style.paddingBottom="0px",b.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let te=h(),J=Math.max(1,St-pt),ue=G>na,he=0,me=G;if(ue){let Y=p.clientHeight||480,ie=Math.ceil(Y/te);he=Math.max(0,Math.floor(p.scrollTop/te)-8),me=Math.min(G,he+ie+16),b.style.paddingTop=`${he*te}px`,b.style.paddingBottom=`${Math.max(0,G-me)*te}px`}else b.style.paddingTop="0px",b.style.paddingBottom="0px";let Z=W.map(Y=>`<span class="gantt-gridline" style="left:${Y.pct.toFixed(3)}%;"></span>`).join(""),fe=o.slice(he,me);b.innerHTML=fe.map(Y=>{let ie=(Y.tagIds||[]).slice(0,1).map(ne=>{let ve=r.get(ne);return ve?`<span class="tag tag-custom" style="border-color:${s(ve.color)};color:${s(ve.color)};">${s(ve.name)}</span>`:""}).join(""),re=(Y.spans||[]).map(ne=>{let ve=new Date(ne.startedAtUtc).getTime(),$e=ne.endedAtUtc?new Date(ne.endedAtUtc).getTime():j;if($e<=pt||ve>=St)return"";let xe=Math.max(pt,ve),Ie=Math.min(St,$e);if(Ie<=xe)return"";let Oe=(xe-pt)/J*100,je=Math.max(.45,(Ie-xe)/J*100),vt=Tn[ne.status]||"#64748b",gt=Math.max(0,($e-ve)/1e3),De=`${yt[ne.status]||ne.status}（第 ${ne.attempt} 次）
${Ze(ne.startedAtUtc)} ~ ${ne.endedAtUtc?Ze(ne.endedAtUtc):"进行中"}
耗时：${ut(gt)}${ne.note?`
说明：${ne.note}`:""}`;return`<div class="gantt-seg" style="left:${Oe.toFixed(3)}%;width:${je.toFixed(3)}%;background:${vt};" title="${s(De)}"></div>`}).join(""),de=Y.currentStatus==="Failed"?"task-key-err":Y.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${Y.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${de}">#${Y.taskId}</span>
              <span class="gantt-title" title="${s(Y.title)}">${s(Y.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(Y.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(yt[Y.currentStatus]||Y.currentStatus)}</span>
              ${ie}
            </div>
          </div>
          <div class="gantt-track">
            ${Z}
            <div class="gantt-bar-wrap">${re}</div>
          </div>
        </div>
      `}).join("")},E=()=>{$(),F(),v()},R=(G,te)=>{let J=w(),ue=B.getBoundingClientRect();if(J.width<=0)return;let he=G-J.left;if(he<0||he>J.width){I();return}let me=J.left-ue.left+he,Z=(Lt==="collapsed"?y:T).getBoundingClientRect().top-ue.top,fe=p.getBoundingClientRect().bottom-ue.top;L.style.top=`${Math.max(0,Math.round(Z))}px`,L.style.height=`${Math.max(0,Math.round(fe-Z))}px`,L.style.transform=`translateX(${me.toFixed(1)}px)`,L.classList.remove("hidden");let Y=he/J.width,ie=pt+Y*(St-pt);C.textContent=Ds(ie);let re=Math.max(58,Math.min(J.width-58,he));if(C.style.left=`${re.toFixed(0)}px`,C.classList.remove("hidden"),te&&P.length>0&&Lt!=="collapsed"){let de=0;for(let je=0;je<V.length&&V[je]<=ie;je++)de=je;let ne=P[de],ve=ea.map(je=>`
        <div class="chart-tooltip-row" ${wn.has(je.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${je.color};"></i>${s(je.label)}</span>
          <span class="chart-tooltip-val">${je.pick(ne)}</span>
        </div>
      `).join("");N.innerHTML=`
        <div class="chart-tooltip-time">${s(Ds(ie))}</div>
        ${ve}
      `,N.classList.remove("hidden");let $e=N.offsetWidth||180,xe=T.getBoundingClientRect().top-ue.top+8,Ie=me+12,Oe=Ie+$e>ue.width-8?Math.max(8,me-$e-12):Ie;N.style.top=`${Math.round(xe)}px`,N.style.left=`${Math.round(Oe)}px`}else N.classList.add("hidden")},I=()=>{L.classList.add("hidden"),C.classList.add("hidden"),N.classList.add("hidden")},q=(G,te=.5)=>{let J=Math.max(6e4,d-c),ue=St-pt,he=Math.min(J,6e4),me=Math.max(he,Math.min(J,ue*G)),fe=pt+ue*te-me*te,Y=fe+me;fe<c&&(fe=c,Y=Math.min(d,fe+me)),Y>d&&(Y=d,fe=Math.max(c,Y-me)),pt=fe,St=Y,E()},x=()=>{pt=c,St=d,E()},U=e.querySelector("#tlToggleArchivedBtn");U&&(U.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(G=>{G.onclick=()=>{let te=G.dataset.tlRange;te&&te!==a.rangePreset&&a.onChangeRangePreset(te)}}),e.querySelectorAll("[data-series-toggle]").forEach(G=>{G.onclick=()=>{let te=G.dataset.seriesToggle;wn.has(te)?(wn.delete(te),G.classList.remove("is-hidden")):(wn.add(te),G.classList.add("is-hidden")),F()}}),e.querySelectorAll("[data-chart-mode]").forEach(G=>{G.onclick=()=>{Lt=G.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(te=>te.classList.toggle("active",te===G)),T.classList.toggle("is-mini",Lt==="mini"),T.classList.toggle("is-collapsed",Lt==="collapsed"),E()}}),e.querySelector("#tlZoomInBtn").onclick=()=>q(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>q(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>x(),y.ondblclick=()=>x();let H=null,X=0,ee=0;y.onmousedown=G=>{H=G.clientX,X=pt,ee=St;let te=ue=>{if(H===null)return;let he=Math.max(1,y.clientWidth),me=ue.clientX-H,Z=ee-X,fe=-(me/he)*Z,Y=X+fe,ie=ee+fe;Y<c&&(Y=c,ie=c+Z),ie>d&&(ie=d,Y=Math.max(c,d-Z)),pt=Y,St=ie,E()},J=()=>{H=null,window.removeEventListener("mousemove",te),window.removeEventListener("mouseup",J)};window.addEventListener("mousemove",te),window.addEventListener("mouseup",J)};let O=(G,te)=>{if(te&&!G.ctrlKey&&!G.metaKey)return;G.preventDefault();let J=w(),ue=J.width>0?Math.max(0,Math.min(1,(G.clientX-J.left)/J.width)):.5;q(G.deltaY>0?1.35:.74,ue)};if(y.addEventListener("wheel",G=>O(G,!1),{passive:!1}),B.addEventListener("wheel",G=>O(G,!0),{passive:!1}),k.onmousemove=G=>R(G.clientX,!0),p.onmousemove=G=>R(G.clientX,!1),B.onmouseleave=()=>I(),b.onclick=G=>{let te=G.target.closest(".gantt-row");te&&te.dataset.taskId&&a.onSelectTask(Number(te.dataset.taskId))},p.onscroll=()=>{sa=p.scrollTop,o.length>na&&v()},E(),p.scrollTop=sa,o.length>na&&sa>0&&v(),typeof ResizeObserver<"u"){let G=Math.floor(y.clientWidth);ss=new ResizeObserver(()=>{let te=Math.floor(y.clientWidth);te>0&&Math.abs(te-G)>=6&&(G=te,E())}),ss.observe(y)}}var Ho="agentboard.workflow.nodes.v1",Es="agentboard.workflow.clipboard.v1",tn=null,aa=new Set,Ao=!1;function un(e){return JSON.parse(JSON.stringify(e))}function gi(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Ho&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function oa(){for(let e of aa)try{e()}catch{}}function Do(e){if(aa.add(e),!Ao&&typeof window<"u"){Ao=!0;try{window.addEventListener("storage",t=>{t.key===Es&&(tn=Wo(),oa())})}catch{}}return()=>{aa.delete(e)}}function Wo(){try{let e=window.localStorage.getItem(Es);if(!e)return null;let t=JSON.parse(e);return gi(t)?t:null}catch{return null}}function Ps(){if(tn)return tn;let e=Wo();return e&&(tn=e),tn}function Fo(){tn=null;try{window.localStorage.removeItem(Es)}catch{}oa()}function No(e){tn=un(e);try{window.localStorage.setItem(Es,JSON.stringify(tn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(tn,null,2)).catch(()=>{})}catch{}oa()}function hi(e){let t=[],n=(a,i,o,r)=>{let c=(i||"").trim();c&&t.push({edgeKind:a,target:c,branchName:o,exitName:r})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,i]of Object.entries(e.exits||{}))n("subflowExit",i,void 0,a);return t}function vi(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,i;for(;(i=a.exec(n))!==null;)t.add(i[1]);for(let o of e){if(!o.when)continue;let r=/\binputs\.([a-zA-Z0-9_-]+)/g,c;for(;(c=r.exec(o.when))!==null;)t.add(c[1])}return t}function ra(e,t,n){let a=new Set(t),i=(e.steps||[]).filter(D=>a.has(D.id));if(i.length===0)return null;let o=new Map,r=new Map;for(let D of i)o.set(D.id,0),r.set(D.id,[]);let c=[];for(let D of i)for(let k of hi(D))a.has(k.target)?k.target!==D.id&&(r.get(D.id).push(k.target),o.set(k.target,(o.get(k.target)||0)+1)):Bn(k.target)||c.push({fromStepId:D.id,edgeKind:k.edgeKind,branchName:k.branchName,exitName:k.exitName,originalTarget:k.target});let d=i.filter(D=>(o.get(D.id)||0)===0).map(D=>D.id),l=[],m=[...d],u=new Set(m),g=new Map(o);for(;m.length>0;){let D=m.shift();l.push(D);for(let k of r.get(D)||[]){let y=(g.get(k)||1)-1;g.set(k,y),y<=0&&!u.has(k)&&(u.add(k),m.push(k))}}for(let D of i)u.has(D.id)||l.push(D.id);let f=new Map(i.map(D=>[D.id,D])),A=l.map(D=>un(f.get(D))),B=vi(A),T={};for(let D of B)e.inputs&&e.inputs[D]&&(T[D]=un(e.inputs[D]));return{type:Ho,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:A,referencedInputs:T,entryStepIds:d.length>0?d:[A[0].id],danglingEdges:c}}function Ro(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Oo(e,t){let n=Object.keys(t).filter(r=>t[r]!==r);if(n.length===0)return e;n.sort((r,c)=>c.length-r.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(Ro).join("|")})(\\.|\\s*\\}\\})`,"g"),i=new RegExp(`(\\bsteps\\.)(${n.map(Ro).join("|")})(\\.)`,"g"),o=(r,c)=>{if(typeof r=="string"){let d=r.replace(a,(l,m,u,g)=>`${m}${t[u]||u}${g}`);return c==="expression"&&(d=d.replace(i,(l,m,u,g)=>`${m}${t[u]||u}${g}`)),d}if(Array.isArray(r))return r.map(d=>o(d));if(r&&typeof r=="object"){let d={};for(let[l,m]of Object.entries(r))l==="againstStepId"&&typeof m=="string"&&t[m]?d[l]=t[m]:d[l]=o(m,l);return d}return r};return o(e)}function yi(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),i=2;for(;t.has(`${a}_${i}`);)i++;let o=`${a}_${i}`;return t.add(o),o}function qo(e,t,n={}){let a=un(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let i=new Set(a.steps.map(k=>k.id)),o=new Set(i),r=new Set(t.steps.map(k=>k.id)),c={};for(let k of t.steps)c[k.id]=yi(k.id,o);let d={},l=(k,y,z,_,p)=>{let b=d[k]||[];b.push({fromStepId:k,edgeKind:y,branchName:_,exitName:p,originalTarget:z,suggestedTarget:i.has(z)?z:void 0}),d[k]=b},m=(k,y,z,_,p)=>{let b=(z||"").trim();if(b){if(Bn(b))return b;if(r.has(b))return c[b];l(k,y,b,_,p)}},u=[];for(let k of t.steps){let y=Oo(un(k),c),z=c[k.id];if(y.id=z,y.next&&(y.next=m(z,"next",y.next)),y.onApprove&&(y.onApprove=m(z,"onApprove",y.onApprove)),y.onReject&&(y.onReject=m(z,"onReject",y.onReject)),y.onPass&&(y.onPass=m(z,"onPass",y.onPass)),y.onFail&&(y.onFail=m(z,"onFail",y.onFail)),y.onMergeFail&&(y.onMergeFail=m(z,"onMergeFail",y.onMergeFail)),y.onMaxIterations&&(y.onMaxIterations=m(z,"onMaxIterations",y.onMaxIterations)),Array.isArray(y.branches)&&(y.branches=y.branches.map(_=>({..._,target:m(z,"decisionBranch",_.target,_.name)||""}))),y.exits&&typeof y.exits=="object"){let _={};for(let[p,b]of Object.entries(y.exits)){let L=m(z,"subflowExit",b,void 0,p);L&&(_[p]=L)}y.exits=_}u.push(y)}let g=null,f=t.entryStepIds[0]?c[t.entryStepIds[0]]:u[0]?.id;if(n.anchorStepId&&f){let k=a.steps.find(y=>y.id===n.anchorStepId);if(k){let y=Dt(k.kind);y==="agent"?(k.next=f,g=k.id):y==="approval"?(k.onApprove=f,g=k.id):(y==="verify"||y==="publish")&&(k.onPass=f,g=k.id)}}a.steps.push(...u),!a.entry&&f&&(a.entry=f);let A=[];for(let[k,y]of Object.entries(t.referencedInputs||{}))a.inputs[k]||(a.inputs[k]=un(y),A.push(k));let B=Object.entries(c).filter(([k,y])=>k!==y).length,T=Object.values(d).reduce((k,y)=>k+y.length,0),D=[`已粘贴 ${u.length} 个节点`];return B>0&&D.push(`重命名 ${B} 个冲突 ID`),A.length>0&&D.push(`自动导入 ${A.length} 个 inputs`),g&&D.push(`已接在 ${g} 后`),T>0&&D.push(`${T} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:u.map(k=>k.id),renamedMap:c,importedInputNames:A,danglingByStep:d,anchoredFrom:g,summary:D.join(" · ")}}function Uo(e,t,n,a){let i=ra(e,t,e.id);if(!i||i.steps.length===0)return null;let o=new Set(i.steps.map(l=>l.id)),r=[],c=l=>{let m=l.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return r.includes(m)||r.push(m),m},d=un(i.steps).map(l=>{let m=(u,g,f)=>{let A=(g||"").trim();return A?o.has(A)||Bn(A)?A:c(f||(u==="onFail"||u==="onReject"?"fail":"done")):void 0};if(l.next&&(l.next=m("next",l.next)),l.onApprove&&(l.onApprove=m("onApprove",l.onApprove)),l.onReject&&(l.onReject=m("onReject",l.onReject)),l.onPass&&(l.onPass=m("onPass",l.onPass)),l.onFail&&(l.onFail=m("onFail",l.onFail)),l.onMergeFail&&(l.onMergeFail=m("onMergeFail",l.onMergeFail)),l.onMaxIterations&&(l.onMaxIterations=m("onMaxIterations",l.onMaxIterations)),l.exits&&typeof l.exits=="object"){let u={};for(let[g,f]of Object.entries(l.exits)){let A=m("subflowExit",f,g);A&&(u[g]=A)}l.exits=u}return Array.isArray(l.branches)&&(l.branches=l.branches.map(u=>({...u,target:m("decisionBranch",u.target,u.name)||c(u.name||"done")}))),l});return r.length===0&&r.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:i.entryStepIds[0]||d[0].id,maxTotalSteps:25,inputs:i.referencedInputs,exits:r,steps:d}}function _o(e,t,n){let a=n.trim();if(!a||a===t)return e;let i={[t]:a},o=Oo(un(e),i);o.entry===t&&(o.entry=a);for(let r of o.steps||[]){if(r.id===t&&(r.id=a),r.next===t&&(r.next=a),r.onApprove===t&&(r.onApprove=a),r.onReject===t&&(r.onReject=a),r.onPass===t&&(r.onPass=a),r.onFail===t&&(r.onFail=a),r.onMergeFail===t&&(r.onMergeFail=a),r.onMaxIterations===t&&(r.onMaxIterations=a),Array.isArray(r.branches))for(let c of r.branches)c.target===t&&(c.target=a);if(r.exits)for(let c of Object.keys(r.exits))r.exits[c]===t&&(r.exits[c]=a)}return o}var bi=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function _t(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var it=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),kt=(e,t,n,a,i={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${i.type||"text"}"${i.cls?` class="${i.cls}"`:""} value="${s(String(n))}"${i.ph?` placeholder="${s(i.ph)}"`:""}${i.min!==void 0?` min="${i.min}"`:""}${i.max!==void 0?` max="${i.max}"`:""}${a?" disabled":""}/></label>`,at=(e,t,n,a,i="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${i?` ${i}`:""}${a?" disabled":""}>${n}</select></label>`;function nn(e,t,n){let a=(t||"").trim(),i=[["","— 未连接 —"]],o=new Set(["","$escalate","$fail"]);for(let r of e.steps||[])r.id!==n&&(o.add(r.id),i.push([r.id,r.title?`${r.id} (${r.title})`:r.id]));if(e.kind?.toLowerCase()==="subflow")for(let r of e.exits||[])o.add(r),i.push([r,`出口: ${r}`]);return i.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!o.has(a)&&i.push([a,`${a} (未定义)`]),it(i,a)}function jo(e,t,n,a){let i=e||[],o=i.map(d=>`<span class="wf-skill-tag"><span>${s(d)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(d)}">×</button>`}</span>`).join(""),r=t.filter(d=>!i.includes(d.canonicalRef)&&!i.includes(d.bareId)),c=!n&&i.length<5?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${i.length}/5)…</option>${r.map(d=>`<option value="${s(d.canonicalRef)}">[${s(d.layer)}] ${s(d.name||d.bareId)} (${(d.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${o||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${c}</div>`}function Vo(e,t,n){let a=t?" disabled":"",i=e.map((o,r)=>{let c=_t(o.kind||"artifact_exists")||"artifact_exists",d="";return c==="artifact_exists"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${r}"${a}>${it([["","scope: storage"],["workspace","workspace"],["auto","auto"]],_t(o.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${r}"${o.nonEmpty?" checked":""}${a}/>非空</label></div>`:c==="verdict"?d=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${r}" value="${s(o.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${r}" value="${s((o.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${r}" value="${s((o.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`:c==="reviewer_independent"?d=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${r}" value="${s(o.againstStepId||"")}" placeholder="againstStepId"${a}/>`:c==="test_passed"?d=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${r}" value="${s(o.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:c==="expression"&&(d=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${r}" value="${s(o.expression||"")}" placeholder="安全布尔表达式"${a}/>`),`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${r}"${a}>${it(bi,c)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${r}" data-ck-group="${n}">✕</button>`}</div>${d}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${i||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function zo(e){let t=[],n=()=>{for(let d of t)try{d.destroy()}catch{}t=[]},a=(d,l,m,u,g)=>{let f=d.querySelector(`[data-ck-container="${l}"]`);f&&(f.querySelector(`[data-ck-add="${l}"]`)?.addEventListener("click",()=>{g.onMutate(A=>u(A,[...m(A),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),f.querySelectorAll(`[data-ck-rm][data-ck-group="${l}"]`).forEach(A=>{A.onclick=()=>{let B=Number(A.dataset.ckRm);g.onMutate(T=>u(T,m(T).filter((D,k)=>k!==B)))}}),f.querySelectorAll("[data-ck-field]").forEach(A=>{A.onchange=()=>{let B=Number(A.dataset.ckIdx),T=A.dataset.ckField;g.onMutate(D=>{let k=[...m(D)];if(T==="kind"){let y=A.value.trim()||"artifact_exists";k[B]=y==="artifact_exists"?{kind:y,artifactPath:"",nonEmpty:!0}:{kind:y}}else{let y={...k[B]||{kind:"artifact_exists"}};T==="nonEmpty"?y.nonEmpty=A.checked:T==="passValues"||T==="failValues"?y[T]=A.value.split(",").map(z=>z.trim()).filter(Boolean):y[T]=A.value.trim()||void 0,k[B]=y}u(D,k)})}}))},i=(d,l,m,u,g,f)=>{if(g.readOnly){l&&(l.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(u||"继承默认模型")}</div>`);return}d&&rn(d,g.boardState,{adapterName:m||"auto",model:u||""},{onSelectTier:A=>f(A),onOpenTierConfig:g.onOpenUserTierConfig}),l&&t.push(Et(l,{transport:g.transport,boardState:g.boardState,adapterName:m||g.boardState?.config?.defaultAdapter||"antigravity",value:u||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:A=>f(A||void 0)}))},o=d=>{let{def:l,readOnly:m,skills:u,schema:g}=d,f=m?" disabled":"",A=l.defaults||{},B=A.knowledge||{},T=Object.entries(l.inputs||{}),D=l.exits||[],k=g?.availableAdapters?.length?g.availableAdapters:(d.boardState?.adapters||[]).map(p=>p.name),y=g?.verifyPresets?.length?g.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],z=(l.steps||[]).some(p=>Dt(p.kind)==="verify"&&(p.verifyMode==="Command"||(p.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${l.steps?.length||0} 步骤</span></div><div class="action-bar">${m?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(m?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(z?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+kt("名称","wfMetaName",l.name||"",m)+`<div class="wf-insp-row">${kt("流程 ID","wfMetaId",l.id||"",m,{cls:"mono"})}${at("类型","wfMetaKind",it([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(l.kind||"workflow").toLowerCase()),m)}</div><div class="wf-insp-row">${at("入口步骤","wfMetaEntry",it((l.steps||[]).map(p=>[p.id,p.id]),l.entry||""),m)}${kt("最大步数","wfMetaMaxSteps",l.maxTotalSteps??50,m,{type:"number",min:1,max:200})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${f}>${s(l.description||"")}</textarea></label></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${at("默认 Adapter","wfDefAdapter",it([["","自动"],...k.map(p=>[p,p])],A.adapter||""),m)}${at("VerifyPreset","wfDefVerifyPreset",it([["","默认"],...y.map(p=>[p,p])],A.verifyPreset||""),m)}</div><div class="wf-insp-row">${at("Workspace","wfDefWorkspace",it([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],_t(A.workspace)),m)}${at("Session","wfDefSession",it([["","未指定"],["reuse","reuse"],["fresh","fresh"]],_t(A.session)),m)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills</span>${jo(A.skills||[],u,m,"defaults")}</div><div class="wf-insp-subbox"><label class="checkbox-inline"><input id="wfDefKnowEnabled" type="checkbox"${B.enabled?" checked":""}${f}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(B.enabled?`<div class="wf-insp-row" style="margin-top:6px;">${at("来源","wfDefKnowSource",it(["all","lesson","task","audit","workflow"].map(p=>[p,p]),B.sourceKind||"all"),m)}${kt("条数","wfDefKnowMaxItems",B.maxItems??5,m,{type:"number",min:1,max:20})}${kt("字节","wfDefKnowMaxBytes",B.maxBytes??2048,m,{type:"number",min:256,max:16384})}</div>${kt("查询词","wfDefKnowQuery",B.query||"",m,{ph:"默认按任务标题检索"})}`:"")+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(T.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':T.map(([p,b])=>`<div class="wf-kv-card" data-input-name="${s(p)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(p)}" value="${s(p)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${f}/><select data-in-field="type"${f}>${it([["string","string"],["boolean","boolean"],["number","number"]],b.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${b.required?" checked":""}${f}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(p)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(b.default??"")}" placeholder="默认值"${f}/><input type="text" data-in-field="description" value="${s(b.description||"")}" placeholder="说明"${f}/></div></div>`).join(""))+"</div></div>"+((l.kind||"").toLowerCase()==="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${D.map(p=>`<span class="wf-skill-tag mono">${s(p)}${m?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(p)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>d.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),i(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),A.adapter||"",A.model||"",d,p=>{d.onMutate(b=>{b.defaults={...b.defaults||{},model:p}})}),m)return;let _=(p,b)=>{let L=e.querySelector(`#${p}`);L&&(L.onchange=()=>d.onMutate(C=>b(C,L.value)))};_("wfMetaName",(p,b)=>{p.name=b.trim()}),_("wfMetaId",(p,b)=>{b.trim()&&(p.id=b.trim())}),_("wfMetaKind",(p,b)=>{p.kind=b,b==="subflow"&&(!p.exits||p.exits.length===0)&&(p.exits=["done"])}),_("wfMetaEntry",(p,b)=>{p.entry=b}),_("wfMetaMaxSteps",(p,b)=>{let L=Number(b);p.maxTotalSteps=Number.isFinite(L)&&L>0?L:50}),_("wfMetaDesc",(p,b)=>{p.description=b.trim()}),_("wfDefAdapter",(p,b)=>{p.defaults={...p.defaults||{},adapter:b||void 0}}),_("wfDefVerifyPreset",(p,b)=>{p.defaults={...p.defaults||{},verifyPreset:b||void 0}}),_("wfDefWorkspace",(p,b)=>{p.defaults={...p.defaults||{},workspace:b||void 0}}),_("wfDefSession",(p,b)=>{p.defaults={...p.defaults||{},session:b||void 0}}),e.querySelector("#wfDefKnowEnabled")?.addEventListener("change",p=>{let b=p.target.checked;d.onMutate(L=>{L.defaults={...L.defaults||{},knowledge:b?{...L.defaults?.knowledge||{},enabled:!0}:void 0}})}),_("wfDefKnowSource",(p,b)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,sourceKind:b}}}),_("wfDefKnowMaxItems",(p,b)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,maxItems:Number(b)||5}}}),_("wfDefKnowMaxBytes",(p,b)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,maxBytes:Number(b)||2048}}}),_("wfDefKnowQuery",(p,b)=>{p.defaults={...p.defaults||{},knowledge:{...p.defaults?.knowledge||{},enabled:!0,query:b.trim()||void 0}}}),e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",p=>{let b=p.target.value;b&&d.onMutate(L=>{let C=[...L.defaults?.skills||[]];!C.includes(b)&&C.length<5&&C.push(b),L.defaults={...L.defaults||{},skills:C}})}),e.querySelectorAll("[data-rm-skill]").forEach(p=>{p.onclick=()=>d.onMutate(b=>{b.defaults={...b.defaults||{},skills:(b.defaults?.skills||[]).filter(L=>L!==p.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{d.onMutate(p=>{p.inputs=p.inputs||{};let b=Object.keys(p.inputs).length+1;for(;p.inputs[`param_${b}`];)b++;p.inputs[`param_${b}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(p=>{p.onclick=()=>d.onMutate(b=>{b.inputs&&delete b.inputs[p.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(p=>{let b=p.dataset.inputName,L=p.querySelector("[data-in-rename]");L&&(L.onchange=()=>{let C=L.value.trim();if(!C||C===b){L.value=b;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(C)){M("输入参数名仅支持字母、数字、下划线和短横线"),L.value=b;return}if(l.inputs&&l.inputs[C]!==void 0){M(`输入参数 '${C}' 已存在`),L.value=b;return}d.onMutate(N=>{if(!N.inputs||N.inputs[b]===void 0)return;let j={};for(let[P,V]of Object.entries(N.inputs))j[P===b?C:P]=V;N.inputs=j})}),p.querySelectorAll("[data-in-field]").forEach(C=>{C.onchange=()=>d.onMutate(N=>{N.inputs=N.inputs||{};let j={...N.inputs[b]||{type:"string"}},P=C.dataset.inField;P==="required"?j.required=C.checked:P==="default"?j.default=C.value===""?void 0:C.value:P==="type"?j.type=C.value:P==="description"&&(j.description=C.value.trim()||void 0),N.inputs[b]=j})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{d.onMutate(p=>{p.exits=[...p.exits||[]];let b=p.exits.length+1;for(;p.exits.includes(`exit_${b}`);)b++;p.exits.push(`exit_${b}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(p=>{p.onclick=()=>d.onMutate(b=>{b.exits=(b.exits||[]).filter(L=>L!==p.dataset.rmExit)})})},r=(d,l)=>{let{def:m,readOnly:u,skills:g,schema:f,subflows:A}=d,B=u?" disabled":"",T=Dt(l.kind),D=d.danglingByStep[l.id]||[],k=f?.availableAdapters?.length?f.availableAdapters:(d.boardState?.adapters||[]).map(w=>w.name),y=f?.verifyPresets?.length?f.verifyPresets:d.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],z=f?.checkPresets||[],_=_t(l.verifyMode||l.mode||"test_queue")||"test_queue",p=_t(l.deliverMode||l.mode||"auto")||"auto",b=_t(l.publishMode||l.mode||"push_branch")||"push_branch",L=[...Object.keys(m.inputs||{}).map(w=>`{{inputs.${w}}}`),...(m.steps||[]).filter(w=>w.id!==l.id).slice(0,4).map(w=>`{{steps.${w.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}"],C=D.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${D.length} 条悬空出边</div>${D.map((w,h)=>`<div class="wf-dangling-row"><span><code>${s(w.edgeKind)}</code> 原→<code>${s(w.originalTarget)}</code></span><div class="action-bar">${!u&&w.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${h}">一键连向 ${s(w.suggestedTarget)}</button>`:""}${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${h}">忽略</button>`}</div></div>`).join("")}</div>`:"",N="";if(T==="agent"){let w=l.outputs||[];N=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${at("Adapter","wfStepAdapter",it([["","继承"],...k.map(h=>[h,h])],l.adapter||""),u)}${at("Workspace","wfStepWorkspace",it([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],_t(l.workspace)),u)}${at("Session","wfStepSession",it([["","继承"],["reuse","reuse"],["fresh","fresh"]],_t(l.session)),u)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills</span>${jo(l.skills||[],g,u,"step")}</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>`+(u?"":`<div class="wf-var-chips">${L.map(h=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(h)}">${s(h)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${B}>${s(l.prompt||"")}</textarea><div class="wf-insp-row">${at("证据类型","wfStepEvidence",it(["","none","plan","review","code","walkthrough","artifact"].map(h=>[h,h||"默认"]),_t(l.evidenceKind)),u)}${at("治理桥接","wfStepBridge",it(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(h=>[h,h||"无"]),_t(l.governanceBridge)),u)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(w.map((h,$)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${$}" value="${s(h.path)}" placeholder="plan.md"${B}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${$}"${h.required!==!1?" checked":""}${B}/>必填</label>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${$}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${at("匹配模式","wfExitMatch",it([["all","all (全部满足)"],["any","any (任一满足)"]],(l.exitConditions?.match||"all").toLowerCase()),u)}${kt("最大拒退","wfExitMaxRej",l.exitConditions?.maxRejections??3,u,{type:"number",min:1,max:10})}</div>${Vo(l.exitConditions?.checks||[],u,"exit")}</div>`}else if(T==="approval")N=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${B}>${s(l.prompt||"")}</textarea></label>${kt("关联产物路径（逗号分隔）","wfStepArtifacts",(l.artifactPaths||[]).join(", "),u,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${l.requireNoteOnReject?" checked":""}${B}/>驳回时必须填写原因说明</label></div>`;else if(T==="verify"){let w=l.checks?.length?l.checks:l.check?.checks||[],h=[["","— 选择预设 —"],...z.map($=>[$.name,$.description?`${$.name} · ${$.description}`:$.name])];l.checkPreset&&!z.some($=>$.name===l.checkPreset)&&h.push([l.checkPreset,l.checkPreset]),N='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+at("验证模式 (mode)","wfVerifyMode",it([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],_),u)+(_==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(_==="test_queue"?`<div class="wf-insp-row">${at("VerifyPreset","wfStepVerifyPreset",it([["","默认"],...y.map($=>[$,$])],l.verifyPreset||""),u)}${kt("Filter","wfStepFilter",l.filter||"",u,{cls:"mono"})}</div>`:"")+(_==="check_preset"?at("CheckPreset","wfStepCheckPreset",it(h,l.checkPreset||""),u):"")+(_==="check"?`${at("匹配模式","wfVerifyMatch",it([["all","all"],["any","any"]],(l.match||l.check?.match||"all").toLowerCase()),u)}${Vo(w,u,"verify")}`:"")+(_==="command"?`${kt("命令 (command)","wfStepCommand",l.command||"",u,{cls:"mono"})}<div class="wf-insp-row">${kt("工作目录","wfStepWorkDir",l.workingDirectory||"",u,{cls:"mono"})}${kt("超时(秒)","wfStepTimeout",l.timeoutSeconds??300,u,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(T==="decision"){let w=l.branches||[];N=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${B}>${s(l.prompt||"")}</textarea></label><div class="wf-kv-list">`+(w.map((h,$)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${$}" value="${s(h.name)}" placeholder="分支名"${B}/><select data-br-field="role" data-br-idx="${$}"${B}>${it([["pass","pass"],["fail","fail"],["escalate","escalate"]],(h.role||"pass").toLowerCase())}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${$}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${$}"${B}>${nn(m,h.target,l.id)}</select><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${$}"${h.countsTowardLoop??h.role?.toLowerCase()==="fail"?" checked":""}${B}/>计入循环</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(T==="publish")N=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${at("发布模式","wfPublishMode",it([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],b),u)}<div class="wf-insp-row">${kt("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${kt("远端分支","wfStepRemoteBranch",l.remoteBranch||"",u,{cls:"mono"})}</div></div>`;else if(T==="deliver")N=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${at("交付模式","wfDeliverMode",it([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],p),u)}<div class="wf-insp-row">${kt("目标分支","wfStepTargetBranch",l.targetBranch||"",u,{cls:"mono",ph:"默认主干"})}${kt("Walkthrough","wfStepWalkthrough",l.walkthroughPath||"",u,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${l.pushBranch?" checked":""}${B}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${B}>${s(l.summaryTemplate||"")}</textarea></label></div>`;else if(T==="subflow"){let w=[["","— 选择子流程 —"],...A.map($=>[$.canonicalRef,`${$.name||$.bareId} (${$.canonicalRef})`])];l.uses&&!A.some($=>$.canonicalRef===l.uses||$.bareId===l.uses)&&w.push([l.uses,l.uses]);let h=Object.entries(l.exits||{});N=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${at("引用子流程 (uses)","wfStepUses",it(w,l.uses||""),u)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${u?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${h.map(([$,F])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s($)}" value="${s($)}" style="max-width:96px;"${B}/><select data-sf-exit="${s($)}"${B}>${nn(m,F,l.id)}</select>${u?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s($)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let j="";if(T==="agent"?j=at("下一步 (next)","",nn(m,l.next,l.id),u,'data-edge-field="next"'):T==="approval"?j=`<div class="wf-insp-row">${at("批准 (onApprove)","",nn(m,l.onApprove,l.id),u,'data-edge-field="onApprove"')}${at("驳回 (onReject)","",nn(m,l.onReject,l.id),u,'data-edge-field="onReject"')}</div>`:T==="verify"||T==="publish"?j=`<div class="wf-insp-row">${at("通过 (onPass)","",nn(m,l.onPass,l.id),u,'data-edge-field="onPass"')}${at("失败 (onFail)","",nn(m,l.onFail,l.id),u,'data-edge-field="onFail"')}</div>`:T==="deliver"&&(j=at("合入失败 (onMergeFail)","",nn(m,l.onMergeFail,l.id),u,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(l.title||l.id)}</strong><span class="tag">${s(T)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${u?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${C}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${kt("步骤 ID（级联重命名）","wfStepId",l.id,u,{cls:"mono"})}${at("类型","wfStepKind",it(["agent","approval","verify","decision","publish","deliver","subflow"].map(w=>[w,w]),T),u)}</div><div class="wf-insp-row">${kt("显示标题","wfStepTitle",l.title||"",u,{ph:"步骤标题"})}${kt("条件跳过 (when)","wfStepWhen",l.when||"",u,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+N+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${j}<div class="wf-insp-row" style="margin-top:4px;">${kt("最大循环","wfStepMaxIter",l.maxIterations??"",u,{type:"number",min:1,max:50,ph:"无限制"})}${at("超限逃逸","",nn(m,l.onMaxIterations,l.id),u,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(w=>{w.onclick=()=>{let h=D[Number(w.dataset.danglingConnect)];h?.suggestedTarget&&d.onResolveDangling(l.id,h,h.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(w=>{w.onclick=()=>d.onDismissDangling(l.id,Number(w.dataset.danglingDismiss))}),T==="agent"&&i(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),l.adapter||m.defaults?.adapter||"",l.model||"",d,w=>{d.onMutate(h=>{let $=h.steps.find(F=>F.id===l.id);$&&($.model=w)})}),u)return;let P=w=>{d.onMutate(h=>{let $=h.steps.find(F=>F.id===l.id);$&&w($)})},V=e.querySelector("#wfStepId");V&&(V.onchange=()=>{let w=V.value.trim();if(!(!w||w===l.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(w)){M("步骤 ID 仅支持字母、数字、下划线和短横线"),V.value=l.id;return}if(m.steps.some(h=>h.id===w)){M(`步骤 ID '${w}' 已存在`),V.value=l.id;return}d.onMutate(h=>{let $=_o(h,l.id,w);h.entry=$.entry,h.steps=$.steps}),d.onSelectSteps([w])}});let W=(w,h)=>{let $=e.querySelector(`#${w}`);$&&($.onchange=()=>P(F=>h(F,$.value)))};W("wfStepKind",(w,h)=>{w.kind=h,w.mode=void 0,w.verifyMode=void 0,w.deliverMode=void 0,w.publishMode=void 0,h==="verify"?w.mode="test_queue":h==="deliver"?w.mode="auto":h==="publish"&&(w.mode="push_branch")}),W("wfStepTitle",(w,h)=>{w.title=h.trim()||void 0}),W("wfStepWhen",(w,h)=>{w.when=h.trim()||void 0}),W("wfStepAdapter",(w,h)=>{w.adapter=h||void 0}),W("wfStepWorkspace",(w,h)=>{w.workspace=h||void 0}),W("wfStepSession",(w,h)=>{w.session=h||void 0}),W("wfStepPrompt",(w,h)=>{w.prompt=h||void 0}),W("wfStepEvidence",(w,h)=>{w.evidenceKind=h||void 0}),W("wfStepBridge",(w,h)=>{w.governanceBridge=h||void 0}),W("wfStepArtifacts",(w,h)=>{w.artifactPaths=h.split(",").map($=>$.trim()).filter(Boolean)}),W("wfVerifyMode",(w,h)=>{w.mode=h,w.verifyMode=void 0}),W("wfStepVerifyPreset",(w,h)=>{w.verifyPreset=h||void 0}),W("wfStepFilter",(w,h)=>{w.filter=h.trim()||void 0}),W("wfStepCheckPreset",(w,h)=>{w.checkPreset=h||void 0}),W("wfVerifyMatch",(w,h)=>{w.match=h}),W("wfStepCommand",(w,h)=>{w.command=h.trim()||void 0}),W("wfStepWorkDir",(w,h)=>{w.workingDirectory=h.trim()||void 0}),W("wfStepTimeout",(w,h)=>{w.timeoutSeconds=Number(h)||void 0}),W("wfPublishMode",(w,h)=>{w.mode=h,w.publishMode=void 0}),W("wfDeliverMode",(w,h)=>{w.mode=h,w.deliverMode=void 0}),W("wfStepTargetBranch",(w,h)=>{w.targetBranch=h.trim()||void 0}),W("wfStepRemoteBranch",(w,h)=>{w.remoteBranch=h.trim()||void 0}),W("wfStepWalkthrough",(w,h)=>{w.walkthroughPath=h.trim()||void 0}),W("wfStepSummaryTpl",(w,h)=>{w.summaryTemplate=h||void 0}),W("wfStepUses",(w,h)=>{w.uses=h||void 0}),W("wfStepMaxIter",(w,h)=>{let $=Number(h);w.maxIterations=Number.isFinite($)&&$>=1?$:void 0}),W("wfExitMatch",(w,h)=>{w.exitConditions={...w.exitConditions||{},match:h}}),W("wfExitMaxRej",(w,h)=>{w.exitConditions={...w.exitConditions||{},maxRejections:Number(h)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",w=>P(h=>{h.requireNoteOnReject=w.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",w=>P(h=>{h.pushBranch=w.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(w=>{w.onclick=()=>{let h=e.querySelector("#wfStepPrompt"),$=w.dataset.insertVar||"";if(!h||!$)return;let F=h.selectionStart??h.value.length,v=h.selectionEnd??h.value.length;h.value=h.value.slice(0,F)+$+h.value.slice(v),h.focus(),h.setSelectionRange(F+$.length,F+$.length),P(E=>{E.prompt=h.value})}}),e.querySelector('[data-add-skill="step"]')?.addEventListener("change",w=>{let h=w.target.value;h&&P($=>{let F=[...$.skills||[]];!F.includes(h)&&F.length<5&&F.push(h),$.skills=F})}),e.querySelectorAll("[data-rm-skill]").forEach(w=>{w.onclick=()=>P(h=>{h.skills=(h.skills||[]).filter($=>$!==w.dataset.rmSkill)})}),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>P(w=>{w.outputs=[...w.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(w=>{w.onchange=()=>P(h=>{h.outputs?.[Number(w.dataset.outPath)]&&(h.outputs[Number(w.dataset.outPath)].path=w.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(w=>{w.onchange=()=>P(h=>{h.outputs?.[Number(w.dataset.outReq)]&&(h.outputs[Number(w.dataset.outReq)].required=w.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(w=>{w.onclick=()=>P(h=>{h.outputs=(h.outputs||[]).filter(($,F)=>F!==Number(w.dataset.outRm))})}),a(e,"exit",w=>w.steps.find(h=>h.id===l.id)?.exitConditions?.checks||[],(w,h)=>{let $=w.steps.find(F=>F.id===l.id);$&&($.exitConditions=h.length>0?{...$.exitConditions||{},checks:h}:void 0)},d),a(e,"verify",w=>{let h=w.steps.find($=>$.id===l.id);return h?.checks?.length?h.checks:h?.check?.checks||[]},(w,h)=>{let $=w.steps.find(F=>F.id===l.id);$&&($.checks=h,$.check=void 0)},d),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>P(w=>{w.branches=[...w.branches||[],{name:`branch_${(w.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(w=>{w.onclick=()=>P(h=>{h.branches=(h.branches||[]).filter(($,F)=>F!==Number(w.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(w=>{w.onchange=()=>P(h=>{let $=h.branches?.[Number(w.dataset.brIdx)];if(!$)return;let F=w.dataset.brField;F==="countsTowardLoop"?$.countsTowardLoop=w.checked:F==="name"?$.name=w.value.trim():F==="role"?$.role=w.value:F==="target"&&($.target=w.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>P(w=>{w.exits={...w.exits||{}};let h=Object.keys(w.exits).length+1,$=h===1?"done":`exit_${h}`;for(;w.exits[$]!==void 0;)h++,$=`exit_${h}`;w.exits[$]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(w=>{w.onchange=()=>{let h=w.dataset.sfExitRename,$=w.value.trim();if(!$||$===h){w.value=h;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test($)){M("出口名仅支持字母、数字、下划线和短横线"),w.value=h;return}if(l.exits&&l.exits[$]!==void 0){M(`出口 '${$}' 已存在`),w.value=h;return}P(F=>{if(!F.exits||F.exits[h]===void 0)return;let v={};for(let[E,R]of Object.entries(F.exits))v[E===h?$:E]=R;F.exits=v})}}),e.querySelectorAll("[data-sf-exit]").forEach(w=>{w.onchange=()=>P(h=>{h.exits={...h.exits||{},[w.dataset.sfExit]:w.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(w=>{w.onclick=()=>P(h=>{h.exits&&delete h.exits[w.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(w=>{w.onchange=()=>P(h=>{h[w.dataset.edgeField]=w.value||void 0})})},c=d=>{let{def:l,selectedStepIds:m,readOnly:u,skills:g}=d,f=new Set(m),A=(l.steps||[]).filter(T=>f.has(T.id)),B=A.filter(T=>Dt(T.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${A.length} 个节点</strong>${d.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${A.map(T=>`<span class="tag mono">${s(T.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${A.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${u?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!u&&B>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${B} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${g.map(T=>`<option value="${s(T.canonicalRef)}">[${s(T.layer)}] ${s(T.name||T.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>d.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>d.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>d.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>d.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(T=>{T.onclick=()=>{let D=T.dataset.batchTier||void 0;d.onMutate(k=>{for(let y of k.steps)f.has(y.id)&&Dt(y.kind)==="agent"&&(y.model=D)}),M(`已批量设置 ${B} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",T=>{let D=T.target.value;D&&(d.onMutate(k=>{for(let y of k.steps)if(f.has(y.id)&&Dt(y.kind)==="agent"){let z=[...y.skills||[]];!z.includes(D)&&z.length<5&&z.push(D),y.skills=z}}),M(`已向 ${B} 个节点追加 Skill`))})};return{render(d){if(n(),d.selectedStepIds.length>1)c(d);else if(d.selectedStepIds.length===1){let l=(d.def.steps||[]).find(m=>m.id===d.selectedStepIds[0]);l?r(d,l):o(d)}else o(d)},destroy(){n()}}}var wi=50;function Dn(e){return JSON.parse(JSON.stringify(e))}function ki(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function Ko(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Go(e,t={}){let n=null,a=null,i=[],o=!1,r=[],c=null,d=!1,l="",m="",u="",g=!0,f=null,A="Global",B=!1,T="",D=null,k=null,y=null,z="",_="global",p=!1,b=!1,L=!1,C=!1,N=!1,j=!1,P="",V=null,W=[],w=!1,h=!1,$="canvas",F="author",v="TD",E="pan",R=null,I=[],q=null,x={},U=[],H=[],X=!1,ee=!1,O=null,G=null,te,J=0,ue=null,he=null,me=()=>!!(n&&n.querySelector(".wf-studio")),Z=()=>{window.clearTimeout(te),te=void 0,J++},fe=Q=>Q?JSON.stringify({repoId:Q.activeRepositoryId||"",defaultAdapter:Q.config?.defaultAdapter||"",defaultModel:Q.config?.defaultModel||"",verifyPresets:Q.config?.verifyPresets||[],tiers:Q.userConfig?.modelTiers||null,adapters:(Q.adapters||[]).map(oe=>`${oe.name}:${oe.isAvailable}:${oe.statusSummary||""}`)}):"",Y=()=>{y&&(U.push({def:Dn(y),selectedStepIds:[...I],danglingByStep:Dn(x)}),U.length>wi&&U.shift(),H=[])},ie=async(Q=!1)=>{if(!y)return!1;window.clearTimeout(te),te=void 0;let oe=async()=>{if(!y)return!1;let se=++J;try{let le=await e.serializeWorkflow({definition:y,workflowId:y.id||"custom-flow",scope:_});return se!==J?!1:(z=le.yamlContent||z,C=!1,V=le.preview||null,W=le.diagnostics||[],w=!!le.hasCommandVerify,h=!!le.sessionLocalCompatible,Me(),qe(),!0)}catch(le){return se!==J||(W=[{code:"SERIALIZE_ERROR",message:le.message}],be()),!1}};return Q?await oe():(te=window.setTimeout(()=>{oe()},220),!0)},re=async()=>{let Q=++J;try{let oe=await e.parseWorkflow({yamlContent:z,workflowId:y?.id||void 0,scope:_});return Q!==J?!1:(oe.definition&&(y=oe.definition),p=!!oe.hasComments,V=oe.preview||null,W=oe.diagnostics||[],w=!!oe.hasCommandVerify,h=!!oe.sessionLocalCompatible,Me(),Ue(),oe.valid)}catch(oe){return W=[{code:"PARSE_ERROR",message:oe.message}],be(),!1}},de=async(Q,oe,se={})=>{if(!y)return!1;if(B)return M("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(p&&!b&&!se.skipCommentPrompt){if(!await tt(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;b=!0}return Y(),Q(y),se.nextSelection&&(I=se.nextSelection),se.nextDangling&&(x=se.nextDangling),L=!0,C=!0,ce(),Ue(),ie(!1),!0},ne=Q=>{if(!y||B)return;let oe=Q==="undo"?U:H,se=Q==="undo"?H:U,le=oe.pop();le&&(se.push({def:Dn(y),selectedStepIds:[...I],danglingByStep:Dn(x)}),y=le.def,I=le.selectedStepIds,x=le.danglingByStep,q=null,L=!0,C=!0,ce(),Ue(),ie(!1))},ve=async()=>{if(!d){d=!0;try{let[Q,oe]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);Q?.skills&&(r=Q.skills),oe&&(c=oe),me()&&Ee()}catch{}}},$e=async Q=>{try{let oe=await e.listWorkflows({includeShadowed:!0});if(i=oe.workflows||[],o=!!oe.hasRepoLibrary,!o&&_==="repo"&&(_="global"),f&&!N){let le=i.find(We=>We.canonicalRef===f);le&&T&&le.sourceSha256&&le.sourceSha256!==T&&le.sourceSha256!==k&&(D=le.sourceSha256)}me()&&(lt(),rt());let se=Q||(y?null:f||i[0]?.canonicalRef||null);se&&se!==f?await xe(se,!0):se&&!y&&await xe(se,!0)}catch(oe){if(me()){let se=n.querySelector("#wfStudioList");se&&(se.innerHTML=`<div class="banner banner-err">${s(oe.message)}</div>`)}}},xe=async(Q,oe=!1)=>{if(!(!oe&&L&&!await tt("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){Z();try{let se=await e.getWorkflow(Q);f=se.canonicalRef,A=se.layer,B=!!se.isReadOnly,T=se.sourceSha256||"",D=null,k=null,z=se.yamlContent||"",y=se.definition?Dn(se.definition):null,p=!!se.hasComments,b=!1,_=se.layer==="Repo"&&o?"repo":"global",L=!1,C=!1,N=!1,j=!1,V=se.preview||null,W=se.diagnostics||[],w=!!se.hasCommandVerify,h=typeof se.sessionLocalCompatible=="boolean"?se.sessionLocalCompatible:!!(se.valid&&!se.hasCommandVerify),I=[],q=null,x={},U=[],H=[],R=null,X=!1,ee=!1,y||($="yaml"),t.onSelectedRefChange?.(f),me()&&Se(!0)}catch(se){M(`加载工作流失败：${se.message}`)}}},Ie=async Q=>{if(L&&!await tt("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;Z();let oe=ki(Q);f=null,A=o?"Repo":"Global",B=!1,T="",D=null,k=null,y=oe,_=o?"repo":"global",p=!1,b=!1,L=!0,C=!0,N=!0,j=!1,I=[],q=null,x={},U=[],H=[],R=null,$="canvas",F="author",X=!1,t.onSelectedRefChange?.(null),me()&&Se(!0),await ie(!0)},Oe=async()=>{if(!y)return!1;Z();let Q=(y.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),oe=Q.endsWith("-custom")?`${Q}-2`:`${Q}-custom`;return y=Dn(y),y.id=oe,y.name=`${y.name||Q} (自定义副本)`,f=null,B=!1,T="",D=null,_=o?"repo":"global",A=_==="repo"?"Repo":"Global",L=!0,C=!0,N=!0,F="author",U=[],H=[],t.onSelectedRefChange?.(null),me()&&Se(!1),await ie(!0),M(`已派生自定义副本 ${oe}，可自由编辑并保存`),!0},je=()=>{if(!y||I.length===0){M("请先在画布中选中至少 1 个节点");return}let Q=ra(y,I,f||y.id||"draft");Q&&(No(Q),M(`已复制 ${Q.steps.length} 个节点（可跨工作流粘贴）`),Je())},vt=async(Q=!1)=>{let oe=Ps();if(!oe){M("剪贴板为空，请先在任意工作流中复制节点");return}if(y||await Ie("workflow"),!y)return;if(B){if(!await tt(`当前打开的是只读内置模板 (${f||y.id})。
是否一键派生自定义副本并将剪贴板中的 ${oe.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await Oe()}let se=Q&&I.length===1?I[0]:null,le=qo(y,oe,{anchorStepId:se}),We={...x};for(let[Ve,Mt]of Object.entries(le.danglingByStep))We[Ve]=[...We[Ve]||[],...Mt];await de(Ve=>{Ve.entry=le.nextDef.entry,Ve.inputs=le.nextDef.inputs,Ve.steps=le.nextDef.steps},"智能粘贴节点",{nextSelection:le.pastedStepIds,nextDangling:We})&&($="canvas",F="author",Se(!1),window.requestAnimationFrame(()=>O?.centerOnNodes(le.pastedStepIds)),M(le.summary))},gt=async()=>{if(!y||B)return;if(q){let oe=q;await de(se=>{let le=se.steps.find(We=>We.id===oe.from);le&&(oe.kind==="next"&&le.next===oe.to?le.next=void 0:oe.kind==="onApprove"&&le.onApprove===oe.to?le.onApprove=void 0:oe.kind==="onReject"&&le.onReject===oe.to?le.onReject=void 0:oe.kind==="onPass"&&le.onPass===oe.to?le.onPass=void 0:oe.kind==="onFail"&&le.onFail===oe.to?le.onFail=void 0:oe.kind==="onMergeFail"&&le.onMergeFail===oe.to?le.onMergeFail=void 0:oe.kind==="decisionBranch"&&le.branches?le.branches=le.branches.filter(We=>!(We.target===oe.to&&(!oe.branchName||We.name===oe.branchName))):oe.kind==="subflowExit"&&le.exits&&oe.exitName&&delete le.exits[oe.exitName])},"删除连线"),q=null;return}if(I.length===0)return;let Q=new Set(I);await de(oe=>{oe.steps=oe.steps.filter(se=>!Q.has(se.id));for(let se of oe.steps)if(se.next&&Q.has(se.next)&&(se.next=void 0),se.onApprove&&Q.has(se.onApprove)&&(se.onApprove=void 0),se.onReject&&Q.has(se.onReject)&&(se.onReject=void 0),se.onPass&&Q.has(se.onPass)&&(se.onPass=void 0),se.onFail&&Q.has(se.onFail)&&(se.onFail=void 0),se.onMergeFail&&Q.has(se.onMergeFail)&&(se.onMergeFail=void 0),se.onMaxIterations&&Q.has(se.onMaxIterations)&&(se.onMaxIterations=void 0),se.branches&&(se.branches=se.branches.map(le=>Q.has(le.target)?{...le,target:""}:le)),se.exits)for(let le of Object.keys(se.exits))Q.has(se.exits[le])&&delete se.exits[le];Q.has(oe.entry)&&(oe.entry=oe.steps[0]?.id||"")},"删除选中步骤",{nextSelection:[]});for(let oe of Q)delete x[oe]},De=async Q=>{if(y||await Ie("workflow"),!y)return;if(B){if(!await tt("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await Oe()}let oe=new Set(y.steps.map(ht=>ht.id)),se=1,le=`${Q}_${se}`;for(;oe.has(le);)se++,le=`${Q}_${se}`;let Ge={id:le,title:{agent:"执行步骤",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[Q]||Q,kind:Q};Q==="agent"?(Ge.workspace="isolated",Ge.session="fresh",Ge.prompt="请完成本步骤任务并汇报结果。"):Q==="verify"?(Ge.mode="test_queue",Ge.verifyPreset="default"):Q==="publish"?Ge.mode="push_branch":Q==="deliver"?Ge.mode="auto":Q==="decision"?Ge.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:Q==="subflow"&&(Ge.uses=i.find(ht=>ht.kind==="Subflow")?.canonicalRef||"",Ge.exits={done:""});let Ve=I.length===1?I[0]:null;await de(ht=>{if(ht.steps.push(Ge),ht.entry||(ht.entry=le),Ve){let Te=ht.steps.find(_e=>_e.id===Ve);if(Te){let _e=Dt(Te.kind);_e==="agent"&&!Te.next?Te.next=le:_e==="approval"&&!Te.onApprove?Te.onApprove=le:(_e==="verify"||_e==="publish")&&!Te.onPass&&(Te.onPass=le)}}},`添加节点 ${le}`,{nextSelection:[le]})&&($="canvas",F="author",Se(!1),window.requestAnimationFrame(()=>O?.centerOnNodes([le])))},Ft=async()=>{if(!y||I.length===0)return;let Q=`${(y.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,oe=Uo(y,I,Q,`${y.name||"子流程"} · 提取`);oe&&(L&&!await tt("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(f=null,B=!1,T="",D=null,y=oe,_=o?"repo":"global",A=_==="repo"?"Repo":"Global",Z(),L=!0,C=!0,N=!0,I=[],x={},U=[],H=[],$="canvas",F="author",t.onSelectedRefChange?.(null),Se(!0),await ie(!0),M(`已从选中节点提取子流程 ${oe.id}，请确认 exits 后保存`)))},Ne=async(Q=!1)=>{if($==="yaml")await re();else if(y){let le=n?.querySelector("#wfStudioInspector"),We=document.activeElement;if(le&&We&&le.contains(We)&&(We.blur(),await Promise.resolve()),(C||!z.trim())&&!await ie(!0)){M("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let oe=(y?.id||"").trim();if(!oe){M("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(_==="repo"&&!o){M("当前无活跃仓库，请保存至全局库 (Global)"),_="global";return}if(w&&e.mode==="mcp"){M("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(w&&!j){M("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let se=!Q&&!N&&f===`${_}:${oe}`&&T?T:void 0;try{let le=await e.saveWorkflow({workflowId:oe,yamlContent:z,scope:_,trustCommandVerify:e.mode==="web"&&w&&j,expectedSourceSha256:se});xn(),T=le.sourceSha256||"",f=le.canonicalRef,A=le.layer,B=!1,L=!1,C=!1,N=!1,D=null,k=null,M(`已保存工作流：${le.canonicalRef}`),t.onSelectedRefChange?.(f),await $e(le.canonicalRef),await t.onLibraryChanged?.(),ce(),rt()}catch(le){let We=le;We.status===409||We.code==="WORKFLOW_CONFLICT"||We.message.includes("WORKFLOW_CONFLICT")?(D=We.actualSourceSha256||"updated",rt(),M("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):M(`保存失败：${We.message}`)}},Ke=async()=>{if(!f||B||N)return;let Q=A==="Repo"?"repo":"global";if(await tt(`确定删除工作流 ${f} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){Z();try{await e.deleteWorkflow(f,Q),xn(),M(`已删除工作流：${f}`),f=null,y=null,L=!1,C=!1,await $e(),await t.onLibraryChanged?.()}catch(se){M(`删除失败：${se.message}`)}}},lt=()=>{if(!n)return;let Q=n.querySelector("#wfStudioList");if(!Q)return;let oe=l.trim().toLowerCase(),se=i.filter(le=>!g&&le.shadowedBy||m&&le.layer!==m||u&&le.kind!==u?!1:oe?`${le.canonicalRef} ${le.bareId} ${le.name} ${le.description}`.toLowerCase().includes(oe):!0);if(se.length===0){Q.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}Q.innerHTML=se.map(le=>`
        <button type="button" class="wf-lib-item ${f===le.canonicalRef&&!N?"is-selected":""}" data-studio-ref="${s(le.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(le.name||le.bareId)}</strong>
            ${Ko(le.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(le.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${le.kind==="Subflow"?"子流程":"主流程"}</span>
            ${le.isReadOnly?'<span class="tag">只读</span>':""}
            ${le.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${le.shadowedBy?`<span class="tag tag-warn">被 ${s(le.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),Q.querySelectorAll("[data-studio-ref]").forEach(le=>{le.onclick=()=>{let We=le.dataset.studioRef;We&&xe(We)}})},Je=()=>{if(!n)return;let Q=n.querySelector("#wfClipboardTray");if(!Q)return;let oe=Ps();if(!oe){Q.classList.add("hidden"),Q.innerHTML="";return}let se=I.length===1;Q.classList.remove("hidden"),Q.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${oe.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(oe.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${se?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(I[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,Q.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{vt(!1)}),Q.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{vt(!0)}),Q.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{Fo()})},rt=()=>{if(!n)return;let Q=n.querySelector("#wfDiskConflictBanner");if(Q){if(!D){Q.classList.add("hidden"),Q.innerHTML="";return}Q.classList.remove("hidden"),Q.innerHTML=`
      <span>⚠ 磁盘版本已更新${L?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${L?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,Q.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{f&&xe(f,!0)}),Q.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{Ne(!0)}),Q.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{k=D,D=null,rt()})}},be=()=>{if(!n)return;let Q=n.querySelector("#wfStudioDiagBar");if(!Q)return;if(W.length===0){Q.classList.add("hidden"),Q.innerHTML="";return}let oe=W.filter(se=>!se.isWarning).length;Q.classList.remove("hidden"),Q.innerHTML=`
      <div class="wf-diag-chips">
        ${W.slice(0,6).map(se=>`
          <button type="button" class="wf-diag-chip ${se.isWarning?"is-warn":"is-err"}" data-diag-step="${s(se.stepId||"")}" title="${s(se.message)}">
            ${se.isWarning?"⚠":"✕"} [${s(se.code)}] ${se.stepId?`${s(se.stepId)}: `:""}${s(se.message)}
          </button>
        `).join("")}
        ${W.length>6?`<span class="text-muted" style="font-size:11px;">+${W.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${oe>0?`${oe} 错误`:"仅警告"}</span>
    `,Q.querySelectorAll("[data-diag-step]").forEach(se=>{se.onclick=()=>{let le=se.dataset.diagStep?.split("/")[0];!le||!y||y.steps.some(We=>We.id===le)&&(I=[le],$="canvas",Se(!1),O?.centerOnNodes([le]))}})},ce=()=>{if(!n)return;let Q=n.querySelector("#wfStudioTitle"),oe=n.querySelector("#wfStudioMeta");Q&&(Q.innerHTML=`
        <span>${s(y?.name||y?.id||"未选择工作流")}</span>
        ${L?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${Ko(A)}
        ${B?'<span class="tag">只读</span>':""}
      `),oe&&(oe.textContent=f||(y?`${_}:${y.id} (草稿)`:""));let se=n.querySelector("#wfUndoBtn"),le=n.querySelector("#wfRedoBtn");se&&(se.disabled=B||U.length===0),le&&(le.disabled=B||H.length===0);let We=n.querySelector("#wfSaveBtn"),Ge=n.querySelector("#wfForkBtn"),Ve=n.querySelector("#wfDeleteBtn"),Mt=n.querySelector("#wfRunLocalBtn"),ht=n.querySelector("#wfSaveScopeSel");if(We&&(We.classList.toggle("hidden",B),We.disabled=w&&e.mode==="mcp"),Ge&&Ge.classList.toggle("hidden",!B),Ve&&Ve.classList.toggle("hidden",B||N||!f),Mt){let st=!!(f&&!L&&h&&(y?.kind||"workflow").toLowerCase()!=="subflow");Mt.classList.toggle("hidden",!st)}if(ht){ht.classList.toggle("hidden",B);let st=ht.querySelector('option[value="repo"]');st&&(st.disabled=!o),ht.value=_}let Te=n.querySelector("#wfTrustBar");if(Te){Te.classList.toggle("hidden",!w||B);let st=Te.querySelector("#wfStudioTrustCommandVerify"),nt=Te.querySelector("#wfStudioTrustHint");st&&(st.disabled=e.mode==="mcp",st.checked=j),nt&&(nt.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(st=>{st.classList.toggle("active",st.dataset.studioPane===$)}),n.querySelectorAll("[data-graph-mode]").forEach(st=>{st.classList.toggle("active",st.dataset.graphMode===F)});let _e=n.querySelector("#wfDirToggleBtn");_e&&(_e.textContent=v==="TD"?"方向: 纵向":"方向: 横向");let ke=n.querySelector("#wfToolToggleBtn");ke&&(ke.textContent=E==="pan"?"抓手":"框选"),Je()},Me=()=>{if(!n)return;let Q=n.querySelector("#wfStudioYamlEditor");Q&&(Q.readOnly=B,document.activeElement!==Q&&(Q.value=z));let oe=n.querySelector("#wfStudioMermaidPre");oe&&(oe.textContent=V?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),be(),ce()},Ee=()=>{if(!G||!y)return;let Q=i.filter(oe=>oe.kind==="Subflow");G.render({transport:e,boardState:a,def:y,selectedStepIds:I,readOnly:B,skills:r,schema:c,subflows:Q,danglingByStep:x,onMutate:(oe,se)=>{de(oe,se)},onSelectSteps:oe=>{I=oe,Ue()},onResolveDangling:(oe,se,le)=>{de(We=>{let Ge=We.steps.find(Ve=>Ve.id===oe);if(Ge)if(se.edgeKind==="next")Ge.next=le;else if(se.edgeKind==="onApprove")Ge.onApprove=le;else if(se.edgeKind==="onReject")Ge.onReject=le;else if(se.edgeKind==="onPass")Ge.onPass=le;else if(se.edgeKind==="onFail")Ge.onFail=le;else if(se.edgeKind==="onMergeFail")Ge.onMergeFail=le;else if(se.edgeKind==="onMaxIterations")Ge.onMaxIterations=le;else if(se.edgeKind==="decisionBranch"&&Ge.branches){let Ve=Ge.branches.find(Mt=>Mt.name===se.branchName);Ve&&(Ve.target=le)}else se.edgeKind==="subflowExit"&&se.exitName&&(Ge.exits={...Ge.exits||{},[se.exitName]:le})},"重连悬空边"),x[oe]=(x[oe]||[]).filter(We=>We!==se),x[oe].length===0&&delete x[oe]},onDismissDangling:(oe,se)=>{x[oe]=(x[oe]||[]).filter((le,We)=>We!==se),x[oe].length===0&&delete x[oe],Ue()},onCopySelection:je,onDeleteSelection:()=>{gt()},onSaveAsSubflow:()=>{Ft()},onForkWorkflow:()=>{Oe()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{ee=!1,Be()}})},qe=(Q=!1)=>{if(n){if(O&&(y||V)){let oe=F==="flattened"&&V?fn(V,y,W):y?Ca(y,W,x):fn(V,null,W);O.render(oe,{direction:v,readOnly:B||F==="flattened",selectedStepIds:I,selectedEdgeId:q?.id||null,fitIfFirst:Q})}Je()}},Ue=(Q=!1)=>{n&&(qe(Q),Ee())},Be=()=>{if(!n)return;let Q=n.querySelector(".wf-studio");Q&&(Q.classList.toggle("is-lib-open",X),Q.classList.toggle("is-sheet-open",ee))},Se=(Q=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",$!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",$!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",$!=="mermaid"),lt(),ce(),rt(),Me(),Ue(Q),Be())},Pe=()=>`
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
  `,dt=Q=>{let oe=Q.querySelector("#wfPaneCanvas"),se=Q.querySelector("#wfStudioInspector");O=Cn(oe,{mode:"studio",direction:v,readOnly:B,initialViewport:R,onSelectionChange:(Te,_e)=>{I=Te,q=_e,Te.length>0&&Q.clientWidth<720&&(ee=!0,Be()),Ee(),Je()},onConnectPort:(Te,_e,ke)=>{!y||B||F==="flattened"||(de(st=>{let nt=st.steps.find(ae=>ae.id===Te);if(nt){if(_e==="next")nt.next=ke;else if(_e==="onApprove")nt.onApprove=ke;else if(_e==="onReject")nt.onReject=ke;else if(_e==="onPass")nt.onPass=ke;else if(_e==="onFail")nt.onFail=ke;else if(_e==="onMergeFail")nt.onMergeFail=ke;else if(_e==="decisionBranch"){nt.branches=[...nt.branches||[]];let ae=nt.branches.find(S=>!S.target);ae?ae.target=ke:nt.branches.push({name:`to_${ke}`,target:ke,role:"pass"})}else if(_e==="subflowExit"){let ae={...nt.exits||{}},S=Object.entries(ae).find(([,pe])=>!pe||!String(pe).trim()),K=S?S[0]:"done";ae[K]=ke,nt.exits=ae}}},`连接 ${Te} → ${ke}`),x[Te]&&(x[Te]=x[Te].filter(st=>st.edgeKind!==_e),x[Te].length===0&&delete x[Te]))},onDeleteEdge:Te=>{q=Te,gt()},onNodeDoubleClick:Te=>{I=[Te],ee=!0,Be(),Ee()},onViewportChange:Te=>{R=Te}}),O.setInteractionTool(E),G=zo(se);let le=Q.querySelector("#wfStudioSearch");le.oninput=()=>{l=le.value,lt()};let We=Q.querySelector("#wfStudioLayerFilter");We.onchange=()=>{m=We.value,lt()};let Ge=Q.querySelector("#wfStudioKindFilter");Ge.onchange=()=>{u=Ge.value,lt()};let Ve=Q.querySelector("#wfStudioIncludeShadowed");Ve.onchange=()=>{g=Ve.checked,lt()},Q.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{Ie("workflow")}),Q.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{Ie("subflow")}),Q.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{xn(),$e()}),Q.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{X=!X,Be()}),Q.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{X=!1,Be()}),Q.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{X=!1,Be()}),Q.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{ee=!ee,Be()}),Q.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{Ne(!1)}),Q.querySelector("#wfForkBtn")?.addEventListener("click",()=>{Oe()}),Q.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Ke()}),Q.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{f&&t.onStartSessionLocal?.(f)}),Q.querySelector("#wfSaveScopeSel")?.addEventListener("change",Te=>{_=Te.target.value==="repo"&&o?"repo":"global"}),Q.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",Te=>{j=Te.target.checked}),Q.querySelectorAll("[data-studio-pane]").forEach(Te=>{Te.onclick=()=>{let _e=Te.dataset.studioPane;if(_e===$)return;let ke=$==="yaml";$=_e,Se(!1),ke&&L&&re()}}),Q.querySelectorAll("[data-graph-mode]").forEach(Te=>{Te.onclick=()=>{let _e=Te.dataset.graphMode;_e!==F&&(F=_e,_e==="flattened"&&!V&&y?ie(!0):(ce(),Ue(!1)))}}),Q.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{v=v==="TD"?"LR":"TD",ce(),Ue(!1),window.requestAnimationFrame(()=>O?.fitToView())}),Q.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{E=E==="pan"?"select":"pan",O?.setInteractionTool(E),ce()}),Q.querySelector("#wfFitBtn")?.addEventListener("click",()=>O?.fitToView()),Q.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>O?.zoomBy(1.18)),Q.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>O?.zoomBy(1/1.18)),Q.querySelector("#wfUndoBtn")?.addEventListener("click",()=>ne("undo")),Q.querySelector("#wfRedoBtn")?.addEventListener("click",()=>ne("redo"));let Mt=Q.querySelector("#wfAddStepSel");Mt.onchange=()=>{let Te=Mt.value;Mt.value="",Te&&De(Te)};let ht=Q.querySelector("#wfStudioYamlEditor");ht.oninput=()=>{Z(),z=ht.value,B||(L=!0,C=!1,ce())},Q.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{re().then(Te=>{M(Te?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),Q.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{bt(z,"已复制工作流 YAML")}),Q.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{V?.mermaid&&bt(V.mermaid,"已复制 Mermaid 源码")}),ue=Do(()=>{me()&&Je()}),he=Te=>{if(!me()||Nn()!==null)return;let _e=Te.target,ke=_e?.tagName;if(ke==="INPUT"||ke==="TEXTAREA"||ke==="SELECT"||!!_e?.isContentEditable){(Te.ctrlKey||Te.metaKey)&&Te.key.toLowerCase()==="s"&&(Te.preventDefault(),Ne(!1));return}let nt=Te.ctrlKey||Te.metaKey,ae=Te.key.toLowerCase();nt&&ae==="z"&&!Te.shiftKey?(Te.preventDefault(),ne("undo")):nt&&ae==="z"&&Te.shiftKey||nt&&ae==="y"?(Te.preventDefault(),ne("redo")):nt&&ae==="c"&&I.length>0?(Te.preventDefault(),je()):nt&&ae==="v"&&Ps()?(Te.preventDefault(),vt(!1)):nt&&ae==="s"?(Te.preventDefault(),Ne(!1)):nt&&ae==="a"&&$==="canvas"&&y?(Te.preventDefault(),I=(y.steps||[]).map(S=>S.id),Ue(!1)):(Te.key==="Delete"||Te.key==="Backspace")&&$==="canvas"&&!B&&(I.length>0||q)?(Te.preventDefault(),gt()):!nt&&Te.key==="0"&&$==="canvas"?(Te.preventDefault(),O?.fitToView()):Te.key==="Escape"&&(ee?(ee=!1,Be()):X?(X=!1,Be()):(I.length>0||q)&&(I=[],q=null,Ue(!1)))},window.addEventListener("keydown",he)},Le=()=>{Z(),O&&(R=O.getViewport(),O.destroy(),O=null),G&&(G.destroy(),G=null),ue&&(ue(),ue=null),he&&(window.removeEventListener("keydown",he),he=null),n=null};return{async mount(Q,oe,se){Le(),a=oe,P=fe(oe),n=Q,Q.className="wf-studio-host",Q.innerHTML=Pe(),dt(Q),ve(),y&&(!se||se===f)?(Se(!1),$e()):await $e(se||f)},unmount:Le,updateBoardState(Q){if(a=Q,!me())return;let oe=fe(Q);if(oe===P)return;P=oe;let se=n?.querySelector("#wfStudioInspector");se&&document.activeElement&&se.contains(document.activeElement)||Ee()},async openRef(Q){Q&&Q!==f&&await xe(Q)},async refreshCatalogOnly(){me()&&await $e()},resetForRepositoryChange(){Z(),d=!1,r=[],c=null,P="",A==="Repo"&&(f=null,y=null,z="",L=!1,C=!1,N=!1,T="",D=null,k=null,I=[],q=null,x={}),me()&&(ve(),$e())},getSelectedRef(){return f},hasUnsavedDraft(){return L}}}function Qo(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function Bs(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function Yo(e){bo();let t=null,n=null,a=null,i=null,o=Qo(),r=o.view||"board",c=o.ref||null,d=!1,l=!1,m=new Set,u=new Set,g=null,f=!0,A="24h",B=new Map,T=0,D=!1,k,y="",z="",_="",p=null,b=!1,L=!1,C="",N="normal",j="",P={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},V=document.getElementById("mainContent"),W=document.getElementById("systemAlertBar"),w=document.getElementById("batchActionBar"),h=document.getElementById("repoPopover"),$=document.getElementById("queuePopover"),F=document.getElementById("resourcePopover"),v=document.getElementById("toolsMenuPopover"),E=document.getElementById("filterPopover"),R=document.getElementById("repoBadge"),I=document.querySelector(".view-switch"),q=document.getElementById("queuePillBtn"),x=document.getElementById("resourcePillBtn"),U=document.getElementById("toolsMenuBtn"),H=document.getElementById("moreFilterBtn"),X=document.getElementById("refreshBtn"),ee=document.getElementById("createBtn"),O=document.querySelector(".filterbar"),G=document.getElementById("filterTimePreset"),te=document.getElementById("customTimeWrap"),J=document.getElementById("filterCustomFrom"),ue=document.getElementById("filterCustomTo"),he=document.getElementById("filterTerminalOnly"),me=document.getElementById("filterTagSelect"),Z=document.getElementById("filterIncludeChildTags"),fe=document.getElementById("filterSearch"),Y=document.getElementById("filterCountBadge"),ie=document.getElementById("clearFilterBtn"),re=document.getElementById("activeFilterCount"),de=document.getElementById("archiveBoxBtn"),ne=document.getElementById("sessionLocalBtn"),ve=document.getElementById("sessionLocalBadge"),$e=()=>{X.innerHTML=`${ye("refresh",13)}<span>刷新</span>`,ee.innerHTML=`${ye("plus",13)}<span>新建</span>`,v.querySelectorAll("[data-menu-icon]").forEach(K=>{let pe=K.dataset.menuIcon;if(pe){let we=K.textContent||"";K.innerHTML=`${ye(pe,14)}<span>${s(we)}</span>`}});let S={system:"monitor",light:"sun",dark:"moon"};v.querySelectorAll("[data-theme-pref]").forEach(K=>{let pe=K.dataset.themePref,we=K.textContent||"";K.innerHTML=`${ye(S[pe],12)}<span>${s(we)}</span>`})},xe=()=>{let S=yo(),K=Ys();v.querySelectorAll("[data-theme-pref]").forEach(pe=>{pe.classList.toggle("active",pe.dataset.themePref===S)}),U.title=`外观主题（${Js(S,K)}）、调度管理、仓库与维护`};$e(),xe(),ko(()=>{xe(),r==="timeline"&&t&&n&&se(t)&&Ve()}),v.querySelectorAll("[data-theme-pref]").forEach(S=>{S.onclick=()=>{let K=S.dataset.themePref,pe=wo(K);M(`已切换主题：${Js(K,pe)}`)}}),Ka();let Ie=S=>{for(let K of[h,$,F,v,E])K!==S&&K.classList.add("hidden")},Oe=()=>{vt(),Da(),xn(),rt.reset(),Ee.resetCaches(),l=!1,m.clear(),u.clear(),g=null,B.clear(),P.selectedTagId=null,P.search="",me.value="",fe.value="",n=null,a=null,y="",z="",_="",qe.resetForRepositoryChange()},je=so(e,{onRepositoryChanged:async()=>{Oe(),await ke(!1,!0)},onUserConfigUpdated:async()=>{await ke(!1,!0)}}),vt=()=>{i=null,Ha(),Fe("detailDrawer")};Ye({id:"detailDrawer",onClose:vt,hasUnsavedChanges:Wa,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Ye({id:"attachModal",onClose:()=>Fe("attachModal"),hasUnsavedChanges:()=>{let S=document.getElementById("attachModal");if(!S||S.classList.contains("hidden"))return!1;let K=document.getElementById("inAttachSessionId").value.trim(),pe=document.getElementById("inAttachTitle").value.trim(),we=document.getElementById("inAttachDesc").value.trim();return!!(K||pe||we)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Ye({id:"perfPlanModal",onClose:()=>Fe("perfPlanModal")}),Ye({id:"fastForwardModal",onClose:()=>Fe("fastForwardModal")});let gt=()=>{je.open(t,"user")},De=mo(e,async()=>{await ke(!1,!0)},gt),Ft=va(e,async S=>{S&&(u.clear(),g=null),await ke(!1,!0)},gt),Ne=po(e,async()=>{await ke(!1,!0)}),Ke=Qa(e,async()=>{await ke(!1,!0)},gt),lt=Va(e),Je=Ga(e),rt=fo(e,(S,K)=>{se(t)&&De.openCreate(t,null,{title:S,description:K})}),be=ro(e,{onOpenUpdateFeedSettings:()=>{je.open(t,"user")},onReconnectingChange:(S,K)=>{L=S,C=K||"新版服务正在重启，预计 2~10 秒自动重连...";let pe=(t?.snapshot?.scheduledTasks||[]).filter(we=>we.hasOverlapWarning);We(pe)},onStatusLoaded:S=>{let K=document.getElementById("menuUpdateMeta");if(K){let pe=wt(S.currentVersion);K.textContent=S.lastCheck?.hasUpdate?`${pe} · 有新版`:pe}},onUpdateCompleted:async()=>{await ke(!1,!0)}}),ce=lo(e,{onLifecycleModeChange:(S,K)=>{N=S,j=K||"";let pe=(t?.snapshot?.scheduledTasks||[]).filter(we=>we.hasOverlapWarning);We(pe)},onRestartCompleted:async()=>{await ke(!1,!0)}}),Me=ao(e,async()=>{await ke(!1,!0)},S=>{_e(S,!1)},gt),Ee=oo(e,{onCountsChanged:(S,K)=>{let pe=document.getElementById("menuSessionLocalMeta");pe&&(pe.textContent=K>0?`⚠ ${K} 待审`:S>0?`${S} 运行`:""),K>0?(ve.textContent=String(K),ve.classList.remove("hidden"),ne.classList.add("btn-warn")):S>0?(ve.textContent=String(S),ve.classList.remove("hidden"),ne.classList.remove("btn-warn")):(ve.classList.add("hidden"),ne.classList.remove("btn-warn"))},onOpenLibrary:S=>{Ue(S)}}),qe=Go(e,{onLibraryChanged:async()=>{await ke(!1,!0)},onStartSessionLocal:S=>{Ee.open(S)},onSelectedRefChange:S=>{r==="workflows"&&Bs("workflows",S)},onOpenUserTierConfig:gt});function Ue(S){S&&(c=S),r!=="workflows"?(r="workflows",Bs("workflows",S||qe.getSelectedRef()),Ve()):S&&(Bs("workflows",S),qe.openRef(S))}let Be={onSelectTask:S=>{_e(S,!1)},onUpdateRuntime:async(S,K,pe,we,Re)=>{try{await e.updateRuntime(S,K,pe,we,Re),Re&&M("已手动解除合并独占锁"),await ke(!1,!0)}catch(Ce){M(`更新运行配置失败：${Ce.message}`)}},onProbeAntigravity:async()=>{try{let S=await e.probeAntigravity();return M(S.message||(S.connected?"Antigravity 连接正常":"Antigravity 未连接")),await ke(!1,!0),S}catch(S){return M(`检测 Antigravity 连接失败：${S.message}`),null}},onConnectAntigravity:async S=>{try{let K=await e.connectAntigravity(S);return M(K.message||(K.connected?"Antigravity 已连接":"Antigravity 连接失败")),K.connected&&await ke(!1,!0),K}catch(K){return M(`连接 Antigravity 失败：${K.message}`),null}},onProbeAdapter:async S=>{try{let K=await e.probeAdapter(S),pe=K.connected?`${S} 连接正常`:`${S} 未连接`,we=typeof K.syncedModelCount=="number"&&K.syncedModelCount>0?`（已同步 ${K.syncedModelCount} 个模型）`:"";return M(`${K.message||pe}${we}`),await ke(!1,!0),K}catch(K){return M(`检测 ${S} 连接失败：${K.message}`),null}},onRefreshAdapterModels:async S=>{try{let K=await e.refreshAdapterModels(S),pe=K.models?.length??0;return M(`已刷新 ${K.adapterName||S} 模型列表（共 ${pe} 个模型）`),await ke(!1,!0),K}catch(K){return M(`刷新 ${S} 模型失败：${K.message}`),null}},onApplyPerformancePreset:async S=>{try{let K=await e.applyPerformancePreset(S,!1);M(K.record.succeeded?`已应用性能预设「${K.record.presetName}」：${K.record.summary}`:`预设「${K.record.presetName}」部分失败：${K.record.errorMessage||K.record.summary}`),await ke(!1,!0)}catch(K){M(`应用性能预设失败：${K.message}`)}},onOpenPerformancePlanModal:()=>{Ie(),Pe()},onOpenTestProfilerModal:()=>{Ie(),se(t)&&rt.open(t)},onShowToast:S=>{M(S)}},Se={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async S=>{let K=await e.setPerformancePlanEnabled(S);return await ke(!0,!0),K},onSavePreset:async S=>{let K=await e.savePerformancePreset(S);return await ke(!0,!0),K.snapshot},onDeletePreset:async S=>{let K=await e.deletePerformancePreset(S);return await ke(!0,!0),K},onApplyPreset:async(S,K)=>{let pe=await e.applyPerformancePreset(S,K);return await ke(!0,!0),pe},onSaveRule:async S=>{let K=await e.savePerformanceRule(S);return await ke(!0,!0),K.snapshot},onDeleteRule:async S=>{let K=await e.deletePerformanceRule(S);return await ke(!0,!0),K},onToggleRule:async(S,K)=>{let pe=await e.togglePerformanceRule(S,K);return await ke(!0,!0),pe.snapshot},onApplyTemplate:async S=>{let K=await e.applyPerformanceTemplate(S);return await ke(!0,!0),K},onConfirm:(S,K,pe="确定",we=!1)=>tt(K,S,pe,we),onShowToast:S=>M(S)};async function Pe(){ze("perfPlanModal");try{t?.performancePlan&&Tt(t.performancePlan,Se);let S=await e.getPerformancePlans();Tt(S,Se)}catch(S){M(`加载性能计划失败：${S.message}`)}}function dt(){if(!t||!t.snapshot){M("请先添加或选择一个 Git 仓库");return}let S=document.getElementById("fastForwardTargetHint");S&&(S.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,ze("fastForwardModal")}async function Le(){try{if(!se(t)){M("请先添加或选择一个 Git 仓库");return}r!=="board"&&(r="board"),l?Ve():(l=!0,await ke(!1,!0)),window.requestAnimationFrame(()=>{Io(V,"archived")})}catch(S){M(`跳转归档区失败：${S.message}`)}}function Q(S){let K=S.snapshot?(()=>{let{generatedAtUtc:pe,...we}=S.snapshot;return we})():null;return JSON.stringify({hasActiveRepository:S.hasActiveRepository!==!1&&!!S.snapshot,activeRepositoryId:S.activeRepositoryId??null,repositories:S.repositories??[],userConfig:S.userConfig??null,snapshot:K,adapters:S.adapters,modelsByAdapter:S.modelsByAdapter,connectedWaiterTaskIds:S.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:S.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:S.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:S.pendingMergeRetryTaskIds,testQueue:S.testQueue,mergeQueue:S.mergeQueue,performancePlan:S.performancePlan})}function oe(S,K){if(t){M(`${S}：${K}`);return}Hn(V),V.className="tree-page",V.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(S)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(K)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let pe=document.getElementById("retryBootBtn");pe&&(pe.onclick=()=>{ke(!1,!0)})}function se(S){return!!(S&&S.hasActiveRepository!==!1&&S.snapshot)}function le(){if(!t)return;let S=t.repositories||[],K=document.getElementById("menuRepoMgrMeta");K&&(K.textContent=S.length>0?`${S.length} 仓库`:"未添加");let pe=document.getElementById("menuPerfPlanMeta");if(pe){let et=t.performancePlan;et?et.enabled?et.nextTrigger?pe.textContent=`下次 ${et.nextTrigger.displayText}`:pe.textContent=(et.presets||[]).length>0?`${et.presets.length} 预设`:"":pe.textContent="已停用":pe.textContent=""}if(!se(t)){R.textContent=S.length>0?`选择仓库 (${S.length}) ▾`:"+ 添加 / 新建仓库 ▾",I.classList.remove("hidden"),O.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),L||N!=="normal"?We([]):W.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let et=(t.adapters||[]).filter(Rs=>Rs.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${et}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",q.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),de.textContent="已归档 (0)",de.classList.add("hidden"),F.classList.contains("hidden")||Ss(F,t,Be),h.classList.contains("hidden")||xs(h,t,nt);return}I.classList.remove("hidden"),O.classList.toggle("hidden",r==="workflows"),document.getElementById("pauseDispatchBtn").classList.remove("hidden"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:we,testQueue:Re,mergeQueue:Ce}=t;R.textContent=`${we.repositoryName} · ${we.baseBranch} ▾`;let Qe=Math.max(1,we.totalLogicalProcessors??16),It=we.testMaxCpuCores??0,ct=It>0&&It<Qe?`${It}核`:"满核",At=document.getElementById("slotLiveDot");At.className=we.dispatchPaused?"live-dot is-warn":we.activeSlotCount>0?"live-dot is-run":"live-dot";let Rt=t.performancePlan?.currentMaxCpuPerformancePercent,Nt=Rt!=null&&Rt<100?` · CPU ${Rt}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${we.activeSlotCount}/${we.maxConcurrency} · ${ct}${Nt}`;let Bt=t.performancePlan?.recentEvents?.[0];b?Bt&&Bt.eventId!==p&&(p=Bt.eventId,Bt.triggerSource==="schedule"&&M(`性能计划已自动触发「${Bt.presetName}」：${Bt.summary}`)):(b=!0,p=Bt?.eventId||null);let sn=Ce?.active,Xe=Ce?.queued?.length??0,kn=Re?.running||[],pn=Re?.queued?.length??0,Ae=document.getElementById("queueLiveDot"),mt=document.getElementById("queuePillText");if(q.classList.remove("is-active","is-test-running","is-warn"),sn){q.classList.add("is-active"),Ae.className="live-dot is-merge";let et=Xe+pn;mt.textContent=`合入 #${sn.taskId} ${sn.stageLabel}${et>0?` (+${et})`:""}`}else if(kn.length>0){q.classList.add("is-test-running"),Ae.className="live-dot is-test";let et=kn[0],Rs=(et.totalStepCount||0)>0?` ${Math.min(et.currentStepIndex||(et.completedStepCount||0)+1,et.totalStepCount)}/${et.totalStepCount}`:"",tr=et.estimatedRemainingMs?` ~${ot(et.estimatedRemainingMs)}`:"",ca=Math.max(0,kn.length-1)+pn+Xe;mt.textContent=`测试 #${et.taskId}${Rs}${tr}${ca>0?` (+${ca})`:""}`}else Xe>0||pn>0?(q.classList.add("is-warn"),Ae.className="live-dot is-warn",mt.textContent=`队列等待 ${Xe+pn}`):(Ae.className="live-dot",mt.textContent="验证空闲");let Ht=document.getElementById("pauseDispatchBtn");Ht.innerHTML=we.dispatchPaused?`${ye("play",12)}<span>恢复</span>`:`${ye("pause",12)}<span>暂停</span>`,Ht.className=we.dispatchPaused?"btn btn-warn btn-sm":"btn btn-sm";let $n=we.scheduledTasks||[],Wn=$n.filter(et=>et.hasOverlapWarning),ia=$n.filter(et=>et.enabled).length;document.getElementById("menuScheduleMeta").textContent=Wn.length>0?`⚠ ${Wn.length} 告警`:ia>0?`${ia} 启用`:"";let Ls=document.getElementById("toolsAlertBadge");Wn.length>0?(Ls.textContent=String(Wn.length),Ls.classList.remove("hidden")):Ls.classList.add("hidden");let Jo=we.archivedTaskCount??0;de.textContent=`已归档 (${Jo})`,de.classList.toggle("hidden",r!=="board");let Xo=qt(we.tags||[]),Zo=P.selectedTagId!==null?String(P.selectedTagId):"";me.innerHTML=['<option value="">全部标签</option>',...Xo.map(et=>`<option value="${et.tag.id}">${"　".repeat(et.depth)}${s(et.tag.name)}</option>`)].join(""),me.value=Zo;let Sn=0;P.timePreset!=="all"&&Sn++,P.filterTerminalOnly||Sn++,P.includeChildTags||Sn++,re.textContent=String(Sn),re.classList.toggle("hidden",Sn===0);let er=Sn>0||!!P.search.trim()||P.selectedTagId!==null;ie.classList.toggle("hidden",!er);let la=Array.isArray(we.tasks)?we.tasks:[],As=we.activeTotalTaskCount??la.filter(et=>!et.isArchived).length,da=la.filter(et=>!et.isArchived).length;Y.textContent=da===As?`活跃 ${As} 条`:`显示 ${da} / ${As} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",r==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",r==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",r==="workflows"),We(Wn),Ge(),$.classList.contains("hidden")||Vs($,t,Be),F.classList.contains("hidden")||Ss(F,t,Be),h.classList.contains("hidden")||xs(h,t,nt)}function We(S){if(L){W.classList.add("is-reconnecting"),W.classList.remove("hidden"),W.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(C||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let Ce=W.querySelector("#alertOpenUpdateModalBtn");Ce&&(Ce.onclick=()=>be.open());return}if(N==="restarting"){W.classList.add("is-reconnecting"),W.classList.remove("hidden"),W.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ye("refresh",12)}<span>${s(j||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let Ce=W.querySelector("#alertOpenSystemModalBtn");Ce&&(Ce.onclick=()=>ce.open());return}if(N==="stopped"){W.classList.remove("is-reconnecting"),W.classList.remove("hidden"),W.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ye("power",12)}<span>${s(j||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let Ce=W.querySelector("#alertOpenSystemModalBtn");Ce&&(Ce.onclick=()=>ce.open());let Qe=W.querySelector("#alertReconnectSystemBtn");Qe&&(Qe.onclick=()=>{ce.reconnect()});return}if(W.classList.remove("is-reconnecting"),!t||!se(t)){W.classList.add("hidden"),W.innerHTML="";return}let{snapshot:K}=t,pe=[];K.mergeLockTaskId&&pe.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${K.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ye("lock",12)}<span>合并独占中 #${K.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let Ce of S)pe.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Ce.lastTaskId||0}" title="${s(Ce.overlapWarningMessage||"")}">
          ${ye("alert",12)}<span>定时「${s(Ce.name)}」阻塞（跳 ${Ce.skippedCount} 次）</span>
        </button>
      `);let we=K.staleSessionTaskIds||[];if(we.length>0&&pe.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${we[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ye("alert",12)}<span>${we.length} 个会话空闲疑卡住（#${we.slice(0,3).join(", #")}${we.length>3?"…":""}）</span>
        </button>
      `),pe.length===0){W.classList.add("hidden"),W.innerHTML="";return}W.classList.remove("hidden"),W.innerHTML=`
      <div class="alert-strip-items">${pe.join("")}</div>
      ${S.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `,W.querySelectorAll("[data-alert-unlock-lock]").forEach(Ce=>{Ce.onclick=()=>{let Qe=Number(Ce.dataset.alertUnlockLock);(async()=>await tt(`确定手动解除工单 #${Qe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&Be.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),W.querySelectorAll("[data-alert-schedule-task]").forEach(Ce=>{Ce.onclick=()=>{let Qe=Number(Ce.dataset.alertScheduleTask);Qe>0?_e(Qe,!1):t&&Me.open(t)}}),W.querySelectorAll("[data-alert-jump-task]").forEach(Ce=>{Ce.onclick=()=>{_e(Number(Ce.dataset.alertJumpTask),!1)}});let Re=W.querySelector("#alertOpenScheduleBtn");Re&&(Re.onclick=()=>{t&&Me.open(t)})}function Ge(){if(!t||!se(t)||r!=="board"){w.classList.add("hidden"),w.innerHTML="";return}let S=t.snapshot.tasks||[],K=new Map(S.map(Ae=>[Ae.id,Ae]));for(let Ae of[...u])K.has(Ae)||u.delete(Ae);if(u.size===0){w.classList.add("hidden"),w.innerHTML="";return}let pe=[...u].map(Ae=>K.get(Ae)).filter(Ae=>!!Ae),we=pe.filter(Ae=>Ae.status!=="Done"&&Ae.status!=="Cancelled"),Re=pe.filter(Ae=>!Ae.isArchived&&Ae.status==="Draft"),Ce=pe.filter(Ae=>!Ae.isArchived&&(Ae.status==="Failed"||Ae.status==="Cancelled")),Qe=pe.filter(Ae=>!Ae.isArchived),It=pe.filter(Ae=>!!Ae.isArchived),ct=pe.filter(Ae=>!Ae.isArchived&&Ae.status!=="Done"&&Ae.status!=="Cancelled"),At=S.filter(Ae=>!Ae.isArchived&&["Draft","Blocked","Queued"].includes(Ae.status));w.classList.remove("hidden"),w.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${pe.length}</strong> 条工单</span>
        ${At.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${At.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${S.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${we.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ye("edit",12)}<span>批量编辑${we.length>0?` (${we.length})`:""}</span></button>
        ${Re.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ye("play",12)}<span>发布 (${Re.length})</span></button>`:""}
        ${Ce.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ye("rotate-ccw",12)}<span>重激活 (${Ce.length})</span></button>`:""}
        ${Qe.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ye("archive",12)}<span>归档 (${Qe.length})</span></button>`:""}
        ${It.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ye("archive-restore",12)}<span>恢复 (${It.length})</span></button>`:""}
        ${ct.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ye("x",12)}<span>撤销 (${ct.length})</span></button>`:""}
      </div>
    `;let Rt=w.querySelector("#batchSelectNotStartedBtn");Rt&&(Rt.onclick=()=>{u.clear();for(let Ae of At)u.add(Ae.id);Ve()}),w.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let Ae of S)u.add(Ae.id);Ve()},w.querySelector("#batchClearSelectionBtn").onclick=()=>{u.clear(),g=null,Ve()};let Nt=w.querySelector("#batchOpenEditBtn");Nt&&(Nt.onclick=()=>{t&&pe.length>0&&Ft.open(t,pe)});let Bt=w.querySelector("#batchPublishBtn");Bt&&(Bt.onclick=()=>{(async()=>{try{let Ae=await e.batchUpdateTasks({taskIds:Re.map(mt=>mt.id),publishDrafts:!0});M(Ae.message||`已批量发布 ${Ae.updatedCount} 条草稿工单`),u.clear(),await ke(!1,!0)}catch(Ae){M(`批量发布失败：${Ae.message}`)}})()});let sn=w.querySelector("#batchRetryBtn");sn&&(sn.onclick=()=>{(async()=>{let Ae=0,mt=0;for(let Ht of Ce)try{await e.retryTask(Ht.id),Ae++}catch{mt++}M(mt===0?`已批量重新激活 ${Ae} 条工单`:`已重新激活 ${Ae} 条工单，${mt} 条失败`),u.clear(),await ke(!1,!0)})()});let Xe=w.querySelector("#batchArchiveBtn");Xe&&(Xe.onclick=()=>{(async()=>{if(await tt(`确定批量归档已选的 ${Qe.length} 条工单吗？`,"批量归档工单","确认归档"))try{let mt=Qe.map($n=>$n.id),Ht=await e.archiveTasksBatch(mt,!0);i!==null&&mt.includes(i)&&vt(),M(Ht.message||`已批量归档 ${mt.length} 条工单`),u.clear(),await ke(!1,!0)}catch(mt){M(`批量归档失败：${mt.message}`)}})()});let kn=w.querySelector("#batchUnarchiveBtn");kn&&(kn.onclick=()=>{(async()=>{try{let Ae=It.map(Ht=>Ht.id),mt=await e.archiveTasksBatch(Ae,!1);M(mt.message||`已批量恢复 ${Ae.length} 条工单`),u.clear(),await ke(!1,!0)}catch(Ae){M(`批量恢复失败：${Ae.message}`)}})()});let pn=w.querySelector("#batchCancelBtn");pn&&(pn.onclick=()=>{(async()=>{if(!await tt(`确定批量撤销已选的 ${ct.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let mt=0,Ht=0;for(let $n of ct)try{await e.cancelTask($n.id,"KeepDependentsBlocked",!1),mt++}catch{Ht++}M(Ht===0?`已批量撤销 ${mt} 条工单`:`已撤销 ${mt} 条工单，${Ht} 条失败`),u.clear(),await ke(!1,!0)})()})}function Ve(){if(t){if(le(),r==="workflows"){w.classList.add("hidden"),Hn(V);let S=c;c=null,d?(qe.updateBoardState(t),S&&qe.openRef(S)):(d=!0,qe.mount(V,t,S)),vn();return}if(d&&(qe.unmount(),d=!1),!se(t)){w.classList.add("hidden"),Hn(V),no(V,t,e,{onRepositoryChanged:async()=>{Oe(),await ke(!1,!0)},onUserConfigUpdated:async()=>{await ke(!1,!0)},onOpenWorkflowLibrary:()=>{Ue()},onOpenSessionLocal:()=>{Ee.open()}});return}r==="board"?Eo(V,t,{archivedSectionExpanded:l,collapsedTaskIds:m,selectedTaskIds:u},{onSelectTask:S=>{_e(S,!1)},onToggleTaskSelection:(S,K,pe,we)=>{if(pe&&g!==null&&we.length>0){let Re=we.indexOf(g),Ce=we.indexOf(S);if(Re>=0&&Ce>=0){let Qe=Math.min(Re,Ce),It=Math.max(Re,Ce);for(let ct=Qe;ct<=It;ct++)K?u.add(we[ct]):u.delete(we[ct])}else K?u.add(S):u.delete(S)}else K?u.add(S):u.delete(S);g=S,Ve()},onToggleSectionSelection:(S,K)=>{for(let pe of S)K?u.add(pe):u.delete(pe);Ve()},onOpenTaskFolder:S=>{(async()=>{try{let K=await e.openTaskStorageFolder(S);M(K.message||`已打开工单 #${S} 文件空间`)}catch(K){M(`打开文件空间失败：${K.message}`)}})()},onForceWake:S=>{(async()=>{try{await e.forceWake(S,"用户从看板卡片点击强制唤醒"),M(`工单 #${S} 已强制唤醒`),await ke(!1,!0)}catch(K){M(`强制唤醒失败：${K.message}`)}})()},onApprovePlan:S=>{(async()=>{try{await e.approvePlan(S,!0),M(`工单 #${S} 已批准并开工`),await ke(!1,!0)}catch(K){M(`批准失败：${K.message}`)}})()},onRetryTask:S=>{(async()=>{try{await e.retryTask(S),M(`工单 #${S} 已重新激活`),await ke(!1,!0)}catch(K){M(`重新激活失败：${K.message}`)}})()},onStartTaskNow:S=>{(async()=>{try{await e.startTaskNow(S),M(`工单 #${S} 已手动开始执行`),await ke(!1,!0)}catch(K){M(`手动开始执行失败：${K.message}`)}})()},onArchiveTask:(S,K)=>{(async()=>{try{let pe=await e.archiveTask(S,K);M(pe.message||(K?`工单 #${S} 已归档`:`工单 #${S} 已取消归档`)),K&&i===S&&vt(),await ke(!1,!0)}catch(pe){M(`归档操作失败：${pe.message}`)}})()},onBulkArchiveDone:S=>{S.length&&(async()=>{M(`正在归档 ${S.length} 条已完成工单...`);try{let K=await e.archiveTasksBatch(S,!0);i!==null&&S.includes(i)&&vt(),M(K.message||`已归档 ${K.archivedTaskCount??S.length} 条已完成工单`),await ke(!1,!0)}catch(K){M(`批量归档失败：${K.message}`)}})()},onToggleTreeNode:S=>{m.has(S)?m.delete(S):m.add(S),Ve()},onSetTreeCollapsedAll:(S,K)=>{for(let pe of S)K?m.add(pe):m.delete(pe);Ve()},onToggleArchivedSection:()=>{l=!l,ke(!1,!0)}}):(Hn(V),n?Lo(V,n,t.snapshot.tags||[],{onSelectTask:S=>{_e(S,!1)},includeArchived:f,onToggleIncludeArchived:()=>{f=!f,ke(!1,!0)},rangePreset:P.timePreset!=="all"?P.timePreset==="custom"?"custom":P.timePreset:A,onChangeRangePreset:S=>{A=S,P.timePreset!=="all"&&(P.timePreset="all",G.value="all",te.classList.add("hidden")),ke(!1,!0)},ledgerReport:a}):(V.className="tree-page",V.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),vn(),De.refresh(t),Ft.refresh(t),Ne.refresh(t),Ke.refresh(t),Me.refresh(t)}}function Mt(S,K){if(B.delete(S),B.set(S,K),B.size>40){let pe=B.keys().next().value;pe!==void 0&&B.delete(pe)}}function ht(S){let K=t?.snapshot;if(!K)return null;let pe=K.tasks||[],we=pe.find(Xe=>Xe.id===S);if(!we)return null;let Re=new Map(pe.map(Xe=>[Xe.id,Xe])),Ce=new Map((K.tags||[]).map(Xe=>[Xe.id,Xe])),Qe=we.parentTaskId?Re.get(we.parentTaskId)??null:null,It=pe.filter(Xe=>Xe.parentTaskId===S),ct=pe.filter(Xe=>(Xe.dependencyIds||[]).includes(S)),At=(we.dependencyIds||[]).map(Xe=>Re.get(Xe)).filter(Xe=>!!Xe).map(Xe=>({taskId:Xe.id,title:Xe.title,status:Xe.status,mergedCommitHash:Xe.mergedCommitHash??null})),Rt=(we.tagIds||[]).map(Xe=>Ce.get(Xe)).filter(Xe=>!!Xe),Nt=t?.testQueue,sn=[...Nt?.running||[],...Nt?.queued||[],...Nt?.recentCompleted||[]].find(Xe=>Xe.taskId===S)??null;return{detail:{task:we,parentTask:Qe,subtasks:It,subtaskProgress:K.subtaskProgressByTaskId?.[String(S)]??null,tags:Rt,prerequisites:At,dependents:ct,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:K.unreadMessageCounts?.[String(S)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(S),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(S),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(S),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(S),isStaleSession:(K.staleSessionTaskIds||[]).includes(S),sessionActivity:K.sessionActivities?.[String(S)]??null,latestTestRun:sn}}function Te(S){if(!S?.detail?.task)throw new Error("工单详情数据不完整");let K=new Map((t?.snapshot?.tasks||[]).map(Re=>[Re.id,Re])),pe=t?.mergeQueue?.active??null,we=t?.mergeQueue?.queued?.find(Re=>Re.taskId===S.detail.task.id);Fa(S,e,{onRefresh:()=>ke(!0,!0),onSelectTask:Re=>{_e(Re,!1)},onEditTask:(Re,Ce)=>{t&&De.openEdit(t,Re,Ce)},onCreateSubtask:Re=>{t&&De.openCreate(t,Re)},onOpenDocument:Re=>{lt.openDocument(Re)},onOpenTaskLogs:Re=>{Je.openLiveLogs(Re)},onOpenTestLogFile:Re=>{let Ce=Re.startsWith("run-")?`${Re}.log`:`run-${Re}.log`;Je.openLogFile("test",Ce)},onCloseDrawer:vt},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:K,activeMerge:pe,mergeQueueEntry:we}),vn()}async function _e(S,K){if(K){let we=document.getElementById("detailDrawer");if(!we||we.classList.contains("hidden"))return}let pe=++T;if(i=S,!K){let we=B.get(S),Re=!1;if(we)try{Te(we),Re=!0}catch{B.delete(S)}if(!Re)try{let Ce=ht(S);if(Ce){Te(Ce);let Qe=document.getElementById("detailSlotEvents");Qe&&(Qe.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let we=await e.getTask(S);if(pe!==T||i!==S)return;if(!we?.detail?.task)throw new Error("服务端返回的工单详情格式异常");Te(we),Mt(S,we)}catch(we){if(L||N!=="normal")return;!K&&pe===T&&i===S&&M(`读取详情失败：${we.message}`)}}async function ke(S=!1,K=!1){if(!D&&!(S&&N==="stopped")){D=!0;try{let pe=Ws(P,l),we=await e.getSnapshot(pe),Re=Q(we),Ce=K||!t||Re!==y;t=we,y=Re;let Qe=!1;if(r==="timeline"&&se(t)){let It=P.timePreset==="all"?{...P,timePreset:A}:P,ct=Ws(It,f),[At,Rt]=await Promise.all([e.getTimeline(ct),e.getLedgerAnalytics({fromUtc:ct.fromUtc,toUtc:ct.toUtc}).catch(()=>null)]),Nt=JSON.stringify(At),Bt=JSON.stringify(Rt);Qe=K||!n||Nt!==z||Bt!==_,n=At,a=Rt,z=Nt,_=Bt}Ce||Qe?Ve():le(),i!==null&&se(t)&&await _e(i,!0),r==="workflows"&&d&&qe.refreshCatalogOnly(),Ee.refreshIfOpen()}catch(pe){if(L||N!=="normal")return;let we=pe.message||String(pe);t?S||M(`刷新失败：${we}`):oe("暂时无法读取 AgentBoard 数据（将自动重试）",we)}finally{D=!1}}}let st=(S,K,pe,we="auto")=>{let Re=S.classList.contains("hidden");if(Ie(S),!Re){S.classList.add("hidden");return}pe&&pe(),S.classList.remove("hidden"),Xa(S,K,we)},nt={onSwitchRepo:async S=>{try{let K=await e.switchRepository(S);M(`已切换仓库：${K.repository.name}`),Oe(),await ke(!1,!0)}catch(K){M(`切换仓库失败：${K.message}`)}},onOpenManager:S=>{je.open(t,S)}};R.onclick=S=>{S.stopPropagation(),st(h,R,()=>{t&&xs(h,t,nt)},"left")},q.onclick=S=>{if(S.stopPropagation(),!se(t)){je.open(t,"repos");return}st($,q,()=>{t&&Vs($,t,Be)},"right")},x.onclick=S=>{S.stopPropagation(),st(F,x,()=>{t&&Ss(F,t,Be)},"right")},U.onclick=S=>{S.stopPropagation(),st(v,U,void 0,"right")},H.onclick=S=>{S.stopPropagation(),st(E,H,void 0,"left")},window.addEventListener("resize",()=>Ie()),document.addEventListener("click",S=>{let K=S.target;!h.contains(K)&&!$.contains(K)&&!F.contains(K)&&!v.contains(K)&&!E.contains(K)&&Ie()}),X.onclick=()=>{ke(!1,!0)},ee.onclick=()=>{Ie(),se(t)&&De.openCreate(t,null)},ne.onclick=()=>{Ie(),Ee.open()},de.onclick=()=>{Ie(),Le()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{Ie(),Ue()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{Ie(),Ee.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{Ie(),je.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{Ie(),Pe()},document.getElementById("menuTestProfilerBtn").onclick=()=>{Ie(),se(t)?rt.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuFastForwardMainBtn").onclick=()=>{Ie(),dt()},document.getElementById("menuScheduleBtn").onclick=()=>{Ie(),se(t)?Me.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{Ie(),se(t)?Ne.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{Ie(),se(t)?Ke.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{Ie(),Je.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{Ie(),be.open()},document.getElementById("menuSystemBtn").onclick=()=>{Ie(),ce.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(Ie(),!se(t)){M("请先添加或选择一个 Git 仓库");return}ze("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Fe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Fe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Fe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Fe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Fe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let S=document.getElementById("confirmFastForwardBtn"),K=document.getElementById("fastForwardCleanUntracked").checked;S.disabled=!0,S.textContent="正在快进...",e.fastForwardMain(K).then(pe=>(Fe("fastForwardModal"),M(pe.message||"本地 main 已快进至远端"),ke(!1,!0))).catch(pe=>{M(`快进本地 main 失败：${pe.message}`)}).finally(()=>{S.disabled=!1,S.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{rs("detailDrawer","button")};let ae=S=>{r!==S&&(r=S,Bs(S,S==="workflows"?qe.getSelectedRef():null),Ve(),S==="timeline"&&ke(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>ae("board"),document.getElementById("viewTimelineBtn").onclick=()=>ae("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>ae("workflows"),window.addEventListener("hashchange",()=>{let S=Qo();S.view&&(S.view==="workflows"?Ue(S.ref):ae(S.view))}),document.getElementById("pauseDispatchBtn").onclick=()=>{if(!se(t))return;let S=!t.snapshot.dispatchPaused;Be.onUpdateRuntime(S).then(()=>{M(S?"已暂停自动派发新任务":"已恢复自动派发")}).catch(K=>{M(`更新派发状态失败：${K.message}`)})},G.onchange=()=>{P.timePreset=G.value,te.classList.toggle("hidden",P.timePreset!=="custom"),ke(!1,!0)},J.onchange=()=>{P.customFrom=J.value,ke(!1,!0)},ue.onchange=()=>{P.customTo=ue.value,ke(!1,!0)},he.onchange=()=>{P.filterTerminalOnly=he.checked,ke(!1,!0)},me.onchange=()=>{P.selectedTagId=me.value?Number(me.value):null,ke(!1,!0)},Z.onchange=()=>{P.includeChildTags=Z.checked,ke(!1,!0)},fe.oninput=()=>{P.search=fe.value,window.clearTimeout(k),k=window.setTimeout(()=>{ke(!0,!0)},250)},ie.onclick=()=>{P.timePreset="all",P.customFrom="",P.customTo="",P.filterTerminalOnly=!0,P.search="",P.selectedTagId=null,P.includeChildTags=!0,G.value="all",te.classList.add("hidden"),J.value="",ue.value="",he.checked=!0,me.value="",Z.checked=!0,fe.value="",ke(!1,!0)},document.getElementById("attachForm").addEventListener("submit",S=>{S.preventDefault(),(async()=>{try{let K=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Fe("attachModal"),M(`已绑定现有会话为工单 #${K.id}`),await ke(!1,!0)}catch(K){M(`绑定失败：${K.message}`)}})()}),window.addEventListener("keydown",S=>{if(S.key==="Escape"){Ie(),Nn()===null&&u.size>0&&(u.clear(),g=null,Ve());return}if(Nn()!==null)return;let K=S.target?.tagName;K==="INPUT"||K==="TEXTAREA"||K==="SELECT"||S.ctrlKey||S.metaKey||S.altKey||(S.key==="/"?r!=="workflows"&&(S.preventDefault(),fe.focus(),fe.select()):S.key==="1"?ae("board"):S.key==="2"?ae("timeline"):S.key==="3"&&ae("workflows"))}),window.addEventListener("error",S=>{oe("看板脚本运行异常",S.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",S=>{if(L||N!=="normal")return;let K=S.reason instanceof Error?S.reason.message:String(S.reason??"未知异步错误");oe("看板异步请求异常",K)}),(async()=>{try{await e.connect(S=>{!S||typeof S!="object"||!("snapshot"in S)&&!("hasActiveRepository"in S)||(t=S,y=Q(S),Ve())},()=>{ke(!0,!1)},S=>{let K=document.getElementById("bootSubText");K&&!t&&(K.textContent=S)}),t||await ke(!1,!0),be.loadInitialStatus()}catch(S){oe("连接 AgentBoard 失败",S.message||String(S))}})()}function Pt(e){let t=new URLSearchParams;for(let[a,i]of Object.entries(e))i==null||i===""||(Array.isArray(i)?i.length>0&&t.set(a,i.join(",")):t.set(a,String(i)));let n=t.toString();return n?`?${n}`:""}async function ge(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),i={};if(a)try{i=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let o=new Error(typeof i.error=="string"&&i.error||`请求失败（HTTP ${n.status}）`);throw o.status=n.status,typeof i.code=="string"&&(o.code=i.code),typeof i.actualSourceSha256=="string"&&(o.actualSourceSha256=i.actualSourceSha256),o}return i}var Cs=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;autoSyncStopped=!1;openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null);let t=new EventSource("/api/events");this.eventSource=t,t.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),t.onerror=()=>{t.close(),this.eventSource===t&&(this.eventSource=null),this.autoSyncStopped||(this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null)}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ge(`/api/board${Pt(t)}`)}listArchivedTasks(t){return ge(`/api/tasks/archived${Pt(t)}`)}getTask(t){return ge(`/api/tasks/${t}`)}createTask(t){return ge("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ge(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ge("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ge("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ge(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ge(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n){return ge(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify({launchNewSession:n})})}submitForMerge(t,n){return ge(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n})})}completeTask(t,n){return ge(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n})})}recordParentAudit(t,n){return ge(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ge(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ge(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ge(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ge(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ge("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,i){return ge(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...i?{reason:i}:{}})})}listWorkflows(t={}){return ge(`/api/workflows${Pt(t)}`)}getWorkflow(t){return ge(`/api/workflows/item${Pt({ref:t})}`)}parseWorkflow(t){return ge("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ge("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ge("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ge("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ge("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ge(`/api/workflows/item${Pt({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ge(`/api/skills${Pt(t)}`)}getWorkflowSchema(){return ge("/api/workflows/schema")}listWorkflowRuns(t={}){return ge(`/api/workflows/runs${Pt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ge("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ge(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ge(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ge(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ge(`/api/analytics/timeline${Pt(t)}`)}getLedgerAnalytics(t={}){return ge(`/api/analytics/ledger${Pt(t)}`)}inspectCommits(t){return ge(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,i){return ge(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:i&&i.length>0?i:[]})})}ackMessages(t){return ge(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let i=await fetch("/api/attachments",{method:"POST",body:a}),o=await i.text(),r={};if(o)try{r=JSON.parse(o)}catch{throw i.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${i.status}）`)}if(!i.ok)throw new Error(typeof r.error=="string"&&r.error||`上传附件失败（HTTP ${i.status}）`);return r}deleteAttachment(t){return ge(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(i=>encodeURIComponent(i)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ge(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ge(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ge(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ge(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ge(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let i=this.encodeTaskFileUrl(t,n),o=document.createElement("a");o.href=`${i}?download=1`,o.download=a||n.split("/").pop()||"file",o.rel="noopener",document.body.appendChild(o),o.click(),o.remove()}queryLogs(t={}){return ge(`/api/logs${Pt(t)}`)}listLogFiles(t="all"){return ge(`/api/logs/files${Pt({kind:t})}`)}readLogFileTail(t,n,a=400){return ge(`/api/logs/files/content${Pt({kind:t,file:n,tailLines:a})}`)}createTag(t){return ge("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ge(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ge(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ge("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,i){return ge("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:i})})}deleteModel(t,n){return ge(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,i,o){return ge("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:i,clearMergeLock:o})})}async listOrphanWorktrees(){let t=await ge("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ge("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ge("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ge("/api/performance-plans")}setPerformancePlanEnabled(t){return ge("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ge("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ge(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ge(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ge("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ge(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ge(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ge("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ge("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ge(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ge(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ge(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ge(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ge(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ge("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ge("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ge(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ge(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ge("/api/repos")}addOrCreateRepository(t){return ge("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ge(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ge(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ge(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ge("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ge(`/api/fs/browse${Pt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ge("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ge("/api/update/status")}checkForUpdates(){return ge("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ge("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ge("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ge("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ge("/api/system/status")}restartSystem(){return ge("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ge("/api/system/stop",{method:"POST",body:"{}"})}getTestProfiler(t=15,n=15){return ge(`/api/tests/profiler${Pt({top:t,recentRuns:n})}`)}previewSmartTest(t){return ge(`/api/tests/smart-config/preview${Pt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ge("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}};Yo(new Cs);})();
