"use strict";(()=>{var $r={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function ve(e,t=14,n=""){let a=$r[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg>`}var Sr=1e3,xr=10,Gs=new Map,Rt=[],bs=new Map,mo=!1;function Aa(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function fo(){Rt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Sr+t*xr))})}function Tr(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function go(){mo||(mo=!0,window.addEventListener("keydown",e=>{if(Rt.length===0)return;let t=Rt[Rt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){Rt.pop();return}if(e.key==="Escape"){if(Gs.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Js(t.id,"escape");return}if(e.key==="Tab"){let a=Aa(n);if(a.length===0)return;let r=a[0],i=a[a.length-1],o=document.activeElement;!o||!n.contains(o)?(e.preventDefault(),(e.shiftKey?i:r).focus()):e.shiftKey&&o===r?(e.preventDefault(),i.focus()):!e.shiftKey&&o===i&&(e.preventDefault(),r.focus())}},!0))}function Je(e){go(),Gs.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let a=n.pointerType!=="mouse"||n.button===0;bs.set(e.id,a&&n.target===t)}),t.addEventListener("pointercancel",()=>{bs.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let a=bs.get(e.id)===!0;bs.set(e.id,!1),a&&n.target===t&&Js(e.id,"backdrop")}))}function Ve(e,t){go(),Gs.has(e)||Je({id:e});let n=document.getElementById(e);if(!n)return;let a=Rt.findIndex(o=>o.id===e),r=null;if(a>=0)r=Rt[a].openerEl,Rt.splice(a,1);else{let o=document.activeElement;o&&!n.contains(o)&&(r=o)}if(Rt.push({id:e,openerEl:r}),fo(),n.classList.remove("hidden"),t?.focusSelector){let o=n.querySelector(t.focusSelector);if(o){o.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let o=n.querySelector("[autofocus]")||Aa(n)[0];o?o.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function We(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),bs.delete(e);let n=Rt.findIndex(r=>r.id===e),a=null;if(n>=0&&(a=Rt[n].openerEl,Rt.splice(n,1)),fo(),a&&a.isConnected&&Rt.length===0)a.focus();else if(Rt.length>0){let r=document.getElementById(Rt[Rt.length-1].id);r&&!r.contains(document.activeElement)&&Aa(r)[0]?.focus()}}function Js(e,t="button"){let n=Gs.get(e),a=document.getElementById(e);return!a||a.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Tr(a),M(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),a.classList.contains("hidden")||We(e)):We(e),!0)}function sn(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function ws(){for(let e=Rt.length-1;e>=0;e--){let t=Rt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}var yo={Approved:"已批准",Pending:"待审批",Rejected:"已驳回",Superseded:"已失效/终态关闭"},ks={None:"无",RebaseConflict:"变基冲突",VerifyFailed:"验证失败",PushRejected:"推送被拒",WorkspaceInvalid:"工作区无效",InternalError:"内部异常",DeliveryVerificationFailed:"交付校验失败",TransientNetworkFailed:"纯网络抖动故障"};function Qs(e,t){let n=(e||"").trim(),a=t?.slice().reverse().find(i=>i.kind==="MergeFailed"||i.kind==="DeliveryMismatch"),r=`${n}
${a?.message||""}`;return r.trim()?/TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(r)?{kind:"TransientNetworkFailed",label:ks.TransientNetworkFailed,isTransientNetwork:!0,hint:"远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。"}:/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(r)?{kind:"DeliveryVerificationFailed",label:ks.DeliveryVerificationFailed,isTransientNetwork:!1,hint:"交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。"}:/推送被拒|PUSH_REJECTED/i.test(r)?{kind:"PushRejected",label:ks.PushRejected,isTransientNetwork:!1,hint:"上游主干已推进导致推送被拒，需同步最新主干后重交卷。"}:/变基冲突|REBASE_CONFLICT/i.test(r)?{kind:"RebaseConflict",label:ks.RebaseConflict,isTransientNetwork:!1,hint:"合入主干时发生代码变基冲突，需解决冲突后重新验证提交。"}:/验证失败|VerifyFailed|测试失败/i.test(r)?{kind:"VerifyFailed",label:ks.VerifyFailed,isTransientNetwork:!1,hint:"合入前构建或测试验证未通过，需修复代码或测试后重新提交。"}:null:null}function bt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let a=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(a)return a;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var Mt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},es={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},bo={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function Ys(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":Mt[e]||e}function s(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function un(e){return e?e.slice(0,10):""}function Ze(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function Xs(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${a} ${r}:${i}`}function Zs(e,t){let n=new Date(e),a=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${a}:${r}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${a}:${r}`}function Ra(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),a=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${a} ${r}:${i}:${o}`}function ft(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),a=t%60;if(n<60)return a>0?`${n}m ${a}s`:`${n}m`;let r=Math.floor(n/60),i=n%60;return i>0?`${r}h ${i}m`:`${r}h`}function ct(e){return e==null||!Number.isFinite(e)?"":ft(Math.max(0,e)/1e3)}function ea(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${ft(t)}`}var ho=4500,Mr=1e4;function Er(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function M(e,t){let n=document.getElementById("toast");if(!n)return;let a=t?.isError??Er(e),r=t?.durationMs??(a?Mr:ho);n._duration=r;let i=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??ho)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",a);let u=a?`<span class="toast-icon toast-icon-err">${ve("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${ve("check",15)}</span>`;n.innerHTML=`${u}<span class="toast-text">${s(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${ve("x",13)}</button>`;let h=n.querySelector(".toast-close-btn");h&&(h.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function gt(e,t="已复制"){if(!navigator.clipboard){M(e);return}navigator.clipboard.writeText(e).then(()=>M(`${t}：${e}`)).catch(()=>M(e))}function an(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let u=o.parentId&&n.has(o.parentId)?o.parentId:null,h=t.get(u)||[];h.push(o),t.set(u,h)}for(let o of t.values())o.sort((u,h)=>u.sortOrder-h.sortOrder||u.id-h.id);let a=[],r=new Set,i=(o,u,h)=>{let c=t.get(o)||[];for(let d of c){if(r.has(d.id))continue;r.add(d.id);let g=h?`${h} / ${d.name}`:d.name;a.push({tag:d,depth:u,fullPath:g}),i(d.id,u+1,g)}};return i(null,0,""),a}function Ha(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},a=new Date,r=new Date(Math.ceil(a.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(a.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(a.getFullYear(),a.getMonth(),a.getDate());n.fromUtc=i.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(a.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var $s=null,vo=!1;function Qe(e,t="确认操作",n="确定",a=!1){let r=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),u=document.getElementById("confirmModalOkBtn"),h=document.getElementById("confirmModalCancelBtn"),c=document.getElementById("confirmModalCloseBtn");return!r||!i||!o||!u||!h||!c?Promise.resolve(!1):($s&&$s(!1),vo||(vo=!0,Je({id:"confirmModal",onClose:()=>{$s?.(!1)}})),i.textContent=t,o.textContent=e,u.textContent=n,u.className=a?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(d=>{let g=!1,f=m=>{g||(g=!0,$s=null,u.onclick=null,h.onclick=null,c.onclick=null,We("confirmModal"),d(m))};$s=f,u.onclick=()=>f(!0),h.onclick=()=>f(!1),c.onclick=()=>f(!1),Ve("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function Ss(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function xs(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function Ir(e){let t=!1,n=!1;for(let a=0;a<e.length;a++){let r=e[a];if(r==="'"&&!n)t=!t;else if(r==='"'&&!t)n=!n;else if(r==="#"&&!t&&!n&&(a===0||/\s/.test(e[a-1])))return e.slice(0,a).trim()}return e.trim()}function Br(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],a=!1,r=-1,i=-1,o=null;for(let u of t){let h=u.trim();if(!h||h.startsWith("#"))continue;let c=u.length-u.trimStart().length;if(!a){c===0&&/^inputs\s*:\s*(#.*)?$/.test(h)&&(a=!0,r=c);continue}if(c<=r)break;let d=Ir(h),g=d.indexOf(":");if(g<=0)continue;let f=d.slice(0,g).trim(),m=d.slice(g+1).trim();o===null||c<=i?(o&&n.push(o),i=c,o={name:xs(f),type:"string",required:!1,defaultValue:m?xs(m):void 0}):o&&(f==="type"&&m?o.type=xs(m):f==="required"?o.required=m.toLowerCase()==="true":f==="default"&&m!=="null"&&m!=="~"?o.defaultValue=xs(m):f==="description"&&m&&(o.description=xs(m)))}return o&&n.push(o),n}function Pr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function pn(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function mn(e,t,n="— 请选择工作流模板 —"){let a=e.filter(u=>!u.kind||u.kind==="Workflow"),r=a.length>0?a:e,i=[`<option value="">${s(n)}</option>`],o=!!(t&&r.some(u=>u.canonicalRef===t));t&&!o&&i.push(`<option value="${s(t)}">${s(t)} (已配置)</option>`);for(let u of r)i.push(`<option value="${s(u.canonicalRef)}">${s(Pr(u))}</option>`);return i.join("")}function Ln(e,t,n,a){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let o=t[i.name]??i.defaultValue??"",u=i.required?' <span style="color:var(--err);">*</span>':"",h=i.description?`<span class="text-faint" style="font-size:11px;">${s(i.description)}</span>`:"",c=`${a}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${s(i.name)}${u} <code class="text-faint">(${s(i.type||"string")})</code></span>
        <input id="${s(c)}" type="text" data-wf-input="${s(i.name)}" value="${s(o)}" placeholder="${s(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${h}
      </label>
    `}).join("")}</div>`}function _t(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let a=n.dataset.wfInput;a&&(t[a]=n.value)}),t}function An(e){let t={};for(let[n,a]of Object.entries(e)){let r=n.trim();r&&a!==""&&(t[r]=a)}return Object.keys(t).length>0?t:void 0}var Wa=new Map,Fa=new Map;function ts(){Wa.clear(),Fa.clear()}function Na(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function on(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function fn(e,t,n=!1){let a=t??"__global__";if(!n){let o=Wa.get(a);if(o)return o}let r=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(r?.workflows)?r.workflows:[];return Wa.set(a,i),i}async function gn(e,t,n=!1){if(!t)return[];let a=n?void 0:Fa.get(t);if(a)return a;let r=await e.getWorkflow(t),i;return r.definition&&r.definition.inputs&&typeof r.definition.inputs=="object"?i=Object.entries(r.definition.inputs).map(([o,u])=>({name:o,type:u?.type||"string",required:!!u?.required,defaultValue:u?.default!=null?String(u.default):"",description:u?.description||""})):i=Br(r.yamlContent),Fa.set(t,i),i}function Cn(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Da(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function wo(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function ko(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function $o(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${ko(e)}`,cls:n}}function Cr(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let a=e.metrics?.[n],r=e.metricDeltas?.[n],i=r!==void 0?$o(r):null;return`<span class="wf-kpi-chip">${s(n)}=${s(ko(a))}${i?` <span class="wf-kpi-delta ${i.cls}">(${s(i.text)})</span>`:""}</span>`}).join("")}function Lr(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,a])=>{if(a==null||!Number.isFinite(a))return`<span class="wf-kpi-chip">${s(n)}: —</span>`;let r=$o(a);return`<span class="wf-kpi-chip">${s(n)}: <span class="wf-kpi-delta ${r.cls}">${s(r.text)}/1M</span></span>`}).join("")}function ta(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${s(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
        总 Token <strong>${s(Cn(i))}</strong>
        <span class="text-faint">(${s(Cn(e.totalInputTokens))} in / ${s(Cn(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${s(wo(r))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${s(Cn(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${s(Da(e.totalEstimatedCostUsd))}</strong>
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
            ${a.map(c=>{let d=[c.startCheckpointId?`起:${c.startCheckpointId}`:"",c.endCheckpointId?`止:${c.endCheckpointId}`:""].filter(Boolean).join(" · "),g=c.durationSeconds!=null&&Number.isFinite(c.durationSeconds)?ft(c.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${s(d||`第 ${c.roundIndex} 轮`)}">
                    <strong>R${c.roundIndex}</strong>
                    ${d?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${c.stepExecutionCount}</td>
                  <td class="mono">${s(g)}</td>
                  <td class="mono" title="输入 ${c.inputTokens} / 输出 ${c.outputTokens}">${s(Cn(c.inputTokens))} / ${s(Cn(c.outputTokens))}</td>
                  <td class="mono" title="缓存 ${c.cachedTokens} / 总输入 ${c.inputTokens}">${s(wo(c.cacheHitRate))}${c.cachedTokens>0?` <span class="text-faint">(${s(Cn(c.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${s(Da(c.estimatedCostUsd))}</td>
                  <td>${Cr(c)}</td>
                  <td>${Lr(c)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',h=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(c=>`<span class="tag mono" title="${s(`${c.adapterName}/${c.model} · ${c.stepExecutionCount} 步 · cache ${c.cachedTokens}`)}">${s(c.model)}: ${s(Cn(c.inputTokens+c.outputTokens))} · ${s(Da(c.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${o}
      ${u}
      ${h}
    </div>
  `}var ss=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function qn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function Ts(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let a=e?.userConfig?.modelTiers?.[t],r=bt(e),i=a?.adapterName&&a.adapterName!=="auto"?a.adapterName:r,o=e?.adapters?.find(d=>d.name.toLowerCase()===i.toLowerCase()),u=a?.model?.trim()||t,c=(e?.modelsByAdapter?.[i]||[]).find(d=>d.modelId.toLowerCase()===u.toLowerCase());return{tier:t,isConfigured:!!(a?.adapterName?.trim()||a?.model?.trim()),configuredAdapterName:a?.adapterName?.trim()||"",configuredModel:a?.model?.trim()||"",adapterName:i,adapterDisplayName:o?.displayName||i,model:u,modelDisplayName:c?.displayName||u}}function Rn(e,t,n,a){let r=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),o=qn(i),u=ss.map(c=>{let d=Ts(t,c.key),g=d.isConfigured&&d.adapterName.toLowerCase()===r&&d.model.toLowerCase()===i,f=o===c.key&&(r==="auto"||r===""||!d.isConfigured),m=g||f,E=d.isConfigured?`${d.adapterDisplayName} · ${d.modelDisplayName}`:"未配置（点配置）",W=d.isConfigured?`${c.label} 档位 → ${d.adapterDisplayName} (${d.adapterName}) / ${d.modelDisplayName} (${d.model})`:`${c.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${c.badgeClass}${m?" is-active":""}${d.isConfigured?"":" is-unconfigured"}" data-tier-key="${c.key}" title="${s(W)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${s(c.label)}</span>
          ${m?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${s(E)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${u}</div>
      ${a.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${ve("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(c=>{c.onclick=()=>{let d=c.dataset.tierKey,g=Ts(t,d);a.onSelectTier(d,g)}});let h=e.querySelector(".tier-config-link");h&&a.onOpenTierConfig&&(h.onclick=()=>a.onOpenTierConfig?.())}var Ar={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Rr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Hr(e){return Ar[e]||e||"模型"}var ns=null;function Nt(e,t){let n=t.boardState,a=t.adapterName||"",r=t.value??"",i=!!t.allowEmpty,o=t.emptyLabel||"（留空 / 跟随默认）",u=!!t.includeTierOptions,h=t.allowCustom!==!1,c=!!t.allowSaveCustom,d=t.placeholder||"选择模型...",g=!1,f=!1,m=!1,E=!1,W="",S=-1,x=null;e.classList.add("ms-host");let $=()=>a&&a!=="auto"&&a!=="tier"?a:bt(n),k=()=>{let l=$();return n?.adapters?.find(p=>p.name.toLowerCase()===l.toLowerCase())||null},N=()=>{let l=$();if(!n?.modelsByAdapter)return[];let p=n.modelsByAdapter[l];if(p)return p;let v=Object.keys(n.modelsByAdapter).find(R=>R.toLowerCase()===l.toLowerCase());return v?n.modelsByAdapter[v]:[]},T=()=>{let l=[],p=new Set;if(u)for(let R of ss){let F=Ts(n,R.key),y=F.isConfigured?`→ ${F.adapterDisplayName} / ${F.modelDisplayName}`:`→ 跟随默认环境 (${F.adapterDisplayName})`;l.push({group:"tier",value:R.key,displayName:`${R.label} 档位`,subtitle:R.key,description:`${R.shortDesc} ${y}`,sourceLabel:"用户档位",tierKey:R.key}),p.add(R.key.toLowerCase())}let v=N();for(let R of v){let F=R.modelId.toLowerCase();u&&p.has(F)||(p.add(F),l.push({group:Rr(R),value:R.modelId,displayName:R.displayName||R.modelId,subtitle:R.displayName&&R.displayName!==R.modelId?R.modelId:"",description:R.description||"",sourceLabel:Hr(R.source)}))}return l},I=l=>{if(!l)return null;let p=T(),v=p.find(R=>R.value.toLowerCase()===l.toLowerCase());if(v)return v;if(u){let R=qn(l);if(R)return p.find(F=>F.group==="tier"&&F.value===R)||null}return null},A=l=>l?I(l)!==null:i,P=()=>{t.onChange?.(r,{isCustom:g||!!r&&!A(r),saveCustom:f})},O=()=>{E&&(E=!1,W="",S=-1,x&&(x.remove(),x=null),document.removeEventListener("mousedown",j,!0),document.removeEventListener("keydown",ee,!0),window.removeEventListener("resize",X),ns===O&&(ns=null),U())},j=l=>{let p=l.target;p&&(e.contains(p)||x?.contains(p)||O())},ee=l=>{E&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),O())},X=()=>{if(!x)return;let l=e.querySelector(".ms-trigger");if(!l)return;let p=l.getBoundingClientRect(),v=Math.max(p.width,280),R=Math.min(v,window.innerWidth-20),F=Math.max(10,Math.min(p.left,window.innerWidth-R-10)),y=window.innerHeight-p.bottom-12,H=p.top-12,B=y<220&&H>y,z=Math.max(160,Math.min(340,B?H:y));x.style.width=`${R}px`,x.style.left=`${F}px`,B?(x.style.top="auto",x.style.bottom=`${window.innerHeight-p.top+4}px`):(x.style.bottom="auto",x.style.top=`${p.bottom+4}px`);let Z=x.querySelector(".ms-list");Z&&(Z.style.maxHeight=`${Math.max(120,z-92)}px`)},b=(l,p=!1)=>{r=l,g=p,p||(f=!1),O(),U(),P(),p&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},D=async()=>{let l=$();if(!(!l||m)){m=!0,U(),E&&_();try{let p=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[p.adapterName||l]:p.models||[]}),t.onModelsRefreshed?.(p.adapterName||l,p.models||[]),M(`已刷新 ${l} 模型列表（${(p.models||[]).length} 个）`)}catch(p){M(`刷新模型失败：${p.message}`)}finally{m=!1,U(),E&&_()}}},C=()=>{let l=W.trim().toLowerCase(),p=[];i&&(!l||o.toLowerCase().includes(l)||"默认".includes(l)||"留空".includes(l))&&p.push({type:"empty"});for(let v of T())(!l||v.displayName.toLowerCase().includes(l)||v.value.toLowerCase().includes(l)||v.description.toLowerCase().includes(l)||v.sourceLabel.toLowerCase().includes(l))&&p.push({type:"entry",entry:v});return p},_=()=>{if(!x)return;let l=x.querySelector(".ms-list");if(!l)return;let p=C();if(p.length===0){l.innerHTML=`<div class="ms-empty">未找到匹配「${s(W)}」的模型${h?"，可在下方手动输入自定义 ID":""}</div>`;return}let v={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},R=[],F=0,y=null;for(let H of p){if(H.type==="empty"){let Y=!g&&r==="",se=F===S;R.push(`
          <button type="button" class="ms-option${Y?" is-selected":""}${se?" is-highlighted":""}" data-ms-idx="${F}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${s(o)}</span>
            </div>
            ${Y?'<span class="ms-check">✓</span>':""}
          </button>
        `),F++;continue}let{entry:B}=H;B.group!==y&&(y=B.group,R.push(`<div class="ms-group-label">${s(v[B.group])}</div>`));let z=!g&&r.toLowerCase()===B.value.toLowerCase(),Z=F===S,q=B.tierKey?`<span class="ms-tier-tag tier-badge-${B.tierKey}">${s(B.tierKey.toUpperCase())}</span>`:"";R.push(`
        <button type="button" class="ms-option${z?" is-selected":""}${Z?" is-highlighted":""}" data-ms-idx="${F}" data-ms-val="${s(B.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${q}
              <span class="ms-option-name">${s(B.displayName)}</span>
              ${B.subtitle?`<span class="ms-option-id mono">${s(B.subtitle)}</span>`:""}
              <span class="ms-option-source">${s(B.sourceLabel)}</span>
            </div>
            ${B.description?`<div class="ms-option-desc">${s(B.description)}</div>`:""}
          </div>
          ${z?'<span class="ms-check">✓</span>':""}
        </button>
      `),F++}l.innerHTML=R.join(""),l.querySelectorAll("[data-ms-val]").forEach(H=>{H.onclick=()=>{b(H.dataset.msVal??"",!1)}})},L=()=>{if(E){O();return}ns&&ns!==O&&ns(),ns=O,E=!0,W="",S=-1;let l=k(),p=!!l?.capabilities?.supportsDynamicModelSync,v=$();x=document.createElement("div"),x.className="ms-dropdown",x.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${s(l?.displayName||v||"")} 模型名称或 ID..." />
        ${p?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${s(l?.displayName||v)} 重新拉取模型列表">${ve("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${h?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(x),_(),X(),U();let R=x.querySelector(".ms-search-input");R.oninput=()=>{W=R.value,S=0,_()},R.onkeydown=H=>{let B=C();if(H.key==="ArrowDown")H.preventDefault(),B.length>0&&(S=(S+1)%B.length,_(),x?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(H.key==="ArrowUp")H.preventDefault(),B.length>0&&(S=S<=0?B.length-1:S-1,_(),x?.querySelector(`[data-ms-idx="${S}"]`)?.scrollIntoView({block:"nearest"}));else if(H.key==="Enter"){H.preventDefault();let z=B[S>=0?S:0];z?b(z.type==="empty"?"":z.entry.value,!1):h&&W.trim()&&b(W.trim(),!0)}};let F=x.querySelector(".ms-dropdown-refresh");F&&(F.onclick=()=>{D()});let y=x.querySelector(".ms-custom-trigger");y&&(y.onclick=()=>{let H=W.trim()||r;b(H,!0)}),window.setTimeout(()=>R.focus(),0),document.addEventListener("mousedown",j,!0),document.addEventListener("keydown",ee,!0),window.addEventListener("resize",X)},U=()=>{let p=!!k()?.capabilities?.supportsDynamicModelSync,v=I(r),R="";g?R=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${s(r||"手动输入中...")}</span></span>`:r?v?R=`
        <span class="ms-trigger-text">
          ${v.tierKey?`<span class="ms-tier-tag tier-badge-${v.tierKey}">${s(v.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${s(v.displayName)}</span>
          ${v.subtitle?`<span class="ms-trigger-id mono">${s(v.subtitle)}</span>`:""}
        </span>
      `:R=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${s(r)}</span><span class="ms-option-source">自定义</span></span>`:R=`<span class="ms-trigger-text ms-trigger-placeholder">${s(i?o:d)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${E?" is-open":""}" aria-expanded="${E?"true":"false"}">
          ${R}
          <span class="ms-chevron">▾</span>
        </button>
        ${p?`<button type="button" class="btn btn-sm ms-refresh-btn${m?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${m?"disabled":""}>${ve("refresh",13)}</button>`:""}
      </div>
      ${h&&g?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${s(r)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${c?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${f?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let F=e.querySelector(".ms-trigger");F.onclick=()=>L();let y=e.querySelector(".ms-refresh-btn");y&&(y.onclick=()=>{D()});let H=e.querySelector(".ms-custom-input");H&&(H.oninput=()=>{r=H.value.trim(),P()});let B=e.querySelector(".ms-save-custom-cb");B&&(B.onchange=()=>{f=B.checked,P()});let z=e.querySelector(".ms-back-picker-btn");z&&(z.onclick=()=>{g=!1,f=!1,U(),L()})};return U(),{getValue:()=>r.trim(),isCustomValue:()=>g||!!r.trim()&&!A(r.trim()),shouldSaveCustom:()=>g&&f,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(a=l.adapterName),l.includeTierOptions!==void 0&&(u=l.includeTierOptions),l.allowEmpty!==void 0&&(i=l.allowEmpty),l.value!==void 0&&(r=l.value,g=!1,f=!1),U(),E&&_()},destroy(){O(),e.innerHTML=""}}}var Dr={AutoImplement:"自动开发",PlanOnly:"仅制定方案",Workflow:"工作流编排",Manual:"人工参与"};function So(e,t,n){let a=document.getElementById("batchEditModal"),r=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),o=document.getElementById("batchEditNotice"),u=document.getElementById("batchEditForm"),h=document.getElementById("bePriority"),c=document.getElementById("bePriorityHint"),d=document.getElementById("beMode"),g=document.getElementById("beWorkflowWrap"),f=document.getElementById("beWorkflowId"),m=document.getElementById("beWorkflowMeta"),E=document.getElementById("beClearWorkflow"),W=document.getElementById("beWorkflowInputsHost"),S=document.getElementById("beAutoMerge"),x=document.getElementById("beRequireWalkthrough"),$=document.getElementById("bePreset"),k=document.getElementById("beParentTask"),N=document.getElementById("beModelMode"),T=document.getElementById("beTierShortcutHost"),I=document.getElementById("beModelCustomWrap"),A=document.getElementById("beAdapter"),P=document.getElementById("beModelSelectorHost"),O=document.getElementById("beModelHint"),j=document.getElementById("beTagMode"),ee=document.getElementById("beTagPickerWrap"),X=document.getElementById("beTagPicker"),b=document.getElementById("bePublishDraftsWrap"),D=document.getElementById("bePublishDrafts"),C=document.getElementById("bePublishDraftsLabel"),_=document.getElementById("beChangeSummary"),L=document.getElementById("submitBatchEditBtn"),U=null,l=[],p="keep",v=null,R=new Set,F=null,y=[],H=[],B=0,z=()=>{let re=q();return re.length>0&&re.every(ie=>!!ie.workflowRunId)},Z=async re=>{try{let ue=q().some(Be=>Be.executionMode==="Workflow"||!!Be.workflowId),pe=d.value==="Workflow"||d.value===""&&ue;g.classList.toggle("hidden",!pe);let xe=z();if(d.disabled=xe,f.disabled=xe||E.checked,E.disabled=xe||d.value==="Workflow",d.value==="Workflow"&&(E.checked=!1),!pe){m.textContent="",W.classList.add("hidden"),W.innerHTML="";return}let Te=++B,Se=re!==void 0?re||"":f.value;try{y=await fn(e,U?.activeRepositoryId)}catch{y=[]}if(Te!==B)return;f.innerHTML=mn(y,Se,"— 保持各工单原样 —"),f.value=Se;let ye=y.find(Be=>Be.canonicalRef===Se);if(m.textContent=ye?[ye.description,ye.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!Se||E.checked){H=[],W.classList.add("hidden"),W.innerHTML="";return}W.classList.remove("hidden"),W.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{H=await gn(e,Se)}catch{H=[]}if(Te!==B)return;W.innerHTML=Ln(H,{},xe,"be"),ge()}catch{}},q=()=>l.filter(re=>re.status!=="Done"&&re.status!=="Cancelled"),Y=(re,ie)=>{let ue=re?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",ie)},se=()=>{if(N.value=p,I.classList.toggle("hidden",p!=="custom"),Y(N,p!=="keep"),U){let ie=bt(U),ue=U.config?.defaultModel||"pro";p==="keep"?O.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":p==="default"?O.textContent=`将重置为跟随默认配置（当前：${ie} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:p==="tier"&&v?O.textContent=`将绑定至用户级 ${v.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:O.textContent="将统一设为下方指定的具体运行环境与模型。"}Rn(T,U,{adapterName:p==="custom"?A.value:"auto",model:p==="tier"?v||"":p==="custom"&&F?.getValue()||""},{onSelectTier:(ie,ue)=>{p="tier",v=ie,ue.isConfigured||M(`${ie.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),se(),ge()},onOpenTierConfig:n?()=>n():void 0});let re=T.querySelector(".tier-shortcut-bar");if(re){let ie=document.createElement("button");ie.type="button",ie.className=`btn btn-xs${p==="keep"?" btn-primary":""}`,ie.textContent=p==="keep"?"✓ 保持原样":"保持原样",ie.onclick=()=>{p="keep",v=null,se(),ge()},re.prepend(ie);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${p==="default"?" btn-primary":""}`,ue.textContent=p==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{p="default",v=null,se(),ge()},re.appendChild(ue)}},K=(re,ie)=>{if(!U)return;let ue=U.modelsByAdapter?.[re]||[],pe=ie||ue[0]?.modelId||"";F?F.setState({boardState:U,adapterName:re,value:pe}):F=Nt(P,{transport:e,boardState:U,adapterName:re,value:pe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{ge()}})},le=()=>{let re=j.value;if(ee.classList.toggle("hidden",!re),Y(j,!!re),!re||!U)return;let ie=an(U.snapshot?.tags||[]);if(ie.length===0){X.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}X.innerHTML=ie.map(({tag:ue,depth:pe})=>{let xe=R.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${pe*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${xe} />
          <span class="color-dot" style="background:${s(ue.color)};"></span>
          <span>${s(ue.name)}</span>
        </label>
      `}).join(""),X.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let pe=Number(ue.value);ue.checked?R.add(pe):R.delete(pe),ge()}})},ke=()=>{let ie={taskIds:q().map(Te=>Te.id)},ue=[],pe=h.value.trim();if(pe!==""&&(ie.priority=Number(pe),ue.push(`优先级 → P${pe}`)),Y(h,pe!==""),d.value){ie.executionMode=d.value;let Te=Dr[d.value]||d.value;ue.push(`执行模式 → ${Te}`)}if(Y(d,!!d.value),E.checked&&!E.disabled)ie.clearWorkflowId=!0,ie.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(f.value&&!g.classList.contains("hidden")&&(ie.workflowId=f.value,ue.push(`工作流 → ${f.value}`),!z())){let Te=An(_t(W));Te&&(ie.workflowInputs=Te,ue.push(`工作流参数 (${Object.keys(Te).length} 项)`))}if(Y(f,!!(f.value||E.checked)),S.value&&(ie.autoMerge=S.value==="true",ue.push(`交付方式 → ${ie.autoMerge?"验证合入主干":"仅保留分支"}`)),Y(S,!!S.value),x.value&&(ie.requireWalkthrough=x.value==="true",ue.push(`Walkthrough → ${ie.requireWalkthrough?"必须提交":"不强制"}`)),Y(x,!!x.value),p==="default")ie.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(p==="tier"&&v)ie.adapterName="auto",ie.model=v,ue.push(`模型 → ${v.toUpperCase()} 档位`);else if(p==="custom"){let Te=F?.getValue()?.trim()||"";A.value&&Te&&(ie.adapterName=A.value,ie.model=Te,ue.push(`模型 → ${A.value} / ${Te}`))}$.value&&(ie.verifyPreset=$.value,ue.push(`验证预设 → ${$.value}`)),Y($,!!$.value),k.value==="__clear__"?(ie.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):k.value&&(ie.parentTaskId=Number(k.value),ue.push(`所属父工单 → #${k.value}`)),Y(k,!!k.value);let xe=j.value;return xe==="replace"?(ie.tagIds=[...R],ue.push(`标签覆盖 (${R.size} 项)`)):xe==="add"&&R.size>0?(ie.addTagIds=[...R],ue.push(`追加标签 (+${R.size})`)):xe==="remove"&&R.size>0&&(ie.removeTagIds=[...R],ue.push(`移除标签 (-${R.size})`)),D.checked&&!b.classList.contains("hidden")&&(ie.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:ie,labels:ue}},ge=()=>{let re=q(),{labels:ie}=ke();if(re.length===0){_.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",L.disabled=!0;return}if(ie.length===0){_.textContent=`尚未改动任何字段（共 ${re.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,L.disabled=!0;return}_.textContent=`将更新 ${re.length} 条工单的 ${ie.length} 项改动：${ie.join(" · ")}（其余字段维持各工单原样）。`,L.disabled=!1};h.oninput=ge,d.onchange=()=>{Z(),ge()},f.onchange=()=>{Z(f.value),ge()},E.onchange=()=>{Z(),ge()},W.oninput=ge,S.onchange=ge,x.onchange=ge,$.onchange=ge,k.onchange=ge,D.onchange=ge,N.onchange=()=>{let re=N.value;if(p=re,re==="tier"&&!v?v="pro":re!=="tier"&&(v=null),re==="custom"&&U){let ie=A.value||bt(U),ue=U.modelsByAdapter?.[ie]||[];K(ie,F?.getValue()||ue[0]?.modelId||U.config?.defaultModel||"pro")}se(),ge()},A.onchange=()=>{let re=A.value,ie=F?.getValue()||"",ue=U?.modelsByAdapter?.[re]||[],pe=ue.some(xe=>xe.modelId.toLowerCase()===ie.toLowerCase());K(re,pe?ie:ue[0]?.modelId||ie),ge()},j.onchange=()=>{le(),ge()};let ne=(re,ie)=>{U=re,l=[...ie],p="keep",v=null,R=new Set;let ue=q(),pe=l.length-ue.length,xe=ue.filter(Ae=>Ae.status==="Draft").length,Te=ue.filter(Ae=>!!Ae.workflowRunId).length;r.textContent=`批量编辑工单（已选 ${l.length} 条）`;let Se=l.slice(0,12).map(Ae=>`#${Ae.id}`).join("、");i.textContent=`${Se}${l.length>12?` 等共 ${l.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let ye=[];pe>0&&ye.push(`包含 ${pe} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),Te>0&&ye.push(`其中 ${Te} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),ye.length>0?(o.textContent=`提示：${ye.join(" ")}`,o.classList.remove("hidden")):o.classList.add("hidden"),u.reset(),h.value="";let Be=[...new Set(ue.map(Ae=>Ae.priority))];Be.length===1?c.textContent=`当前一致：P${Be[0]}（留空保持原样）`:Be.length>1?c.textContent=`当前混合：P${Math.min(...Be)} ~ P${Math.max(...Be)}（留空保持各自原样）`:c.textContent="留空保持各工单原样",d.value="",f.innerHTML='<option value="">— 保持各工单原样 —</option>',f.value="",E.checked=!1,H=[],S.value="",x.value="",A.innerHTML=(re.adapters||[]).map(Ae=>`<option value="${s(Ae.name)}">${s(Ae.displayName||Ae.name)} (${Ae.isAvailable?"就绪":"未连"})</option>`).join(""),A.value=bt(re);let He=[...new Set(["default",...re.config?.verifyPresets||[],"skip"])];$.innerHTML=['<option value="">— 保持各工单原样 —</option>',...He.map(Ae=>`<option value="${s(Ae)}">${Ae==="default"?"默认验证":Ae==="skip"?"跳过验证":s(Ae)}</option>`)].join(""),$.value="";let ze=new Set(l.map(Ae=>Ae.id)),at=(re.snapshot?.tasks||[]).filter(Ae=>!Ae.isArchived&&!ze.has(Ae.id)&&Ae.status!=="Cancelled");k.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...at.map(Ae=>`<option value="${Ae.id}">#${Ae.id} [${s(Mt[Ae.status]||Ae.status)}] ${s(Ae.title)}</option>`)].join(""),k.value="",j.value="",ee.classList.add("hidden"),xe>0?(b.classList.remove("hidden"),D.checked=!1,C.textContent=`同时发布其中 ${xe} 条草稿工单进入调度`):(b.classList.add("hidden"),D.checked=!1),se(),Z(""),ge(),Ve("batchEditModal")},me=()=>{F?.destroy(),F=null,l=[],We("batchEditModal")};return Je({id:"batchEditModal",onClose:me}),document.getElementById("closeBatchEditModalBtn").onclick=me,document.getElementById("cancelBatchEditBtn").onclick=me,u.addEventListener("submit",re=>{re.preventDefault(),(async()=>{try{let{payload:ie,labels:ue}=ke();if(ie.taskIds.length===0){M("没有可编辑的未终结工单");return}if(ue.length===0){M("请至少修改一个字段后再保存");return}if(p==="custom"){let xe=!!F?.isCustomValue(),Te=!!F?.shouldSaveCustom();xe&&Te&&ie.adapterName&&ie.model&&await e.saveModel(ie.adapterName,ie.model,ie.model,"批量编辑时保存的自定义模型")}L.disabled=!0,L.textContent="正在应用...";let pe=await e.batchUpdateTasks(ie);if(pe.failedTasks&&pe.failedTasks.length>0){let xe=pe.failedTasks[0];M(`${pe.message}（例如 #${xe.taskId}：${xe.error}）`)}else M(pe.message||`已批量更新 ${pe.updatedCount} 条工单`);me(),await t(pe.updatedCount>0)}catch(ie){M(`批量修改失败：${ie.message}`)}finally{L.disabled=!1,L.textContent="应用批量修改"}})()}),{open:ne,refresh:re=>{U=re,a.classList.contains("hidden")||(F?.setState({boardState:re}),se())},close:me}}function xo(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function To(e,t){if(e.length<=1)return{nodes:e.map(A=>({task:A,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(A.dependencyIds||[]).filter(P=>P!==A.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(A=>A.id)),a=new Map(e.map(A=>[A.id,A])),r=new Map,i=new Map,o=new Map,u=new Map,h=new Map;for(let A of e)r.set(A.id,[]),i.set(A.id,[]),o.set(A.id,[]),u.set(A.id,0),h.set(A.id,[]);let c=new Map,d=(A,P)=>{let O=c.get(A);if(O)return O;if(P.has(A))return new Set;P.add(A);let j=new Set,ee=t?.get(A);if(ee)for(let X of ee.dependencyIds||[])if(n.has(X))j.add(X);else for(let b of d(X,P))j.add(b);return P.delete(A),c.set(A,j),j},g=!1;for(let A of e){let P=new Set,O=r.get(A.id),j=i.get(A.id),ee=o.get(A.id);for(let X of A.dependencyIds||[])if(X!==A.id){if(n.has(X))O.includes(X)||O.push(X),P.add(X);else if(ee.includes(X)||ee.push(X),t){let b=d(X,new Set);for(let D of b)D!==A.id&&!O.includes(D)&&!j.includes(D)&&(j.push(D),P.add(D))}}for(let X of P)g=!0,h.get(X).push(A.id),u.set(A.id,(u.get(A.id)||0)+1)}let f=new Map,m=[];for(let A of e)f.set(A.id,0),(u.get(A.id)||0)===0&&m.push(A);let E=()=>{m.sort((A,P)=>(f.get(A.id)||0)-(f.get(P.id)||0)||xo(A,P))};E();let W=[];for(;m.length>0;){let A=m.shift();W.push(A.id);let P=f.get(A.id)||0,O=!1;for(let j of h.get(A.id)||[]){let ee=Math.max(f.get(j)||0,P+1);f.set(j,ee);let X=(u.get(j)||0)-1;u.set(j,X),X===0&&(m.push(a.get(j)),O=!0)}O&&E()}let S=new Set(W),x=W.reduce((A,P)=>Math.max(A,f.get(P)||0),0),$=e.filter(A=>!S.has(A.id)),k=$.length>0;k&&$.sort((A,P)=>(u.get(A.id)||0)-(u.get(P.id)||0)||xo(A,P));let N=[];for(let A of W)N.push({task:a.get(A),waveIndex:f.get(A)||0,inSiblingDeps:r.get(A)||[],indirectSiblingDeps:i.get(A)||[],externalDeps:o.get(A)||[],inCycle:!1});let T=W.length>0?x+1:0;for(let A of $)N.push({task:A,waveIndex:T,inSiblingDeps:r.get(A.id)||[],indirectSiblingDeps:i.get(A.id)||[],externalDeps:o.get(A.id)||[],inCycle:!0});let I=N.length>0?Math.max(...N.map(A=>A.waveIndex))+1:0;return{nodes:N,waveCount:I,hasInternalDeps:g,hasCycle:k}}function Mo(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let a=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!a)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let i=a.startsWith("/")?a.slice(1).split("/"):[...r,...a.split("/")],o=[];for(let u of i)if(!(!u||u===".")){if(u===".."){if(o.length===0)return null;o.pop();continue}o.push(u)}return o.length>0?o.join("/"):null}function Eo(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function On(e,t){let n=[],a=e.replace(/`([^`\n]+)`/g,(i,o)=>{let u=n.length;return n.push(`<code>${s(o)}</code>`),`\0CODE${u}\0`}),r=[];return a=a.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,u,h)=>{let c=r.length,d=Mo(t,u),g=s(o||""),f=h?` title="${s(h)}"`:"";return d?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${s(d)}" alt="${g}"${f} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):Eo(u)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${s(u)}" alt="${g}"${f} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[图片: ${g||s(u)}]</span>`),`\0MEDIA${c}\0`}),a=a.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,u,h)=>{let c=r.length,d=s(o),g=h?` title="${s(h)}"`:"",f=Mo(t,u);return f?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${s(f)}"${g}>${d}</a>`):Eo(u)?r.push(`<a href="${s(u)}" target="_blank" rel="noopener noreferrer"${g}>${d}</a>`):u.startsWith("#")?r.push(`<a href="${s(u)}"${g}>${d}</a>`):r.push(`<span class="md-file-ref"${g}>${d} <span class="text-faint mono">(${s(u)})</span></span>`),`\0MEDIA${c}\0`}),a=s(a),a=a.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),a=a.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),a=a.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),a=a.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),a=a.replace(/\u0000MEDIA(\d+)\u0000/g,(i,o)=>r[Number(o)]||""),a=a.replace(/\u0000CODE(\d+)\u0000/g,(i,o)=>n[Number(o)]||""),a}function qa(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Io(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=qa(t);return n.length>0&&n.every(a=>/^:?-{3,}:?$/.test(a))}function as(e,t={}){let n=t.currentRelativePath,a=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],i=0;for(;i<a.length;){let o=a[i];if(!o.trim()){i++;continue}let u=o.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(u){let d=u[1],g=u[2]||"",f=[];for(i++;i<a.length&&!new RegExp(`^\\s*${d[0]}{${d.length},}\\s*$`).test(a[i]);)f.push(a[i]),i++;i<a.length&&i++;let m=g?`<div class="md-code-head"><span>${s(g)}</span></div>`:"";r.push(`<div class="md-code-block">${m}<pre><code>${s(f.join(`
`))}</code></pre></div>`);continue}let h=o.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(h){let d=h[1].length;r.push(`<h${d}>${On(h[2],n)}</h${d}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(o)){r.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(o)){let d=[];for(;i<a.length&&/^\s*>\s?/.test(a[i]);)d.push(a[i].replace(/^\s*>\s?/,"")),i++;let g=d[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(g){let f=g[1].toUpperCase(),m={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},E=[g[2],...d.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${f.toLowerCase()}"><div class="md-alert-title">${m[f]||f}</div><div class="md-alert-body">${as(E,t)}</div></div>`)}else r.push(`<blockquote>${as(d.join(`
`),t)}</blockquote>`);continue}if(o.includes("|")&&i+1<a.length&&Io(a[i+1])){let d=qa(o);i+=2;let g=[];for(;i<a.length&&a[i].trim()&&a[i].includes("|");)g.push(qa(a[i])),i++;let f=d.map(E=>`<th>${On(E,n)}</th>`).join(""),m=g.map(E=>`<tr>${d.map((W,S)=>`<td>${On(E[S]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${f}</tr></thead><tbody>${m}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(o)){let d=[];for(;i<a.length&&/^\s*[-*+]\s+/.test(a[i]);){let g=a[i].replace(/^\s*[-*+]\s+/,""),f=g.match(/^\[( |x|X)\]\s+(.*)$/);if(f){let m=f[1].toLowerCase()==="x";d.push(`<li class="md-task-item"><input type="checkbox" disabled ${m?"checked":""} /> <span>${On(f[2],n)}</span></li>`)}else d.push(`<li>${On(g,n)}</li>`);i++}r.push(`<ul>${d.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(o)){let d=[];for(;i<a.length&&/^\s*\d+\.\s+/.test(a[i]);){let g=a[i].replace(/^\s*\d+\.\s+/,"");d.push(`<li>${On(g,n)}</li>`),i++}r.push(`<ol>${d.join("")}</ol>`);continue}let c=[];for(;i<a.length&&a[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(a[i])&&!/^#{1,6}\s+/.test(a[i])&&!/^\s*>\s?/.test(a[i])&&!/^\s*[-*+]\s+/.test(a[i])&&!/^\s*\d+\.\s+/.test(a[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(a[i])&&!(a[i].includes("|")&&i+1<a.length&&Io(a[i+1]));)c.push(a[i]),i++;r.push(`<p>${c.map(d=>On(d,n)).join("<br/>")}</p>`)}return r.join(`
`)}var Wr=25*1024*1024;function Ms(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Co(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function Bo(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,a=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=Fr(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${a}${r}`,{type:e.type||"application/octet-stream"})}function Fr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function os(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let a=e.items[n];if(a.kind==="file"){let r=a.getAsFile();r&&r.size>0&&t.push(Bo(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(Bo(a))}return t}function Nr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let a=e.files[n];a&&a.size>0&&t.push(a)}return t}async function Es(e,t,n){let a=[],r=n?.maxCount??50,i=n?.currentCount??0;for(let o of e){if(i>=r){M(`最多可附带 ${r} 个附件，已忽略超出部分`,{isError:!0});break}if(o.size<=0){M(`已跳过空文件：${o.name}`,{isError:!0});continue}if(o.size>Wr){M(`文件 ${o.name} 超过 25 MB 上限`,{isError:!0});continue}let u=await t.uploadAttachment(o,{taskId:n?.taskId});a.push(u),i++}return a}function Oa(e,t,n){if(!e||e.length===0)return"";let a=e.filter(c=>c.isImage),r=e.filter(c=>!c.isImage),i=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",u=a.length>0?`
      <div class="att-image-grid ${o}">
        ${a.map(c=>{let d=t.getCachedAttachmentPreviewUrl(c),g=d?`src="${s(d)}"`:"";return`
            <div class="att-img-card" data-att-id="${s(c.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${s(c.id)}" title="点击放大预览 ${s(c.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${s(c.id)}" ${g} alt="${s(c.fileName)}" loading="lazy" />
                ${d?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${s(c.fileName)} (${Ms(c.sizeBytes)})">${s(c.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${s(c.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${s(c.id)}" title="下载原图">⬇</button>
                  ${i?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${s(c.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",h=r.length>0?`
      <div class="att-file-list">
        ${r.map(c=>`
          <div class="att-file-row" data-att-id="${s(c.id)}">
            <span class="att-file-icon">${Co(c)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${s(c.fileName)}">${s(c.fileName)}</span>
              <span class="att-size">${Ms(c.sizeBytes)} · ${s(c.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${s(c.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${s(c.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${s(c.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${u}${h}</div>`}function na(e,t){return!e||e.length===0?"":e.map(n=>{let a=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${s(n.id)}" ${a?`src="${s(a)}"`:""} alt="${s(n.fileName)}" />`:`<span class="att-pending-icon">${Co(n)}</span>`;return`
      <div class="att-pending-chip" title="${s(n.fileName)} (${Ms(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${s(n.id)}">
          ${r}
          <span class="att-pending-name">${s(n.fileName)}</span>
          <span class="att-pending-size">${Ms(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${s(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function qr(e,t,n){if(!t||t.length===0)return;let a=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let i=r.dataset.attImgId;if(!i)return;let o=a.get(i);if(!o||!o.isImage)return;let u=n.getCachedAttachmentPreviewUrl(o);if(u){r.getAttribute("src")!==u&&(r.src=u),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(h=>{r.src=h,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let h=r.parentElement?.querySelector(".att-img-loading");h&&(h.textContent="预览失败")}))})}function is(e,t,n,a){let r=new Map(t.map(i=>[i.id,i]));qr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attPreview||"");u&&(u.isImage?Is(u,n):n.downloadAttachment(u).catch(h=>M(`下载失败：${h.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attCopyPath||"");u&&gt(u.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attDownload||"");u&&n.downloadAttachment(u).catch(h=>M(`下载失败：${h.message}`))}}),a?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attDelete||"");u&&Promise.resolve(a.onDelete(u)).catch(h=>M(`删除失败：${h.message}`))}}),a?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let u=r.get(i.dataset.attRemovePending||"");u&&Promise.resolve(a.onRemovePending(u)).catch(h=>M(`移除失败：${h.message}`))}})}var Po=!1;function Is(e,t,n){let a=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),u=document.getElementById("lightboxCopyPathBtn"),h=document.getElementById("lightboxDownloadBtn"),c=document.getElementById("closeLightboxBtn");if(!a||!r||!i||!o)return;i.textContent=`${e.fileName} (${Ms(e.sizeBytes)})`,o.textContent=e.storagePath,r.alt=e.fileName;let d=n||t.getCachedAttachmentPreviewUrl(e);d?r.src=d:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(f=>{r.src=f}).catch(f=>{M(`加载图片预览失败：${f.message}`)}));let g=()=>{We("imageLightbox")};Po||(Po=!0,Je({id:"imageLightbox",onClose:g})),c&&(c.onclick=g),u&&(u.onclick=()=>gt(e.storagePath,"已复制图片本地路径")),h&&(h.onclick=()=>{t.downloadAttachment(e).catch(f=>M(`下载失败：${f.message}`))}),Ve("imageLightbox")}function Hn(e,t){let n=0;e.ondragenter=a=>{a.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=a=>{a.preventDefault(),a.dataTransfer&&(a.dataTransfer.dropEffect="copy")},e.ondragleave=a=>{a.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=a=>{a.preventDefault(),n=0,e.classList.remove("is-dragover");let r=Nr(a.dataTransfer);r.length>0&&t(r)}}function sa(e){if(!e||e.length===0)return null;let t=0,n=0,a=0,r=0;for(let u of e)u.status==="Done"?t++:u.status==="Cancelled"?n++:u.status==="Failed"?a++:r++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:r,failedCount:a,completionPercent:o}}function aa(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),a=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=a?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&o.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&o.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&o.push(`已撤销 ${e.cancelledCount}`);let u=o.join(" · "),h=r?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",c=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${s(u)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${a?"is-done":""}">${s(c)} (${n}%)</span>
        ${h}
      </span>
    `;if(t==="detail"){let d=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&d.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&d.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&d.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${s(u)}">
        <div class="subtask-progress-head">
          <span>${d.join(" · ")}</span>
          <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${s(u)}">
      <div class="subtask-progress-head">
        <span>子单 ${s(c)} ${h}</span>
        <strong class="subtask-progress-pct ${a?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function Lo(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Ao(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ro(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Ho(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,a=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=a/n*100,i=1/n*100,u=t.find(c=>c.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&u>0&&e.currentStepStartedAtUtc){let c=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),d=Math.min(.95,Math.max(.08,c/u));return{pct:Math.min(97,Math.max(5,Math.round(r+i*d))),basePct:r,spanPct:i,currentStepEstMs:u}}let h=e.status==="Running"&&a<n?a+.35:a;return{pct:Math.max(6,Math.min(97,Math.round(h/n*100))),basePct:r,spanPct:i,currentStepEstMs:u}}function Bs(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let a=t?new Date(t).getTime():Date.now();return ft(Math.max(0,(a-n)/1e3))}function Or(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",a=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",r=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${ct(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ct(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${s(t.command)}">${a} ${s(t.shortLabel)}${s(r)}${s(i)}</span>`}).join("")}
    </div>
  `}function oa(e,t,n){if(e){let a=Math.max(1,e.totalStages||8),r=Math.min(a,Math.max(1,e.stageIndex||1)),i=Array.from({length:a},(d,g)=>`<span class="merge-stage-seg ${g+1<r?"is-done":g+1===r?"is-active":""}"></span>`).join(""),o=Bs(e.startedAtUtc),u=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ct(e.estimatedRemainingMs)}`:"",h=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${s(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${s(e.detailNote)}</div>`:"",c=n&&n.status==="Running"?Ps(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${s(e.stageLabel)}</strong> (${r}/${a})</span>
          <span class="test-progress-meta" data-live-since="${s(e.startedAtUtc)}" data-live-suffix="${s(u)}">${s(o)}${s(u)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${h}
      </div>
      ${c}
    `}if(t){let a=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${ct(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${a?`<div class="test-progress-cmd">${a}</div>`:""}
      </div>
    `}return""}function Ps(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=Ro(e);if(e.status==="Running"){let i=Ho(e),o=e.totalStepCount||e.plannedSteps?.length||0,u=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),h=o>0?`${u}/${o}`:"执行中",d=e.plannedSteps?.find(S=>S.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,g=e.startedAtUtc||"",f=e.estimatedTotalMs||0,m=Bs(g),E=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ct(e.estimatedRemainingMs)}`:"",W=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${s(`${r} ${h}
当前命令：${e.currentStepCommand||d}`)}">
        <div class="test-progress-head">
          <span>${s(r)} · <strong>${s(d)}</strong> (${s(h)})</span>
          <span class="test-progress-meta"
            data-live-since="${s(g)}"
            data-live-est-ms="${f>0?f:""}">${s(m)}${s(E)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${W}"
            style="width:${i.pct}%;"
            data-live-bar-since="${s(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Or(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${ct(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${s(`${r}排队 ${i}`)}">
        <div class="test-progress-head">
          <span>⏳ ${s(r)}排队 <strong>${s(i)}</strong></span>
          <span class="test-progress-meta">${s(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" · 合并可复用":"",o=Bs(e.startedAtUtc,e.completedAtUtc);return`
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
    `:""}function Do(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),a=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(u,h)=>`<span class="merge-stage-seg ${h+1<a?"is-done":h+1===a?"is-active":""}"></span>`).join(""),i=Bs(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ct(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${ct(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Wo(e){if(!e)return"";let t=Ro(e),n=Ho(e),a=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=Bs(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",u=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",h=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,c=h?`
      <div class="test-step-list">
        ${h.map(g=>{let f=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",m=g.status==="Succeeded"?"✓":g.status==="Running"?"⟳":g.status==="Failed"?"✕":"○",E="";if(g.actualDurationMs)E=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` · exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let W=g.estimatedDurationMs?` / 预计 ~${ct(g.estimatedDurationMs)}`:"";E=`<span data-live-since="${s(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${s(W)}">进行中${s(W)}</span>`}else g.estimatedDurationMs?E=`预计 ~${ct(g.estimatedDurationMs)}`:E=g.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${f}" title="${s(g.command)}">
              <span>${m} [${g.index}] <strong>${s(g.shortLabel)}</strong> <span class="text-faint mono">${s(g.command)}</span></span>
              <span class="test-progress-meta">${E}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((g,f)=>`
            <div class="test-step-item ${g.succeeded?"is-pass":"is-fail"}">
              <span>${g.succeeded?"✓":"✕"} [${f+1}] ${s(g.command)}</span>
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
        ${c}
      </div>
    </div>
  `}function Yt(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function rs(e){return e==="$escalate"||e==="$fail"}function ia(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function Fo(e,t){let n=e.toLowerCase(),a=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||a==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||a==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function No(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function qo(e,t=[],n={}){let a=Array.isArray(e.steps)?e.steps:[],r=new Set(a.map($=>$.id)),i=new Set((e.exits||[]).map($=>$.trim()).filter(Boolean)),o=new Map,u=new Map;for(let $ of t){if(!$.stepId)continue;let k=$.stepId.split("/")[0];$.isWarning?u.set(k,(u.get(k)||0)+1):o.set(k,(o.get(k)||0)+1)}let h=[],c=[],d=0,g=($,k,N,T,I,A,P,O=!1)=>{let j=(N||"").trim();if(!j)return;if(rs(j)){$.escapeBadges.push({label:T==="onMaxIterations"?`超限→${j}`:`${ia(T,I,P)||T}→${j}`,target:j,kind:j==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(j)&&!r.has(j)){$.escapeBadges.push({label:`出口:${j}`,target:j,kind:"max_iter"});return}if(T==="onMaxIterations"){$.escapeBadges.push({label:`超限→${j}`,target:j,kind:"max_iter"});return}if(!r.has(j))return;let{isHappy:ee,isFail:X}=Fo(T,A);c.push({id:`e_${d++}_${k}_${j}`,from:k,to:j,kind:T,label:ia(T,I,P),branchName:I||null,exitName:P||null,isHappy:ee,isFail:X,isLoopEdge:!1,maxIterations:$.maxIterations,startsNewRound:O})};for(let $ of a){let k=Yt($.kind),N=($.mode||"").trim().toLowerCase(),T=k==="parallel"?($.parallelBranches||[]).map(A=>({id:A.id,compiledId:`${$.id}/${A.id}`,title:A.title||null,model:A.model||e.defaults?.model||null,adapter:A.adapter||e.defaults?.adapter||null,when:A.when||null})):void 0,I={id:$.id,label:$.title?.trim()||$.id,kind:k,isEntry:$.id===e.entry,isTerminal:k==="deliver",model:$.model||e.defaults?.model||null,workspace:$.workspace||e.defaults?.workspace||null,session:$.session||e.defaults?.session||null,skills:($.skills&&$.skills.length>0?$.skills:e.defaults?.skills)||[],exitCheckCount:No($),verifyMode:k==="verify"?$.verifyMode||N||"test_queue":null,deliverMode:k==="deliver"?$.deliverMode||N||"auto":null,publishMode:k==="publish"?$.publishMode||N||"push_branch":null,targetBranch:$.targetBranch||null,when:$.when||null,uses:$.uses||null,joinMode:k==="parallel"?$.joinMode||"all":null,parallelBranches:T,parallelBranchIds:T?.map(A=>A.compiledId),checkpoint:$.checkpoint&&$.checkpoint.toLowerCase()!=="none"?$.checkpoint:null,includeDiff:$.includeDiff&&$.includeDiff.toLowerCase()!=="none"?$.includeDiff:null,resourceLock:$.resourceLock?.trim()||null,maxIterations:$.maxIterations??null,onMaxIterations:$.onMaxIterations||null,escapeBadges:[],danglingEdges:n[$.id]||[],errorCount:o.get($.id)||0,warningCount:u.get($.id)||0};if($.onMaxIterations&&g(I,$.id,$.onMaxIterations,"onMaxIterations"),k==="agent"||k==="parallel")g(I,$.id,$.next,"next");else if(k==="approval")g(I,$.id,$.onApprove,"onApprove"),g(I,$.id,$.onReject,"onReject");else if(k==="verify"||k==="publish")g(I,$.id,$.onPass,"onPass"),g(I,$.id,$.onFail,"onFail");else if(k==="decision")for(let A of $.branches||[])g(I,$.id,A.target,"decisionBranch",A.name,A.role,null,!!A.startsNewRound);else if(k==="deliver")g(I,$.id,$.onMergeFail,"onMergeFail");else if(k==="subflow"){for(let[A,P]of Object.entries($.exits||{}))g(I,$.id,P,"subflowExit",null,A==="fail"?"fail":"pass",A);$.next&&Object.keys($.exits||{}).length===0&&g(I,$.id,$.next,"next")}h.push(I)}let f=new Map;for(let $ of c){let k=f.get($.from)||[];k.push($),f.set($.from,k)}for(let $ of f.values())$.sort((k,N)=>k.isHappy===N.isHappy?0:k.isHappy?-1:1);let m=new Set,E=new Set,W=[],S=new Map,x=$=>{m.add($),E.add($),W.push($);for(let k of f.get($)||[])if(E.has(k.to)){k.isLoopEdge=!0,k.isBoundedLoopEdge=!!k.maxIterations;let N=W.indexOf(k.to);if(N>=0){let T=new Set(W.slice(N));for(let I of T){let A=S.get(I)||new Set;for(let P of T)A.add(P);S.set(I,A)}}}else m.has(k.to)||x(k.to);W.pop(),E.delete($)};e.entry&&r.has(e.entry)&&x(e.entry);for(let $ of h)m.has($.id)||x($.id);return{entryId:e.entry||h[0]?.id||"",nodes:h,edges:c,subflowDomains:[],loopCycleMap:S}}function Un(e,t,n=[]){let a=new Map;for(let f of t?.steps||[])a.set(f.id,f);let r=new Map;for(let f of e.subflowDomains||[])r.set(f.domainId,f);let i=new Map,o=new Map;for(let f of n)f.stepId&&(f.isWarning?o.set(f.stepId,(o.get(f.stepId)||0)+1):i.set(f.stepId,(i.get(f.stepId)||0)+1));let u=new Map,h=[];for(let f of e.nodes||[]){let m=a.get(f.id)||(f.localStepId?a.get(f.localStepId):void 0),E=Yt(f.kind),W=f.subflowDomainId?r.get(f.subflowDomainId):void 0,S=new Map((m?.parallelBranches||[]).map(N=>[N.id,N])),x=f.parallelBranchIds&&f.parallelBranchIds.length>0?f.parallelBranchIds:(m?.parallelBranches||[]).map(N=>`${f.id}/${N.id}`),$=E==="parallel"?x.map(N=>{let T=N.includes("/")?N.slice(N.lastIndexOf("/")+1):N,I=S.get(T);return{id:T,compiledId:N,title:I?.title||null,model:I?.model||t?.defaults?.model||null,adapter:I?.adapter||t?.defaults?.adapter||null,when:I?.when||null}}):void 0,k={id:f.id,label:f.title||f.label||f.localStepId||f.id,kind:E,isEntry:f.isEntry||f.id===e.entryStepId,isTerminal:f.isTerminal||E==="deliver",model:m?.model||t?.defaults?.model||null,workspace:f.workspace||m?.workspace||null,session:f.session||m?.session||null,skills:m?.skills||[],exitCheckCount:No(m),verifyMode:f.verifyMode||null,deliverMode:f.deliverMode||null,publishMode:f.publishMode||null,targetBranch:m?.targetBranch||null,when:f.when||m?.when||null,joinMode:E==="parallel"?f.joinMode||m?.joinMode||"all":null,parallelBranches:$,parallelBranchIds:E==="parallel"?x:void 0,checkpoint:f.checkpoint||(m?.checkpoint&&m.checkpoint.toLowerCase()!=="none"?m.checkpoint:null),includeDiff:f.includeDiff||(m?.includeDiff&&m.includeDiff.toLowerCase()!=="none"?m.includeDiff:null),resourceLock:f.resourceLock||m?.resourceLock||null,maxIterations:f.maxIterations??null,onMaxIterations:f.onMaxIterations||null,subflowDomainId:f.subflowDomainId||null,subflowRef:W?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(f.id)||0,warningCount:o.get(f.id)||0};h.push(k),u.set(k.id,k)}let c=[],d=0;for(let f of e.edges||[]){let m=u.get(f.fromStepId);if(!m)continue;let E=(f.kind||"").toLowerCase();if(E==="onmaxiterations"||E==="onbudgetexceeded"||rs(f.toStepId)){let x=f.toStepId,$=E==="onmaxiterations"?`超限→${x}`:E==="onbudgetexceeded"?`超预算→${x}`:`${ia(f.kind,f.branchName,f.sourceSubflowExit)||f.kind}→${x}`;m.escapeBadges.some(k=>k.label===$)||m.escapeBadges.push({label:$,target:x,kind:x==="$escalate"?"escalate":x==="$fail"?"fail":"max_iter"});continue}if(!u.has(f.toStepId))continue;let{isHappy:W,isFail:S}=Fo(f.kind,f.decisionRole);c.push({id:`pe_${d++}_${f.fromStepId}_${f.toStepId}`,from:f.fromStepId,to:f.toStepId,kind:f.kind,label:ia(f.kind,f.branchName,f.sourceSubflowExit),branchName:f.branchName||null,exitName:f.sourceSubflowExit||null,isHappy:W,isFail:S,isLoopEdge:!!f.isLoopEdge,isBoundedLoopEdge:!!f.isBoundedLoopEdge,maxIterations:f.maxIterations??m.maxIterations,startsNewRound:!!f.startsNewRound})}let g=new Map;for(let f of e.loopBoundaries||[]){let m=new Set(f.cycleStepIds||[f.stepId]);for(let E of m){let W=g.get(E)||new Set;for(let S of m)W.add(S);g.set(E,W)}}return{entryId:e.entryStepId||h[0]?.id||"",nodes:h,edges:c,subflowDomains:e.subflowDomains||[],loopCycleMap:g}}function Ur(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let a=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);a>0&&(t+=a*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Oo(e,t="TD"){let n=t==="TD"?224:210,a=t==="TD"?56:72,r=t==="TD"?42:34,i=36,o=36,u=e.nodes;if(u.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let h=e.edges.filter(B=>!B.isLoopEdge&&B.from!==B.to),c=e.edges.filter(B=>B.isLoopEdge||B.from===B.to),d=new Map,g=new Map;for(let B of u)d.set(B.id,[]),g.set(B.id,[]);for(let B of h)d.get(B.from)?.push(B),g.get(B.to)?.push(B);let f=new Map;for(let B of u)f.set(B.id,(g.get(B.id)||[]).length);let m=new Map,E=[];e.entryId&&f.get(e.entryId)===0&&(E.push(e.entryId),m.set(e.entryId,0));for(let B of u)B.id!==e.entryId&&(f.get(B.id)||0)===0&&(E.push(B.id),m.set(B.id,0));if(E.length===0){let B=e.entryId||u[0].id;E.push(B),m.set(B,0)}let W=new Set,S=0;for(;S<E.length;){let B=E[S++];if(W.has(B))continue;W.add(B);let z=m.get(B)??0;for(let Z of d.get(B)||[]){let q=m.get(Z.to)??-1;z+1>q&&m.set(Z.to,z+1);let Y=(f.get(Z.to)||1)-1;f.set(Z.to,Y),Y<=0&&!W.has(Z.to)&&E.push(Z.to)}}for(let B of u)if(!m.has(B.id)){let z=(g.get(B.id)||[]).map(Z=>m.get(Z.from)).filter(Z=>Z!==void 0);m.set(B.id,z.length>0?Math.max(...z)+1:0)}let x=new Set,$=e.entryId||u[0].id;for(;$&&!x.has($);){x.add($);let B=d.get($)||[];$=(B.find(Z=>Z.isHappy)||B[0])?.to}let k=Math.max(0,...m.values()),N=Array.from({length:k+1},()=>[]);for(let B of u)N[m.get(B.id)??0].push(B);let T=new Map;for(let B=0;B<=k;B++){let z=N[B];z.sort((Z,q)=>{let Y=x.has(Z.id)?0:1,se=x.has(q.id)?0:1;if(Y!==se)return Y-se;let K=ke=>{let ge=(g.get(ke)||[]).map(ne=>T.get(ne.from)).filter(ne=>ne!==void 0);return ge.length?ge.reduce((ne,me)=>ne+me,0)/ge.length:99},le=K(Z.id)-K(q.id);return Math.abs(le)>.01?le:Z.id.localeCompare(q.id)}),z.forEach((Z,q)=>T.set(Z.id,q))}let I=new Map;for(let B of u)I.set(B.id,Ur(B));let A=N.map(B=>B.reduce((z,Z)=>Math.max(z,t==="TD"?I.get(Z.id)||88:n),88)),P=[],O=t==="TD"?o:i;for(let B=0;B<=k;B++)P.push(O),O+=A[B]+a;let j=Math.max(1,...N.map(B=>B.length)),ee=Array.from({length:j},()=>t==="TD"?n:96);if(t==="LR")for(let B of u){let z=T.get(B.id)||0;ee[z]=Math.max(ee[z],I.get(B.id)||92)}let X=[],b=t==="TD"?i:o;for(let B=0;B<j;B++)X.push(b),b+=ee[B]+r;let D=[],C=new Map;for(let B of u){let z=m.get(B.id)??0,Z=T.get(B.id)??0,q=I.get(B.id)||88,Y=t==="TD"?X[Z]:P[z],se=t==="TD"?P[z]:X[Z],K={...B,x:Y,y:se,w:n,h:q,layer:z,lane:Z};D.push(K),C.set(K.id,K)}let _=[];for(let B of e.subflowDomains){let z=B.stepIds.map(K=>C.get(K)).filter(K=>!!K);if(z.length===0)continue;let Z=Math.min(...z.map(K=>K.x))-14,q=Math.min(...z.map(K=>K.y))-26,Y=Math.max(...z.map(K=>K.x+K.w))+14,se=Math.max(...z.map(K=>K.y+K.h))+14;_.push({domainId:B.domainId,subflowRef:B.subflowRef,x:Z,y:q,w:Y-Z,h:se-q})}let L=[],U=new Map;for(let B of h){let z=U.get(B.from)||[];z.push(B),U.set(B.from,z)}for(let B of h){let z=C.get(B.from),Z=C.get(B.to);if(!z||!Z)continue;let q=U.get(B.from)||[B],Y=q.indexOf(B),se=q.length>1?(Y-(q.length-1)/2)*20:0;if(t==="TD"){let K=z.x+z.w/2+se,le=z.y+z.h,ke=Z.x+Z.w/2,ge=Z.y,ne=Math.max(28,Math.abs(ge-le)*.48),me=`M ${K} ${le} C ${K} ${le+ne}, ${ke} ${ge-ne}, ${ke} ${ge}`;L.push({...B,path:me,labelX:(K+ke)/2+(Math.abs(K-ke)<12?0:ke>K?8:-8),labelY:(le+ge)/2})}else{let K=z.x+z.w,le=z.y+z.h/2+se*.7,ke=Z.x,ge=Z.y+Z.h/2,ne=Math.max(28,Math.abs(ke-K)*.48),me=`M ${K} ${le} C ${K+ne} ${le}, ${ke-ne} ${ge}, ${ke} ${ge}`;L.push({...B,path:me,labelX:(K+ke)/2,labelY:(le+ge)/2-8})}}let l=Math.max(...D.map(B=>B.x+B.w)),p=Math.max(...D.map(B=>B.y+B.h)),v=[],R=[...c].sort((B,z)=>{let Z=C.get(B.from),q=C.get(B.to),Y=C.get(z.from),se=C.get(z.to),K=Z&&q?Math.abs(Z.layer-q.layer):0,le=Y&&se?Math.abs(Y.layer-se.layer):0;return K-le}),F=t==="TD"?l:p;for(let B of R){let z=C.get(B.from),Z=C.get(B.to);if(!z||!Z)continue;let q=Math.min(z.layer,Z.layer),Y=Math.max(z.layer,Z.layer),se=0;for(;se<v.length&&v[se].some(([le,ke])=>!(Y<le||q>ke));)se++;if(v[se]||(v[se]=[]),v[se].push([q,Y]),t==="TD"){let K=l+36+se*34;F=Math.max(F,K+34);let le=z.x+z.w,ke=z.y+z.h*.62,ge=Z.x+Z.w,ne=Z.y+Z.h*.36,me=ne<ke?-1:1,G=Math.min(12,Math.abs(ne-ke)/2),re=ke===ne?`M ${le} ${ke} C ${K} ${ke-28}, ${K} ${ne+28}, ${ge} ${ne}`:`M ${le} ${ke} L ${K-G} ${ke} Q ${K} ${ke} ${K} ${ke+me*G} L ${K} ${ne-me*G} Q ${K} ${ne} ${K-G} ${ne} L ${ge} ${ne}`;L.push({...B,path:re,labelX:K,labelY:(ke+ne)/2,loopTrack:se})}else{let K=p+34+se*30;F=Math.max(F,K+26);let le=z.x+z.w*.62,ke=z.y+z.h,ge=Z.x+Z.w*.36,ne=Z.y+Z.h,me=ge<le?-1:1,G=Math.min(12,Math.abs(ge-le)/2),re=le===ge?`M ${le} ${ke} C ${le-28} ${K}, ${ge+28} ${K}, ${ge} ${ne}`:`M ${le} ${ke} L ${le} ${K-G} Q ${le} ${K} ${le+me*G} ${K} L ${ge-me*G} ${K} Q ${ge} ${K} ${ge} ${K-G} L ${ge} ${ne}`;L.push({...B,path:re,labelX:(le+ge)/2,labelY:K-4,loopTrack:se})}}let y=Math.max(360,(t==="TD"?F:l)+i+20),H=Math.max(240,(t==="TD"?p:F)+o+20);return{direction:t,width:y,height:H,nodes:D,edges:L,subflowBoxes:_,nodeMap:C,loopCycleMap:e.loopCycleMap}}var ra={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function jr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function _r(e){if(!e)return"";let t=qn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${s(e)}">${s(n)}</span>`}function Uo(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Vr(e,t){let n=t.executions.filter(k=>k.stepId===e.id),a=e.kind==="parallel"?t.executions.filter(k=>k.stepId.startsWith(`${e.id}/`)):[],r=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),u=r?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?u="WaitingApproval":o&&i?.status==="WaitingVerify"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingVerify")&&(u="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingMerge")&&(u="WaitingMerge"):o&&i?.status==="Running"&&(!r||r.status==="Pending"||r.status==="Running")&&(u="Running");let h="rt-pending",c="○",d="待执行";u==="Completed"||u==="Done"?(h="rt-done",c="✓",d="已完成"):u==="Running"?(h="rt-running",c="●",d="执行中"):u==="WaitingVerify"?(h="rt-running",c="🧪",d="验证中"):u==="WaitingMerge"?(h="rt-running",c="🔀",d="合入中"):u==="WaitingApproval"?(h="rt-approval",c="⏳",d="待审批"):u==="Skipped"?(h="rt-skipped",c="↷",d="已跳过"):u==="Failed"||u==="Escalated"?(h="rt-failed",c="✕",d=u==="Escalated"?"已升级":"失败"):u==="Cancelled"&&(h="rt-cancelled",c="⊘",d="已中止");let g,f;if(e.kind==="parallel"){let k=new Map((i?.activeParallelBranches||[]).map(I=>[I.compiledBranchId,I])),N=new Map;for(let I of a)N.set(I.stepId,I);let T=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...a.map(I=>I.stepId),...(i?.activeParallelBranches||[]).filter(I=>I.compiledBranchId.startsWith(`${e.id}/`)).map(I=>I.compiledBranchId)])].map(I=>({id:I.includes("/")?I.slice(I.lastIndexOf("/")+1):I,compiledId:I,title:null,model:null,adapter:null}));if(T.length>0){f=T.map(P=>{let O=k.get(P.compiledId),j=N.get(P.compiledId),ee=O?.status||j?.status||"Pending",X=on(ee);return{branchId:P.id,compiledId:P.compiledId,title:P.title,status:ee,icon:X.icon,cls:X.cls,model:O?.model||j?.model||P.model||null,adapter:O?.adapterName||j?.adapterName||P.adapter||null,sessionId:O?.sessionId||null,verdict:O?.verdict||j?.verdict||null}});let I=f.filter(P=>P.status==="Completed"||P.status==="Done"||P.status==="Skipped").length,A=f.filter(P=>P.status==="Running").length;g=A>0?`⑂ ${I}/${f.length} (运行:${A})`:`⑂ ${I}/${f.length}`}}let m=0;if(i?.loopDomainIterations)for(let[k,N]of Object.entries(i.loopDomainIterations))(k===e.id||k.endsWith(`::${e.id}`))&&(m=Math.max(m,N));let E=i?.stepGlobalAttempts?.[e.id]||n.length,W="";e.maxIterations&&(m>0||E>1)?W=`↺ ${Math.max(m,E)}/${e.maxIterations}`:E>1&&(W=`↺ ×${E}`);let S=[];if(r?.startedAtUtc){let k=new Date(r.startedAtUtc).getTime(),N=r.endedAtUtc?new Date(r.endedAtUtc).getTime():Date.now(),T=Math.max(0,(N-k)/1e3);Number.isFinite(T)&&S.push(ft(T))}let $=[...n,...a].reduce((k,N)=>k+(N.inputTokens||0)+(N.outputTokens||0),0);return $>0&&S.push(`${Uo($)} tok`),{statusCls:h,statusIcon:c,statusLabel:d,loopText:W,telemetryText:S.join(" · "),isCurrent:o,parallelSummary:g,parallelBranches:f}}function ls(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,a=t.direction||"TD",r=!!t.readOnly,i="pan",o=null,u=new Set,h=null,c=null,d=!!t.initialViewport,g=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let f=e.querySelector(".wf-dag-stage"),m=e.querySelector(".wf-canvas-world"),E=e.querySelector(".wf-svg-layer"),W=e.querySelector(".wf-html-layer"),S=e.querySelector(".wf-marquee-box"),x=e.querySelector(".wf-edge-floating-bar"),$=e.querySelector(".wf-runtime-step-detail"),k=null,N={x:0,y:0},T={tx:0,ty:0},I=null,A=null,P=!1,O=()=>{m.style.transform=`translate3d(${g.tx.toFixed(1)}px, ${g.ty.toFixed(1)}px, 0) scale(${g.scale.toFixed(3)})`,t.onViewportChange?.({...g})},j=(y,H)=>{let B=f.getBoundingClientRect();return{x:(y-B.left-g.tx)/g.scale,y:(H-B.top-g.ty)/g.scale}},ee=()=>{if(!o||o.nodes.length===0)return;let y=f.getBoundingClientRect(),H=Math.max(240,y.width||f.clientWidth||640),B=Math.max(180,y.height||f.clientHeight||360),z=24,Z=(H-z*2)/Math.max(1,o.width),q=(B-z*2)/Math.max(1,o.height),Y=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(Z,q)));g={scale:Y,tx:Math.max(z,(H-o.width*Y)/2),ty:Math.max(z,(B-o.height*Y)/2)},d=!0,O()},X=(y,H)=>{let B=f.getBoundingClientRect(),z=H?H.x-B.left:B.width/2,Z=H?H.y-B.top:B.height/2,q=g.scale,Y=Math.max(.25,Math.min(2.2,q*y)),se=Y/q;g={scale:Y,tx:z-(z-g.tx)*se,ty:Z-(Z-g.ty)*se},O()},b=y=>{if(!o||y.length===0)return;let H=y.map(le=>o.nodeMap.get(le)).filter(le=>!!le);if(H.length===0)return;let B=Math.min(...H.map(le=>le.x)),z=Math.min(...H.map(le=>le.y)),Z=Math.max(...H.map(le=>le.x+le.w)),q=Math.max(...H.map(le=>le.y+le.h)),Y=(B+Z)/2,se=(z+q)/2,K=f.getBoundingClientRect();g.tx=K.width/2-Y*g.scale,g.ty=K.height/2-se*g.scale,O()},D=()=>{let y=h&&o&&o.edges.find(H=>H.id===h)||null;C(y),t.onSelectionChange?.([...u],y),t.mode==="runtime"&&U()},C=y=>{if(!y||t.mode!=="studio"||r||!t.onDeleteEdge){x.classList.add("hidden"),x.innerHTML="";return}x.classList.remove("hidden"),x.innerHTML=`
      <span class="mono" style="font-size:11px;">${s(y.from)} → ${s(y.to)} (${s(y.label||y.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,x.querySelector(`#${n}_delEdge`)?.addEventListener("click",H=>{H.stopPropagation(),t.onDeleteEdge?.(y)})},_=()=>{if(!o)return;let y=W.querySelectorAll(".wf-node-card"),H=E.querySelectorAll("g[data-edge-id]");if(!A){y.forEach(q=>{q.classList.remove("is-related","is-dimmed","is-loop-member")}),H.forEach(q=>{q.classList.remove("is-related","is-dimmed")});return}let B=new Set([A]),z=o.loopCycleMap.get(A)||new Set;for(let q of z)B.add(q);let Z=new Set;for(let q of o.edges)(q.from===A||q.to===A||z.has(q.from)&&z.has(q.to))&&(Z.add(q.id),B.add(q.from),B.add(q.to));y.forEach(q=>{let Y=q.dataset.stepId||"";q.classList.toggle("is-related",B.has(Y)),q.classList.toggle("is-loop-member",z.has(Y)&&Y!==A),q.classList.toggle("is-dimmed",!B.has(Y))}),H.forEach(q=>{let Y=q.dataset.edgeId||"";q.classList.toggle("is-related",Z.has(Y)),q.classList.toggle("is-dimmed",!Z.has(Y))})},L=()=>{W.querySelectorAll(".wf-node-card").forEach(y=>{y.classList.toggle("is-selected",u.has(y.dataset.stepId||""))}),E.querySelectorAll("g[data-edge-id]").forEach(y=>{y.classList.toggle("is-selected",y.dataset.edgeId===h)})},U=()=>{if(!$||t.mode!=="runtime")return;let y=[...u][0];if(!y||!o||!c){$.classList.add("hidden"),$.innerHTML="";return}let H=o.nodeMap.get(y);if(!H){$.classList.add("hidden");return}let B=c.executions.filter(K=>K.stepId===y||H.kind==="parallel"&&K.stepId.startsWith(`${y}/`)).slice().reverse(),z=new Map((c.run?.activeParallelBranches||[]).map(K=>[K.executionId,K])),Z=c.currentPrompt?.stepId===y&&!c.run?.isTerminal,q=ra[H.kind]||ra.agent,Y=B.length>0?B.map(K=>{let le=K.startedAtUtc?ft(Math.max(0,((K.endedAtUtc?new Date(K.endedAtUtc).getTime():Date.now())-new Date(K.startedAtUtc).getTime())/1e3)):"-",ke=(K.inputTokens||0)+(K.outputTokens||0),ne=K.stepId!==y&&K.stepId.startsWith(`${y}/`)?K.stepId.slice(y.length+1):K.parallelBranchId||"",me=z.get(K.executionId),G=on(K.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${ne?`<span class="tag tag-wf mono">⑂ ${s(ne)}</span>`:""}
                <span class="tag">#${K.globalAttempt}${K.loopIteration>0?` / 环#${K.loopIteration}`:""}</span>
                <span class="tag ${G.cls}">${G.icon} ${s(G.label)}</span>
                ${K.adapterName?`<span class="tag">${s(K.adapterName)}</span>`:""}
                ${K.model?`<span class="tag mono">${s(K.model)}</span>`:""}
                ${me?.sessionId?`<span class="tag mono" title="会话 ID: ${s(me.sessionId)}">sess:${s(me.sessionId.slice(0,8))}</span>`:""}
                ${K.verdict?`<span class="tag tag-plan">结论: ${s(K.verdict)}</span>`:""}
                ${K.nextStepId?`<span class="tag">→ ${s(K.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${s(le)}${ke>0?` · ${Uo(ke)} tok`:""} · ${s(Ze(K.startedAtUtc))}</span>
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
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',se=Z&&(c.currentPrompt?.fullPrompt||c.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${s(c.currentPrompt.fullPrompt||c.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";$.classList.remove("hidden"),$.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${q.icon}</span>
          <strong>${s(H.label)}</strong>
          <code class="text-muted">${s(H.id)}</code>
          <span class="tag">${s(q.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${Y}</div>
      ${se}
    `,$.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{u.clear(),L(),$.classList.add("hidden")}),$.querySelectorAll("[data-open-artifact]").forEach(K=>{K.onclick=()=>{let le=K.dataset.openArtifact||"";le&&(c?.onOpenArtifact?c.onOpenArtifact(le):gt(le,"已复制产物路径"))}})},l=y=>{o=Oo(y,a),E.setAttribute("width",String(o.width)),E.setAttribute("height",String(o.height)),E.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),m.style.width=`${o.width}px`,m.style.height=`${o.height}px`;let H=c?.run&&!c.run.isTerminal?c.run.currentStepId:null,B=c?.executions[c.executions.length-1],z=o.subflowBoxes.map(q=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${q.x}" y="${q.y}" width="${q.w}" height="${q.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${q.x+10}" y="${q.y+16}">⧉ ${s(q.domainId)} (${s(q.subflowRef)})</text>
      </g>
    `).join(""),Z=o.edges.map(q=>{let Y=q.id===h,se=!!(H&&(q.to===H&&B?.stepId===q.from||q.from===H)),K=q.isLoopEdge?`${n}_arr_loop`:q.isFail?`${n}_arr_fail`:q.isHappy?`${n}_arr_happy`:`${n}_arr_def`,le=["wf-edge-group",q.isLoopEdge?"is-loop":"",q.isFail?"is-fail":"",q.isHappy?"is-happy":"",Y?"is-selected":"",se?"is-runtime-active":""].filter(Boolean).join(" "),ke=q.isLoopEdge&&q.maxIterations?`${q.label||"回环"} ≤${q.maxIterations}`:q.label,ge=q.startsNewRound?`${ke?`${ke} · `:""}↻新轮`:ke,ne=ge?Math.max(32,ge.length*10+14):0,me=ge?`<g class="wf-edge-label-g" transform="translate(${q.labelX.toFixed(1)}, ${q.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-ne/2).toFixed(1)}" y="-9" width="${ne}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${s(ge)}</text>
           </g>`:"";return`
        <g class="${le}" data-edge-id="${s(q.id)}">
          <path class="wf-edge-path" d="${q.path}" marker-end="url(#${K})"></path>
          <path class="wf-edge-hit" d="${q.path}"></path>
          ${me}
        </g>
      `}).join("");E.innerHTML=`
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
      ${z}
      ${Z}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,W.innerHTML=o.nodes.map(q=>{let Y=ra[q.kind]||ra.agent,se=u.has(q.id),K=c?Vr(q,c):null,le=[];if(q.kind==="agent"&&q.model&&le.push(_r(q.model)),q.skills&&q.skills.length>0){let G=q.skills.slice(0,2).map(re=>re.replace(/^(repo|global|user|builtin):/i,""));for(let re of G)le.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${s(re)}">${s(re)}</span>`);q.skills.length>2&&le.push(`<span class="wf-chip wf-chip-skill">+${q.skills.length-2}</span>`)}q.exitCheckCount&&q.exitCheckCount>0&&le.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${q.exitCheckCount}</span>`),q.verifyMode&&le.push(`<span class="wf-chip">${s(q.verifyMode)}</span>`),q.publishMode&&le.push(`<span class="wf-chip wf-chip-branch">${s(q.publishMode)}</span>`),q.deliverMode&&le.push(`<span class="wf-chip wf-chip-branch">${s(q.deliverMode)}</span>`),q.kind==="parallel"&&q.joinMode&&le.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${s(q.joinMode)}</span>`),K?.parallelSummary&&le.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${s(K.parallelSummary)}</span>`),q.checkpoint&&le.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${s(q.checkpoint)}">📌 ${s(q.checkpoint)}</span>`),q.includeDiff&&le.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${s(q.includeDiff)}">Δ ${s(q.includeDiff)}</span>`),q.resourceLock&&le.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${s(q.resourceLock)}">🔒 ${s(q.resourceLock)}</span>`),q.targetBranch&&le.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${s(q.targetBranch)}</span>`),q.uses&&le.push(`<span class="wf-chip wf-chip-subflow" title="${s(q.uses)}">uses:${s(q.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),q.when&&le.push(`<span class="wf-chip" title="when: ${s(q.when)}">when</span>`),q.maxIterations&&!K?.loopText&&le.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${q.maxIterations}</span>`),K?.loopText&&le.push(`<span class="wf-chip wf-chip-loop">${s(K.loopText)}</span>`),K?.telemetryText&&le.push(`<span class="wf-chip wf-chip-tel">${s(K.telemetryText)}</span>`);let ke="";q.kind==="parallel"&&(K?.parallelBranches&&K.parallelBranches.length>0?ke=`<div class="wf-parallel-branches">${K.parallelBranches.map(G=>`
            <div class="wf-parallel-branch-row ${G.cls}" title="${s(`${G.compiledId}${G.sessionId?` · 会话 ${G.sessionId}`:""}${G.verdict?` · 结论 ${G.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${G.icon}</span>
              <span class="wf-parallel-branch-name mono">${s(G.branchId)}</span>
              ${G.verdict?`<span class="wf-parallel-branch-meta">${s(G.verdict)}</span>`:G.model?`<span class="wf-parallel-branch-meta">${s(G.model.length>10?`${G.model.slice(0,9)}…`:G.model)}</span>`:""}
            </div>
          `).join("")}</div>`:q.parallelBranches&&q.parallelBranches.length>0&&(ke=`<div class="wf-parallel-branches">${q.parallelBranches.map(G=>`
            <div class="wf-parallel-branch-row" title="${s(`${G.id}${G.title?` (${G.title})`:""}${G.model?` · ${G.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${s(G.id)}</span>
              ${G.model?`<span class="wf-parallel-branch-meta">${s(G.model.length>10?`${G.model.slice(0,9)}…`:G.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let ge=[];for(let G of q.escapeBadges)ge.push(`<span class="wf-esc-badge is-${G.kind}" title="${s(G.label)}">⚡ ${s(G.label)}</span>`);for(let G of q.danglingEdges)ge.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${s(G.originalTarget)})</span>`);let ne=t.mode==="studio"&&!r?`<div class="wf-node-ports">
             ${jr(q.kind).map(G=>`<button type="button" class="wf-port ${G.cls}" data-port-from="${s(q.id)}" data-port-kind="${s(G.portKind)}" title="拖拽连线：${s(G.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",Y.cls,se?"is-selected":"",q.isEntry?"is-entry":"",q.errorCount>0?"has-error":"",K?K.statusCls:"",K?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${s(q.id)}" style="left:${q.x}px;top:${q.y}px;width:${q.w}px;min-height:${q.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${K?K.statusIcon:Y.icon}</span>
            <span class="wf-node-title" title="${s(q.label)}">${s(q.label)}</span>
            ${q.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${q.errorCount>0?`<span class="wf-node-err-dot" title="${q.errorCount} 个校验错误">!${q.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${s(q.id)} <span class="wf-node-kind-lbl">· ${s(Y.label)}</span></div>
          ${le.length>0?`<div class="wf-node-chips">${le.join("")}</div>`:""}
          ${ke}
          ${ge.length>0?`<div class="wf-node-alerts">${ge.join("")}</div>`:""}
          ${ne}
        </div>
      `}).join(""),W.querySelectorAll(".wf-node-card").forEach(q=>{let Y=q.dataset.stepId||"";q.addEventListener("mouseenter",()=>{A=Y,_()}),q.addEventListener("mouseleave",()=>{A===Y&&(A=null,_())}),q.addEventListener("click",se=>{se.stopPropagation(),h=null,t.mode==="studio"&&(se.shiftKey||se.ctrlKey||se.metaKey)?u.has(Y)?u.delete(Y):u.add(Y):u=new Set([Y]),L(),D()}),q.addEventListener("dblclick",se=>{se.stopPropagation(),t.onNodeDoubleClick?.(Y)})}),W.querySelectorAll(".wf-port").forEach(q=>{q.addEventListener("pointerdown",Y=>{Y.stopPropagation(),Y.preventDefault();let se=q.dataset.portFrom||"",K=q.dataset.portKind||"next",le=j(Y.clientX,Y.clientY);k="connect",I={stepId:se,portKind:K,x:le.x,y:le.y},f.classList.add("is-connecting")})}),E.querySelectorAll("g[data-edge-id]").forEach(q=>{q.addEventListener("click",Y=>{Y.stopPropagation();let se=q.dataset.edgeId||null;u.clear(),h=h===se?null:se,L(),D()})}),O(),t.mode==="runtime"&&U()},p=y=>{y.preventDefault();let H=y.deltaY<0?1.12:1/1.12;X(H,{x:y.clientX,y:y.clientY})},v=y=>{if(y.button!==0&&y.button!==1)return;let H=y.target;if(!(H?.closest(".wf-node-card")||H?.closest(".wf-runtime-mini-controls")||H?.closest(".wf-edge-floating-bar")))if(N={x:y.clientX,y:y.clientY},t.mode==="studio"&&(y.shiftKey||i==="select")&&y.button===0){k="marquee",S.classList.remove("hidden");let B=f.getBoundingClientRect();S.style.left=`${y.clientX-B.left}px`,S.style.top=`${y.clientY-B.top}px`,S.style.width="0px",S.style.height="0px"}else k="pan",T={tx:g.tx,ty:g.ty},f.classList.add("is-panning")},R=y=>{if(!(!k||P)){if(k==="pan")g.tx=T.tx+(y.clientX-N.x),g.ty=T.ty+(y.clientY-N.y),O();else if(k==="marquee"){let H=f.getBoundingClientRect(),B=Math.min(N.x,y.clientX)-H.left,z=Math.min(N.y,y.clientY)-H.top,Z=Math.abs(y.clientX-N.x),q=Math.abs(y.clientY-N.y);S.style.left=`${B}px`,S.style.top=`${z}px`,S.style.width=`${Z}px`,S.style.height=`${q}px`}else if(k==="connect"&&I){let H=j(y.clientX,y.clientY),B=E.querySelector(`#${n}_draftPath`);if(B){B.classList.remove("hidden");let z=I.x,Z=I.y,q=(H.x-z)*.45,Y=(H.y-Z)*.45,se=a==="TD"?`M ${z} ${Z} C ${z} ${Z+Y}, ${H.x} ${H.y-Y}, ${H.x} ${H.y}`:`M ${z} ${Z} C ${z+q} ${Z}, ${H.x-q} ${H.y}, ${H.x} ${H.y}`;B.setAttribute("d",se)}}}},F=y=>{if(!k||P)return;let H=k;if(k=null,f.classList.remove("is-panning","is-connecting"),H==="pan")Math.hypot(y.clientX-N.x,y.clientY-N.y)<5&&(u.size>0||h)&&(u.clear(),h=null,L(),D());else if(H==="marquee"){if(S.classList.add("hidden"),o){let B=j(Math.min(N.x,y.clientX),Math.min(N.y,y.clientY)),z=j(Math.max(N.x,y.clientX),Math.max(N.y,y.clientY)),Z=y.shiftKey?new Set(u):new Set;for(let q of o.nodes)q.x<z.x&&q.x+q.w>B.x&&q.y<z.y&&q.y+q.h>B.y&&Z.add(q.id);u=Z,h=null,L(),D()}}else if(H==="connect"&&I){let B=E.querySelector(`#${n}_draftPath`);B&&B.classList.add("hidden");let Z=document.elementFromPoint(y.clientX,y.clientY)?.closest(".wf-node-card")?.dataset.stepId;Z&&Z!==I.stepId&&t.onConnectPort?.(I.stepId,I.portKind,Z),I=null}};return f.addEventListener("wheel",p,{passive:!1}),f.addEventListener("pointerdown",v),window.addEventListener("pointermove",R),window.addEventListener("pointerup",F),e.querySelectorAll("[data-rt-act]").forEach(y=>{y.onclick=H=>{H.stopPropagation();let B=y.dataset.rtAct;B==="fit"?ee():B==="zoomIn"?X(1.18):B==="zoomOut"&&X(1/1.18)}}),{render(y,H={}){H.direction&&(a=H.direction),H.readOnly!==void 0&&(r=H.readOnly),H.selectedStepIds!==void 0&&(u=new Set(H.selectedStepIds)),H.selectedEdgeId!==void 0&&(h=H.selectedEdgeId),H.runtimeOverlay!==void 0&&(c=H.runtimeOverlay),l(y),H.fitIfFirst&&!d&&window.requestAnimationFrame(()=>{P||ee()})},setInteractionTool(y){i=y,f.classList.toggle("is-select-tool",y==="select")},fitToView:ee,zoomBy(y){X(y)},centerOnNodes:b,getViewport(){return{...g}},setViewport(y){g={...y},d=!0,O()},getLayout(){return o},destroy(){P=!0,f.removeEventListener("wheel",p),f.removeEventListener("pointerdown",v),window.removeEventListener("pointermove",R),window.removeEventListener("pointerup",F)}}}function zr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function Kr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function hn(e,t){if(!zr(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let a=n.length>0?`（${n.join(" → ")}）`:"",r=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${a}。${r}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Qe(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),M("已刷新至最新工单修订状态")),!0}async function jo(e,t){if(!Kr(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],a=n.slice(0,12),r=a.length>0?`

检测到分叉文件（${n.length} 个）：
${a.map(h=>`• ${h}`).join(`
`)}${n.length>a.length?`
… 以及其余 ${n.length-a.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",o=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${r}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Qe(o,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}var Vt=null,ma=new Map,Hs=new Set,cs=new Map,bn=0,Zt=new Map,Fs=new Map,Ns=new Map,ps=new Map,qs=new Map,fa=new Map,kn=new Map,$n=new Map,Xt=new Set,Cs=new Map,ga=new Map,Ls=new Map,As=new Map,Rs=new Map,da=new Map,ds=new Set,jn=new Map,ca=new Set,wn=new Map,ua=new Set,us=new Set,ha=new Map,pa=new Set,va=new Map,Vo=new Map,Dn="";function zo(e){us.add(e),wn.delete(e)}var Ds=null,la="graph";function ya(){Ds&&(Ds.destroy(),Ds=null)}function zn(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function Ws(e){let t=`${e}:`;for(let a of[...kn.keys()])(a===e||a.startsWith(t))&&kn.delete(a);for(let a of[...$n.keys()])(a===e||a.startsWith(t))&&$n.delete(a);let n=Zt.get(e);n&&n.pendingApproval&&Zt.set(e,{...n,pendingApproval:null})}function Ko(){Vt=null,bn=0,Dn="",ya()}function Go(){ma.clear(),Hs.clear(),cs.clear(),Zt.clear(),Fs.clear(),ha.clear(),pa.clear(),va.clear(),Ns.clear(),ps.clear(),qs.clear(),fa.clear(),kn.clear(),$n.clear(),Cs.clear(),ga.clear(),Ls.clear(),As.clear(),Rs.clear(),da.clear(),ds.clear(),jn.clear(),ca.clear(),wn.clear(),ua.clear(),us.clear(),Dn=""}function Jo(){if(Vt===null)return!1;if(bn>0)return!0;let e=cs.get(Vt);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Qo(e,t,n,a){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:r,sessionOpenHint:i}=e,o=r.task,u=document.getElementById("detailBody"),h=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",c=o.status==="Waiting"&&o.waitKind==="HumanAction",d=o.status==="Waiting"&&o.waitKind==="UserPaused",g=document.getElementById("detailId");g.textContent=`#${o.id}`,g.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"||h||c?"task-key-warn":""}`,g.onclick=()=>gt(`#${o.id}`,"已复制工单编号");let f=document.getElementById("detailRevision");if(f){let k=o.revision??1;f.textContent=`r${k}`,f.title=`工单乐观并发修订号 r${k}`}let m=document.getElementById("detailStatus");m.textContent=Ys(o.status,o.waitKind),m.className=`status-badge st-${d?"UserPaused":c?"HumanAction":o.status}`,document.getElementById("detailTitle").textContent=o.title;let E=Vt===o.id&&!!u.querySelector("#detailSlotTop");if(!E){ya(),Dn="",Vt=o.id,u.innerHTML=`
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
    `;let k=ma.get(o.id);if(k){let N=document.getElementById("commitInspectArea");if(N)try{N.innerHTML=Yo(k)}catch{ma.delete(o.id)}}try{Qr(o.id,t,n)}catch(N){throw Vt=null,N}}let W=u.scrollTop,S=document.getElementById("detailMsgList"),x=S.scrollTop;try{Ua(e,t,n,a,i)}catch(k){throw E||(Vt=null),k}u.scrollTop=W,S.scrollTop=x,document.getElementById("detailDrawer").classList.contains("hidden")&&Ve("detailDrawer")}function Ua(e,t,n,a,r){let{detail:i,liveSessionState:o,waiterConnected:u,collabWaiterConnected:h,mergeWaiterConnected:c,pendingMergeRetry:d,isStaleSession:g,sessionActivity:f}=e,m=i.task,E=Array.isArray(i.subtasks)?i.subtasks:[],W=Array.isArray(i.prerequisites)?i.prerequisites:[],S=Array.isArray(i.dependents)?i.dependents:[],x=Array.isArray(i.events)?i.events:[],$=Array.isArray(i.messages)?i.messages:[],k=Array.isArray(i.tags)?i.tags:[],N=Array.isArray(i.stageSpans)?i.stageSpans:[],T=Array.isArray(i.attachments)?i.attachments:[],I=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],A=Array.isArray(a.schedules)?a.schedules:[],P=m.executionMode==="Manual",O=m.status==="Waiting"&&m.waitKind==="HumanAction",j=m.executionMode==="Workflow"||!!(m.workflowId||m.workflowRunId),ee=m.status==="Waiting"&&m.waitKind==="WorkflowApproval",X=m.status==="Waiting"&&m.waitKind==="UserPaused",b=m.workflowRunId?Zt.get(m.workflowRunId):void 0,D=Array.isArray(b?.executions)?b.executions:[],_=(D.find(oe=>oe.stepId===b?.run?.currentStepId)||D[D.length-1])?.stepKind,L=j&&(b?.run?.status==="WaitingVerify"||f?.kind==="WaitingTest"||_==="Verify"),U=j&&(ee||L||b?.run?.status==="WaitingApproval"||_==="Deliver"||_==="Approval"||m.status==="Running"&&!m.sessionId),l=U||X?void 0:o,p=U||X||P?!1:g,v=(U||X||P)&&f&&(f.kind==="SuspectedStale"||f.kind==="SessionNotFound")?void 0:f,R=[];if(["Done","Cancelled"].includes(m.status)||R.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),m.status==="Draft"&&R.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),m.status==="Queued"&&!P){let oe=W.filter(qt=>qt.status!=="Done"&&qt.status!=="Cancelled"),It=oe.length>0,Kt=!!a.hibernateActive,Gt=Kt?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":It?`前置依赖 ${oe.map(qt=>`#${qt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";R.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${It||Kt?"disabled":""} title="${s(Gt)}">▶ 立即开始执行</button>`)}m.status==="Waiting"&&!ee&&!X&&!O&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!j&&!P&&m.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(m.status)&&R.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!j&&!P&&m.status==="PlanReady"&&R.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!j&&!P&&m.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(m.status)&&R.push(`<button type="button" class="btn btn-sm" id="actMerge">${m.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!j&&!P&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(m.status)&&R.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let F=!U&&!P&&m.executionMode!=="ExternalSession"&&["Running","Planning"].includes(m.status)&&!m.sessionId,y=l==="NotFound";if(!U&&!P&&m.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(m.status)&&(p||F||y)&&R.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),m.status==="Failed"||m.status==="Cancelled")if(j&&m.workflowRunId){let oe=ga.get(m.id)||"ResumeFailedStep";R.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${oe==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${oe==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else R.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');j&&!["Done","Cancelled"].includes(m.status)&&R.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),R.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),R.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let B=E.length>0;m.isArchived?(R.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),B&&R.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${E.length})</button>`)):(R.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),B&&R.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${E.length})</button>`));let z=[];m.isArchived&&z.push(`<div class="banner banner-warn">📦 该工单已于 ${Ze(m.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);let Z=m.status==="Failed"||m.lastError?Qs(m.lastError,x):null;m.status==="Failed"&&Z?.isTransientNetwork&&z.push(`<div class="banner banner-warn">🌐 <strong>${s(Z.label)}（区别于代码冲突/验证失败）</strong>：${s(Z.hint)}</div>`),d&&z.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let q=A.filter(oe=>oe.hasOverlapWarning&&oe.lastTaskId===m.id);for(let oe of q)z.push(`<div class="banner banner-err">⚠ ${s(oe.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${oe.name}」创建新工单。`)}</div>`);F?z.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):y?z.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):p&&z.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),i.unreadMessageCount>0&&!h&&z.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let Y=a.activeMerge&&a.activeMerge.taskId===m.id?a.activeMerge:null,se=m.status==="MergeQueued"||Y?Do(Y,a.mergeQueueEntry):"",K=Wo(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${R.join("")}</div>
    ${z.join("")}
    ${se}
    ${K}
  `,ja(e,t,n,a,r),_n(e,t,n,a,r),ba(e,t,n),Vn(e,t,n);let le=k.length?k.map(oe=>`<span class="tag tag-custom" style="border-color:${s(oe.color)};color:${s(oe.color)};">${s(oe.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',ke=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${s(Mt[i.parentTask.status]||i.parentTask.status)}] ${s(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',ge=m.status==="Waiting"?X?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${s(m.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:ee?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${s(m.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:O?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${m.waitingForTaskIds?.length?m.waitingForTaskIds.map(oe=>`#${oe}`).join(", "):"等待信箱消息"}（${s(m.waitMode||"All")}）<br/>
              倒计时：<strong>${s(ea(m.waitTimeoutAtUtc))}</strong>（监听：${h?"在线":"离线"}）
              ${m.waitReason?`<br/>原因：${s(m.waitReason)}`:""}
            </div>
          `:"",ne=m.scheduledTaskId?A.find(oe=>oe.id===m.scheduledTaskId):null,me=m.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${s(ne?`${ne.name} (#${ne.id})`:`定时任务 #${m.scheduledTaskId}`)}</span>
        ${m.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${s(m.scheduledIssueKey)}</span>`:""}
        ${Zr(ne)}
      </div>
    `:"",G=m.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${c?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",re=Array.from(new Set([...m.sessionIds||[],...m.sessionId?[m.sessionId]:[]].filter(Boolean))),ie=re.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${re.length} 个会话（归档时将一并归档）：${re.map(oe=>`<code>${s(oe)}</code>`).join("、")}</div>`:"",ue=Jr(N),pe=i.storageDirPath||"",xe=["Done","Cancelled"].includes(m.status),Te=!xe&&!m.isArchived,Se=m.walkthroughDocPath?I.find(oe=>oe.relativePath.toLowerCase()===m.walkthroughDocPath.toLowerCase()):I.find(oe=>oe.role==="walkthrough"),ye=m.planDocPath?I.find(oe=>oe.relativePath.toLowerCase()===m.planDocPath.toLowerCase()):I.find(oe=>oe.role==="plan"),Be=i.governance,He=E.some(oe=>oe.status!=="Cancelled"),ze=Be?.parentAuditRoundCount??0,at=Be?.latestParentAuditVerdict==="Passed"&&!Be?.parentAuditStale,Ae=Be?.latestParentAuditReportPath||null,Ne=He&&!!(Be?.requireParentAuditRound||ze>0)?`
      <div class="section">
        <div class="wt-banner-card ${at?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${at?`✅ 父单独立审计已达成共识（第 ${ze} 轮）`:ze>0?Be?.parentAuditStale?`⚠️ 第 ${ze} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${ze} 轮独立审计未达成共识（${s(Be?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Be?.latestParentAuditorId?`最新审查：${s(Be.latestParentAuditorId)}${Ae?` · ${s(Ae)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Ae?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!xe&&!m.isArchived&&!at?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Ue=m.requireWalkthrough||Se?`
      <div class="section">
        <div class="wt-banner-card ${Se?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Se?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Se?`${s(Se.relativePath)} · ${(Se.sizeBytes/1024).toFixed(1)} KB · 更新于 ${s(Ze(Se.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${Se?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${Te?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${Se?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",je=I.filter(oe=>!oe.isImage),ot=je.length>0?`
      <div class="ws-file-list">
        ${je.map(oe=>{let It=oe.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':oe.role==="plan"?'<span class="tag tag-warn">方案</span>':oe.isMarkdown?'<span class="tag">MD</span>':oe.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Kt=oe.sizeBytes<1024?`${oe.sizeBytes} B`:`${(oe.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${s(oe.relativePath)}" data-ws-istext="${oe.isText?"1":"0"}" title="${s(oe.storagePath)}">
                ${It}
                <span class="ws-file-path">${s(oe.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Kt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${oe.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${s(oe.relativePath)}">📖 阅读</button>`:""}
                ${oe.isText&&Te?`<button type="button" class="btn btn-xs" data-ws-edit="${s(oe.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${s(oe.relativePath)}" title="下载">⬇</button>
                ${Te?`<button type="button" class="btn btn-xs" data-ws-delete="${s(oe.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",Ye=T.filter(oe=>oe.isImage),mt=I.filter(oe=>oe.isImage&&!Ye.some(It=>It.id===oe.attachmentId)),dt=T.filter(oe=>!oe.isImage&&!I.some(It=>It.attachmentId===oe.id)),Ge=[...Ye,...dt],wt=Ge.length>0?Oa(Ge,t,{canDelete:Te}):"",ln=mt.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${mt.map(oe=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${s(oe.relativePath)}" title="${s(oe.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${s(oe.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(oe.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${s(oe.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${s(oe.relativePath)}">⬇</button>
              ${Te?`<button type="button" class="btn btn-xs" data-ws-delete="${s(oe.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",pt=Math.max(I.length,T.length),xt=pt===0?`<div class="text-muted" style="font-size:12px;">${Te?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",we=m.contextRefs||[],fe=m.excludedScopes||[],Ie=m.changedFiles||[],Re=i.parentContext,ae=!!Re?.sharedContextDocRelativePath||we.length>0||fe.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${Re?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${Re.parentTaskId}/${s(Re.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${Re?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Re.parentTaskId} / ${s(Re.sharedContextDocRelativePath)}${Re.sharedContextTotalBytes?` <span class="text-muted">（${(Re.sharedContextTotalBytes/1024).toFixed(1)} KB${Re.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${we.length>0?`<div class="kv-k">代码锚点（${we.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${we.map(oe=>s(oe)).join(`
`)}</div>`:""}
          ${fe.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${fe.map(oe=>`<span class="tag">${s(oe)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",te=Ie.length>0?`<div class="kv-k">实际改动文件（${Ie.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Ie.map(oe=>s(oe)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${Ue}
    ${Ne}
    ${P?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${s(m.description||"（无详细描述）")}</div>
      </div>
    `}
    ${ae}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${pt}）</h3>
        <div class="action-bar">
          ${ye?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${Te?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${pe?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s(pe)}">📁 ${s(pe)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${ot}
      <div id="detailTaskAttGallery">${wt}</div>
      ${ln}
      ${xt}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${le}</div>
        <div class="kv-k">所属父单</div><div>${ke}</div>
        ${me}
        <div class="kv-k">模式 / 交付</div><div>${m.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${m.executionMode==="PlanOnly"?"仅制定方案":m.executionMode==="ExternalSession"?"绑定现有会话":m.executionMode==="Workflow"?`工作流编排（${s(pn(m.workflowId)||m.workflowId||"默认")}）`:"自动开发"} · ${m.autoMerge?"验证合入主干":"仅分支交付"}`} · P${m.priority}${P?"":` · ${m.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
        <div class="kv-k">${P?"协助环境":"环境 / 模型"}</div><div>${P?m.sessionId?`${s(m.adapterName)} / <strong>${s(m.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${s(m.adapterName)} / <strong>${s(m.model)}</strong>${Gr(m.modelSource)} · 验证：${s(m.verifyPreset)}`}</div>
        <div class="kv-k">派发方式</div><div>${m.dispatchMode==="WakeBoundSession"?`唤醒原会话（${u?"在线":"离线"}）`:"新开会话"}</div>
        ${G}
        ${ge}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${s(m.sessionTitle||"-")}${l?` [${s(l)}]`:""}${Xr(v)}<br/>
          ${v?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${s(Ze(v.lastUpdateTimeUtc))}</span><br/>`:""}
          ${r?`${s(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ie}
        </div>
        <div class="kv-k">分支 / 目录</div><div class="mono">${s(m.branchName||"-")}<br/>${s(m.worktreePath||"-")}</div>
        <div class="kv-k">合入 / 交付</div>
        <div class="mono">
          ${m.mergedCommitHash?`主干：${s(m.mergedCommitHash)}`:m.deliveredBranchHash?`分支：${s(m.deliveredBranchHash)}`:"-"}
        </div>
        ${m.planSummary?`<div class="kv-k">方案摘要</div><div class="desc-box">${s(m.planSummary)}${m.planDocPath?`
${s(m.planDocPath)}`:""}</div>`:""}
        ${m.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${s(m.walkthroughDocPath)}</div>`:""}
        ${m.completionSummary?`<div class="kv-k">交付摘要</div><div class="desc-box">${s(m.completionSummary)}</div>`:""}
        ${te}
        ${m.lastError?`<div class="kv-k">${Z?.isTransientNetwork?"网络故障说明":"最近异常"}</div><div style="color:${Z?.isTransientNetwork?"var(--warn)":"var(--err)"};white-space:pre-wrap;">${Z?`<span class="tag ${Z.isTransientNetwork?"tag-warn":"tag-err"}">${s(Z.label)}</span> `:""}${s(m.lastError)}</div>`:""}
      </div>
    </div>
    ${ue}
  `,Vo.set(m.id,m.revision??1),Xo(m,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${$.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=$.some(oe=>!oe.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let Q=document.getElementById("detailMsgList"),he=[];Q.innerHTML=$.length>0?$.map(oe=>{let It=oe.senderRole==="User"?"用户":oe.fromTaskId?`工单 #${oe.fromTaskId}`:oe.senderRole,Kt=oe.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':oe.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',Gt=oe.attachments||[];Gt.length>0&&he.push(...Gt);let qt=Gt.length>0?`<div class="msg-attachments">${Oa(Gt,t,{canDelete:!1,compact:!0})}</div>`:"",Ot=oe.content?`<div class="msg-body">${s(oe.content)}</div>`:Gt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${oe.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${s(It)}</strong> · <span class="tag">${s(bo[oe.kind]||oe.kind)}</span> ${Kt}</span>
              <span class="text-muted">${Ze(oe.createdAtUtc)}</span>
            </div>
            ${Ot}
            ${qt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',he.length>0&&is(Q,he,t);let Pe=new Map(a.allTasksById);for(let oe of E)Pe.set(oe.id,oe);let Ce=E.filter(oe=>!oe.isArchived),qe=E.filter(oe=>oe.isArchived),nt=i.subtaskProgress||sa(E),$e=aa(nt,"detail"),Ke=oe=>{if(oe.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let It=To(oe,Pe),Kt=It.hasInternalDeps&&It.waveCount>1,Gt=new Map;for(let Ut of It.nodes)Gt.set(Ut.waveIndex,(Gt.get(Ut.waveIndex)||0)+1);let qt=-1,Ot=[];It.hasCycle&&Ot.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let Ut of It.nodes){if(Kt&&Ut.waveIndex!==qt){qt=Ut.waveIndex;let En=Gt.get(Ut.waveIndex)||1,vs=Ut.inCycle?"依赖环兜底":`第 ${Ut.waveIndex+1} 批${En>1?` · 可并行 ×${En}`:""}`;Ot.push(`<div class="wave-group-head"><span class="wave-pill">${s(vs)}</span></div>`)}let jt=Ut.task,dn=[...Ut.inSiblingDeps.map(En=>_o(En,Pe,!1)),...Ut.externalDeps.map(En=>_o(En,Pe,!0))].join("");Ot.push(`
        <div class="subtask-row" data-jump-task="${jt.id}">
          <span class="task-key task-key-sm">#${jt.id}</span>
          <span class="status-badge st-${s(jt.status)}">${s(Mt[jt.status]||jt.status)}</span>
          <span style="flex:1;min-width:120px;">${s(jt.title)}</span>
          ${dn}
          ${jt.mergedCommitHash?`<span class="tag tag-hash">${s(un(jt.mergedCommitHash))}</span>`:""}
          ${!jt.mergedCommitHash&&jt.deliveredBranchHash?`<span class="tag tag-branch">分支@${s(un(jt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return Ot.join("")},it=Hs.has(m.id),ht=qe.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${qe.length})</span>
        <span>${it?"▾":"▸"}</span>
      </button>
      ${it?`<div class="stack-sm">${Ke(qe)}</div>`:""}
    `:"",rt=W.length?W.map(oe=>`
        <div class="subtask-row" data-jump-task="${oe.taskId}">
          <span class="task-key task-key-sm">#${oe.taskId}</span>
          <span class="status-badge st-${s(oe.status)}">${s(Mt[oe.status]||oe.status)}</span>
          <span>${s(oe.title)}</span>
          ${oe.mergedCommitHash?`<span class="tag tag-hash">${s(un(oe.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',Tt=S.length?S.map(oe=>`<button type="button" class="link-chip" data-jump-task="${oe.id}">#${oe.id} ${s(oe.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${Ce.length}${qe.length>0?` · 已归档 ${qe.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${$e}
      <div class="stack-sm">${Ke(Ce)}</div>
      ${ht}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${rt}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${Tt}</div>
    </div>
  `;let en=m.status!=="Done"&&m.status!=="Cancelled",Mn=document.getElementById("detailSlotCancel");en&&!Mn.querySelector("#actCancel")?Mn.innerHTML=`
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
    `:en||(Mn.innerHTML="");let yn=x.slice().reverse().map(oe=>`
    <div class="event-item">
      <div class="event-time">${Ze(oe.createdAtUtc)} · ${s(oe.kind)}</div>
      <div>${s(oe.message)}</div>
      ${oe.detail?`<pre class="event-detail">${s(oe.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${x.length} 条）</h3>
      <div>${yn}</div>
    </div>
  `,Yr(m,r,t,n,e,a),sl(e,t,n,a,r)}function Gr(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${s(t)} 模型档位配置，档位修改时未开始工单会自动同步">${s(t)} 档位</span>`}return""}function _o(e,t,n){let a=t.get(e);if(!a)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let r=a.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${a.id}" title="${s(`#${a.id} [${Mt[a.status]||a.status}] ${a.title}`)}">${o} #${a.id}</span>`}function Jr(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let u=new Date(o.startedAtUtc).getTime(),h=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(h-u)/1e3)}}),a=n.reduce((o,u)=>o+u.sec,0)||1,r=n.map(({span:o,sec:u})=>{let h=u/a*100,c=es[o.status]||"#64748b",d=`${Mt[o.status]||o.status}（第${o.attempt}次）：${ft(u)}`;return`<div style="width:${h.toFixed(2)}%;background:${c};height:100%;" title="${s(d)}"></div>`}).join(""),i=n.map(({span:o,sec:u})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${es[o.status]||"#64748b"};margin-right:5px;"></i>${s(Mt[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${Ze(o.startedAtUtc)} → ${o.endedAtUtc?Ze(o.endedAtUtc):"进行中"}</span>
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
  `}function Yo(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],a=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${s(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',r=n.length>0?n.map(i=>`
        <div class="commit-row">
          <span class="tag tag-hash">${s(i.shortHash)}</span>
          <span>${s(i.subject)}</span>
          <span class="text-muted">${s(i.author)} · ${Ze(i.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${s(e.branchName||"-")} vs ${s(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${s(e.note)}`:""}</div>
    </div>
    ${a}
    <div style="margin-top:6px;">${r}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${s(e.diffStat)}</pre>`:""}
  `}function Qr(e,t,n){let a=document.getElementById("actInspectCommits");a&&(a.onclick=()=>{(async()=>{let S=document.getElementById("commitInspectArea");S.textContent="正在读取 Git 提交信息...";try{let x=await t.inspectCommits(e),$=Yo(x);ma.set(e,x),S.innerHTML=$}catch(x){S.innerHTML=`<div class="banner banner-err">${s(x.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),u=document.getElementById("msgContent"),h=document.getElementById("msgAddImgBtn"),c=document.getElementById("msgAddFileBtn"),d=document.getElementById("msgAttImageInput"),g=document.getElementById("msgAttFileInput"),f=()=>cs.get(e)||[],m=()=>{if(!o)return;let S=f();o.classList.toggle("hidden",S.length===0&&bn===0);let x=bn>0?`<span class="tag tag-wait">⏳ 正在上传 ${bn} 个附件...</span>`:"";o.innerHTML=na(S,t)+x,is(o,S,t,{onRemovePending:async $=>{let k=f().filter(N=>N.id!==$.id);cs.set(e,k),m(),await t.deleteAttachment($.id).catch(()=>{})}})},E=async S=>{if(S.length!==0){bn+=S.length,m();try{let x=f(),$=await Es(S,t,{maxCount:10,currentCount:x.length});$.length>0&&(cs.set(e,[...x,...$]),M(`已附加 ${$.length} 个文件，点击发送即可发出`))}catch(x){M(`附件上传失败：${x.message}`)}finally{bn=Math.max(0,bn-S.length),m()}}};m(),h&&d&&(h.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let S=d.files?Array.from(d.files):[];S.length>0&&E(S)}),c&&g&&(c.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let S=g.files?Array.from(g.files):[];S.length>0&&E(S)}),i&&Hn(i,S=>{E(S)}),u&&u.addEventListener("paste",S=>{let x=os(S.clipboardData);x.length>0&&(S.preventDefault(),E(x))});let W=document.getElementById("steerTaskForm");W&&(W.onsubmit=S=>{S.preventDefault(),(async()=>{let x=document.getElementById("steerContent"),$=document.getElementById("steerLiveCheck"),k=x?.value.trim()||"";if(!k){M("请输入补充指令内容");return}try{let N=!!$?.checked,T=Vo.get(e),I=await t.steerTask(e,{content:k,live:N,deliveryMode:N?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:T});x&&(x.value=""),ha.delete(e),va.delete(e),I.liveDelivered?M(`补充指令 #${I.note.id} 已即时追发至活跃会话`):I.degradedToQueue?M(`即时追发已安全降级排队：${I.degradationReason||"将在下一步骤边界注入"}`):M(`补充指令 #${I.note.id} 已排队（r${I.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(N){if(await hn(N,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;M(`发送补充指令失败：${N.message}`)}})()}),r&&(r.onsubmit=S=>{S.preventDefault(),(async()=>{try{if(bn>0){M("请等待附件上传完成后再发送");return}let x=document.getElementById("msgKind").value,$=document.getElementById("msgContent"),k=$.value.trim(),N=f();if(!k&&N.length===0){M("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,k,x,N.map(T=>T.id)),$.value="",cs.delete(e),m(),M(N.length>0?`已发送消息（含 ${N.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(x){M(`发送失败：${x.message}`)}})()})}function Yr(e,t,n,a,r,i){let o=(_,L)=>{let U=document.getElementById(_);U&&(U.onclick=()=>{L().catch(l=>M(l.message))})},u=document.getElementById("actEdit");u&&(u.onclick=()=>a.onEditTask(e,r.detail.attachments||[]));let h=document.getElementById("detailTaskAttSection"),c=document.getElementById("detailTaskAttGallery"),d=r.detail.attachments||[];c&&d.length>0&&is(c,d,n,{onDelete:async _=>{await n.deleteAttachment(_.id),M(`已移除附件：${_.fileName}`),await a.onRefresh()}});let f=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,m=r.detail.workspaceFiles||[],E=e.walkthroughDocPath?m.find(_=>_.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):m.find(_=>_.role==="walkthrough"),W=e.planDocPath?m.find(_=>_.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):m.find(_=>_.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(_=>{_.onclick=()=>{let L=_.dataset.openTestLog;L&&a.onOpenTestLogFile(L)}});let S=document.getElementById("detailOpenTaskLogsBtn");S&&(S.onclick=()=>a.onOpenTaskLogs(e.id));let x=async()=>{let _=await n.openTaskStorageFolder(e.id);M(_.message||`已打开工单 #${e.id} 文件空间`)};o("actOpenStorageDir",x),o("detailOpenStorageDirBtn",x);let $=document.getElementById("detailCopyStorageDirBtn");$&&r.detail.storageDirPath&&($.onclick=()=>gt(r.detail.storageDirPath,"已复制工单存储空间目录"));let k=document.getElementById("detailReadWalkthroughBtn");k&&E&&(k.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E.relativePath,mode:"preview",readOnly:!f,onSaved:a.onRefresh}));let N=document.getElementById("detailEditWalkthroughBtn");N&&(N.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:E?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:a.onRefresh}));let T=r.detail.governance?.latestParentAuditReportPath||null,I=document.getElementById("detailReadParentAuditBtn");I&&T&&(I.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:T,mode:"preview",readOnly:!0}));let A=document.getElementById("detailApproveParentAuditBtn");A&&(A.onclick=()=>{(async()=>{if(await Qe(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){A.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),M(`已记录父单 #${e.id} 审计通过`),await a.onRefresh()}catch(L){M(`记录父单审计失败：${L.message}`),A.disabled=!1}}})()});let P=document.getElementById("detailReadPlanBtn");P&&W&&(P.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:W.relativePath,mode:"preview",readOnly:!f,onSaved:a.onRefresh}));let O=document.getElementById("detailReadParentContextBtn"),j=r.detail.parentContext;O&&j?.sharedContextDocRelativePath&&(O.onclick=()=>a.onOpenDocument({taskId:j.parentTaskId,taskTitle:j.parentTitle,relativePath:j.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let ee=document.getElementById("detailNewDocBtn");if(ee&&(ee.onclick=()=>a.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:a.onRefresh})),h&&(h.querySelectorAll("[data-ws-open]").forEach(_=>{_.onclick=()=>{let L=_.dataset.wsOpen||"",U=_.dataset.wsIstext==="1";L&&(U?a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L,mode:"preview",readOnly:!f,onSaved:a.onRefresh}):n.downloadTaskFile(e.id,L).catch(l=>M(`下载失败：${l.message}`)))}}),h.querySelectorAll("[data-ws-preview]").forEach(_=>{_.onclick=()=>{let L=_.dataset.wsPreview||"";L&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L,mode:"preview",readOnly:!f,onSaved:a.onRefresh})}}),h.querySelectorAll("[data-ws-edit]").forEach(_=>{_.onclick=()=>{let L=_.dataset.wsEdit||"";L&&a.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:L,mode:"edit",readOnly:!1,onSaved:a.onRefresh})}}),h.querySelectorAll("[data-ws-open-img]").forEach(_=>{_.onclick=()=>{let L=_.dataset.wsOpenImg||"",U=m.find(l=>l.relativePath===L);!L||!U||n.getTaskFileUrl(e.id,L,U.mimeType).then(l=>{let p={id:U.attachmentId||`file:${e.id}:${L}`,taskId:e.id,ownerKind:"Task",fileName:U.fileName,mimeType:U.mimeType,sizeBytes:U.sizeBytes,isImage:!0,storagePath:U.storagePath,relativePath:U.relativePath,createdAtUtc:U.updatedAtUtc,downloadUrl:l};Is(p,n,l)}).catch(l=>M(`预览图片失败：${l.message}`))}}),h.querySelectorAll("[data-ws-download]").forEach(_=>{_.onclick=()=>{let L=_.dataset.wsDownload||"";L&&n.downloadTaskFile(e.id,L).catch(U=>M(`下载失败：${U.message}`))}}),h.querySelectorAll("[data-ws-delete]").forEach(_=>{_.onclick=()=>{let L=_.dataset.wsDelete||"";L&&n.deleteTaskFile(e.id,L).then(()=>(M(`已删除文件：${L}`),a.onRefresh())).catch(U=>M(`删除失败：${U.message}`))}})),f&&h){let _=async v=>{if(v.length!==0)try{let R=await Es(v,n,{taskId:e.id,maxCount:50,currentCount:d.length});R.length>0&&(M(`已为工单 #${e.id} 添加 ${R.length} 个附件`),await a.onRefresh())}catch(R){M(`上传附件失败：${R.message}`)}};Hn(h,v=>{_(v)});let L=document.getElementById("detailAddImgBtn"),U=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),p=document.getElementById("detailAttFileInput");L&&l&&(L.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let v=l.files?Array.from(l.files):[];v.length>0&&_(v)}),U&&p&&(U.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let v=p.files?Array.from(p.files):[];v.length>0&&_(v)})}let X=document.getElementById("actCreateSub");X&&(X.onclick=()=>a.onCreateSubtask(e.id));let b=document.getElementById("copySessionBtn");b&&(b.onclick=()=>gt(t,"已复制会话标识"));let D=document.getElementById("toggleArchivedSubsBtn");D&&(D.onclick=()=>{Hs.has(e.id)?Hs.delete(e.id):Hs.add(e.id),Ua(r,n,a,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(_=>{_.onclick=()=>a.onSelectTask(Number(_.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(_=>{_.onclick=L=>{L.stopPropagation(),a.onSelectTask(Number(_.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),M(`工单 #${e.id} 已发布`),await a.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),M(`工单 #${e.id} 已手动开始执行`),await a.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),M(`工单 #${e.id} 已强制唤醒`),await a.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),M(`工单 #${e.id} 已改由新会话启动`),await a.onRefresh()}),o("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),M(`工单 #${e.id} 已批准并开工`),await a.onRefresh()}catch(_){if(!await hn(_,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>a.onRefresh()}))throw _}}),o("actMerge",async()=>{let _=await n.submitForMerge(e.id,"人工手动触发交付",!0);_?.blockedByMissingTestVerification||_?.blockedByUnreadMessages?M(String(_.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):M(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await a.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),M(`工单 #${e.id} 已标记完成`),await a.onRefresh()});let C=document.getElementById("wfRetryMode");C&&(C.onchange=()=>{ga.set(e.id,C.value)}),o("actRetry",async()=>{let _=C?.value||ga.get(e.id);await n.retryTask(e.id,_),M(`工单 #${e.id} 已重新激活${_?` (${_})`:""}`),await a.onRefresh()}),o("actWorkflowAbort",async()=>{await Qe(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),M(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await a.onRefresh())}),o("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),M(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await a.onRefresh()}),o("actArchive",async()=>{let _=await n.archiveTask(e.id,!0,!1);M(_.message||`工单 #${e.id} 已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actArchiveTree",async()=>{let _=await n.archiveTask(e.id,!0,!0);M(_.message||`工单 #${e.id} 及子单已归档`),a.onCloseDrawer(),await a.onRefresh()}),o("actUnarchive",async()=>{let _=await n.archiveTask(e.id,!1,!1);M(_.message||`工单 #${e.id} 已取消归档`),await a.onRefresh()}),o("actUnarchiveTree",async()=>{let _=await n.archiveTask(e.id,!1,!0);M(_.message||`工单 #${e.id} 及子单已取消归档`),await a.onRefresh()}),o("actCancel",async()=>{let _=document.getElementById("cancelPolicy").value,L=document.getElementById("cancelCleanWt").checked,U=await n.cancelTask(e.id,_,L),l=Array.isArray(U?.cancelled)?U.cancelled.length:Array.isArray(U?.cancelledIds)?U.cancelledIds.length:1;M(l>1?`工单 #${e.id} 及关联的 ${l-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await a.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),M("已全部标为已确认"),await a.onRefresh()})}function Xr(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${s(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Zr(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let a=Ss(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` · ${Ze(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${s(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function el(e,t,n){let a=n?.preview,r=Array.isArray(t?.executions)?t.executions:[],i=new Map;for(let d of r)i.set(d.stepId,d);let o=[];if(a?.nodes?.length)for(let d of a.nodes)o.push({id:d.id,label:d.label||d.id,kind:d.kind||"step",parallelBranchIds:d.parallelBranchIds});else{let d=new Set;for(let g of r)g.stepId.includes("/")&&d.has(g.stepId.split("/")[0])||d.has(g.stepId)||(d.add(g.stepId),o.push({id:g.stepId,label:g.stepId,kind:g.stepKind}));t?.run?.currentStepId&&!d.has(t.run.currentStepId)&&o.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(o.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let u=t?.run?.currentStepId||"",h=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${o.map((d,g)=>{let f=i.get(d.id),m=u===d.id,E=f?.status||"Pending";m&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?E="WaitingApproval":m&&h==="WaitingVerify"?(!f||f.status==="Pending"||f.status==="Running"||f.status==="WaitingVerify")&&(E="WaitingVerify"):m&&h==="WaitingMerge"?(!f||f.status==="Pending"||f.status==="Running"||f.status==="WaitingMerge")&&(E="WaitingMerge"):m&&(h==="Running"||e.status==="Running")&&(!f||f.status==="Pending"||f.status==="Running")&&(E="Running");let W=on(E),S=f&&(f.globalAttempt>1||f.loopIteration>0)?`<span class="wf-step-iter">#${f.globalAttempt}${f.loopIteration>0?`/L${f.loopIteration}`:""}</span>`:"",x="";if(d.kind.toLowerCase()==="parallel"){let $=d.parallelBranchIds?.length?d.parallelBranchIds:[...new Set(r.filter(k=>k.stepId.startsWith(`${d.id}/`)).map(k=>k.stepId))];$.length>0&&(x=`<span class="wf-step-iter">⑂${$.filter(N=>{let T=i.get(N);return T&&(T.status==="Completed"||T.status==="Done"||T.status==="Skipped")}).length}/${$.length}</span>`)}return`
      ${g>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${W.cls}${m?" is-current":""}" title="${s(`${d.id} (${d.kind}) · ${W.label}`)}">
        <span class="wf-step-icon">${W.icon}</span>
        <span class="wf-step-name">${s(d.label)}</span>
        <span class="wf-step-kind">${s(d.kind)}</span>
        ${x}
        ${S}
      </div>
    `}).join("")}</div>`}function tl(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",a=Array.isArray(e.executions)?e.executions:[],r=n?a.filter(o=>o.stepId.startsWith(`${n}/`)):[];return t.length===0&&r.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(o=>{let u=on(o.status);return`<span class="tag ${u.cls}" title="${s(`${o.compiledBranchId}${o.sessionId?` · 会话 ${o.sessionId}`:""}${o.error?` · ${o.error}`:""}`)}">${u.icon} ⑂ ${s(o.branchId)}${o.model?` (${s(o.model)})`:""}${o.sessionId?` · ${s(o.sessionId.slice(0,6))}`:""}</span>`}):r.map(o=>{let u=on(o.status),h=o.stepId.slice(n.length+1);return`<span class="tag ${u.cls}" title="${s(`${o.stepId} · ${u.label}`)}">${u.icon} ⑂ ${s(h)}${o.model?` (${s(o.model)})`:""}${o.verdict?` · ${s(o.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function nl(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),a=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],r=Array.isArray(e.executions)?e.executions:[],i=n.map(([u,h])=>{let c=a.find(g=>g.loopKey===u||g.subflowDomainId===u||g.stepId===u),d=c?` / ${c.maxIterations} (超限→${c.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${s(u)}">🔁 ${s(u)}: ${h}${s(d)}</span>`});if(i.length===0&&r.length===0)return"";let o=r.slice(-12).reverse().map(u=>{let h=on(u.status),c=u.transitionEdgeKind?`边:${u.transitionEdgeKind}`:"",d=u.verdict?`结论:${u.verdict}`:"",g=u.nextStepId?`→ ${u.nextStepId}`:"",f=u.loopIteration>0?`循环#${u.loopIteration}`:`第${u.globalAttempt}次`,m=u.error||u.summary||"",E=u.endedAtUtc?ft(Math.max(0,(new Date(u.endedAtUtc).getTime()-new Date(u.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${h.cls}">${h.icon} ${s(u.stepId)}</span>
        <span class="tag">${s(u.stepKind)}</span>
        <span class="tag">${s(f)}</span>
        ${c?`<span class="tag tag-plan">${s(c)}</span>`:""}
        ${d?`<span class="tag">${s(d)}</span>`:""}
        ${g?`<span class="tag">${s(g)}</span>`:""}
        <span class="text-faint wf-exec-dur">${s(E)}</span>
        ${m?`<div class="wf-exec-note">${s(m)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${i.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${o?`<div class="wf-exec-list">${o}</div>`:""}
    </div>
  `}function ja(e,t,n,a,r){let i=document.getElementById("detailSlotHuman");if(!i)return;let o=e.detail.task;if(o.executionMode!=="Manual"){i.innerHTML="",Dn="";return}let u=i.querySelector("#humanCompleteSummary");u&&Ls.set(o.id,u.value);let h=i.querySelector("#humanCompleteCommit");h&&As.set(o.id,h.value);let c=i.querySelector("#humanAssistInstruction");c&&Rs.set(o.id,c.value);let d=i.querySelector("#humanAssistAdapter");d&&da.set(o.id,d.value);let f=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(v=>v.status!=="Done"&&v.status!=="Cancelled"),m=o.status==="Done"||o.status==="Cancelled",E=o.status==="Waiting"&&o.waitKind==="HumanAction",W=!m&&(E||o.status==="Failed"),S=ds.has(o.id),x=a.adapters||[],$=JSON.stringify({id:o.id,status:o.status,waitKind:o.waitKind,desc:o.description,sessionId:o.sessionId||"",sessionTitle:o.sessionTitle||"",openHint:r||"",unmetIds:f.map(v=>v.taskId),assistExpanded:S,adapters:x.map(v=>`${v.name}:${v.isAvailable?1:0}`)});if($===Dn&&i.children.length>0)return;Dn=$;let k=o.description?.trim()?as(o.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',N=Ls.get(o.id)??"",T=As.get(o.id)??"",I=Rs.get(o.id)??"",A=da.get(o.id)??"",P=[`<option value=""${A?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...x.map(v=>{let R=v.displayName||v.name;return`<option value="${s(v.name)}"${A===v.name?" selected":""}>${s(R)}（${v.isAvailable?"就绪":"未连"}）</option>`})].join(""),O=E?"👤 已就绪 · 等待您人工处理并确认完成":o.status==="Blocked"?`⏳ 等待前置完成（${f.map(v=>`#${v.taskId}`).join("、")||"前置未就绪"}）`:o.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":o.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",j=o.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${s(o.sessionTitle||o.sessionId)}</strong></span>
        ${r?`<code style="font-size:11px;">${s(r)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",ee=m?"":`
      <div class="human-workbench-card ${o.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${s(O)}</div>
            <div class="text-muted" style="font-size:11.5px;margin-top:2px;">
              本工单为【人工参与】关卡，不自动调度 AI，且禁止 AI 通过 CLI/MCP 自动完单。
            </div>
          </div>
          <div class="action-bar">
            <button type="button" class="btn btn-sm" id="humanAssistToggleBtn" title="拉起一个 AI 会话协助调整上下游工单、修改计划或排查前置成果问题">
              🤖 ${S?"收起 AI 协助面板":"拉起 AI 会话进行调整"}
            </button>
          </div>
        </div>
        ${j}
        ${W?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${s(N)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>相关提交哈希（可选，如手动推送 Git 受保护分支后的 commit）</span>
                <input id="humanCompleteCommit" type="text" class="mono" value="${s(T)}" placeholder="留空表示无代码提交" />
              </label>
              <button type="button" class="btn btn-success" id="humanCompleteBtn" style="height:34px;flex-shrink:0;">✓ 确认完成并解锁下游</button>
            </div>
          </div>
        `:""}
        ${S?`
          <div class="human-assist-box" id="humanAssistBox">
            <div class="human-assist-box-head">
              <span>🤖 拉起 AI 协助会话（不改变本单待人工状态，不创建 Worktree）</span>
            </div>
            <label class="field">
              <span>补充指示（可选：告诉 AI 需要修改哪些下游工单、调整计划或核查什么问题）</span>
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${s(I)}</textarea>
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
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${k}</div>
    </div>
    ${ee}
  `;let X=i.querySelector("#humanGuideMarkdownBody");X&&X.querySelectorAll("a.md-rel-link").forEach(v=>{v.onclick=R=>{R.preventDefault();let F=v.dataset.mdRelLink;F&&n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:F,readOnly:m||!!o.isArchived})}});let b=i.querySelector("#humanCompleteSummary");b&&(b.oninput=()=>Ls.set(o.id,b.value));let D=i.querySelector("#humanCompleteCommit");D&&(D.oninput=()=>As.set(o.id,D.value));let C=i.querySelector("#humanAssistInstruction");C&&(C.oninput=()=>Rs.set(o.id,C.value));let _=i.querySelector("#humanAssistAdapter");_&&(_.onchange=()=>da.set(o.id,_.value));let L=i.querySelector("#humanCopyAssistSessionBtn");L&&r&&(L.onclick=()=>gt(r,"已复制协助会话标识"));let U=i.querySelector("#humanAssistToggleBtn");U&&(U.onclick=()=>{ds.has(o.id)?ds.delete(o.id):ds.add(o.id),ja(e,t,n,a,r)});let l=i.querySelector("#humanCompleteBtn");l&&(l.onclick=()=>{(async()=>{let v=(b?.value||"").trim()||"人工确认完成",R=(D?.value||"").trim()||void 0;l.disabled=!0,l.textContent="提交中...";try{await t.completeTask(o.id,v,R),Ls.delete(o.id),As.delete(o.id),ds.delete(o.id),Dn="",M(`人工参与工单 #${o.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(F){M(`确认完成失败：${F.message}`),l.disabled=!1,l.textContent="✓ 确认完成并解锁下游"}})()});let p=i.querySelector("#humanAssistLaunchBtn");p&&(p.onclick=()=>{(async()=>{let v=(C?.value||"").trim()||void 0,R=(_?.value||"").trim()||void 0;p.disabled=!0,p.textContent="正在拉起会话...";try{let F=await t.launchAssistSession(o.id,{instruction:v,adapterName:R});Rs.delete(o.id),Dn="",M(`已拉起 AI 协助会话：${F.sessionTitle||F.sessionId}（${F.adapterName}）`),await n.onRefresh()}catch(F){M(`拉起 AI 协助会话失败：${F.message}`),p.disabled=!1,p.textContent="🚀 立即拉起 AI 协助会话"}})()})}function _n(e,t,n,a,r){let i=document.getElementById("detailSlotWorkflow");if(!i)return;let o=e.detail.task;if(!(o.executionMode==="Workflow"||!!(o.workflowId||o.workflowRunId))){ya(),i.innerHTML="",delete i.dataset.wfSig;return}let h=o.workflowRunId||"",c=h?Zt.get(h):void 0,d=h?Ns.get(h):void 0,g=h?ps.get(h):void 0,f=Array.isArray(c?.executions)?c.executions:[],m=o.workflowId?fa.get(o.workflowId):void 0,E=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",W=h?zn(h,c):"",x=(W?kn.get(W):void 0)||c?.pendingApproval||null,$=W?$n.get(W):void 0,k=c?.maxTotalSteps||m?.preview?.maxTotalSteps||50,N=JSON.stringify({taskId:o.id,status:o.status,waitKind:o.waitKind,waitReason:o.waitReason,workflowId:o.workflowId,runId:h,runStatus:c?.run?.status,currentStepId:c?.run?.currentStepId,currentExecutionId:c?.run?.currentExecutionId,currentRound:c?.run?.currentRound,budgetExceeded:c?.run?.budgetExceededTriggered,activeBranches:c?.run?.activeParallelBranches?.map(b=>`${b.branchId}:${b.status}:${b.sessionId||""}`),totalSteps:c?.run?.totalStepsExecuted,maxSteps:k,execLen:f.length,lastExec:f[f.length-1]?.status,lastExecUpdated:f[f.length-1]?.endedAtUtc,hasPreview:!!m?.preview?.nodes?.length,approvalStep:x?.stepId,approvalNonce:x?.approvalNonce||"",requireNoteOnReject:!!x?.requireNoteOnReject,approvalErr:$,analyticsRounds:d?.rounds?.length??-1,analyticsTokens:d?`${d.totalInputTokens}:${d.totalOutputTokens}:${d.totalCachedTokens}:${d.totalEstimatedCostUsd}`:"",analyticsErr:g||"",viewMode:la});if(i.dataset.wfSig===N)return;let T=document.getElementById("wfApprovalNote");T&&h&&Cs.set(h,T.value),ya(),i.dataset.wfSig=N;let I="";if(E&&h){let b=x?.approvalNonce||"",D=x?.prompt||o.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",C=Cs.get(h)||"";I=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${s(x?.stepId||c?.run?.currentStepId||"approval")}</span>
            ${x?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${s(D)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${x?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${s(C)}</textarea>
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
    `}let A=c?.run?.totalStepsExecuted??0,P=c?.run?.status||(o.workflowRunId?"加载中…":"待启动"),O=c?.run?.currentRound??(d?.rounds?.length||0),j=!!m?.preview?.nodes?.length,ee=j&&la==="graph",X=h?ta(d,{loading:!d&&!g,error:g,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:c?.run?.budgetExceededTriggered}):"";if(i.innerHTML=`
    ${I}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${s(o.workflowId||"Workflow")}</code>
            · 状态 <strong>${s(P)}</strong>
            · 步数 ${A}/${k}
            ${O>0?` · 轮次 <strong>R${O}</strong>`:""}
            ${c?.run?.currentStepId?` · 当前 <code>${s(c.run.currentStepId)}</code>`:""}
          </span>
          ${j?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${ee?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${ee?'<div id="detailWfGraphHost"></div>':el(o,c,m)}
      ${tl(c)}
      ${nl(c,m)}
      ${X}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{la=la==="graph"?"strip":"graph",delete i.dataset.wfSig,_n(e,t,n,a,r)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{h&&(qs.delete(h),ps.delete(h),t.getWorkflowAnalytics({runId:h,includeRounds:!0}).then(b=>{Ns.set(h,b),qs.set(h,Date.now()),Vt===o.id&&(delete i.dataset.wfSig,_n(e,t,n,a,r))}).catch(b=>{ps.set(h,b.message),Vt===o.id&&(delete i.dataset.wfSig,_n(e,t,n,a,r))}))}),ee&&m?.preview){let b=document.getElementById("detailWfGraphHost");b&&(Ds=ls(b,{mode:"runtime",direction:"LR",readOnly:!0}),Ds.render(Un(m.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:c?.run,executions:f,currentPrompt:c?.currentPrompt,isApprovalWait:E,onOpenArtifact:D=>{n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:D,mode:"preview"})}}}))}if(E&&h){let b=document.getElementById("wfApprovalNote");b&&(b.oninput=()=>{Cs.set(h,b.value)});let D=()=>{Ws(h);let l=zn(h,Zt.get(h));t.getWorkflowApproval(h).then(p=>{kn.set(l,p),$n.delete(l);try{_n(e,t,n,a,r)}catch(v){M(`刷新工作流视图失败：${v.message}`)}}).catch(p=>{$n.set(l,p.message);try{_n(e,t,n,a,r)}catch{}})},C=document.getElementById("actWfRefreshApproval");C&&(C.onclick=D);let _=async l=>{let p=document.getElementById("actWfApprove"),v=document.getElementById("actWfReject");try{let R=Zt.get(h),F=zn(h,R),y=kn.get(F)||R?.pendingApproval,H=y?.approvalNonce;if(!H){M("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let B=document.getElementById("wfApprovalNote"),z=B?.value.trim()||void 0;if(!l&&y?.requireNoteOnReject&&!z){M("该审批步骤要求驳回时必须填写原因说明"),B?.focus();return}p&&(p.disabled=!0),v&&(v.disabled=!0),await t.resolveWorkflowApproval(h,{approved:l,approvalNonce:H,note:z,expectedTaskRevision:o.revision}),Cs.delete(h),Ws(h),Fs.delete(h),M(l?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(R){await hn(R,{actionLabel:`工作流审批（工单 #${o.id}）`,onRefresh:()=>n.onRefresh()})||M(`工作流审批操作失败：${R.message}`),Ws(h),Fs.delete(h),D(),p&&(p.disabled=!1),v&&(v.disabled=!1)}},L=document.getElementById("actWfApprove");L&&(L.onclick=()=>{_(!0)});let U=document.getElementById("actWfReject");U&&(U.onclick=()=>{_(!1)})}}async function sl(e,t,n,a,r){let i=e.detail.task;if(!(i.executionMode==="Workflow"||!!(i.workflowId||i.workflowRunId)))return;let u=[];if(i.workflowId&&!fa.has(i.workflowId)){let c=`preview:${i.workflowId}`;Xt.has(c)||(Xt.add(c),u.push(t.validateWorkflow(i.workflowId).then(d=>(fa.set(i.workflowId,d),!0)).catch(()=>!1).finally(()=>{Xt.delete(c)})))}let h=!1;if(i.workflowRunId){let c=i.workflowRunId,d=Zt.get(c),g=Fs.get(c)||0,f=["Done","Cancelled"].includes(i.status);if(!d||!f&&Date.now()-g>3e3){let $=`run:${c}`;Xt.has($)||(Xt.add($),Fs.set(c,Date.now()),u.push(t.getWorkflowRun(c).then(k=>{if(!k?.run)return!1;if(Zt.set(c,k),k.run.status!=="WaitingApproval"&&!k.run.waitingApproval)Ws(c);else if(k.pendingApproval?.approvalNonce){let N=zn(c,k);kn.set(N,k.pendingApproval),$n.delete(N)}return h=!0,!0}).catch(()=>!1).finally(()=>{Xt.delete($)})))}let E=Ns.get(c),W=qs.get(c)||0;if(!E||!f&&Date.now()-W>5e3){let $=`analytics:${c}`;Xt.has($)||(Xt.add($),qs.set(c,Date.now()),u.push(t.getWorkflowAnalytics({runId:c,includeRounds:!0}).then(k=>(Ns.set(c,k),ps.delete(c),!0)).catch(k=>(ps.set(c,k.message),!0)).finally(()=>{Xt.delete($)})))}if(i.status==="Waiting"&&i.waitKind==="WorkflowApproval"){let $=Zt.get(c),k=zn(c,$),N=!!($?.pendingApproval?.approvalNonce||kn.get(k)?.approvalNonce),T=`approval:${k}`;!N&&!Xt.has(T)&&(Xt.add(T),u.push(t.getWorkflowApproval(c).then(I=>{let A=zn(c,Zt.get(c));return kn.set(A,I),$n.delete(A),!0}).catch(I=>{let A=zn(c,Zt.get(c));return $n.set(A,I.message),!0}).finally(()=>{Xt.delete(T)})))}else Ws(c)}if(u.length!==0)try{let c=await Promise.all(u);if(Vt!==i.id)return;c.some(Boolean)&&(h?Ua(e,t,n,a,r):(ja(e,t,n,a,r),_n(e,t,n,a,r),ba(e,t,n),Vn(e,t,n)))}catch(c){M(`同步工作流详情失败：${c.message}`)}}function ba(e,t,n){let a=document.getElementById("detailSlotGovernance");if(!a)return;let r=e.detail.task,i=e.detail.governance,o=i?.pendingExpandCount??0;if(!!!(i&&(o>0||(i.scopeRevision??0)>0||(i.excludedScopeCount??0)>0||["Done","Cancelled","Failed"].includes(r.status)))){jn.delete(r.id),a.innerHTML="";return}let h=jn.get(r.id);!h&&!ca.has(r.id)&&(ca.add(r.id),t.getTaskGovernance(r.id).then(m=>{jn.set(r.id,m),Vt===r.id&&ba(e,t,n)}).catch(()=>{}).finally(()=>{ca.delete(r.id)}));let c=h?.scopeRevisions||[],d=h?h.pendingScopeRevisions&&h.pendingScopeRevisions.length>0?h.pendingScopeRevisions:c.filter(m=>m.status==="Pending"):[],g=c.filter(m=>m.status!=="Pending");if(o<=0&&d.length===0&&g.length===0){a.innerHTML="";return}let f=m=>{let E=yo[m]||m;return`<span class="tag ${m==="Approved"?"tag-hash":m==="Pending"?"tag-warn":m==="Rejected"?"tag-err":""}">${s(E)}</span>`};a.innerHTML=`
    <div class="section" style="${o>0?"border-color:color-mix(in srgb, var(--warn) 60%, var(--border));":""}">
      <div class="section-head">
        <h3>${o>0?`⚠ 待审批扩范围申请（${o} · r${r.revision??1}）`:`🛡 范围变更与豁免记录（${g.length} · r${r.revision??1}）`}</h3>
        <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
      </div>
      ${o>0&&d.length===0?'<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>':d.map(m=>`
            <div class="checkpoint-row" style="margin-top:4px;flex-direction:column;align-items:stretch;gap:6px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="min-width:0;flex:1;">
                  <div>
                    <strong>申请 #${m.id}</strong> ${f(m.status)}
                    ${m.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                    · <span class="mono">${s((m.addedPaths||[]).join(", "))}</span>
                  </div>
                  ${m.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${s(m.reason)}</div>`:""}
                </div>
                <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${m.id}">✓ 批准扩范围</button>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;">
                <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                  <input type="checkbox" data-override-scope-id="${m.id}" ${m.isExcludedOverride?"checked":""} />
                  <span>允许黑名单精确豁免 (allowExcludedOverride)</span>
                </label>
                <input type="text" data-approval-text-id="${m.id}" placeholder="审批意见/豁免依据（豁免时必填）" style="flex:1;min-width:160px;font-size:11.5px;padding:2px 6px;" />
              </div>
            </div>
          `).join("")}
      ${g.length>0?`
          <div style="margin-top:${d.length>0?"8px":"2px"};display:flex;flex-direction:column;gap:4px;">
            ${g.slice().reverse().map(m=>`
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${m.id}${m.revision>0?` · Rev.${m.revision}`:""}</strong>
                    ${f(m.status)}
                    ${m.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                    · <span class="mono">${s((m.addedPaths||[]).join(", "))}</span>
                  </div>
                  ${m.approvalText||m.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${s(m.approvalText||m.reason||"")}</div>`:""}
                </div>
              </div>
            `).join("")}
          </div>
        `:""}
    </div>
  `,a.querySelector("#actRefreshGovScope")?.addEventListener("click",()=>{jn.delete(r.id),ba(e,t,n)}),a.querySelectorAll("[data-approve-scope-id]").forEach(m=>{m.addEventListener("click",()=>{let E=Number(m.dataset.approveScopeId),W=a.querySelector(`[data-override-scope-id="${E}"]`),S=a.querySelector(`[data-approval-text-id="${E}"]`),x=!!W?.checked,k=S?.value.trim()||""||(x?"人工在看板 UI 批准黑名单精确豁免":void 0);m.disabled=!0,(async()=>{try{await t.approveExpandScope(r.id,{pendingRevisionId:E,allowExcludedOverride:x,...k?{approvalText:k}:{},expectedRevision:r.revision}),jn.delete(r.id),M(`工单 #${r.id} 扩范围申请 #${E} 已批准${x?"（含黑名单精确豁免）":""}`),await n.onRefresh()}catch(N){await hn(N,{actionLabel:`批准工单 #${r.id} 扩范围申请 #${E}`,onRefresh:async()=>{jn.delete(r.id),await n.onRefresh()}})||M(`批准扩范围失败：${N.message}`),m.disabled=!1}})()})})}function Vn(e,t,n){let a=document.getElementById("detailSlotCheckpoints");if(!a)return;let r=e.detail.task,i=us.has(r.id),o=wn.get(r.id);i&&!o&&!ua.has(r.id)&&(ua.add(r.id),t.listCheckpoints(r.id).then(c=>{wn.set(r.id,Array.isArray(c?.checkpoints)?c.checkpoints:[]),Vt===r.id&&Vn(e,t,n)}).catch(()=>{wn.set(r.id,[]),Vt===r.id&&Vn(e,t,n)}).finally(()=>{ua.delete(r.id)}));let u=o||[],h=r.executionMode==="PlanOnly";a.innerHTML=`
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
        ${h?'<div class="banner banner-warn" style="margin-bottom:6px;font-size:11.5px;">🔒 PlanOnly 只读方案模式下禁止执行检查点回滚。</div>':""}
        ${o?u.length===0?'<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>':`<div class="stack-sm">
                ${u.map(c=>`
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${s(c.checkpointId)}</strong>
                      ${c.label?` · ${s(c.label)}`:""}
                      <div class="text-muted" style="font-size:11px;">${c.changedFileCount} 文件 · ${s(Ze(c.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${s(c.checkpointId)}" ${h?"disabled":""}>↺ 回滚到此检查点</button>
                  </div>
                `).join("")}
              </div>`:'<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'}
      `:'<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `,a.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{us.has(r.id)?us.delete(r.id):us.add(r.id),Vn(e,t,n)}),a.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{wn.delete(r.id),Vn(e,t,n)}),a.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let d=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(r.id,d),wn.delete(r.id),M(`工单 #${r.id} 已保存检查点`),Vn(e,t,n)}catch(g){M(`保存检查点失败：${g.message}`)}})()}),a.querySelectorAll("[data-rollback-cp]").forEach(c=>{c.addEventListener("click",()=>{let d=c.dataset.rollbackCp||"";d&&(c.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(r.id,d,!1),wn.delete(r.id),M(`工单 #${r.id} 已回滚至检查点 ${d}`),await n.onRefresh()}catch(g){await jo(g,{checkpointId:d,onForceRollback:async()=>{await t.rollbackCheckpoint(r.id,d,!0),wn.delete(r.id),M(`工单 #${r.id} 已强制回滚至检查点 ${d}`),await n.onRefresh()}})||await hn(g,{actionLabel:`回滚工单 #${r.id} 检查点 ${d}`,onRefresh:()=>n.onRefresh()})||M(`回滚检查点失败：${g.message}`),c.disabled=!1}})())})})}function al(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${s(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function Xo(e,t){let n=document.getElementById("detailSteeringSection"),a=document.getElementById("detailSteeringHeading"),r=document.getElementById("detailSteeringMeta"),i=document.getElementById("detailSteeringCapHint"),o=document.getElementById("detailSteeringList"),u=document.getElementById("steerTaskForm");if(!n||!a||!r||!i||!o)return;let h=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,c=ha.get(e.id),d=Date.now(),g=va.get(e.id)??0;!pa.has(e.id)&&(!c||d-g>=5e3)&&(pa.add(e.id),va.set(e.id,d),t.listSteeringNotes(e.id).then(E=>{ha.set(e.id,E),Vt===e.id&&Xo(e,t)}).catch(()=>{}).finally(()=>{pa.delete(e.id)}));let f=c?.notes??[],m=c?.pendingCount??f.filter(E=>!E.consumedAtUtc).length;if(h&&f.length===0){n.classList.add("hidden");return}n.classList.remove("hidden"),a.textContent=m>0?`补充指令（下一步生效 · 待消费 ${m}）`:`补充指令（下一步生效 · 共 ${f.length}）`,r.textContent=c?.adapterName?`${c.adapterName}${c.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",c&&c.supportsLiveSteering===!1&&c.steeringDegradationReason?i.textContent=`ℹ ${c.steeringDegradationReason}`:c&&c.supportsLiveSteering?i.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":i.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",u&&u.classList.toggle("hidden",h),o.innerHTML=f.length>0?f.map(E=>`
        <div class="msg-item ${E.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${s(E.author||"human")}</strong> · <span class="tag">#${E.id} · r${E.baseRevision}</span> ${al(E)}</span>
            <span class="text-muted">${Ze(E.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${s(E.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}var wa=`# 改动总结（Walkthrough）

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
`,Zo=`# 实现方案（Plan）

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
`;function ei(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),a=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),o=document.getElementById("docModePreviewBtn"),u=document.getElementById("docModeEditBtn"),h=document.getElementById("docInsertWtTplBtn"),c=document.getElementById("docInsertImgBtn"),d=document.getElementById("docInsertImgInput"),g=document.getElementById("docMarkPlanCb"),f=document.getElementById("docMarkWtCb"),m=document.getElementById("docRoleFlagsWrap"),E=document.getElementById("docPreviewPane"),W=document.getElementById("docEditorPane"),S=document.getElementById("docEditorTextarea"),x=document.getElementById("docSaveBtn"),$=document.getElementById("docCopyPathBtn"),k=document.getElementById("docDownloadBtn"),N=document.getElementById("closeDocViewerBtn"),T=0,I="",A=null,P="preview",O=!1,j=!1,ee="",X="",b,D=()=>t.classList.contains("hidden")||O||P!=="edit"?!1:S.value!==X||r.value.trim()!==ee,C=async(y,H)=>{if(i)try{let z=((await e.listTaskFiles(y)).files||[]).filter(Z=>Z.isText||Z.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',...z.map(Z=>`<option value="${s(Z.relativePath)}">${s(Z.relativePath)}</option>`)].join(""),H&&z.some(Z=>Z.relativePath.toLowerCase()===H.toLowerCase())){let Z=z.find(q=>q.relativePath.toLowerCase()===H.toLowerCase());i.value=Z?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},_=(y,H)=>{y.querySelectorAll("img[data-md-rel-img]").forEach(B=>{let z=B.dataset.mdRelImg||"";z&&e.getTaskFileUrl(H,z).then(Z=>{B.src=Z,B.style.cursor="zoom-in",B.onclick=()=>{let q={id:`file:${H}:${z}`,ownerKind:"Task",fileName:z.split("/").pop()||z,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:z,createdAtUtc:"",downloadUrl:Z};Is(q,e,Z)}}).catch(()=>{B.alt=`[图片未找到: ${z}]`})}),y.querySelectorAll("a[data-md-rel-link]").forEach(B=>{B.onclick=z=>{z.preventDefault();let Z=B.dataset.mdRelLink||"";if(!Z)return;let q=Z.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(q)?R({taskId:H,taskTitle:I,relativePath:Z,mode:"preview",readOnly:O,onSaved:b}):e.downloadTaskFile(H,Z).catch(se=>M(`下载失败：${se.message}`))}})},L=()=>{let y=(r.value||A?.relativePath||"").trim(),H=S.value;!y||/\.(md|markdown)$/i.test(y)?(E.innerHTML=H.trim()?`<article class="md-body">${as(H,{currentRelativePath:y})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',_(E,T)):E.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${s(y)}</span></div><pre><code>${s(H)}</code></pre></div>`},U=()=>{let y=!O;u.classList.toggle("hidden",!y),x.classList.toggle("hidden",!y||P!=="edit"),h.classList.toggle("hidden",!y||P!=="edit"),c.classList.toggle("hidden",!y||P!=="edit"),m.classList.toggle("hidden",!y||P!=="edit"),o.classList.toggle("active",P==="preview"),u.classList.toggle("active",P==="edit"),r.readOnly=!y||!j&&P==="preview",P==="preview"?(E.classList.remove("hidden"),W.classList.add("hidden"),L()):(E.classList.add("hidden"),W.classList.remove("hidden"),S.focus())},l=y=>{let H=S.selectionStart??S.value.length,B=S.selectionEnd??S.value.length,z=S.value.slice(0,H),Z=S.value.slice(B);S.value=`${z}${y}${Z}`;let q=H+y.length;S.selectionStart=q,S.selectionEnd=q,S.focus()},p=async y=>{if(!T||O||y.length===0)return;let H=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let B of y)try{let z=(B.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),Z=H?`${H}/assets/${z}`:`assets/${z}`,q=await e.uploadAttachment(B,{taskId:T,relativePath:Z,overwrite:!0}),Y=q.relativePath||Z,se=H&&Y.startsWith(`${H}/`)?`./${Y.slice(H.length+1)}`:`./${Y}`,K=q.isImage?`
![${q.fileName}](${se})
`:`
[${q.fileName}](${se})
`;l(K),M(`已写入工单空间并插入相对路径：${Y}`)}catch(z){M(`上传资源失败：${z.message}`)}},v=async()=>{let y=r.value.trim();if(!y){M("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),r.focus();return}x.disabled=!0;try{let H=await e.writeTaskTextFile(T,y,{content:S.value,markAsPlan:g.checked,markAsWalkthrough:f.checked});A=H.file,j=!1,r.value=H.file.relativePath,ee=H.file.relativePath,X=S.value,a.textContent=H.file.storagePath,M(`已保存 ${H.file.relativePath}`),C(T,H.file.relativePath),b&&await b(),P="preview",U()}catch(H){M(`保存文档失败：${H.message}`)}finally{x.disabled=!1}},R=async y=>{try{if(T=y.taskId,I=y.taskTitle,O=!!y.readOnly,b=y.onSaved,A=null,n.textContent=`工单 #${y.taskId} 文档工作台 · ${y.taskTitle}`,g.checked=!!y.defaultMarkAsPlan,f.checked=!!y.defaultMarkAsWalkthrough,C(y.taskId,y.relativePath),y.relativePath){r.value=y.relativePath,a.textContent="加载中...",E.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Ve("docViewerModal");try{let H=await e.readTaskTextFile(y.taskId,y.relativePath);if(!H?.file)throw new Error("文档元数据缺失");A=H.file,j=!1,r.value=H.file.relativePath,a.textContent=H.file.storagePath,S.value=H.content??"",ee=H.file.relativePath,X=H.content??"",g.checked=y.defaultMarkAsPlan||H.file.role==="plan",f.checked=y.defaultMarkAsWalkthrough||H.file.role==="walkthrough",P=O?"preview":y.mode||"preview"}catch(H){!O&&y.mode==="edit"?(j=!0,S.value=y.initialTemplate==="walkthrough"?wa:y.initialTemplate==="plan"?Zo:"",ee=r.value.trim(),X=S.value,a.textContent="新建工单文档（保存后自动写入工单专属存储空间）",P="edit"):(E.innerHTML=`<div class="banner banner-err">读取文档失败：${s(H.message)}</div>`,P="preview")}}else j=!0,r.value=y.initialTemplate==="walkthrough"?"walkthrough.md":y.initialTemplate==="plan"?"plan.md":"docs/notes.md",S.value=y.initialTemplate==="walkthrough"?wa:y.initialTemplate==="plan"?Zo:`# 文档标题

`,ee=r.value.trim(),X=S.value,a.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",P=O?"preview":"edit",Ve("docViewerModal");U()}catch(H){M(`打开文档失败：${H.message}`)}},F=()=>{We("docViewerModal")};return Je({id:"docViewerModal",onClose:F,hasUnsavedChanges:D,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let y=i.value;if(!(!y||!T)){if(D()){M("当前文档有未保存修改，请先保存后再切换文件"),i.value=A?.relativePath||"";return}R({taskId:T,taskTitle:I,relativePath:y,mode:"preview",readOnly:O,onSaved:b})}}),o.onclick=()=>{P="preview",U()},u.onclick=()=>{O||(P="edit",U())},h.onclick=()=>{S.value.trim()&&!S.value.includes("## 一、核心结论")?l(`

${wa}`):S.value.trim()||(S.value=wa),f.checked=!0,r.value.trim()||(r.value="walkthrough.md")},c.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let y=d.files?Array.from(d.files):[];y.length>0&&p(y)},Hn(S,y=>{p(y)}),S.addEventListener("paste",y=>{let H=os(y.clipboardData);H.length>0&&(y.preventDefault(),p(H))}),S.addEventListener("keydown",y=>{(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),!O&&P==="edit"&&v())}),x.onclick=()=>{v()},$.onclick=()=>{let y=A?.storagePath||r.value.trim();y&&gt(y,"已复制文档路径")},k.onclick=()=>{let y=A?.relativePath||r.value.trim();!y||!T||e.downloadTaskFile(T,y).catch(H=>M(`下载失败：${H.message}`))},N.onclick=F,{openDocument:R,close:F}}function ni(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,a]of Object.entries(e.properties))a.default!==void 0?t[n]=structuredClone(a.default):a.type==="object"?t[n]=ni(a):a.type==="boolean"?t[n]=!1:a.type==="array"&&(t[n]=[]);return t}function ol(e,t){let n=e;for(let a of t){if(!n||typeof n!="object")return;n=n[a]}return n}function Os(e,t,n){let a=e;for(let i=0;i<t.length-1;i++){let o=t[i];(!a[o]||typeof a[o]!="object"||Array.isArray(a[o]))&&(a[o]={}),a=a[o]}let r=t[t.length-1];n===void 0?delete a[r]:a[r]=n}function ti(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),a=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),r=Date.now().toString(36);return`ui_${n}_${a}_${r}`}function si(e,t,n=[]){let a=e.properties||{},r=new Set(e.required||[]),i=Object.entries(a);return i.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':i.map(([o,u])=>{let h=[...n,o],c=h.join("."),d=r.has(o),g=u.title||o,f=d?' <span style="color:var(--danger);">*</span>':"",m=ol(t,h),E=u.description?`<span class="text-faint" style="font-size:11px;">${s(u.description)}</span>`:"";if(u.type==="object"&&u.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${s(g)}${f}</legend>
          ${E}
          ${si(u,t,h)}
        </fieldset>`;if(u.type==="boolean"){let S=!!(m??u.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${s(c)}" data-ext-type="boolean" ${S?"checked":""} />
          <span><strong>${s(g)}</strong>${f}${u.description?` — <span class="text-muted">${s(u.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(u.enum)&&u.enum.length>0){let S=m!==void 0?String(m):u.default!==void 0?String(u.default):"",x=u.enum.map($=>{let k=String($);return`<option value="${s(k)}" ${k===S?"selected":""}>${s(k)}</option>`}).join("");return`
        <label class="field">
          <span>${s(g)}${f} <code class="text-faint" style="font-size:10.5px;">(${s(u.type)})</code></span>
          <select data-ext-field="${s(c)}" data-ext-type="${s(u.type)}">
            ${!d&&u.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${x}
          </select>
          ${E}
        </label>`}if(u.type==="integer"||u.type==="number"){let S=m!=null?String(m):"",x=[];u.minimum!==void 0&&x.push(`min=${u.minimum}`),u.maximum!==void 0&&x.push(`max=${u.maximum}`);let $=x.length>0?` [${x.join(", ")}]`:"";return`
        <label class="field">
          <span>${s(g)}${f} <code class="text-faint" style="font-size:10.5px;">${s(u.type)}${s($)}</code></span>
          <input
            type="number"
            data-ext-field="${s(c)}"
            data-ext-type="${s(u.type)}"
            value="${s(S)}"
            ${u.minimum!==void 0?`min="${u.minimum}"`:""}
            ${u.maximum!==void 0?`max="${u.maximum}"`:""}
            step="${u.type==="integer"?"1":"any"}"
            placeholder="${u.default!==void 0?`默认 ${s(String(u.default))}`:""}"
          />
          ${E}
        </label>`}if(u.type==="array"){let S=Array.isArray(m)?m.map(String).join(`
`):"",x=u.items?.type||"string";return`
        <label class="field">
          <span>${s(g)}${f} <code class="text-faint" style="font-size:10.5px;">array&lt;${s(x)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${s(c)}" data-ext-type="array" data-ext-item-type="${s(x)}" placeholder="每行输入一项">${s(S)}</textarea>
          ${E}
        </label>`}let W=m!=null?String(m):"";return`
      <label class="field">
        <span>${s(g)}${f} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${s(c)}"
          data-ext-type="string"
          value="${s(W)}"
          ${u.minLength!==void 0?`minlength="${u.minLength}"`:""}
          ${u.maxLength!==void 0?`maxlength="${u.maxLength}"`:""}
          placeholder="${u.default!==void 0?`默认 ${s(String(u.default))}`:""}"
        />
        ${E}
      </label>`}).join("")}function ai(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),a=document.getElementById("extTabJobsBtn"),r=document.getElementById("extRefreshBtn"),i=document.getElementById("closeExtensionModalBtn"),o="run",u=null,h=null,c=[],d="",g="",f={},m="",E="",W="",S=null,x=null,$=null,k=null,N=null,T=()=>h?.extensions.find(b=>b.ref===d)??h?.extensions[0]??null,I=b=>b?.commands.find(D=>D.name===g)??b?.commands[0]??null,A=b=>{let D=T();if(!D){d="",g="";return}d=D.ref;let C=I(D);if(!C){g="";return}g=C.name,b&&(f=ni(C.inputSchema),S=null,x=null,$=null,W=ti(D.id,C.name))},P=async()=>{k="正在发现已启用扩展...",N=null,O();try{let[b,D]=await Promise.all([e.listExtensions(!1),u?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);h=b,c=D.jobs||[];let C=!!(d&&h.extensions.some(_=>_.ref===d));A(!C)}catch(b){N=b.message||"加载扩展清单失败"}finally{k=null,O()}},O=()=>{if(n.classList.toggle("active",o==="run"),a.classList.toggle("active",o==="jobs"),k&&!h){t.innerHTML=`<div class="empty-col" style="padding:28px;">${s(k)}</div>`;return}if(o==="jobs"){X();return}j()},j=()=>{let b=h?.extensions??[],D=T(),C=I(D),_=u?.snapshot?.tasks??[],L=h?.issues&&h.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${h.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${h.issues.map(v=>`<div><code>[${s(v.code)}]</code> ${s(v.message)}</div>`).join("")}
        </div>`:"",U=N?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${s(N)}</div>`:"",l=b.map(v=>`
      <button type="button" class="wf-lib-item ${v.ref===D?.ref?"active":""}" data-select-ext="${s(v.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${s(v.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${s(v.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${s(v.ref)} · v${s(v.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${s(v.kind)}</div>
      </button>
    `).join(""),p='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(D&&C){let v=D.permissions.map(z=>`<span class="tag-pill" style="font-size:11px;">${s(z)}</span>`).join(" "),R=D.commands.map(z=>`<option value="${s(z.name)}" ${z.name===C.name?"selected":""}>${s(z.title||z.name)} (${s(z.name)})</option>`).join(""),F=_.slice(0,80).map(z=>`<option value="${z.id}" data-rev="${z.revision??1}" ${String(z.id)===m?"selected":""}>#${z.id} [r${z.revision??1}] ${s(z.title)}</option>`).join(""),y=S?`<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:12.5px;">Step 1 预检计划已签发（15 分钟有效）</strong>
              <button type="button" class="btn btn-xs" id="extCopyPlanIdBtn">复制 planId</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${s(S.previewSummary)}</div>
            <div class="mono text-faint" style="font-size:11px;word-break:break-all;">planId: ${s(S.planId)}</div>
            <div class="text-faint" style="font-size:11px;">过期时间：${s(new Date(S.expiresAtUtc).toLocaleString())}</div>
            <div class="field-row" style="align-items:flex-end;margin-top:4px;">
              <label class="field" style="flex:1;">
                <span>幂等执行键 (key)</span>
                <input id="extRunKeyInput" type="text" value="${s(W)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${k?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",H=x?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${s(x.status)}</code> ${x.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${k?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${s(x.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${s((x.statusHistory||[]).join(" → "))}</div>
            ${x.artifacts.length>0?`
              <div style="font-size:11.5px;">
                <strong>产物清单（${x.artifacts.length}）：</strong>
                ${x.artifacts.map(z=>`
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${s(z.relativePath||z.path)} (${z.size} B | sha256:${s(z.sha256.slice(0,16))}...)
                  </div>
                `).join("")}
              </div>`:""}
          </div>`:"",B=$?`<div class="banner ${$.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${$.verified?"true ✓":"false ✕"}（${s($.status)}）</strong>
            <div>${s($.summary)}</div>
            ${$.artifacts.map(z=>`
              <div class="mono" style="font-size:10.5px;">
                ${z.verified?"✓":"✕"} ${s(z.relativePath||z.path)} | size=${z.actualSize??"missing"}/${z.expectedSize} | sha256=${s((z.actualSha256||"missing").slice(0,12))}...${z.mismatchReason?` [${s(z.mismatchReason)}]`:""}
              </div>
            `).join("")}
          </div>`:"";p=`
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:14px;">${s(D.name)} <span class="text-faint mono" style="font-size:11px;">v${s(D.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${s(D.description||"")}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${s(D.manifestSha256.slice(0,12))}</span>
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
              <span>绑定工单${C.requiresTask?" *":"（可选）"}</span>
              <select id="extTaskSelect">
                <option value="">— 不绑定工单 —</option>
                ${F}
              </select>
            </label>
            <label class="field" style="flex:0.7;">
              <span>ifRevision</span>
              <input id="extIfRevisionInput" type="number" min="1" value="${s(E)}" placeholder="自动" />
            </label>
          </div>

          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;">封闭 Schema 自动表单（additionalProperties: false）</div>
            <div id="extSchemaFormHost" class="stack-sm">
              ${si(C.inputSchema,f)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${k?"disabled":""}>
                ${k?s(k):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${y}
          ${H}
          ${B}
        </div>`}t.innerHTML=`
      ${L}
      ${U}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${l||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${p}</div>
      </div>`,ee(D,C)},ee=(b,D)=>{t.querySelectorAll("[data-select-ext]").forEach(y=>{y.onclick=()=>{d=y.dataset.selectExt||"",g="",N=null,A(!0),O()}});let C=document.getElementById("extCommandSelect");C&&(C.onchange=()=>{g=C.value,N=null,A(!0),O()});let _=()=>{if(!S)return;S=null;let y=document.getElementById("extPlanPreviewCard");y&&y.remove();let H=document.getElementById("extExecuteRunBtn");H&&(H.disabled=!0)},L=document.getElementById("extTaskSelect"),U=document.getElementById("extIfRevisionInput");L&&(L.onchange=()=>{m=L.value;let y=L.selectedOptions[0];m&&y?.dataset.rev?(E=y.dataset.rev,U&&(U.value=E)):(E="",U&&(U.value="")),_()}),U&&(U.oninput=()=>{E=U.value.trim(),_()}),t.querySelectorAll("[data-ext-field]").forEach(y=>{let H=(y.dataset.extField||"").split(".").filter(Boolean),B=y.dataset.extType||"string",z=y.dataset.extItemType||"string",Z=()=>{if(B==="boolean")Os(f,H,y.checked);else if(B==="integer"){let q=y.value.trim();Os(f,H,q===""?void 0:parseInt(q,10))}else if(B==="number"){let q=y.value.trim();Os(f,H,q===""?void 0:Number(q))}else if(B==="array"){let Y=y.value.split(/\r?\n/).map(se=>se.trim()).filter(Boolean).map(se=>z==="integer"?parseInt(se,10):z==="number"?Number(se):z==="boolean"?se==="true":se);Os(f,H,Y)}else{let q=y.value;Os(f,H,q===""?void 0:q)}_()};y.onchange=Z,(y.tagName==="INPUT"||y.tagName==="TEXTAREA")&&(y.oninput=Z)});let l=document.getElementById("extGeneratePlanBtn");l&&b&&D&&(l.onclick=()=>{(async()=>{k="正在预检并签发计划...",N=null,O();try{let y=m?parseInt(m,10):void 0,H=E?parseInt(E,10):void 0;S=await e.planExtension({extensionRef:b.ref,command:D.name,input:f,taskId:Number.isFinite(y)?y:void 0,ifRevision:Number.isFinite(H)?H:void 0}),x=null,$=null,W=ti(b.id,D.name),M("扩展执行计划预检通过")}catch(y){N=y.message||"预检计划失败"}finally{k=null,O()}})()});let p=document.getElementById("extCopyPlanIdBtn");p&&S&&(p.onclick=()=>{gt(S.planId,"planId")});let v=document.getElementById("extRunKeyInput");v&&(v.oninput=()=>{W=v.value.trim()});let R=document.getElementById("extExecuteRunBtn");R&&S&&(R.onclick=()=>{let y=S;if(!y){N="输入参数已变更，请先重新执行 Step 1 预检生成计划。",O();return}(async()=>{let H=W.trim();if(!H){N="请提供合法的幂等执行键 (key)。",O();return}k="正在执行扩展计划...",N=null,O();try{x=await e.runExtension({planId:y.planId,key:H}),$=null;let B=await e.listExtensionJobs({limit:30}).catch(()=>null);B&&(c=B.jobs||[]),M(`扩展作业已完成（${x.status}）`)}catch(B){N=B.message||"执行扩展计划失败"}finally{k=null,O()}})()});let F=document.getElementById("extVerifyJobBtn");F&&x&&(F.onclick=()=>{(async()=>{k="正在独立回读核验产物...",N=null,O();try{$=await e.verifyExtension({jobId:x.jobId}),M($.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(y){N=y.message||"产物核验失败"}finally{k=null,O()}})()})},X=()=>{let b=N?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${s(N)}</div>`:"";if(c.length===0){t.innerHTML=`${b}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
      ${b}
      <div class="stack-sm">
        ${c.map(D=>`
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${s(D.extensionRef)} / ${s(D.command)}</strong>
                <span class="tag-pill" style="margin-left:6px;font-size:10.5px;">${s(D.status)}</span>
                <span class="text-faint mono" style="margin-left:6px;font-size:10.5px;">verified=${String(D.verified)}</span>
              </div>
              <button type="button" class="btn btn-xs" data-verify-job="${s(D.jobId)}">重新核验</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${s(D.summary)}</div>
            <div class="text-faint mono" style="font-size:10.5px;">jobId=${s(D.jobId)} | key=${s(D.idempotencyKey)} | artifacts=${D.artifacts.length}</div>
          </div>
        `).join("")}
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(D=>{D.onclick=()=>{let C=D.dataset.verifyJob||"";(async()=>{try{let _=await e.verifyExtension({jobId:C});$=_,M(`${C}: ${_.verified?"核验通过 ✓":"核验失败 ✕"}`),await P()}catch(_){M(`核验失败：${_.message}`)}})()}})};return n.onclick=()=>{o="run",O()},a.onclick=()=>{o="jobs",O()},r.onclick=()=>{P()},i.onclick=()=>We("extensionModal"),Je({id:"extensionModal"}),{async open(b){u=b,o="run",Ve("extensionModal"),await P()},reset(){h=null,c=[],d="",g="",f={},S=null,x=null,$=null,N=null},close(){We("extensionModal")}}}var li="agentboard.followAgent.enabled",il=2400,rl=9e3,ll=12,dl=new Set(["agent","cli","workflow"]),cl=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function ul(){try{return window.localStorage.getItem(li)==="1"}catch{return!1}}function oi(e){try{window.localStorage.setItem(li,e?"1":"0")}catch{}}function _a(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function ii(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function pl(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function ri(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function di(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),a=document.getElementById("followAgentText"),r=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),o=ul(),u=!1,h="",c="Connecting",d="",g=0,f=0,m=null,E=[],W,S,x=null,$=()=>c==="Connecting"?"Connecting":c==="Reconnecting"?"Reconnecting":c==="Disconnected"?"Disconnected":o?u?"Paused":m?"Following":"Waiting":"Connected",k=()=>{if(!t||!n||!a)return;let C=$(),{label:_,dotClass:L}=ri(C);t.dataset.followState=C,t.classList.toggle("is-follow-active",C==="Following"||C==="Waiting"),t.classList.toggle("is-follow-paused",C==="Paused"),n.className=`live-dot follow-dot ${L}`,a.textContent=_,t.title=`跟随智能体 (${C}) · 仓库修订 r${g} · SSE #${f}`},N=()=>{S!==void 0&&(window.clearTimeout(S),S=void 0)},T=()=>{N(),x=null,i&&(i.classList.add("hidden"),i.innerHTML="")},I=(C,_=!1)=>{if(!i)return;x=C,N();let L=C.taskId?`#${C.taskId}`:"看板",U=C.revision?` · r${C.revision}`:"",l=ii(C.actorKind),p=pl(C.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${s(l)} · ${s(p)}</span>
          <strong class="mono">${s(L)}${s(U)}</strong>
          <span class="text-faint">${s(Xs(C.atUtc))}</span>
          ${_?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${s(C.summary||C.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${_?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${C.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${ve("eye",12)}<span>定位</span></button>`:""}
        ${C.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${C.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",v=>{v.stopPropagation(),j()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",v=>{v.stopPropagation(),C.taskId&&(e.onLocateTask(C.taskId,C.targetType),A(C.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",v=>{v.stopPropagation(),C.taskId&&e.onOpenTaskDetail(C.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",v=>{v.stopPropagation(),C.taskId&&e.onRollbackCheckpoint(C.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",v=>{v.stopPropagation(),T()}),S=window.setTimeout(()=>{T()},rl)},A=C=>{W!==void 0&&(window.clearTimeout(W),W=void 0),document.querySelectorAll("[data-agent-flash]").forEach(L=>{delete L.dataset.agentFlash});let _=()=>{let L=document.querySelector(`.task-row-card[data-task-id="${C}"]`);L&&(L.dataset.agentFlash="true");let U=document.getElementById("detailId"),l=document.getElementById("detailDrawer");if(l&&!l.classList.contains("hidden")&&U?.textContent===`#${C}`){let p=l.querySelector(".modal-detail-card");p&&(p.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{_(),window.setTimeout(_,160)}),W=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(L=>{delete L.dataset.agentFlash}),W=void 0},il)},P=()=>{if(!r)return;let C=$(),{label:_,dotClass:L}=ri(C),U=m?Xs(m.atUtc):"暂无",l=m?`${m.taskId?`#${m.taskId} `:""}${m.summary||m.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",p=E.length>0?E.slice(0,6).map(v=>`
          <button type="button" class="follow-event-row" data-follow-jump="${v.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${s(ii(v.actorKind))}</span>
              <span class="mono">${v.taskId?`#${v.taskId}`:"全局"}${v.revision?` · r${v.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${s(Xs(v.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${s(v.summary||v.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';r.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${L}"></i>
          <strong>Follow Agent · ${s(_)}</strong>
          <span class="tag mono">${s(C)}</span>
        </div>
        <button type="button" class="btn btn-xs ${o?"btn-primary":""}" id="followPopToggleBtn" data-follow-control="1">
          ${o?"关闭跟随":"开启跟随"}
        </button>
      </div>
      ${u&&o?`
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${h?`（${s(h)}）`:""}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      `:""}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${s(d||"-")} · 修订合计 r${g}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${f}</div>
        <div class="kv-k">最近提交</div><div>${s(U)} · <span class="text-muted">${s(l)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${ve("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${p}
      </div>
    `,r.querySelector("#followPopToggleBtn")?.addEventListener("click",v=>{v.stopPropagation(),ee(!o)}),r.querySelector("#followPopResumeBtn")?.addEventListener("click",v=>{v.stopPropagation(),j()}),r.querySelector("#followPopReconnectBtn")?.addEventListener("click",v=>{v.stopPropagation(),e.onReconnect(),M("正在重新连接实时事件流...")}),r.querySelectorAll("[data-follow-jump]").forEach(v=>{v.addEventListener("click",R=>{R.stopPropagation();let F=Number(v.dataset.followJump);Number.isFinite(F)&&F>0&&(e.onLocateTask(F),A(F),e.onOpenTaskDetail(F))})})},O=(C="")=>{!o||u||(u=!0,h=C,k(),r&&!r.classList.contains("hidden")&&P(),x&&i&&!i.classList.contains("hidden")&&I(x,!0))},j=()=>{o=!0,u=!1,h="",oi(!0),k(),r&&!r.classList.contains("hidden")&&P(),m?.taskId?(e.onLocateTask(m.taskId,m.targetType),A(m.taskId),I(m,!1)):M("已恢复 Follow Agent 实时跟随")},ee=C=>{o=C,u=!1,h="",oi(o),o||T(),k(),r&&!r.classList.contains("hidden")&&P(),M(o?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},X=C=>{!o||u||_a(C.target)||O("指针交互")},b=C=>{!o||u||_a(C.target)||O("滚轮浏览")},D=C=>{!o||u||cl.has(C.key)||_a(C.target)||O("键盘输入")};return window.addEventListener("pointerdown",X,{capture:!0,passive:!0}),window.addEventListener("wheel",b,{capture:!0,passive:!0}),window.addEventListener("keydown",D,{capture:!0,passive:!0}),k(),{getState:$,isEnabled:()=>o,setEnabled:ee,resume:j,pause:O,setConnectionState(C){c=C,k(),r&&!r.classList.contains("hidden")&&P()},setRepoMeta(C){C.repoName!==void 0&&(d=C.repoName),typeof C.boardRevision=="number"&&(g=C.boardRevision),typeof C.latestSeq=="number"&&C.latestSeq>f&&(f=C.latestSeq),k(),r&&!r.classList.contains("hidden")&&P()},handleActivity(C){typeof C.seq=="number"&&C.seq>f&&(f=C.seq),E=[C,...E.filter(L=>L.seq!==C.seq)].slice(0,ll);let _=dl.has((C.actorKind||"").toLowerCase());_&&(m=C),k(),r&&!r.classList.contains("hidden")&&P(),!(!o||!_)&&(u||(C.taskId&&(e.onLocateTask(C.taskId,C.targetType),A(C.taskId)),I(C,!1)))},handleResyncRequired(C){typeof C.latestSeq=="number"&&C.latestSeq>f&&(f=C.latestSeq),k(),r&&!r.classList.contains("hidden")&&P()},renderPopover:P,destroy(){window.removeEventListener("pointerdown",X,{capture:!0}),window.removeEventListener("wheel",b,{capture:!0}),window.removeEventListener("keydown",D,{capture:!0}),N(),W!==void 0&&window.clearTimeout(W)}}}var ci=null;function ui(){ci===null&&(ci=window.setInterval(Kn,1e3))}function Kn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let a=new Date(n).getTime();if(!Number.isFinite(a))return;let r=Math.max(0,(e-a)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",u=Number(t.dataset.liveEstMs||0);if(u>0){let h=u/1e3,c=Math.max(0,h-r);r>h*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${ft(r)} · 高于平时(~${ft(h)})${o}`):c>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${ft(r)} · 约剩 ${ft(c)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${ft(r)} · 即将完成${o}`)}else t.textContent=`${i}${ft(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,a=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||a<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let u=Math.min(.95,Math.max(.08,(e-o)/a)),h=Math.min(97,Math.max(4,Math.round(r+i*u)));t.style.width=`${h}%`})}function pi(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),a=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),o=document.getElementById("logLevelSelect"),u=document.getElementById("logTaskIdInput"),h=document.getElementById("logSearchInput"),c=document.getElementById("logAutoRefreshCb"),d=document.getElementById("logRefreshLiveBtn"),g=document.getElementById("logLiveMeta"),f=document.getElementById("logLiveList"),m=document.getElementById("logFileKindSelect"),E=document.getElementById("logFileSelect"),W=document.getElementById("logTailLinesSelect"),S=document.getElementById("logRefreshFileBtn"),x=document.getElementById("logCopyPathBtn"),$=document.getElementById("logFileMeta"),k=document.getElementById("logFileContent"),N=document.getElementById("closeLogViewerBtn"),T="live",I=null,A=[],P="",O=()=>{I!==null&&(window.clearInterval(I),I=null)},j=()=>{O(),!t.classList.contains("hidden")&&T==="live"&&c.checked&&(I=window.setInterval(()=>{b()},3e3))},ee=l=>{T=l,n.classList.toggle("active",l==="live"),a.classList.toggle("active",l==="files"),r.classList.toggle("hidden",l!=="live"),i.classList.toggle("hidden",l!=="files"),j()},X=l=>{if(l.length===0){f.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let p=[...l].reverse();f.innerHTML=p.map(v=>{let R=(v.level||"Information").toLowerCase(),F=R==="error"||R==="critical"?"log-lvl-err":R==="warning"?"log-lvl-warn":R==="debug"||R==="trace"?"log-lvl-dbg":"log-lvl-inf",y=(v.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${F}">
          <div class="log-entry-head">
            <span class="mono text-faint">${s(Ze(v.timestampUtc))}</span>
            <span class="log-lvl-pill">${s(v.level)}</span>
            <span class="mono text-muted" title="${s(v.category)}">${s(y)}</span>
            ${v.taskId?`<span class="tag tag-parent">#${v.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${s(v.message)}</div>
          ${v.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${s(v.exception)}</pre></details>`:""}
        </div>
      `}).join("")},b=async()=>{try{let l=u.value.trim().replace(/^#/,""),p=l&&/^\d+$/.test(l)?Number(l):void 0,v=await e.queryLogs({level:o.value||void 0,search:h.value.trim()||void 0,taskId:p,limit:300});g.textContent=`共 ${v.count} 条 · 服务端日志目录：${v.logsDirectory}`,X(v.entries||[])}catch(l){g.textContent=`读取日志失败：${l.message}`}},D=async(l,p)=>{try{let v=m.value||"all",R=await e.listLogFiles(v);if(A=R.files||[],A.length===0){E.innerHTML='<option value="">（暂无日志文件）</option>',$.textContent=`服务端目录：${R.logsDirectory} · 测试日志目录：${R.testLogsDirectory}`,k.textContent="暂无可查看的日志文件。";return}if(E.innerHTML=A.map(F=>{let y=(F.sizeBytes/1024).toFixed(1),H=F.kind==="test"?"[测试]":"[服务]",B=`${F.kind}::${F.fileName}`;return`<option value="${s(B)}">${s(H)} ${s(F.fileName)} (${y} KB)</option>`}).join(""),l&&p){let F=`${l}::${p}`,y=A.find(H=>`${H.kind}::${H.fileName}`.toLowerCase()===F.toLowerCase());y&&(E.value=`${y.kind}::${y.fileName}`)}await C()}catch(v){$.textContent=`加载日志文件列表失败：${v.message}`}},C=async()=>{let l=E.value;if(!l||!l.includes("::"))return;let[p,v]=l.split("::"),R=Number(W.value)||400;k.textContent="正在读取日志...";try{let F=await e.readLogFileTail(p==="test"?"test":"server",v,R);P=F.file.fullPath,$.textContent=`${F.file.fullPath} · 共 ${F.totalLines} 行${F.truncated?`（仅展示最后 ${R} 行）`:""}`,k.textContent=F.content||"（日志文件为空）",k.scrollTop=k.scrollHeight}catch(F){k.textContent=`读取日志文件失败：${F.message}`}},_=async l=>{u.value=l?String(l):"",Ve("logViewerModal"),ee("live"),await b()},L=async(l,p)=>{m.value=l,Ve("logViewerModal"),ee("files"),await D(l,p)},U=()=>{O(),We("logViewerModal")};return Je({id:"logViewerModal",onClose:U}),n.onclick=()=>{ee("live"),b()},a.onclick=()=>{ee("files"),D()},o.onchange=()=>{b()},d.onclick=()=>{b()},c.onchange=j,h.addEventListener("keydown",l=>{l.key==="Enter"&&b()}),u.addEventListener("keydown",l=>{l.key==="Enter"&&b()}),m.onchange=()=>{D()},E.onchange=()=>{C()},W.onchange=()=>{C()},S.onclick=()=>{C()},x.onclick=()=>{P?gt(P,"已复制日志路径"):M("当前没有选中的日志文件")},N.onclick=U,{openLiveLogs:_,openLogFile:L,close:U}}function mi(e,t,n){let a=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),o=document.getElementById("maintOpenTierConfigBtn"),u=document.getElementById("maintModelList"),h=document.getElementById("maintModelForm"),c=document.getElementById("maintModelId"),d=document.getElementById("maintModelName"),g=document.getElementById("maintModelDesc"),f=document.getElementById("maintWorktreeList"),m=document.getElementById("scanWorktreesBtn"),E=document.getElementById("cleanAllWorktreesBtn"),W=document.getElementById("cleanDeleteBranches"),S=null,x=[],$=()=>{if(!S)return;let T=r.value||bt(S),I=S.adapters?.find(P=>P.name===T);if(i){let P=!!I?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!P)}let A=S.modelsByAdapter?.[T]||[];u.innerHTML=A.length>0?A.map(P=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${s(P.displayName)}</strong>
              <span class="tag mono">${s(P.modelId)}</span>
              <span class="tag">${s(P.source)}</span>
              ${P.description?`<span class="task-id">${s(P.description)}</span>`:""}
            </div>
            ${P.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${s(P.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',u.querySelectorAll("[data-del-model]").forEach(P=>{P.onclick=()=>{let O=P.dataset.delModel;(async()=>{try{await e.deleteModel(T,O),M(`已移除自定义模型 ${O}`),await t()}catch(j){M(`删除失败：${j.message}`)}})()}})},k=()=>{if(x.length===0){f.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}f.innerHTML=x.map((T,I)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${s(T.worktreePath)}</div>
          <div class="task-id">${s(T.branchName||"(无分支)")} · ${s(T.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${I}">清理</button>
      </div>
    `).join(""),f.querySelectorAll("[data-clean-idx]").forEach(T=>{T.onclick=()=>{let I=x[Number(T.dataset.cleanIdx)];I&&(async()=>{try{let A=await e.cleanupOrphanWorktrees([I.worktreePath],W.checked);M(`已清理 ${A.cleaned} 个工作树`),await N()}catch(A){M(`清理失败：${A.message}`)}})()}})},N=async()=>{f.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let T=await e.listOrphanWorktrees();x=Array.isArray(T)?T:[],k()}catch(T){f.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${s(T.message)}</div>`}};return Je({id:"maintModal",onClose:()=>We("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>We("maintModal"),r.onchange=$,i&&(i.onclick=()=>{let T=r.value||bt(S);T&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let I=await e.refreshAdapterModels(T);M(`已刷新 ${T} 模型列表（${(I.models||[]).length} 个）`),await t()}catch(I){M(`刷新模型失败：${I.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),o&&n&&(o.onclick=()=>{We("maintModal"),n()}),m.onclick=()=>{N()},E.onclick=()=>{(async()=>{try{let T=await e.cleanupOrphanWorktrees([],W.checked);M(`共清理 ${T.cleaned} 个残留工作树`),await N()}catch(T){M(`批量清理失败：${T.message}`)}})()},h.addEventListener("submit",T=>{T.preventDefault(),(async()=>{try{let I=r.value||bt(S);await e.saveModel(I,c.value.trim(),d.value.trim(),g.value.trim()),h.reset(),M("模型选项已保存"),await t()}catch(I){M(`保存失败：${I.message}`)}})()}),{open(T){S=T;let I=bt(T);r.innerHTML=(T.adapters||[]).map(A=>`<option value="${s(A.name)}" ${A.name===I?"selected":""}>${s(A.displayName||A.name)}</option>`).join(""),$(),Ve("maintModal"),N()},refresh(T){S=T,a.classList.contains("hidden")||$()}}}var ml=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Sn=null,ms=!1,xn=null,fs=!1;function fl(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((o,u)=>o-u),a=n.join(",");if(a==="0,1,2,3,4,5,6")return"每天";if(a==="1,2,3,4,5")return"工作日 (周一至周五)";if(a==="0,6")return"周末 (周六、周日)";let r=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return r.filter(o=>n.includes(o)).map(o=>i[o]).join("、")}function gl(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function Wt(e,t){let n=document.getElementById("perfPlanModalBody"),a=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";a&&(a.textContent=`当前最大 CPU 性能：${r} · ${i}`);let o=Array.isArray(e?.presets)?e.presets:[],u=Array.isArray(e?.rules)?e.rules:[],h=Array.isArray(e?.recentEvents)?e.recentEvents:[],c=Sn&&o.find(b=>b.id===Sn)||null,d=xn&&u.find(b=>b.id===xn)||null,g=o.length>0?o.map(b=>{let D=e.activePresetId===b.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${D?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${s(b.name)}</strong>
                ${D?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${b.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${s(b.description)}</div>`:""}
              <div class="card-meta">${gl(b)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${s(b.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${s(b.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${s(b.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',f=new Map(o.map(b=>[b.id,b])),m=u.length>0?u.map(b=>{let D=f.get(b.presetId),C=b.timeOfDay==="00:00"?"00:00 (午夜/24:00)":b.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${b.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${s(C)}</span>
                <span class="tag">${s(fl(b.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${s(D?D.name:b.presetId)}</strong>
                ${b.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${s(b.name||"")}${b.lastTriggeredAtUtc?` · 上次触发：${Ze(b.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${s(b.id)}" data-next-enabled="${b.enabled?"0":"1"}">${b.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${s(b.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${s(b.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',E=h.length>0?h.slice(0,10).map(b=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${b.triggerSource==="schedule"?"tag-branch":""}">${b.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${s(b.presetName)}</strong>
            <span class="text-muted"> · ${s(b.summary)}</span>
            ${b.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${s(b.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${Ze(b.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',W=c?.dispatchPaused===!0?"pause":c?.dispatchPaused===!1?"resume":"keep",S=c?.suspendActiveSessions===!0?"suspend":c?.suspendActiveSessions===!1?"resume":"keep",x=ms?`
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
            <option value="keep" ${W==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${W==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${W==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
          </select>
        </label>
        <label class="field">
          <span>运行中会话联动</span>
          <select id="perfPresetSessions">
            <option value="keep" ${S==="keep"?"selected":""}>保持不变（不操作现有会话）</option>
            <option value="suspend" ${S==="suspend"?"selected":""}>💤 连带休眠全部运行中会话</option>
            <option value="resume" ${S==="resume"?"selected":""}>▶ 自动恢复休眠中的会话</option>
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
  `:"",$=d?.daysOfWeek||[1,2,3,4,5],k=fs?`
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
            ${o.map(b=>`<option value="${s(b.id)}" ${d?.presetId===b.id?"selected":""}>${s(b.name)}</option>`).join("")}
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
          ${ml.map(b=>`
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
      ${x}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${o.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${m}
      ${k}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${E}
    </div>
  `;let N=n.querySelector("#perfPlanGlobalEnabled");N&&(N.onchange=()=>{t.onSetEnabled(N.checked).then(b=>{t.onShowToast(b.enabled?"已启用自动性能计划":"已暂停自动性能计划"),Wt(b,t)}).catch(b=>t.onShowToast(`切换失败：${b.message}`))});let T=n.querySelector("#perfApplyTemplateBtn");T&&(T.onclick=async()=>{try{let b=o.length>0||u.length>0,D=!1;if(b){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;D=!1}let C=await t.onApplyTemplate(D);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),Wt(C,t)}catch(b){t.onShowToast(`载入模板失败：${b.message}`)}});let I=n.querySelector("#perfAddPresetBtn");I&&(I.onclick=()=>{Sn=null,ms=!0,Wt(e,t)});let A=n.querySelector("#perfCancelPresetFormBtn");A&&(A.onclick=()=>{Sn=null,ms=!1,Wt(e,t)});let P=n.querySelector("#perfPresetForm");P&&(P.onsubmit=async b=>{b.preventDefault();let D=(n.querySelector("#perfPresetName")?.value||"").trim(),C=(n.querySelector("#perfPresetDesc")?.value||"").trim(),_=n.querySelector("#perfPresetDispatch")?.value||"keep",L=n.querySelector("#perfPresetSessions")?.value||"keep",U=(n.querySelector("#perfPresetCpu")?.value||"").trim(),l=(n.querySelector("#perfPresetCores")?.value||"").trim(),p=(n.querySelector("#perfPresetConc")?.value||"").trim(),v=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),R={id:Sn||"",name:D,description:C,dispatchPaused:_==="pause"?!0:_==="resume"?!1:null,suspendActiveSessions:L==="suspend"?!0:L==="resume"?!1:null,maxCpuPerformancePercent:U!==""?Number(U):null,testMaxCpuCores:l!==""?Number(l):null,maxConcurrency:p!==""?Number(p):null,maxConcurrentTestRuns:v!==""?Number(v):null};try{let F=await t.onSavePreset(R);Sn=null,ms=!1,t.onShowToast(`已保存性能预设「${D}」`),Wt(F,t)}catch(F){t.onShowToast(`保存预设失败：${F.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(b=>{b.onclick=async()=>{let D=b.dataset.presetId||"";b.disabled=!0;try{let C=await t.onApplyPreset(D,!1);t.onShowToast(C.record.succeeded?`已应用预设「${C.record.presetName}」：${C.record.summary}`:`预设「${C.record.presetName}」部分失败：${C.record.errorMessage||C.record.summary}`),Wt(C.snapshot,t)}catch(C){t.onShowToast(`应用预设失败：${C.message}`)}finally{b.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(b=>{b.onclick=()=>{Sn=b.dataset.presetId||null,ms=!0,Wt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(b=>{b.onclick=async()=>{try{let D=b.dataset.presetId||"",C=o.find(U=>U.id===D);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${C?.name||D}」吗？`,"删除",!0))return;let L=await t.onDeletePreset(D);Sn===D&&(Sn=null,ms=!1),t.onShowToast("已删除性能预设"),Wt(L,t)}catch(D){t.onShowToast(`删除失败：${D.message}`)}}});let O=n.querySelector("#perfAddRuleBtn");O&&(O.onclick=()=>{xn=null,fs=!0,Wt(e,t)});let j=n.querySelector("#perfCancelRuleFormBtn");j&&(j.onclick=()=>{xn=null,fs=!1,Wt(e,t)});let ee=b=>{n.querySelectorAll(".perf-rule-day-cb").forEach(D=>{D.checked=b.includes(Number(D.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>ee([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>ee([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>ee([0,6]));let X=n.querySelector("#perfRuleForm");X&&(X.onsubmit=async b=>{b.preventDefault();let D=(n.querySelector("#perfRuleTime")?.value||"").trim(),C=n.querySelector("#perfRulePreset")?.value||"",_=(n.querySelector("#perfRuleName")?.value||"").trim(),L=n.querySelector("#perfRuleNotify")?.checked??!0,U=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(l=>l.checked).map(l=>Number(l.value));try{let l=await t.onSaveRule({id:xn||"",name:_,enabled:d?.enabled??!0,presetId:C,daysOfWeek:U,timeOfDay:D,notifyOnTrigger:L});xn=null,fs=!1,t.onShowToast("已保存定时计划规则"),Wt(l,t)}catch(l){t.onShowToast(`保存规则失败：${l.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(b=>{b.onclick=async()=>{let D=b.dataset.ruleId||"",C=b.dataset.nextEnabled==="1";try{let _=await t.onToggleRule(D,C);t.onShowToast(C?"已启用定时规则":"已停用定时规则"),Wt(_,t)}catch(_){t.onShowToast(`操作失败：${_.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(b=>{b.onclick=()=>{xn=b.dataset.ruleId||null,fs=!0,Wt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(b=>{b.onclick=async()=>{let D=b.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let _=await t.onDeleteRule(D);xn===D&&(xn=null,fs=!1),t.onShowToast("已删除定时规则"),Wt(_,t)}catch(_){t.onShowToast(`删除失败：${_.message}`)}}})}function fi(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,o)=>{let u=i.name===t?1:0,h=o.name===t?1:0;if(u!==h)return h-u;let c=i.isAvailable?1:0,d=o.isAvailable?1:0;return c!==d?d-c:i.name.localeCompare(o.name)}).map(i=>{let o=i.displayName?.trim()||i.name,u=!!(t&&i.name===t),h=!!i.capabilities?.supportsLiveProbe,c=!!i.capabilities?.supportsDynamicModelSync,d=!!i.capabilities?.supportsConnectionConfig,g=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${s(i.transportKind)}</span>`:"",f=u?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",m=h||c||d?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${h?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${s(i.name)}" title="探活检查 ${s(o)} 连接状态">探活</button>`:""}
           ${c?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${s(i.name)}" title="刷新并同步 ${s(o)} 可用模型列表">刷新模型</button>`:""}
           ${d?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${s(o)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${i.isAvailable?"tag-hash":"tag-warn"}" title="${s(i.statusSummary)}">
              ${s(o)}: ${i.isAvailable?"就绪":"未连"}
            </span>
            ${f}
            ${g}
          </div>
          ${m}
        </div>
        ${i.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${s(i.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function gi(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterProbe||"";!a||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(a).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let a=n.dataset.adapterRefreshModels||"";!a||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(a).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function hl(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let a=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${a}Tools${a}AgentBoard${a}SyncAntigravity.ps1`}function vl(e){return`pwsh -File "${e}"`}function yl(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function hi(e,t,n="auto"){let a=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,o=10;e.style.left="0px",e.style.right="auto";let u=e.offsetWidth||320,h=e.offsetHeight||0,d=n==="left"||n==="auto"&&a.left+a.width/2<r/2?a.left:a.right-u,g=Math.max(o,r-u-o),f=Math.max(o,Math.min(d,g));e.style.left=`${Math.round(f)}px`,e.style.right="auto";let m=a.bottom+6,E=m;if(h>0&&m+h>i-o&&a.top-h-6>=o)E=a.top-h-6;else{let W=h>0?Math.min(h,i-o*2):Math.min(200,i-o*2),S=Math.max(o,i-W-o);E=Math.max(o,Math.min(m,S))}e.style.top=`${Math.round(E)}px`}function Va(e,t,n){let a=t.mergeQueue,r=t.testQueue,i=a?.active,o=a?.queued||[],u=r?.running||[],h=r?.queued||[],c=r?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,d=!!(t.snapshot?.queuesPaused||a?.queuesPaused||r?.queuesPaused),g=!!t.snapshot?.hibernateActive,f=i?u.find(P=>P.taskId===i.taskId&&P.kind==="MergeVerify"):void 0,m=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${s(i.taskTitle)}</strong></span>
         </div>
         ${oa(i,void 0,f)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',E=o.length>0?o.map(P=>`
        <div class="queue-entry" data-pop-task="${P.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${P.queuePosition}</strong> <span class="task-key task-key-sm">#${P.taskId}</span> ${s(P.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${P.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${P.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${P.estimatedWaitMs?`<span class="text-muted">预计等 ~${ct(P.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${P.priority}</span>
          </div>
        </div>
      `).join(""):"",W=u.length>0?u.map(P=>`
        <div class="queue-entry" data-pop-task="${P.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${P.taskId}</span> <strong>${s(P.taskTitle)}</strong></span>
          </div>
          ${Ps(P,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',S=h.length>0?h.map(P=>`
        <div class="queue-entry" data-pop-task="${P.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${P.queuePosition} 位</strong> <span class="task-key task-key-sm">#${P.taskId}</span> ${s(P.taskTitle)}</span>
            <span class="test-progress-meta">${P.estimatedRemainingMs?`约等 ~${ct(P.estimatedRemainingMs)}`:s(P.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",x=d&&!g?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",$=a?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${a.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",k=(r?.diagnostics||[]).filter(P=>P.severity==="Warning"||P.severity==="Error"),N=k.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${k.length} 项测试效能告警：${s(k[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${u.length}/${c}</span>
        <button type="button" class="btn btn-xs ${d?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${g?"disabled":""}>${d?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${x}
    ${$}
    ${N}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${m}
        ${E?`<div class="text-muted" style="margin-top:4px;">等待顺位（${o.length}）</div>${E}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${u.length}/${c} · 队 ${h.length}</span>
        </div>
        ${W}
        ${S?`<div class="text-muted" style="margin-top:4px;">排队名单（${h.length}）</div>${S}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(P=>{P.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(P.dataset.popTask))}});let T=e.querySelector("#popToggleQueuesPausedBtn");T&&!g&&(T.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!d)});let I=e.querySelector("#popResumeQueuesBtn");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let A=e.querySelector("#popUnlockMergeBtn");if(A&&a?.mergeLockTaskId){let P=a.mergeLockTaskId;A.onclick=()=>{(async()=>await Qe(`确定手动解除工单 #${P} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let P of["popOpenProfilerBtn","popBannerProfilerBtn"]){let O=e.querySelector(`#${P}`);O&&n.onOpenTestProfilerModal&&(O.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ka(e,t,n){let a=document.activeElement;if(a&&e.contains(a)&&a.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:i,testQueue:o}=t,u=t.hasActiveRepository!==!1&&!!r,h=r?.maxConcurrency??8,c=o?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,d=Math.max(1,r?.totalLogicalProcessors??16),g=r?.testMaxCpuCores??0,f=g>0&&g<d?`${g}/${d}`:`不限(${d})`,m=(i||[]).find(L=>L.name==="antigravity"),E=e.dataset.antigravityConnectOpen==="1",W=hl(t),S=vl(W),x=yl(W),$=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",k=fi(i,$,E),N=u&&r?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${r.activeSlotCount} 个</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${h}</span>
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
          <span class="stepper-val">${f}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${u&&r?`${s(r.repositoryName)} (${s(r.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${N}
    ${bl(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${$?`<span class="text-muted" style="font-size:11px;">默认：${s($)}</span>`:""}
      </div>
      ${k}
      ${m?`
      <div id="resAntigravityForm" class="${E?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${s(x)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${s(S)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${s(W)}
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
  `;let T=e.querySelector("#resDecConc");T&&(T.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,h-1))});let I=e.querySelector("#resIncConc");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,h+1))});let A=e.querySelector("#resDecTest");A&&(A.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,c-1))});let P=e.querySelector("#resIncTest");P&&(P.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,c+1))});let O=e.querySelector("#resDecCores");O&&(O.onclick=()=>{if(d<=1)return;let L=g<=0||g>=d?d-1:Math.max(1,g-1);n.onUpdateRuntime(void 0,void 0,void 0,L)});let j=e.querySelector("#resIncCores");j&&(j.onclick=()=>{if(g<=0||g>=d)return;let L=g+1>=d?0:g+1;n.onUpdateRuntime(void 0,void 0,void 0,L)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(L=>{L.onclick=()=>{let U=L.dataset.presetId||"";!U||!n.onApplyPerformancePreset||(L.disabled=!0,n.onApplyPerformancePreset(U).finally(()=>{L.disabled=!1}))}});let ee=e.querySelector("#resProbeAntigravityBtn");ee&&(ee.onclick=()=>{n.onProbeAntigravity&&(ee.disabled=!0,ee.textContent="检测中...",n.onProbeAntigravity().finally(()=>{ee.disabled=!1,ee.textContent="重连检测"}))});let X=e.querySelector("#resToggleConnectBtn"),b=e.querySelector("#resAntigravityForm");X&&b&&(X.onclick=()=>{let L=b.classList.contains("hidden");e.dataset.antigravityConnectOpen=L?"1":"0",b.classList.toggle("hidden",!L),X.textContent=L?"收起配置":"连接配置"});let D=e.querySelector("#resCopyChatPromptBtn");D&&(D.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${x}`)})});let C=e.querySelector("#resCopySyncCmdBtn");C&&(C.onclick=()=>{navigator.clipboard?.writeText(S).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${S}`)})});let _=e.querySelector("#resAgSubmitBtn");_&&(_.onclick=()=>{if(!n.onConnectAntigravity)return;let L=e.querySelector("#resAgAddress")?.value.trim()??"",U=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!L||!U){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}_.disabled=!0,_.textContent="连接中...",n.onConnectAntigravity({lsAddress:L,csrfToken:U,projectId:l||void 0}).then(p=>{p?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{_.disabled=!1,_.textContent="连接"})}),gi(e,n)}function bl(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",a=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",r=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${s(i.id)}" title="${s(i.description||i.name)}">${s(i.name)}</button>`).join("");return`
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
  `}var vi=!1,Fe=null;function Us(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function $a(e){if(!Fe)return;let t=Fe.resolve;Fe=null,We("pathPickerModal"),t(e)}async function rn(e){if(!Fe)return;let t=Us();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Fe.transport.browseFileSystem({path:e,mode:Fe.mode,includeHidden:Fe.includeHidden});if(!Fe)return;Fe.lastResult=n,Fe.currentPath=n.currentPath||"",Fe.mode==="directory"&&(Fe.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Ka()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${s(n.message)}</div>`}}function Ka(){if(!Fe||!Fe.lastResult)return;let e=Us(),t=Fe.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Fe.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let o=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${s(i.fullPath)}" title="${s(i.fullPath)}">${ve(o,12)}<span>${s(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{rn(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${ve("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,o,u)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${o===u.length-1?"is-active":""}" data-pp-crumb="${s(i.fullPath)}" title="${s(i.fullPath)}">${s(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let o=i.dataset.ppCrumb||"";rn(o==="__roots__"?"__roots__":o)}});let a=Fe.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(i=>!a||i.name.toLowerCase().includes(a));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${a?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=r.map(i=>{let o=!!(Fe?.selectedPath&&Fe.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),u=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",h=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",c=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",d=i.isDirectory||Fe?.mode==="all"?`<button type="button" class="btn btn-xs ${o?"btn-primary":""}" data-pp-select="${s(i.fullPath)}">选中</button>`:"",g=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${o?"is-selected":""}" data-pp-row="${s(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${ve(u,15)}</span>
              <span class="path-entry-name" title="${s(i.fullPath)}">${s(i.name)}</span>
              ${h}
            </div>
            <div class="path-entry-actions">
              ${c}
              ${g}
              ${d}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let o=i.dataset.ppRow||"",u=i.dataset.ppDir==="1";i.onclick=()=>{Fe&&(u?rn(o):(Fe.selectedPath=o,za(),Ka()))},i.ondblclick=()=>{Fe&&(!u||Fe.mode==="directory")&&$a(o)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=o=>{o.stopPropagation(),Fe&&(Fe.selectedPath=i.dataset.ppSelect||"",za(),e.listEl.querySelectorAll("[data-pp-row]").forEach(u=>{let h=(u.dataset.ppRow||"").toLowerCase()===Fe?.selectedPath.toLowerCase();u.classList.toggle("is-selected",h)}))}})),za()}function za(){if(!Fe)return;let e=Us(),t=Fe.selectedPath||Fe.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function wl(){if(vi)return;vi=!0;let e=Us();Je({id:"pathPickerModal",onClose:()=>{if(Fe){let n=Fe.resolve;Fe=null,n(null)}}}),e.closeBtn.onclick=()=>$a(null),e.cancelBtn.onclick=()=>$a(null),e.confirmBtn.onclick=()=>{let n=Fe?.selectedPath||Fe?.currentPath||"";n&&$a(n)},e.goBtn.onclick=()=>{rn(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),rn(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Fe?.lastResult&&rn(Fe.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{rn("__roots__")},e.refreshBtn.onclick=()=>{Fe&&rn(Fe.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Fe&&(Fe.includeHidden=e.hiddenCb.checked,rn(Fe.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Fe&&(Fe.filterText=e.filterInput.value,Ka())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Fe||!Fe.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){M("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let a=await Fe.transport.createDirectory(Fe.currentPath,n);e.newFolderWrap.classList.add("hidden"),M(`已创建目录：${a.name}`),await rn(a.fullPath)}catch(a){M(`创建目录失败：${a.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function kl(e,t={}){wl(),Fe&&(Fe.resolve(null),Fe=null);let n=Us();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(a=>{Fe={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:a},Ve("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),rn(t.initialPath?.trim()||void 0)})}function js(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let a=document.createElement("div");a.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(a,e),a.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${ve("folder",13)}<span>选择路径</span>`,i.onclick=()=>{kl(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(o=>{o&&(e.value=o,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},a.appendChild(i)}function $l(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function yi(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function bi(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${s(t)}">原地备份</span>`}return""}function Sa(e,t,n){let a=t.repositories||[],r=t.activeRepositoryId||null,i=a.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':a.map(o=>{let u=!!(r&&o.id===r),h=o.exists?o.loadError?'<span class="tag tag-warn">加载异常</span>':o.runningTaskCount>0||o.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${o.runningTaskCount}${o.mergeQueuedCount>0?` · 合并 ${o.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${o.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${u?"is-active":""}" data-switch-repo="${s(o.id)}" title="${s(o.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${u?"✓ ":""}${s(o.name)} <span class="text-muted" style="font-weight:400;">· ${s(o.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${yi(o.vcsKind)}
              ${bi(o)}
              ${(o.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="默认允许范围：${s(o.defaultAllowedScopes.join(", "))}">限范围</span>`:""}
              ${o.requireWalkthroughByDefault?'<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>':""}
              ${o.requireParentAuditRound===!1?'<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>':""}
              ${h}
            </div>
          </div>
          <div class="repo-switcher-path mono">${s(o.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${ve("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${a.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${i}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${ve("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${ve("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(o=>{o.onclick=()=>{let u=o.dataset.switchRepo||"";if(!u||u===r){e.classList.add("hidden");return}o.disabled=!0,n.onSwitchRepo(u).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function wi(e,t,n,a){let r=t.adapters||[],i=t.userConfig,o=i?.defaultAdapter||"auto",u=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",h=[`<option value="auto"${o==="auto"?" selected":""}>自动选择可用运行环境${u?`（当前：${s(u)}）`:""}</option>`,...r.map(S=>{let x=S.displayName||S.name,$=S.isAvailable?"就绪":"未连";return`<option value="${s(S.name)}"${o===S.name?" selected":""}>${s(x)} (${$})</option>`})].join(""),c=r.map(S=>`
    <span class="tag ${S.isAvailable?"tag-hash":""}" title="${s(S.statusSummary)}">
      ${s(S.displayName||S.name)}: ${S.isAvailable?"就绪":"未连"}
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
          <h3>${ve("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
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
          <h3>${ve("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${ve("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
          <div class="card-meta">${c||'<span class="text-muted">暂无适配器</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.2;">
            <span>默认执行环境</span>
            <select id="emptyPrefAdapter">${h}</select>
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
          <h3 style="margin:0;font-size:13px;">${ve("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,js(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),js(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let d=e.querySelector("#emptyAddRepoForm");d.onsubmit=S=>{S.preventDefault();let x=e.querySelector("#emptyAddRepoBtn"),$=e.querySelector("#emptyAddRepoPath").value.trim(),k=e.querySelector("#emptyAddRepoName").value.trim(),N=e.querySelector("#emptyAddRepoBranch").value.trim(),T=e.querySelector("#emptyAddInitGit").checked;$&&(x.disabled=!0,x.textContent="添加中...",n.addOrCreateRepository({path:$,name:k||void 0,baseBranch:N||void 0,createDirectory:!1,initializeGit:T,createInitialCommit:!0,activate:!0}).then(async I=>{M(`已添加仓库：${I.repository.name}`),await a.onRepositoryChanged()}).catch(I=>{M(`添加仓库失败：${I.message}`)}).finally(()=>{x.disabled=!1,x.textContent="添加并进入看板"}))};let g=e.querySelector("#emptyCreateRepoForm");g.onsubmit=S=>{S.preventDefault();let x=e.querySelector("#emptyCreateRepoBtn"),$=e.querySelector("#emptyCreateRepoPath").value.trim(),k=e.querySelector("#emptyCreateRepoName").value.trim(),N=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",T=e.querySelector("#emptyCreateInitCommit").checked;$&&(x.disabled=!0,x.textContent="创建中...",n.addOrCreateRepository({path:$,name:k||void 0,baseBranch:N,createDirectory:!0,initializeGit:!0,createInitialCommit:T,activate:!0}).then(async I=>{M(`已新建并切换到仓库：${I.repository.name}`),await a.onRepositoryChanged()}).catch(I=>{M(`新建仓库失败：${I.message}`)}).finally(()=>{x.disabled=!1,x.textContent="新建并进入看板"}))};let f=e.querySelector("#emptyUserPrefForm"),m=e.querySelector("#emptyPrefAdapter"),E=e.querySelector("#emptyPrefModelHost"),W=Nt(E,{transport:n,boardState:t,adapterName:m.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});m.onchange=()=>{W.setState({adapterName:m.value})},f.onsubmit=S=>{S.preventDefault();let x=m.value,$=W.getValue();n.updateUserConfig({defaultAdapter:x,defaultModel:$}).then(async()=>{M("已保存逐用户默认执行环境配置"),await a.onUserConfigUpdated()}).catch(k=>{M(`保存失败：${k.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{a.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{a.onOpenWorkflowLibrary?.()})}function ki(e,t){let n=document.getElementById("repoManagerBody"),a=document.getElementById("repoMgrTabReposBtn"),r=document.getElementById("repoMgrTabUserBtn"),i="repos",o=null,u=[],h=null,c=null,d=[],g=()=>{for(let x of d)x.destroy();d=[]},f=()=>{g(),We("repoManagerModal")};Je({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,a.onclick=()=>{i="repos";try{E()}catch(x){M(`渲染仓库配置面板失败：${x.message}`)}},r.onclick=()=>{i="user";try{E()}catch(x){M(`渲染仓库配置面板失败：${x.message}`)}};async function m(x){o=x;try{let $=await e.listRepositories();u=$.repositories||[],h=$.activeRepositoryId||null,c=$.userConfig||x?.userConfig||null}catch{u=x?.repositories||[],h=x?.activeRepositoryId||null,c=x?.userConfig||null}try{E()}catch($){M(`渲染仓库配置面板失败：${$.message}`)}}function E(){a.classList.toggle("active",i==="repos"),r.classList.toggle("active",i==="user"),i==="repos"?W():S()}function W(){g();let x=o?.adapters||[],$=u.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':u.map(T=>{let I=!!(h&&T.id===h),A=T.configuredDefaultAdapter||"",P=[`<option value=""${A?"":" selected"}>跟随用户默认${c?.effectiveDefaultAdapter?`（${s(c.effectiveDefaultAdapter)}）`:""}</option>`,...x.map(X=>{let b=X.displayName||X.name;return`<option value="${s(X.name)}"${A.toLowerCase()===X.name.toLowerCase()?" selected":""}>${s(b)}（${X.isAvailable?"就绪":"未连"}）</option>`})].join(""),O=!!(T.configuredDefaultAdapter||T.configuredDefaultModel),j=T.effectiveDefaultAdapter||c?.effectiveDefaultAdapter||"-",ee=T.effectiveDefaultModel||c?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${I?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${s(T.name)}</strong>
                <span class="tag">${s(T.baseBranch||"main")}</span>
                ${yi(T.vcsKind)}
                ${bi(T)}
                ${O?`<span class="tag tag-plan" title="仓库级模型覆写：${s(j)} / ${s(ee)}">仓级模型</span>`:""}
                ${I?'<span class="tag tag-hash">当前活跃</span>':""}
                ${T.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${T.loadError?`<span class="tag tag-warn" title="${s(T.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${T.activeTaskCount} · 运行 ${T.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${s(T.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${s(T.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${s(T.id)}">${P}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${s(T.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${s(T.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${O?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${s(T.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${s(j)}</code> / <code>${s(ee)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${s(T.id)}" ${T.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${s(T.id)}" ${T.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${s(T.id)}">
                    <option value="Agent"${(T.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${T.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${T.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${s(T.id)}">
                    <option value="EnforceWhenDeclared"${(T.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${T.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${T.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${T.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${s(T.id)}">
                    <option value="Auto"${(T.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${T.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${T.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${s(T.id)}" ${T.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${s(T.id)}" value="${s((T.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${s(T.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${I?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${s(T.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${s(T.id)}" data-mgr-name="${s(T.name)}">移除</button>
            </div>
          </div>
        `}).join("");n.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${u.length} 个仓库</span>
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
    `;for(let T of u){let I=n.querySelector(`[data-mgr-default-adapter="${CSS.escape(T.id)}"]`),A=n.querySelector(`[data-mgr-default-model-host="${CSS.escape(T.id)}"]`),P=n.querySelector(`[data-mgr-save-model="${CSS.escape(T.id)}"]`),O=n.querySelector(`[data-mgr-reset-model="${CSS.escape(T.id)}"]`);if(!I||!A||!P)continue;let j=Nt(A,{transport:e,boardState:o,adapterName:I.value||"auto",value:T.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});d.push(j),I.onchange=()=>{j.setState({adapterName:I.value||"auto"})},P.onclick=()=>{P.disabled=!0,P.textContent="保存中...",e.updateRepositorySettings(T.id,{defaultAdapter:I.value,defaultModel:j.getValue()}).then(async ee=>{u=ee.repositories||u;let X=ee.syncedTaskCount??0,b=X>0?`（已同步更新 ${X} 个未开始工单）`:"";M(`已保存「${ee.repository.name}」默认模型配置${b}`),await t.onUserConfigUpdated(),W()}).catch(ee=>{M(`保存仓库模型配置失败：${ee.message}`)}).finally(()=>{P.disabled=!1,P.textContent="保存模型"})},O&&(O.onclick=()=>{O.disabled=!0,e.updateRepositorySettings(T.id,{defaultAdapter:"",defaultModel:""}).then(async ee=>{u=ee.repositories||u;let X=ee.syncedTaskCount??0,b=X>0?`（已同步更新 ${X} 个未开始工单）`:"";M(`已恢复「${ee.repository.name}」跟随用户默认模型${b}`),await t.onUserConfigUpdated(),W()}).catch(ee=>{M(`恢复默认失败：${ee.message}`)}).finally(()=>{O.disabled=!1})})}n.querySelectorAll("[data-mgr-wt-toggle]").forEach(T=>{T.onchange=()=>{let I=T.dataset.mgrWtToggle||"";if(!I)return;let A=T.checked;T.disabled=!0,e.updateRepositorySettings(I,{requireWalkthrough:A}).then(async P=>{u=P.repositories||u,M(`已为仓库「${P.repository.name}」${A?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(P=>{T.checked=!A,M(`更新仓库 Walkthrough 开关失败：${P.message}`)}).finally(()=>{T.disabled=!1})}}),n.querySelectorAll("[data-mgr-audit-toggle]").forEach(T=>{T.onchange=()=>{let I=T.dataset.mgrAuditToggle||"";if(!I)return;let A=T.checked;T.disabled=!0,e.updateRepositorySettings(I,{requireParentAuditRound:A}).then(async P=>{u=P.repositories||u,M(`已为仓库「${P.repository.name}」${A?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(P=>{T.checked=!A,M(`更新父单独立审计开关失败：${P.message}`)}).finally(()=>{T.disabled=!1})}}),n.querySelectorAll("[data-mgr-review-policy]").forEach(T=>{let I=T.dataset.mgrReviewPolicy||"",A=T.value;T.dataset.prev=A,T.onchange=()=>{if(!I)return;let P=T.value,O=T.dataset.prev||"Agent";T.disabled=!0,e.updateRepositorySettings(I,{reviewPolicy:P}).then(async j=>{u=j.repositories||u,T.dataset.prev=P,M(`已将「${j.repository.name}」最低审阅策略设为 ${P}`),await t.onUserConfigUpdated()}).catch(j=>{T.value=O,M(`更新审阅策略失败：${j.message}`)}).finally(()=>{T.disabled=!1})}}),n.querySelectorAll("[data-mgr-scope-mode]").forEach(T=>{let I=T.dataset.mgrScopeMode||"",A=T.value;T.dataset.prev=A,T.onchange=()=>{if(!I)return;let P=T.value,O=T.dataset.prev||"EnforceWhenDeclared";T.disabled=!0,e.updateRepositorySettings(I,{scopeEnforcement:P}).then(async j=>{u=j.repositories||u,T.dataset.prev=P,M(`已将「${j.repository.name}」范围校验模式设为 ${P}`),await t.onUserConfigUpdated()}).catch(j=>{T.value=O,M(`更新范围校验模式失败：${j.message}`)}).finally(()=>{T.disabled=!1})}}),n.querySelectorAll("[data-mgr-isolation-mode]").forEach(T=>{let I=T.dataset.mgrIsolationMode||"",A=T.value;T.dataset.prev=A,T.onchange=()=>{if(!I)return;let P=T.value,O=T.dataset.prev||"Auto";T.disabled=!0,e.updateRepositorySettings(I,{workspaceIsolationMode:P}).then(async j=>{u=j.repositories||u,T.dataset.prev=P,M(`已将「${j.repository.name}」隔离策略设为 ${P}`),await t.onUserConfigUpdated(),await m(o)}).catch(j=>{T.value=O,M(`更新隔离策略失败：${j.message}`)}).finally(()=>{T.disabled=!1})}}),n.querySelectorAll("[data-mgr-self-expand]").forEach(T=>{T.onchange=()=>{let I=T.dataset.mgrSelfExpand||"";if(!I)return;let A=T.checked;T.disabled=!0,e.updateRepositorySettings(I,{allowAgentSelfExpandScope:A}).then(async P=>{u=P.repositories||u,M(`已为「${P.repository.name}」${A?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(P=>{T.checked=!A,M(`更新自批扩范围开关失败：${P.message}`)}).finally(()=>{T.disabled=!1})}}),n.querySelectorAll("[data-mgr-save-scopes]").forEach(T=>{let I=T.dataset.mgrSaveScopes||"",A=n.querySelector(`[data-mgr-scopes-input="${CSS.escape(I)}"]`),P=()=>{if(!I||!A)return;let O=$l(A.value);T.disabled=!0,T.textContent="保存中...",e.updateRepositorySettings(I,{defaultAllowedScopes:O}).then(async j=>{u=j.repositories||u;let ee=j.repository.defaultAllowedScopes||[];A.value=ee.join(", "),M(ee.length>0?`已保存「${j.repository.name}」默认允许范围（${ee.length} 条）`:`已清空「${j.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(j=>{M(`保存默认范围失败：${j.message}`)}).finally(()=>{T.disabled=!1,T.textContent="保存范围"})};T.onclick=P,A&&(A.onkeydown=O=>{O.key==="Enter"&&(O.preventDefault(),P())})}),n.querySelectorAll("[data-mgr-switch]").forEach(T=>{T.onclick=()=>{let I=T.dataset.mgrSwitch||"";I&&(T.disabled=!0,e.switchRepository(I).then(async A=>{M(`已切换仓库：${A.repository.name}`),f(),await t.onRepositoryChanged()}).catch(A=>{M(`切换失败：${A.message}`),T.disabled=!1}))}}),n.querySelectorAll("[data-mgr-remove]").forEach(T=>{T.onclick=()=>{let I=T.dataset.mgrRemove||"",A=T.dataset.mgrName||I;I&&(async()=>{if(await Qe(`确定将仓库「${A}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(I,!1),M(`已移除仓库登记：${A}`),await t.onRepositoryChanged(),await m(o)}catch(O){let j=O.message;if(j.includes("force=true"))try{if(!await Qe(`${j}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(I,!0),M(`已强制移除仓库登记：${A}`),await t.onRepositoryChanged(),await m(o)}catch(ee){M(`强制移除失败：${ee.message}`)}else M(`移除失败：${j}`)}})()}});let k=n.querySelector("#mgrRepoPath");js(k,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let N=n.querySelector("#mgrAddRepoForm");N.onsubmit=T=>{T.preventDefault();let I=n.querySelector("#mgrAddRepoSubmitBtn"),A=n.querySelector("#mgrRepoPath").value.trim(),P=n.querySelector("#mgrRepoName").value.trim(),O=n.querySelector("#mgrRepoBranch").value.trim(),j=n.querySelector("#mgrVcsKind")?.value||"Auto",ee=n.querySelector("#mgrIsolationMode")?.value||"Auto",X=n.querySelector("#mgrCreateDir").checked,b=n.querySelector("#mgrInitGit").checked||X&&(j==="Auto"||j==="Git"),D=n.querySelector("#mgrInitCommit").checked;A&&(I.disabled=!0,I.textContent="处理中...",e.addOrCreateRepository({path:A,name:P||void 0,baseBranch:O||void 0,vcsKind:j,workspaceIsolationMode:ee,createDirectory:X,initializeGit:b,createInitialCommit:D,activate:!0}).then(async C=>{M(`已登记并切换到仓库：${C.repository.name}`),f(),await t.onRepositoryChanged()}).catch(C=>{M(`登记仓库失败：${C.message}`)}).finally(()=>{I.disabled=!1,I.textContent="+ 登记并切换"}))}}function S(){g();let x=c,$=o?.adapters||[],k=x?.defaultAdapter||"auto",N=x?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"",T=[`<option value="auto"${k==="auto"?" selected":""}>自动选择可用运行环境${N?`（当前生效：${s(N)}）`:""}</option>`,...$.map(b=>{let D=b.displayName||b.name;return`<option value="${s(b.name)}"${k===b.name?" selected":""}>${s(D)}（${b.isAvailable?"就绪":"未连"}）</option>`})].join(""),I=b=>[`<option value=""${!b||b==="auto"?" selected":""}>跟随默认执行环境${N?`（${s(N)}）`:""}</option>`,...$.map(D=>{let C=D.displayName||D.name;return`<option value="${s(D.name)}"${b.toLowerCase()===D.name.toLowerCase()?" selected":""}>${s(C)}（${D.isAvailable?"就绪":"未连"}）</option>`})].join(""),A=ss.map(b=>{let C=x?.modelTiers?.[b.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${b.badgeClass}">${s(b.label.toUpperCase())}</span>
              <strong>${s(b.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${s(b.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${b.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${b.key}">${I(C)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${b.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");n.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>逐用户本地配置（不进入 Git 仓库）</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${s(x?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${s(x?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${ve("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${A}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${T}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${s(x?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${s(x?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${x?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${s(x?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${s(x?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${x?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let P=n.querySelector("#ucDefaultAdapter"),O=Nt(n.querySelector("#ucDefaultModelHost"),{transport:e,boardState:o,adapterName:P.value,value:x?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});d.push(O);let j={};for(let b of ss){let D=n.querySelector(`#ucTierAdapter_${b.key}`),C=n.querySelector(`#ucTierModelHost_${b.key}`),_=x?.modelTiers?.[b.key],L=D.value||P.value||"auto",U=Nt(C,{transport:e,boardState:o,adapterName:L,value:_?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${b.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});d.push(U),j[b.key]={adapterSelect:D,modelSelector:U},D.onchange=()=>{let p=D.value||P.value||"auto",v=p==="auto"?x?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"":p,R=o?.modelsByAdapter?.[v]||[],F=U.getValue(),y=!F||R.some(H=>H.modelId.toLowerCase()===F.toLowerCase());U.setState({adapterName:p,value:y?F:R[0]?.modelId||""})};let l=n.querySelector(`[data-clear-tier="${b.key}"]`);l&&(l.onclick=()=>{D.value="",U.setState({adapterName:P.value||"auto",value:""})})}P.onchange=()=>{O.setState({adapterName:P.value});for(let b of ss){let D=j[b.key];D.adapterSelect.value||D.modelSelector.setState({adapterName:P.value||"auto"})}};let ee=n.querySelector("#ucDefaultWorktreeRoot");js(ee,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let X=n.querySelector("#userConfigForm");X.onsubmit=b=>{b.preventDefault();let D=n.querySelector("#ucSaveBtn"),C=P.value,_=O.getValue(),L=n.querySelector("#ucDefaultWorktreeRoot").value.trim(),U=n.querySelector("#ucServerHost").value.trim(),l=Number(n.querySelector("#ucServerPort").value)||18490,p=n.querySelector("#ucUpdateFeedUrl").value,v=n.querySelector("#ucNotifyHumanAction").checked,R={pro:{adapterName:j.pro.adapterSelect.value,model:j.pro.modelSelector.getValue()},flash:{adapterName:j.flash.adapterSelect.value,model:j.flash.modelSelector.getValue()},lite:{adapterName:j.lite.adapterSelect.value,model:j.lite.modelSelector.getValue()}};D.disabled=!0,e.updateUserConfig({defaultAdapter:C,defaultModel:_,modelTiers:R,defaultWorktreeRoot:L,serverHost:U,serverPort:l,updateFeedUrl:p.trim(),notifyOnHumanActionReady:v}).then(async F=>{c=F,o&&(o.userConfig=F);let y=F.syncedTaskCount??0,H=y>0?`（已同步更新 ${y} 个未开始工单）`:"";M(`逐用户配置与模型档位已保存${H}`),await t.onUserConfigUpdated(),S()}).catch(F=>{M(`保存失败：${F.message}`)}).finally(()=>{D.disabled=!1})}}return{open(x,$="repos"){i=$,Ve("repoManagerModal"),m(x)},close:f}}function $i(e,t,n,a){let r=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),u=document.getElementById("scheduleFormTitle"),h=document.getElementById("schName"),c=document.getElementById("schKind"),d=document.getElementById("schIntervalWrap"),g=document.getElementById("schCronWrap"),f=document.getElementById("schIntervalMinutes"),m=document.getElementById("schCronExpr"),E=document.getElementById("schCronPreset"),W=document.getElementById("schPrecheckCommand"),S=document.getElementById("schPrecheckTimeout"),x=document.getElementById("schTitleTemplate"),$=document.getElementById("schDesc"),k=document.getElementById("schPriority"),N=document.getElementById("schMode"),T=document.getElementById("schWorkflowWrap"),I=document.getElementById("schWorkflowId"),A=document.getElementById("schWorkflowMeta"),P=document.getElementById("schWorkflowInputsHost"),O=document.getElementById("schAutoMerge"),j=document.getElementById("schTierShortcutHost"),ee=document.getElementById("schAdapter"),X=document.getElementById("schModelSelectorHost"),b=document.getElementById("schPreset"),D=document.getElementById("schTagPicker"),C=document.getElementById("schEnabled"),_=document.getElementById("schPublish"),L=null,U=null,l=new Set,p=null,v=[],R=[],F={},y=0,H=()=>{let ne=c.value==="Cron";d.classList.toggle("hidden",ne),g.classList.toggle("hidden",!ne)},B=async(ne,me=!0)=>{try{let G=N.value==="Workflow";if(T.classList.toggle("hidden",!G),!G){A.textContent="",P.classList.add("hidden"),P.innerHTML="";return}let re=++y;F=me?{...F,..._t(P)}:{};let ie=ne!==void 0?ne||"":I.value;ie&&!Array.from(I.options).some(pe=>pe.value===ie)&&(I.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(ie)}">${s(ie)}</option>`,I.value=ie);try{v=await fn(e,L?.activeRepositoryId)}catch{v=[]}if(re!==y)return;I.innerHTML=mn(v,ie),I.value=ie;let ue=v.find(pe=>pe.canonicalRef===ie);if(A.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ie){R=[],P.classList.add("hidden"),P.innerHTML="";return}P.classList.remove("hidden"),P.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{R=await gn(e,ie)}catch{R=[]}if(re!==y)return;P.innerHTML=Ln(R,F,!1,"sch")}catch{}},z=()=>{Rn(j,L,{adapterName:ee.value,model:p?.getValue()||""},{onSelectTier:(ne,me)=>{if(ee.value==="auto")Z("auto",ne);else if(me.isConfigured){let G=(L?.adapters||[]).find(re=>re.name.toLowerCase()===me.adapterName.toLowerCase());G&&(ee.value=G.name),Z(ee.value,me.model)}else Z(ee.value,ne),M(`${ne.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);z()},onOpenTierConfig:a})},Z=(ne,me)=>{if(!L)return;let G=ne==="auto",re=G?bt(L):ne,ie=L.modelsByAdapter?.[re]||[],ue=me??(G?"flash":L.config.defaultModel||ie[0]?.modelId||"pro");p?p.setState({boardState:L,adapterName:ne,value:ue,includeTierOptions:G}):p=Nt(X,{transport:e,boardState:L,adapterName:ne,value:ue,allowEmpty:!1,includeTierOptions:G,allowCustom:!0,onChange:()=>z()}),z()},q=(ne,me,G)=>{if(!L)return;let re=bt(L),ie=L.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${s(re)}）</option>`,...ie.map(Se=>`<option value="${s(Se.name)}">${s(Se.displayName||Se.name)} (${Se.isAvailable?"就绪":"未连"})</option>`)];ne&&ne!=="auto"&&!ie.some(Se=>Se.name===ne)&&ue.push(`<option value="${s(ne)}">${s(ne)}</option>`),ee.innerHTML=ue.join("");let pe=ne||re;ee.value=pe,Z(pe,me);let xe=[...new Set(["default",...L.config?.verifyPresets||[],"skip"])];b.innerHTML=xe.map(Se=>`<option value="${s(Se)}">${Se==="default"?"默认验证":Se==="skip"?"跳过验证":s(Se)}</option>`).join(""),b.value=G||"default";let Te=an(L.snapshot?.tags||[]);if(Te.length===0){D.innerHTML='<div class="empty-col">暂无标签</div>';return}D.innerHTML=Te.map(({tag:Se,depth:ye})=>`
      <label class="picker-row" style="padding-left:${ye*14+4}px;">
        <input type="checkbox" data-sch-tag="${Se.id}" ${l.has(Se.id)?"checked":""} />
        <span class="color-dot" style="background:${s(Se.color)};"></span>
        <span class="picker-text">${s(Se.name)}</span>
      </label>
    `).join(""),D.querySelectorAll("[data-sch-tag]").forEach(Se=>{Se.onchange=()=>{let ye=Number(Se.dataset.schTag);Se.checked?l.add(ye):l.delete(ye)}})},Y=()=>{U=null,l=new Set,u.textContent="新建定时任务",o.reset(),c.value="Interval",f.value="60",m.value="0 9 * * *",E.value="",W.value="",S.value="0",k.value="50",N.value="AutoImplement",I.innerHTML='<option value="">— 请选择工作流模板 —</option>',I.value="",R=[],F={},O.value=L?.config.autoMergeByDefault===!1?"false":"true",C.checked=!0,_.checked=!0,H(),B("",!1),q()},se=ne=>{if(U=ne.id,l=new Set(ne.tagIds||[]),u.textContent=`编辑定时任务 #${ne.id}：${ne.name}`,h.value=ne.name,c.value=ne.scheduleKind,f.value=String(ne.intervalMinutes||60),m.value=ne.cronExpression||"0 9 * * *",E.value="",W.value=ne.precheckCommand||"",S.value=String(typeof ne.precheckTimeoutSeconds=="number"&&ne.precheckTimeoutSeconds>=0?ne.precheckTimeoutSeconds:0),x.value=ne.taskTitleTemplate,$.value=ne.taskDescription||"",k.value=String(ne.priority),!Array.from(N.options).some(G=>G.value===ne.executionMode)&&ne.executionMode){let G=document.createElement("option");G.value=ne.executionMode,G.textContent=ne.executionMode,G.hidden=!0,N.appendChild(G)}N.value=ne.executionMode||"AutoImplement";let me=ne.workflowId||"";I.innerHTML=me?`<option value="">— 请选择工作流模板 —</option><option value="${s(me)}">${s(me)}</option>`:'<option value="">— 请选择工作流模板 —</option>',I.value=me,O.value=ne.autoMerge?"true":"false",C.checked=ne.enabled,_.checked=ne.publishImmediately,F=ne.workflowInputs?{...ne.workflowInputs}:{},H(),B(me,!0),q(ne.adapterName,ne.model,ne.verifyPreset)},K=ne=>{if(ne.scheduleKind==="Cron")return`Cron: ${ne.cronExpression||"-"}`;let me=ne.intervalMinutes;return me%1440===0?`每 ${me/1440} 天`:me%60===0?`每 ${me/60} 小时`:`每 ${me} 分钟`},le=ne=>{let me=!!(ne.precheckCommand&&ne.precheckCommand.trim()),G=ne.lastPrecheckOutcome&&ne.lastPrecheckOutcome!=="None";if(!me&&!G&&(ne.healthySkipCount||0)<=0)return"";let re=Ss(ne.lastPrecheckOutcome),ie=ne.precheckTimeoutSeconds>0?`${ne.precheckTimeoutSeconds}s`:"不限时",ue=ne.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${s(Ze(ne.lastPrecheckAtUtc))}</span>`:"",pe=me?`<div class="schedule-precheck-cmd" title="${s(ne.precheckCommand)}">命令 (${ie})：${s(ne.precheckCommand)}</div>`:"",xe=ne.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${s(ne.lastPrecheckSummary)}">${s(ne.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${re.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${re.tagClass}">${s(re.label)}</span>
            <span class="tag">健康跳过 ${ne.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${pe}
        ${xe}
      </div>
    `},ke=()=>{if(!L)return;let ne=L.snapshot?.scheduledTasks||[];if(ne.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=ne.map(G=>{let re=G.lastTaskStatus?Mt[G.lastTaskStatus]||G.lastTaskStatus:"已移除",ie=!!(G.lastTaskId&&G.lastTaskStatus&&!["Done","Cancelled"].includes(G.lastTaskStatus)),ue=!!(G.precheckCommand&&G.precheckCommand.trim()),pe=Ss(G.lastPrecheckOutcome),xe=G.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${G.lastTaskId}">上次工单 #${G.lastTaskId} [${s(re)}]</button>`:'<span class="task-id">尚未触发建单</span>',Te=le(G),Se=G.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${s(G.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${G.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${G.lastTaskId}">查看阻塞工单 #${G.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${G.id}">消除警告</button>
            </div>
          </div>
        `:"",ye=ue||G.lastPrecheckOutcome&&G.lastPrecheckOutcome!=="None"?`<span class="tag ${pe.tagClass}">${s(pe.label)}</span>`:"",Be=ue||(G.healthySkipCount||0)>0?` · 健康跳过 ${G.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${G.hasOverlapWarning||G.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${s(G.name)}</strong>
              <span class="tag ${G.enabled?"tag-hash":""}">${G.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${s(K(G))}</span>
              ${G.executionMode==="Workflow"||G.workflowId?`<span class="tag tag-wf">WF:${s(pn(G.workflowId)||"Workflow")}</span>`:""}
              ${ye}
              ${!ue&&ie?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${G.id} · 建单 ${G.triggerCount} 次${Be}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${s(G.taskTitleTemplate)} · ${s(G.model)} · P${G.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${G.enabled?s(Ze(G.nextRunAtUtc)):"已停用"}</strong>
            ${G.lastTriggeredAtUtc?` · 上次建单：${s(Ze(G.lastTriggeredAtUtc))}`:""}
          </div>
          ${Te}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${xe}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${G.id}" data-next-enabled="${G.enabled?"false":"true"}">${G.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${G.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${G.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${G.id}">删除</button>
            </div>
          </div>
          ${Se}
        </div>
      `}).join("");let me=new Map(ne.map(G=>[G.id,G]));i.querySelectorAll("[data-jump-sch-task]").forEach(G=>{G.onclick=()=>{We("scheduleModal"),n(Number(G.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(G=>{G.onclick=()=>{let re=Number(G.dataset.toggleSch),ie=G.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(re,ie),M(ie?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){M(`切换失败：${ue.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(G=>{G.onclick=()=>{let re=Number(G.dataset.triggerSch),ie=G.textContent||"立即触发";G.disabled=!0,G.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(re);M(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){M(`触发失败：${ue.message}`)}finally{G.disabled=!1,G.textContent=ie}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(G=>{G.onclick=()=>{let re=Number(G.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(re),M("警告标识已消除"),await t()}catch(ie){M(`消除失败：${ie.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(G=>{G.onclick=()=>{let re=me.get(Number(G.dataset.editSch));re&&se(re)}}),i.querySelectorAll("[data-del-sch]").forEach(G=>{G.onclick=()=>{let re=Number(G.dataset.delSch);(async()=>{try{await e.deleteSchedule(re),M("定时任务已删除"),U===re&&Y(),await t()}catch(ie){M(`删除失败：${ie.message}`)}})()}})};c.onchange=H,N.onchange=()=>{B(void 0,!0)},I.onchange=()=>{F={},B(I.value,!1)},ee.onchange=()=>{let ne=ee.value,me=p?.getValue()||"",G=ne==="auto"?bt(L):ne,re=L?.modelsByAdapter?.[G]||[],ie=ne==="auto"||re.some(ue=>ue.modelId.toLowerCase()===me.toLowerCase());Z(ne,ie?me:re[0]?.modelId||me)},E.onchange=()=>{E.value&&(m.value=E.value)};let ge=()=>{p?.destroy(),p=null,We("scheduleModal")};return Je({id:"scheduleModal",onClose:ge}),document.getElementById("closeScheduleModalBtn").onclick=ge,document.getElementById("resetScheduleFormBtn").onclick=()=>Y(),o.addEventListener("submit",ne=>{ne.preventDefault(),(async()=>{try{if(N.value==="Workflow"&&!I.value){M("选择工作流编排模式时请选择工作流模板");return}let me;if(N.value==="Workflow"&&I.value){let pe={...F,..._t(P)};for(let xe of R)if(xe.required&&!(pe[xe.name]??"").trim()){M(`请填写工作流必填参数：${xe.name}`);return}me=An(pe)}let G=W.value.trim(),re=Number(S.value),ie=Number.isFinite(re)&&S.value.trim()!==""?Math.max(0,Math.round(re)):0,ue={name:h.value.trim(),enabled:C.checked,scheduleKind:c.value,intervalMinutes:Number(f.value)||60,cronExpression:c.value==="Cron"?m.value.trim():null,taskTitleTemplate:x.value.trim(),taskDescription:$.value.trim(),priority:Number(k.value)||50,executionMode:N.value,workflowId:N.value==="Workflow"?I.value:null,clearWorkflowId:U!==null&&N.value!=="Workflow",...N.value==="Workflow"&&me?{workflowInputs:me}:{},clearWorkflowInputs:U!==null&&(N.value!=="Workflow"||!me),autoMerge:O.value==="true",adapterName:ee.value,model:p?.getValue()||"pro",verifyPreset:b.value,tagIds:[...l],publishImmediately:_.checked,precheckCommand:G||null,clearPrecheckCommand:U!==null&&!G,precheckTimeoutSeconds:ie};U!==null?(await e.updateSchedule(U,ue),M("定时任务已更新")):(await e.createSchedule(ue),M("定时任务已创建")),Y(),await t()}catch(me){M(`保存定时任务失败：${me.message}`)}})()}),{open(ne){L=ne,Y(),ke(),Ve("scheduleModal",{focusSelector:"#schName"})},refresh(ne){L=ne,r.classList.contains("hidden")||(p?.setState({boardState:ne}),z(),ke())}}}function Sl(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let a=n.defaultValue??"",r=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${s(n.description)}</span>`:"";return`
      <label class="field">
        <span>${s(n.name)}${r} <code class="text-faint">(${s(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${s(n.name)}" value="${s(a)}" placeholder="${s(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function Si(e,t={}){let n=document.getElementById("sessionLocalModal"),a=document.getElementById("closeSessionLocalModalBtn"),r=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),o=document.getElementById("wfLocalToggleLaunchBtn"),u=document.getElementById("wfLocalLaunchWrap"),h=document.getElementById("wfLocalLaunchForm"),c=document.getElementById("wfLocalLaunchWfId"),d=document.getElementById("wfLocalLaunchMeta"),g=document.getElementById("wfLocalLaunchInputsHost"),f=document.getElementById("wfLocalLaunchSubmitBtn"),m=document.getElementById("wfLocalRunList"),E=document.getElementById("wfLocalDetailHost"),W=[],S=null,x=null,$=new Map,k=new Map,N=new Map,T=new Map,I=new Map,A=new Map,P=[],O=[],j=0,ee=null,X="graph",b=()=>{ee&&(ee.destroy(),ee=null)},D=(F,y)=>`${F}:${y?.run?.currentExecutionId||y?.run?.currentStepId||""}`,C=F=>{let y=`${F}:`;for(let H of[...$.keys()])(H===F||H.startsWith(y))&&$.delete(H);for(let H of[...k.keys()])(H===F||H.startsWith(y))&&k.delete(H)},_=F=>{let y=F.filter(B=>!B.isTerminal).length,H=F.filter(B=>B.waitingApproval||B.status==="WaitingApproval").length;t.onCountsChanged?.(y,H)},L=async F=>{let y=++j,H=F!==void 0?F:c.value;try{P=await fn(e,null)}catch{P=[]}if(y!==j)return;let B=P.filter(Z=>(!Z.kind||Z.kind==="Workflow")&&!Z.hasCommandVerify);c.innerHTML=mn(B,H,"— 选择可轻量运行的工作流 —"),c.value=H;let z=B.find(Z=>Z.canonicalRef===H);if(d.textContent=z?.description||"",!H){O=[],g.innerHTML="",g.classList.add("hidden");return}g.classList.remove("hidden"),g.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{O=await gn(e,H)}catch{O=[]}y===j&&(g.innerHTML=Sl(O))},U=()=>{let F=i.checked?W.filter(y=>!y.isTerminal):W;if(F.length===0){m.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}m.innerHTML=F.map(y=>{let H=Na(y.status),B=S===y.runId,z=y.waitingApproval||y.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${B?"is-selected":""}${z?" is-approval-item":""}" data-local-run="${s(y.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(y.workflowName||pn(y.workflowId))}</strong>
            <span class="tag ${H.cls}">${s(H.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${s(y.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${y.totalStepsExecuted}</span>
            ${y.currentStepId?`<span class="tag tag-plan">当前: ${s(y.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${s(Ze(y.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),m.querySelectorAll("[data-local-run]").forEach(y=>{y.onclick=()=>{let H=y.dataset.localRun;H&&p(H)}})},l=()=>{let F=document.getElementById("wfLocalApprovalNote");if(F&&S&&N.set(S,F.value),!x?.run){E.dataset.wfLocalSig!=="__empty__"&&(b(),E.dataset.wfLocalSig="__empty__",E.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:y,currentPrompt:H}=x,B=Array.isArray(x.executions)?x.executions:[],z=y.waitingApproval||y.status==="WaitingApproval",Z=D(y.runId,x),q=x.pendingApproval||$.get(Z)||null,Y=k.get(Z),se=T.get(y.runId),K=I.get(y.runId),le=A.get(y.workflowId),ke=Na(y.status),ge=x.maxTotalSteps||le?.preview?.maxTotalSteps||50,ne=JSON.stringify({runId:y.runId,status:y.status,isTerminal:y.isTerminal,waitingApproval:z,currentStepId:y.currentStepId,currentExecutionId:y.currentExecutionId,totalStepsExecuted:y.totalStepsExecuted,maxSteps:ge,lastError:y.lastError,outcomeSummary:y.outcomeSummary,execLen:B.length,lastExecStatus:B[B.length-1]?.status,lastExecEnded:B[B.length-1]?.endedAtUtc,loopDomains:y.loopDomainIterations,hasPreview:!!le?.preview?.nodes?.length,approvalStep:q?.stepId,approvalNonce:q?.approvalNonce||"",requireNoteOnReject:!!q?.requireNoteOnReject,approvalErr:Y,analyticsRounds:se?.rounds?.length??-1,analyticsTokens:se?`${se.totalInputTokens}:${se.totalOutputTokens}:${se.totalCachedTokens}:${se.totalEstimatedCostUsd}`:"",analyticsErr:K||"",promptStep:H?.stepId,promptText:H?.fullPrompt||H?.prompt||"",viewMode:X});if(E.dataset.wfLocalSig===ne)return;b(),E.dataset.wfLocalSig=ne;let me="";if(z){let ye=q?.approvalNonce||"",Be=q?.prompt||H?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",He=N.get(y.runId)||"";me=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${s(q?.stepId||y.currentStepId||"approval")})</span>
            ${q?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${s(Be)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${q?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${s(He)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${ye?"审批凭证 (approvalNonce) 已就绪":Y?`获取审批凭证失败：${s(Y)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${ye?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${ye?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${ye?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let G=new Map(B.map(ye=>[ye.stepId,ye])),re=le?.preview?.nodes?.length?le.preview.nodes.map(ye=>({id:ye.id,label:ye.label||ye.id,kind:ye.kind,parallelBranchIds:ye.parallelBranchIds})):B.reduce((ye,Be)=>(Be.stepId.includes("/")&&ye.some(He=>He.id===Be.stepId.split("/")[0])||ye.some(He=>He.id===Be.stepId)||ye.push({id:Be.stepId,label:Be.stepId,kind:Be.stepKind}),ye),[]),ie=re.length>0?`<div class="wf-progress-strip">${re.map((ye,Be)=>{let He=G.get(ye.id),ze=y.currentStepId===ye.id,at=He?.status||"Pending";ze&&z?at="WaitingApproval":ze&&y.status==="WaitingVerify"&&(!He||He.status==="Pending"||He.status==="Running")?at="WaitingVerify":ze&&y.status==="WaitingMerge"&&(!He||He.status==="Pending"||He.status==="Running")?at="WaitingMerge":ze&&y.status==="Running"&&(!He||He.status==="Pending")&&(at="Running");let Ae=on(at),zt=He&&(He.globalAttempt>1||He.loopIteration>0)?`<span class="wf-step-iter">#${He.globalAttempt}${He.loopIteration>0?`/L${He.loopIteration}`:""}</span>`:"",Ne="";if(ye.kind.toLowerCase()==="parallel"){let Ue=ye.parallelBranchIds?.length?ye.parallelBranchIds:[...new Set(B.filter(je=>je.stepId.startsWith(`${ye.id}/`)).map(je=>je.stepId))];Ue.length>0&&(Ne=`<span class="wf-step-iter">⑂${Ue.filter(ot=>{let Ye=G.get(ot);return Ye&&(Ye.status==="Completed"||Ye.status==="Done"||Ye.status==="Skipped")}).length}/${Ue.length}</span>`)}return`
            ${Be>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Ae.cls}${ze?" is-current":""}">
              <span>${Ae.icon}</span>
              <span class="wf-step-name">${s(ye.label)}</span>
              <span class="wf-step-kind">${s(ye.kind)}</span>
              ${Ne}
              ${zt}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',pe=Object.entries(y.loopDomainIterations||{}).map(([ye,Be])=>`<span class="tag tag-wf">🔁 ${s(ye)}: ${Be}</span>`).join(" "),xe=B.slice(-15).reverse().map(ye=>{let Be=on(ye.status),He=ye.error||ye.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${Be.cls}">${Be.icon} ${s(ye.stepId)}</span>
          <span class="tag">${s(ye.stepKind)}</span>
          <span class="tag">${ye.loopIteration>0?`循环#${ye.loopIteration}`:`第${ye.globalAttempt}次`}</span>
          ${ye.verdict?`<span class="tag">结论:${s(ye.verdict)}</span>`:""}
          ${ye.nextStepId?`<span class="tag">→ ${s(ye.nextStepId)}</span>`:""}
          ${He?`<div class="wf-exec-note">${s(He)}</div>`:""}
        </div>
      `}).join(""),Te=!!le?.preview?.nodes?.length,Se=Te&&X==="graph";if(E.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${s(y.workflowName||y.workflowId)}</strong>
            <span class="tag ${ke.cls}">${s(ke.label)}</span>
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
      ${me}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${pe||'<span class="text-faint">无循环迭代</span>'}</div>
            ${Te?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${Se?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${Se?'<div id="wfLocalGraphHost"></div>':ie}
      </div>

      ${H&&!y.isTerminal?`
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
          <h3>执行历史 (${B.length})</h3>
        </div>
        <div class="wf-exec-list">${xe||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${ta(se,{loading:!se&&!K,error:K,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:y.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{X=X==="graph"?"strip":"graph",delete E.dataset.wfLocalSig,l()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:y.runId,includeRounds:!0}).then(ye=>{T.set(y.runId,ye),I.delete(y.runId),S===y.runId&&(delete E.dataset.wfLocalSig,l())}).catch(ye=>{I.set(y.runId,ye.message),S===y.runId&&(delete E.dataset.wfLocalSig,l())})}),Se&&le?.preview){let ye=document.getElementById("wfLocalGraphHost");ye&&(ee=ls(ye,{mode:"runtime",direction:"LR",readOnly:!0}),ee.render(Un(le.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:y,executions:B,currentPrompt:H,isApprovalWait:z}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{gt(y.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{R(),t.onOpenLibrary?.(y.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Qe(`确定取消轻量流程 ${y.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(y.runId,"用户在轻量流程面板取消运行"),M(`已取消 ${y.runId}`),await v(y.runId)}catch(Be){M(`取消失败：${Be.message}`)}})()}),z){let ye=document.getElementById("wfLocalApprovalNote");ye&&(ye.oninput=()=>N.set(y.runId,ye.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{C(y.runId),delete E.dataset.wfLocalSig,p(y.runId)});let Be=async He=>{try{let ze=x?.pendingApproval||$.get(D(y.runId,x)),at=ze?.approvalNonce;if(!at){M("尚未获取到审批凭证 (approvalNonce)");return}let Ae=document.getElementById("wfLocalApprovalNote"),zt=Ae?.value.trim()||void 0;if(!He&&ze?.requireNoteOnReject&&!zt){M("该审批步骤要求驳回时必须填写原因说明"),Ae?.focus();return}await e.resolveWorkflowApproval(y.runId,{approved:He,approvalNonce:at,note:zt}),N.delete(y.runId),C(y.runId),delete E.dataset.wfLocalSig,M(He?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await v(y.runId)}catch(ze){M(`审批失败：${ze.message}`),C(y.runId),delete E.dataset.wfLocalSig,await p(y.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{Be(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{Be(!1)})}},p=async F=>{try{S=F,U();let y=await e.getWorkflowRun(F);if(S!==F)return;if(!y?.run)throw new Error("工作流运行详情数据不完整");x=y;let H=y.run.waitingApproval||y.run.status==="WaitingApproval",B=D(F,y);if(!H)C(F);else if(y.pendingApproval?.approvalNonce)$.set(B,y.pendingApproval),k.delete(B);else if(!$.get(B)?.approvalNonce)try{let z=await e.getWorkflowApproval(F);S===F&&($.set(B,z),k.delete(B))}catch(z){k.set(B,z.message)}if(y.run.workflowId&&!A.has(y.run.workflowId))try{let z=await e.validateWorkflow(y.run.workflowId);A.set(y.run.workflowId,z)}catch{}try{let z=await e.getWorkflowAnalytics({runId:F,includeRounds:!0});S===F&&(T.set(F,z),I.delete(F))}catch(z){S===F&&I.set(F,z.message)}S===F&&l()}catch(y){b(),delete E.dataset.wfLocalSig,E.innerHTML=`<div class="banner banner-err">读取运行详情失败：${s(y.message)}</div>`}},v=async F=>{try{W=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],_(W),U();let H=F||(S&&W.some(B=>B.runId===S)?S:null)||W.find(B=>!B.isTerminal)?.runId||W[0]?.runId||null;H?await p(H):(S=null,x=null,l())}catch(y){m.innerHTML=`<div class="banner banner-err">${s(y.message)}</div>`}},R=()=>{b(),We("sessionLocalModal")};return Je({id:"sessionLocalModal",onClose:R}),a.onclick=R,r.onclick=()=>{v()},i.onchange=U,o.onclick=()=>{let F=u.classList.contains("hidden");u.classList.toggle("hidden",!F),F&&L()},c.onchange=()=>{L(c.value)},h.addEventListener("submit",F=>{F.preventDefault(),(async()=>{let y=c.value;if(!y){M("请选择要启动的工作流模板");return}let H=_t(g);for(let B of O)if(B.required&&!(H[B.name]??"").trim()){M(`请填写必填参数：${B.name}`);return}f.disabled=!0,f.textContent="启动中…";try{let z=(await e.startSessionLocalWorkflow({workflowId:y,inputs:Object.keys(H).length>0?H:void 0})).run?.runId;u.classList.add("hidden"),M(z?`已启动轻量流程 ${z}`:"已启动轻量流程"),await v(z)}catch(B){M(`启动失败：${B.message}`)}finally{f.disabled=!1,f.textContent="启动 wfl_* 运行"}})()}),{async open(F){Ve("sessionLocalModal");try{F?(u.classList.remove("hidden"),await L(F)):u.classList.add("hidden"),await v()}catch(y){M(`打开轻量流程面板失败：${y.message}`)}},async refreshBadge(){try{let F=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});_(Array.isArray(F?.runs)?F.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await v()}catch{}},resetCaches(){b(),A.clear(),$.clear(),k.clear(),N.clear(),T.clear(),I.clear(),S=null,x=null,W=[],delete E.dataset.wfLocalSig},close:R}}var xl=600,Tl=18e4,Gn=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),Ml=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function Et(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function xa(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function El(e){return e==null||!Number.isFinite(e)||e<=0?"":`${xa(e)}/s`}function Il(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,a=xa(e.downloadedBytes),r=e.totalBytes?` / ${xa(e.totalBytes)}`:"",i=El(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${a}${r}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:a,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function xi(e,t){let n=document.getElementById("updateModalBody"),a=document.getElementById("closeUpdateModalBtn"),r=null,i=!1,o=!1,u=!1,h=!1,c=!1,d=null,g=!1,f=null,m=null,E=!1,W=null,S=null,x,$=!1,k=!1,N=(l,p)=>{if(!l)return!1;if(p!==null&&l.finishedAtUtc){let v=Date.parse(l.finishedAtUtc);if(Number.isFinite(v)&&v<p-5e3)return!1}return!0},T=()=>{We("updateModal")};Je({id:"updateModal",onClose:T}),a.onclick=T;let I=(l,p)=>{E===l&&!p||(E=l,l&&W===null?W=Date.now():l||(W=null),t.onReconnectingChange(l,p))},A=()=>{x!==void 0&&(window.clearTimeout(x),x=void 0)},P=()=>{A(),x=window.setTimeout(()=>{ee()},xl)},O=l=>{r=l,d=null,t.onStatusLoaded?.(l)},j=l=>{let p=m,v=N(l.lastResult,p)?l.lastResult:null,R=v?l:{...l,lastResult:null};if(A(),g=!1,f=null,m=null,S=null,I(!1),O(R),U(),v&&(v.rolledBack||!v.succeeded)){let y=v.message||(v.rolledBack?`更新失败并已自动回滚至 ${Et(v.fromVersion)}`:`更新未成功（${Et(v.fromVersion)} → ${Et(v.toVersion)}）`);M(y,{isError:!0,durationMs:12e3});return}let F=Et(v?.toVersion||R.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),M(`已热更新至 ${F}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(R),M(`已更新至 ${F}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function ee(){if(!$){$=!0;try{let l=await e.getUpdateStatus();if(g&&f&&l.bootId&&l.bootId!==f){j(l);return}if(O(l),l.state==="Switching"){g=!0,f||(f=l.bootId),m===null&&(m=Date.now()),I(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),U(),P();return}if(Gn.has(l.state)){U(),P();return}A();let p=g;g=!1,f=null,m=null,I(!1),U(),p&&l.state==="Failed"&&l.errorMessage&&M(`更新失败：${l.errorMessage}`,{isError:!0})}catch{if(g||E||r?.state==="Switching"){if(E||I(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(W?Date.now()-W:0)>=Tl){A(),g=!1,I(!1),S="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",U(),M(S,{isError:!0});return}U(),P()}else A()}finally{$=!1}}}function X(){A(),P()}async function b(){i=!0,d=null,sn("updateModal")&&U();try{let l=await e.getUpdateStatus();return O(l),Gn.has(l.state)&&(l.state!=="Checking"&&(g=!0,f||(f=l.bootId),m===null&&(m=Date.now())),l.state==="Switching"&&I(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),X()),l}catch(l){return d=l.message||"读取更新状态失败",null}finally{i=!1,sn("updateModal")&&U()}}async function D(){if(!(o||g||E)){o=!0,S=null,d=null,U();try{let l=await e.checkForUpdates();O(l),l.state==="Failed"&&l.errorMessage?M(`检查更新失败：${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?M(`发现新版本 ${Et(l.lastCheck.latestVersion)}`):M("当前已是最新版本"))}catch(l){let p=l.message||"检查更新失败";d=p,M(`检查更新失败：${p}`,{isError:!0})}finally{o=!1,U()}}}async function C(){if(!r||!r.lastCheck?.canApply||g||E)return;let l=r.activeMergeCount>0||r.activeTestCount>0;if(!(c&&l&&!await Qe(`当前仍有 ${r.activeMergeCount} 个在途合并与 ${r.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){f=r.bootId,g=!0,m=Date.now(),S=null,d=null,U();try{let p=await e.applyUpdate(c);if(O(p),p.bootId&&f&&p.bootId!==f){j(p);return}p.state==="Switching"&&I(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Gn.has(p.state)?(U(),X()):(g=!1,f=null,m=null,U(),p.state==="Failed"&&p.errorMessage&&M(`启动热更新失败：${p.errorMessage}`,{isError:!0}))}catch(p){let v=p.message||"触发更新失败";g=!1,f=null,m=null,d=v,U(),M(`触发更新失败：${v}`,{isError:!0})}}}async function _(){if(!u){u=!0,U();try{let l=await e.cancelUpdate();O(l),Gn.has(l.state)||(A(),g=!1,f=null,m=null,I(!1)),M("已请求取消更新")}catch(l){M(`取消更新失败：${l.message}`,{isError:!0})}finally{u=!1,U()}}}async function L(){if(!h){h=!0,U();try{let l=await e.dismissUpdateResult();O(l)}catch(l){M(`关闭更新结果提示失败：${l.message}`,{isError:!0})}finally{h=!1,U()}}}function U(){if(!sn("updateModal"))return;if(i&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${s(d||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let pe=n.querySelector("#updateRetryLoadBtn");pe&&(pe.onclick=()=>{b()});return}let l=r,p=l.installMode==="ReleaseBundle",v=p?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',R=un(l.currentCommit),F=o||E||Gn.has(l.state),y=E||Gn.has(l.state),H=!E&&Ml.has(l.state),B=p?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${s(l.effectiveFeedUrl||l.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${F?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${s(l.gitBranch||"未知分支")}${l.gitUpstream?` → ${s(l.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,z="";if(l.lastResult){let pe=l.lastResult,Te=pe.rolledBack||!pe.succeeded?"banner-err":"banner-ok",Se=pe.rolledBack?`上次更新失败，已自动回滚至 ${Et(pe.fromVersion)}`:pe.succeeded?`已成功更新：${Et(pe.fromVersion)} → ${Et(pe.toVersion)}`:`上次更新未成功（${Et(pe.fromVersion)} → ${Et(pe.toVersion)}）`;z=`
        <div class="banner ${Te} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${s(Se)}</strong></div>
            ${pe.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${s(pe.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${s(Ze(pe.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${h?"disabled":""}>知道了</button>
        </div>
      `}let Z=S||d||(l.state==="Failed"?l.errorMessage:null),q=Z?`<div class="banner banner-err">${s(Z)}</div>`:"",Y="";if(y){let pe=Il(l,E),xe=pe.percent!==null?`${Math.max(2,Math.min(100,pe.percent))}%`:"100%",Te=E||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Se=E||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",ye=E||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${l.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";Y=`
        <div class="${Se}">
          <div class="test-progress-head">
            <span><strong>${s(pe.title)}</strong></span>
            <span class="test-progress-meta">${s(pe.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${Te}" style="width:${xe};"></span>
          </div>
          ${ye}
          ${H?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${u?"disabled":""}>${u?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let se="",K=l.lastCheck;if(K&&!E&&l.state!=="Switching")if(!K.hasUpdate)se=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${s(Et(K.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${s(Ze(K.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let pe=[];K.assetSizeBytes&&pe.push(`<span class="tag">包体积 ${s(xa(K.assetSizeBytes))}</span>`),K.latestCommit&&pe.push(`<span class="tag mono">${s(un(K.latestCommit))}</span>`),!p&&K.behindCount>0&&pe.push(`<span class="tag tag-hash">落后 ${K.behindCount} 提交</span>`),!p&&K.aheadCount>0&&pe.push(`<span class="tag tag-warn">领先 ${K.aheadCount} 提交</span>`),!p&&K.dirtyFileCount>0&&pe.push(`<span class="tag tag-warn">未提交改动 ${K.dirtyFileCount} 项</span>`),K.publishedAtUtc&&pe.push(`<span class="text-muted" style="font-size:11px;">发布于 ${s(Ze(K.publishedAtUtc))}</span>`);let xe=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${l.activeMergeCount}</strong> 个在途合并、<strong>${l.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",Te=K.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${s(K.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,Se=K.canApply&&!y?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${c?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";se=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${s(Ze(K.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${s(Et(K.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${s(Et(K.latestVersion))}</strong>
              ${pe.join("")}
            </div>
            ${K.releaseNotes?`<pre class="update-notes-pre">${s(K.releaseNotes)}</pre>`:""}
            ${xe}
            ${Te}
            ${Se}
          </div>
        `}else!K&&!y&&(se=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let le=!!(K?.hasUpdate&&K?.canApply&&!F),ke=!!K?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${s(Et(l.currentVersion))}</span>
            ${R?`<span class="tag mono" title="${s(l.currentCommit)}">${s(R)}</span>`:""}
            ${v}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${s(Ze(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${s(l.installDirectory)}</div>`:""}
        ${B}
      </div>

      ${z}
      ${q}
      ${Y}
      ${se}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${F?"disabled":""}>
          ${ve("refresh",13)}<span>${o?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${ke?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${le?"":"disabled"}>
              ${ve("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let ge=n.querySelector("#updateEditFeedBtn");ge&&(ge.onclick=()=>{T(),t.onOpenUpdateFeedSettings()});let ne=n.querySelector("#updateDismissResultBtn");ne&&(ne.onclick=()=>{L()});let me=n.querySelector("#updateCancelBtn");me&&(me.onclick=()=>{_()});let G=n.querySelector("#updateForceDuringMergeCb");G&&(G.onchange=()=>{c=G.checked});let re=n.querySelector("#updateCheckBtn");re&&(re.onclick=()=>{D()});let ie=n.querySelector("#updateApplyBtn");ie&&(ie.onclick=()=>{C()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=T)}return{open(){Ve("updateModal"),U(),b()},close:T,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(O(l),Gn.has(l.state)&&(l.state!=="Checking"&&(g=!0,f=l.bootId,m===null&&(m=Date.now())),l.state==="Switching"&&I(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),X()),!k&&l.lastResult){k=!0;let p=l.lastResult;p.rolledBack?M(`上次更新失败，已自动回滚至 ${Et(p.fromVersion)}${p.message?`：${p.message}`:""}`,{isError:!0,durationMs:12e3}):p.succeeded?M(`已成功热更新至 ${Et(p.toVersion)}`,{durationMs:6e3}):M(`上次更新未完成：${p.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var Bl=600,Ti=6e4;function Pl(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let a=Math.floor(n/60);if(a<60)return`${a} 分钟`;let r=Math.floor(a/60),i=a%60;if(r<24)return i>0?`${r} 小时 ${i} 分钟`:`${r} 小时`;let o=Math.floor(r/24),u=r%24;return u>0?`${o} 天 ${u} 小时`:`${o} 天`}function Mi(e,t){let n=document.getElementById("systemModalBody"),a=document.getElementById("closeSystemModalBtn"),r=null,i=!1,o=null,u=null,h="normal",c=null,d=null,g=null,f,m=!1,E=()=>{We("systemModal")};Je({id:"systemModal",onClose:E}),a.onclick=E;let W=()=>{f!==void 0&&(window.clearTimeout(f),f=void 0)},S=(O,j)=>{h=O,t.onLifecycleModeChange(O,j)},x=()=>{W(),f=window.setTimeout(()=>{$()},Bl)};async function $(){if(!(m||h!=="restarting")){m=!0;try{let O=await e.getSystemStatus();if(c&&O.bootId&&O.bootId!==c){W(),r=O,o=null,g=null,c=null,d=null,u=null,S("normal"),e.resumeAutoSync(),sn("systemModal")&&P(),M(`AgentBoard 已重启完成（PID ${O.pid}）`),await t.onRestartCompleted();return}if((d?Date.now()-d:0)>=Ti){W(),g="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",S("normal"),sn("systemModal")&&P(),M(g,{isError:!0});return}x()}catch{if((d?Date.now()-d:0)>=Ti){W(),g="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",S("normal"),sn("systemModal")&&P(),M(g,{isError:!0});return}x()}finally{m=!1}}}async function k(){if(h!=="restarting"){i=!0,o=null,sn("systemModal")&&P();try{r=await e.getSystemStatus(),o=null,g=null,h==="stopped"&&(S("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(O){o=O.message||"无法连接到 AgentBoard 服务"}finally{i=!1,sn("systemModal")&&P()}}}function N(O){if(!O)return"";let j=[];return O.runningTaskCount>0&&j.push(`${O.runningTaskCount} 个进行中工单`),O.activeMergeCount>0&&j.push(`${O.activeMergeCount} 个在途合并`),O.activeTestCount>0&&j.push(`${O.activeTestCount} 个在途测试`),j.join("、")}async function T(){if(u||h==="restarting")return;let O=N(r),j=O?`当前仍有 ${O}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Qe(j,"重启 AgentBoard","确认重启",!1)){u="restart",o=null,g=null,c=r?.bootId||null,P();try{let X=await e.restartSystem();!c&&X.bootId&&(c=X.bootId),u=null,d=Date.now(),S("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),P(),x()}catch(X){u=null;let b=X.message||"发起重启失败";o=b,P(),M(`重启失败：${b}`,{isError:!0})}}}async function I(){if(u||h==="restarting")return;let O=N(r),j=O?`当前仍有 ${O}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Qe(j,"关闭 AgentBoard","确认关闭",!0)){u="shutdown",o=null,g=null,P();try{await e.shutdownSystem(),u=null,W(),e.stopAutoSync(),S("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),P(),M("已发送关闭指令，AgentBoard 服务正在停止")}catch(X){u=null;let b=X.message||"发起关闭失败";o=b,P(),M(`关闭失败：${b}`,{isError:!0})}}}async function A(){if(!i){i=!0,o=null,P();try{let O=await e.getSystemStatus();r=O,S("normal"),e.resumeAutoSync(),M(`已重新连接到 AgentBoard（PID ${O.pid}）`),await t.onRestartCompleted()}catch(O){o=O.message||"服务尚未启动，暂时无法连接",M("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,sn("systemModal")&&P()}}}function P(){let O=r,j=h==="restarting",ee=h==="stopped",X=!!O?.isUpdating,b=j||ee||X||u!==null,D=O?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${s(Et(O.version))}</span>
              <span class="tag">${O.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${O.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${O.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${s(O.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${s(Ze(O.startedAtUtc))}">${s(Pl(O.startedAtUtc))}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已加载仓库</span>
              <span>${O.loadedRepositoryCount} 个</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">活跃负载</span>
              <span>${O.runningTaskCount} 工单 · ${O.activeMergeCount} 合并 · ${O.activeTestCount} 测试</span>
            </div>
          </div>
        </div>
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",C="";if(j)C=`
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
      `;else if(ee)C=`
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
      `;else if(X)C=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let R=N(O);R&&(C=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${s(R)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let _=g||o,L=_?`<div class="banner banner-err">${s(_)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${D}
        ${C}
        ${L}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${ve("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${b?"disabled":""}>
              ${ve("refresh",13)}<span>${u==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${ve("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${b?"disabled":""}>
              ${ve("power",13)}<span>${u==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${ee?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||j?"disabled":""}>
              ${ve("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let U=n.querySelector("#systemRestartBtn");U&&(U.onclick=()=>{T()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{I()});let p=n.querySelector("#systemRefreshBtn");p&&(p.onclick=()=>{k()});let v=n.querySelector("#systemReconnectBtn");v&&(v.onclick=()=>{A()})}return{open(){Ve("systemModal"),P(),h!=="restarting"&&h!=="stopped"&&k()},reconnect(){return A()},getMode(){return h}}}var Jn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function Ei(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let a=n[1],r=n[2],i=n[3];return`#${a}${a}${r}${r}${i}${i}`.toLowerCase()}return t}function Ii(e,t={}){let n=Ei(t.initialColor||Jn[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${s(n)};"></span>
          <input type="color" class="color-native-input" value="${s(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${ve("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${s(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${Jn.map(h=>`
          <button type="button" class="color-preset-dot ${h.toLowerCase()===n?"is-active":""}" data-preset-color="${h}" style="background:${h};" title="${h}" aria-label="选择颜色 ${h}"></button>
        `).join("")}
      </div>
    </div>
  `;let a=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),o=Array.from(e.querySelectorAll("[data-preset-color]")),u=(h,c)=>{n=Ei(h,n),a.value=n,i.value=n,r.style.background=n;for(let d of o)d.classList.toggle("is-active",(d.dataset.presetColor||"").toLowerCase()===n);c&&t.onChange?.(n)};a.addEventListener("input",()=>{u(a.value,!0)}),i.addEventListener("input",()=>{let h=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(h)&&u(h,!0)}),i.addEventListener("blur",()=>{u(i.value,!0)});for(let h of o)h.onclick=()=>{u(h.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:h=>u(h,!1)}}function Bi(e,t){let n=document.getElementById("tagModal"),a=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),u=document.getElementById("tagParent"),h=document.getElementById("tagColorPickerHost"),c=document.getElementById("tagDesc"),d=document.getElementById("tagDefaultModelHost"),g=document.getElementById("tagDefaultPreset"),f=document.getElementById("tagDefaultWalkthrough"),m=document.getElementById("tagDefaultWorkflowId"),E=document.getElementById("tagWorkflowMeta"),W=document.getElementById("tagWorkflowInputsHost"),S=document.getElementById("tagPromptHint"),x=document.getElementById("tagSortOrder"),$=document.getElementById("tagDeletePolicy"),k=Ii(h,{initialColor:Jn[0]}),N=null,T=null,I=null,A=[],P=[],O={},j=0,ee=async(L=!0,U)=>{try{let l=++j;O=L?{...O,..._t(W)}:{};let p=U!==void 0?U||"":m.value;p&&!Array.from(m.options).some(R=>R.value===p)&&(m.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${s(p)}">${s(p)}</option>`,m.value=p);try{A=await fn(e,N?.activeRepositoryId)}catch{A=[]}if(l!==j)return;m.innerHTML=mn(A,p,"（不指定 / 继承父级或默认）"),m.value=p;let v=A.find(R=>R.canonicalRef===p);if(E.textContent=v?[v.description,v.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!p){P=[],W.classList.add("hidden"),W.innerHTML="";return}W.classList.remove("hidden"),W.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{P=await gn(e,p)}catch{P=[]}if(l!==j)return;W.innerHTML=Ln(P,O,!1,"tag")}catch{}},X=(L,U="")=>{if(!N)return;let l=an(N.snapshot?.tags||[]);u.innerHTML=['<option value="">（根级标签）</option>',...l.filter(R=>R.tag.id!==L).map(R=>`<option value="${R.tag.id}">${"　".repeat(R.depth)}${s(R.tag.name)}</option>`)].join("");let p=bt(N);I?I.setState({boardState:N,adapterName:p,value:U,includeTierOptions:!0}):I=Nt(d,{transport:e,boardState:N,adapterName:p,value:U,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let v=[...new Set(["default",...N.config?.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...v.map(R=>`<option value="${s(R)}">${R==="default"?"默认验证":R==="skip"?"跳过验证":s(R)}</option>`)].join("")},b=(L=null)=>{T=null,i.textContent=L?`新建子标签（父标签 #${L}）`:"新建标签",r.reset(),k.setValue(Jn[0]),x.value="0",f.value="",O={},m.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',m.value="",X(null,""),u.value=L?String(L):"",ee(!1,"")},D=L=>{T=L.id,i.textContent=`编辑标签 #${L.id}：${L.name}`,X(L.id,L.defaultModel||""),o.value=L.name,u.value=L.parentId?String(L.parentId):"",k.setValue(L.color||Jn[0]),c.value=L.description||"",g.value=L.defaultVerifyPreset||"",f.value=L.defaultRequireWalkthrough===!0?"true":L.defaultRequireWalkthrough===!1?"false":"",O=L.defaultWorkflowInputs?{...L.defaultWorkflowInputs}:{},S.value=L.promptHint||"",x.value=String(L.sortOrder||0),ee(!0,L.defaultWorkflowId||"")},C=()=>{if(!N)return;let L=N.snapshot?.tags||[],U=an(L);if(U.length===0){a.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}a.innerHTML=U.map(({tag:p,depth:v})=>`
      <div class="tag-tree-row" style="padding-left:${v*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${s(p.color)};"></span>
          <strong>${s(p.name)}</strong>
          ${p.defaultModel?`<span class="tag">${s(p.defaultModel)}</span>`:""}
          ${p.defaultVerifyPreset?`<span class="tag">${s(p.defaultVerifyPreset)}</span>`:""}
          ${p.defaultWorkflowId?`<span class="tag tag-wf">WF:${s(pn(p.defaultWorkflowId))}</span>`:""}
          ${p.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':p.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${p.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${p.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${p.id}">删</button>
        </div>
      </div>
    `).join("");let l=new Map((N.snapshot?.tags||[]).map(p=>[p.id,p]));a.querySelectorAll("[data-add-child]").forEach(p=>{p.onclick=()=>b(Number(p.dataset.addChild))}),a.querySelectorAll("[data-edit-tag]").forEach(p=>{p.onclick=()=>{let v=l.get(Number(p.dataset.editTag));v&&D(v)}}),a.querySelectorAll("[data-del-tag]").forEach(p=>{p.onclick=()=>{let v=Number(p.dataset.delTag);(async()=>{try{await e.deleteTag(v,$.value),M("标签已移除"),T===v&&b(),await t()}catch(R){M(`删除失败：${R.message}`)}})()}})},_=()=>{I?.destroy(),I=null,We("tagModal")};return Je({id:"tagModal",onClose:_}),document.getElementById("closeTagModalBtn").onclick=_,document.getElementById("resetTagFormBtn").onclick=()=>b(),m.onchange=()=>{O={},ee(!1,m.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let L=await e.seedDefaultTags();M(L.createdCount>0?`已补充导入 ${L.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(L){M(`导入默认标签失败：${L.message}`)}})()},r.addEventListener("submit",L=>{L.preventDefault(),(async()=>{try{let U=u.value?Number(u.value):null,l={name:o.value.trim(),color:k.getValue()||Jn[0],description:c.value.trim(),sortOrder:Number(x.value)||0},p=I?.getValue()||"",v=m.value?An({...O,..._t(W)}):void 0;T!==null?(U!==null?l.parentId=U:l.clearParentId=!0,p?l.defaultModel=p:l.clearDefaultModel=!0,g.value?l.defaultVerifyPreset=g.value:l.clearDefaultVerifyPreset=!0,f.value==="true"?l.defaultRequireWalkthrough=!0:f.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,m.value?(l.defaultWorkflowId=m.value,v?l.defaultWorkflowInputs=v:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),S.value.trim()?l.promptHint=S.value.trim():l.clearPromptHint=!0,await e.updateTag(T,l),M("标签已更新")):(U!==null&&(l.parentId=U),p&&(l.defaultModel=p),g.value&&(l.defaultVerifyPreset=g.value),f.value==="true"?l.defaultRequireWalkthrough=!0:f.value==="false"&&(l.defaultRequireWalkthrough=!1),m.value&&(l.defaultWorkflowId=m.value,v&&(l.defaultWorkflowInputs=v)),S.value.trim()&&(l.promptHint=S.value.trim()),await e.createTag(l),M("标签已创建")),b(),await t()}catch(U){M(`保存标签失败：${U.message}`)}})()}),{open(L){N=L,b(),C(),Ve("tagModal",{focusSelector:"#tagName"})},refresh(L){N=L,n.classList.contains("hidden")||(I?.setState({boardState:L}),C())}}}function Pi(e,t,n){let a=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),u=document.getElementById("inDesc"),h=document.getElementById("inPriority"),c=document.getElementById("inMode"),d=document.getElementById("taskAutoMergeWrap"),g=document.getElementById("taskManualNotice"),f=document.getElementById("taskAiConfigWrap"),m=document.getElementById("taskWalkthroughWrap"),E=document.getElementById("taskWorkflowLockNotice"),W=document.getElementById("taskWorkflowWrap"),S=document.getElementById("inWorkflowId"),x=document.getElementById("inWorkflowMeta"),$=document.getElementById("inWorkflowInputsHost"),k=document.getElementById("inAutoMerge"),N=document.getElementById("inParentTask"),T=document.getElementById("taskTierShortcutHost"),I=document.getElementById("inAdapter"),A=document.getElementById("inModelSelectorHost"),P=document.getElementById("inPreset"),O=document.getElementById("inRequireWalkthrough"),j=document.getElementById("publishFieldWrap"),ee=document.getElementById("inPublish"),X=document.getElementById("tagPicker"),b=document.getElementById("depSearchInput"),D=document.getElementById("depShowDone"),C=document.getElementById("depSelectedChips"),_=document.getElementById("depPicker"),L=document.getElementById("submitTaskBtn"),U=document.getElementById("taskAddImgBtn"),l=document.getElementById("taskAddFileBtn"),p=document.getElementById("taskAttImageInput"),v=document.getElementById("taskAttFileInput"),R=document.getElementById("taskAttDropZone"),F=document.getElementById("taskAttEmptyHint"),y=document.getElementById("taskAttList"),H=null,B=null,z=new Set,Z=new Set,q=[],Y=new Set,se=0,K=!1,le=!1,ke=!1,ge=!1,ne=!1,me=null,G=!0,re="",ie=null,ue=[],pe=[],xe={},Te=0;O.onchange=()=>{ke=!0};let Se=()=>!!B?.workflowRunId,ye=()=>!!(B&&(B.workflowRunId||!["Draft","Blocked","Queued"].includes(B.status))),Be=u.placeholder||"",He=()=>{let we=c.value==="Manual";g.classList.toggle("hidden",!we),d.classList.toggle("hidden",we),f.classList.toggle("hidden",we),m.classList.toggle("hidden",we),u.placeholder=we?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:Be},ze=async(we=!0,fe)=>{try{let Ie=c.value==="Workflow",Re=Se();if(E.classList.toggle("hidden",!Re),c.disabled=ye(),S.disabled=Re,He(),W.classList.toggle("hidden",!Ie),!Ie){x.textContent="",$.classList.add("hidden"),$.innerHTML="";return}let J=++Te;xe=we?{...xe,..._t($)}:{};let te=fe!==void 0?fe||"":S.value||B?.workflowId||"";te&&!Array.from(S.options).some(he=>he.value===te)&&(S.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${s(te)}">${s(te)}</option>`,S.value=te);try{ue=await fn(e,H?.activeRepositoryId)}catch{ue=[]}if(J!==Te)return;S.innerHTML=mn(ue,te),S.value=te;let Q=ue.find(he=>he.canonicalRef===te);if(x.textContent=Q?[Q.description,Q.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):te?"":"请选择要执行的工作流模板",!te){pe=[],$.classList.add("hidden"),$.innerHTML="";return}$.classList.remove("hidden"),$.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{pe=await gn(e,te)}catch{pe=[]}if(J!==Te)return;$.innerHTML=Ln(pe,xe,Re,"task")}catch{}},at=()=>{Rn(T,H,{adapterName:I.value,model:me||ie?.getValue()||""},{onSelectTier:(fe,Ie)=>{if(K=!0,G=!1,me=fe,Ie.isConfigured){if(H?.adapters?.some(Re=>Re.name.toLowerCase()===Ie.adapterName.toLowerCase())){let Re=H.adapters.find(J=>J.name.toLowerCase()===Ie.adapterName.toLowerCase()).name;I.value=Re}je(I.value,Ie.model)}else je(I.value,fe),M(`${fe.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);at()},onOpenTierConfig:n?()=>{n()}:void 0});let we=T.querySelector(".tier-shortcut-bar");if(we&&H){let fe=bt(H),Ie=H.config?.defaultModel||"pro",Re=document.createElement("button");Re.type="button",Re.className=`btn btn-xs${G?" btn-primary":""}`,Re.title=`跟随当前默认配置（${fe} / ${Ie}），默认配置变更时未开始工单会自动同步`,Re.textContent=G?"✓ 跟随默认":"跟随默认",Re.onclick=()=>{K=!0,G=!0,me=null,I.value=fe,je(fe,Ie)},we.appendChild(Re)}},Ae=()=>JSON.stringify({title:o.value,desc:u.value,priority:h.value,mode:c.value,workflowId:S.value,workflowInputs:c.value==="Workflow"?{...xe,..._t($)}:{},autoMerge:k.value,parent:N.value,adapter:I.value,model:ie?.getValue()||"",preset:P.value,walkthrough:O.checked,publish:ee.checked,deps:[...z].sort((we,fe)=>we-fe),tags:[...Z].sort((we,fe)=>we-fe),attIds:q.map(we=>we.id)}),zt=()=>a.classList.contains("hidden")?!1:se>0||Y.size>0?!0:Ae()!==re,Ne=()=>{F.classList.toggle("hidden",q.length>0||se>0);let we=se>0?`<span class="tag tag-wait">⏳ 正在上传 ${se} 个附件...</span>`:"";y.innerHTML=na(q,e)+we,is(y,q,e,{onRemovePending:async fe=>{q=q.filter(Ie=>Ie.id!==fe.id),Ne(),Y.has(fe.id)&&(Y.delete(fe.id),await e.deleteAttachment(fe.id).catch(()=>{}))}})},Ue=async we=>{if(we.length!==0){se+=we.length,Ne();try{let fe=await Es(we,e,{maxCount:50,currentCount:q.length});for(let Ie of fe)q.push(Ie),Y.add(Ie.id);fe.length>0&&M(`已添加 ${fe.length} 个附件`)}catch(fe){M(`上传附件失败：${fe.message}`)}finally{se=Math.max(0,se-we.length),Ne()}}};U.onclick=()=>{p.value="",p.click()},l.onclick=()=>{v.value="",v.click()},p.onchange=()=>{let we=p.files?Array.from(p.files):[];we.length>0&&Ue(we)},v.onchange=()=>{let we=v.files?Array.from(v.files):[];we.length>0&&Ue(we)},Hn(R,we=>{Ue(we)}),Hn(u,we=>{Ue(we)}),u.addEventListener("paste",we=>{let fe=os(we.clipboardData);fe.length>0&&(we.preventDefault(),Ue(fe))});let je=(we,fe)=>{if(!H)return;let Ie=H.modelsByAdapter?.[we]||[],Re=fe||Ie[0]?.modelId||"";ie?ie.setState({boardState:H,adapterName:we,value:Re}):ie=Nt(A,{transport:e,boardState:H,adapterName:we,value:Re,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{K=!0,G=!1,me=null,at()}}),at()},ot=()=>{if(!H)return;let we=an(H.snapshot.tags||[]);if(we.length===0){X.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}X.innerHTML=we.map(({tag:fe,depth:Ie})=>{let Re=Z.has(fe.id)?"checked":"",J=[fe.defaultModel?`模型:${fe.defaultModel}`:"",fe.defaultVerifyPreset?`验证:${fe.defaultVerifyPreset}`:"",fe.defaultWorkflowId?`工作流:${fe.defaultWorkflowId}`:"",fe.defaultRequireWalkthrough===!0?"需WT":fe.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Ie*14+4}px;">
          <input type="checkbox" value="${fe.id}" ${Re} />
          <span class="color-dot" style="background:${s(fe.color)};"></span>
          <span>${s(fe.name)}</span>
          ${J?`<span class="task-id">(${s(J)})</span>`:""}
        </label>
      `}).join(""),X.querySelectorAll('input[type="checkbox"]').forEach(fe=>{fe.onchange=()=>{let Ie=Number(fe.value);fe.checked?Z.add(Ie):Z.delete(Ie),!B&&H&&Ye(H.snapshot?.tags||[])}})},Ye=we=>{let fe=new Map(we.map(Q=>[Q.id,Q])),Ie=null,Re=null,J=null,ae=null,te=null;for(let Q of Z){let he=Q,Pe=new Set;for(;he&&!Pe.has(he);){Pe.add(he);let Ce=fe.get(he);if(!Ce)break;!Ie&&Ce.defaultModel&&(Ie=Ce.defaultModel),!Re&&Ce.defaultVerifyPreset&&(Re=Ce.defaultVerifyPreset),!ae&&Ce.defaultWorkflowId?(ae=Ce.defaultWorkflowId,Ce.defaultWorkflowInputs&&Object.keys(Ce.defaultWorkflowInputs).length>0&&(te={...Ce.defaultWorkflowInputs})):!te&&Ce.defaultWorkflowInputs&&Object.keys(Ce.defaultWorkflowInputs).length>0&&(te={...Ce.defaultWorkflowInputs}),J===null&&typeof Ce.defaultRequireWalkthrough=="boolean"&&(J=Ce.defaultRequireWalkthrough),he=Ce.parentId}}if(!K&&Ie){let Q=qn(Ie);if(Q&&H){G=!1,me=Q;let he=Ts(H,Q);if(he.isConfigured){let Pe=(H.adapters||[]).find(Ce=>Ce.name.toLowerCase()===he.adapterName.toLowerCase());Pe&&(I.value=Pe.name),je(I.value,he.model)}else je(I.value,Ie)}else G=!1,me=null,je(I.value,Ie)}else if(!K&&!Ie&&H){G=!0,me=null;let Q=bt(H);I.value=Q,je(Q,H.config?.defaultModel||"pro")}if(!le&&Re&&(P.value=Re),!ke){let Q=!!N.value;O.checked=Q?!1:J!==null?J:!!H?.config?.requireWalkthroughByDefault}!ge&&!ne&&(ae?(c.value="Workflow",xe=te?{...te}:{},ze(!0,ae)):c.value==="Workflow"&&(c.value="AutoImplement",S.value="",xe={},ze(!1,"")))},mt=()=>{if(!H)return;let we=H.snapshot?.tasks||[],fe=new Map((H.snapshot?.tags||[]).map(Q=>[Q.id,Q])),Ie=new Map(we.map(Q=>[Q.id,Q])),Re=b.value.trim().toLowerCase(),J=D.checked,ae=B?.id??-1;z.size===0?C.innerHTML='<span class="task-id">未选择前置工单</span>':(C.innerHTML=[...z].map(Q=>{let he=Ie.get(Q),Pe=he?`#${he.id} ${he.title}`:`#${Q}`;return`<span class="chip">#${Q} ${s(he?he.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${Q}" title="${s(Pe)}">×</button></span>`}).join(""),C.querySelectorAll("[data-remove-dep]").forEach(Q=>{Q.onclick=()=>{z.delete(Number(Q.dataset.removeDep)),mt()}}));let te=we.filter(Q=>!Q.isArchived&&Q.id!==ae&&Q.status!=="Cancelled").filter(Q=>J||Q.status!=="Done"||z.has(Q.id)).filter(Q=>{if(!Re)return!0;let he=Re.startsWith("#")?Re.slice(1):Re,Pe=(Q.tagIds||[]).map(Ce=>fe.get(Ce)?.name||"").join(" ").toLowerCase();return String(Q.id).includes(he)||Q.title.toLowerCase().includes(Re)||(Mt[Q.status]||Q.status).toLowerCase().includes(Re)||Pe.includes(Re)}).sort((Q,he)=>{let Pe=Q.status==="Done"?1:0,Ce=he.status==="Done"?1:0;return Pe!==Ce?Pe-Ce:he.id-Q.id});_.innerHTML=te.length>0?te.slice(0,80).map(Q=>{let he=z.has(Q.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${Q.id}" ${he} />
              <span class="status-badge st-${s(Q.status)}">${s(Mt[Q.status]||Q.status)}</span>
              <span class="task-key task-key-sm">#${Q.id}</span>
              <span class="picker-text">${s(Q.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',_.querySelectorAll('input[type="checkbox"]').forEach(Q=>{Q.onchange=()=>{let he=Number(Q.value);Q.checked?z.add(he):z.delete(he),mt()}})};I.onchange=()=>{K=!0,G=!1,me=null;let we=I.value,fe=ie?.getValue()||"",Ie=H?.modelsByAdapter?.[we]||[],Re=Ie.some(J=>J.modelId.toLowerCase()===fe.toLowerCase());je(we,Re?fe:Ie[0]?.modelId||fe)},P.onchange=()=>{le=!0},c.onchange=()=>{ge=!0,ze(!0)},S.onchange=()=>{ne=!0,xe={},ze(!1,S.value)},N.onchange=()=>{!B&&H&&Ye(H.snapshot?.tags||[])},b.oninput=mt,D.onchange=mt;let dt=(we,fe,Ie,Re,J,ae)=>{H=we,I.innerHTML=(we.adapters||[]).map(he=>`<option value="${s(he.name)}">${s(he.displayName||he.name)} (${he.isAvailable?"就绪":"未连"})</option>`).join(""),I.value=Re;let te=[...new Set(["default",...we.config?.verifyPresets||[],"skip"])];P.innerHTML=te.map(he=>`<option value="${s(he)}">${he==="default"?"默认验证":he==="skip"?"跳过验证":s(he)}</option>`).join(""),P.value=te.includes(ae)?ae:"default";let Q=(we.snapshot?.tasks||[]).filter(he=>!he.isArchived&&he.id!==fe&&he.status!=="Cancelled");N.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...Q.map(he=>`<option value="${he.id}">#${he.id} [${s(Mt[he.status]||he.status)}] ${s(he.title)}</option>`)].join(""),N.value=Ie?String(Ie):"",je(Re,J),b.value="",D.checked=!1,ot(),mt()},Ge=(we,fe=null,Ie)=>{B=null,K=!1,le=!1,ke=!1,ge=!1,ne=!1,G=!0,me=null,z=new Set,Z=new Set,q=[],Y=new Set,se=0,pe=[],xe={},r.textContent=fe?`派发子工单（父工单 #${fe}）`:"新建工单",L.textContent="创建工单",j.classList.remove("hidden"),i.reset(),h.value="50",c.value="AutoImplement",c.disabled=!1,S.disabled=!1,S.innerHTML='<option value="">— 请选择工作流模板 —</option>',S.value="",k.value=we.config.autoMergeByDefault?"true":"false",O.checked=fe?!1:!!we.config.requireWalkthroughByDefault,ee.checked=!0,dt(we,null,fe,bt(we),we.config.defaultModel||"pro","default"),ze(!1,""),Ne(),Ie?.title&&(o.value=Ie.title),Ie?.description&&(u.value=Ie.description),re=Ae(),Ve("taskModal",{focusSelector:"#inTitle"})},wt=(we,fe,Ie)=>{if(B=fe,K=!1,le=!0,ke=!0,ge=!0,ne=!!fe.workflowId,pe=[],xe=fe.workflowInputs?{...fe.workflowInputs}:{},G=fe.modelSource==="default",me=fe.modelSource?.startsWith("tier:")?qn(fe.modelSource.slice(5)):null,z=new Set(fe.dependencyIds||[]),Z=new Set(fe.tagIds||[]),q=Ie?[...Ie]:[],Y=new Set,se=0,r.textContent=`编辑工单 #${fe.id} · r${fe.revision??1}`,L.textContent="保存修改",j.classList.add("hidden"),o.value=fe.title,u.value=fe.description,h.value=String(fe.priority),!Array.from(c.options).some(ae=>ae.value===fe.executionMode)&&fe.executionMode){let ae=document.createElement("option");ae.value=fe.executionMode,ae.textContent=fe.executionMode,ae.hidden=!0,c.appendChild(ae)}c.value=fe.executionMode||"AutoImplement";let J=fe.workflowId||"";if(S.innerHTML=J?`<option value="">— 请选择工作流模板 —</option><option value="${s(J)}">${s(J)}</option>`:'<option value="">— 请选择工作流模板 —</option>',S.value=J,k.value=fe.autoMerge?"true":"false",O.checked=!!fe.requireWalkthrough,dt(we,fe.id,fe.parentTaskId??null,fe.adapterName,fe.model,fe.verifyPreset),ze(!0,J),Ne(),re=Ae(),Ve("taskModal",{focusSelector:"#inTitle"}),!Ie){let ae=fe.id;e.getTask(ae).then(te=>{if(B?.id===ae&&te?.detail?.attachments){let Q=q.filter(he=>Y.has(he.id));q=[...te.detail.attachments,...Q],Ne(),re=Ae()}}).catch(()=>{})}},ln=()=>{let we=[...Y];Y.clear();for(let fe of we)e.deleteAttachment(fe).catch(()=>{})},pt=()=>{ln(),ie?.destroy(),ie=null,We("taskModal"),B=null,q=[]};return Je({id:"taskModal",onClose:pt,hasUnsavedChanges:zt,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=pt,document.getElementById("cancelTaskModalBtn").onclick=pt,i.addEventListener("submit",we=>{we.preventDefault(),(async()=>{try{let fe=I.value,Ie=ie?.getValue()||"",Re=c.value==="Manual",J=!!ie?.isCustomValue(),ae=!!ie?.shouldSaveCustom();if(!Re&&!Ie){M("请选择或输入有效的模型 ID");return}if(!Re&&J&&ae&&await e.saveModel(fe,Ie,Ie,"开单时保存的自定义模型"),se>0){M("请等待附件上传完成后再提交");return}let te=N.value,Q=te?Number(te):void 0,he=q.map(nt=>nt.id),Pe=Se();if(c.value==="Workflow"&&!S.value&&!Pe){M("选择工作流编排模式时必须指定工作流模板");return}let Ce;if(!Pe&&c.value==="Workflow"&&S.value){let nt={...xe,..._t($)};for(let $e of pe)if($e.required&&!(nt[$e.name]??"").trim()){M(`请填写工作流必填参数：${$e.name}`);return}Ce=An(nt)}let qe={title:o.value.trim(),description:u.value.trim(),priority:Number(h.value),executionMode:c.value,autoMerge:k.value==="true",requireWalkthrough:O.checked,verifyPreset:P.value,dependencyIds:[...z],tagIds:[...Z],attachmentIds:he};if(B)Pe||ye()?delete qe.executionMode:c.value==="Workflow"&&S.value?(qe.workflowId=S.value,Ce?qe.workflowInputs=Ce:B.workflowInputs&&Object.keys(B.workflowInputs).length>0&&(qe.clearWorkflowInputs=!0)):(B.workflowId&&(qe.clearWorkflowId=!0),B.workflowInputs&&Object.keys(B.workflowInputs).length>0&&(qe.clearWorkflowInputs=!0)),K&&(G?qe.useDefaultModel=!0:me?(qe.adapterName="auto",qe.model=me):(qe.adapterName=fe,qe.model=Ie)),Q?qe.parentTaskId=Q:qe.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(B.status)||B.executionMode==="Manual"&&B.status==="Waiting"&&B.waitKind==="HumanAction"||delete qe.dependencyIds,typeof B.revision=="number"&&B.revision>0&&(qe.expectedRevision=B.revision),await e.updateTask(B.id,qe),Y.clear(),M(`工单 #${B.id} 已保存修改`);else{G||(me?(qe.adapterName="auto",qe.model=me):K&&(qe.adapterName=fe,qe.model=Ie)),Q&&(qe.parentTaskId=Q),c.value==="Workflow"&&S.value&&(qe.workflowId=S.value,Ce&&(qe.workflowInputs=Ce)),qe.publishImmediately=ee.checked;let nt=await e.createTask(qe);Y.clear(),M(`已创建工单 #${nt.id}`)}pt(),await t()}catch(fe){await hn(fe,{actionLabel:B?`保存工单 #${B.id}`:"保存工单",onRefresh:async()=>{pt(),await t()}})||M(`操作失败：${fe.message}`)}})()}),{openCreate:Ge,openEdit:wt,refresh:we=>{H=we,a.classList.contains("hidden")||(ie?.setState({boardState:we}),at())},close:pt}}function Ci(e,t){let n=document.getElementById("testProfilerBody"),a=document.getElementById("profTabRadarBtn"),r=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),o=document.getElementById("profRefreshBtn"),u=document.getElementById("closeTestProfilerBtn"),h="radar",c=null,d=null,g=null,f="",m="",E=!1,W="Tools/Testing/SmartTest.json",S=!1,x=()=>{a.classList.toggle("active",h==="radar"),r.classList.toggle("active",h==="slow"),i.classList.toggle("active",h==="smart")},$=()=>{if(x(),S&&!c&&h!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}h==="radar"?k():h==="slow"?N():T()},k=()=>{if(!c){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let j=c.latestProfile,ee=c.activeDiagnostics||[],X=c.recentRuns||[],b=(c.flakyTests||[]).filter(F=>F.flakyTransitions>0).length,D=j?`${Number(j.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(j.parallelismEfficiencyRatio??0)*100)}%)`:"-",C=j?ct(j.wallDurationMs):"-",_=j?`${j.totalCases} 项（${j.failedCases} 失败）`:"暂无明细",L=ee.length>0?ee.map(F=>`
            <div class="prof-diag-card ${F.severity==="Error"?"prof-diag-err":F.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${s(F.code)}</span>
                <strong>${s(F.title)}</strong>
              </div>
              <div class="prof-diag-msg">${s(F.message)}</div>
              ${F.suggestion?`<div class="prof-diag-sug">💡 ${s(F.suggestion)}</div>`:""}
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
              ${U.map(F=>`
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
      `:"",p=Math.max(1,...X.map(F=>F.wallDurationMs)),v=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${X.length} 次）</span></div>
        <div class="prof-trend-list">
          ${X.slice().reverse().map(F=>{let y=Math.max(4,Math.round(F.wallDurationMs/p*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${F.taskId} · ${s(F.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${F.failedCases>0?"is-fail":""}" style="width:${y}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${s(ct(F.wallDurationMs))} · ${Number(F.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${s(C)}</div>
          <div class="prof-kpi-sub">${s(_)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${s(D)}</div>
          <div class="prof-kpi-sub">${j?`配额 ${j.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${ee.length}</div>
          <div class="prof-kpi-sub">${c.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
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
      ${l}
      ${v}
    `;let R=document.getElementById("profCreateOptTaskBtn");R&&(R.onclick=()=>{let F=[];if(ee.length>0){F.push("## 检测到的测试瓶颈告警");for(let y of ee)F.push(`- [${y.code}] ${y.title}: ${y.message}${y.suggestion?`（建议：${y.suggestion}）`:""}`);F.push("")}if((c?.slowestSuites||[]).length>0){F.push("## Top 慢测试套件/类");for(let y of(c?.slowestSuites||[]).slice(0,8))F.push(`- ${y.suiteKey}: 中位 ${(y.medianDurationMs/1e3).toFixed(1)}s（占比 ${y.sharePercent}% / ${y.caseCount} 用例）`)}O(),t("优化高耗时测试套件与并行分片效率",F.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},N=()=>{let j=c?.slowestSuites||[],ee=c?.latestProfile?.topSlowCases||[],X=c?.flakyTests||[],b=j.length>0?`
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
              ${j.map(_=>{let L=_.deltaVsBaselineMs?`${_.deltaVsBaselineMs>0?"+":""}${ct(_.deltaVsBaselineMs)}`:"-",U=(_.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${s(_.suiteKey)}</td>
                    <td>${s(ct(_.medianDurationMs))}</td>
                    <td>${s(ct(_.latestDurationMs))}</td>
                    <td ${U}>${s(L)}</td>
                    <td>${_.caseCount}</td>
                    <td>${Number(_.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',D=ee.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${ee.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${ee.map(_=>`
                <tr>
                  <td class="mono">${s(_.suiteKey)}</td>
                  <td class="mono">${s(_.caseName)}</td>
                  <td>${s(ct(_.durationMs))}</td>
                  <td>${s(_.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",C=X.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${X.map(_=>`
                <tr>
                  <td class="mono">${s(`${_.suiteKey}.${_.caseName}`)}</td>
                  <td><strong style="color:${_.flakyTransitions>0?"var(--warn)":"inherit"};">${_.flakyTransitions}</strong></td>
                  <td>${_.passCount} / ${_.failCount}</td>
                  <td class="text-muted">${s(_.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${b}
      ${D}
      ${C}
    `},T=()=>{let j=d?.configHealth||c?.configHealth,ee=j?`${j.status}${j.hotReloaded?" · 已热重载":""}`:"未检测",X=d?.previewSteps||[],b=(g?.projectGraph?.length?g.projectGraph:d?.projectGraph)||[],D=g?JSON.stringify(g.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${s(ee)}</strong>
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${s(m)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${E?"checked":""} />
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

      ${b.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${b.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${b.slice(0,20).map(v=>{let R=Array.isArray(v.coveredTestIds)?v.coveredTestIds:[];return`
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

      ${g?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${s(g.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${s(W)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(g.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(g.notes||[]).map(s).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${s(D)}</pre>
      `:""}
    `;let C=document.getElementById("profPresetSelect");C.value=f,C.onchange=()=>{f=C.value};let _=document.getElementById("profChangedPathsInput");_.onchange=()=>{m=_.value};let L=document.getElementById("profForceFullCb");L.onchange=()=>{E=L.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{A()},document.getElementById("profGenerateDraftBtn").onclick=()=>{P(!1)};let U=document.getElementById("profWritePathInput");U&&(U.onchange=()=>{W=U.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&D&&(l.onclick=()=>{gt(D,"已复制推荐 SmartTest JSON")});let p=document.getElementById("profWriteDraftBtn");p&&(p.onclick=()=>{(async()=>{let v=(U?.value||W).trim()||"Tools/Testing/SmartTest.json";await Qe(`确定将自动生成的推荐分片配置写入仓库文件 ${v} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await P(!0,v)})()})},I=async()=>{S=!0;try{$(),c=await e.getTestProfiler(15,15)}catch(j){M(`加载测试性能画像失败：${j.message}`)}finally{S=!1;try{$()}catch(j){M(`渲染测试性能画像失败：${j.message}`)}}},A=async()=>{try{let j=m.split(/[,;\n]/).map(ee=>ee.trim()).filter(Boolean);d=await e.previewSmartTest({preset:f||void 0,changedPaths:j.length>0?j:void 0,forceFull:E}),$()}catch(j){M(`预览智能分片失败：${j.message}`)}},P=async(j,ee)=>{try{g=await e.generateSmartTest({preset:f||void 0,writeFile:j,outputPath:ee||W}),j?(M(g.writtenFilePath?`已写入 ${g.writtenFilePath}`:"已写入推荐配置文件"),await A()):$()}catch(X){M(`生成推荐分片配置失败：${X.message}`)}},O=()=>{We("testProfilerModal")};return Je({id:"testProfilerModal",onClose:O}),u.onclick=O,o.onclick=()=>{h==="smart"?A():I()},a.onclick=()=>{h="radar",$()},r.onclick=()=>{h="slow",$()},i.onclick=()=>{h="smart",$(),d||A()},{open:async()=>{h="radar",Ve("testProfilerModal"),await I()},reset:()=>{c=null,d=null,g=null},close:O}}var Ri="agentboard.theme",Ga=new Set,Wn=Cl(),Li=null,Ai=!1;function Cl(){try{let e=window.localStorage.getItem(Ri);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Ll(e){try{window.localStorage.setItem(Ri,e)}catch{}}function Hi(){return Wn}function Qa(){return Wn==="light"||Wn==="dark"?Wn:Li||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Ja(){let e=Qa(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Wn,t.style.colorScheme=e;for(let n of Ga)n(e,Wn);return e}function Di(){if(!Ai&&(Ai=!0,Ja(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Wn==="system"&&Ja()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Wi(e){return Wn=e,Ll(e),Ja()}function Fi(e){return Ga.add(e),()=>Ga.delete(e)}function Ya(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}var Al=new Set(["Draft","Blocked","Queued"]),Rl=new Set(["Planning","Running","Waiting","MergeQueued"]),Hl=new Set(["Done","Cancelled"]),Ni=8,Ht=null;function gs(e){Ht&&Ht.container===e&&(e.removeEventListener("scroll",Ht.onScroll),e.removeEventListener("click",Ht.onClick),e.removeEventListener("keydown",Ht.onKeyDown),Ht.resizeObserver&&Ht.resizeObserver.disconnect(),Ht.scrollRafId!==null&&window.cancelAnimationFrame(Ht.scrollRafId),Ht.measureRafId!==null&&window.cancelAnimationFrame(Ht.measureRafId),Ht=null),delete e.dataset.vboardMounted}function _i(e,t){let n=Ht;if(!n||n.container!==e)return;let a=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(a<0)return;let r=Math.max(0,(n.offsets[a]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function Za(e,t){let n=Ht;if(!n||n.container!==e)return!1;let a=n.items.findIndex(u=>u.kind==="task-row"&&u.task.id===t);if(a<0)return!1;let r=n.offsets[a]??0,i=e.clientHeight||window.innerHeight||640,o=Math.max(0,r-Math.round(i*.25));return e.scrollTo({top:o,behavior:"smooth"}),_s(n,!1),!0}function Vi(e,t,n,a){let{snapshot:r,mergeQueue:i}=t,o=Array.isArray(r?.tasks)?r.tasks:[],u=Array.isArray(r?.tags)?r.tags:[],h=new Map(u.map(p=>[p.id,p])),c=new Map;for(let p of r?.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let v=c.get(p.lastTaskId)||[];v.push(p),c.set(p.lastTaskId,v)}let d=new Set(r?.staleSessionTaskIds||[]),g=r?.sessionActivities||{},f=r?.unreadMessageCounts||{},m=_l(o,r?.subtaskProgressByTaskId),E=Lo(t.testQueue),W=Ao(i),S=i?.active??null,x=new Map(o.map(p=>[p.id,p])),$=r?.statusEnteredAtUtcByTaskId||{},k={boardState:t,taskById:x,tagById:h,blockingSchedulesByTaskId:c,staleSet:d,sessionActivities:g,unreadCounts:f,subtaskProgressMap:m,testRunByTaskMap:E,mergeEntryByTaskMap:W,activeMerge:S,statusEnteredAtByTask:$,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},N=p=>!p.isArchived&&(p.status==="Failed"||p.status==="PlanReady"||p.status==="Waiting"&&(p.waitKind==="WorkflowApproval"||p.waitKind==="HumanAction")),T=o.filter(N).sort((p,v)=>{let R=Oi(p,$),F=Oi(v,$);return R-F||p.id-v.id}),I=o.filter(p=>!p.isArchived&&!N(p)),A=Ui(I),P=ji(A),O=I.filter(p=>Al.has(p.status)).length,j=I.filter(p=>Rl.has(p.status)).length,ee=I.filter(p=>Hl.has(p.status)).length,X=I.filter(p=>p.status==="Done").map(p=>p.id),b=o.filter(p=>!!p.isArchived),D=n.archivedSectionExpanded?b.length:r.archivedTaskCount??b.length,C=n.archivedSectionExpanded?Ui(b,"desc"):[],_=ji(C),L=Dl(e,k,a),U=e.clientWidth||window.innerWidth||1024;L.lastContainerWidth>0&&Math.abs(U-L.lastContainerWidth)>12&&L.measuredHeights.clear(),L.lastContainerWidth=U,L.ctx=k,L.callbacks=a,L.mainParentIds=P,L.archivedParentIds=_,L.doneIds=X,L.sectionTaskIds={attention:T.map(p=>p.id),main:I.map(p=>p.id),archived:n.archivedSectionExpanded?b.map(p=>p.id):[]};let l=Wl({attentionTasks:T,mainTasksCount:I.length,mainForest:A,mainParentIds:P,notStartedCount:O,inProgressCount:j,completedCount:ee,doneIds:X,archivedCountDisplay:D,archivedForest:C,archivedParentIds:_,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:L.sectionTaskIds,containerWidth:U});L.orderedVisibleTaskIds=l.filter(p=>p.kind==="task-row").map(p=>p.task.id),L.items=l,eo(L),_s(L,!0)}function Dl(e,t,n){if(Ht&&Ht.container===e&&e.dataset.vboardMounted==="1")return Ht;gs(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let a=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),i={container:e,spacerEl:a,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,_s(i,!1)}))},onClick:o=>Ol(o,i),onKeyDown:o=>Ul(o,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let o=e.clientWidth||0;o>0&&Math.abs(o-i.lastContainerWidth)>12?(i.lastContainerWidth=o,i.measuredHeights.clear(),eo(i),_s(i,!0)):_s(i,!1)}),i.resizeObserver.observe(e)),Ht=i,i}function Wl(e){let t=[],{attentionTasks:n,mainTasksCount:a,mainForest:r,mainParentIds:i,notStartedCount:o,inProgressCount:u,completedCount:h,doneIds:c,archivedCountDisplay:d,archivedForest:g,archivedParentIds:f,archivedExpanded:m,collapsedTaskIds:E,selectedTaskIds:W,sectionTaskIds:S,containerWidth:x}=e,$=I=>{let A=S[I]||[];if(A.length===0)return"";let P=A.filter(ee=>W.has(ee)).length,O=P>0&&P===A.length,j=P>0&&P<A.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${I}" title="${O?"取消全选本分区工单":`全选本分区全部 ${A.length} 条工单`}">
        <input type="checkbox" class="section-select-check${j?" is-partial":""}" data-section-select="${I}" ${O?"checked":""} />
      </label>
    `},k=n.filter(I=>I.status==="Failed").length,N=n.filter(I=>I.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${k>0?`<span class="tag tag-err">需介入 ${k}</span>`:""}
          ${N>0?`<span class="tag tag-warn">待审核 ${N}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${ve("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((I,A)=>{t.push({kind:"task-row",key:`task:att:${I.id}`,section:"attention",task:I,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:A===n.length-1,estimatedHeight:Xa(I,x)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${$("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${a}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${o}</span>
            <span class="tag tag-plan">进行中 ${u}</span>
            <span class="tag tag-ok">已完成 ${h}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${i.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${ve("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${ve("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${c.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${ve("archive",13)}<span>归档已完成 (${c.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let T=qi(r,E);if(T.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):T.forEach((I,A)=>{t.push({kind:"task-row",key:`task:main:${I.node.task.id}`,section:"main",task:I.node.task,depth:I.depth,hasChildren:I.hasChildren,isExpanded:I.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:I.node.parentInSameSection,isLastInSection:A===T.length-1,estimatedHeight:Xa(I.node.task,x)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:m?48:44,isSolo:!m,hasItems:m&&g.length>0,isCollapsed:!m,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${m?"true":"false"}">
        <div class="board-section-title-group">
          ${m?$("archived"):""}
          <span class="section-collapse-caret">${ve(m?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${d}</span>
          <span class="text-faint">${m?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${m&&f.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${ve("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${ve("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),m){let I=qi(g,E);I.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):I.forEach((A,P)=>{t.push({kind:"task-row",key:`task:arch:${A.node.task.id}`,section:"archived",task:A.node.task,depth:A.depth,hasChildren:A.hasChildren,isExpanded:A.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:A.node.parentInSameSection,isLastInSection:P===I.length-1,estimatedHeight:Xa(A.node.task,x)})})}return t}function Xa(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function eo(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let a=e.items[n],r=e.measuredHeights.get(a.key)??a.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function Fl(e,t,n){if(n<=0)return 0;let a=0,r=n-1;for(;a<r;){let i=a+r+1>>1;e[i]<=t?a=i:r=i-1}return a}function _s(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let a=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=a+r,o=Fl(e.offsets,a,n),u=o;for(;u<n-1&&e.offsets[u+1]<i;)u++;let h=Math.max(0,o-Ni),c=Math.min(n-1,u+Ni);if(!t&&h===e.lastRenderStart&&c===e.lastRenderEnd)return;e.lastRenderStart=h,e.lastRenderEnd=c;let d=[];for(let f=h;f<=c;f++)d.push(ql(e.items[f],e.ctx));let g=e.offsets[h]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(g)}px, 0)`,e.windowEl.innerHTML=d.join(""),Kn(),Nl(e,h)}function Nl(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let a=e.offsets[t]??0,r=!1;for(let u=0;u<n.length;u++){let h=n[u],c=h.dataset.vkey;if(!c)continue;let d=h.offsetHeight;if(d>0){let g=e.measuredHeights.get(c);(g===void 0||Math.abs(g-d)>=1)&&(e.measuredHeights.set(c,d),r=!0)}}if(!r)return;eo(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let o=i-a;e.container.scrollTop>0&&Math.abs(o)>=1&&Math.abs(o)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+o))})}function ql(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${s(e.key)}"></div>`;if(e.kind==="section-head"){let u=`vsec-${e.section}`,h=e.isSolo?"is-last-in-section":"",c=e.hasItems?"is-has-items":"is-empty",d=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${u} ${c} ${d} ${h}" data-vkey="${s(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let u=`vsec-${e.section}`,h=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${u} ${h}" data-vkey="${s(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),a="";for(let u=0;u<n;u++)a+='<span class="vtree-guide" aria-hidden="true"></span>';let r=jl(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,o=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${o}" data-vkey="${s(e.key)}">
      <div class="vtree-indent-row">
        ${a}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function Ol(e,t){let n=e.target;if(!n)return;let a=n.closest("[data-section-select]");if(a){e.stopPropagation();let S=a.dataset.sectionSelect,x=t.sectionTaskIds[S]||[];t.callbacks.onToggleSectionSelection(x,a.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let u=n.closest(".card-open-folder-btn");if(u){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(u.dataset.taskId));return}let h=n.closest("[data-toggle-tree]");if(h){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(h.dataset.toggleTree));return}let c=n.closest(".card-force-wake");if(c){e.stopPropagation(),t.callbacks.onForceWake(Number(c.dataset.taskId));return}let d=n.closest(".card-archive-btn");if(d){e.stopPropagation(),t.callbacks.onArchiveTask(Number(d.dataset.taskId),d.dataset.nextArchived==="true");return}let g=n.closest(".card-approve-btn");if(g){e.stopPropagation(),t.callbacks.onApprovePlan(Number(g.dataset.taskId));return}let f=n.closest(".card-complete-manual-btn");if(f){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(f.dataset.taskId));return}let m=n.closest(".card-retry-btn");if(m){e.stopPropagation(),t.callbacks.onRetryTask(Number(m.dataset.taskId));return}let E=n.closest(".card-start-now-btn");if(E){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(E.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let S=[...t.doneIds];if(S.length===0)return;(async()=>await Qe(`确定将当前看板中全部 ${S.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(S))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let W=n.closest(".task-row-card");if(W&&W.dataset.taskId){let S=Number(W.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(S,!t.ctx.selectedTaskIds.has(S),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(S)}}function Ul(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function qi(e,t){let n=[],a=(r,i)=>{for(let o of r){let u=o.children.length>0,h=!t.has(o.task.id);n.push({node:o,depth:i,hasChildren:u,isExpanded:h}),u&&h&&a(o.children,i+1)}};return a(e,0),n}function Oi(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,a=new Date(n).getTime();return Number.isFinite(a)?a:0}function Ui(e,t="asc"){let n=new Map(e.map(d=>[d.id,d])),a=new Map,r=[];for(let d of e)if(d.parentTaskId&&n.has(d.parentTaskId)&&d.parentTaskId!==d.id){let g=a.get(d.parentTaskId)||[];g.push(d),a.set(d.parentTaskId,g)}else r.push(d);let i=t==="desc"?(d,g)=>g.id-d.id:(d,g)=>d.id-g.id;r.sort(i);for(let d of a.values())d.sort((g,f)=>g.id-f.id);let o=new Set,u=(d,g)=>{o.add(d.id);let f=a.get(d.id)||[],m=[];for(let E of f)o.has(E.id)||m.push(u(E,!0));return{task:d,children:m,parentInSameSection:g}},h=r.map(d=>u(d,!1)),c=e.filter(d=>!o.has(d.id)).sort(i);for(let d of c)o.has(d.id)||h.push(u(d,!1));return h}function ji(e){let t=[],n=a=>{for(let r of a)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function jl(e,t,n){let a=t.blockingSchedulesByTaskId.get(e.id)||[],r=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",o=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),u=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",h=e.status==="Waiting"&&e.waitKind==="UserPaused",c=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],d=t.sessionActivities[String(e.id)],g=o&&(c==="WaitingVerify"||d?.kind==="WaitingTest"),f=o&&(c==="WaitingMerge"||d?.kind==="WaitingMerge"),m=o&&(u||g||f||c==="WaitingApproval"||c==="WaitingVerify"||c==="WaitingMerge"||d?.kind==="WaitingTest"||d?.kind==="WaitingMerge"||d?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),E=m||h||r?!1:t.staleSet.has(e.id),W=(m||h||r)&&d&&(d.kind==="SuspectedStale"||d.kind==="SessionNotFound")?void 0:d,S=t.unreadCounts[String(e.id)]||0,x=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,$=t.boardState.snapshot.mergeLockTaskId===e.id,k=t.testRunByTaskMap.get(e.id),N=h?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,T=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||u||i?"task-key-warn":"",I=a.length>0?"card-schedule-warn":"",A=e.isArchived?"card-is-archived":"",P=t.selectedTaskIds.has(e.id),O=P?"card-is-selected":"",j="";n.isTreeSection&&(n.hasChildren?j=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${ve(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:j='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let ee="";if(e.status==="Failed"&&e.lastError){let U=Qs(e.lastError);U?.isTransientNetwork?ee=`<div class="row-excerpt row-excerpt-warn" title="${s(U.hint)}">🌐 ${s(U.label)}（代码无异常）：${s(e.lastError)}</div>`:ee=`<div class="row-excerpt row-excerpt-err" title="${s(e.lastError)}">${U?`[${s(U.label)}] `:""}${s(e.lastError)}</div>`}else if(e.status==="PlanReady"&&e.planSummary)ee=`<div class="row-excerpt row-excerpt-warn" title="${s(e.planSummary)}">${s(e.planSummary)}</div>`;else if(i&&e.description){let U=e.description.split(/\r?\n/).map(l=>l.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);U&&(ee=`<div class="row-excerpt row-excerpt-warn" title="${s(U)}">${s(U)}</div>`)}let X=[];if(n.showEnteredWait){let U=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,l=Math.max(0,(Date.now()-new Date(U).getTime())/1e3);X.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${ve("clock",12)}
        <span data-live-since="${s(U)}" data-live-prefix="已等待 ">已等待 ${s(ft(l))}</span>
      </span>
    `)}if(e.status==="Waiting")if(h){let U=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";X.push(`
        <span class="telemetry-pill is-paused" title="${s(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${ve("moon",12)}
          <span>💤 已休眠 · ${s(U)}</span>
        </span>
      `)}else if(u)X.push(`
        <span class="telemetry-pill is-warn" title="${s(e.waitReason||"工作流挂起等待人工审批")}">
          ${ve("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)X.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${ve("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let U=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(l=>`#${l}`).join(","):"信箱";X.push(`
        <span class="telemetry-pill is-wait" title="${s(e.waitReason||"协作挂起等待")}">
          ${ve("clock",12)}
          <span>等 ${s(U)} · ${s(ea(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let b=aa(t.subtaskProgressMap.get(e.id),"row");if(b&&X.push(b),e.status==="MergeQueued"){let U=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,l=t.mergeEntryByTaskMap.get(e.id),p=oa(U,l,k);p&&X.push(`<div class="row-progress-slot">${p}</div>`)}else{let U=Ps(k,e.status,!0);U&&X.push(`<div class="row-progress-slot">${U}</div>`)}let D=zl(W,E);D&&X.push(D);let C=[];e.parentTaskId&&!n.parentInSameSection&&C.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${ve("arrow-up",10)}#${e.parentTaskId}</span>`),S>0&&C.push(`<span class="tag tag-msg">${ve("mail",11)}<span>${S}</span></span>`),x>0&&C.push(`<span class="tag" title="含 ${x} 个附件">${ve("paperclip",11)}<span>${x}</span></span>`),e.requireWalkthrough?C.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${s(e.walkthroughDocPath)}">${ve("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${ve("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&C.push(`<span class="tag" title="Walkthrough：${s(e.walkthroughDocPath)}">${ve("file-text",11)}<span>WT</span></span>`),$&&C.push(`<span class="tag tag-warn">${ve("lock",11)}<span>合并锁</span></span>`);for(let U of a)C.push(`<span class="tag tag-err" title="${s(U.overlapWarningMessage||"")}">${ve("alert",11)}<span>阻塞:${s(U.name)}</span></span>`);if(r&&C.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&C.push('<span class="tag tag-plan">仅Plan</span>'),o){let U=pn(e.workflowId)||"Workflow";C.push(`<span class="tag tag-wf" title="工作流：${s(e.workflowId||"Workflow")}${e.workflowRunId?` (${s(e.workflowRunId)})`:""}">WF:${s(U)}</span>`),g?C.push('<span class="tag tag-plan">Verify步骤</span>'):f?C.push('<span class="tag tag-plan">Merge步骤</span>'):!u&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&C.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&C.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(U=>`#${U}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?C.push(`<span class="tag tag-hash">${s(un(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&C.push(`<span class="tag tag-branch">分支@${s(un(e.deliveredBranchHash))}</span>`);let _=(e.tagIds||[]).map(U=>t.tagById.get(U)).filter(U=>!!U);for(let U of _.slice(0,2))C.push(`<span class="tag tag-custom" style="border-color:${s(U.color)};color:${s(U.color)};">${s(U.name)}</span>`);_.length>2&&C.push(`<span class="tag">+${_.length-2}</span>`);let L=[];return L.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${ve("folder",12)}</button>`),!e.isArchived&&Vl(e,t)&&L.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${ve("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&L.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${ve("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&L.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${ve("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&L.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${ve("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&L.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${ve("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&L.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${ve("archive",12)}<span>归档</span></button>`),e.isArchived&&L.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${ve("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${N} ${I} ${A} ${O}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${P?"checked":""} />
        </label>
        ${j}
        <span class="task-key ${T}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${s(h?"UserPaused":i?"HumanAction":e.status)}">${s(Ys(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${s(e.title)}">${s(e.title)}</div>
          ${ee}
        </div>
      </div>
      <div class="row-center">
        ${X.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${C.join("")}</div>
        <span class="row-model-hint" title="${r?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${s(e.model)}`}">P${e.priority} · ${r?"人工参与":s(e.model)}</span>
        ${L.length>0?`<div class="row-actions">${L.join("")}</div>`:""}
      </div>
    </article>
  `}function _l(e,t){let n=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let a=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=a.get(r.parentTaskId)||[];i.push(r),a.set(r.parentTaskId,i)}for(let[r,i]of a.entries()){let o=sa(i);o&&n.set(r,o)}return n}function Vl(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let a of n){let r=t.taskById.get(a);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function zl(e,t){let n=e?.detail?` title="${s(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${ve("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${ve("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${ve("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${ve("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let a=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${ve("bot",11)}<span>子代理${a}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${ve("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${ve("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${ve("alert",11)}<span>疑卡住</span></span>`:""}}var to=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],no=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],so=80,Qn=new Set,Qt="full",zi="",Ki=0,Gi=0,yt=0,Dt=0,ao=0,Vs=null;function zs(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Kl(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(r=>`<span class="badge badge-muted" title="输入 ${(r.inputTokens??0).toLocaleString()} / 输出 ${(r.outputTokens??0).toLocaleString()} / 缓存 ${(r.cachedTokens??0).toLocaleString()}">${s(r.key)}: ${zs(r.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(r=>`<span class="badge badge-info">${s(r.key)} (${r.entryCount})</span>`).join(" "),a=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${zs(e.totalTokens)}</strong> <span class="text-faint">(入 ${zs(e.totalInputTokens)} / 出 ${zs(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${zs(e.totalCachedTokens)}`:""})</span></span>
        ${a}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Gl=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Jl(e,t,n){let a=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),i=a/r,o=no[no.length-1];for(let d of no)if(d>=i){o=d;break}let u=a>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),h=Math.ceil(e/o)*o,c=[];for(let d=h;d<=t;d+=o){let g=(d-e)/a*100;g>=0&&g<=100&&c.push({ms:d,pct:g,label:Zs(d,u)})}return(c.length===0||c[0].pct>14)&&c.unshift({ms:e,pct:0,label:Zs(e,u)}),c[c.length-1].pct<86&&c.push({ms:t,pct:100,label:Zs(t,u)}),c}function Ji(e,t,n,a){Vs&&(Vs.disconnect(),Vs=null),e.className="timeline-page";let r=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],o=new Map(r.map(Y=>[Y.id,Y])),u=new Date(t.windowStartUtc).getTime(),h=Math.max(u+6e4,new Date(t.windowEndUtc).getTime()),c=`${a.rangePreset}|${a.includeArchived}`;zi!==c||Dt<=yt||yt<u-12e4||Dt>h+3e5?(zi=c,yt=u,Dt=h):Math.abs(Dt-Gi)<9e4&&Math.abs(yt-Ki)<9e4?(yt=u,Dt=h):(yt=Math.max(u,Math.min(yt,h-6e4)),Dt=Math.min(h,Math.max(yt+6e4,Dt))),Ki=u,Gi=h;let d=t.excludedArchivedTaskCount??0,g=Gl.map(Y=>`
    <button type="button" class="view-btn ${a.rangePreset===Y.key?"active":""}" data-tl-range="${Y.key}">${Y.label}</button>
  `).join(""),f=a.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${d>0?` (${d})`:""}</button>`,m=to.map(Y=>`
      <button type="button" class="legend-item legend-toggle ${Qn.has(Y.key)?"is-hidden":""}" data-series-toggle="${Y.key}" title="点击开关该曲线">
        <i class="${Y.swatchClass}" style="border-top-color:${Y.color};"></i>
        <span>${s(Y.label)}</span>
      </button>
    `).join(""),E=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(Y=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${es[Y]};"></i>
      ${s(Mt[Y])}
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
        ${f}
      </div>
    </section>

    ${Kl(a.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${m}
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
      ${E}
    </div>
  `;let W=e.querySelector("#tlWorkspace"),S=e.querySelector("#tlChartBand"),x=e.querySelector("#tlYAxisCol"),$=e.querySelector("#tlChartWrap"),k=e.querySelector("#tlTopAxisTrack"),N=e.querySelector("#tlTopTicks"),T=e.querySelector("#tlBottomTicks"),I=e.querySelector("#tlScroll"),A=e.querySelector("#tlRowsHost"),P=e.querySelector("#tlCrosshairLine"),O=e.querySelector("#tlCrosshairPill"),j=e.querySelector("#tlChartTooltip"),ee=Date.now(),X=t.concurrencySeries||[],b=X.map(Y=>new Date(Y.atUtc).getTime()),D=[],C=()=>k.getBoundingClientRect(),_=()=>window.innerWidth<=640?60:44,L=()=>{let Y=Math.max(240,k.clientWidth||640);D=Jl(yt,Dt,Y);let se=D.map((K,le)=>`<span class="tl-tick-label ${le===0&&K.pct<4?"is-first":le===D.length-1&&K.pct>96?"is-last":""}" style="left:${K.pct.toFixed(3)}%;">${s(K.label)}</span>`).join("");N.innerHTML=se,T.innerHTML=se},U=()=>{if(Qt==="collapsed")return;let Y=Math.max(240,Math.floor($.clientWidth||k.clientWidth||640)),se=Qt==="mini"?64:154,K=10,ke=Math.max(24,se-K-8),ge=Math.max(1,Dt-yt),ne=to.filter(Ne=>!Qn.has(Ne.key)),me=X.reduce((Ne,Ue)=>Math.max(Ne,Ue.activeExecutionCount,Ue.activeTestCount??0,Ue.queuedTestCount??0,Ue.waitingCount,Ue.mergeQueuedCount,Ue.planReadyCount),0),G=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,me+1,2),re=Ne=>(Ne-yt)/ge*Y,ie=Ne=>K+ke-Ne/G*ke;x.innerHTML=`<span>${G}</span>${Qt==="full"?`<span>${Math.round(G/2)}</span>`:""}<span>0</span>`;let ue=ke/G,pe=Math.min(3.2,Math.max(1.8,ue*.22)),xe=K+2,Te=K+ke-1.5,Se=new Map;for(let Ne of ne)Se.set(Ne.key,new Array(X.length));for(let Ne=0;Ne<X.length;Ne++){let Ue=X[Ne],je=new Map;for(let ot of ne){let Ye=ot.pick(Ue),mt=je.get(Ye)||[];mt.push(ot),je.set(Ye,mt)}for(let[ot,Ye]of je.entries()){let mt=ie(ot),dt=Ye.length;for(let Ge=0;Ge<dt;Ge++){let wt=mt;dt>1?wt=ot===0?Te-(dt-1-Ge)*pe:mt+(Ge-(dt-1)/2)*pe:ot===0&&(wt=Te),Se.get(Ye[Ge].key)[Ne]=Math.max(xe,Math.min(Te,wt))}}}let ye=Ne=>{if(X.length===0)return"";let Ue=Se.get(Ne.key);if(!Ue||Ue.length===0)return"";let je=`M ${re(b[0]).toFixed(1)} ${Ue[0].toFixed(1)}`;for(let ot=1;ot<X.length;ot++){let Ye=Ue[ot-1].toFixed(1),mt=re(b[ot]).toFixed(1),dt=Ue[ot].toFixed(1);je+=` L ${mt} ${Ye} L ${mt} ${dt}`}return je},Be=()=>{if(X.length===0||Qn.has("active"))return"";let Ne=`M ${re(b[0]).toFixed(1)} ${ie(X[0].activeExecutionCount).toFixed(1)}`;for(let Ye=1;Ye<X.length;Ye++){let mt=ie(X[Ye-1].activeExecutionCount).toFixed(1),dt=re(b[Ye]).toFixed(1),Ge=ie(X[Ye].activeExecutionCount).toFixed(1);Ne+=` L ${dt} ${mt} L ${dt} ${Ge}`}let Ue=re(b[X.length-1]).toFixed(1),je=re(b[0]).toFixed(1),ot=(K+ke).toFixed(1);return`${Ne} L ${Ue} ${ot} L ${je} ${ot} Z`},He=D.map(Ne=>{let Ue=Ne.pct/100*Y;return`<line x1="${Ue.toFixed(1)}" y1="${K}" x2="${Ue.toFixed(1)}" y2="${(K+ke).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),ze=[0,Math.round(G/2),G].filter((Ne,Ue,je)=>je.indexOf(Ne)===Ue).map(Ne=>{let Ue=ie(Ne);return`<line x1="0" y1="${Ue.toFixed(1)}" x2="${Y}" y2="${Ue.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),at=ie(t.maxConcurrency),Ae=Be(),zt=ne.map(Ne=>{let Ue=ye(Ne);if(!Ue)return"";let je=Ne.dashArray?` stroke-dasharray="${Ne.dashArray}"`:"";return`<path d="${Ue}" fill="none" stroke="${Ne.color}" stroke-width="${Ne.strokeWidth}"${je} stroke-linejoin="round" stroke-linecap="round" />`}).join("");$.innerHTML=`
      <svg width="${Y}" height="${se}" viewBox="0 0 ${Y} ${se}" class="concurrency-svg" preserveAspectRatio="none">
        ${ze}
        ${He}
        <line x1="0" y1="${at.toFixed(1)}" x2="${Y}" y2="${at.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Ae?`<path d="${Ae}" fill="rgba(94,139,255,0.14)" />`:""}
        ${zt}
      </svg>
    `},l=()=>{let Y=i.length;if(Y===0){A.style.paddingTop="0px",A.style.paddingBottom="0px",A.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let se=_(),K=Math.max(1,Dt-yt),le=Y>so,ke=0,ge=Y;if(le){let G=I.clientHeight||480,re=Math.ceil(G/se);ke=Math.max(0,Math.floor(I.scrollTop/se)-8),ge=Math.min(Y,ke+re+16),A.style.paddingTop=`${ke*se}px`,A.style.paddingBottom=`${Math.max(0,Y-ge)*se}px`}else A.style.paddingTop="0px",A.style.paddingBottom="0px";let ne=D.map(G=>`<span class="gantt-gridline" style="left:${G.pct.toFixed(3)}%;"></span>`).join(""),me=i.slice(ke,ge);A.innerHTML=me.map(G=>{let re=(G.tagIds||[]).slice(0,1).map(pe=>{let xe=o.get(pe);return xe?`<span class="tag tag-custom" style="border-color:${s(xe.color)};color:${s(xe.color)};">${s(xe.name)}</span>`:""}).join(""),ie=(G.spans||[]).map(pe=>{let xe=new Date(pe.startedAtUtc).getTime(),Te=pe.endedAtUtc?new Date(pe.endedAtUtc).getTime():ee;if(Te<=yt||xe>=Dt)return"";let Se=Math.max(yt,xe),ye=Math.min(Dt,Te);if(ye<=Se)return"";let Be=(Se-yt)/K*100,He=Math.max(.45,(ye-Se)/K*100),ze=es[pe.status]||"#64748b",at=Math.max(0,(Te-xe)/1e3),Ae=`${Mt[pe.status]||pe.status}（第 ${pe.attempt} 次）
${Ze(pe.startedAtUtc)} ~ ${pe.endedAtUtc?Ze(pe.endedAtUtc):"进行中"}
耗时：${ft(at)}${pe.note?`
说明：${pe.note}`:""}`;return`<div class="gantt-seg" style="left:${Be.toFixed(3)}%;width:${He.toFixed(3)}%;background:${ze};" title="${s(Ae)}"></div>`}).join(""),ue=G.currentStatus==="Failed"?"task-key-err":G.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${G.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${G.taskId}</span>
              <span class="gantt-title" title="${s(G.title)}">${s(G.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${s(G.currentStatus)}" style="padding:1px 6px;font-size:10px;">${s(Mt[G.currentStatus]||G.currentStatus)}</span>
              ${re}
            </div>
          </div>
          <div class="gantt-track">
            ${ne}
            <div class="gantt-bar-wrap">${ie}</div>
          </div>
        </div>
      `}).join("")},p=()=>{L(),U(),l()},v=(Y,se)=>{let K=C(),le=W.getBoundingClientRect();if(K.width<=0)return;let ke=Y-K.left;if(ke<0||ke>K.width){R();return}let ge=K.left-le.left+ke,ne=(Qt==="collapsed"?k:S).getBoundingClientRect().top-le.top,me=I.getBoundingClientRect().bottom-le.top;P.style.top=`${Math.max(0,Math.round(ne))}px`,P.style.height=`${Math.max(0,Math.round(me-ne))}px`,P.style.transform=`translateX(${ge.toFixed(1)}px)`,P.classList.remove("hidden");let G=ke/K.width,re=yt+G*(Dt-yt);O.textContent=Ra(re);let ie=Math.max(58,Math.min(K.width-58,ke));if(O.style.left=`${ie.toFixed(0)}px`,O.classList.remove("hidden"),se&&X.length>0&&Qt!=="collapsed"){let ue=0;for(let He=0;He<b.length&&b[He]<=re;He++)ue=He;let pe=X[ue],xe=to.map(He=>`
        <div class="chart-tooltip-row" ${Qn.has(He.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${He.color};"></i>${s(He.label)}</span>
          <span class="chart-tooltip-val">${He.pick(pe)}</span>
        </div>
      `).join("");j.innerHTML=`
        <div class="chart-tooltip-time">${s(Ra(re))}</div>
        ${xe}
      `,j.classList.remove("hidden");let Te=j.offsetWidth||180,Se=S.getBoundingClientRect().top-le.top+8,ye=ge+12,Be=ye+Te>le.width-8?Math.max(8,ge-Te-12):ye;j.style.top=`${Math.round(Se)}px`,j.style.left=`${Math.round(Be)}px`}else j.classList.add("hidden")},R=()=>{P.classList.add("hidden"),O.classList.add("hidden"),j.classList.add("hidden")},F=(Y,se=.5)=>{let K=Math.max(6e4,h-u),le=Dt-yt,ke=Math.min(K,6e4),ge=Math.max(ke,Math.min(K,le*Y)),me=yt+le*se-ge*se,G=me+ge;me<u&&(me=u,G=Math.min(h,me+ge)),G>h&&(G=h,me=Math.max(u,G-ge)),yt=me,Dt=G,p()},y=()=>{yt=u,Dt=h,p()},H=e.querySelector("#tlToggleArchivedBtn");H&&(H.onclick=()=>a.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(Y=>{Y.onclick=()=>{let se=Y.dataset.tlRange;se&&se!==a.rangePreset&&a.onChangeRangePreset(se)}}),e.querySelectorAll("[data-series-toggle]").forEach(Y=>{Y.onclick=()=>{let se=Y.dataset.seriesToggle;Qn.has(se)?(Qn.delete(se),Y.classList.remove("is-hidden")):(Qn.add(se),Y.classList.add("is-hidden")),U()}}),e.querySelectorAll("[data-chart-mode]").forEach(Y=>{Y.onclick=()=>{Qt=Y.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(se=>se.classList.toggle("active",se===Y)),S.classList.toggle("is-mini",Qt==="mini"),S.classList.toggle("is-collapsed",Qt==="collapsed"),p()}}),e.querySelector("#tlZoomInBtn").onclick=()=>F(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>F(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>y(),k.ondblclick=()=>y();let B=null,z=0,Z=0;k.onmousedown=Y=>{B=Y.clientX,z=yt,Z=Dt;let se=le=>{if(B===null)return;let ke=Math.max(1,k.clientWidth),ge=le.clientX-B,ne=Z-z,me=-(ge/ke)*ne,G=z+me,re=Z+me;G<u&&(G=u,re=u+ne),re>h&&(re=h,G=Math.max(u,h-ne)),yt=G,Dt=re,p()},K=()=>{B=null,window.removeEventListener("mousemove",se),window.removeEventListener("mouseup",K)};window.addEventListener("mousemove",se),window.addEventListener("mouseup",K)};let q=(Y,se)=>{if(se&&!Y.ctrlKey&&!Y.metaKey)return;Y.preventDefault();let K=C(),le=K.width>0?Math.max(0,Math.min(1,(Y.clientX-K.left)/K.width)):.5;F(Y.deltaY>0?1.35:.74,le)};if(k.addEventListener("wheel",Y=>q(Y,!1),{passive:!1}),W.addEventListener("wheel",Y=>q(Y,!0),{passive:!1}),$.onmousemove=Y=>v(Y.clientX,!0),I.onmousemove=Y=>v(Y.clientX,!1),W.onmouseleave=()=>R(),A.onclick=Y=>{let se=Y.target.closest(".gantt-row");se&&se.dataset.taskId&&a.onSelectTask(Number(se.dataset.taskId))},I.onscroll=()=>{ao=I.scrollTop,i.length>so&&l()},p(),I.scrollTop=ao,i.length>so&&ao>0&&l(),typeof ResizeObserver<"u"){let Y=Math.floor(k.clientWidth);Vs=new ResizeObserver(()=>{let se=Math.floor(k.clientWidth);se>0&&Math.abs(se-Y)>=6&&(Y=se,p())}),Vs.observe(k)}}var Zi="agentboard.workflow.nodes.v1",Ta="agentboard.workflow.clipboard.v1",Tn=null,oo=new Set,Qi=!1;function Fn(e){return JSON.parse(JSON.stringify(e))}function Ql(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Zi&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function io(){for(let e of oo)try{e()}catch{}}function er(e){if(oo.add(e),!Qi&&typeof window<"u"){Qi=!0;try{window.addEventListener("storage",t=>{t.key===Ta&&(Tn=tr(),io())})}catch{}}return()=>{oo.delete(e)}}function tr(){try{let e=window.localStorage.getItem(Ta);if(!e)return null;let t=JSON.parse(e);return Ql(t)?t:null}catch{return null}}function Ma(){if(Tn)return Tn;let e=tr();return e&&(Tn=e),Tn}function nr(){Tn=null;try{window.localStorage.removeItem(Ta)}catch{}io()}function sr(e){Tn=Fn(e);try{window.localStorage.setItem(Ta,JSON.stringify(Tn))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Tn,null,2)).catch(()=>{})}catch{}io()}function Yl(e){let t=[],n=(a,r,i,o)=>{let u=(r||"").trim();u&&t.push({edgeKind:a,target:u,branchName:i,exitName:o})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let a of e.branches||[])n("decisionBranch",a.target,a.name);for(let[a,r]of Object.entries(e.exits||{}))n("subflowExit",r,void 0,a);return t}function Xl(e){let t=new Set,n=JSON.stringify(e),a=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,r;for(;(r=a.exec(n))!==null;)t.add(r[1]);let i=o=>{if(!o)return;let u=/\binputs\.([a-zA-Z0-9_-]+)/g,h;for(;(h=u.exec(o))!==null;)t.add(h[1])};for(let o of e){i(o.when);for(let u of o.parallelBranches||[])i(u.when)}return t}function ro(e,t,n){let a=new Set(t),r=(e.steps||[]).filter(x=>a.has(x.id));if(r.length===0)return null;let i=new Map,o=new Map;for(let x of r)i.set(x.id,0),o.set(x.id,[]);let u=[];for(let x of r)for(let $ of Yl(x))a.has($.target)?$.target!==x.id&&(o.get(x.id).push($.target),i.set($.target,(i.get($.target)||0)+1)):rs($.target)||u.push({fromStepId:x.id,edgeKind:$.edgeKind,branchName:$.branchName,exitName:$.exitName,originalTarget:$.target});let h=r.filter(x=>(i.get(x.id)||0)===0).map(x=>x.id),c=[],d=[...h],g=new Set(d),f=new Map(i);for(;d.length>0;){let x=d.shift();c.push(x);for(let $ of o.get(x)||[]){let k=(f.get($)||1)-1;f.set($,k),k<=0&&!g.has($)&&(g.add($),d.push($))}}for(let x of r)g.has(x.id)||c.push(x.id);let m=new Map(r.map(x=>[x.id,x])),E=c.map(x=>Fn(m.get(x))),W=Xl(E),S={};for(let x of W)e.inputs&&e.inputs[x]&&(S[x]=Fn(e.inputs[x]));return{type:Zi,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:E,referencedInputs:S,entryStepIds:h.length>0?h:[E[0].id],danglingEdges:u}}function Yi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Xi(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let a=e.slice(0,n);if(t[a])return`${t[a]}${e.slice(n)}`}return e}function ar(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,u)=>u.length-o.length);let a=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(Yi).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),r=new RegExp(`(\\bsteps\\.)(${n.map(Yi).join("|")})(\\.|\\/)`,"g"),i=(o,u)=>{if(typeof o=="string"){let h=o.replace(a,(c,d,g,f)=>`${d}${t[g]||g}${f}`);return u==="expression"&&(h=h.replace(r,(c,d,g,f)=>`${d}${t[g]||g}${f}`)),h}if(Array.isArray(o))return u==="stepIds"?o.map(h=>typeof h=="string"?Xi(h,t):i(h)):o.map(h=>i(h));if(o&&typeof o=="object"){let h={};for(let[c,d]of Object.entries(o))c==="againstStepId"&&typeof d=="string"?h[c]=Xi(d,t):h[c]=i(d,c);return h}return o};return i(e)}function Zl(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let a=n.replace(/_\d+$/,""),r=2;for(;t.has(`${a}_${r}`);)r++;let i=`${a}_${r}`;return t.add(i),i}function or(e,t,n={}){let a=Fn(e);a.steps=a.steps||[],a.inputs=a.inputs||{};let r=new Set(a.steps.map($=>$.id)),i=new Set(r),o=new Set(t.steps.map($=>$.id)),u={};for(let $ of t.steps)u[$.id]=Zl($.id,i);let h={},c=($,k,N,T,I)=>{let A=h[$]||[];A.push({fromStepId:$,edgeKind:k,branchName:T,exitName:I,originalTarget:N,suggestedTarget:r.has(N)?N:void 0}),h[$]=A},d=($,k,N,T,I)=>{let A=(N||"").trim();if(A){if(rs(A))return A;if(o.has(A))return u[A];c($,k,A,T,I)}},g=[];for(let $ of t.steps){let k=ar(Fn($),u),N=u[$.id];if(k.id=N,k.next&&(k.next=d(N,"next",k.next)),k.onApprove&&(k.onApprove=d(N,"onApprove",k.onApprove)),k.onReject&&(k.onReject=d(N,"onReject",k.onReject)),k.onPass&&(k.onPass=d(N,"onPass",k.onPass)),k.onFail&&(k.onFail=d(N,"onFail",k.onFail)),k.onMergeFail&&(k.onMergeFail=d(N,"onMergeFail",k.onMergeFail)),k.onMaxIterations&&(k.onMaxIterations=d(N,"onMaxIterations",k.onMaxIterations)),Array.isArray(k.branches)&&(k.branches=k.branches.map(T=>({...T,target:d(N,"decisionBranch",T.target,T.name)||""}))),k.exits&&typeof k.exits=="object"){let T={};for(let[I,A]of Object.entries(k.exits)){let P=d(N,"subflowExit",A,void 0,I);P&&(T[I]=P)}k.exits=T}g.push(k)}let f=null,m=t.entryStepIds[0]?u[t.entryStepIds[0]]:g[0]?.id;if(n.anchorStepId&&m){let $=a.steps.find(k=>k.id===n.anchorStepId);if($){let k=Yt($.kind);k==="agent"||k==="parallel"?($.next=m,f=$.id):k==="approval"?($.onApprove=m,f=$.id):(k==="verify"||k==="publish")&&($.onPass=m,f=$.id)}}a.steps.push(...g),!a.entry&&m&&(a.entry=m);let E=[];for(let[$,k]of Object.entries(t.referencedInputs||{}))a.inputs[$]||(a.inputs[$]=Fn(k),E.push($));let W=Object.entries(u).filter(([$,k])=>$!==k).length,S=Object.values(h).reduce(($,k)=>$+k.length,0),x=[`已粘贴 ${g.length} 个节点`];return W>0&&x.push(`重命名 ${W} 个冲突 ID`),E.length>0&&x.push(`自动导入 ${E.length} 个 inputs`),f&&x.push(`已接在 ${f} 后`),S>0&&x.push(`${S} 条外部悬空边待连线`),{nextDef:a,pastedStepIds:g.map($=>$.id),renamedMap:u,importedInputNames:E,danglingByStep:h,anchoredFrom:f,summary:x.join(" · ")}}function ir(e,t,n,a){let r=ro(e,t,e.id);if(!r||r.steps.length===0)return null;let i=new Set(r.steps.map(c=>c.id)),o=[],u=c=>{let d=c.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return o.includes(d)||o.push(d),d},h=Fn(r.steps).map(c=>{let d=(g,f,m)=>{let E=(f||"").trim();return E?i.has(E)||rs(E)?E:u(m||(g==="onFail"||g==="onReject"?"fail":"done")):void 0};if(c.next&&(c.next=d("next",c.next)),c.onApprove&&(c.onApprove=d("onApprove",c.onApprove)),c.onReject&&(c.onReject=d("onReject",c.onReject)),c.onPass&&(c.onPass=d("onPass",c.onPass)),c.onFail&&(c.onFail=d("onFail",c.onFail)),c.onMergeFail&&(c.onMergeFail=d("onMergeFail",c.onMergeFail)),c.onMaxIterations&&(c.onMaxIterations=d("onMaxIterations",c.onMaxIterations)),c.exits&&typeof c.exits=="object"){let g={};for(let[f,m]of Object.entries(c.exits)){let E=d("subflowExit",m,f);E&&(g[f]=E)}c.exits=g}return Array.isArray(c.branches)&&(c.branches=c.branches.map(g=>{let f={...g,target:d("decisionBranch",g.target,g.name)||u(g.name||"done")};return delete f.startsNewRound,f})),c});return o.length===0&&o.push("done"),{schemaVersion:1,id:n,name:a||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:r.entryStepIds[0]||h[0].id,maxTotalSteps:25,inputs:r.referencedInputs,exits:o,steps:h}}function rr(e,t,n){let a=n.trim();if(!a||a===t)return e;let r={[t]:a},i=ar(Fn(e),r);i.entry===t&&(i.entry=a),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:a});for(let o of i.steps||[]){if(o.id===t&&(o.id=a),o.next===t&&(o.next=a),o.onApprove===t&&(o.onApprove=a),o.onReject===t&&(o.onReject=a),o.onPass===t&&(o.onPass=a),o.onFail===t&&(o.onFail=a),o.onMergeFail===t&&(o.onMergeFail=a),o.onMaxIterations===t&&(o.onMaxIterations=a),Array.isArray(o.branches))for(let u of o.branches)u.target===t&&(u.target=a);if(o.exits)for(let u of Object.keys(o.exits))o.exits[u]===t&&(o.exits[u]=a)}return i}var ed=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function Pt(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var tt=(e,t)=>e.map(([n,a])=>`<option value="${s(n)}"${t===n?" selected":""}>${s(a)}</option>`).join(""),ut=(e,t,n,a,r={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${r.type||"text"}"${r.cls?` class="${r.cls}"`:""} value="${s(String(n))}"${r.ph?` placeholder="${s(r.ph)}"`:""}${r.min!==void 0?` min="${r.min}"`:""}${r.max!==void 0?` max="${r.max}"`:""}${a?" disabled":""}/></label>`,st=(e,t,n,a,r="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${r?` ${r}`:""}${a?" disabled":""}>${n}</select></label>`;function vn(e,t,n){let a=(t||"").trim(),r=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let o of e.steps||[])o.id!==n&&(i.add(o.id),r.push([o.id,o.title?`${o.id} (${o.title})`:o.id]));if(e.kind?.toLowerCase()==="subflow")for(let o of e.exits||[])i.add(o),r.push([o,`出口: ${o}`]);return r.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),a&&!i.has(a)&&r.push([a,`${a} (未定义)`]),tt(r,a)}function lr(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function dr(e,t,n,a){let r=e||[],i=r.map(h=>`<span class="wf-skill-tag"><span>${s(h)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${s(h)}" data-skill-prefix="${a}">×</button>`}</span>`).join(""),o=t.filter(h=>!r.includes(h.canonicalRef)&&!r.includes(h.bareId)),u=!n&&r.length<8?`<select class="wf-mini-select" data-add-skill="${a}"><option value="">+ 添加 Skill (${r.length}/8)…</option>${o.map(h=>`<option value="${s(h.canonicalRef)}">[${s(h.layer)}] ${s(h.name||h.bareId)} (${(h.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${a}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${a}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${u}</div>`}function cr(e,t,n){let a=e||{},r=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${a.enabled?" checked":""}${r}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(a.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+st("模式 (mode)",`${n}KnowMode`,tt([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],Pt(a.mode)),t)+st("范围 (scope)",`${n}KnowScope`,tt([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],Pt(a.scope)),t)+'</div><div class="wf-insp-row">'+st("来源 (sourceKind)",`${n}KnowSource`,tt(["all","lesson","task","audit","workflow"].map(i=>[i,i]),a.sourceKind||"all"),t)+ut("分类 (category)",`${n}KnowCategory`,a.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+ut("条数",`${n}KnowMaxItems`,a.maxItems??5,t,{type:"number",min:1,max:20})+ut("字节",`${n}KnowMaxBytes`,a.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+ut("查询词 (query)",`${n}KnowQuery`,a.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function lo(e,t,n){let a=t?" disabled":"",r=e.map((i,o)=>{let u=Pt(i.kind||"artifact_exists")||"artifact_exists",h="";if(u==="artifact_exists")h=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${a}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${o}"${a}>${tt([["","scope: storage"],["workspace","workspace"],["auto","auto"]],Pt(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${o}"${i.nonEmpty?" checked":""}${a}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${o}" value="${s(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${a}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${o}" value="${s(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${a}/></div>`;else if(u==="verdict")h=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${s(i.artifactPath||"")}" placeholder="产物路径 (可选)"${a}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${o}" value="${s((i.passValues||[]).join(","))}" placeholder="passValues"${a}/><input type="text" data-ck-field="failValues" data-ck-idx="${o}" value="${s((i.failValues||[]).join(","))}" placeholder="failValues"${a}/></div>`;else if(u==="reviewer_independent"){let c=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";h=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${o}" value="${s(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${a}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${o}" value="${s((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${a}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${o}"${i.requireDistinctReviewers!==!1?" checked":""}${a}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${o}"${a}>${tt([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],c)}</select></div>`}else u==="test_passed"?h=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${o}" value="${s(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${a}/>`:u==="expression"&&(h=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${o}" value="${s(i.expression||"")}" placeholder="安全布尔表达式"${a}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${o}"${a}>${tt(ed,u)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${o}" data-ck-group="${n}">✕</button>`}</div>${h}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${r||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function ur(e){let t=[],n=()=>{for(let c of t)try{c.destroy()}catch{}t=[]},a=(c,d,g,f,m)=>{let E=c.querySelector(`[data-ck-container="${d}"]`);E&&(E.querySelector(`[data-ck-add="${d}"]`)?.addEventListener("click",()=>{m.onMutate(W=>f(W,[...g(W),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),E.querySelectorAll(`[data-ck-rm][data-ck-group="${d}"]`).forEach(W=>{W.onclick=()=>{let S=Number(W.dataset.ckRm);m.onMutate(x=>f(x,g(x).filter(($,k)=>k!==S)))}}),E.querySelectorAll("[data-ck-field]").forEach(W=>{W.onchange=()=>{let S=Number(W.dataset.ckIdx),x=W.dataset.ckField;m.onMutate($=>{let k=[...g($)];if(x==="kind"){let N=W.value.trim()||"artifact_exists";k[S]=N==="artifact_exists"?{kind:N,artifactPath:"",nonEmpty:!0}:{kind:N}}else{let N={...k[S]||{kind:"artifact_exists"}};if(x==="nonEmpty")N.nonEmpty=W.checked;else if(x==="requireDistinctReviewers")N.requireDistinctReviewers=W.checked;else if(x==="minBytes"||x==="maxBytes"){let T=W.value.trim(),I=T===""?void 0:Number(T);N[x]=I!==void 0&&Number.isFinite(I)&&I>=0?Math.floor(I):void 0}else if(x==="passValues"||x==="failValues"||x==="stepIds"){let T=W.value.split(",").map(I=>I.trim()).filter(Boolean);N[x]=T.length>0?T:void 0}else N[x]=W.value.trim()||void 0;k[S]=N}f($,k)})}}))},r=(c,d,g,f,m,E)=>{if(m.readOnly){d&&(d.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${s(f||"继承默认模型")}</div>`);return}c&&Rn(c,m.boardState,{adapterName:g||"auto",model:f||""},{onSelectTier:W=>E(W),onOpenTierConfig:m.onOpenUserTierConfig}),d&&t.push(Nt(d,{transport:m.transport,boardState:m.boardState,adapterName:g||m.boardState?.config?.defaultAdapter||"antigravity",value:f||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:W=>E(W||void 0)}))},i=(c,d,g,f)=>{e.querySelector(`#${c}KnowEnabled`)?.addEventListener("change",E=>{let W=E.target.checked;f.onMutate(S=>{g(S,W?{...d(S)||{},enabled:!0}:void 0)})});let m=(E,W)=>{let S=e.querySelector(`#${c}${E}`);S&&(S.onchange=()=>f.onMutate(x=>{let $={...d(x)||{},enabled:!0};W($,S.value),g(x,$)}))};m("KnowMode",(E,W)=>{E.mode=W||void 0}),m("KnowScope",(E,W)=>{E.scope=W||void 0}),m("KnowSource",(E,W)=>{E.sourceKind=W||void 0}),m("KnowCategory",(E,W)=>{E.category=W.trim()||void 0}),m("KnowMaxItems",(E,W)=>{let S=Number(W);E.maxItems=Number.isFinite(S)&&S>=1?Math.floor(S):5}),m("KnowMaxBytes",(E,W)=>{let S=Number(W);E.maxBytes=Number.isFinite(S)&&S>=256?Math.floor(S):2048}),m("KnowQuery",(E,W)=>{E.query=W.trim()||void 0})},o=c=>{let{def:d,readOnly:g,skills:f,schema:m}=c,E=g?" disabled":"",W=d.defaults||{},S=W.knowledge||{},x=d.contextPrefix||{},$=d.budgets||{},k=(d.kind||"").toLowerCase()==="subflow",N=Object.entries(d.inputs||{}),T=d.exits||[],I=m?.availableAdapters?.length?m.availableAdapters:(c.boardState?.adapters||[]).map(b=>b.name),A=m?.verifyPresets?.length?m.verifyPresets:c.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],P=(d.steps||[]).some(b=>Yt(b.kind)==="verify"&&(b.verifyMode==="Command"||(b.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${d.steps?.length||0} 步骤</span></div><div class="action-bar">${g?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${c.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(g?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(P?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+ut("名称","wfMetaName",d.name||"",g)+`<div class="wf-insp-row">${ut("流程 ID","wfMetaId",d.id||"",g,{cls:"mono"})}${st("类型","wfMetaKind",tt([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(d.kind||"workflow").toLowerCase()),g)}</div><div class="wf-insp-row">${st("入口步骤","wfMetaEntry",tt((d.steps||[]).map(b=>[b.id,b.id]),d.entry||""),g)}${ut("最大步数","wfMetaMaxSteps",d.maxTotalSteps??50,g,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${E}>${s(d.description||"")}</textarea></label></div>`+(k?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${ut("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",$.maxTotalTokens??"",g,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${ut("最大估算成本 USD","wfBudgetCost",$.maxEstimatedCostUsd??"",g,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+st("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",vn(d,$.onBudgetExceeded),g)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${E}>${s((x.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${ut("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",x.maxBytes??"",g,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${x.includeMissingHint?" checked":""}${E}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${st("默认 Adapter","wfDefAdapter",tt([["","自动"],...I.map(b=>[b,b])],W.adapter||""),g)}${st("VerifyPreset","wfDefVerifyPreset",tt([["","默认"],...A.map(b=>[b,b])],W.verifyPreset||""),g)}</div><div class="wf-insp-row">${st("Workspace","wfDefWorkspace",tt([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Pt(W.workspace)),g)}${st("Session","wfDefSession",tt([["","未指定"],["reuse","reuse"],["fresh","fresh"]],Pt(W.session)),g)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${dr(W.skills||[],f,g,"defaults")}</div>`+cr(S,g,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(N.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':N.map(([b,D])=>`<div class="wf-kv-card" data-input-name="${s(b)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${s(b)}" value="${s(b)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${E}/><select data-in-field="type"${E}>${tt([["string","string"],["boolean","boolean"],["number","number"]],D.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${D.required?" checked":""}${E}/>必填</label>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${s(b)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${s(D.default??"")}" placeholder="默认值"${E}/><input type="text" data-in-field="description" value="${s(D.description||"")}" placeholder="说明"${E}/></div></div>`).join(""))+"</div></div>"+(k?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${T.map(b=>`<span class="wf-skill-tag mono">${s(b)}${g?"":`<button type="button" class="wf-tag-x" data-rm-exit="${s(b)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>c.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>c.onCloseSheet?.()),r(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),W.adapter||"",W.model||"",c,b=>{c.onMutate(D=>{D.defaults={...D.defaults||{},model:b}})}),g)return;let O=(b,D)=>{let C=e.querySelector(`#${b}`);C&&(C.onchange=()=>c.onMutate(_=>D(_,C.value)))},j=b=>{b.budgets&&b.budgets.maxTotalTokens==null&&b.budgets.maxEstimatedCostUsd==null&&!b.budgets.onBudgetExceeded&&(b.budgets=void 0)},ee=b=>{b.contextPrefix&&(!b.contextPrefix.files||b.contextPrefix.files.length===0)&&b.contextPrefix.maxBytes==null&&!b.contextPrefix.includeMissingHint&&(b.contextPrefix=void 0)};O("wfMetaName",(b,D)=>{b.name=D.trim()}),O("wfMetaId",(b,D)=>{D.trim()&&(b.id=D.trim())}),O("wfMetaKind",(b,D)=>{b.kind=D,D==="subflow"&&((!b.exits||b.exits.length===0)&&(b.exits=["done"]),b.budgets=void 0)}),O("wfMetaEntry",(b,D)=>{b.entry=D}),O("wfMetaMaxSteps",(b,D)=>{let C=Number(D);b.maxTotalSteps=Number.isFinite(C)&&C>0?C:50}),O("wfMetaDesc",(b,D)=>{b.description=D.trim()}),O("wfBudgetTokens",(b,D)=>{b.budgets={...b.budgets||{},maxTotalTokens:lr(D)??null},j(b)}),O("wfBudgetCost",(b,D)=>{b.budgets={...b.budgets||{},maxEstimatedCostUsd:lr(D)??null},j(b)}),O("wfBudgetExceeded",(b,D)=>{b.budgets={...b.budgets||{},onBudgetExceeded:D.trim()||void 0},j(b)}),O("wfCtxPrefixFiles",(b,D)=>{let C=D.split(/[\n,]/).map(_=>_.trim()).filter(Boolean).slice(0,5);b.contextPrefix={...b.contextPrefix||{},files:C},ee(b)}),O("wfCtxPrefixMaxBytes",(b,D)=>{let C=D.trim()===""?void 0:Number(D);b.contextPrefix={...b.contextPrefix||{},maxBytes:C!==void 0&&Number.isFinite(C)?Math.floor(C):void 0},ee(b)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",b=>{let D=b.target.checked;c.onMutate(C=>{C.contextPrefix={...C.contextPrefix||{},includeMissingHint:D||void 0},ee(C)})}),O("wfDefAdapter",(b,D)=>{b.defaults={...b.defaults||{},adapter:D||void 0}}),O("wfDefVerifyPreset",(b,D)=>{b.defaults={...b.defaults||{},verifyPreset:D||void 0}}),O("wfDefWorkspace",(b,D)=>{b.defaults={...b.defaults||{},workspace:D||void 0}}),O("wfDefSession",(b,D)=>{b.defaults={...b.defaults||{},session:D||void 0}}),i("wfDef",b=>b.defaults?.knowledge,(b,D)=>{b.defaults={...b.defaults||{},knowledge:D}},c);let X=b=>{let D=b.trim();D&&c.onMutate(C=>{let _=[...C.defaults?.skills||[]];!_.includes(D)&&_.length<8&&_.push(D),C.defaults={...C.defaults||{},skills:_}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",b=>{X(b.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let b=e.querySelector('[data-add-custom-skill-input="defaults"]');b?.value.trim()&&X(b.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(b=>{b.onclick=()=>c.onMutate(D=>{D.defaults={...D.defaults||{},skills:(D.defaults?.skills||[]).filter(C=>C!==b.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{c.onMutate(b=>{b.inputs=b.inputs||{};let D=Object.keys(b.inputs).length+1;for(;b.inputs[`param_${D}`];)D++;b.inputs[`param_${D}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(b=>{b.onclick=()=>c.onMutate(D=>{D.inputs&&delete D.inputs[b.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(b=>{let D=b.dataset.inputName,C=b.querySelector("[data-in-rename]");C&&(C.onchange=()=>{let _=C.value.trim();if(!_||_===D){C.value=D;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(_)){M("输入参数名仅支持字母、数字、下划线和短横线"),C.value=D;return}if(d.inputs&&d.inputs[_]!==void 0){M(`输入参数 '${_}' 已存在`),C.value=D;return}c.onMutate(L=>{if(!L.inputs||L.inputs[D]===void 0)return;let U={};for(let[l,p]of Object.entries(L.inputs))U[l===D?_:l]=p;L.inputs=U})}),b.querySelectorAll("[data-in-field]").forEach(_=>{_.onchange=()=>c.onMutate(L=>{L.inputs=L.inputs||{};let U={...L.inputs[D]||{type:"string"}},l=_.dataset.inField;l==="required"?U.required=_.checked:l==="default"?U.default=_.value===""?void 0:_.value:l==="type"?U.type=_.value:l==="description"&&(U.description=_.value.trim()||void 0),L.inputs[D]=U})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{c.onMutate(b=>{b.exits=[...b.exits||[]];let D=b.exits.length+1;for(;b.exits.includes(`exit_${D}`);)D++;b.exits.push(`exit_${D}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(b=>{b.onclick=()=>c.onMutate(D=>{D.exits=(D.exits||[]).filter(C=>C!==b.dataset.rmExit)})})},u=(c,d)=>{let{def:g,readOnly:f,skills:m,schema:E,subflows:W}=c,S=f?" disabled":"",x=Yt(d.kind),$=c.danglingByStep[d.id]||[],k=E?.availableAdapters?.length?E.availableAdapters:(c.boardState?.adapters||[]).map(l=>l.name),N=E?.verifyPresets?.length?E.verifyPresets:c.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],T=E?.checkPresets||[],I=Pt(d.verifyMode||d.mode||"test_queue")||"test_queue",A=Pt(d.deliverMode||d.mode||"auto")||"auto",P=Pt(d.publishMode||d.mode||"push_branch")||"push_branch",O=[...Object.keys(g.inputs||{}).map(l=>`{{inputs.${l}}}`),...(g.steps||[]).filter(l=>l.id!==d.id).slice(0,4).map(l=>`{{steps.${l.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],j=$.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${$.length} 条悬空出边</div>${$.map((l,p)=>`<div class="wf-dangling-row"><span><code>${s(l.edgeKind)}</code> 原→<code>${s(l.originalTarget)}</code></span><div class="action-bar">${!f&&l.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${p}">一键连向 ${s(l.suggestedTarget)}</button>`:""}${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${p}">忽略</button>`}</div></div>`).join("")}</div>`:"",ee=x==="agent"||x==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${st("自动注入 Diff (includeDiff)","wfStepIncludeDiff",tt([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],Pt(d.includeDiff)),f)}${ut("Diff 上限字节","wfStepDiffMaxBytes",d.diffMaxBytes??"",f,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",X="";if(x==="agent"){let l=d.outputs||[];X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${st("Adapter","wfStepAdapter",tt([["","继承"],...k.map(p=>[p,p])],d.adapter||""),f)}${st("Workspace","wfStepWorkspace",tt([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],Pt(d.workspace)),f)}${st("Session","wfStepSession",tt([["","继承"],["reuse","reuse"],["fresh","fresh"]],Pt(d.session)),f)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${dr(d.skills||[],m,f,"step")}</div>`+cr(d.knowledge,f,"wfStep")+ee+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(f?"":`<div class="wf-var-chips">${O.map(p=>`<button type="button" class="wf-var-chip mono" data-insert-var="${s(p)}">${s(p)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${S}>${s(d.prompt||"")}</textarea><div class="wf-insp-row">${st("证据类型","wfStepEvidence",tt(["","none","plan","review","code","walkthrough","artifact"].map(p=>[p,p||"默认"]),Pt(d.evidenceKind)),f)}${st("治理桥接","wfStepBridge",tt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(p=>[p,p||"无"]),Pt(d.governanceBridge)),f)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(l.map((p,v)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${v}" value="${s(p.path)}" placeholder="plan.md"${S}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${v}"${p.required!==!1?" checked":""}${S}/>必填</label>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${v}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${st("匹配模式","wfExitMatch",tt([["all","all (全部满足)"],["any","any (任一满足)"]],(d.exitConditions?.match||"all").toLowerCase()),f)}${ut("最大拒退","wfExitMaxRej",d.exitConditions?.maxRejections??3,f,{type:"number",min:1,max:10})}</div>${lo(d.exitConditions?.checks||[],f,"exit")}</div>`}else if(x==="parallel"){let l=d.parallelBranches||[],p=Pt(d.joinMode||"all")||"all";X=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${l.length}/6)</span>${!f&&l.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${s(d.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+st("汇合策略 (joinMode)","wfParallelJoinMode",tt([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],p),f)+'<div class="wf-kv-list" style="margin-top:4px;">'+(l.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':l.map((v,R)=>`
              <details class="wf-parallel-branch-editor" ${R===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${s(v.id||`branch_${R+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(v.title||"")}</span>
                  ${v.model?`<span class="tag">${s(v.model)}</span>`:""}
                  ${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${R}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${R}" value="${s(v.id)}"${S}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${R}" value="${s(v.title||"")}" placeholder="独立评审 A"${S}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${R}" value="${s(v.adapter||"")}" placeholder="继承或 {{inputs.*}}"${S}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${R}" value="${s(v.model||"")}" placeholder="pro / flash / {{inputs.*}}"${S}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${R}" value="${s(v.when||"")}" placeholder="可选 inputs.* 表达式"${S}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${R}"${S}>${tt([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],Pt(v.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${R}" value="${s(v.diffMaxBytes!=null?String(v.diffMaxBytes):"")}" placeholder="16384"${S}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${R}"${S}>${tt(["","none","plan","review","code","walkthrough","artifact"].map(F=>[F,F||"默认"]),Pt(v.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${R}"${S}>${tt(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(F=>[F,F||"无"]),Pt(v.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${R}" value="${s((v.skills||[]).join(", "))}" placeholder="可选"${S}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${R}" value="${s((v.outputs||[]).map(F=>F.path).join(", "))}" placeholder="review-a.md"${S}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${R}" placeholder="输入该并行分支的独立审阅/分析指令..."${S}>${s(v.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${lo(v.exitConditions?.checks||[],f,`pb_exit_${R}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(x==="approval")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${S}>${s(d.prompt||"")}</textarea></label>${ut("关联产物路径（逗号分隔）","wfStepArtifacts",(d.artifactPaths||[]).join(", "),f,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${d.requireNoteOnReject?" checked":""}${S}/>驳回时必须填写原因说明</label></div>`;else if(x==="verify"){let l=d.checks?.length?d.checks:d.check?.checks||[],p=[["","— 选择预设 —"],...T.map(v=>[v.name,v.description?`${v.name} · ${v.description}`:v.name])];d.checkPreset&&!T.some(v=>v.name===d.checkPreset)&&p.push([d.checkPreset,d.checkPreset]),X='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+st("验证模式 (mode)","wfVerifyMode",tt([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],I),f)+(I==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(I==="test_queue"?`<div class="wf-insp-row">${st("VerifyPreset","wfStepVerifyPreset",tt([["","默认"],...N.map(v=>[v,v])],d.verifyPreset||""),f)}${ut("Filter","wfStepFilter",d.filter||"",f,{cls:"mono"})}</div>`:"")+(I==="check_preset"?st("CheckPreset","wfStepCheckPreset",tt(p,d.checkPreset||""),f):"")+(I==="check"?`${st("匹配模式","wfVerifyMatch",tt([["all","all"],["any","any"]],(d.match||d.check?.match||"all").toLowerCase()),f)}${lo(l,f,"verify")}`:"")+(I==="command"?`${ut("命令 (command)","wfStepCommand",d.command||"",f,{cls:"mono"})}<div class="wf-insp-row">${ut("工作目录","wfStepWorkDir",d.workingDirectory||"",f,{cls:"mono"})}${ut("超时(秒)","wfStepTimeout",d.timeoutSeconds??300,f,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(x==="decision"){let l=d.branches||[];X=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${S}>${s(d.prompt||"")}</textarea></label>`+ee+'<div class="wf-kv-list">'+(l.map((p,v)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${v}" value="${s(p.name)}" placeholder="分支名"${S}/><select data-br-field="role" data-br-idx="${v}"${S}>${tt([["pass","pass"],["fail","fail"],["escalate","escalate"]],(p.role||"pass").toLowerCase())}</select>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${v}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${v}"${S}>${vn(g,p.target,d.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${v}"${p.countsTowardLoop??p.role?.toLowerCase()==="fail"?" checked":""}${S}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${v}"${p.startsNewRound?" checked":""}${S}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(x==="publish")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${st("发布模式","wfPublishMode",tt([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],P),f)}<div class="wf-insp-row">${ut("目标分支","wfStepTargetBranch",d.targetBranch||"",f,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${ut("远端分支","wfStepRemoteBranch",d.remoteBranch||"",f,{cls:"mono"})}</div></div>`;else if(x==="deliver")X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${st("交付模式","wfDeliverMode",tt([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],A),f)}<div class="wf-insp-row">${ut("目标分支","wfStepTargetBranch",d.targetBranch||"",f,{cls:"mono",ph:"默认主干"})}${ut("Walkthrough","wfStepWalkthrough",d.walkthroughPath||"",f,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${d.pushBranch?" checked":""}${S}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${S}>${s(d.summaryTemplate||"")}</textarea></label></div>`;else if(x==="subflow"){let l=[["","— 选择子流程 —"],...W.map(v=>[v.canonicalRef,`${v.name||v.bareId} (${v.canonicalRef})`])];d.uses&&!W.some(v=>v.canonicalRef===d.uses||v.bareId===d.uses)&&l.push([d.uses,d.uses]);let p=Object.entries(d.exits||{});X=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${st("引用子流程 (uses)","wfStepUses",tt(l,d.uses||""),f)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${p.map(([v,R])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${s(v)}" value="${s(v)}" style="max-width:96px;"${S}/><select data-sf-exit="${s(v)}"${S}>${vn(g,R,d.id)}</select>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${s(v)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let b=x!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${st("检查点 (checkpoint)","wfStepCheckpoint",tt([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],Pt(d.checkpoint)),f)}${ut("检查点标签","wfStepCheckpointLabel",d.checkpointLabel||"",f,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+ut("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",d.resourceLock||"",f,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",D="";if(x==="agent"||x==="parallel"?D=st("下一步 (next)","",vn(g,d.next,d.id),f,'data-edge-field="next"'):x==="approval"?D=`<div class="wf-insp-row">${st("批准 (onApprove)","",vn(g,d.onApprove,d.id),f,'data-edge-field="onApprove"')}${st("驳回 (onReject)","",vn(g,d.onReject,d.id),f,'data-edge-field="onReject"')}</div>`:x==="verify"||x==="publish"?D=`<div class="wf-insp-row">${st("通过 (onPass)","",vn(g,d.onPass,d.id),f,'data-edge-field="onPass"')}${st("失败 (onFail)","",vn(g,d.onFail,d.id),f,'data-edge-field="onFail"')}</div>`:x==="deliver"&&(D=st("合入失败 (onMergeFail)","",vn(g,d.onMergeFail,d.id),f,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s(d.title||d.id)}</strong><span class="tag">${s(x)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${f?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${c.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${j}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${ut("步骤 ID（级联重命名）","wfStepId",d.id,f,{cls:"mono"})}${st("类型","wfStepKind",tt(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(l=>[l,l]),x),f)}</div><div class="wf-insp-row">${ut("显示标题","wfStepTitle",d.title||"",f,{ph:"步骤标题"})}${ut("条件跳过 (when)","wfStepWhen",d.when||"",f,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+X+b+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${D}<div class="wf-insp-row" style="margin-top:4px;">${ut("最大循环","wfStepMaxIter",d.maxIterations??"",f,{type:"number",min:1,max:50,ph:"无限制"})}${st("超限逃逸","",vn(g,d.onMaxIterations,d.id),f,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>c.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>c.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>c.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(l=>{l.onclick=()=>{let p=$[Number(l.dataset.danglingConnect)];p?.suggestedTarget&&c.onResolveDangling(d.id,p,p.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(l=>{l.onclick=()=>c.onDismissDangling(d.id,Number(l.dataset.danglingDismiss))}),x==="agent"&&r(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),d.adapter||g.defaults?.adapter||"",d.model||"",c,l=>{c.onMutate(p=>{let v=p.steps.find(R=>R.id===d.id);v&&(v.model=l)})}),f)return;let C=l=>{c.onMutate(p=>{let v=p.steps.find(R=>R.id===d.id);v&&l(v)})},_=e.querySelector("#wfStepId");_&&(_.onchange=()=>{let l=_.value.trim();if(!(!l||l===d.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(l)){M("步骤 ID 仅支持字母、数字、下划线和短横线"),_.value=d.id;return}if(g.steps.some(p=>p.id===l)){M(`步骤 ID '${l}' 已存在`),_.value=d.id;return}c.onMutate(p=>{let v=rr(p,d.id,l);p.entry=v.entry,p.budgets=v.budgets,p.steps=v.steps}),c.onSelectSteps([l])}});let L=(l,p)=>{let v=e.querySelector(`#${l}`);v&&(v.onchange=()=>C(R=>p(R,v.value)))};L("wfStepKind",(l,p)=>{l.kind=p,l.mode=void 0,l.verifyMode=void 0,l.deliverMode=void 0,l.publishMode=void 0,p==="verify"?l.mode="test_queue":p==="deliver"?l.mode="auto":p==="publish"?l.mode="push_branch":p==="parallel"&&(l.joinMode=l.joinMode||"all",(!l.parallelBranches||l.parallelBranches.length===0)&&(l.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),L("wfStepTitle",(l,p)=>{l.title=p.trim()||void 0}),L("wfStepWhen",(l,p)=>{l.when=p.trim()||void 0}),L("wfStepAdapter",(l,p)=>{l.adapter=p||void 0}),L("wfStepWorkspace",(l,p)=>{l.workspace=p||void 0}),L("wfStepSession",(l,p)=>{l.session=p||void 0}),L("wfStepPrompt",(l,p)=>{l.prompt=p||void 0}),L("wfStepEvidence",(l,p)=>{l.evidenceKind=p||void 0}),L("wfStepBridge",(l,p)=>{l.governanceBridge=p||void 0}),L("wfStepCheckpoint",(l,p)=>{l.checkpoint=p||void 0}),L("wfStepCheckpointLabel",(l,p)=>{l.checkpointLabel=p.trim()||void 0}),L("wfStepIncludeDiff",(l,p)=>{l.includeDiff=p||void 0}),L("wfStepDiffMaxBytes",(l,p)=>{let v=p.trim()===""?void 0:Number(p);l.diffMaxBytes=v!==void 0&&Number.isFinite(v)&&v>=1024?Math.floor(v):void 0}),L("wfStepResourceLock",(l,p)=>{l.resourceLock=p.trim()||void 0}),L("wfParallelJoinMode",(l,p)=>{l.joinMode=p||"all"}),L("wfStepArtifacts",(l,p)=>{l.artifactPaths=p.split(",").map(v=>v.trim()).filter(Boolean)}),L("wfVerifyMode",(l,p)=>{l.mode=p,l.verifyMode=void 0}),L("wfStepVerifyPreset",(l,p)=>{l.verifyPreset=p||void 0}),L("wfStepFilter",(l,p)=>{l.filter=p.trim()||void 0}),L("wfStepCheckPreset",(l,p)=>{l.checkPreset=p||void 0}),L("wfVerifyMatch",(l,p)=>{l.match=p}),L("wfStepCommand",(l,p)=>{l.command=p.trim()||void 0}),L("wfStepWorkDir",(l,p)=>{l.workingDirectory=p.trim()||void 0}),L("wfStepTimeout",(l,p)=>{l.timeoutSeconds=Number(p)||void 0}),L("wfPublishMode",(l,p)=>{l.mode=p,l.publishMode=void 0}),L("wfDeliverMode",(l,p)=>{l.mode=p,l.deliverMode=void 0}),L("wfStepTargetBranch",(l,p)=>{l.targetBranch=p.trim()||void 0}),L("wfStepRemoteBranch",(l,p)=>{l.remoteBranch=p.trim()||void 0}),L("wfStepWalkthrough",(l,p)=>{l.walkthroughPath=p.trim()||void 0}),L("wfStepSummaryTpl",(l,p)=>{l.summaryTemplate=p||void 0}),L("wfStepUses",(l,p)=>{l.uses=p||void 0}),L("wfStepMaxIter",(l,p)=>{let v=Number(p);l.maxIterations=Number.isFinite(v)&&v>=1?v:void 0}),L("wfExitMatch",(l,p)=>{l.exitConditions={...l.exitConditions||{},match:p}}),L("wfExitMaxRej",(l,p)=>{l.exitConditions={...l.exitConditions||{},maxRejections:Number(p)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",l=>C(p=>{p.requireNoteOnReject=l.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",l=>C(p=>{p.pushBranch=l.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(l=>{l.onclick=()=>{let p=e.querySelector("#wfStepPrompt"),v=l.dataset.insertVar||"";if(!p||!v)return;let R=p.selectionStart??p.value.length,F=p.selectionEnd??p.value.length;p.value=p.value.slice(0,R)+v+p.value.slice(F),p.focus(),p.setSelectionRange(R+v.length,R+v.length),C(y=>{y.prompt=p.value})}});let U=l=>{let p=l.trim();p&&C(v=>{let R=[...v.skills||[]];!R.includes(p)&&R.length<8&&R.push(p),v.skills=R})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",l=>{U(l.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let l=e.querySelector('[data-add-custom-skill-input="step"]');l?.value.trim()&&U(l.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(l=>{l.onclick=()=>C(p=>{p.skills=(p.skills||[]).filter(v=>v!==l.dataset.rmSkill)})}),x==="agent"&&i("wfStep",l=>l.steps.find(p=>p.id===d.id)?.knowledge,(l,p)=>{let v=l.steps.find(R=>R.id===d.id);v&&(v.knowledge=p)},c),x==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>C(l=>{let p=[...l.parallelBranches||[]];if(p.length>=6)return;let v=p.length+1;for(;p.some(R=>R.id===`branch_${v}`);)v++;p.push({id:`branch_${v}`,title:`并行分支 ${v}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),l.parallelBranches=p})),e.querySelectorAll("[data-pb-rm]").forEach(l=>{l.onclick=p=>{p.preventDefault(),p.stopPropagation();let v=Number(l.dataset.pbRm);C(R=>{R.parallelBranches=(R.parallelBranches||[]).filter((F,y)=>y!==v)})}}),e.querySelectorAll("[data-pb-field]").forEach(l=>{l.onchange=()=>{let p=Number(l.dataset.pbIdx),v=l.dataset.pbField,R=l.value;C(F=>{let y=[...F.parallelBranches||[]],H=y[p];if(H){if(v==="id"){let B=R.trim();if(!B||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(B)){M("分支 ID 仅支持字母、数字、下划线和短横线"),l.value=H.id;return}if(y.some((z,Z)=>Z!==p&&z.id===B)){M(`并行分支 ID '${B}' 已存在`),l.value=H.id;return}H.id=B}else if(v==="diffMaxBytes"){let B=R.trim()===""?void 0:Number(R);H.diffMaxBytes=B!==void 0&&Number.isFinite(B)&&B>=1024?Math.floor(B):void 0}else v==="skills"?H.skills=R.split(",").map(B=>B.trim()).filter(Boolean).slice(0,8):v==="outputs"?H.outputs=R.split(",").map(B=>B.trim()).filter(Boolean).map(B=>({path:B,required:!0})):v==="prompt"?H.prompt=R||void 0:H[v]=R.trim()||void 0;F.parallelBranches=y}})}}),(d.parallelBranches||[]).forEach((l,p)=>{a(e,`pb_exit_${p}`,v=>v.steps.find(R=>R.id===d.id)?.parallelBranches?.[p]?.exitConditions?.checks||[],(v,R)=>{let F=v.steps.find(y=>y.id===d.id)?.parallelBranches?.[p];F&&(F.exitConditions=R.length>0?{...F.exitConditions||{},checks:R}:void 0)},c)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>C(l=>{l.outputs=[...l.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(l=>{l.onchange=()=>C(p=>{p.outputs?.[Number(l.dataset.outPath)]&&(p.outputs[Number(l.dataset.outPath)].path=l.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(l=>{l.onchange=()=>C(p=>{p.outputs?.[Number(l.dataset.outReq)]&&(p.outputs[Number(l.dataset.outReq)].required=l.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(l=>{l.onclick=()=>C(p=>{p.outputs=(p.outputs||[]).filter((v,R)=>R!==Number(l.dataset.outRm))})}),a(e,"exit",l=>l.steps.find(p=>p.id===d.id)?.exitConditions?.checks||[],(l,p)=>{let v=l.steps.find(R=>R.id===d.id);v&&(v.exitConditions=p.length>0?{...v.exitConditions||{},checks:p}:void 0)},c),a(e,"verify",l=>{let p=l.steps.find(v=>v.id===d.id);return p?.checks?.length?p.checks:p?.check?.checks||[]},(l,p)=>{let v=l.steps.find(R=>R.id===d.id);v&&(v.checks=p,v.check=void 0)},c),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>C(l=>{l.branches=[...l.branches||[],{name:`branch_${(l.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(l=>{l.onclick=()=>C(p=>{p.branches=(p.branches||[]).filter((v,R)=>R!==Number(l.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(l=>{l.onchange=()=>C(p=>{let v=p.branches?.[Number(l.dataset.brIdx)];if(!v)return;let R=l.dataset.brField;R==="countsTowardLoop"?v.countsTowardLoop=l.checked:R==="startsNewRound"?v.startsNewRound=l.checked||void 0:R==="name"?v.name=l.value.trim():R==="role"?v.role=l.value:R==="target"&&(v.target=l.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>C(l=>{l.exits={...l.exits||{}};let p=Object.keys(l.exits).length+1,v=p===1?"done":`exit_${p}`;for(;l.exits[v]!==void 0;)p++,v=`exit_${p}`;l.exits[v]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(l=>{l.onchange=()=>{let p=l.dataset.sfExitRename,v=l.value.trim();if(!v||v===p){l.value=p;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(v)){M("出口名仅支持字母、数字、下划线和短横线"),l.value=p;return}if(d.exits&&d.exits[v]!==void 0){M(`出口 '${v}' 已存在`),l.value=p;return}C(R=>{if(!R.exits||R.exits[p]===void 0)return;let F={};for(let[y,H]of Object.entries(R.exits))F[y===p?v:y]=H;R.exits=F})}}),e.querySelectorAll("[data-sf-exit]").forEach(l=>{l.onchange=()=>C(p=>{p.exits={...p.exits||{},[l.dataset.sfExit]:l.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(l=>{l.onclick=()=>C(p=>{p.exits&&delete p.exits[l.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(l=>{l.onchange=()=>C(p=>{p[l.dataset.edgeField]=l.value||void 0})})},h=c=>{let{def:d,selectedStepIds:g,readOnly:f,skills:m}=c,E=new Set(g),W=(d.steps||[]).filter(x=>E.has(x.id)),S=W.filter(x=>Yt(x.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${W.length} 个节点</strong>${c.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${W.map(x=>`<span class="tag mono">${s(x.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${W.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${f?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!f&&S>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${S} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${m.map(x=>`<option value="${s(x.canonicalRef)}">[${s(x.layer)}] ${s(x.name||x.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>c.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>c.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>c.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>c.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(x=>{x.onclick=()=>{let $=x.dataset.batchTier||void 0;c.onMutate(k=>{for(let N of k.steps)E.has(N.id)&&Yt(N.kind)==="agent"&&(N.model=$)}),M(`已批量设置 ${S} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",x=>{let $=x.target.value;$&&(c.onMutate(k=>{for(let N of k.steps)if(E.has(N.id)&&Yt(N.kind)==="agent"){let T=[...N.skills||[]];!T.includes($)&&T.length<8&&T.push($),N.skills=T}}),M(`已向 ${S} 个节点追加 Skill`))})};return{render(c){if(n(),c.selectedStepIds.length>1)h(c);else if(c.selectedStepIds.length===1){let d=(c.def.steps||[]).find(g=>g.id===c.selectedStepIds[0]);d?u(c,d):o(c)}else o(c)},destroy(){n()}}}var td=50;function hs(e){return JSON.parse(JSON.stringify(e))}function nd(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function pr(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function mr(e,t={}){let n=null,a=null,r=[],i=!1,o=[],u=null,h=!1,c="",d="",g="",f=!0,m=null,E="Global",W=!1,S="",x=null,$=null,k=null,N="",T="global",I=!1,A=!1,P=!1,O=!1,j=!1,ee=!1,X="",b=null,D=[],C=!1,_=!1,L="canvas",U="author",l="TD",p="pan",v=null,R=[],F=null,y={},H=[],B=[],z=!1,Z=!1,q=null,Y=null,se,K=0,le=null,ke=null,ge=()=>!!(n&&n.querySelector(".wf-studio")),ne=()=>{window.clearTimeout(se),se=void 0,K++},me=J=>J?JSON.stringify({repoId:J.activeRepositoryId||"",defaultAdapter:J.config?.defaultAdapter||"",defaultModel:J.config?.defaultModel||"",verifyPresets:J.config?.verifyPresets||[],tiers:J.userConfig?.modelTiers||null,adapters:(J.adapters||[]).map(ae=>`${ae.name}:${ae.isAvailable}:${ae.statusSummary||""}`)}):"",G=()=>{k&&(H.push({def:hs(k),selectedStepIds:[...R],danglingByStep:hs(y)}),H.length>td&&H.shift(),B=[])},re=async(J=!1)=>{if(!k)return!1;window.clearTimeout(se),se=void 0;let ae=async()=>{if(!k)return!1;let te=++K;try{let Q=await e.serializeWorkflow({definition:k,workflowId:k.id||"custom-flow",scope:T});return te!==K?!1:(N=Q.yamlContent||N,O=!1,b=Q.preview||null,D=Q.diagnostics||[],C=!!Q.hasCommandVerify,_=!!Q.sessionLocalCompatible,Ge(),ln(),!0)}catch(Q){return te!==K||(D=[{code:"SERIALIZE_ERROR",message:Q.message}],mt()),!1}};return J?await ae():(se=window.setTimeout(()=>{ae()},220),!0)},ie=async()=>{let J=++K;try{let ae=await e.parseWorkflow({yamlContent:N,workflowId:k?.id||void 0,scope:T});return J!==K?!1:(ae.definition&&(k=ae.definition),I=!!ae.hasComments,b=ae.preview||null,D=ae.diagnostics||[],C=!!ae.hasCommandVerify,_=!!ae.sessionLocalCompatible,Ge(),pt(),ae.valid)}catch(ae){return D=[{code:"PARSE_ERROR",message:ae.message}],mt(),!1}},ue=async(J,ae,te={})=>{if(!k)return!1;if(W)return M("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(I&&!A&&!te.skipCommentPrompt){if(!await Qe(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;A=!0}return G(),J(k),te.nextSelection&&(R=te.nextSelection),te.nextDangling&&(y=te.nextDangling),P=!0,O=!0,dt(),pt(),re(!1),!0},pe=J=>{if(!k||W)return;let ae=J==="undo"?H:B,te=J==="undo"?B:H,Q=ae.pop();Q&&(te.push({def:hs(k),selectedStepIds:[...R],danglingByStep:hs(y)}),k=Q.def,R=Q.selectedStepIds,y=Q.danglingByStep,F=null,P=!0,O=!0,dt(),pt(),re(!1))},xe=async()=>{if(!h){h=!0;try{let[J,ae]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);J?.skills&&(o=J.skills),ae&&(u=ae),ge()&&wt()}catch{}}},Te=async J=>{try{let ae=await e.listWorkflows({includeShadowed:!0});if(r=ae.workflows||[],i=!!ae.hasRepoLibrary,!i&&T==="repo"&&(T="global"),m&&!j){let Q=r.find(he=>he.canonicalRef===m);Q&&S&&Q.sourceSha256&&Q.sourceSha256!==S&&Q.sourceSha256!==$&&(x=Q.sourceSha256)}ge()&&(je(),Ye());let te=J||(k?null:m||r[0]?.canonicalRef||null);te&&te!==m?await Se(te,!0):te&&!k&&await Se(te,!0)}catch(ae){if(ge()){let te=n.querySelector("#wfStudioList");te&&(te.innerHTML=`<div class="banner banner-err">${s(ae.message)}</div>`)}}},Se=async(J,ae=!1)=>{if(!(!ae&&P&&!await Qe("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){ne();try{let te=await e.getWorkflow(J);m=te.canonicalRef,E=te.layer,W=!!te.isReadOnly,S=te.sourceSha256||"",x=null,$=null,N=te.yamlContent||"",k=te.definition?hs(te.definition):null,I=!!te.hasComments,A=!1,T=te.layer==="Repo"&&i?"repo":"global",P=!1,O=!1,j=!1,ee=!1,b=te.preview||null,D=te.diagnostics||[],C=!!te.hasCommandVerify,_=typeof te.sessionLocalCompatible=="boolean"?te.sessionLocalCompatible:!!(te.valid&&!te.hasCommandVerify),R=[],F=null,y={},H=[],B=[],v=null,z=!1,Z=!1,k||(L="yaml"),t.onSelectedRefChange?.(m),ge()&&we(!0)}catch(te){M(`加载工作流失败：${te.message}`)}}},ye=async J=>{if(P&&!await Qe("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;ne();let ae=nd(J);m=null,E=i?"Repo":"Global",W=!1,S="",x=null,$=null,k=ae,T=i?"repo":"global",I=!1,A=!1,P=!0,O=!0,j=!0,ee=!1,R=[],F=null,y={},H=[],B=[],v=null,L="canvas",U="author",z=!1,t.onSelectedRefChange?.(null),ge()&&we(!0),await re(!0)},Be=async()=>{if(!k)return!1;ne();let J=(k.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),ae=J.endsWith("-custom")?`${J}-2`:`${J}-custom`;return k=hs(k),k.id=ae,k.name=`${k.name||J} (自定义副本)`,m=null,W=!1,S="",x=null,T=i?"repo":"global",E=T==="repo"?"Repo":"Global",P=!0,O=!0,j=!0,U="author",H=[],B=[],t.onSelectedRefChange?.(null),ge()&&we(!1),await re(!0),M(`已派生自定义副本 ${ae}，可自由编辑并保存`),!0},He=()=>{if(!k||R.length===0){M("请先在画布中选中至少 1 个节点");return}let J=ro(k,R,m||k.id||"draft");J&&(sr(J),M(`已复制 ${J.steps.length} 个节点（可跨工作流粘贴）`),ot())},ze=async(J=!1)=>{let ae=Ma();if(!ae){M("剪贴板为空，请先在任意工作流中复制节点");return}if(k||await ye("workflow"),!k)return;if(W){if(!await Qe(`当前打开的是只读内置模板 (${m||k.id})。
是否一键派生自定义副本并将剪贴板中的 ${ae.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await Be()}let te=J&&R.length===1?R[0]:null,Q=or(k,ae,{anchorStepId:te}),he={...y};for(let[Ce,qe]of Object.entries(Q.danglingByStep))he[Ce]=[...he[Ce]||[],...qe];await ue(Ce=>{Ce.entry=Q.nextDef.entry,Ce.inputs=Q.nextDef.inputs,Ce.steps=Q.nextDef.steps},"智能粘贴节点",{nextSelection:Q.pastedStepIds,nextDangling:he})&&(L="canvas",U="author",we(!1),window.requestAnimationFrame(()=>q?.centerOnNodes(Q.pastedStepIds)),M(Q.summary))},at=async()=>{if(!k||W)return;if(F){let ae=F;await ue(te=>{let Q=te.steps.find(he=>he.id===ae.from);Q&&(ae.kind==="next"&&Q.next===ae.to?Q.next=void 0:ae.kind==="onApprove"&&Q.onApprove===ae.to?Q.onApprove=void 0:ae.kind==="onReject"&&Q.onReject===ae.to?Q.onReject=void 0:ae.kind==="onPass"&&Q.onPass===ae.to?Q.onPass=void 0:ae.kind==="onFail"&&Q.onFail===ae.to?Q.onFail=void 0:ae.kind==="onMergeFail"&&Q.onMergeFail===ae.to?Q.onMergeFail=void 0:ae.kind==="decisionBranch"&&Q.branches?Q.branches=Q.branches.filter(he=>!(he.target===ae.to&&(!ae.branchName||he.name===ae.branchName))):ae.kind==="subflowExit"&&Q.exits&&ae.exitName&&delete Q.exits[ae.exitName])},"删除连线"),F=null;return}if(R.length===0)return;let J=new Set(R);await ue(ae=>{ae.steps=ae.steps.filter(te=>!J.has(te.id));for(let te of ae.steps)if(te.next&&J.has(te.next)&&(te.next=void 0),te.onApprove&&J.has(te.onApprove)&&(te.onApprove=void 0),te.onReject&&J.has(te.onReject)&&(te.onReject=void 0),te.onPass&&J.has(te.onPass)&&(te.onPass=void 0),te.onFail&&J.has(te.onFail)&&(te.onFail=void 0),te.onMergeFail&&J.has(te.onMergeFail)&&(te.onMergeFail=void 0),te.onMaxIterations&&J.has(te.onMaxIterations)&&(te.onMaxIterations=void 0),te.branches&&(te.branches=te.branches.map(Q=>J.has(Q.target)?{...Q,target:""}:Q)),te.exits)for(let Q of Object.keys(te.exits))J.has(te.exits[Q])&&delete te.exits[Q];J.has(ae.entry)&&(ae.entry=ae.steps[0]?.id||""),ae.budgets?.onBudgetExceeded&&J.has(ae.budgets.onBudgetExceeded)&&(ae.budgets={...ae.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let ae of J)delete y[ae]},Ae=async J=>{if(k||await ye("workflow"),!k)return;if(W){if(!await Qe("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await Be()}let ae=new Set(k.steps.map(nt=>nt.id)),te=1,Q=`${J}_${te}`;for(;ae.has(Q);)te++,Q=`${J}_${te}`;let Pe={id:Q,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[J]||J,kind:J};J==="agent"?(Pe.workspace="isolated",Pe.session="fresh",Pe.prompt="请完成本步骤任务并汇报结果。"):J==="parallel"?(Pe.joinMode="all",Pe.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):J==="verify"?(Pe.mode="test_queue",Pe.verifyPreset="default"):J==="publish"?Pe.mode="push_branch":J==="deliver"?Pe.mode="auto":J==="decision"?Pe.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:J==="subflow"&&(Pe.uses=r.find(nt=>nt.kind==="Subflow")?.canonicalRef||"",Pe.exits={done:""});let Ce=R.length===1?R[0]:null;await ue(nt=>{if(nt.steps.push(Pe),nt.entry||(nt.entry=Q),Ce){let $e=nt.steps.find(Ke=>Ke.id===Ce);if($e){let Ke=Yt($e.kind);(Ke==="agent"||Ke==="parallel")&&!$e.next?$e.next=Q:Ke==="approval"&&!$e.onApprove?$e.onApprove=Q:(Ke==="verify"||Ke==="publish")&&!$e.onPass&&($e.onPass=Q)}}},`添加节点 ${Q}`,{nextSelection:[Q]})&&(L="canvas",U="author",we(!1),window.requestAnimationFrame(()=>q?.centerOnNodes([Q])))},zt=async()=>{if(!k||R.length===0)return;let J=`${(k.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,ae=ir(k,R,J,`${k.name||"子流程"} · 提取`);ae&&(P&&!await Qe("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(m=null,W=!1,S="",x=null,k=ae,T=i?"repo":"global",E=T==="repo"?"Repo":"Global",ne(),P=!0,O=!0,j=!0,R=[],y={},H=[],B=[],L="canvas",U="author",t.onSelectedRefChange?.(null),we(!0),await re(!0),M(`已从选中节点提取子流程 ${ae.id}，请确认 exits 后保存`)))},Ne=async(J=!1)=>{if(L==="yaml")await ie();else if(k){let Q=n?.querySelector("#wfStudioInspector"),he=document.activeElement;if(Q&&he&&Q.contains(he)&&(he.blur(),await Promise.resolve()),(O||!N.trim())&&!await re(!0)){M("工作流 YAML 序列化失败，请检查属性配置后重试");return}}let ae=(k?.id||"").trim();if(!ae){M("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(T==="repo"&&!i){M("当前无活跃仓库，请保存至全局库 (Global)"),T="global";return}if(C&&e.mode==="mcp"){M("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(C&&!ee){M("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let te=!J&&!j&&m===`${T}:${ae}`&&S?S:void 0;try{let Q=await e.saveWorkflow({workflowId:ae,yamlContent:N,scope:T,trustCommandVerify:e.mode==="web"&&C&&ee,expectedSourceSha256:te});ts(),S=Q.sourceSha256||"",m=Q.canonicalRef,E=Q.layer,W=!1,P=!1,O=!1,j=!1,x=null,$=null,M(`已保存工作流：${Q.canonicalRef}`),t.onSelectedRefChange?.(m),await Te(Q.canonicalRef),await t.onLibraryChanged?.(),dt(),Ye()}catch(Q){let he=Q;he.status===409||he.code==="WORKFLOW_CONFLICT"||he.message.includes("WORKFLOW_CONFLICT")?(x=he.actualSourceSha256||"updated",Ye(),M("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):M(`保存失败：${he.message}`)}},Ue=async()=>{if(!m||W||j)return;let J=E==="Repo"?"repo":"global";if(await Qe(`确定删除工作流 ${m} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){ne();try{await e.deleteWorkflow(m,J),ts(),M(`已删除工作流：${m}`),m=null,k=null,P=!1,O=!1,await Te(),await t.onLibraryChanged?.()}catch(te){M(`删除失败：${te.message}`)}}},je=()=>{if(!n)return;let J=n.querySelector("#wfStudioList");if(!J)return;let ae=c.trim().toLowerCase(),te=r.filter(Q=>!f&&Q.shadowedBy||d&&Q.layer!==d||g&&Q.kind!==g?!1:ae?`${Q.canonicalRef} ${Q.bareId} ${Q.name} ${Q.description}`.toLowerCase().includes(ae):!0);if(te.length===0){J.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}J.innerHTML=te.map(Q=>`
        <button type="button" class="wf-lib-item ${m===Q.canonicalRef&&!j?"is-selected":""}" data-studio-ref="${s(Q.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${s(Q.name||Q.bareId)}</strong>
            ${pr(Q.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${s(Q.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${Q.kind==="Subflow"?"子流程":"主流程"}</span>
            ${Q.isReadOnly?'<span class="tag">只读</span>':""}
            ${Q.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${Q.shadowedBy?`<span class="tag tag-warn">被 ${s(Q.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),J.querySelectorAll("[data-studio-ref]").forEach(Q=>{Q.onclick=()=>{let he=Q.dataset.studioRef;he&&Se(he)}})},ot=()=>{if(!n)return;let J=n.querySelector("#wfClipboardTray");if(!J)return;let ae=Ma();if(!ae){J.classList.add("hidden"),J.innerHTML="";return}let te=R.length===1;J.classList.remove("hidden"),J.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${ae.steps.length}</strong> 个节点 <span class="text-muted mono">(${s(ae.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${te?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${s(R[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,J.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{ze(!1)}),J.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{ze(!0)}),J.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{nr()})},Ye=()=>{if(!n)return;let J=n.querySelector("#wfDiskConflictBanner");if(J){if(!x){J.classList.add("hidden"),J.innerHTML="";return}J.classList.remove("hidden"),J.innerHTML=`
      <span>⚠ 磁盘版本已更新${P?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${P?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,J.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{m&&Se(m,!0)}),J.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{Ne(!0)}),J.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{$=x,x=null,Ye()})}},mt=()=>{if(!n)return;let J=n.querySelector("#wfStudioDiagBar");if(!J)return;if(D.length===0){J.classList.add("hidden"),J.innerHTML="";return}let ae=D.filter(te=>!te.isWarning).length;J.classList.remove("hidden"),J.innerHTML=`
      <div class="wf-diag-chips">
        ${D.slice(0,6).map(te=>`
          <button type="button" class="wf-diag-chip ${te.isWarning?"is-warn":"is-err"}" data-diag-step="${s(te.stepId||"")}" title="${s(te.message)}">
            ${te.isWarning?"⚠":"✕"} [${s(te.code)}] ${te.stepId?`${s(te.stepId)}: `:""}${s(te.message)}
          </button>
        `).join("")}
        ${D.length>6?`<span class="text-muted" style="font-size:11px;">+${D.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${ae>0?`${ae} 错误`:"仅警告"}</span>
    `,J.querySelectorAll("[data-diag-step]").forEach(te=>{te.onclick=()=>{let Q=te.dataset.diagStep?.split("/")[0];!Q||!k||k.steps.some(he=>he.id===Q)&&(R=[Q],L="canvas",we(!1),q?.centerOnNodes([Q]))}})},dt=()=>{if(!n)return;let J=n.querySelector("#wfStudioTitle"),ae=n.querySelector("#wfStudioMeta");J&&(J.innerHTML=`
        <span>${s(k?.name||k?.id||"未选择工作流")}</span>
        ${P?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${pr(E)}
        ${W?'<span class="tag">只读</span>':""}
      `),ae&&(ae.textContent=m||(k?`${T}:${k.id} (草稿)`:""));let te=n.querySelector("#wfUndoBtn"),Q=n.querySelector("#wfRedoBtn");te&&(te.disabled=W||H.length===0),Q&&(Q.disabled=W||B.length===0);let he=n.querySelector("#wfSaveBtn"),Pe=n.querySelector("#wfForkBtn"),Ce=n.querySelector("#wfDeleteBtn"),qe=n.querySelector("#wfRunLocalBtn"),nt=n.querySelector("#wfSaveScopeSel");if(he&&(he.classList.toggle("hidden",W),he.disabled=C&&e.mode==="mcp"),Pe&&Pe.classList.toggle("hidden",!W),Ce&&Ce.classList.toggle("hidden",W||j||!m),qe){let ht=!!(m&&!P&&_&&(k?.kind||"workflow").toLowerCase()!=="subflow");qe.classList.toggle("hidden",!ht)}if(nt){nt.classList.toggle("hidden",W);let ht=nt.querySelector('option[value="repo"]');ht&&(ht.disabled=!i),nt.value=T}let $e=n.querySelector("#wfTrustBar");if($e){$e.classList.toggle("hidden",!C||W);let ht=$e.querySelector("#wfStudioTrustCommandVerify"),rt=$e.querySelector("#wfStudioTrustHint");ht&&(ht.disabled=e.mode==="mcp",ht.checked=ee),rt&&(rt.textContent=e.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}n.querySelectorAll("[data-studio-pane]").forEach(ht=>{ht.classList.toggle("active",ht.dataset.studioPane===L)}),n.querySelectorAll("[data-graph-mode]").forEach(ht=>{ht.classList.toggle("active",ht.dataset.graphMode===U)});let Ke=n.querySelector("#wfDirToggleBtn");Ke&&(Ke.textContent=l==="TD"?"方向: 纵向":"方向: 横向");let it=n.querySelector("#wfToolToggleBtn");it&&(it.textContent=p==="pan"?"抓手":"框选"),ot()},Ge=()=>{if(!n)return;let J=n.querySelector("#wfStudioYamlEditor");J&&(J.readOnly=W,document.activeElement!==J&&(J.value=N));let ae=n.querySelector("#wfStudioMermaidPre");ae&&(ae.textContent=b?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),mt(),dt()},wt=()=>{if(!Y||!k)return;let J=r.filter(ae=>ae.kind==="Subflow");Y.render({transport:e,boardState:a,def:k,selectedStepIds:R,readOnly:W,skills:o,schema:u,subflows:J,danglingByStep:y,onMutate:(ae,te)=>{ue(ae,te)},onSelectSteps:ae=>{R=ae,pt()},onResolveDangling:(ae,te,Q)=>{ue(he=>{let Pe=he.steps.find(Ce=>Ce.id===ae);if(Pe)if(te.edgeKind==="next")Pe.next=Q;else if(te.edgeKind==="onApprove")Pe.onApprove=Q;else if(te.edgeKind==="onReject")Pe.onReject=Q;else if(te.edgeKind==="onPass")Pe.onPass=Q;else if(te.edgeKind==="onFail")Pe.onFail=Q;else if(te.edgeKind==="onMergeFail")Pe.onMergeFail=Q;else if(te.edgeKind==="onMaxIterations")Pe.onMaxIterations=Q;else if(te.edgeKind==="decisionBranch"&&Pe.branches){let Ce=Pe.branches.find(qe=>qe.name===te.branchName);Ce&&(Ce.target=Q)}else te.edgeKind==="subflowExit"&&te.exitName&&(Pe.exits={...Pe.exits||{},[te.exitName]:Q})},"重连悬空边"),y[ae]=(y[ae]||[]).filter(he=>he!==te),y[ae].length===0&&delete y[ae]},onDismissDangling:(ae,te)=>{y[ae]=(y[ae]||[]).filter((Q,he)=>he!==te),y[ae].length===0&&delete y[ae],pt()},onCopySelection:He,onDeleteSelection:()=>{at()},onSaveAsSubflow:()=>{zt()},onForkWorkflow:()=>{Be()},onOpenUserTierConfig:t.onOpenUserTierConfig,onCloseSheet:()=>{Z=!1,xt()}})},ln=(J=!1)=>{if(n){if(q&&(k||b)){let ae=U==="flattened"&&b?Un(b,k,D):k?qo(k,D,y):Un(b,null,D);q.render(ae,{direction:l,readOnly:W||U==="flattened",selectedStepIds:R,selectedEdgeId:F?.id||null,fitIfFirst:J})}ot()}},pt=(J=!1)=>{n&&(ln(J),wt())},xt=()=>{if(!n)return;let J=n.querySelector(".wf-studio");J&&(J.classList.toggle("is-lib-open",z),J.classList.toggle("is-sheet-open",Z))},we=(J=!1)=>{n&&(n.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",L!=="canvas"),n.querySelector("#wfPaneYaml")?.classList.toggle("hidden",L!=="yaml"),n.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",L!=="mermaid"),je(),dt(),Ye(),Ge(),pt(J),xt())},fe=()=>`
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
            <input id="wfStudioIncludeShadowed" type="checkbox" ${f?"checked":""} />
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
  `,Ie=J=>{let ae=J.querySelector("#wfPaneCanvas"),te=J.querySelector("#wfStudioInspector");q=ls(ae,{mode:"studio",direction:l,readOnly:W,initialViewport:v,onSelectionChange:($e,Ke)=>{R=$e,F=Ke,$e.length>0&&J.clientWidth<720&&(Z=!0,xt()),wt(),ot()},onConnectPort:($e,Ke,it)=>{!k||W||U==="flattened"||(ue(ht=>{let rt=ht.steps.find(Tt=>Tt.id===$e);if(rt){if(Ke==="next")rt.next=it;else if(Ke==="onApprove")rt.onApprove=it;else if(Ke==="onReject")rt.onReject=it;else if(Ke==="onPass")rt.onPass=it;else if(Ke==="onFail")rt.onFail=it;else if(Ke==="onMergeFail")rt.onMergeFail=it;else if(Ke==="decisionBranch"){rt.branches=[...rt.branches||[]];let Tt=rt.branches.find(en=>!en.target);Tt?Tt.target=it:rt.branches.push({name:`to_${it}`,target:it,role:"pass"})}else if(Ke==="subflowExit"){let Tt={...rt.exits||{}},en=Object.entries(Tt).find(([,yn])=>!yn||!String(yn).trim()),Mn=en?en[0]:"done";Tt[Mn]=it,rt.exits=Tt}}},`连接 ${$e} → ${it}`),y[$e]&&(y[$e]=y[$e].filter(ht=>ht.edgeKind!==Ke),y[$e].length===0&&delete y[$e]))},onDeleteEdge:$e=>{F=$e,at()},onNodeDoubleClick:$e=>{R=[$e],Z=!0,xt(),wt()},onViewportChange:$e=>{v=$e}}),q.setInteractionTool(p),Y=ur(te);let Q=J.querySelector("#wfStudioSearch");Q.oninput=()=>{c=Q.value,je()};let he=J.querySelector("#wfStudioLayerFilter");he.onchange=()=>{d=he.value,je()};let Pe=J.querySelector("#wfStudioKindFilter");Pe.onchange=()=>{g=Pe.value,je()};let Ce=J.querySelector("#wfStudioIncludeShadowed");Ce.onchange=()=>{f=Ce.checked,je()},J.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{ye("workflow")}),J.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{ye("subflow")}),J.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{ts(),Te()}),J.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{z=!z,xt()}),J.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{z=!1,xt()}),J.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{z=!1,xt()}),J.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{Z=!Z,xt()}),J.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{Ne(!1)}),J.querySelector("#wfForkBtn")?.addEventListener("click",()=>{Be()}),J.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{Ue()}),J.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{m&&t.onStartSessionLocal?.(m)}),J.querySelector("#wfSaveScopeSel")?.addEventListener("change",$e=>{T=$e.target.value==="repo"&&i?"repo":"global"}),J.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",$e=>{ee=$e.target.checked}),J.querySelectorAll("[data-studio-pane]").forEach($e=>{$e.onclick=()=>{let Ke=$e.dataset.studioPane;if(Ke===L)return;let it=L==="yaml";L=Ke,we(!1),it&&P&&ie()}}),J.querySelectorAll("[data-graph-mode]").forEach($e=>{$e.onclick=()=>{let Ke=$e.dataset.graphMode;Ke!==U&&(U=Ke,Ke==="flattened"&&!b&&k?re(!0):(dt(),pt(!1)))}}),J.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{l=l==="TD"?"LR":"TD",dt(),pt(!1),window.requestAnimationFrame(()=>q?.fitToView())}),J.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{p=p==="pan"?"select":"pan",q?.setInteractionTool(p),dt()}),J.querySelector("#wfFitBtn")?.addEventListener("click",()=>q?.fitToView()),J.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>q?.zoomBy(1.18)),J.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>q?.zoomBy(1/1.18)),J.querySelector("#wfUndoBtn")?.addEventListener("click",()=>pe("undo")),J.querySelector("#wfRedoBtn")?.addEventListener("click",()=>pe("redo"));let qe=J.querySelector("#wfAddStepSel");qe.onchange=()=>{let $e=qe.value;qe.value="",$e&&Ae($e)};let nt=J.querySelector("#wfStudioYamlEditor");nt.oninput=()=>{ne(),N=nt.value,W||(P=!0,O=!1,dt())},J.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{ie().then($e=>{M($e?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),J.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{gt(N,"已复制工作流 YAML")}),J.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{b?.mermaid&&gt(b.mermaid,"已复制 Mermaid 源码")}),le=er(()=>{ge()&&ot()}),ke=$e=>{if(!ge()||ws()!==null)return;let Ke=$e.target,it=Ke?.tagName;if(it==="INPUT"||it==="TEXTAREA"||it==="SELECT"||!!Ke?.isContentEditable){($e.ctrlKey||$e.metaKey)&&$e.key.toLowerCase()==="s"&&($e.preventDefault(),Ne(!1));return}let rt=$e.ctrlKey||$e.metaKey,Tt=$e.key.toLowerCase();rt&&Tt==="z"&&!$e.shiftKey?($e.preventDefault(),pe("undo")):rt&&Tt==="z"&&$e.shiftKey||rt&&Tt==="y"?($e.preventDefault(),pe("redo")):rt&&Tt==="c"&&R.length>0?($e.preventDefault(),He()):rt&&Tt==="v"&&Ma()?($e.preventDefault(),ze(!1)):rt&&Tt==="s"?($e.preventDefault(),Ne(!1)):rt&&Tt==="a"&&L==="canvas"&&k?($e.preventDefault(),R=(k.steps||[]).map(en=>en.id),pt(!1)):($e.key==="Delete"||$e.key==="Backspace")&&L==="canvas"&&!W&&(R.length>0||F)?($e.preventDefault(),at()):!rt&&$e.key==="0"&&L==="canvas"?($e.preventDefault(),q?.fitToView()):$e.key==="Escape"&&(Z?(Z=!1,xt()):z?(z=!1,xt()):(R.length>0||F)&&(R=[],F=null,pt(!1)))},window.addEventListener("keydown",ke)},Re=()=>{ne(),q&&(v=q.getViewport(),q.destroy(),q=null),Y&&(Y.destroy(),Y=null),le&&(le(),le=null),ke&&(window.removeEventListener("keydown",ke),ke=null),n=null};return{async mount(J,ae,te){Re(),a=ae,X=me(ae),n=J,J.className="wf-studio-host",J.innerHTML=fe(),Ie(J),xe(),k&&(!te||te===m)?(we(!1),Te()):await Te(te||m)},unmount:Re,updateBoardState(J){if(a=J,!ge())return;let ae=me(J);if(ae===X)return;X=ae;let te=n?.querySelector("#wfStudioInspector");te&&document.activeElement&&te.contains(document.activeElement)||wt()},async openRef(J){J&&J!==m&&await Se(J)},async refreshCatalogOnly(){ge()&&await Te()},resetForRepositoryChange(){ne(),h=!1,o=[],u=null,X="",E==="Repo"&&(m=null,k=null,N="",P=!1,O=!1,j=!1,S="",x=null,$=null,R=[],F=null,y={}),ge()&&(xe(),Te())},getSelectedRef(){return m},hasUnsavedDraft(){return P}}}function fr(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),a=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:a}}catch{}return{}}function Ks(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function gr(e){Di();let t=null,n=null,a=null,r=null,i=fr(),o=i.view||"board",u=i.ref||null,h=!1,c=!1,d=new Set,g=new Set,f=null,m=!0,E="24h",W=new Map,S=0,x=!1,$=!1,k=!0,N=!1,T,I="",A="",P="",O=null,j=!1,ee=!1,X="",b="normal",D="",C=null,_=null,L=null,U=!1,l={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},p=document.getElementById("mainContent"),v=document.getElementById("systemAlertBar"),R=document.getElementById("hibernateBanner"),F=document.getElementById("batchActionBar"),y=document.getElementById("hibernateBtn"),H=document.getElementById("pauseDispatchBtn"),B=document.getElementById("hibernateReportBody"),z=document.getElementById("closeHibernateReportBtn"),Z=document.getElementById("repoPopover"),q=document.getElementById("followAgentPopover"),Y=document.getElementById("queuePopover"),se=document.getElementById("resourcePopover"),K=document.getElementById("toolsMenuPopover"),le=document.getElementById("filterPopover"),ke=document.getElementById("repoBadge"),ge=document.getElementById("followAgentBtn"),ne=document.querySelector(".view-switch"),me=document.getElementById("queuePillBtn"),G=document.getElementById("resourcePillBtn"),re=document.getElementById("toolsMenuBtn"),ie=document.getElementById("moreFilterBtn"),ue=document.getElementById("refreshBtn"),pe=document.getElementById("createBtn"),xe=document.querySelector(".filterbar"),Te=document.getElementById("filterTimePreset"),Se=document.getElementById("customTimeWrap"),ye=document.getElementById("filterCustomFrom"),Be=document.getElementById("filterCustomTo"),He=document.getElementById("filterTerminalOnly"),ze=document.getElementById("filterTagSelect"),at=document.getElementById("filterIncludeChildTags"),Ae=document.getElementById("filterSearch"),zt=document.getElementById("filterCountBadge"),Ne=document.getElementById("clearFilterBtn"),Ue=document.getElementById("activeFilterCount"),je=document.getElementById("archiveBoxBtn"),ot=document.getElementById("sessionLocalBtn"),Ye=document.getElementById("sessionLocalBadge"),mt=()=>{ue.innerHTML=`${ve("refresh",13)}<span>刷新</span>`,pe.innerHTML=`${ve("plus",13)}<span>新建</span>`,K.querySelectorAll("[data-menu-icon]").forEach(V=>{let de=V.dataset.menuIcon;if(de){let be=V.textContent||"";V.innerHTML=`${ve(de,14)}<span>${s(be)}</span>`}});let w={system:"monitor",light:"sun",dark:"moon"};K.querySelectorAll("[data-theme-pref]").forEach(V=>{let de=V.dataset.themePref,be=V.textContent||"";V.innerHTML=`${ve(w[de],12)}<span>${s(be)}</span>`})},dt=()=>{let w=Hi(),V=Qa();K.querySelectorAll("[data-theme-pref]").forEach(de=>{de.classList.toggle("active",de.dataset.themePref===w)}),re.title=`外观主题（${Ya(w,V)}）、调度管理、仓库与维护`};mt(),dt(),Fi(()=>{dt(),o==="timeline"&&t&&n&&oe(t)&&Ft()}),K.querySelectorAll("[data-theme-pref]").forEach(w=>{w.onclick=()=>{let V=w.dataset.themePref,de=Wi(V);M(`已切换主题：${Ya(V,de)}`)}}),ui();let Ge=w=>{for(let V of[Z,q,Y,se,K,le])V!==w&&V.classList.add("hidden")},wt=di({onLocateTask:w=>{o!=="board"&&(o="board",Ks("board"),Ft()),Za(p,w)||Ee(!0,!0).then(()=>{Za(p,w)})},onOpenTaskDetail:w=>{cn(w,!1)},onRollbackCheckpoint:w=>{zo(w),cn(w,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),Ee(!0,!1)}});e.setLiveEventCallbacks?.({onConnectionState:w=>{wt.setConnectionState(w)},onConnectedMeta:w=>{typeof w.latestSeq=="number"&&wt.setRepoMeta({latestSeq:w.latestSeq})},onActivity:w=>{wt.handleActivity(w)},onResyncRequired:w=>{wt.handleResyncRequired(w),Ee(!0,!0)}});let ln=()=>{xt(),Go(),ts(),Q.reset(),he.reset(),nt.resetCaches(),c=!1,d.clear(),g.clear(),f=null,W.clear(),l.selectedTagId=null,l.search="",ze.value="",Ae.value="",n=null,a=null,I="",A="",P="",$e.resetForRepositoryChange()},pt=ki(e,{onRepositoryChanged:async()=>{ln(),await Ee(!1,!0)},onUserConfigUpdated:async()=>{await Ee(!1,!0)}}),xt=()=>{r=null,Ko(),We("detailDrawer")};Je({id:"detailDrawer",onClose:xt,hasUnsavedChanges:Jo,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Je({id:"attachModal",onClose:()=>We("attachModal"),hasUnsavedChanges:()=>{let w=document.getElementById("attachModal");if(!w||w.classList.contains("hidden"))return!1;let V=document.getElementById("inAttachSessionId").value.trim(),de=document.getElementById("inAttachTitle").value.trim(),be=document.getElementById("inAttachDesc").value.trim();return!!(V||de||be)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Je({id:"perfPlanModal",onClose:()=>We("perfPlanModal")}),Je({id:"fastForwardModal",onClose:()=>We("fastForwardModal")});let we=()=>{pt.open(t,"user")},fe=Pi(e,async()=>{await Ee(!1,!0)},we),Ie=So(e,async w=>{w&&(g.clear(),f=null),await Ee(!1,!0)},we),Re=Bi(e,async()=>{await Ee(!1,!0)}),J=mi(e,async()=>{await Ee(!1,!0)},we),ae=ei(e),te=pi(e),Q=Ci(e,(w,V)=>{oe(t)&&fe.openCreate(t,null,{title:w,description:V})}),he=ai(e),Pe=xi(e,{onOpenUpdateFeedSettings:()=>{pt.open(t,"user")},onReconnectingChange:(w,V)=>{ee=w,X=V||"新版服务正在重启，预计 2~10 秒自动重连...";let de=(t?.snapshot?.scheduledTasks||[]).filter(be=>be.hasOverlapWarning);Kt(de)},onStatusLoaded:w=>{let V=document.getElementById("menuUpdateMeta");if(V){let de=Et(w.currentVersion);V.textContent=w.lastCheck?.hasUpdate?`${de} · 有新版`:de}},onUpdateCompleted:async()=>{await Ee(!1,!0)}}),Ce=Mi(e,{onLifecycleModeChange:(w,V)=>{b=w,D=V||"";let de=(t?.snapshot?.scheduledTasks||[]).filter(be=>be.hasOverlapWarning);Kt(de)},onRestartCompleted:async()=>{await Ee(!1,!0)}}),qe=$i(e,async()=>{await Ee(!1,!0)},w=>{cn(w,!1)},we),nt=Si(e,{onCountsChanged:(w,V)=>{let de=document.getElementById("menuSessionLocalMeta");de&&(de.textContent=V>0?`⚠ ${V} 待审`:w>0?`${w} 运行`:""),V>0?(Ye.textContent=String(V),Ye.classList.remove("hidden"),ot.classList.add("btn-warn")):w>0?(Ye.textContent=String(w),Ye.classList.remove("hidden"),ot.classList.remove("btn-warn")):(Ye.classList.add("hidden"),ot.classList.remove("btn-warn"))},onOpenLibrary:w=>{Ke(w)}}),$e=mr(e,{onLibraryChanged:async()=>{await Ee(!1,!0)},onStartSessionLocal:w=>{nt.open(w)},onSelectedRefChange:w=>{o==="workflows"&&Ks("workflows",w)},onOpenUserTierConfig:we});function Ke(w){w&&(u=w),o!=="workflows"?(o="workflows",Ks("workflows",w||$e.getSelectedRef()),Ft()):w&&(Ks("workflows",w),$e.openRef(w))}let it={onSelectTask:w=>{cn(w,!1)},onUpdateRuntime:async(w,V,de,be,Le,_e)=>{try{await e.updateRuntime(w,V,de,be,Le,_e),Le&&M("已手动解除合并独占锁"),_e!==void 0&&M(_e?"已暂停合并与测试队列":"已恢复合并与测试队列"),await Ee(!1,!0)}catch(lt){M(`更新运行配置失败：${lt.message}`)}},onProbeAntigravity:async()=>{try{let w=await e.probeAntigravity();return M(w.message||(w.connected?"Antigravity 连接正常":"Antigravity 未连接")),await Ee(!1,!0),w}catch(w){return M(`检测 Antigravity 连接失败：${w.message}`),null}},onConnectAntigravity:async w=>{try{let V=await e.connectAntigravity(w);return M(V.message||(V.connected?"Antigravity 已连接":"Antigravity 连接失败")),V.connected&&await Ee(!1,!0),V}catch(V){return M(`连接 Antigravity 失败：${V.message}`),null}},onProbeAdapter:async w=>{try{let V=await e.probeAdapter(w),de=V.connected?`${w} 连接正常`:`${w} 未连接`,be=typeof V.syncedModelCount=="number"&&V.syncedModelCount>0?`（已同步 ${V.syncedModelCount} 个模型）`:"";return M(`${V.message||de}${be}`),await Ee(!1,!0),V}catch(V){return M(`检测 ${w} 连接失败：${V.message}`),null}},onRefreshAdapterModels:async w=>{try{let V=await e.refreshAdapterModels(w),de=V.models?.length??0;return M(`已刷新 ${V.adapterName||w} 模型列表（共 ${de} 个模型）`),await Ee(!1,!0),V}catch(V){return M(`刷新 ${w} 模型失败：${V.message}`),null}},onApplyPerformancePreset:async w=>{try{let V=await e.applyPerformancePreset(w,!1);M(V.record.succeeded?`已应用性能预设「${V.record.presetName}」：${V.record.summary}`:`预设「${V.record.presetName}」部分失败：${V.record.errorMessage||V.record.summary}`),await Ee(!1,!0),dn(!0)}catch(V){M(`应用性能预设失败：${V.message}`)}},onOpenPerformancePlanModal:()=>{Ge(),rt()},onOpenTestProfilerModal:()=>{Ge(),oe(t)&&Q.open(t)},onShowToast:w=>{M(w)}},ht={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async w=>{let V=await e.setPerformancePlanEnabled(w);return await Ee(!0,!0),V},onSavePreset:async w=>{let V=await e.savePerformancePreset(w);return await Ee(!0,!0),V.snapshot},onDeletePreset:async w=>{let V=await e.deletePerformancePreset(w);return await Ee(!0,!0),V},onApplyPreset:async(w,V)=>{let de=await e.applyPerformancePreset(w,V);return await Ee(!0,!0),dn(!0),de},onSaveRule:async w=>{let V=await e.savePerformanceRule(w);return await Ee(!0,!0),V.snapshot},onDeleteRule:async w=>{let V=await e.deletePerformanceRule(w);return await Ee(!0,!0),V},onToggleRule:async(w,V)=>{let de=await e.togglePerformanceRule(w,V);return await Ee(!0,!0),de.snapshot},onApplyTemplate:async w=>{let V=await e.applyPerformanceTemplate(w);return await Ee(!0,!0),V},onConfirm:(w,V,de="确定",be=!1)=>Qe(V,w,de,be),onShowToast:w=>M(w)};async function rt(){Ve("perfPlanModal");try{t?.performancePlan&&Wt(t.performancePlan,ht);let w=await e.getPerformancePlans();Wt(w,ht)}catch(w){M(`加载性能计划失败：${w.message}`)}}function Tt(){if(!t||!t.snapshot){M("请先添加或选择一个 Git 仓库");return}let w=document.getElementById("fastForwardTargetHint");w&&(w.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Ve("fastForwardModal")}async function en(){try{if(!oe(t)){M("请先添加或选择一个 Git 仓库");return}o!=="board"&&(o="board"),c?Ft():(c=!0,await Ee(!1,!0)),window.requestAnimationFrame(()=>{_i(p,"archived")})}catch(w){M(`跳转归档区失败：${w.message}`)}}function Mn(w){let V=w.snapshot?(()=>{let{generatedAtUtc:de,...be}=w.snapshot;return be})():null;return JSON.stringify({hasActiveRepository:w.hasActiveRepository!==!1&&!!w.snapshot,activeRepositoryId:w.activeRepositoryId??null,repositories:w.repositories??[],userConfig:w.userConfig??null,snapshot:V,adapters:w.adapters,modelsByAdapter:w.modelsByAdapter,connectedWaiterTaskIds:w.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:w.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:w.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:w.pendingMergeRetryTaskIds,testQueue:w.testQueue,mergeQueue:w.mergeQueue,performancePlan:w.performancePlan})}function yn(w,V){if(t){M(`${w}：${V}`);return}gs(p),p.className="tree-page",p.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${s(w)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${s(V)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let de=document.getElementById("retryBootBtn");de&&(de.onclick=()=>{Ee(!1,!0)})}function oe(w){return!!(w&&w.hasActiveRepository!==!1&&w.snapshot)}function It(){if(!t)return;let w=t.repositories||[],V=document.getElementById("menuRepoMgrMeta");V&&(V.textContent=w.length>0?`${w.length} 仓库`:"未添加");let de=document.getElementById("menuPerfPlanMeta");if(de){let et=t.performancePlan;et?et.enabled?et.nextTrigger?de.textContent=`下次 ${et.nextTrigger.displayText}`:de.textContent=(et.presets||[]).length>0?`${et.presets.length} 预设`:"":de.textContent="已停用":de.textContent=""}if(!oe(t)){ke.textContent=w.length>0?`选择仓库 (${w.length}) ▾`:"+ 添加 / 新建仓库 ▾",ne.classList.remove("hidden"),xe.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),ee||b!=="normal"?Kt([]):v.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let et=(t.adapters||[]).filter(La=>La.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${et}/${(t.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",me.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),je.textContent="已归档 (0)",je.classList.add("hidden"),Ot(),se.classList.contains("hidden")||ka(se,t,it),Z.classList.contains("hidden")||Sa(Z,t,Ba);return}ne.classList.remove("hidden"),xe.classList.toggle("hidden",o==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:be,testQueue:Le,mergeQueue:_e}=t;ke.textContent=`${be.repositoryName} · ${be.baseBranch} ▾`;let lt=Math.max(1,be.totalLogicalProcessors??16),Oe=be.testMaxCpuCores??0,Xe=Oe>0&&Oe<lt?`${Oe}核`:"满核",vt=document.getElementById("slotLiveDot");vt.className=be.dispatchPaused?"live-dot is-warn":be.activeSlotCount>0?"live-dot is-run":"live-dot";let Bt=t.performancePlan?.currentMaxCpuPerformancePercent,Lt=Bt!=null&&Bt<100?` · CPU ${Bt}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${be.activeSlotCount}/${be.maxConcurrency} · ${Xe}${Lt}`;let kt=t.performancePlan?.recentEvents?.[0];j?kt&&kt.eventId!==O&&(O=kt.eventId,kt.triggerSource==="schedule"&&M(`性能计划已自动触发「${kt.presetName}」：${kt.summary}`)):(j=!0,O=kt?.eventId||null);let At=_e?.active,Me=_e?.queued?.length??0,tn=Le?.running||[],Jt=Le?.queued?.length??0,In=document.getElementById("queueLiveDot"),Bn=document.getElementById("queuePillText");me.classList.remove("is-active","is-test-running","is-warn");let De=!!(be.queuesPaused||_e?.queuesPaused||Le?.queuesPaused);if(At){me.classList.add("is-active"),In.className="live-dot is-merge";let et=Me+Jt;Bn.textContent=`合入 #${At.taskId} ${At.stageLabel}${et>0?` (+${et})`:""}`}else if(tn.length>0){me.classList.add("is-test-running"),In.className="live-dot is-test";let et=tn[0],La=(et.totalStepCount||0)>0?` ${Math.min(et.currentStepIndex||(et.completedStepCount||0)+1,et.totalStepCount)}/${et.totalStepCount}`:"",kr=et.estimatedRemainingMs?` ~${ct(et.estimatedRemainingMs)}`:"",po=Math.max(0,tn.length-1)+Jt+Me;Bn.textContent=`测试 #${et.taskId}${La}${kr}${po>0?` (+${po})`:""}`}else if(De&&!be.hibernateActive){me.classList.add("is-warn"),In.className="live-dot is-warn";let et=Me+Jt;Bn.textContent=et>0?`队列已暂停 (${et})`:"队列已暂停"}else Me>0||Jt>0?(me.classList.add("is-warn"),In.className="live-dot is-warn",Bn.textContent=`队列等待 ${Me+Jt}`):(In.className="live-dot",Bn.textContent="验证空闲");Ot();let $t=be.scheduledTasks||[],St=$t.filter(et=>et.hasOverlapWarning),nn=$t.filter(et=>et.enabled).length;document.getElementById("menuScheduleMeta").textContent=St.length>0?`⚠ ${St.length} 告警`:nn>0?`${nn} 启用`:"";let Pn=document.getElementById("toolsAlertBadge");St.length>0?(Pn.textContent=String(St.length),Pn.classList.remove("hidden")):Pn.classList.add("hidden");let ys=be.archivedTaskCount??0;je.textContent=`已归档 (${ys})`,je.classList.toggle("hidden",o!=="board");let Xn=an(be.tags||[]),Pa=l.selectedTagId!==null?String(l.selectedTagId):"";ze.innerHTML=['<option value="">全部标签</option>',...Xn.map(et=>`<option value="${et.tag.id}">${"　".repeat(et.depth)}${s(et.tag.name)}</option>`)].join(""),ze.value=Pa;let Zn=0;l.timePreset!=="all"&&Zn++,l.filterTerminalOnly||Zn++,l.includeChildTags||Zn++,Ue.textContent=String(Zn),Ue.classList.toggle("hidden",Zn===0);let wr=Zn>0||!!l.search.trim()||l.selectedTagId!==null;Ne.classList.toggle("hidden",!wr);let co=Array.isArray(be.tasks)?be.tasks:[],Ca=be.activeTotalTaskCount??co.filter(et=>!et.isArchived).length,uo=co.filter(et=>!et.isArchived).length;zt.textContent=uo===Ca?`活跃 ${Ca} 条`:`显示 ${uo} / ${Ca} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",o==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",o==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",o==="workflows"),Kt(St),vr(),Y.classList.contains("hidden")||Va(Y,t,it),se.classList.contains("hidden")||ka(se,t,it),Z.classList.contains("hidden")||Sa(Z,t,Ba)}function Kt(w){if(ee){v.classList.add("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ve("refresh",12)}<span>${s(X||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let Oe=v.querySelector("#alertOpenUpdateModalBtn");Oe&&(Oe.onclick=()=>Pe.open());return}if(b==="restarting"){v.classList.add("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${ve("refresh",12)}<span>${s(D||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let Oe=v.querySelector("#alertOpenSystemModalBtn");Oe&&(Oe.onclick=()=>Ce.open());return}if(b==="stopped"){v.classList.remove("is-reconnecting"),v.classList.remove("hidden"),v.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${ve("power",12)}<span>${s(D||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let Oe=v.querySelector("#alertOpenSystemModalBtn");Oe&&(Oe.onclick=()=>Ce.open());let Xe=v.querySelector("#alertReconnectSystemBtn");Xe&&(Xe.onclick=()=>{Ce.reconnect()});return}if(v.classList.remove("is-reconnecting"),!t||!oe(t)){v.classList.add("hidden"),v.innerHTML="";return}let{snapshot:V}=t,de=[];!!(V.queuesPaused||t.mergeQueue?.queuesPaused||t.testQueue?.queuesPaused)&&!V.hibernateActive&&de.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${ve("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),V.mergeLockTaskId&&de.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${V.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${ve("lock",12)}<span>合并独占中 #${V.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let Oe of w)de.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${Oe.lastTaskId||0}" title="${s(Oe.overlapWarningMessage||"")}">
          ${ve("alert",12)}<span>定时「${s(Oe.name)}」阻塞（跳 ${Oe.skippedCount} 次）</span>
        </button>
      `);let Le=V.staleSessionTaskIds||[];if(Le.length>0&&de.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${Le[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${ve("alert",12)}<span>${Le.length} 个会话空闲疑卡住（#${Le.slice(0,3).join(", #")}${Le.length>3?"…":""}）</span>
        </button>
      `),de.length===0){v.classList.add("hidden"),v.innerHTML="";return}v.classList.remove("hidden"),v.innerHTML=`
      <div class="alert-strip-items">${de.join("")}</div>
      ${w.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let _e=v.querySelector("#alertResumeQueuesBtn");_e&&(_e.onclick=()=>{it.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),v.querySelectorAll("[data-alert-unlock-lock]").forEach(Oe=>{Oe.onclick=()=>{let Xe=Number(Oe.dataset.alertUnlockLock);(async()=>await Qe(`确定手动解除工单 #${Xe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&it.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),v.querySelectorAll("[data-alert-schedule-task]").forEach(Oe=>{Oe.onclick=()=>{let Xe=Number(Oe.dataset.alertScheduleTask);Xe>0?cn(Xe,!1):t&&qe.open(t)}}),v.querySelectorAll("[data-alert-jump-task]").forEach(Oe=>{Oe.onclick=()=>{cn(Number(Oe.dataset.alertJumpTask),!1)}});let lt=v.querySelector("#alertOpenScheduleBtn");lt&&(lt.onclick=()=>{t&&qe.open(t)})}function Gt(){return _||C?.lastSuspendReport||null}function qt(){let w=oe(t)?t.snapshot:null,V=!!w?.hibernateActive,de=w?.userPausedTaskCount??0,be=!!C?.hibernateActive,Le=C?.userPausedTaskCount??0,_e=V||be,lt=Math.max(de,Le),Oe=_e?Gt():null,Xe=_e?C?.manualStopRequired!==void 0?C.manualStopRequired:Oe?.manualStopRequired||[]:[],vt=_e?C?.pendingMerges!==void 0?C.pendingMerges:Oe?.pendingMerges||[]:[],Bt=_e&&Oe?Oe.errors||[]:[],Lt=C?C.activeMergeCount:w?.activeMergeTaskId?1:0,kt=C?C.activeTestCount:t?.testQueue?.running?.length??0,At=C?C.runningTaskCount:(w?.tasks||[]).filter(Jt=>!Jt.isArchived&&Jt.executionMode!=="ExternalSession"&&(Jt.status==="Running"||Jt.status==="Planning")).length,Me=[];Xe.length>0&&Me.push(`${Xe.length} 个会话需人工停止`),(vt.length>0||Lt>0)&&Me.push(`${Math.max(vt.length,Lt)} 个原子合并进行中`),kt>0&&Me.push(`${kt} 个测试仍在运行`),_e&&At>0&&Me.push(`${At} 个运行中工单未挂起`);let tn=_e&&Me.length===0&&(C?C.safeToShutdown:!0);return{activeRepo:w,isHibernated:_e,userPausedCount:lt,report:Oe,manualStops:Xe,pendingMerges:vt,errors:Bt,activeMerges:Lt,activeTests:kt,runningTasks:At,unsafeReasons:Me,safeToShutdown:tn,hibernatedRepoCount:C?.hibernatedRepoCount??(V?1:0),totalRepoCount:C?.totalRepoCount??(t?.repositories?.length||(w?1:0))}}function Ot(){let w=qt(),de=w.totalRepoCount>0||!!w.activeRepo||w.isHibernated||w.userPausedCount>0;if(y.classList.toggle("hidden",!de),y.disabled=L!==null,L==="suspend"?(y.innerHTML=`${ve("moon",12)}<span>休眠中…</span>`,y.className="btn btn-hibernate-active btn-sm"):L==="resume"?(y.innerHTML=`${ve("play",12)}<span>恢复中…</span>`,y.className="btn btn-hibernate-active btn-sm"):w.isHibernated||w.userPausedCount>0?(y.innerHTML=`${ve("play",12)}<span>恢复全部</span>`,y.className="btn btn-hibernate-active btn-sm",y.title=`一键恢复全部已休眠仓库与 ${w.userPausedCount} 个已挂起会话`):(y.innerHTML=`${ve("moon",12)}<span>休眠</span>`,y.className="btn btn-sm",y.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!w.activeRepo||w.activeRepo.hibernateActive?H.classList.add("hidden"):(H.classList.remove("hidden"),H.disabled=L!==null,H.innerHTML=w.activeRepo.dispatchPaused?`${ve("play",12)}<span>恢复派发</span>`:`${ve("pause",12)}<span>仅停派发</span>`,H.className=w.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",H.title=w.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(w.isHibernated||w.userPausedCount>0||w.manualStops.length>0||w.pendingMerges.length>0)){R.classList.add("hidden"),R.innerHTML="";return}let Le=w.manualStops.length+w.pendingMerges.length+w.errors.length;R.classList.remove("hidden"),R.classList.toggle("is-unsafe",w.isHibernated&&!w.safeToShutdown);let _e=w.totalRepoCount>1?`（${w.hibernatedRepoCount}/${w.totalRepoCount} 仓库已冻结）`:"",lt=w.isHibernated?w.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${s(w.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',Oe=w.isHibernated?`💤 全局休眠中${_e}`:"💤 存在待续跑的休眠会话";R.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${s(Oe)}</span>
        <span>已挂起 <strong>${w.userPausedCount}</strong> 个会话</span>
        ${lt}
      </div>
      <div class="hibernate-banner-actions">
        ${Le>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${Le})</button>`:w.report||C?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${L!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let Xe=R.querySelector("#hibernateBannerDetailBtn");Xe&&(Xe.onclick=()=>jt());let vt=R.querySelector("#hibernateBannerRefreshBtn");vt&&(vt.onclick=()=>{dn(!1)});let Bt=R.querySelector("#hibernateBannerResumeBtn");Bt&&(Bt.onclick=()=>{vs()})}function Ut(){let w=qt(),V=w.report,de=C,be=document.getElementById("hibernateReportSub");be&&(be.textContent=w.isHibernated?w.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let Le=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${de?`${de.hibernatedRepoCount}/${de.totalRepoCount}`:V?.pausedRepoCount??w.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${w.userPausedCount}</span>
          ${V?`<span class="tag">已中止测试：${V.cancelledTestRunCount}</span>`:""}
          ${V?`<span class="tag">已排空合并：${V.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${w.safeToShutdown?"is-safe":"is-unsafe"}">
          ${w.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,_e=w.manualStops.length>0?`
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
      `:"",Xe=V?.suspendedTasks||[],vt=Xe.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${Xe.length}）</div>
          ${Xe.map(Me=>`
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
      `:"",Bt=!_e&&!lt&&!Oe&&!vt?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";B.innerHTML=`
      ${Le}
      ${_e}
      ${lt}
      ${Oe}
      ${vt}
      ${Bt}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${w.isHibernated||w.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${L!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,B.querySelectorAll(".hib-copy-sid-btn").forEach(Me=>{Me.onclick=()=>{let tn=Me.dataset.sid||"";tn&&gt(tn,"已复制会话 ID")}});let Lt=B.querySelector("#hibModalRefreshBtn");Lt&&(Lt.onclick=()=>{dn(!1).then(()=>Ut())});let kt=B.querySelector("#hibModalResumeBtn");kt&&(kt.onclick=()=>{We("hibernateReportModal"),vs()});let At=B.querySelector("#hibModalCloseBtn");At&&(At.onclick=()=>We("hibernateReportModal"))}function jt(){Ut(),Ve("hibernateReportModal")}Je({id:"hibernateReportModal",onClose:()=>We("hibernateReportModal")}),z.onclick=()=>We("hibernateReportModal");async function dn(w=!0){if(U)return C;U=!0;try{let V=await e.getHibernateStatus({scope:"all"});if(C=V,_=V.hibernateActive?V.lastSuspendReport??null:null,Ot(),!w){let de=qt();M(V.hibernateActive?de.safeToShutdown?`休眠状态已刷新：已挂起 ${V.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${de.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return V}catch(V){return w||M(`查询休眠状态失败：${V.message}`,{isError:!0}),null}finally{U=!1}}async function En(){if(!(L||!await Qe("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){L="suspend",Ot();try{let V=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(_=V,await Promise.all([dn(!0),Ee(!1,!0)]),(V.manualStopRequired?.length??0)>0||(V.pendingMerges?.length??0)>0||(V.errors?.length??0)>0||!V.safeToShutdown)M(`已休眠 ${V.suspendedTaskCount} 个会话，存在 ${(V.manualStopRequired?.length??0)+(V.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),jt();else{let be=V.cancelledTestRunCount>0?`、中止 ${V.cancelledTestRunCount} 个测试`:"",Le=V.drainedMergeCount>0?`、排空 ${V.drainedMergeCount} 个合并`:"";M(`💤 已全局休眠：挂起 ${V.suspendedTaskCount} 个会话${be}${Le}，当前可安全关机`,{durationMs:5e3})}}catch(V){M(`全局休眠失败：${V.message}`,{isError:!0})}finally{L=null,Ot()}}}async function vs(){if(!L){L="resume",Ot();try{let w=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});_=null,await Promise.all([dn(!0),Ee(!1,!0)]);let V=[];w.resumedInPlaceCount>0&&V.push(`原地续跑 ${w.resumedInPlaceCount}`),w.resumedFreshSessionCount>0&&V.push(`新会话续跑 ${w.resumedFreshSessionCount}`),w.deferredByConcurrencyCount>0&&V.push(`并发延后 ${w.deferredByConcurrencyCount}`);let de=V.length>0?`（${V.join("、")}）`:"";w.errors?.length>0?M(`已恢复 ${w.resumedRepoCount} 个仓库${de}，但有 ${w.errors.length} 项错误：${w.errors[0]}`,{isError:!0,durationMs:6e3}):M(`▶ 已恢复 ${w.resumedRepoCount} 个仓库${de}`,{durationMs:4500})}catch(w){M(`恢复休眠失败：${w.message}`,{isError:!0})}finally{L=null,Ot()}}}function vr(){if(!t||!oe(t)||o!=="board"){F.classList.add("hidden"),F.innerHTML="";return}let w=t.snapshot.tasks||[],V=new Map(w.map(De=>[De.id,De]));for(let De of[...g])V.has(De)||g.delete(De);if(g.size===0){F.classList.add("hidden"),F.innerHTML="";return}let de=[...g].map(De=>V.get(De)).filter(De=>!!De),be=de.filter(De=>De.status!=="Done"&&De.status!=="Cancelled"),Le=de.filter(De=>!De.isArchived&&De.status==="Draft"),_e=de.filter(De=>!De.isArchived&&(De.status==="Failed"||De.status==="Cancelled")),lt=de.filter(De=>!De.isArchived),Oe=de.filter(De=>!!De.isArchived),Xe=de.filter(De=>!De.isArchived&&De.status!=="Done"&&De.status!=="Cancelled"),vt=w.filter(De=>!De.isArchived&&["Draft","Blocked","Queued"].includes(De.status));F.classList.remove("hidden"),F.innerHTML=`
      <div class="batch-bar-left">
        <span class="batch-count-pill">已选 <strong>${de.length}</strong> 条工单</span>
        ${vt.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${vt.length})</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${w.length})</button>
        <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
      </div>
      <div class="batch-bar-actions">
        <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${be.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${ve("edit",12)}<span>批量编辑${be.length>0?` (${be.length})`:""}</span></button>
        ${Le.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${ve("play",12)}<span>发布 (${Le.length})</span></button>`:""}
        ${_e.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${ve("rotate-ccw",12)}<span>重激活 (${_e.length})</span></button>`:""}
        ${lt.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${ve("archive",12)}<span>归档 (${lt.length})</span></button>`:""}
        ${Oe.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${ve("archive-restore",12)}<span>恢复 (${Oe.length})</span></button>`:""}
        ${Xe.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${ve("x",12)}<span>撤销 (${Xe.length})</span></button>`:""}
      </div>
    `;let Bt=F.querySelector("#batchSelectNotStartedBtn");Bt&&(Bt.onclick=()=>{g.clear();for(let De of vt)g.add(De.id);Ft()}),F.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let De of w)g.add(De.id);Ft()},F.querySelector("#batchClearSelectionBtn").onclick=()=>{g.clear(),f=null,Ft()};let Lt=F.querySelector("#batchOpenEditBtn");Lt&&(Lt.onclick=()=>{t&&de.length>0&&Ie.open(t,de)});let kt=F.querySelector("#batchPublishBtn");kt&&(kt.onclick=()=>{(async()=>{try{let De=await e.batchUpdateTasks({taskIds:Le.map($t=>$t.id),publishDrafts:!0});M(De.message||`已批量发布 ${De.updatedCount} 条草稿工单`),g.clear(),await Ee(!1,!0)}catch(De){M(`批量发布失败：${De.message}`)}})()});let At=async(De,$t,St)=>{let nn=0,Pn=[];for(let ys of De)try{await St(ys),nn++}catch(Xn){let Pa=Xn instanceof Error?Xn.message:String(Xn);console.warn(`[AgentBoard] 批量${$t}工单 #${ys.id} 失败:`,Xn),Pn.push(`#${ys.id}: ${Pa}`)}return{okCount:nn,failures:Pn}},Me=(De,$t,St)=>{if(St.length===0)return`已批量${De} ${$t} 条工单`;let nn=St.slice(0,3).join("；"),Pn=St.length>3?` 等 ${St.length} 项`:"";return`已${De} ${$t} 条工单，${St.length} 条失败（${nn}${Pn}）`},tn=F.querySelector("#batchRetryBtn");tn&&(tn.onclick=()=>{(async()=>{let{okCount:De,failures:$t}=await At(_e,"重新激活",St=>e.retryTask(St.id));M(Me("重新激活",De,$t)),g.clear(),await Ee(!1,!0)})()});let Jt=F.querySelector("#batchArchiveBtn");Jt&&(Jt.onclick=()=>{(async()=>{if(await Qe(`确定批量归档已选的 ${lt.length} 条工单吗？`,"批量归档工单","确认归档"))try{let $t=lt.map(nn=>nn.id),St=await e.archiveTasksBatch($t,!0);r!==null&&$t.includes(r)&&xt(),M(St.message||`已批量归档 ${$t.length} 条工单`),g.clear(),await Ee(!1,!0)}catch($t){M(`批量归档失败：${$t.message}`)}})()});let In=F.querySelector("#batchUnarchiveBtn");In&&(In.onclick=()=>{(async()=>{try{let De=Oe.map(St=>St.id),$t=await e.archiveTasksBatch(De,!1);M($t.message||`已批量恢复 ${De.length} 条工单`),g.clear(),await Ee(!1,!0)}catch(De){M(`批量恢复失败：${De.message}`)}})()});let Bn=F.querySelector("#batchCancelBtn");Bn&&(Bn.onclick=()=>{(async()=>{if(!await Qe(`确定批量撤销已选的 ${Xe.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let{okCount:$t,failures:St}=await At(Xe,"撤销",nn=>e.cancelTask(nn.id,"KeepDependentsBlocked",!1));M(Me("撤销",$t,St)),g.clear(),await Ee(!1,!0)})()})}function Ft(){if(t){if(It(),o==="workflows"){F.classList.add("hidden"),gs(p);let w=u;u=null,h?($e.updateBoardState(t),w&&$e.openRef(w)):(h=!0,$e.mount(p,t,w)),Kn();return}if(h&&($e.unmount(),h=!1),!oe(t)){F.classList.add("hidden"),gs(p),wi(p,t,e,{onRepositoryChanged:async()=>{ln(),await Ee(!1,!0)},onUserConfigUpdated:async()=>{await Ee(!1,!0)},onOpenWorkflowLibrary:()=>{Ke()},onOpenSessionLocal:()=>{nt.open()}});return}o==="board"?Vi(p,t,{archivedSectionExpanded:c,collapsedTaskIds:d,selectedTaskIds:g},{onSelectTask:w=>{cn(w,!1)},onToggleTaskSelection:(w,V,de,be)=>{if(de&&f!==null&&be.length>0){let Le=be.indexOf(f),_e=be.indexOf(w);if(Le>=0&&_e>=0){let lt=Math.min(Le,_e),Oe=Math.max(Le,_e);for(let Xe=lt;Xe<=Oe;Xe++)V?g.add(be[Xe]):g.delete(be[Xe])}else V?g.add(w):g.delete(w)}else V?g.add(w):g.delete(w);f=w,Ft()},onToggleSectionSelection:(w,V)=>{for(let de of w)V?g.add(de):g.delete(de);Ft()},onOpenTaskFolder:w=>{(async()=>{try{let V=await e.openTaskStorageFolder(w);M(V.message||`已打开工单 #${w} 文件空间`)}catch(V){M(`打开文件空间失败：${V.message}`)}})()},onForceWake:w=>{(async()=>{try{await e.forceWake(w,"用户从看板卡片点击强制唤醒"),M(`工单 #${w} 已强制唤醒`),await Ee(!1,!0)}catch(V){M(`强制唤醒失败：${V.message}`)}})()},onApprovePlan:w=>{(async()=>{let V=t?.snapshot?.tasks?.find(de=>de.id===w);try{await e.approvePlan(w,!0,{expectedRevision:V?.revision,expectedPlanSha256:V?.currentPlanSha256??void 0}),M(`工单 #${w} 已批准并开工`),await Ee(!1,!0)}catch(de){await hn(de,{actionLabel:`批准工单 #${w} 方案`,onRefresh:()=>Ee(!1,!0)})||M(`批准失败：${de.message}`)}})()},onCompleteManualTask:w=>{(async()=>{let V=t?.snapshot?.tasks?.find(be=>be.id===w);if(await Qe(`确认人工参与工单 #${w}${V?`《${V.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(w,"人工确认完成"),M(`人工参与工单 #${w} 已确认完成`),await Ee(!1,!0)}catch(be){M(`标记完成失败：${be.message}`)}})()},onRetryTask:w=>{(async()=>{try{await e.retryTask(w),M(`工单 #${w} 已重新激活`),await Ee(!1,!0)}catch(V){M(`重新激活失败：${V.message}`)}})()},onStartTaskNow:w=>{(async()=>{try{await e.startTaskNow(w),M(`工单 #${w} 已手动开始执行`),await Ee(!1,!0)}catch(V){M(`手动开始执行失败：${V.message}`)}})()},onArchiveTask:(w,V)=>{(async()=>{try{let de=await e.archiveTask(w,V);M(de.message||(V?`工单 #${w} 已归档`:`工单 #${w} 已取消归档`)),V&&r===w&&xt(),await Ee(!1,!0)}catch(de){M(`归档操作失败：${de.message}`)}})()},onBulkArchiveDone:w=>{w.length&&(async()=>{M(`正在归档 ${w.length} 条已完成工单...`);try{let V=await e.archiveTasksBatch(w,!0);r!==null&&w.includes(r)&&xt(),M(V.message||`已归档 ${V.archivedTaskCount??w.length} 条已完成工单`),await Ee(!1,!0)}catch(V){M(`批量归档失败：${V.message}`)}})()},onToggleTreeNode:w=>{d.has(w)?d.delete(w):d.add(w),Ft()},onSetTreeCollapsedAll:(w,V)=>{for(let de of w)V?d.add(de):d.delete(de);Ft()},onToggleArchivedSection:()=>{c=!c,Ee(!1,!0)}}):(gs(p),n?Ji(p,n,t.snapshot.tags||[],{onSelectTask:w=>{cn(w,!1)},includeArchived:m,onToggleIncludeArchived:()=>{m=!m,Ee(!1,!0)},rangePreset:l.timePreset!=="all"?l.timePreset==="custom"?"custom":l.timePreset:E,onChangeRangePreset:w=>{E=w,l.timePreset!=="all"&&(l.timePreset="all",Te.value="all",Se.classList.add("hidden")),Ee(!1,!0)},ledgerReport:a}):(p.className="tree-page",p.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),Kn(),fe.refresh(t),Ie.refresh(t),Re.refresh(t),J.refresh(t),qe.refresh(t)}}function yr(w,V){if(W.delete(w),W.set(w,V),W.size>40){let de=W.keys().next().value;de!==void 0&&W.delete(de)}}function br(w){let V=t?.snapshot;if(!V)return null;let de=V.tasks||[],be=de.find(Me=>Me.id===w);if(!be)return null;let Le=new Map(de.map(Me=>[Me.id,Me])),_e=new Map((V.tags||[]).map(Me=>[Me.id,Me])),lt=be.parentTaskId?Le.get(be.parentTaskId)??null:null,Oe=de.filter(Me=>Me.parentTaskId===w),Xe=de.filter(Me=>(Me.dependencyIds||[]).includes(w)),vt=(be.dependencyIds||[]).map(Me=>Le.get(Me)).filter(Me=>!!Me).map(Me=>({taskId:Me.id,title:Me.title,status:Me.status,mergedCommitHash:Me.mergedCommitHash??null})),Bt=(be.tagIds||[]).map(Me=>_e.get(Me)).filter(Me=>!!Me),Lt=t?.testQueue,At=[...Lt?.running||[],...Lt?.queued||[],...Lt?.recentCompleted||[]].find(Me=>Me.taskId===w)??null;return{detail:{task:be,parentTask:lt,subtasks:Oe,subtaskProgress:V.subtaskProgressByTaskId?.[String(w)]??null,tags:Bt,prerequisites:vt,dependents:Xe,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:V.unreadMessageCounts?.[String(w)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(w),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(w),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(w),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(w),isStaleSession:(V.staleSessionTaskIds||[]).includes(w),sessionActivity:V.sessionActivities?.[String(w)]??null,latestTestRun:At}}function Ia(w){if(!w?.detail?.task)throw new Error("工单详情数据不完整");let V=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),de=t?.mergeQueue?.active??null,be=t?.mergeQueue?.queued?.find(Le=>Le.taskId===w.detail.task.id);Qo(w,e,{onRefresh:()=>Ee(!0,!0),onSelectTask:Le=>{cn(Le,!1)},onEditTask:(Le,_e)=>{t&&fe.openEdit(t,Le,_e)},onCreateSubtask:Le=>{t&&fe.openCreate(t,Le)},onOpenDocument:Le=>{ae.openDocument(Le)},onOpenTaskLogs:Le=>{te.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let _e=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;te.openLogFile("test",_e)},onCloseDrawer:xt},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:V,activeMerge:de,mergeQueueEntry:be,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),Kn()}async function cn(w,V){if(V){let be=document.getElementById("detailDrawer");if(!be||be.classList.contains("hidden"))return}let de=++S;if(r=w,!V){let be=W.get(w),Le=!1;if(be)try{Ia(be),Le=!0}catch{W.delete(w)}if(!Le)try{let _e=br(w);if(_e){Ia(_e);let lt=document.getElementById("detailSlotEvents");lt&&(lt.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let be=await e.getTask(w);if(de!==S||r!==w)return;if(!be?.detail?.task)throw new Error("服务端返回的工单详情格式异常");Ia(be),yr(w,be)}catch(be){if(ee||b!=="normal")return;!V&&de===S&&r===w&&M(`读取详情失败：${be.message}`)}}async function Ee(w=!1,V=!1){if(!(w&&b==="stopped")){if(x){$=!0,N=N||V,k=k&&w;return}x=!0;try{let de=Ha(l,c),be=await e.getSnapshot(de),Le=Mn(be),_e=V||!t||Le!==I;t=be,I=Le,wt.setRepoMeta({repoName:be.snapshot?.repositoryName||"",boardRevision:typeof be.boardRevision=="number"?be.boardRevision:(be.snapshot?.tasks||[]).reduce((Xe,vt)=>Xe+(vt.revision??1),0),latestSeq:be.latestActivitySeq});let lt=!1;if(o==="timeline"&&oe(t)){let Xe=l.timePreset==="all"?{...l,timePreset:E}:l,vt=Ha(Xe,m),[Bt,Lt]=await Promise.all([e.getTimeline(vt),e.getLedgerAnalytics({fromUtc:vt.fromUtc,toUtc:vt.toUtc}).catch(()=>null)]),kt=JSON.stringify(Bt),At=JSON.stringify(Lt);lt=V||!n||kt!==A||At!==P,n=Bt,a=Lt,A=kt,P=At}_e||lt?Ft():It(),(oe(t)&&(!!t.snapshot.hibernateActive||(t.snapshot.userPausedTaskCount??0)>0)||C?.hibernateActive||(C?.userPausedTaskCount??0)>0)&&dn(!0),r!==null&&oe(t)&&await cn(r,!0),o==="workflows"&&h&&$e.refreshCatalogOnly(),nt.refreshIfOpen()}catch(de){if(ee||b!=="normal")return;let be=de.message||String(de);t?w||M(`刷新失败：${be}`):yn("暂时无法读取 AgentBoard 数据（将自动重试）",be)}finally{if(x=!1,$){let de=k,be=N;$=!1,k=!0,N=!1,de&&b==="stopped"||Ee(de,be)}}}}let Yn=(w,V,de,be="auto")=>{let Le=w.classList.contains("hidden");if(Ge(w),!Le){w.classList.add("hidden");return}de&&de(),w.classList.remove("hidden"),hi(w,V,be)},Ba={onSwitchRepo:async w=>{try{let V=await e.switchRepository(w);M(`已切换仓库：${V.repository.name}`),ln(),await Ee(!1,!0)}catch(V){M(`切换仓库失败：${V.message}`)}},onOpenManager:w=>{pt.open(t,w)}};ke.onclick=w=>{w.stopPropagation(),Yn(Z,ke,()=>{t&&Sa(Z,t,Ba)},"left")},ge.onclick=w=>{w.stopPropagation(),Yn(q,ge,()=>{wt.renderPopover()},"right")},me.onclick=w=>{if(w.stopPropagation(),!oe(t)){pt.open(t,"repos");return}Yn(Y,me,()=>{t&&Va(Y,t,it)},"right")},G.onclick=w=>{w.stopPropagation(),Yn(se,G,()=>{t&&ka(se,t,it)},"right")},re.onclick=w=>{w.stopPropagation(),Yn(K,re,void 0,"right")},ie.onclick=w=>{w.stopPropagation(),Yn(le,ie,void 0,"left")},window.addEventListener("resize",()=>Ge()),document.addEventListener("click",w=>{let V=w.target;!Z.contains(V)&&!q.contains(V)&&!Y.contains(V)&&!se.contains(V)&&!K.contains(V)&&!le.contains(V)&&Ge()}),ue.onclick=()=>{Ee(!1,!0)},pe.onclick=()=>{Ge(),oe(t)&&fe.openCreate(t,null)},ot.onclick=()=>{Ge(),nt.open()},je.onclick=()=>{Ge(),en()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{Ge(),Ke()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{Ge(),nt.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{Ge(),pt.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{Ge(),rt()},document.getElementById("menuTestProfilerBtn").onclick=()=>{Ge(),oe(t)?Q.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{Ge(),he.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{Ge(),Tt()},document.getElementById("menuScheduleBtn").onclick=()=>{Ge(),oe(t)?qe.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{Ge(),oe(t)?Re.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{Ge(),oe(t)?J.open(t):M("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{Ge(),te.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{Ge(),Pe.open()},document.getElementById("menuSystemBtn").onclick=()=>{Ge(),Ce.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(Ge(),!oe(t)){M("请先添加或选择一个 Git 仓库");return}Ve("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>We("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>We("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>We("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>We("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>We("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let w=document.getElementById("confirmFastForwardBtn"),V=document.getElementById("fastForwardCleanUntracked").checked;w.disabled=!0,w.textContent="正在快进...",e.fastForwardMain(V).then(de=>(We("fastForwardModal"),M(de.message||"本地 main 已快进至远端"),Ee(!1,!0))).catch(de=>{M(`快进本地 main 失败：${de.message}`)}).finally(()=>{w.disabled=!1,w.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Js("detailDrawer","button")};let Nn=w=>{o!==w&&(o=w,Ks(w,w==="workflows"?$e.getSelectedRef():null),Ft(),w==="timeline"&&Ee(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Nn("board"),document.getElementById("viewTimelineBtn").onclick=()=>Nn("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Nn("workflows"),window.addEventListener("hashchange",()=>{let w=fr();w.view&&(w.view==="workflows"?Ke(w.ref):Nn(w.view))}),y.onclick=()=>{let w=qt();w.isHibernated||w.userPausedCount>0?vs():En()},H.onclick=()=>{if(!oe(t))return;let w=!t.snapshot.dispatchPaused;it.onUpdateRuntime(w).then(()=>{M(w?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(V=>{M(`更新派发状态失败：${V.message}`)})},Te.onchange=()=>{l.timePreset=Te.value,Se.classList.toggle("hidden",l.timePreset!=="custom"),Ee(!1,!0)},ye.onchange=()=>{l.customFrom=ye.value,Ee(!1,!0)},Be.onchange=()=>{l.customTo=Be.value,Ee(!1,!0)},He.onchange=()=>{l.filterTerminalOnly=He.checked,Ee(!1,!0)},ze.onchange=()=>{l.selectedTagId=ze.value?Number(ze.value):null,Ee(!1,!0)},at.onchange=()=>{l.includeChildTags=at.checked,Ee(!1,!0)},Ae.oninput=()=>{l.search=Ae.value,window.clearTimeout(T),T=window.setTimeout(()=>{Ee(!0,!0)},250)},Ne.onclick=()=>{l.timePreset="all",l.customFrom="",l.customTo="",l.filterTerminalOnly=!0,l.search="",l.selectedTagId=null,l.includeChildTags=!0,Te.value="all",Se.classList.add("hidden"),ye.value="",Be.value="",He.checked=!0,ze.value="",at.checked=!0,Ae.value="",Ee(!1,!0)},document.getElementById("attachForm").addEventListener("submit",w=>{w.preventDefault(),(async()=>{try{let V=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,We("attachModal"),M(`已绑定现有会话为工单 #${V.id}`),await Ee(!1,!0)}catch(V){M(`绑定失败：${V.message}`)}})()}),window.addEventListener("keydown",w=>{if(w.key==="Escape"){Ge(),ws()===null&&g.size>0&&(g.clear(),f=null,Ft());return}if(ws()!==null)return;let V=w.target?.tagName;V==="INPUT"||V==="TEXTAREA"||V==="SELECT"||w.ctrlKey||w.metaKey||w.altKey||(w.key==="/"?o!=="workflows"&&(w.preventDefault(),Ae.focus(),Ae.select()):w.key==="1"?Nn("board"):w.key==="2"?Nn("timeline"):w.key==="3"&&Nn("workflows"))}),window.addEventListener("error",w=>{yn("看板脚本运行异常",w.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",w=>{if(ee||b!=="normal")return;let V=w.reason instanceof Error?w.reason.message:String(w.reason??"未知异步错误");yn("看板异步请求异常",V)}),(async()=>{try{await e.connect(w=>{!w||typeof w!="object"||!("snapshot"in w)&&!("hasActiveRepository"in w)||(t=w,I=Mn(w),wt.setRepoMeta({repoName:w.snapshot?.repositoryName||"",boardRevision:typeof w.boardRevision=="number"?w.boardRevision:(w.snapshot?.tasks||[]).reduce((V,de)=>V+(de.revision??1),0),latestSeq:w.latestActivitySeq}),Ft())},()=>{Ee(!0,!1)},w=>{let V=document.getElementById("bootSubText");V&&!t&&(V.textContent=w)}),t||await Ee(!1,!0),Pe.loadInitialStatus(),dn(!0)}catch(w){yn("连接 AgentBoard 失败",w.message||String(w))}})()}function hr(e,t,n){let a=new Error(e);if(typeof n=="number"&&(a.status=n),!t)return a;let r=t.details&&typeof t.details=="object"?t.details:void 0;typeof t.code=="string"&&t.code.trim()&&(a.code=t.code.trim()),typeof t.actualSourceSha256=="string"&&t.actualSourceSha256.trim()&&(a.actualSourceSha256=t.actualSourceSha256.trim()),typeof t.taskId=="number"?a.taskId=t.taskId:typeof r?.taskId=="number"&&(a.taskId=r.taskId),typeof t.expectedRevision=="number"?a.expectedRevision=t.expectedRevision:typeof r?.expectedRevision=="number"&&(a.expectedRevision=r.expectedRevision),typeof t.currentRevision=="number"?a.currentRevision=t.currentRevision:typeof r?.currentRevision=="number"&&(a.currentRevision=r.currentRevision),typeof t.lastReason=="string"&&(a.lastReason=t.lastReason),typeof t.retryable=="boolean"?a.retryable=t.retryable:typeof r?.retryable=="boolean"&&(a.retryable=r.retryable),typeof t.checkpointId=="string"?a.checkpointId=t.checkpointId:typeof r?.checkpointId=="string"&&(a.checkpointId=r.checkpointId),typeof t.expectedFingerprint=="string"?a.expectedFingerprint=t.expectedFingerprint:typeof r?.expectedFingerprint=="string"&&(a.expectedFingerprint=r.expectedFingerprint),typeof t.currentFingerprint=="string"?a.currentFingerprint=t.currentFingerprint:typeof r?.currentFingerprint=="string"&&(a.currentFingerprint=r.currentFingerprint);let i=Array.isArray(t.divergedFiles)?t.divergedFiles:Array.isArray(r?.divergedFiles)?r.divergedFiles:void 0;return i&&(a.divergedFiles=i.map(String)),r&&(a.details=r),a}function Ct(e){let t=new URLSearchParams;for(let[a,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(a,r.join(",")):t.set(a,String(r)));let n=t.toString();return n?`?${n}`:""}async function ce(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),a=await n.text(),r={};if(a)try{r=JSON.parse(a)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let i=typeof r.error=="string"&&r.error||`请求失败（HTTP ${n.status}）`;throw hr(i,r,n.status)}return r}var Ea=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",a=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let r=JSON.parse(a.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>0&&(this.lastEventSeq===null||r.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onConnectedMeta?.(r)}catch{}}),n.addEventListener("board_activity",a=>{if(!this.autoSyncStopped)try{let r=a,i=JSON.parse(r.data||"{}"),o=typeof i.seq=="number"?i.seq:Number(r.lastEventId||0);if(Number.isFinite(o)&&o>0){if(this.lastEventSeq!==null&&o<=this.lastEventSeq)return;this.lastEventSeq=o,i.seq=o}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",a=>{if(!this.autoSyncStopped){try{let r=JSON.parse(a.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>=0&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onResyncRequired?.(r)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ce(`/api/board${Ct(t)}`)}listArchivedTasks(t){return ce(`/api/tasks/archived${Ct(t)}`)}getTask(t){return ce(`/api/tasks/${t}`)}createTask(t){return ce("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ce(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ce("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ce("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ce(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ce(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,a){let r={launchNewSession:n};return a?.expectedRevision!==void 0&&(r.expectedRevision=a.expectedRevision),a?.expectedPlanSha256&&(r.expectedPlanSha256=a.expectedPlanSha256),ce(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(r)})}getTaskGovernance(t){return ce(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return ce(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return ce(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return ce(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,a=!1){return ce(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...a?{force:!0}:{}})})}submitForMerge(t,n,a=!1,r){return ce(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:a,...r?.skipTestCheck!==void 0?{skipTestCheck:r.skipTestCheck}:{},...r?.selfReviewSummary!==void 0?{selfReviewSummary:r.selfReviewSummary}:{},...r?.reviewFindings!==void 0?{reviewFindings:r.reviewFindings}:{},...r?.walkthroughDocPath!==void 0?{walkthroughDocPath:r.walkthroughDocPath}:{},...r?.walkthroughContent!==void 0?{walkthroughContent:r.walkthroughContent}:{},...r?.unresolved!==void 0?{unresolved:r.unresolved}:{}})})}completeTask(t,n,a){return ce(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:a?.trim()||void 0})})}launchAssistSession(t,n){return ce(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return ce(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ce(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ce(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ce(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,a=!1){return ce(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:a})})}archiveTasksBatch(t,n){return ce("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,a,r){return ce(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:a,...r?{reason:r}:{}})})}listWorkflows(t={}){return ce(`/api/workflows${Ct(t)}`)}getWorkflow(t){return ce(`/api/workflows/item${Ct({ref:t})}`)}parseWorkflow(t){return ce("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ce("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ce("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ce("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ce("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ce(`/api/workflows/item${Ct({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ce(`/api/skills${Ct(t)}`)}getWorkflowSchema(){return ce("/api/workflows/schema")}getWorkflowAnalytics(t={}){return ce(`/api/workflows/analytics${Ct({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listWorkflowRuns(t={}){return ce(`/api/workflows/runs${Ct({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ce("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ce(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ce(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ce(`/api/analytics/timeline${Ct(t)}`)}getLedgerAnalytics(t={}){return ce(`/api/analytics/ledger${Ct(t)}`)}inspectCommits(t){return ce(`/api/tasks/${t}/commits`)}sendMessage(t,n,a,r){return ce(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:a,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ce(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return ce(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return ce(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let a=new FormData;a.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&a.append("taskId",String(n.taskId)),n?.caption&&a.append("caption",n.caption),n?.relativePath&&a.append("relativePath",n.relativePath),n?.overwrite&&a.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:a}),i=await r.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw r.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${r.status}）`)}if(!r.ok)throw new Error(typeof o.error=="string"&&o.error||`上传附件失败（HTTP ${r.status}）`);return o}deleteAttachment(t){return ce(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,a=document.createElement("a");a.href=`${n}?download=1`,a.download=t.fileName||"attachment",a.rel="noopener",document.body.appendChild(a),a.click(),a.remove()}encodeTaskFileUrl(t,n){let a=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${a}`}listTaskFiles(t){return ce(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ce(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ce(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,a){return ce(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(a)})}deleteTaskFile(t,n){return ce(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,a){let r=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${r}?download=1`,i.download=a||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return ce(`/api/logs${Ct(t)}`)}listLogFiles(t="all"){return ce(`/api/logs/files${Ct({kind:t})}`)}readLogFileTail(t,n,a=400){return ce(`/api/logs/files/content${Ct({kind:t,file:n,tailLines:a})}`)}createTag(t){return ce("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ce(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ce(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ce("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,a,r){return ce("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:a,description:r})})}deleteModel(t,n){return ce(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,a,r,i,o){return ce("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:a,testMaxCpuCores:r,clearMergeLock:i,queuesPaused:o})})}async listOrphanWorktrees(){let t=await ce("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ce("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ce("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ce("/api/performance-plans")}setPerformancePlanEnabled(t){return ce("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ce("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ce(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ce(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ce("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ce(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ce(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ce("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ce("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ce(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ce(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ce(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ce(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ce(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ce("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ce("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ce(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ce(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ce("/api/repos")}addOrCreateRepository(t){return ce("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ce(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ce(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ce(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ce("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ce(`/api/fs/browse${Ct({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ce("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ce("/api/update/status")}checkForUpdates(){return ce("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ce("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ce("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ce("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ce("/api/system/status")}restartSystem(){return ce("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ce("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return ce(`/api/system/hibernate-status${Ct({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return ce("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return ce("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return ce(`/api/tests/profiler${Ct({top:t,recentRuns:n})}`)}previewSmartTest(t){return ce(`/api/tests/smart-config/preview${Ct({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ce("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return ce(`/api/extensions${Ct({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return ce(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return ce("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return ce("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return ce("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return ce(`/api/extensions/jobs${Ct({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};gr(new Ea);})();
