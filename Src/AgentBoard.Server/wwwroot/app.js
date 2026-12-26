"use strict";(()=>{var mi={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function pe(e,t=14,n=""){let s=mi[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var fi=1e3,gi=10,qn=new Map,rt=[],kn=new Map,Xs=!1;function cs(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function Zs(){rt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(fi+t*gi))})}function hi(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function ea(){Xs||(Xs=!0,window.addEventListener("keydown",e=>{if(rt.length===0)return;let t=rt[rt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){rt.pop();return}if(e.key==="Escape"){if(qn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Un(t.id,"escape");return}if(e.key==="Tab"){let s=cs(n);if(s.length===0)return;let o=s[0],r=s[s.length-1],i=document.activeElement;!i||!n.contains(i)?(e.preventDefault(),(e.shiftKey?r:o).focus()):e.shiftKey&&i===o?(e.preventDefault(),r.focus()):!e.shiftKey&&i===r&&(e.preventDefault(),o.focus())}},!0))}function Re(e){ea(),qn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;kn.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{kn.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=kn.get(e.id)===!0;kn.set(e.id,!1),s&&n.target===t&&Un(e.id,"backdrop")}))}function Le(e,t){ea(),qn.has(e)||Re({id:e});let n=document.getElementById(e);if(!n)return;let s=rt.findIndex(i=>i.id===e),o=null;if(s>=0)o=rt[s].openerEl,rt.splice(s,1);else{let i=document.activeElement;i&&!n.contains(i)&&(o=i)}if(rt.push({id:e,openerEl:o}),Zs(),n.classList.remove("hidden"),t?.focusSelector){let i=n.querySelector(t.focusSelector);if(i){i.focus();return}}let r=document.activeElement;if(!r||!n.contains(r)){let i=n.querySelector("[autofocus]")||cs(n)[0];i?i.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Be(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),kn.delete(e);let n=rt.findIndex(o=>o.id===e),s=null;if(n>=0&&(s=rt[n].openerEl,rt.splice(n,1)),Zs(),s&&s.isConnected&&rt.length===0)s.focus();else if(rt.length>0){let o=document.getElementById(rt[rt.length-1].id);o&&!o.contains(document.activeElement)&&cs(o)[0]?.focus()}}function Un(e,t="button"){let n=qn.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(hi(s),C(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||Be(e)):Be(e),!0)}function kt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function $n(){for(let e=rt.length-1;e>=0;e--){let t=rt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}var sa={Approved:"已批准",Pending:"待审批",Rejected:"已驳回",Superseded:"已失效/终态关闭"},Sn={None:"无",RebaseConflict:"变基冲突",VerifyFailed:"验证失败",PushRejected:"推送被拒",WorkspaceInvalid:"工作区无效",InternalError:"内部异常",DeliveryVerificationFailed:"交付校验失败",TransientNetworkFailed:"纯网络抖动故障"};function Vn(e,t){let n=(e||"").trim(),s=t?.slice().reverse().find(r=>r.kind==="MergeFailed"||r.kind==="DeliveryMismatch"),o=`${n}
${s?.message||""}`;return o.trim()?/TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(o)?{kind:"TransientNetworkFailed",label:Sn.TransientNetworkFailed,isTransientNetwork:!0,hint:"远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。"}:/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(o)?{kind:"DeliveryVerificationFailed",label:Sn.DeliveryVerificationFailed,isTransientNetwork:!1,hint:"交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。"}:/推送被拒|PUSH_REJECTED/i.test(o)?{kind:"PushRejected",label:Sn.PushRejected,isTransientNetwork:!1,hint:"上游主干已推进导致推送被拒，需同步最新主干后重交卷。"}:/变基冲突|REBASE_CONFLICT/i.test(o)?{kind:"RebaseConflict",label:Sn.RebaseConflict,isTransientNetwork:!1,hint:"合入主干时发生代码变基冲突，需解决冲突后重新验证提交。"}:/验证失败|VerifyFailed|测试失败/i.test(o)?{kind:"VerifyFailed",label:Sn.VerifyFailed,isTransientNetwork:!1,hint:"合入前构建或测试验证未通过，需修复代码或测试后重新提交。"}:null:null}function Ze(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let s=e?.adapters?.find(r=>r.isAvailable)?.name?.trim();if(s)return s;let o=e?.adapters?.[0]?.name?.trim();return o||"paseo"}var tt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},sn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},aa={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function jn(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":tt[e]||e}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function Tt(e){return e?e.slice(0,10):""}function He(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function _n(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0");return`${n}-${s} ${o}:${r}`}function zn(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),o=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${o}`;let r=String(n.getMonth()+1).padStart(2,"0"),i=String(n.getDate()).padStart(2,"0");return`${r}-${i} ${s}:${o}`}function us(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),o=String(t.getHours()).padStart(2,"0"),r=String(t.getMinutes()).padStart(2,"0"),i=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${o}:${r}:${i}`}function Ge(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let o=Math.floor(n/60),r=n%60;return r>0?`${o}h ${r}m`:`${o}h`}function ze(e){return e==null||!Number.isFinite(e)?"":Ge(Math.max(0,e)/1e3)}function Kn(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${Ge(t)}`}var ta=4500,vi=1e4;function yi(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function C(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??yi(e),o=t?.durationMs??(s?vi:ta);n._duration=o;let r=()=>{window.clearTimeout(n._t),n._t=void 0},i=()=>{r(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??ta)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,r()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||i()})),n.classList.toggle("toast-error",s);let d=s?`<span class="toast-icon toast-icon-err">${pe("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${pe("check",15)}</span>`;n.innerHTML=`${d}<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${pe("x",13)}</button>`;let h=n.querySelector(".toast-close-btn");h&&(h.onclick=()=>{r(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||i()}function Je(e,t="已复制"){if(!navigator.clipboard){C(e);return}navigator.clipboard.writeText(e).then(()=>C(`${t}：${e}`)).catch(()=>C(e))}function $t(e){let t=new Map,n=new Set(e.map(i=>i.id));for(let i of e){let d=i.parentId&&n.has(i.parentId)?i.parentId:null,h=t.get(d)||[];h.push(i),t.set(d,h)}for(let i of t.values())i.sort((d,h)=>d.sortOrder-h.sortOrder||d.id-h.id);let s=[],o=new Set,r=(i,d,h)=>{let u=t.get(i)||[];for(let c of u){if(o.has(c.id))continue;o.add(c.id);let g=h?`${h} / ${c.name}`:c.name;s.push({tag:c,depth:d,fullPath:g}),r(c.id,d+1,g)}};return r(null,0,""),s}function ps(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,o=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let r=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(r-24*36e5).toISOString(),n.toUtc=new Date(r).toISOString()}else if(e.timePreset==="today"){let r=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=r.toISOString(),n.toUtc=o}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=o;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=o;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let r=new Date(e.customTo);r.setHours(23,59,59,999),n.toUtc=r.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var xn=null,na=!1;function De(e,t="确认操作",n="确定",s=!1){let o=document.getElementById("confirmModal"),r=document.getElementById("confirmModalTitle"),i=document.getElementById("confirmModalMessage"),d=document.getElementById("confirmModalOkBtn"),h=document.getElementById("confirmModalCancelBtn"),u=document.getElementById("confirmModalCloseBtn");return!o||!r||!i||!d||!h||!u?Promise.resolve(!1):(xn&&xn(!1),na||(na=!0,Re({id:"confirmModal",onClose:()=>{xn?.(!1)}})),r.textContent=t,i.textContent=e,d.textContent=n,d.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(c=>{let g=!1,m=f=>{g||(g=!0,xn=null,d.onclick=null,h.onclick=null,u.onclick=null,Be("confirmModal"),c(f))};xn=m,d.onclick=()=>m(!0),h.onclick=()=>m(!1),u.onclick=()=>m(!1),Le("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function Tn(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function Ye(e){return!!(e&&e.hasActiveRepository!==!1&&e.snapshot)}function ms(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),s=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:s}}catch{}return{}}function an(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function oa(e){let t=e.snapshot?(()=>{let{generatedAtUtc:n,...s}=e.snapshot;return s})():null;return JSON.stringify({hasActiveRepository:e.hasActiveRepository!==!1&&!!e.snapshot,activeRepositoryId:e.activeRepositoryId??null,repositories:e.repositories??[],userConfig:e.userConfig??null,snapshot:t,adapters:e.adapters,modelsByAdapter:e.modelsByAdapter,connectedWaiterTaskIds:e.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:e.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:e.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:e.pendingMergeRetryTaskIds,testQueue:e.testQueue,mergeQueue:e.mergeQueue,performancePlan:e.performancePlan})}function ia(e,t){let n=!1,s=!1,o=!0,r=!1,i="",d="",h="",u=g=>{t.onFollowAgentRepoMeta({repoName:g.snapshot?.repositoryName||"",boardRevision:typeof g.boardRevision=="number"?g.boardRevision:(g.snapshot?.tasks||[]).reduce((m,f)=>m+(f.revision??1),0),latestSeq:g.latestActivitySeq})};async function c(g=!1,m=!1){if(!(g&&t.getSystemLifecycleMode()==="stopped")){if(n){s=!0,r=r||m,o=o&&g;return}n=!0;try{let f=t.getFilterState(),P=ps(f,t.getArchivedSectionExpanded()),O=await e.getSnapshot(P),x=oa(O),T=t.getBoardState(),E=m||!T||x!==i;t.setBoardState(O),i=x,u(O);let S=!1;if(t.getActiveView()==="timeline"&&Ye(O)){let L=f.timePreset==="all"?{...f,timePreset:t.getTimelineRangePreset()}:f,W=ps(L,t.getTimelineIncludeArchived()),[v,H]=await Promise.all([e.getTimeline(W),e.getLedgerAnalytics({fromUtc:W.fromUtc,toUtc:W.toUtc}).catch(()=>null)]),N=JSON.stringify(v),z=JSON.stringify(H);S=m||!t.getTimelineReport()||N!==d||z!==h,t.setTimelineReport(v),t.setLedgerReport(H),d=N,h=z}E||S?t.onRenderMainView():t.onRenderHeaderAndPopovers(),(Ye(O)&&(!!O.snapshot.hibernateActive||(O.snapshot.userPausedTaskCount??0)>0)||t.isHibernateTrackingActive())&&t.onSyncHibernateStatus(!0);let B=t.getSelectedTaskId();B!==null&&Ye(O)&&await t.onOpenDetailSilent(B),t.getActiveView()==="workflows"&&t.isWorkflowStudioMounted()&&t.onRefreshWorkflowCatalog(),t.onRefreshSessionLocalIfOpen()}catch(f){if(t.isUpdateReconnecting()||t.getSystemLifecycleMode()!=="normal")return;let P=f.message||String(f);t.getBoardState()?g||C(`刷新失败：${P}`):t.onRenderErrorState("暂时无法读取 AgentBoard 数据（将自动重试）",P)}finally{if(n=!1,s){let f=o,P=r;s=!1,o=!0,r=!1,f&&t.getSystemLifecycleMode()==="stopped"||c(f,P)}}}}return t.liveEventCallbacks&&e.setLiveEventCallbacks?.({...t.liveEventCallbacks,onResyncRequired:g=>{t.liveEventCallbacks?.onResyncRequired?.(g),c(!0,!0)}}),{refreshAll:c,resetSignatures(){i="",d="",h=""},connectAndStart(){(async()=>{try{await e.connect(g=>{!g||typeof g!="object"||!("snapshot"in g)&&!("hasActiveRepository"in g)||(t.setBoardState(g),i=oa(g),u(g),t.onRenderMainView())},()=>{c(!0,!1)},g=>{let m=document.getElementById("bootSubText");m&&!t.getBoardState()&&(m.textContent=g)}),t.getBoardState()||await c(!1,!0),t.onInitialConnected?.()}catch(g){t.onRenderErrorState("连接 AgentBoard 失败",g.message||String(g))}})()},bindHashChange(g){window.addEventListener("hashchange",()=>{let m=ms();m.view&&(m.view==="workflows"?g.onOpenWorkflowStudio(m.ref):g.onSwitchView(m.view))})}}}function ra(e){let{batchActionBarEl:t,transport:n,selectedTaskIds:s}=e,o=e.getBoardState();if(!o||!Ye(o)||e.getActiveView()!=="board"){t.classList.add("hidden"),t.innerHTML="";return}let r=o.snapshot.tasks||[],i=new Map(r.map(v=>[v.id,v]));for(let v of[...s])i.has(v)||s.delete(v);if(s.size===0){t.classList.add("hidden"),t.innerHTML="";return}let d=[...s].map(v=>i.get(v)).filter(v=>!!v),h=d.filter(v=>v.status!=="Done"&&v.status!=="Cancelled"),u=d.filter(v=>!v.isArchived&&v.status==="Draft"),c=d.filter(v=>!v.isArchived&&(v.status==="Failed"||v.status==="Cancelled")),g=d.filter(v=>!v.isArchived),m=d.filter(v=>!!v.isArchived),f=d.filter(v=>!v.isArchived&&v.status!=="Done"&&v.status!=="Cancelled"),P=r.filter(v=>!v.isArchived&&["Draft","Blocked","Queued"].includes(v.status));t.classList.remove("hidden"),t.innerHTML=`
    <div class="batch-bar-left">
      <span class="batch-count-pill">已选 <strong>${d.length}</strong> 条工单</span>
      ${P.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${P.length})</button>`:""}
      <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${r.length})</button>
      <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
    </div>
    <div class="batch-bar-actions">
      <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${h.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${pe("edit",12)}<span>批量编辑${h.length>0?` (${h.length})`:""}</span></button>
      ${u.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${pe("play",12)}<span>发布 (${u.length})</span></button>`:""}
      ${c.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${pe("rotate-ccw",12)}<span>重激活 (${c.length})</span></button>`:""}
      ${g.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${pe("archive",12)}<span>归档 (${g.length})</span></button>`:""}
      ${m.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${pe("archive-restore",12)}<span>恢复 (${m.length})</span></button>`:""}
      ${f.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${pe("x",12)}<span>撤销 (${f.length})</span></button>`:""}
    </div>
  `;let O=t.querySelector("#batchSelectNotStartedBtn");O&&(O.onclick=()=>{s.clear();for(let v of P)s.add(v.id);e.onRenderMainView()}),t.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let v of r)s.add(v.id);e.onRenderMainView()},t.querySelector("#batchClearSelectionBtn").onclick=()=>{s.clear(),e.clearLastSelectedTaskId(),e.onRenderMainView()};let x=t.querySelector("#batchOpenEditBtn");x&&(x.onclick=()=>{let v=e.getBoardState();v&&d.length>0&&e.onOpenBatchEdit(v,d)});let T=t.querySelector("#batchPublishBtn");T&&(T.onclick=()=>{(async()=>{try{let v=await n.batchUpdateTasks({taskIds:u.map(H=>H.id),publishDrafts:!0});C(v.message||`已批量发布 ${v.updatedCount} 条草稿工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(v){C(`批量发布失败：${v.message}`)}})()});let E=async(v,H,N)=>{let z=0,G=[];for(let k of v)try{await N(k),z++}catch(M){let $=M instanceof Error?M.message:String(M);console.warn(`[AgentBoard] 批量${H}工单 #${k.id} 失败:`,M),G.push(`#${k.id}: ${$}`)}return{okCount:z,failures:G}},S=(v,H,N)=>{if(N.length===0)return`已批量${v} ${H} 条工单`;let z=N.slice(0,3).join("；"),G=N.length>3?` 等 ${N.length} 项`:"";return`已${v} ${H} 条工单，${N.length} 条失败（${z}${G}）`},F=t.querySelector("#batchRetryBtn");F&&(F.onclick=()=>{(async()=>{let{okCount:v,failures:H}=await E(c,"重新激活",N=>n.retryTask(N.id));C(S("重新激活",v,H)),s.clear(),await e.onRefreshAll(!1,!0)})()});let B=t.querySelector("#batchArchiveBtn");B&&(B.onclick=()=>{(async()=>{if(await De(`确定批量归档已选的 ${g.length} 条工单吗？`,"批量归档工单","确认归档"))try{let H=g.map(G=>G.id),N=await n.archiveTasksBatch(H,!0),z=e.getSelectedTaskId();z!==null&&H.includes(z)&&e.onCloseDetailDrawer(),C(N.message||`已批量归档 ${H.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(H){C(`批量归档失败：${H.message}`)}})()});let L=t.querySelector("#batchUnarchiveBtn");L&&(L.onclick=()=>{(async()=>{try{let v=m.map(N=>N.id),H=await n.archiveTasksBatch(v,!1);C(H.message||`已批量恢复 ${v.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(v){C(`批量恢复失败：${v.message}`)}})()});let W=t.querySelector("#batchCancelBtn");W&&(W.onclick=()=>{(async()=>{if(!await De(`确定批量撤销已选的 ${f.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let{okCount:H,failures:N}=await E(f,"撤销",z=>n.cancelTask(z.id,"KeepDependentsBlocked",!1));C(S("撤销",H,N)),s.clear(),await e.onRefreshAll(!1,!0)})()})}function Mn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function bi(e){let t=!1,n=!1;for(let s=0;s<e.length;s++){let o=e[s];if(o==="'"&&!n)t=!t;else if(o==='"'&&!t)n=!n;else if(o==="#"&&!t&&!n&&(s===0||/\s/.test(e[s-1])))return e.slice(0,s).trim()}return e.trim()}function wi(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],s=!1,o=-1,r=-1,i=null;for(let d of t){let h=d.trim();if(!h||h.startsWith("#"))continue;let u=d.length-d.trimStart().length;if(!s){u===0&&/^inputs\s*:\s*(#.*)?$/.test(h)&&(s=!0,o=u);continue}if(u<=o)break;let c=bi(h),g=c.indexOf(":");if(g<=0)continue;let m=c.slice(0,g).trim(),f=c.slice(g+1).trim();i===null||u<=r?(i&&n.push(i),r=u,i={name:Mn(m),type:"string",required:!1,defaultValue:f?Mn(f):void 0}):i&&(m==="type"&&f?i.type=Mn(f):m==="required"?i.required=f.toLowerCase()==="true":m==="default"&&f!=="null"&&f!=="~"?i.defaultValue=Mn(f):m==="description"&&f&&(i.description=Mn(f)))}return i&&n.push(i),n}function ki(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function Mt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function It(e,t,n="— 请选择工作流模板 —"){let s=e.filter(d=>!d.kind||d.kind==="Workflow"),o=s.length>0?s:e,r=[`<option value="">${a(n)}</option>`],i=!!(t&&o.some(d=>d.canonicalRef===t));t&&!i&&r.push(`<option value="${a(t)}">${a(t)} (已配置)</option>`);for(let d of o)r.push(`<option value="${a(d.canonicalRef)}">${a(ki(d))}</option>`);return r.join("")}function Ft(e,t,n,s){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(r=>{let i=t[r.name]??r.defaultValue??"",d=r.required?' <span style="color:var(--err);">*</span>':"",h=r.description?`<span class="text-faint" style="font-size:11px;">${a(r.description)}</span>`:"",u=`${s}_wfInput_${r.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${a(r.name)}${d} <code class="text-faint">(${a(r.type||"string")})</code></span>
        <input id="${a(u)}" type="text" data-wf-input="${a(r.name)}" value="${a(i)}" placeholder="${a(r.defaultValue??`输入 ${r.name}`)}" ${n?"disabled":""} />
        ${h}
      </label>
    `}).join("")}</div>`}function mt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let s=n.dataset.wfInput;s&&(t[s]=n.value)}),t}function Ot(e){let t={};for(let[n,s]of Object.entries(e)){let o=n.trim();o&&s!==""&&(t[o]=s)}return Object.keys(t).length>0?t:void 0}var gs=new Map,hs=new Map;function Kt(){gs.clear(),hs.clear()}function vs(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function St(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function Et(e,t,n=!1){let s=t??"__global__";if(!n){let i=gs.get(s);if(i)return i}let o=await e.listWorkflows({kind:"workflow"}),r=Array.isArray(o?.workflows)?o.workflows:[];return gs.set(s,r),r}async function Bt(e,t,n=!1){if(!t)return[];let s=n?void 0:hs.get(t);if(s)return s;let o=await e.getWorkflow(t),r;return o.definition&&o.definition.inputs&&typeof o.definition.inputs=="object"?r=Object.entries(o.definition.inputs).map(([i,d])=>({name:i,type:d?.type||"string",required:!!d?.required,defaultValue:d?.default!=null?String(d.default):"",description:d?.description||""})):r=wi(o.yamlContent),hs.set(t,r),r}function Wt(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function fs(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function la(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function da(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function ca(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${da(e)}`,cls:n}}function $i(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let s=e.metrics?.[n],o=e.metricDeltas?.[n],r=o!==void 0?ca(o):null;return`<span class="wf-kpi-chip">${a(n)}=${a(da(s))}${r?` <span class="wf-kpi-delta ${r.cls}">(${a(r.text)})</span>`:""}</span>`}).join("")}function Si(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,s])=>{if(s==null||!Number.isFinite(s))return`<span class="wf-kpi-chip">${a(n)}: —</span>`;let o=ca(s);return`<span class="wf-kpi-chip">${a(n)}: <span class="wf-kpi-delta ${o.cls}">${a(o.text)}/1M</span></span>`}).join("")}function Gn(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${a(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
      <div class="wf-analytics-box">
        <div class="wf-analytics-head">
          <strong>分轮 Token / Cache / KPI 账本</strong>
          ${n}
        </div>
        <div class="text-faint" style="font-size:11.5px;">读取账本失败：${a(t.error)}</div>
      </div>
    `;if(!e)return`
      <div class="wf-analytics-box">
        <div class="wf-analytics-head">
          <strong>分轮 Token / Cache / KPI 账本</strong>
          ${n}
        </div>
        <div class="text-faint" style="font-size:11.5px;">${t.loading?"正在加载分轮 Token 与 KPI 收益账本…":"暂无账本统计数据。"}</div>
      </div>
    `;let s=Array.isArray(e.rounds)?e.rounds:[],o=e.totalInputTokens>0?e.totalCachedTokens/e.totalInputTokens:null,r=(e.totalInputTokens||0)+(e.totalOutputTokens||0),i=`
    <div class="wf-analytics-summary">
      <span class="wf-analytics-stat" title="输入 ${e.totalInputTokens} / 输出 ${e.totalOutputTokens}">
        总 Token <strong>${a(Wt(r))}</strong>
        <span class="text-faint">(${a(Wt(e.totalInputTokens))} in / ${a(Wt(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${a(la(o))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${a(Wt(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${a(fs(e.totalEstimatedCostUsd))}</strong>
      </span>
      <span class="wf-analytics-stat">
        轮次 <strong>${s.length}</strong>
      </span>
      ${t.budgetExceededTriggered?'<span class="tag tag-warn">⚠ 已触发预算上限</span>':""}
    </div>
  `,d=s.length>0?`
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
            ${s.map(u=>{let c=[u.startCheckpointId?`起:${u.startCheckpointId}`:"",u.endCheckpointId?`止:${u.endCheckpointId}`:""].filter(Boolean).join(" · "),g=u.durationSeconds!=null&&Number.isFinite(u.durationSeconds)?Ge(u.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${a(c||`第 ${u.roundIndex} 轮`)}">
                    <strong>R${u.roundIndex}</strong>
                    ${c?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${u.stepExecutionCount}</td>
                  <td class="mono">${a(g)}</td>
                  <td class="mono" title="输入 ${u.inputTokens} / 输出 ${u.outputTokens}">${a(Wt(u.inputTokens))} / ${a(Wt(u.outputTokens))}</td>
                  <td class="mono" title="缓存 ${u.cachedTokens} / 总输入 ${u.inputTokens}">${a(la(u.cacheHitRate))}${u.cachedTokens>0?` <span class="text-faint">(${a(Wt(u.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${a(fs(u.estimatedCostUsd))}</td>
                  <td>${$i(u)}</td>
                  <td>${Si(u)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',h=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(u=>`<span class="tag mono" title="${a(`${u.adapterName}/${u.model} · ${u.stepExecutionCount} 步 · cache ${u.cachedTokens}`)}">${a(u.model)}: ${a(Wt(u.inputTokens+u.outputTokens))} · ${a(fs(u.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${i}
      ${d}
      ${h}
    </div>
  `}var rn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function Gt(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function In(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],o=Ze(e),r=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:o,i=e?.adapters?.find(c=>c.name.toLowerCase()===r.toLowerCase()),d=s?.model?.trim()||t,u=(e?.modelsByAdapter?.[r]||[]).find(c=>c.modelId.toLowerCase()===d.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:r,adapterDisplayName:i?.displayName||r,model:d,modelDisplayName:u?.displayName||d}}function Nt(e,t,n,s){let o=(n.adapterName||"").trim().toLowerCase(),r=(n.model||"").trim().toLowerCase(),i=Gt(r),d=rn.map(u=>{let c=In(t,u.key),g=c.isConfigured&&c.adapterName.toLowerCase()===o&&c.model.toLowerCase()===r,m=i===u.key&&(o==="auto"||o===""||!c.isConfigured),f=g||m,P=c.isConfigured?`${c.adapterDisplayName} · ${c.modelDisplayName}`:"未配置（点配置）",O=c.isConfigured?`${u.label} 档位 → ${c.adapterDisplayName} (${c.adapterName}) / ${c.modelDisplayName} (${c.model})`:`${u.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${u.badgeClass}${f?" is-active":""}${c.isConfigured?"":" is-unconfigured"}" data-tier-key="${u.key}" title="${a(O)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${a(u.label)}</span>
          ${f?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${a(P)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${d}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${pe("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(u=>{u.onclick=()=>{let c=u.dataset.tierKey,g=In(t,c);s.onSelectTier(c,g)}});let h=e.querySelector(".tier-config-link");h&&s.onOpenTierConfig&&(h.onclick=()=>s.onOpenTierConfig?.())}var xi={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function Ti(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function Mi(e){return xi[e]||e||"模型"}var on=null;function pt(e,t){let n=t.boardState,s=t.adapterName||"",o=t.value??"",r=!!t.allowEmpty,i=t.emptyLabel||"（留空 / 跟随默认）",d=!!t.includeTierOptions,h=t.allowCustom!==!1,u=!!t.allowSaveCustom,c=t.placeholder||"选择模型...",g=!1,m=!1,f=!1,P=!1,O="",x=-1,T=null;e.classList.add("ms-host");let E=()=>s&&s!=="auto"&&s!=="tier"?s:Ze(n),S=()=>{let l=E();return n?.adapters?.find(p=>p.name.toLowerCase()===l.toLowerCase())||null},F=()=>{let l=E();if(!n?.modelsByAdapter)return[];let p=n.modelsByAdapter[l];if(p)return p;let w=Object.keys(n.modelsByAdapter).find(U=>U.toLowerCase()===l.toLowerCase());return w?n.modelsByAdapter[w]:[]},B=()=>{let l=[],p=new Set;if(d)for(let U of rn){let j=In(n,U.key),b=j.isConfigured?`→ ${j.adapterDisplayName} / ${j.modelDisplayName}`:`→ 跟随默认环境 (${j.adapterDisplayName})`;l.push({group:"tier",value:U.key,displayName:`${U.label} 档位`,subtitle:U.key,description:`${U.shortDesc} ${b}`,sourceLabel:"用户档位",tierKey:U.key}),p.add(U.key.toLowerCase())}let w=F();for(let U of w){let j=U.modelId.toLowerCase();d&&p.has(j)||(p.add(j),l.push({group:Ti(U),value:U.modelId,displayName:U.displayName||U.modelId,subtitle:U.displayName&&U.displayName!==U.modelId?U.modelId:"",description:U.description||"",sourceLabel:Mi(U.source)}))}return l},L=l=>{if(!l)return null;let p=B(),w=p.find(U=>U.value.toLowerCase()===l.toLowerCase());if(w)return w;if(d){let U=Gt(l);if(U)return p.find(j=>j.group==="tier"&&j.value===U)||null}return null},W=l=>l?L(l)!==null:r,v=()=>{t.onChange?.(o,{isCustom:g||!!o&&!W(o),saveCustom:m})},H=()=>{P&&(P=!1,O="",x=-1,T&&(T.remove(),T=null),document.removeEventListener("mousedown",N,!0),document.removeEventListener("keydown",z,!0),window.removeEventListener("resize",G),on===H&&(on=null),D())},N=l=>{let p=l.target;p&&(e.contains(p)||T?.contains(p)||H())},z=l=>{P&&l.key==="Escape"&&(l.preventDefault(),l.stopPropagation(),H())},G=()=>{if(!T)return;let l=e.querySelector(".ms-trigger");if(!l)return;let p=l.getBoundingClientRect(),w=Math.max(p.width,280),U=Math.min(w,window.innerWidth-20),j=Math.max(10,Math.min(p.left,window.innerWidth-U-10)),b=window.innerHeight-p.bottom-12,R=p.top-12,A=b<220&&R>b,_=Math.max(160,Math.min(340,A?R:b));T.style.width=`${U}px`,T.style.left=`${j}px`,A?(T.style.top="auto",T.style.bottom=`${window.innerHeight-p.top+4}px`):(T.style.bottom="auto",T.style.top=`${p.bottom+4}px`);let Z=T.querySelector(".ms-list");Z&&(Z.style.maxHeight=`${Math.max(120,_-92)}px`)},k=(l,p=!1)=>{o=l,g=p,p||(m=!1),H(),D(),v(),p&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},M=async()=>{let l=E();if(!(!l||f)){f=!0,D(),P&&I();try{let p=await t.transport.refreshAdapterModels(l);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[p.adapterName||l]:p.models||[]}),t.onModelsRefreshed?.(p.adapterName||l,p.models||[]),C(`已刷新 ${l} 模型列表（${(p.models||[]).length} 个）`)}catch(p){C(`刷新模型失败：${p.message}`)}finally{f=!1,D(),P&&I()}}},$=()=>{let l=O.trim().toLowerCase(),p=[];r&&(!l||i.toLowerCase().includes(l)||"默认".includes(l)||"留空".includes(l))&&p.push({type:"empty"});for(let w of B())(!l||w.displayName.toLowerCase().includes(l)||w.value.toLowerCase().includes(l)||w.description.toLowerCase().includes(l)||w.sourceLabel.toLowerCase().includes(l))&&p.push({type:"entry",entry:w});return p},I=()=>{if(!T)return;let l=T.querySelector(".ms-list");if(!l)return;let p=$();if(p.length===0){l.innerHTML=`<div class="ms-empty">未找到匹配「${a(O)}」的模型${h?"，可在下方手动输入自定义 ID":""}</div>`;return}let w={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},U=[],j=0,b=null;for(let R of p){if(R.type==="empty"){let Y=!g&&o==="",ne=j===x;U.push(`
          <button type="button" class="ms-option${Y?" is-selected":""}${ne?" is-highlighted":""}" data-ms-idx="${j}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${a(i)}</span>
            </div>
            ${Y?'<span class="ms-check">✓</span>':""}
          </button>
        `),j++;continue}let{entry:A}=R;A.group!==b&&(b=A.group,U.push(`<div class="ms-group-label">${a(w[A.group])}</div>`));let _=!g&&o.toLowerCase()===A.value.toLowerCase(),Z=j===x,V=A.tierKey?`<span class="ms-tier-tag tier-badge-${A.tierKey}">${a(A.tierKey.toUpperCase())}</span>`:"";U.push(`
        <button type="button" class="ms-option${_?" is-selected":""}${Z?" is-highlighted":""}" data-ms-idx="${j}" data-ms-val="${a(A.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${V}
              <span class="ms-option-name">${a(A.displayName)}</span>
              ${A.subtitle?`<span class="ms-option-id mono">${a(A.subtitle)}</span>`:""}
              <span class="ms-option-source">${a(A.sourceLabel)}</span>
            </div>
            ${A.description?`<div class="ms-option-desc">${a(A.description)}</div>`:""}
          </div>
          ${_?'<span class="ms-check">✓</span>':""}
        </button>
      `),j++}l.innerHTML=U.join(""),l.querySelectorAll("[data-ms-val]").forEach(R=>{R.onclick=()=>{k(R.dataset.msVal??"",!1)}})},y=()=>{if(P){H();return}on&&on!==H&&on(),on=H,P=!0,O="",x=-1;let l=S(),p=!!l?.capabilities?.supportsDynamicModelSync,w=E();T=document.createElement("div"),T.className="ms-dropdown",T.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${a(l?.displayName||w||"")} 模型名称或 ID..." />
        ${p?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${a(l?.displayName||w)} 重新拉取模型列表">${pe("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${h?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(T),I(),G(),D();let U=T.querySelector(".ms-search-input");U.oninput=()=>{O=U.value,x=0,I()},U.onkeydown=R=>{let A=$();if(R.key==="ArrowDown")R.preventDefault(),A.length>0&&(x=(x+1)%A.length,I(),T?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(R.key==="ArrowUp")R.preventDefault(),A.length>0&&(x=x<=0?A.length-1:x-1,I(),T?.querySelector(`[data-ms-idx="${x}"]`)?.scrollIntoView({block:"nearest"}));else if(R.key==="Enter"){R.preventDefault();let _=A[x>=0?x:0];_?k(_.type==="empty"?"":_.entry.value,!1):h&&O.trim()&&k(O.trim(),!0)}};let j=T.querySelector(".ms-dropdown-refresh");j&&(j.onclick=()=>{M()});let b=T.querySelector(".ms-custom-trigger");b&&(b.onclick=()=>{let R=O.trim()||o;k(R,!0)}),window.setTimeout(()=>U.focus(),0),document.addEventListener("mousedown",N,!0),document.addEventListener("keydown",z,!0),window.addEventListener("resize",G)},D=()=>{let p=!!S()?.capabilities?.supportsDynamicModelSync,w=L(o),U="";g?U=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${a(o||"手动输入中...")}</span></span>`:o?w?U=`
        <span class="ms-trigger-text">
          ${w.tierKey?`<span class="ms-tier-tag tier-badge-${w.tierKey}">${a(w.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${a(w.displayName)}</span>
          ${w.subtitle?`<span class="ms-trigger-id mono">${a(w.subtitle)}</span>`:""}
        </span>
      `:U=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${a(o)}</span><span class="ms-option-source">自定义</span></span>`:U=`<span class="ms-trigger-text ms-trigger-placeholder">${a(r?i:c)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${P?" is-open":""}" aria-expanded="${P?"true":"false"}">
          ${U}
          <span class="ms-chevron">▾</span>
        </button>
        ${p?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${f?"disabled":""}>${pe("refresh",13)}</button>`:""}
      </div>
      ${h&&g?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${a(o)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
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
    `;let j=e.querySelector(".ms-trigger");j.onclick=()=>y();let b=e.querySelector(".ms-refresh-btn");b&&(b.onclick=()=>{M()});let R=e.querySelector(".ms-custom-input");R&&(R.oninput=()=>{o=R.value.trim(),v()});let A=e.querySelector(".ms-save-custom-cb");A&&(A.onchange=()=>{m=A.checked,v()});let _=e.querySelector(".ms-back-picker-btn");_&&(_.onclick=()=>{g=!1,m=!1,D(),y()})};return D(),{getValue:()=>o.trim(),isCustomValue:()=>g||!!o.trim()&&!W(o.trim()),shouldSaveCustom:()=>g&&m,setState(l){l.boardState!==void 0&&(n=l.boardState),l.adapterName!==void 0&&(s=l.adapterName),l.includeTierOptions!==void 0&&(d=l.includeTierOptions),l.allowEmpty!==void 0&&(r=l.allowEmpty),l.value!==void 0&&(o=l.value,g=!1,m=!1),D(),P&&I()},destroy(){H(),e.innerHTML=""}}}var Ii={AutoImplement:"自动开发",PlanOnly:"仅制定方案",Workflow:"工作流编排",Manual:"人工参与"};function ua(e,t,n){let s=document.getElementById("batchEditModal"),o=document.getElementById("batchEditModalTitle"),r=document.getElementById("batchEditModalSub"),i=document.getElementById("batchEditNotice"),d=document.getElementById("batchEditForm"),h=document.getElementById("bePriority"),u=document.getElementById("bePriorityHint"),c=document.getElementById("beMode"),g=document.getElementById("beWorkflowWrap"),m=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),P=document.getElementById("beClearWorkflow"),O=document.getElementById("beWorkflowInputsHost"),x=document.getElementById("beAutoMerge"),T=document.getElementById("beRequireWalkthrough"),E=document.getElementById("bePreset"),S=document.getElementById("beParentTask"),F=document.getElementById("beModelMode"),B=document.getElementById("beTierShortcutHost"),L=document.getElementById("beModelCustomWrap"),W=document.getElementById("beAdapter"),v=document.getElementById("beModelSelectorHost"),H=document.getElementById("beModelHint"),N=document.getElementById("beTagMode"),z=document.getElementById("beTagPickerWrap"),G=document.getElementById("beTagPicker"),k=document.getElementById("bePublishDraftsWrap"),M=document.getElementById("bePublishDrafts"),$=document.getElementById("bePublishDraftsLabel"),I=document.getElementById("beChangeSummary"),y=document.getElementById("submitBatchEditBtn"),D=null,l=[],p="keep",w=null,U=new Set,j=null,b=[],R=[],A=0,_=()=>{let oe=V();return oe.length>0&&oe.every(ae=>!!ae.workflowRunId)},Z=async oe=>{try{let ce=V().some(ke=>ke.executionMode==="Workflow"||!!ke.workflowId),re=c.value==="Workflow"||c.value===""&&ce;g.classList.toggle("hidden",!re);let he=_();if(c.disabled=he,m.disabled=he||P.checked,P.disabled=he||c.value==="Workflow",c.value==="Workflow"&&(P.checked=!1),!re){f.textContent="",O.classList.add("hidden"),O.innerHTML="";return}let $e=++A,we=oe!==void 0?oe||"":m.value;try{b=await Et(e,D?.activeRepositoryId)}catch{b=[]}if($e!==A)return;m.innerHTML=It(b,we,"— 保持各工单原样 —"),m.value=we;let ge=b.find(ke=>ke.canonicalRef===we);if(f.textContent=ge?[ge.description,ge.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!we||P.checked){R=[],O.classList.add("hidden"),O.innerHTML="";return}O.classList.remove("hidden"),O.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{R=await Bt(e,we)}catch{R=[]}if($e!==A)return;O.innerHTML=Ft(R,{},he,"be"),me()}catch{}},V=()=>l.filter(oe=>oe.status!=="Done"&&oe.status!=="Cancelled"),Y=(oe,ae)=>{let ce=oe?.closest(".field");ce&&ce.classList.toggle("is-batch-modified",ae)},ne=()=>{if(F.value=p,L.classList.toggle("hidden",p!=="custom"),Y(F,p!=="keep"),D){let ae=Ze(D),ce=D.config?.defaultModel||"pro";p==="keep"?H.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":p==="default"?H.textContent=`将重置为跟随默认配置（当前：${ae} / ${ce}），后续默认模型变更时未开始工单会自动同步。`:p==="tier"&&w?H.textContent=`将绑定至用户级 ${w.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:H.textContent="将统一设为下方指定的具体运行环境与模型。"}Nt(B,D,{adapterName:p==="custom"?W.value:"auto",model:p==="tier"?w||"":p==="custom"&&j?.getValue()||""},{onSelectTier:(ae,ce)=>{p="tier",w=ae,ce.isConfigured||C(`${ae.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),ne(),me()},onOpenTierConfig:n?()=>n():void 0});let oe=B.querySelector(".tier-shortcut-bar");if(oe){let ae=document.createElement("button");ae.type="button",ae.className=`btn btn-xs${p==="keep"?" btn-primary":""}`,ae.textContent=p==="keep"?"✓ 保持原样":"保持原样",ae.onclick=()=>{p="keep",w=null,ne(),me()},oe.prepend(ae);let ce=document.createElement("button");ce.type="button",ce.className=`btn btn-xs${p==="default"?" btn-primary":""}`,ce.textContent=p==="default"?"✓ 跟随默认":"跟随默认",ce.onclick=()=>{p="default",w=null,ne(),me()},oe.appendChild(ce)}},J=(oe,ae)=>{if(!D)return;let ce=D.modelsByAdapter?.[oe]||[],re=ae||ce[0]?.modelId||"";j?j.setState({boardState:D,adapterName:oe,value:re}):j=pt(v,{transport:e,boardState:D,adapterName:oe,value:re,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{me()}})},se=()=>{let oe=N.value;if(z.classList.toggle("hidden",!oe),Y(N,!!oe),!oe||!D)return;let ae=$t(D.snapshot?.tags||[]);if(ae.length===0){G.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}G.innerHTML=ae.map(({tag:ce,depth:re})=>{let he=U.has(ce.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${re*14+4}px;">
          <input type="checkbox" value="${ce.id}" ${he} />
          <span class="color-dot" style="background:${a(ce.color)};"></span>
          <span>${a(ce.name)}</span>
        </label>
      `}).join(""),G.querySelectorAll('input[type="checkbox"]').forEach(ce=>{ce.onchange=()=>{let re=Number(ce.value);ce.checked?U.add(re):U.delete(re),me()}})},fe=()=>{let ae={taskIds:V().map($e=>$e.id)},ce=[],re=h.value.trim();if(re!==""&&(ae.priority=Number(re),ce.push(`优先级 → P${re}`)),Y(h,re!==""),c.value){ae.executionMode=c.value;let $e=Ii[c.value]||c.value;ce.push(`执行模式 → ${$e}`)}if(Y(c,!!c.value),P.checked&&!P.disabled)ae.clearWorkflowId=!0,ae.clearWorkflowInputs=!0,ce.push("清空工作流绑定");else if(m.value&&!g.classList.contains("hidden")&&(ae.workflowId=m.value,ce.push(`工作流 → ${m.value}`),!_())){let $e=Ot(mt(O));$e&&(ae.workflowInputs=$e,ce.push(`工作流参数 (${Object.keys($e).length} 项)`))}if(Y(m,!!(m.value||P.checked)),x.value&&(ae.autoMerge=x.value==="true",ce.push(`交付方式 → ${ae.autoMerge?"验证合入主干":"仅保留分支"}`)),Y(x,!!x.value),T.value&&(ae.requireWalkthrough=T.value==="true",ce.push(`Walkthrough → ${ae.requireWalkthrough?"必须提交":"不强制"}`)),Y(T,!!T.value),p==="default")ae.useDefaultModel=!0,ce.push("模型 → 跟随默认");else if(p==="tier"&&w)ae.adapterName="auto",ae.model=w,ce.push(`模型 → ${w.toUpperCase()} 档位`);else if(p==="custom"){let $e=j?.getValue()?.trim()||"";W.value&&$e&&(ae.adapterName=W.value,ae.model=$e,ce.push(`模型 → ${W.value} / ${$e}`))}E.value&&(ae.verifyPreset=E.value,ce.push(`验证预设 → ${E.value}`)),Y(E,!!E.value),S.value==="__clear__"?(ae.clearParentTaskId=!0,ce.push("所属父工单 → 设为顶层")):S.value&&(ae.parentTaskId=Number(S.value),ce.push(`所属父工单 → #${S.value}`)),Y(S,!!S.value);let he=N.value;return he==="replace"?(ae.tagIds=[...U],ce.push(`标签覆盖 (${U.size} 项)`)):he==="add"&&U.size>0?(ae.addTagIds=[...U],ce.push(`追加标签 (+${U.size})`)):he==="remove"&&U.size>0&&(ae.removeTagIds=[...U],ce.push(`移除标签 (-${U.size})`)),M.checked&&!k.classList.contains("hidden")&&(ae.publishDrafts=!0,ce.push("同时发布草稿工单")),{payload:ae,labels:ce}},me=()=>{let oe=V(),{labels:ae}=fe();if(oe.length===0){I.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",y.disabled=!0;return}if(ae.length===0){I.textContent=`尚未改动任何字段（共 ${oe.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,y.disabled=!0;return}I.textContent=`将更新 ${oe.length} 条工单的 ${ae.length} 项改动：${ae.join(" · ")}（其余字段维持各工单原样）。`,y.disabled=!1};h.oninput=me,c.onchange=()=>{Z(),me()},m.onchange=()=>{Z(m.value),me()},P.onchange=()=>{Z(),me()},O.oninput=me,x.onchange=me,T.onchange=me,E.onchange=me,S.onchange=me,M.onchange=me,F.onchange=()=>{let oe=F.value;if(p=oe,oe==="tier"&&!w?w="pro":oe!=="tier"&&(w=null),oe==="custom"&&D){let ae=W.value||Ze(D),ce=D.modelsByAdapter?.[ae]||[];J(ae,j?.getValue()||ce[0]?.modelId||D.config?.defaultModel||"pro")}ne(),me()},W.onchange=()=>{let oe=W.value,ae=j?.getValue()||"",ce=D?.modelsByAdapter?.[oe]||[],re=ce.some(he=>he.modelId.toLowerCase()===ae.toLowerCase());J(oe,re?ae:ce[0]?.modelId||ae),me()},N.onchange=()=>{se(),me()};let X=(oe,ae)=>{D=oe,l=[...ae],p="keep",w=null,U=new Set;let ce=V(),re=l.length-ce.length,he=ce.filter(de=>de.status==="Draft").length,$e=ce.filter(de=>!!de.workflowRunId).length;o.textContent=`批量编辑工单（已选 ${l.length} 条）`;let we=l.slice(0,12).map(de=>`#${de.id}`).join("、");r.textContent=`${we}${l.length>12?` 等共 ${l.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let ge=[];re>0&&ge.push(`包含 ${re} 条已终结工单，提交时将自动跳过，仅更新其余 ${ce.length} 条未终结工单。`),$e>0&&ge.push(`其中 ${$e} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),ge.length>0?(i.textContent=`提示：${ge.join(" ")}`,i.classList.remove("hidden")):i.classList.add("hidden"),d.reset(),h.value="";let ke=[...new Set(ce.map(de=>de.priority))];ke.length===1?u.textContent=`当前一致：P${ke[0]}（留空保持原样）`:ke.length>1?u.textContent=`当前混合：P${Math.min(...ke)} ~ P${Math.max(...ke)}（留空保持各自原样）`:u.textContent="留空保持各工单原样",c.value="",m.innerHTML='<option value="">— 保持各工单原样 —</option>',m.value="",P.checked=!1,R=[],x.value="",T.value="",W.innerHTML=(oe.adapters||[]).map(de=>`<option value="${a(de.name)}">${a(de.displayName||de.name)} (${de.isAvailable?"就绪":"未连"})</option>`).join(""),W.value=Ze(oe);let Se=[...new Set(["default",...oe.config?.verifyPresets||[],"skip"])];E.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Se.map(de=>`<option value="${a(de)}">${de==="default"?"默认验证":de==="skip"?"跳过验证":a(de)}</option>`)].join(""),E.value="";let q=new Set(l.map(de=>de.id)),ee=(oe.snapshot?.tasks||[]).filter(de=>!de.isArchived&&!q.has(de.id)&&de.status!=="Cancelled");S.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...ee.map(de=>`<option value="${de.id}">#${de.id} [${a(tt[de.status]||de.status)}] ${a(de.title)}</option>`)].join(""),S.value="",N.value="",z.classList.add("hidden"),he>0?(k.classList.remove("hidden"),M.checked=!1,$.textContent=`同时发布其中 ${he} 条草稿工单进入调度`):(k.classList.add("hidden"),M.checked=!1),ne(),Z(""),me(),Le("batchEditModal")},te=()=>{j?.destroy(),j=null,l=[],Be("batchEditModal")};return Re({id:"batchEditModal",onClose:te}),document.getElementById("closeBatchEditModalBtn").onclick=te,document.getElementById("cancelBatchEditBtn").onclick=te,d.addEventListener("submit",oe=>{oe.preventDefault(),(async()=>{try{let{payload:ae,labels:ce}=fe();if(ae.taskIds.length===0){C("没有可编辑的未终结工单");return}if(ce.length===0){C("请至少修改一个字段后再保存");return}if(p==="custom"){let he=!!j?.isCustomValue(),$e=!!j?.shouldSaveCustom();he&&$e&&ae.adapterName&&ae.model&&await e.saveModel(ae.adapterName,ae.model,ae.model,"批量编辑时保存的自定义模型")}y.disabled=!0,y.textContent="正在应用...";let re=await e.batchUpdateTasks(ae);if(re.failedTasks&&re.failedTasks.length>0){let he=re.failedTasks[0];C(`${re.message}（例如 #${he.taskId}：${he.error}）`)}else C(re.message||`已批量更新 ${re.updatedCount} 条工单`);te(),await t(re.updatedCount>0)}catch(ae){C(`批量修改失败：${ae.message}`)}finally{y.disabled=!1,y.textContent="应用批量修改"}})()}),{open:X,refresh:oe=>{D=oe,s.classList.contains("hidden")||(j?.setState({boardState:oe}),ne())},close:te}}function Ei(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function Bi(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function ft(e,t){if(!Ei(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let s=n.length>0?`（${n.join(" → ")}）`:"",o=e.lastReason?`
最近变更原因：${e.lastReason}`:"",r=`「${t.actionLabel}」已被拦截：工单修订号已过期${s}。${o}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await De(r,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),C("已刷新至最新工单修订状态")),!0}async function pa(e,t){if(!Bi(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],s=n.slice(0,12),o=s.length>0?`

检测到分叉文件（${n.length} 个）：
${s.map(h=>`• ${h}`).join(`
`)}${n.length>s.length?`
… 以及其余 ${n.length-s.length} 个文件`:""}`:"",r=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",i=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${r}${o}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await De(i,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}function ma(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function fa(e,t){if(e.length<=1)return{nodes:e.map(W=>({task:W,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(W.dependencyIds||[]).filter(v=>v!==W.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(W=>W.id)),s=new Map(e.map(W=>[W.id,W])),o=new Map,r=new Map,i=new Map,d=new Map,h=new Map;for(let W of e)o.set(W.id,[]),r.set(W.id,[]),i.set(W.id,[]),d.set(W.id,0),h.set(W.id,[]);let u=new Map,c=(W,v)=>{let H=u.get(W);if(H)return H;if(v.has(W))return new Set;v.add(W);let N=new Set,z=t?.get(W);if(z)for(let G of z.dependencyIds||[])if(n.has(G))N.add(G);else for(let k of c(G,v))N.add(k);return v.delete(W),u.set(W,N),N},g=!1;for(let W of e){let v=new Set,H=o.get(W.id),N=r.get(W.id),z=i.get(W.id);for(let G of W.dependencyIds||[])if(G!==W.id){if(n.has(G))H.includes(G)||H.push(G),v.add(G);else if(z.includes(G)||z.push(G),t){let k=c(G,new Set);for(let M of k)M!==W.id&&!H.includes(M)&&!N.includes(M)&&(N.push(M),v.add(M))}}for(let G of v)g=!0,h.get(G).push(W.id),d.set(W.id,(d.get(W.id)||0)+1)}let m=new Map,f=[];for(let W of e)m.set(W.id,0),(d.get(W.id)||0)===0&&f.push(W);let P=()=>{f.sort((W,v)=>(m.get(W.id)||0)-(m.get(v.id)||0)||ma(W,v))};P();let O=[];for(;f.length>0;){let W=f.shift();O.push(W.id);let v=m.get(W.id)||0,H=!1;for(let N of h.get(W.id)||[]){let z=Math.max(m.get(N)||0,v+1);m.set(N,z);let G=(d.get(N)||0)-1;d.set(N,G),G===0&&(f.push(s.get(N)),H=!0)}H&&P()}let x=new Set(O),T=O.reduce((W,v)=>Math.max(W,m.get(v)||0),0),E=e.filter(W=>!x.has(W.id)),S=E.length>0;S&&E.sort((W,v)=>(d.get(W.id)||0)-(d.get(v.id)||0)||ma(W,v));let F=[];for(let W of O)F.push({task:s.get(W),waveIndex:m.get(W)||0,inSiblingDeps:o.get(W)||[],indirectSiblingDeps:r.get(W)||[],externalDeps:i.get(W)||[],inCycle:!1});let B=O.length>0?T+1:0;for(let W of E)F.push({task:W,waveIndex:B,inSiblingDeps:o.get(W.id)||[],indirectSiblingDeps:r.get(W.id)||[],externalDeps:i.get(W.id)||[],inCycle:!0});let L=F.length>0?Math.max(...F.map(W=>W.waveIndex))+1:0;return{nodes:F,waveCount:L,hasInternalDeps:g,hasCycle:S}}var Pi=25*1024*1024;function En(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function va(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function ga(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),o=Ci(e.type,t),r=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${r}_${s}${o}`,{type:e.type||"application/octet-stream"})}function Ci(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function ln(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let o=s.getAsFile();o&&o.size>0&&t.push(ga(o))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(ga(s))}return t}function Li(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Bn(e,t,n){let s=[],o=n?.maxCount??50,r=n?.currentCount??0;for(let i of e){if(r>=o){C(`最多可附带 ${o} 个附件，已忽略超出部分`,{isError:!0});break}if(i.size<=0){C(`已跳过空文件：${i.name}`,{isError:!0});continue}if(i.size>Pi){C(`文件 ${i.name} 超过 25 MB 上限`,{isError:!0});continue}let d=await t.uploadAttachment(i,{taskId:n?.taskId});s.push(d),r++}return s}function ys(e,t,n){if(!e||e.length===0)return"";let s=e.filter(u=>u.isImage),o=e.filter(u=>!u.isImage),r=!!n?.canDelete,i=n?.compact?"att-gallery-compact":"",d=s.length>0?`
      <div class="att-image-grid ${i}">
        ${s.map(u=>{let c=t.getCachedAttachmentPreviewUrl(u),g=c?`src="${a(c)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(u.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(u.id)}" title="点击放大预览 ${a(u.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(u.id)}" ${g} alt="${a(u.fileName)}" loading="lazy" />
                ${c?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(u.fileName)} (${En(u.sizeBytes)})">${a(u.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a(u.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a(u.id)}" title="下载原图">⬇</button>
                  ${r?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a(u.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",h=o.length>0?`
      <div class="att-file-list">
        ${o.map(u=>`
          <div class="att-file-row" data-att-id="${a(u.id)}">
            <span class="att-file-icon">${va(u)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(u.fileName)}">${a(u.fileName)}</span>
              <span class="att-size">${En(u.sizeBytes)} · ${a(u.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(u.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(u.id)}" title="下载文件">下载</button>
              ${r?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(u.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${d}${h}</div>`}function Jn(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,o=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${va(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${En(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${o}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${En(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Ai(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(o=>[o.id,o]));e.querySelectorAll("img[data-att-img-id]").forEach(o=>{let r=o.dataset.attImgId;if(!r)return;let i=s.get(r);if(!i||!i.isImage)return;let d=n.getCachedAttachmentPreviewUrl(i);if(d){o.getAttribute("src")!==d&&(o.src=d),o.parentElement?.querySelector(".att-img-loading")?.remove();return}o.dataset.loading!=="1"&&(o.dataset.loading="1",n.getAttachmentPreviewUrl(i).then(h=>{o.src=h,o.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let h=o.parentElement?.querySelector(".att-img-loading");h&&(h.textContent="预览失败")}))})}function dn(e,t,n,s){let o=new Map(t.map(r=>[r.id,r]));Ai(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(r=>{r.onclick=i=>{i.stopPropagation();let d=o.get(r.dataset.attPreview||"");d&&(d.isImage?Pn(d,n):n.downloadAttachment(d).catch(h=>C(`下载失败：${h.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(r=>{r.onclick=i=>{i.stopPropagation();let d=o.get(r.dataset.attCopyPath||"");d&&Je(d.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(r=>{r.onclick=i=>{i.stopPropagation();let d=o.get(r.dataset.attDownload||"");d&&n.downloadAttachment(d).catch(h=>C(`下载失败：${h.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(r=>{r.onclick=i=>{i.stopPropagation();let d=o.get(r.dataset.attDelete||"");d&&Promise.resolve(s.onDelete(d)).catch(h=>C(`删除失败：${h.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(r=>{r.onclick=i=>{i.stopPropagation();let d=o.get(r.dataset.attRemovePending||"");d&&Promise.resolve(s.onRemovePending(d)).catch(h=>C(`移除失败：${h.message}`))}})}var ha=!1;function Pn(e,t,n){let s=document.getElementById("imageLightbox"),o=document.getElementById("lightboxImage"),r=document.getElementById("lightboxTitle"),i=document.getElementById("lightboxPath"),d=document.getElementById("lightboxCopyPathBtn"),h=document.getElementById("lightboxDownloadBtn"),u=document.getElementById("closeLightboxBtn");if(!s||!o||!r||!i)return;r.textContent=`${e.fileName} (${En(e.sizeBytes)})`,i.textContent=e.storagePath,o.alt=e.fileName;let c=n||t.getCachedAttachmentPreviewUrl(e);c?o.src=c:(o.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(m=>{o.src=m}).catch(m=>{C(`加载图片预览失败：${m.message}`)}));let g=()=>{Be("imageLightbox")};ha||(ha=!0,Re({id:"imageLightbox",onClose:g})),u&&(u.onclick=g),d&&(d.onclick=()=>Je(e.storagePath,"已复制图片本地路径")),h&&(h.onclick=()=>{t.downloadAttachment(e).catch(m=>C(`下载失败：${m.message}`))}),Le("imageLightbox")}function qt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let o=Li(s.dataTransfer);o.length>0&&t(o)}}var Q={mountedTaskId:null,commitInspectCache:new Map,archivedSubtasksExpandedByParent:new Set,pendingMsgAttachmentsByTask:new Map,msgUploadingCount:0,workflowRunCache:new Map,workflowRunLastFetchAt:new Map,workflowAnalyticsCache:new Map,workflowAnalyticsError:new Map,workflowAnalyticsLastFetchAt:new Map,workflowPreviewCache:new Map,workflowApprovalCache:new Map,workflowApprovalError:new Map,workflowFetchInFlight:new Set,workflowApprovalDraftByRun:new Map,workflowRetryModeByTask:new Map,manualCompleteSummaryDraftByTask:new Map,manualCommitHashDraftByTask:new Map,manualAssistInstructionDraftByTask:new Map,manualAssistAdapterByTask:new Map,manualAssistExpandedByTask:new Set,governanceDetailCache:new Map,governanceFetchInFlight:new Set,checkpointsCache:new Map,checkpointsFetchInFlight:new Set,checkpointsOpenByTask:new Set,steeringCache:new Map,steeringFetchInFlight:new Set,steeringLastFetchAt:new Map,currentTaskRevisionById:new Map,lastRenderedHumanSlotKey:"",detailRuntimeCanvas:null,detailWfViewMode:"graph"};function bs(e){Q.checkpointsOpenByTask.add(e),Q.checkpointsCache.delete(e)}function cn(){Q.detailRuntimeCanvas&&(Q.detailRuntimeCanvas.destroy(),Q.detailRuntimeCanvas=null)}function Ut(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function un(e){let t=`${e}:`;for(let s of[...Q.workflowApprovalCache.keys()])(s===e||s.startsWith(t))&&Q.workflowApprovalCache.delete(s);for(let s of[...Q.workflowApprovalError.keys()])(s===e||s.startsWith(t))&&Q.workflowApprovalError.delete(s);let n=Q.workflowRunCache.get(e);n&&n.pendingApproval&&Q.workflowRunCache.set(e,{...n,pendingApproval:null})}function ws(){Q.mountedTaskId=null,Q.msgUploadingCount=0,Q.lastRenderedHumanSlotKey="",cn()}function ks(){Q.commitInspectCache.clear(),Q.archivedSubtasksExpandedByParent.clear(),Q.pendingMsgAttachmentsByTask.clear(),Q.workflowRunCache.clear(),Q.workflowRunLastFetchAt.clear(),Q.steeringCache.clear(),Q.steeringFetchInFlight.clear(),Q.steeringLastFetchAt.clear(),Q.workflowAnalyticsCache.clear(),Q.workflowAnalyticsError.clear(),Q.workflowAnalyticsLastFetchAt.clear(),Q.workflowPreviewCache.clear(),Q.workflowApprovalCache.clear(),Q.workflowApprovalError.clear(),Q.workflowApprovalDraftByRun.clear(),Q.workflowRetryModeByTask.clear(),Q.manualCompleteSummaryDraftByTask.clear(),Q.manualCommitHashDraftByTask.clear(),Q.manualAssistInstructionDraftByTask.clear(),Q.manualAssistAdapterByTask.clear(),Q.manualAssistExpandedByTask.clear(),Q.governanceDetailCache.clear(),Q.governanceFetchInFlight.clear(),Q.checkpointsCache.clear(),Q.checkpointsFetchInFlight.clear(),Q.checkpointsOpenByTask.clear(),Q.currentTaskRevisionById.clear(),Q.lastRenderedHumanSlotKey=""}function $s(){if(Q.mountedTaskId===null)return!1;if(Q.msgUploadingCount>0)return!0;let e=Q.pendingMsgAttachmentsByTask.get(Q.mountedTaskId);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Vt(e,t,n){let s=document.getElementById("detailSlotCheckpoints");if(!s)return;let o=e.detail.task,r=Q.checkpointsOpenByTask.has(o.id),i=Q.checkpointsCache.get(o.id);r&&!i&&!Q.checkpointsFetchInFlight.has(o.id)&&(Q.checkpointsFetchInFlight.add(o.id),t.listCheckpoints(o.id).then(u=>{Q.checkpointsCache.set(o.id,Array.isArray(u?.checkpoints)?u.checkpoints:[]),Q.mountedTaskId===o.id&&Vt(e,t,n)}).catch(()=>{Q.checkpointsCache.set(o.id,[]),Q.mountedTaskId===o.id&&Vt(e,t,n)}).finally(()=>{Q.checkpointsFetchInFlight.delete(o.id)}));let d=i||[],h=o.executionMode==="PlanOnly";s.innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>📍 检查点（Checkpoints${i?` · ${d.length}`:""}）</h3>
        <div class="action-bar" style="gap:5px;">
          ${r?'<button type="button" class="btn btn-xs" id="actRefreshCheckpoints">刷新</button>':""}
          <button type="button" class="btn btn-xs" id="actToggleCheckpoints">${r?"收起":"展开管理 / 回滚"}</button>
        </div>
      </div>
      ${r?`
        <div class="action-bar" style="margin-bottom:6px;">
          <input id="detailCheckpointLabelInput" type="text" placeholder="可选检查点标签（如 before-fix）" style="flex:1;min-width:160px;background:var(--bg);color:var(--text);border:1px solid var(--border);border-radius:6px;padding:4px 8px;font-size:12px;" />
          <button type="button" class="btn btn-primary btn-xs" id="actSaveCheckpoint">+ 保存检查点</button>
        </div>
        ${h?'<div class="banner banner-warn" style="margin-bottom:6px;font-size:11.5px;">🔒 PlanOnly 只读方案模式下禁止执行检查点回滚。</div>':""}
        ${i?d.length===0?'<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>':`<div class="stack-sm">
                ${d.map(u=>`
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${a(u.checkpointId)}</strong>
                      ${u.label?` · ${a(u.label)}`:""}
                      <div class="text-muted" style="font-size:11px;">${u.changedFileCount} 文件 · ${a(He(u.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${a(u.checkpointId)}" ${h?"disabled":""}>↺ 回滚到此检查点</button>
                  </div>
                `).join("")}
              </div>`:'<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'}
      `:'<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `,s.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{Q.checkpointsOpenByTask.has(o.id)?Q.checkpointsOpenByTask.delete(o.id):Q.checkpointsOpenByTask.add(o.id),Vt(e,t,n)}),s.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{Q.checkpointsCache.delete(o.id),Vt(e,t,n)}),s.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let c=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(o.id,c),Q.checkpointsCache.delete(o.id),C(`工单 #${o.id} 已保存检查点`),Vt(e,t,n)}catch(g){C(`保存检查点失败：${g.message}`)}})()}),s.querySelectorAll("[data-rollback-cp]").forEach(u=>{u.addEventListener("click",()=>{let c=u.dataset.rollbackCp||"";c&&(u.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(o.id,c,!1),Q.checkpointsCache.delete(o.id),C(`工单 #${o.id} 已回滚至检查点 ${c}`),await n.onRefresh()}catch(g){await pa(g,{checkpointId:c,onForceRollback:async()=>{await t.rollbackCheckpoint(o.id,c,!0),Q.checkpointsCache.delete(o.id),C(`工单 #${o.id} 已强制回滚至检查点 ${c}`),await n.onRefresh()}})||await ft(g,{actionLabel:`回滚工单 #${o.id} 检查点 ${c}`,onRefresh:()=>n.onRefresh()})||C(`回滚检查点失败：${g.message}`),u.disabled=!1}})())})})}function ya(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${a(t)} 模型档位配置，档位修改时未开始工单会自动同步">${a(t)} 档位</span>`}return""}function Ss(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let o=s.status==="Done",r=o?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",i=o?"✓":n?"↗":"⏳";return`<span class="dep-pill ${r}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${tt[s.status]||s.status}] ${s.title}`)}">${i} #${s.id}</span>`}function ba(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(i=>{let d=new Date(i.startedAtUtc).getTime(),h=i.endedAtUtc?new Date(i.endedAtUtc).getTime():t;return{span:i,sec:Math.max(.5,(h-d)/1e3)}}),s=n.reduce((i,d)=>i+d.sec,0)||1,o=n.map(({span:i,sec:d})=>{let h=d/s*100,u=sn[i.status]||"#64748b",c=`${tt[i.status]||i.status}（第${i.attempt}次）：${Ge(d)}`;return`<div style="width:${h.toFixed(2)}%;background:${u};height:100%;" title="${a(c)}"></div>`}).join(""),r=n.map(({span:i,sec:d})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${sn[i.status]||"#64748b"};margin-right:5px;"></i>${a(tt[i.status]||i.status)} #${i.attempt}</span>
      <span class="text-muted">${He(i.startedAtUtc)} → ${i.endedAtUtc?He(i.endedAtUtc):"进行中"}</span>
      <strong class="mono">${Ge(d)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${Ge(s)}）</h3>
      </div>
      <div class="mini-stage-bar">${o}</div>
      <div class="span-list">${r}</div>
    </div>
  `}function xs(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],s=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${a(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',o=n.length>0?n.map(r=>`
        <div class="commit-row">
          <span class="tag tag-hash">${a(r.shortHash)}</span>
          <span>${a(r.subject)}</span>
          <span class="text-muted">${a(r.author)} · ${He(r.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${a(e.branchName||"-")} vs ${a(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${a(e.note)}`:""}</div>
    </div>
    ${s}
    <div style="margin-top:6px;">${o}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function wa(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function ka(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=Tn(e.lastPrecheckOutcome),o=e.lastPrecheckAtUtc?` · ${He(e.lastPrecheckAtUtc)}`:"",r=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${s.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${s.tagClass}">${a(s.label)}</span>
          <span class="tag">健康跳过 ${e.healthySkipCount||0} 次</span>
        </span>
        <span class="text-muted">最近检查${a(o||"：-")}</span>
      </div>
      ${r}
    </div>
  `}function Cn(e,t,n){let s=document.getElementById("detailSlotGovernance");if(!s)return;let o=e.detail.task,r=e.detail.governance,i=r?.pendingExpandCount??0;if(!!!(r&&(i>0||(r.scopeRevision??0)>0||(r.excludedScopeCount??0)>0||["Done","Cancelled","Failed"].includes(o.status)))){Q.governanceDetailCache.delete(o.id),s.innerHTML="";return}let h=Q.governanceDetailCache.get(o.id);!h&&!Q.governanceFetchInFlight.has(o.id)&&(Q.governanceFetchInFlight.add(o.id),t.getTaskGovernance(o.id).then(f=>{Q.governanceDetailCache.set(o.id,f),Q.mountedTaskId===o.id&&Cn(e,t,n)}).catch(()=>{}).finally(()=>{Q.governanceFetchInFlight.delete(o.id)}));let u=h?.scopeRevisions||[],c=h?h.pendingScopeRevisions&&h.pendingScopeRevisions.length>0?h.pendingScopeRevisions:u.filter(f=>f.status==="Pending"):[],g=u.filter(f=>f.status!=="Pending");if(i<=0&&c.length===0&&g.length===0){s.innerHTML="";return}let m=f=>{let P=sa[f]||f;return`<span class="tag ${f==="Approved"?"tag-hash":f==="Pending"?"tag-warn":f==="Rejected"?"tag-err":""}">${a(P)}</span>`};s.innerHTML=`
    <div class="section" style="${i>0?"border-color:color-mix(in srgb, var(--warn) 60%, var(--border));":""}">
      <div class="section-head">
        <h3>${i>0?`⚠ 待审批扩范围申请（${i} · r${o.revision??1}）`:`🛡 范围变更与豁免记录（${g.length} · r${o.revision??1}）`}</h3>
        <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
      </div>
      ${i>0&&c.length===0?'<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>':c.map(f=>`
            <div class="checkpoint-row" style="margin-top:4px;flex-direction:column;align-items:stretch;gap:6px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="min-width:0;flex:1;">
                  <div>
                    <strong>申请 #${f.id}</strong> ${m(f.status)}
                    ${f.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                    · <span class="mono">${a((f.addedPaths||[]).join(", "))}</span>
                  </div>
                  ${f.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${a(f.reason)}</div>`:""}
                </div>
                <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${f.id}">✓ 批准扩范围</button>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;">
                <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                  <input type="checkbox" data-override-scope-id="${f.id}" ${f.isExcludedOverride?"checked":""} />
                  <span>允许黑名单精确豁免 (allowExcludedOverride)</span>
                </label>
                <input type="text" data-approval-text-id="${f.id}" placeholder="审批意见/豁免依据（豁免时必填）" style="flex:1;min-width:160px;font-size:11.5px;padding:2px 6px;" />
              </div>
            </div>
          `).join("")}
      ${g.length>0?`
          <div style="margin-top:${c.length>0?"8px":"2px"};display:flex;flex-direction:column;gap:4px;">
            ${g.slice().reverse().map(f=>`
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${f.id}${f.revision>0?` · Rev.${f.revision}`:""}</strong>
                    ${m(f.status)}
                    ${f.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                    · <span class="mono">${a((f.addedPaths||[]).join(", "))}</span>
                  </div>
                  ${f.approvalText||f.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(f.approvalText||f.reason||"")}</div>`:""}
                </div>
              </div>
            `).join("")}
          </div>
        `:""}
    </div>
  `,s.querySelector("#actRefreshGovScope")?.addEventListener("click",()=>{Q.governanceDetailCache.delete(o.id),Cn(e,t,n)}),s.querySelectorAll("[data-approve-scope-id]").forEach(f=>{f.addEventListener("click",()=>{let P=Number(f.dataset.approveScopeId),O=s.querySelector(`[data-override-scope-id="${P}"]`),x=s.querySelector(`[data-approval-text-id="${P}"]`),T=!!O?.checked,S=x?.value.trim()||""||(T?"人工在看板 UI 批准黑名单精确豁免":void 0);f.disabled=!0,(async()=>{try{await t.approveExpandScope(o.id,{pendingRevisionId:P,allowExcludedOverride:T,...S?{approvalText:S}:{},expectedRevision:o.revision}),Q.governanceDetailCache.delete(o.id),C(`工单 #${o.id} 扩范围申请 #${P} 已批准${T?"（含黑名单精确豁免）":""}`),await n.onRefresh()}catch(F){await ft(F,{actionLabel:`批准工单 #${o.id} 扩范围申请 #${P}`,onRefresh:async()=>{Q.governanceDetailCache.delete(o.id),await n.onRefresh()}})||C(`批准扩范围失败：${F.message}`),f.disabled=!1}})()})})}function $a(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let o=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);o.length>0&&o.pop();let r=s.startsWith("/")?s.slice(1).split("/"):[...o,...s.split("/")],i=[];for(let d of r)if(!(!d||d===".")){if(d===".."){if(i.length===0)return null;i.pop();continue}i.push(d)}return i.length>0?i.join("/"):null}function Sa(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function Jt(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(r,i)=>{let d=n.length;return n.push(`<code>${a(i)}</code>`),`\0CODE${d}\0`}),o=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(r,i,d,h)=>{let u=o.length,c=$a(t,d),g=a(i||""),m=h?` title="${a(h)}"`:"";return c?o.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(c)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):Sa(d)?o.push(`<span class="md-img-wrap"><img class="md-img" src="${a(d)}" alt="${g}"${m} loading="lazy" />${g?`<span class="md-img-caption">${g}</span>`:""}</span>`):o.push(`<span class="md-broken-ref">[图片: ${g||a(d)}]</span>`),`\0MEDIA${u}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(r,i,d,h)=>{let u=o.length,c=a(i),g=h?` title="${a(h)}"`:"",m=$a(t,d);return m?o.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(m)}"${g}>${c}</a>`):Sa(d)?o.push(`<a href="${a(d)}" target="_blank" rel="noopener noreferrer"${g}>${c}</a>`):d.startsWith("#")?o.push(`<a href="${a(d)}"${g}>${c}</a>`):o.push(`<span class="md-file-ref"${g}>${c} <span class="text-faint mono">(${a(d)})</span></span>`),`\0MEDIA${u}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(r,i)=>o[Number(i)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(r,i)=>n[Number(i)]||""),s}function Ts(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function xa(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Ts(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function pn(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),o=[],r=0;for(;r<s.length;){let i=s[r];if(!i.trim()){r++;continue}let d=i.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(d){let c=d[1],g=d[2]||"",m=[];for(r++;r<s.length&&!new RegExp(`^\\s*${c[0]}{${c.length},}\\s*$`).test(s[r]);)m.push(s[r]),r++;r<s.length&&r++;let f=g?`<div class="md-code-head"><span>${a(g)}</span></div>`:"";o.push(`<div class="md-code-block">${f}<pre><code>${a(m.join(`
`))}</code></pre></div>`);continue}let h=i.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(h){let c=h[1].length;o.push(`<h${c}>${Jt(h[2],n)}</h${c}>`),r++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(i)){o.push("<hr />"),r++;continue}if(/^\s*>\s?/.test(i)){let c=[];for(;r<s.length&&/^\s*>\s?/.test(s[r]);)c.push(s[r].replace(/^\s*>\s?/,"")),r++;let g=c[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(g){let m=g[1].toUpperCase(),f={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},P=[g[2],...c.slice(1)].filter(Boolean).join(`
`);o.push(`<div class="md-alert md-alert-${m.toLowerCase()}"><div class="md-alert-title">${f[m]||m}</div><div class="md-alert-body">${pn(P,t)}</div></div>`)}else o.push(`<blockquote>${pn(c.join(`
`),t)}</blockquote>`);continue}if(i.includes("|")&&r+1<s.length&&xa(s[r+1])){let c=Ts(i);r+=2;let g=[];for(;r<s.length&&s[r].trim()&&s[r].includes("|");)g.push(Ts(s[r])),r++;let m=c.map(P=>`<th>${Jt(P,n)}</th>`).join(""),f=g.map(P=>`<tr>${c.map((O,x)=>`<td>${Jt(P[x]??"",n)}</td>`).join("")}</tr>`).join("");o.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${m}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(i)){let c=[];for(;r<s.length&&/^\s*[-*+]\s+/.test(s[r]);){let g=s[r].replace(/^\s*[-*+]\s+/,""),m=g.match(/^\[( |x|X)\]\s+(.*)$/);if(m){let f=m[1].toLowerCase()==="x";c.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${Jt(m[2],n)}</span></li>`)}else c.push(`<li>${Jt(g,n)}</li>`);r++}o.push(`<ul>${c.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(i)){let c=[];for(;r<s.length&&/^\s*\d+\.\s+/.test(s[r]);){let g=s[r].replace(/^\s*\d+\.\s+/,"");c.push(`<li>${Jt(g,n)}</li>`),r++}o.push(`<ol>${c.join("")}</ol>`);continue}let u=[];for(;r<s.length&&s[r].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[r])&&!/^#{1,6}\s+/.test(s[r])&&!/^\s*>\s?/.test(s[r])&&!/^\s*[-*+]\s+/.test(s[r])&&!/^\s*\d+\.\s+/.test(s[r])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[r])&&!(s[r].includes("|")&&r+1<s.length&&xa(s[r+1]));)u.push(s[r]),r++;o.push(`<p>${u.map(c=>Jt(c,n)).join("<br/>")}</p>`)}return o.join(`
`)}function Qn(e,t,n,s,o){let r=document.getElementById("detailSlotHuman");if(!r)return;let i=e.detail.task;if(i.executionMode!=="Manual"){r.innerHTML="",Q.lastRenderedHumanSlotKey="";return}let d=r.querySelector("#humanCompleteSummary");d&&Q.manualCompleteSummaryDraftByTask.set(i.id,d.value);let h=r.querySelector("#humanCompleteCommit");h&&Q.manualCommitHashDraftByTask.set(i.id,h.value);let u=r.querySelector("#humanAssistInstruction");u&&Q.manualAssistInstructionDraftByTask.set(i.id,u.value);let c=r.querySelector("#humanAssistAdapter");c&&Q.manualAssistAdapterByTask.set(i.id,c.value);let m=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(w=>w.status!=="Done"&&w.status!=="Cancelled"),f=i.status==="Done"||i.status==="Cancelled",P=i.status==="Waiting"&&i.waitKind==="HumanAction",O=!f&&(P||i.status==="Failed"),x=Q.manualAssistExpandedByTask.has(i.id),T=s.adapters||[],E=JSON.stringify({id:i.id,status:i.status,waitKind:i.waitKind,desc:i.description,sessionId:i.sessionId||"",sessionTitle:i.sessionTitle||"",openHint:o||"",unmetIds:m.map(w=>w.taskId),assistExpanded:x,adapters:T.map(w=>`${w.name}:${w.isAvailable?1:0}`)});if(E===Q.lastRenderedHumanSlotKey&&r.children.length>0)return;Q.lastRenderedHumanSlotKey=E;let S=i.description?.trim()?pn(i.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',F=Q.manualCompleteSummaryDraftByTask.get(i.id)??"",B=Q.manualCommitHashDraftByTask.get(i.id)??"",L=Q.manualAssistInstructionDraftByTask.get(i.id)??"",W=Q.manualAssistAdapterByTask.get(i.id)??"",v=[`<option value=""${W?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...T.map(w=>{let U=w.displayName||w.name;return`<option value="${a(w.name)}"${W===w.name?" selected":""}>${a(U)}（${w.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=P?"👤 已就绪 · 等待您人工处理并确认完成":i.status==="Blocked"?`⏳ 等待前置完成（${m.map(w=>`#${w.taskId}`).join("、")||"前置未就绪"}）`:i.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":i.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",N=i.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${a(i.sessionTitle||i.sessionId)}</strong></span>
        ${o?`<code style="font-size:11px;">${a(o)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",z=f?"":`
      <div class="human-workbench-card ${i.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${a(H)}</div>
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
        ${N}
        ${O?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${a(F)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>相关提交哈希（可选，如手动推送 Git 受保护分支后的 commit）</span>
                <input id="humanCompleteCommit" type="text" class="mono" value="${a(B)}" placeholder="留空表示无代码提交" />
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
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${a(L)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>执行环境（Harness）</span>
                <select id="humanAssistAdapter">${v}</select>
              </label>
              <button type="button" class="btn btn-primary btn-sm" id="humanAssistLaunchBtn" style="height:32px;flex-shrink:0;">🚀 立即拉起 AI 协助会话</button>
            </div>
          </div>
        `:""}
      </div>
    `;r.innerHTML=`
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
    ${z}
  `;let G=r.querySelector("#humanGuideMarkdownBody");G&&G.querySelectorAll("a.md-rel-link").forEach(w=>{w.onclick=U=>{U.preventDefault();let j=w.dataset.mdRelLink;j&&n.onOpenDocument({taskId:i.id,taskTitle:i.title,relativePath:j,readOnly:f||!!i.isArchived})}});let k=r.querySelector("#humanCompleteSummary");k&&(k.oninput=()=>Q.manualCompleteSummaryDraftByTask.set(i.id,k.value));let M=r.querySelector("#humanCompleteCommit");M&&(M.oninput=()=>Q.manualCommitHashDraftByTask.set(i.id,M.value));let $=r.querySelector("#humanAssistInstruction");$&&($.oninput=()=>Q.manualAssistInstructionDraftByTask.set(i.id,$.value));let I=r.querySelector("#humanAssistAdapter");I&&(I.onchange=()=>Q.manualAssistAdapterByTask.set(i.id,I.value));let y=r.querySelector("#humanCopyAssistSessionBtn");y&&o&&(y.onclick=()=>Je(o,"已复制协助会话标识"));let D=r.querySelector("#humanAssistToggleBtn");D&&(D.onclick=()=>{Q.manualAssistExpandedByTask.has(i.id)?Q.manualAssistExpandedByTask.delete(i.id):Q.manualAssistExpandedByTask.add(i.id),Qn(e,t,n,s,o)});let l=r.querySelector("#humanCompleteBtn");l&&(l.onclick=()=>{(async()=>{let w=(k?.value||"").trim()||"人工确认完成",U=(M?.value||"").trim()||void 0;l.disabled=!0,l.textContent="提交中...";try{await t.completeTask(i.id,w,U),Q.manualCompleteSummaryDraftByTask.delete(i.id),Q.manualCommitHashDraftByTask.delete(i.id),Q.manualAssistExpandedByTask.delete(i.id),Q.lastRenderedHumanSlotKey="",C(`人工参与工单 #${i.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(j){C(`确认完成失败：${j.message}`),l.disabled=!1,l.textContent="✓ 确认完成并解锁下游"}})()});let p=r.querySelector("#humanAssistLaunchBtn");p&&(p.onclick=()=>{(async()=>{let w=($?.value||"").trim()||void 0,U=(I?.value||"").trim()||void 0;p.disabled=!0,p.textContent="正在拉起会话...";try{let j=await t.launchAssistSession(i.id,{instruction:w,adapterName:U});Q.manualAssistInstructionDraftByTask.delete(i.id),Q.lastRenderedHumanSlotKey="",C(`已拉起 AI 协助会话：${j.sessionTitle||j.sessionId}（${j.adapterName}）`),await n.onRefresh()}catch(j){C(`拉起 AI 协助会话失败：${j.message}`),p.disabled=!1,p.textContent="🚀 立即拉起 AI 协助会话"}})()})}function Ri(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${a(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function Ta(e,t,n){let s=document.getElementById("steerTaskForm");s&&(s.onsubmit=o=>{o.preventDefault(),(async()=>{let r=document.getElementById("steerContent"),i=document.getElementById("steerLiveCheck"),d=r?.value.trim()||"";if(!d){C("请输入补充指令内容");return}try{let h=!!i?.checked,u=Q.currentTaskRevisionById.get(e),c=await t.steerTask(e,{content:d,live:h,deliveryMode:h?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:u});r&&(r.value=""),Q.steeringCache.delete(e),Q.steeringLastFetchAt.delete(e),c.liveDelivered?C(`补充指令 #${c.note.id} 已即时追发至活跃会话`):c.degradedToQueue?C(`即时追发已安全降级排队：${c.degradationReason||"将在下一步骤边界注入"}`):C(`补充指令 #${c.note.id} 已排队（r${c.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(h){if(await ft(h,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;C(`发送补充指令失败：${h.message}`)}})()})}function Ms(e,t){let n=document.getElementById("detailSteeringSection"),s=document.getElementById("detailSteeringHeading"),o=document.getElementById("detailSteeringMeta"),r=document.getElementById("detailSteeringCapHint"),i=document.getElementById("detailSteeringList"),d=document.getElementById("steerTaskForm");if(!n||!s||!o||!r||!i)return;let h=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,u=Q.steeringCache.get(e.id),c=Date.now(),g=Q.steeringLastFetchAt.get(e.id)??0;!Q.steeringFetchInFlight.has(e.id)&&(!u||c-g>=5e3)&&(Q.steeringFetchInFlight.add(e.id),Q.steeringLastFetchAt.set(e.id,c),t.listSteeringNotes(e.id).then(P=>{Q.steeringCache.set(e.id,P),Q.mountedTaskId===e.id&&Ms(e,t)}).catch(()=>{}).finally(()=>{Q.steeringFetchInFlight.delete(e.id)}));let m=u?.notes??[],f=u?.pendingCount??m.filter(P=>!P.consumedAtUtc).length;if(h&&m.length===0){n.classList.add("hidden");return}n.classList.remove("hidden"),s.textContent=f>0?`补充指令（下一步生效 · 待消费 ${f}）`:`补充指令（下一步生效 · 共 ${m.length}）`,o.textContent=u?.adapterName?`${u.adapterName}${u.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",u&&u.supportsLiveSteering===!1&&u.steeringDegradationReason?r.textContent=`ℹ ${u.steeringDegradationReason}`:u&&u.supportsLiveSteering?r.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":r.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",d&&d.classList.toggle("hidden",h),i.innerHTML=m.length>0?m.map(P=>`
        <div class="msg-item ${P.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${a(P.author||"human")}</strong> · <span class="tag">#${P.id} · r${P.baseRevision}</span> ${Ri(P)}</span>
            <span class="text-muted">${He(P.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${a(P.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}function ht(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function mn(e){return e==="$escalate"||e==="$fail"}function Yn(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function Ma(e,t){let n=e.toLowerCase(),s=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||s==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||s==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function Ia(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function Ea(e,t=[],n={}){let s=Array.isArray(e.steps)?e.steps:[],o=new Set(s.map(E=>E.id)),r=new Set((e.exits||[]).map(E=>E.trim()).filter(Boolean)),i=new Map,d=new Map;for(let E of t){if(!E.stepId)continue;let S=E.stepId.split("/")[0];E.isWarning?d.set(S,(d.get(S)||0)+1):i.set(S,(i.get(S)||0)+1)}let h=[],u=[],c=0,g=(E,S,F,B,L,W,v,H=!1)=>{let N=(F||"").trim();if(!N)return;if(mn(N)){E.escapeBadges.push({label:B==="onMaxIterations"?`超限→${N}`:`${Yn(B,L,v)||B}→${N}`,target:N,kind:N==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&r.has(N)&&!o.has(N)){E.escapeBadges.push({label:`出口:${N}`,target:N,kind:"max_iter"});return}if(B==="onMaxIterations"){E.escapeBadges.push({label:`超限→${N}`,target:N,kind:"max_iter"});return}if(!o.has(N))return;let{isHappy:z,isFail:G}=Ma(B,W);u.push({id:`e_${c++}_${S}_${N}`,from:S,to:N,kind:B,label:Yn(B,L,v),branchName:L||null,exitName:v||null,isHappy:z,isFail:G,isLoopEdge:!1,maxIterations:E.maxIterations,startsNewRound:H})};for(let E of s){let S=ht(E.kind),F=(E.mode||"").trim().toLowerCase(),B=S==="parallel"?(E.parallelBranches||[]).map(W=>({id:W.id,compiledId:`${E.id}/${W.id}`,title:W.title||null,model:W.model||e.defaults?.model||null,adapter:W.adapter||e.defaults?.adapter||null,when:W.when||null})):void 0,L={id:E.id,label:E.title?.trim()||E.id,kind:S,isEntry:E.id===e.entry,isTerminal:S==="deliver",model:E.model||e.defaults?.model||null,workspace:E.workspace||e.defaults?.workspace||null,session:E.session||e.defaults?.session||null,skills:(E.skills&&E.skills.length>0?E.skills:e.defaults?.skills)||[],exitCheckCount:Ia(E),verifyMode:S==="verify"?E.verifyMode||F||"test_queue":null,deliverMode:S==="deliver"?E.deliverMode||F||"auto":null,publishMode:S==="publish"?E.publishMode||F||"push_branch":null,targetBranch:E.targetBranch||null,when:E.when||null,uses:E.uses||null,joinMode:S==="parallel"?E.joinMode||"all":null,parallelBranches:B,parallelBranchIds:B?.map(W=>W.compiledId),checkpoint:E.checkpoint&&E.checkpoint.toLowerCase()!=="none"?E.checkpoint:null,includeDiff:E.includeDiff&&E.includeDiff.toLowerCase()!=="none"?E.includeDiff:null,resourceLock:E.resourceLock?.trim()||null,maxIterations:E.maxIterations??null,onMaxIterations:E.onMaxIterations||null,escapeBadges:[],danglingEdges:n[E.id]||[],errorCount:i.get(E.id)||0,warningCount:d.get(E.id)||0};if(E.onMaxIterations&&g(L,E.id,E.onMaxIterations,"onMaxIterations"),S==="agent"||S==="parallel")g(L,E.id,E.next,"next");else if(S==="approval")g(L,E.id,E.onApprove,"onApprove"),g(L,E.id,E.onReject,"onReject");else if(S==="verify"||S==="publish")g(L,E.id,E.onPass,"onPass"),g(L,E.id,E.onFail,"onFail");else if(S==="decision")for(let W of E.branches||[])g(L,E.id,W.target,"decisionBranch",W.name,W.role,null,!!W.startsNewRound);else if(S==="deliver")g(L,E.id,E.onMergeFail,"onMergeFail");else if(S==="subflow"){for(let[W,v]of Object.entries(E.exits||{}))g(L,E.id,v,"subflowExit",null,W==="fail"?"fail":"pass",W);E.next&&Object.keys(E.exits||{}).length===0&&g(L,E.id,E.next,"next")}h.push(L)}let m=new Map;for(let E of u){let S=m.get(E.from)||[];S.push(E),m.set(E.from,S)}for(let E of m.values())E.sort((S,F)=>S.isHappy===F.isHappy?0:S.isHappy?-1:1);let f=new Set,P=new Set,O=[],x=new Map,T=E=>{f.add(E),P.add(E),O.push(E);for(let S of m.get(E)||[])if(P.has(S.to)){S.isLoopEdge=!0,S.isBoundedLoopEdge=!!S.maxIterations;let F=O.indexOf(S.to);if(F>=0){let B=new Set(O.slice(F));for(let L of B){let W=x.get(L)||new Set;for(let v of B)W.add(v);x.set(L,W)}}}else f.has(S.to)||T(S.to);O.pop(),P.delete(E)};e.entry&&o.has(e.entry)&&T(e.entry);for(let E of h)f.has(E.id)||T(E.id);return{entryId:e.entry||h[0]?.id||"",nodes:h,edges:u,subflowDomains:[],loopCycleMap:x}}function Qt(e,t,n=[]){let s=new Map;for(let m of t?.steps||[])s.set(m.id,m);let o=new Map;for(let m of e.subflowDomains||[])o.set(m.domainId,m);let r=new Map,i=new Map;for(let m of n)m.stepId&&(m.isWarning?i.set(m.stepId,(i.get(m.stepId)||0)+1):r.set(m.stepId,(r.get(m.stepId)||0)+1));let d=new Map,h=[];for(let m of e.nodes||[]){let f=s.get(m.id)||(m.localStepId?s.get(m.localStepId):void 0),P=ht(m.kind),O=m.subflowDomainId?o.get(m.subflowDomainId):void 0,x=new Map((f?.parallelBranches||[]).map(F=>[F.id,F])),T=m.parallelBranchIds&&m.parallelBranchIds.length>0?m.parallelBranchIds:(f?.parallelBranches||[]).map(F=>`${m.id}/${F.id}`),E=P==="parallel"?T.map(F=>{let B=F.includes("/")?F.slice(F.lastIndexOf("/")+1):F,L=x.get(B);return{id:B,compiledId:F,title:L?.title||null,model:L?.model||t?.defaults?.model||null,adapter:L?.adapter||t?.defaults?.adapter||null,when:L?.when||null}}):void 0,S={id:m.id,label:m.title||m.label||m.localStepId||m.id,kind:P,isEntry:m.isEntry||m.id===e.entryStepId,isTerminal:m.isTerminal||P==="deliver",model:f?.model||t?.defaults?.model||null,workspace:m.workspace||f?.workspace||null,session:m.session||f?.session||null,skills:f?.skills||[],exitCheckCount:Ia(f),verifyMode:m.verifyMode||null,deliverMode:m.deliverMode||null,publishMode:m.publishMode||null,targetBranch:f?.targetBranch||null,when:m.when||f?.when||null,joinMode:P==="parallel"?m.joinMode||f?.joinMode||"all":null,parallelBranches:E,parallelBranchIds:P==="parallel"?T:void 0,checkpoint:m.checkpoint||(f?.checkpoint&&f.checkpoint.toLowerCase()!=="none"?f.checkpoint:null),includeDiff:m.includeDiff||(f?.includeDiff&&f.includeDiff.toLowerCase()!=="none"?f.includeDiff:null),resourceLock:m.resourceLock||f?.resourceLock||null,maxIterations:m.maxIterations??null,onMaxIterations:m.onMaxIterations||null,subflowDomainId:m.subflowDomainId||null,subflowRef:O?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:r.get(m.id)||0,warningCount:i.get(m.id)||0};h.push(S),d.set(S.id,S)}let u=[],c=0;for(let m of e.edges||[]){let f=d.get(m.fromStepId);if(!f)continue;let P=(m.kind||"").toLowerCase();if(P==="onmaxiterations"||P==="onbudgetexceeded"||mn(m.toStepId)){let T=m.toStepId,E=P==="onmaxiterations"?`超限→${T}`:P==="onbudgetexceeded"?`超预算→${T}`:`${Yn(m.kind,m.branchName,m.sourceSubflowExit)||m.kind}→${T}`;f.escapeBadges.some(S=>S.label===E)||f.escapeBadges.push({label:E,target:T,kind:T==="$escalate"?"escalate":T==="$fail"?"fail":"max_iter"});continue}if(!d.has(m.toStepId))continue;let{isHappy:O,isFail:x}=Ma(m.kind,m.decisionRole);u.push({id:`pe_${c++}_${m.fromStepId}_${m.toStepId}`,from:m.fromStepId,to:m.toStepId,kind:m.kind,label:Yn(m.kind,m.branchName,m.sourceSubflowExit),branchName:m.branchName||null,exitName:m.sourceSubflowExit||null,isHappy:O,isFail:x,isLoopEdge:!!m.isLoopEdge,isBoundedLoopEdge:!!m.isBoundedLoopEdge,maxIterations:m.maxIterations??f.maxIterations,startsNewRound:!!m.startsNewRound})}let g=new Map;for(let m of e.loopBoundaries||[]){let f=new Set(m.cycleStepIds||[m.stepId]);for(let P of f){let O=g.get(P)||new Set;for(let x of f)O.add(x);g.set(P,O)}}return{entryId:e.entryStepId||h[0]?.id||"",nodes:h,edges:u,subflowDomains:e.subflowDomains||[],loopCycleMap:g}}function Di(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let s=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);s>0&&(t+=s*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function Ba(e,t="TD"){let n=t==="TD"?224:210,s=t==="TD"?56:72,o=t==="TD"?42:34,r=36,i=36,d=e.nodes;if(d.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let h=e.edges.filter(A=>!A.isLoopEdge&&A.from!==A.to),u=e.edges.filter(A=>A.isLoopEdge||A.from===A.to),c=new Map,g=new Map;for(let A of d)c.set(A.id,[]),g.set(A.id,[]);for(let A of h)c.get(A.from)?.push(A),g.get(A.to)?.push(A);let m=new Map;for(let A of d)m.set(A.id,(g.get(A.id)||[]).length);let f=new Map,P=[];e.entryId&&m.get(e.entryId)===0&&(P.push(e.entryId),f.set(e.entryId,0));for(let A of d)A.id!==e.entryId&&(m.get(A.id)||0)===0&&(P.push(A.id),f.set(A.id,0));if(P.length===0){let A=e.entryId||d[0].id;P.push(A),f.set(A,0)}let O=new Set,x=0;for(;x<P.length;){let A=P[x++];if(O.has(A))continue;O.add(A);let _=f.get(A)??0;for(let Z of c.get(A)||[]){let V=f.get(Z.to)??-1;_+1>V&&f.set(Z.to,_+1);let Y=(m.get(Z.to)||1)-1;m.set(Z.to,Y),Y<=0&&!O.has(Z.to)&&P.push(Z.to)}}for(let A of d)if(!f.has(A.id)){let _=(g.get(A.id)||[]).map(Z=>f.get(Z.from)).filter(Z=>Z!==void 0);f.set(A.id,_.length>0?Math.max(..._)+1:0)}let T=new Set,E=e.entryId||d[0].id;for(;E&&!T.has(E);){T.add(E);let A=c.get(E)||[];E=(A.find(Z=>Z.isHappy)||A[0])?.to}let S=Math.max(0,...f.values()),F=Array.from({length:S+1},()=>[]);for(let A of d)F[f.get(A.id)??0].push(A);let B=new Map;for(let A=0;A<=S;A++){let _=F[A];_.sort((Z,V)=>{let Y=T.has(Z.id)?0:1,ne=T.has(V.id)?0:1;if(Y!==ne)return Y-ne;let J=fe=>{let me=(g.get(fe)||[]).map(X=>B.get(X.from)).filter(X=>X!==void 0);return me.length?me.reduce((X,te)=>X+te,0)/me.length:99},se=J(Z.id)-J(V.id);return Math.abs(se)>.01?se:Z.id.localeCompare(V.id)}),_.forEach((Z,V)=>B.set(Z.id,V))}let L=new Map;for(let A of d)L.set(A.id,Di(A));let W=F.map(A=>A.reduce((_,Z)=>Math.max(_,t==="TD"?L.get(Z.id)||88:n),88)),v=[],H=t==="TD"?i:r;for(let A=0;A<=S;A++)v.push(H),H+=W[A]+s;let N=Math.max(1,...F.map(A=>A.length)),z=Array.from({length:N},()=>t==="TD"?n:96);if(t==="LR")for(let A of d){let _=B.get(A.id)||0;z[_]=Math.max(z[_],L.get(A.id)||92)}let G=[],k=t==="TD"?r:i;for(let A=0;A<N;A++)G.push(k),k+=z[A]+o;let M=[],$=new Map;for(let A of d){let _=f.get(A.id)??0,Z=B.get(A.id)??0,V=L.get(A.id)||88,Y=t==="TD"?G[Z]:v[_],ne=t==="TD"?v[_]:G[Z],J={...A,x:Y,y:ne,w:n,h:V,layer:_,lane:Z};M.push(J),$.set(J.id,J)}let I=[];for(let A of e.subflowDomains){let _=A.stepIds.map(J=>$.get(J)).filter(J=>!!J);if(_.length===0)continue;let Z=Math.min(..._.map(J=>J.x))-14,V=Math.min(..._.map(J=>J.y))-26,Y=Math.max(..._.map(J=>J.x+J.w))+14,ne=Math.max(..._.map(J=>J.y+J.h))+14;I.push({domainId:A.domainId,subflowRef:A.subflowRef,x:Z,y:V,w:Y-Z,h:ne-V})}let y=[],D=new Map;for(let A of h){let _=D.get(A.from)||[];_.push(A),D.set(A.from,_)}for(let A of h){let _=$.get(A.from),Z=$.get(A.to);if(!_||!Z)continue;let V=D.get(A.from)||[A],Y=V.indexOf(A),ne=V.length>1?(Y-(V.length-1)/2)*20:0;if(t==="TD"){let J=_.x+_.w/2+ne,se=_.y+_.h,fe=Z.x+Z.w/2,me=Z.y,X=Math.max(28,Math.abs(me-se)*.48),te=`M ${J} ${se} C ${J} ${se+X}, ${fe} ${me-X}, ${fe} ${me}`;y.push({...A,path:te,labelX:(J+fe)/2+(Math.abs(J-fe)<12?0:fe>J?8:-8),labelY:(se+me)/2})}else{let J=_.x+_.w,se=_.y+_.h/2+ne*.7,fe=Z.x,me=Z.y+Z.h/2,X=Math.max(28,Math.abs(fe-J)*.48),te=`M ${J} ${se} C ${J+X} ${se}, ${fe-X} ${me}, ${fe} ${me}`;y.push({...A,path:te,labelX:(J+fe)/2,labelY:(se+me)/2-8})}}let l=Math.max(...M.map(A=>A.x+A.w)),p=Math.max(...M.map(A=>A.y+A.h)),w=[],U=[...u].sort((A,_)=>{let Z=$.get(A.from),V=$.get(A.to),Y=$.get(_.from),ne=$.get(_.to),J=Z&&V?Math.abs(Z.layer-V.layer):0,se=Y&&ne?Math.abs(Y.layer-ne.layer):0;return J-se}),j=t==="TD"?l:p;for(let A of U){let _=$.get(A.from),Z=$.get(A.to);if(!_||!Z)continue;let V=Math.min(_.layer,Z.layer),Y=Math.max(_.layer,Z.layer),ne=0;for(;ne<w.length&&w[ne].some(([se,fe])=>!(Y<se||V>fe));)ne++;if(w[ne]||(w[ne]=[]),w[ne].push([V,Y]),t==="TD"){let J=l+36+ne*34;j=Math.max(j,J+34);let se=_.x+_.w,fe=_.y+_.h*.62,me=Z.x+Z.w,X=Z.y+Z.h*.36,te=X<fe?-1:1,K=Math.min(12,Math.abs(X-fe)/2),oe=fe===X?`M ${se} ${fe} C ${J} ${fe-28}, ${J} ${X+28}, ${me} ${X}`:`M ${se} ${fe} L ${J-K} ${fe} Q ${J} ${fe} ${J} ${fe+te*K} L ${J} ${X-te*K} Q ${J} ${X} ${J-K} ${X} L ${me} ${X}`;y.push({...A,path:oe,labelX:J,labelY:(fe+X)/2,loopTrack:ne})}else{let J=p+34+ne*30;j=Math.max(j,J+26);let se=_.x+_.w*.62,fe=_.y+_.h,me=Z.x+Z.w*.36,X=Z.y+Z.h,te=me<se?-1:1,K=Math.min(12,Math.abs(me-se)/2),oe=se===me?`M ${se} ${fe} C ${se-28} ${J}, ${me+28} ${J}, ${me} ${X}`:`M ${se} ${fe} L ${se} ${J-K} Q ${se} ${J} ${se+te*K} ${J} L ${me-te*K} ${J} Q ${me} ${J} ${me} ${J-K} L ${me} ${X}`;y.push({...A,path:oe,labelX:(se+me)/2,labelY:J-4,loopTrack:ne})}}let b=Math.max(360,(t==="TD"?j:l)+r+20),R=Math.max(240,(t==="TD"?p:j)+i+20);return{direction:t,width:b,height:R,nodes:M,edges:y,subflowBoxes:I,nodeMap:$,loopCycleMap:e.loopCycleMap}}var Xn={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Hi(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function Wi(e){if(!e)return"";let t=Gt(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${a(e)}">${a(n)}</span>`}function Pa(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Fi(e,t){let n=t.executions.filter(S=>S.stepId===e.id),s=e.kind==="parallel"?t.executions.filter(S=>S.stepId.startsWith(`${e.id}/`)):[],o=n[n.length-1],r=t.run,i=!!(r?.currentStepId&&r.currentStepId===e.id&&!r.isTerminal),d=o?.status||"Pending";i&&(t.isApprovalWait||r?.waitingApproval||r?.status==="WaitingApproval")?d="WaitingApproval":i&&r?.status==="WaitingVerify"?(!o||o.status==="Pending"||o.status==="Running"||o.status==="WaitingVerify")&&(d="WaitingVerify"):i&&r?.status==="WaitingMerge"?(!o||o.status==="Pending"||o.status==="Running"||o.status==="WaitingMerge")&&(d="WaitingMerge"):i&&r?.status==="Running"&&(!o||o.status==="Pending"||o.status==="Running")&&(d="Running");let h="rt-pending",u="○",c="待执行";d==="Completed"||d==="Done"?(h="rt-done",u="✓",c="已完成"):d==="Running"?(h="rt-running",u="●",c="执行中"):d==="WaitingVerify"?(h="rt-running",u="🧪",c="验证中"):d==="WaitingMerge"?(h="rt-running",u="🔀",c="合入中"):d==="WaitingApproval"?(h="rt-approval",u="⏳",c="待审批"):d==="Skipped"?(h="rt-skipped",u="↷",c="已跳过"):d==="Failed"||d==="Escalated"?(h="rt-failed",u="✕",c=d==="Escalated"?"已升级":"失败"):d==="Cancelled"&&(h="rt-cancelled",u="⊘",c="已中止");let g,m;if(e.kind==="parallel"){let S=new Map((r?.activeParallelBranches||[]).map(L=>[L.compiledBranchId,L])),F=new Map;for(let L of s)F.set(L.stepId,L);let B=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...s.map(L=>L.stepId),...(r?.activeParallelBranches||[]).filter(L=>L.compiledBranchId.startsWith(`${e.id}/`)).map(L=>L.compiledBranchId)])].map(L=>({id:L.includes("/")?L.slice(L.lastIndexOf("/")+1):L,compiledId:L,title:null,model:null,adapter:null}));if(B.length>0){m=B.map(v=>{let H=S.get(v.compiledId),N=F.get(v.compiledId),z=H?.status||N?.status||"Pending",G=St(z);return{branchId:v.id,compiledId:v.compiledId,title:v.title,status:z,icon:G.icon,cls:G.cls,model:H?.model||N?.model||v.model||null,adapter:H?.adapterName||N?.adapterName||v.adapter||null,sessionId:H?.sessionId||null,verdict:H?.verdict||N?.verdict||null}});let L=m.filter(v=>v.status==="Completed"||v.status==="Done"||v.status==="Skipped").length,W=m.filter(v=>v.status==="Running").length;g=W>0?`⑂ ${L}/${m.length} (运行:${W})`:`⑂ ${L}/${m.length}`}}let f=0;if(r?.loopDomainIterations)for(let[S,F]of Object.entries(r.loopDomainIterations))(S===e.id||S.endsWith(`::${e.id}`))&&(f=Math.max(f,F));let P=r?.stepGlobalAttempts?.[e.id]||n.length,O="";e.maxIterations&&(f>0||P>1)?O=`↺ ${Math.max(f,P)}/${e.maxIterations}`:P>1&&(O=`↺ ×${P}`);let x=[];if(o?.startedAtUtc){let S=new Date(o.startedAtUtc).getTime(),F=o.endedAtUtc?new Date(o.endedAtUtc).getTime():Date.now(),B=Math.max(0,(F-S)/1e3);Number.isFinite(B)&&x.push(Ge(B))}let E=[...n,...s].reduce((S,F)=>S+(F.inputTokens||0)+(F.outputTokens||0),0);return E>0&&x.push(`${Pa(E)} tok`),{statusCls:h,statusIcon:u,statusLabel:c,loopText:O,telemetryText:x.join(" · "),isCurrent:i,parallelSummary:g,parallelBranches:m}}function fn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,s=t.direction||"TD",o=!!t.readOnly,r="pan",i=null,d=new Set,h=null,u=null,c=!!t.initialViewport,g=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let m=e.querySelector(".wf-dag-stage"),f=e.querySelector(".wf-canvas-world"),P=e.querySelector(".wf-svg-layer"),O=e.querySelector(".wf-html-layer"),x=e.querySelector(".wf-marquee-box"),T=e.querySelector(".wf-edge-floating-bar"),E=e.querySelector(".wf-runtime-step-detail"),S=null,F={x:0,y:0},B={tx:0,ty:0},L=null,W=null,v=!1,H=()=>{f.style.transform=`translate3d(${g.tx.toFixed(1)}px, ${g.ty.toFixed(1)}px, 0) scale(${g.scale.toFixed(3)})`,t.onViewportChange?.({...g})},N=(b,R)=>{let A=m.getBoundingClientRect();return{x:(b-A.left-g.tx)/g.scale,y:(R-A.top-g.ty)/g.scale}},z=()=>{if(!i||i.nodes.length===0)return;let b=m.getBoundingClientRect(),R=Math.max(240,b.width||m.clientWidth||640),A=Math.max(180,b.height||m.clientHeight||360),_=24,Z=(R-_*2)/Math.max(1,i.width),V=(A-_*2)/Math.max(1,i.height),Y=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(Z,V)));g={scale:Y,tx:Math.max(_,(R-i.width*Y)/2),ty:Math.max(_,(A-i.height*Y)/2)},c=!0,H()},G=(b,R)=>{let A=m.getBoundingClientRect(),_=R?R.x-A.left:A.width/2,Z=R?R.y-A.top:A.height/2,V=g.scale,Y=Math.max(.25,Math.min(2.2,V*b)),ne=Y/V;g={scale:Y,tx:_-(_-g.tx)*ne,ty:Z-(Z-g.ty)*ne},H()},k=b=>{if(!i||b.length===0)return;let R=b.map(se=>i.nodeMap.get(se)).filter(se=>!!se);if(R.length===0)return;let A=Math.min(...R.map(se=>se.x)),_=Math.min(...R.map(se=>se.y)),Z=Math.max(...R.map(se=>se.x+se.w)),V=Math.max(...R.map(se=>se.y+se.h)),Y=(A+Z)/2,ne=(_+V)/2,J=m.getBoundingClientRect();g.tx=J.width/2-Y*g.scale,g.ty=J.height/2-ne*g.scale,H()},M=()=>{let b=h&&i&&i.edges.find(R=>R.id===h)||null;$(b),t.onSelectionChange?.([...d],b),t.mode==="runtime"&&D()},$=b=>{if(!b||t.mode!=="studio"||o||!t.onDeleteEdge){T.classList.add("hidden"),T.innerHTML="";return}T.classList.remove("hidden"),T.innerHTML=`
      <span class="mono" style="font-size:11px;">${a(b.from)} → ${a(b.to)} (${a(b.label||b.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,T.querySelector(`#${n}_delEdge`)?.addEventListener("click",R=>{R.stopPropagation(),t.onDeleteEdge?.(b)})},I=()=>{if(!i)return;let b=O.querySelectorAll(".wf-node-card"),R=P.querySelectorAll("g[data-edge-id]");if(!W){b.forEach(V=>{V.classList.remove("is-related","is-dimmed","is-loop-member")}),R.forEach(V=>{V.classList.remove("is-related","is-dimmed")});return}let A=new Set([W]),_=i.loopCycleMap.get(W)||new Set;for(let V of _)A.add(V);let Z=new Set;for(let V of i.edges)(V.from===W||V.to===W||_.has(V.from)&&_.has(V.to))&&(Z.add(V.id),A.add(V.from),A.add(V.to));b.forEach(V=>{let Y=V.dataset.stepId||"";V.classList.toggle("is-related",A.has(Y)),V.classList.toggle("is-loop-member",_.has(Y)&&Y!==W),V.classList.toggle("is-dimmed",!A.has(Y))}),R.forEach(V=>{let Y=V.dataset.edgeId||"";V.classList.toggle("is-related",Z.has(Y)),V.classList.toggle("is-dimmed",!Z.has(Y))})},y=()=>{O.querySelectorAll(".wf-node-card").forEach(b=>{b.classList.toggle("is-selected",d.has(b.dataset.stepId||""))}),P.querySelectorAll("g[data-edge-id]").forEach(b=>{b.classList.toggle("is-selected",b.dataset.edgeId===h)})},D=()=>{if(!E||t.mode!=="runtime")return;let b=[...d][0];if(!b||!i||!u){E.classList.add("hidden"),E.innerHTML="";return}let R=i.nodeMap.get(b);if(!R){E.classList.add("hidden");return}let A=u.executions.filter(J=>J.stepId===b||R.kind==="parallel"&&J.stepId.startsWith(`${b}/`)).slice().reverse(),_=new Map((u.run?.activeParallelBranches||[]).map(J=>[J.executionId,J])),Z=u.currentPrompt?.stepId===b&&!u.run?.isTerminal,V=Xn[R.kind]||Xn.agent,Y=A.length>0?A.map(J=>{let se=J.startedAtUtc?Ge(Math.max(0,((J.endedAtUtc?new Date(J.endedAtUtc).getTime():Date.now())-new Date(J.startedAtUtc).getTime())/1e3)):"-",fe=(J.inputTokens||0)+(J.outputTokens||0),X=J.stepId!==b&&J.stepId.startsWith(`${b}/`)?J.stepId.slice(b.length+1):J.parallelBranchId||"",te=_.get(J.executionId),K=St(J.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${X?`<span class="tag tag-wf mono">⑂ ${a(X)}</span>`:""}
                <span class="tag">#${J.globalAttempt}${J.loopIteration>0?` / 环#${J.loopIteration}`:""}</span>
                <span class="tag ${K.cls}">${K.icon} ${a(K.label)}</span>
                ${J.adapterName?`<span class="tag">${a(J.adapterName)}</span>`:""}
                ${J.model?`<span class="tag mono">${a(J.model)}</span>`:""}
                ${te?.sessionId?`<span class="tag mono" title="会话 ID: ${a(te.sessionId)}">sess:${a(te.sessionId.slice(0,8))}</span>`:""}
                ${J.verdict?`<span class="tag tag-plan">结论: ${a(J.verdict)}</span>`:""}
                ${J.nextStepId?`<span class="tag">→ ${a(J.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${a(se)}${fe>0?` · ${Pa(fe)} tok`:""} · ${a(He(J.startedAtUtc))}</span>
              </div>
              ${J.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${a(J.artifactPath)}">${a(J.artifactPath)}</button>
                </div>
              `:""}
              ${J.summary?`<div class="wf-rt-note">${a(J.summary)}</div>`:""}
              ${J.error?`<div class="wf-rt-note is-err">${a(J.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',ne=Z&&(u.currentPrompt?.fullPrompt||u.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${a(u.currentPrompt.fullPrompt||u.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";E.classList.remove("hidden"),E.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${V.icon}</span>
          <strong>${a(R.label)}</strong>
          <code class="text-muted">${a(R.id)}</code>
          <span class="tag">${a(V.label)}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      <div class="wf-rt-attempts">${Y}</div>
      ${ne}
    `,E.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{d.clear(),y(),E.classList.add("hidden")}),E.querySelectorAll("[data-open-artifact]").forEach(J=>{J.onclick=()=>{let se=J.dataset.openArtifact||"";se&&(u?.onOpenArtifact?u.onOpenArtifact(se):Je(se,"已复制产物路径"))}})},l=b=>{i=Ba(b,s),P.setAttribute("width",String(i.width)),P.setAttribute("height",String(i.height)),P.setAttribute("viewBox",`0 0 ${i.width} ${i.height}`),f.style.width=`${i.width}px`,f.style.height=`${i.height}px`;let R=u?.run&&!u.run.isTerminal?u.run.currentStepId:null,A=u?.executions[u.executions.length-1],_=i.subflowBoxes.map(V=>`
      <g class="wf-subflow-group">
        <rect class="wf-subflow-box" x="${V.x}" y="${V.y}" width="${V.w}" height="${V.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${V.x+10}" y="${V.y+16}">⧉ ${a(V.domainId)} (${a(V.subflowRef)})</text>
      </g>
    `).join(""),Z=i.edges.map(V=>{let Y=V.id===h,ne=!!(R&&(V.to===R&&A?.stepId===V.from||V.from===R)),J=V.isLoopEdge?`${n}_arr_loop`:V.isFail?`${n}_arr_fail`:V.isHappy?`${n}_arr_happy`:`${n}_arr_def`,se=["wf-edge-group",V.isLoopEdge?"is-loop":"",V.isFail?"is-fail":"",V.isHappy?"is-happy":"",Y?"is-selected":"",ne?"is-runtime-active":""].filter(Boolean).join(" "),fe=V.isLoopEdge&&V.maxIterations?`${V.label||"回环"} ≤${V.maxIterations}`:V.label,me=V.startsNewRound?`${fe?`${fe} · `:""}↻新轮`:fe,X=me?Math.max(32,me.length*10+14):0,te=me?`<g class="wf-edge-label-g" transform="translate(${V.labelX.toFixed(1)}, ${V.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-X/2).toFixed(1)}" y="-9" width="${X}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${a(me)}</text>
           </g>`:"";return`
        <g class="${se}" data-edge-id="${a(V.id)}">
          <path class="wf-edge-path" d="${V.path}" marker-end="url(#${J})"></path>
          <path class="wf-edge-hit" d="${V.path}"></path>
          ${te}
        </g>
      `}).join("");P.innerHTML=`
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
      ${_}
      ${Z}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,O.innerHTML=i.nodes.map(V=>{let Y=Xn[V.kind]||Xn.agent,ne=d.has(V.id),J=u?Fi(V,u):null,se=[];if(V.kind==="agent"&&V.model&&se.push(Wi(V.model)),V.skills&&V.skills.length>0){let K=V.skills.slice(0,2).map(oe=>oe.replace(/^(repo|global|user|builtin):/i,""));for(let oe of K)se.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${a(oe)}">${a(oe)}</span>`);V.skills.length>2&&se.push(`<span class="wf-chip wf-chip-skill">+${V.skills.length-2}</span>`)}V.exitCheckCount&&V.exitCheckCount>0&&se.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${V.exitCheckCount}</span>`),V.verifyMode&&se.push(`<span class="wf-chip">${a(V.verifyMode)}</span>`),V.publishMode&&se.push(`<span class="wf-chip wf-chip-branch">${a(V.publishMode)}</span>`),V.deliverMode&&se.push(`<span class="wf-chip wf-chip-branch">${a(V.deliverMode)}</span>`),V.kind==="parallel"&&V.joinMode&&se.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${a(V.joinMode)}</span>`),J?.parallelSummary&&se.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${a(J.parallelSummary)}</span>`),V.checkpoint&&se.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${a(V.checkpoint)}">📌 ${a(V.checkpoint)}</span>`),V.includeDiff&&se.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${a(V.includeDiff)}">Δ ${a(V.includeDiff)}</span>`),V.resourceLock&&se.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${a(V.resourceLock)}">🔒 ${a(V.resourceLock)}</span>`),V.targetBranch&&se.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${a(V.targetBranch)}</span>`),V.uses&&se.push(`<span class="wf-chip wf-chip-subflow" title="${a(V.uses)}">uses:${a(V.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),V.when&&se.push(`<span class="wf-chip" title="when: ${a(V.when)}">when</span>`),V.maxIterations&&!J?.loopText&&se.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${V.maxIterations}</span>`),J?.loopText&&se.push(`<span class="wf-chip wf-chip-loop">${a(J.loopText)}</span>`),J?.telemetryText&&se.push(`<span class="wf-chip wf-chip-tel">${a(J.telemetryText)}</span>`);let fe="";V.kind==="parallel"&&(J?.parallelBranches&&J.parallelBranches.length>0?fe=`<div class="wf-parallel-branches">${J.parallelBranches.map(K=>`
            <div class="wf-parallel-branch-row ${K.cls}" title="${a(`${K.compiledId}${K.sessionId?` · 会话 ${K.sessionId}`:""}${K.verdict?` · 结论 ${K.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${K.icon}</span>
              <span class="wf-parallel-branch-name mono">${a(K.branchId)}</span>
              ${K.verdict?`<span class="wf-parallel-branch-meta">${a(K.verdict)}</span>`:K.model?`<span class="wf-parallel-branch-meta">${a(K.model.length>10?`${K.model.slice(0,9)}…`:K.model)}</span>`:""}
            </div>
          `).join("")}</div>`:V.parallelBranches&&V.parallelBranches.length>0&&(fe=`<div class="wf-parallel-branches">${V.parallelBranches.map(K=>`
            <div class="wf-parallel-branch-row" title="${a(`${K.id}${K.title?` (${K.title})`:""}${K.model?` · ${K.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${a(K.id)}</span>
              ${K.model?`<span class="wf-parallel-branch-meta">${a(K.model.length>10?`${K.model.slice(0,9)}…`:K.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let me=[];for(let K of V.escapeBadges)me.push(`<span class="wf-esc-badge is-${K.kind}" title="${a(K.label)}">⚡ ${a(K.label)}</span>`);for(let K of V.danglingEdges)me.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${a(K.originalTarget)})</span>`);let X=t.mode==="studio"&&!o?`<div class="wf-node-ports">
             ${Hi(V.kind).map(K=>`<button type="button" class="wf-port ${K.cls}" data-port-from="${a(V.id)}" data-port-kind="${a(K.portKind)}" title="拖拽连线：${a(K.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",Y.cls,ne?"is-selected":"",V.isEntry?"is-entry":"",V.errorCount>0?"has-error":"",J?J.statusCls:"",J?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${a(V.id)}" style="left:${V.x}px;top:${V.y}px;width:${V.w}px;min-height:${V.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${J?J.statusIcon:Y.icon}</span>
            <span class="wf-node-title" title="${a(V.label)}">${a(V.label)}</span>
            ${V.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${V.errorCount>0?`<span class="wf-node-err-dot" title="${V.errorCount} 个校验错误">!${V.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${a(V.id)} <span class="wf-node-kind-lbl">· ${a(Y.label)}</span></div>
          ${se.length>0?`<div class="wf-node-chips">${se.join("")}</div>`:""}
          ${fe}
          ${me.length>0?`<div class="wf-node-alerts">${me.join("")}</div>`:""}
          ${X}
        </div>
      `}).join(""),O.querySelectorAll(".wf-node-card").forEach(V=>{let Y=V.dataset.stepId||"";V.addEventListener("mouseenter",()=>{W=Y,I()}),V.addEventListener("mouseleave",()=>{W===Y&&(W=null,I())}),V.addEventListener("click",ne=>{ne.stopPropagation(),h=null,t.mode==="studio"&&(ne.shiftKey||ne.ctrlKey||ne.metaKey)?d.has(Y)?d.delete(Y):d.add(Y):d=new Set([Y]),y(),M()}),V.addEventListener("dblclick",ne=>{ne.stopPropagation(),t.onNodeDoubleClick?.(Y)})}),O.querySelectorAll(".wf-port").forEach(V=>{V.addEventListener("pointerdown",Y=>{Y.stopPropagation(),Y.preventDefault();let ne=V.dataset.portFrom||"",J=V.dataset.portKind||"next",se=N(Y.clientX,Y.clientY);S="connect",L={stepId:ne,portKind:J,x:se.x,y:se.y},m.classList.add("is-connecting")})}),P.querySelectorAll("g[data-edge-id]").forEach(V=>{V.addEventListener("click",Y=>{Y.stopPropagation();let ne=V.dataset.edgeId||null;d.clear(),h=h===ne?null:ne,y(),M()})}),H(),t.mode==="runtime"&&D()},p=b=>{b.preventDefault();let R=b.deltaY<0?1.12:1/1.12;G(R,{x:b.clientX,y:b.clientY})},w=b=>{if(b.button!==0&&b.button!==1)return;let R=b.target;if(!(R?.closest(".wf-node-card")||R?.closest(".wf-runtime-mini-controls")||R?.closest(".wf-edge-floating-bar")))if(F={x:b.clientX,y:b.clientY},t.mode==="studio"&&(b.shiftKey||r==="select")&&b.button===0){S="marquee",x.classList.remove("hidden");let A=m.getBoundingClientRect();x.style.left=`${b.clientX-A.left}px`,x.style.top=`${b.clientY-A.top}px`,x.style.width="0px",x.style.height="0px"}else S="pan",B={tx:g.tx,ty:g.ty},m.classList.add("is-panning")},U=b=>{if(!(!S||v)){if(S==="pan")g.tx=B.tx+(b.clientX-F.x),g.ty=B.ty+(b.clientY-F.y),H();else if(S==="marquee"){let R=m.getBoundingClientRect(),A=Math.min(F.x,b.clientX)-R.left,_=Math.min(F.y,b.clientY)-R.top,Z=Math.abs(b.clientX-F.x),V=Math.abs(b.clientY-F.y);x.style.left=`${A}px`,x.style.top=`${_}px`,x.style.width=`${Z}px`,x.style.height=`${V}px`}else if(S==="connect"&&L){let R=N(b.clientX,b.clientY),A=P.querySelector(`#${n}_draftPath`);if(A){A.classList.remove("hidden");let _=L.x,Z=L.y,V=(R.x-_)*.45,Y=(R.y-Z)*.45,ne=s==="TD"?`M ${_} ${Z} C ${_} ${Z+Y}, ${R.x} ${R.y-Y}, ${R.x} ${R.y}`:`M ${_} ${Z} C ${_+V} ${Z}, ${R.x-V} ${R.y}, ${R.x} ${R.y}`;A.setAttribute("d",ne)}}}},j=b=>{if(!S||v)return;let R=S;if(S=null,m.classList.remove("is-panning","is-connecting"),R==="pan")Math.hypot(b.clientX-F.x,b.clientY-F.y)<5&&(d.size>0||h)&&(d.clear(),h=null,y(),M());else if(R==="marquee"){if(x.classList.add("hidden"),i){let A=N(Math.min(F.x,b.clientX),Math.min(F.y,b.clientY)),_=N(Math.max(F.x,b.clientX),Math.max(F.y,b.clientY)),Z=b.shiftKey?new Set(d):new Set;for(let V of i.nodes)V.x<_.x&&V.x+V.w>A.x&&V.y<_.y&&V.y+V.h>A.y&&Z.add(V.id);d=Z,h=null,y(),M()}}else if(R==="connect"&&L){let A=P.querySelector(`#${n}_draftPath`);A&&A.classList.add("hidden");let Z=document.elementFromPoint(b.clientX,b.clientY)?.closest(".wf-node-card")?.dataset.stepId;Z&&Z!==L.stepId&&t.onConnectPort?.(L.stepId,L.portKind,Z),L=null}};return m.addEventListener("wheel",p,{passive:!1}),m.addEventListener("pointerdown",w),window.addEventListener("pointermove",U),window.addEventListener("pointerup",j),e.querySelectorAll("[data-rt-act]").forEach(b=>{b.onclick=R=>{R.stopPropagation();let A=b.dataset.rtAct;A==="fit"?z():A==="zoomIn"?G(1.18):A==="zoomOut"&&G(1/1.18)}}),{render(b,R={}){R.direction&&(s=R.direction),R.readOnly!==void 0&&(o=R.readOnly),R.selectedStepIds!==void 0&&(d=new Set(R.selectedStepIds)),R.selectedEdgeId!==void 0&&(h=R.selectedEdgeId),R.runtimeOverlay!==void 0&&(u=R.runtimeOverlay),l(b),R.fitIfFirst&&!c&&window.requestAnimationFrame(()=>{v||z()})},setInteractionTool(b){r=b,m.classList.toggle("is-select-tool",b==="select")},fitToView:z,zoomBy(b){G(b)},centerOnNodes:k,getViewport(){return{...g}},setViewport(b){g={...b},c=!0,H()},getLayout(){return i},destroy(){v=!0,m.removeEventListener("wheel",p),m.removeEventListener("pointerdown",w),window.removeEventListener("pointermove",U),window.removeEventListener("pointerup",j)}}}function Oi(e,t,n){let s=n?.preview,o=Array.isArray(t?.executions)?t.executions:[],r=new Map;for(let c of o)r.set(c.stepId,c);let i=[];if(s?.nodes?.length)for(let c of s.nodes)i.push({id:c.id,label:c.label||c.id,kind:c.kind||"step",parallelBranchIds:c.parallelBranchIds});else{let c=new Set;for(let g of o)g.stepId.includes("/")&&c.has(g.stepId.split("/")[0])||c.has(g.stepId)||(c.add(g.stepId),i.push({id:g.stepId,label:g.stepId,kind:g.stepKind}));t?.run?.currentStepId&&!c.has(t.run.currentStepId)&&i.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(i.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let d=t?.run?.currentStepId||"",h=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${i.map((c,g)=>{let m=r.get(c.id),f=d===c.id,P=m?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?P="WaitingApproval":f&&h==="WaitingVerify"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingVerify")&&(P="WaitingVerify"):f&&h==="WaitingMerge"?(!m||m.status==="Pending"||m.status==="Running"||m.status==="WaitingMerge")&&(P="WaitingMerge"):f&&(h==="Running"||e.status==="Running")&&(!m||m.status==="Pending"||m.status==="Running")&&(P="Running");let O=St(P),x=m&&(m.globalAttempt>1||m.loopIteration>0)?`<span class="wf-step-iter">#${m.globalAttempt}${m.loopIteration>0?`/L${m.loopIteration}`:""}</span>`:"",T="";if(c.kind.toLowerCase()==="parallel"){let E=c.parallelBranchIds?.length?c.parallelBranchIds:[...new Set(o.filter(S=>S.stepId.startsWith(`${c.id}/`)).map(S=>S.stepId))];E.length>0&&(T=`<span class="wf-step-iter">⑂${E.filter(F=>{let B=r.get(F);return B&&(B.status==="Completed"||B.status==="Done"||B.status==="Skipped")}).length}/${E.length}</span>`)}return`
      ${g>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${O.cls}${f?" is-current":""}" title="${a(`${c.id} (${c.kind}) · ${O.label}`)}">
        <span class="wf-step-icon">${O.icon}</span>
        <span class="wf-step-name">${a(c.label)}</span>
        <span class="wf-step-kind">${a(c.kind)}</span>
        ${T}
        ${x}
      </div>
    `}).join("")}</div>`}function Ni(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",s=Array.isArray(e.executions)?e.executions:[],o=n?s.filter(i=>i.stepId.startsWith(`${n}/`)):[];return t.length===0&&o.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(i=>{let d=St(i.status);return`<span class="tag ${d.cls}" title="${a(`${i.compiledBranchId}${i.sessionId?` · 会话 ${i.sessionId}`:""}${i.error?` · ${i.error}`:""}`)}">${d.icon} ⑂ ${a(i.branchId)}${i.model?` (${a(i.model)})`:""}${i.sessionId?` · ${a(i.sessionId.slice(0,6))}`:""}</span>`}):o.map(i=>{let d=St(i.status),h=i.stepId.slice(n.length+1);return`<span class="tag ${d.cls}" title="${a(`${i.stepId} · ${d.label}`)}">${d.icon} ⑂ ${a(h)}${i.model?` (${a(i.model)})`:""}${i.verdict?` · ${a(i.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function qi(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),s=Array.isArray(t?.preview?.loopBoundaries)?t.preview.loopBoundaries:[],o=Array.isArray(e.executions)?e.executions:[],r=n.map(([d,h])=>{let u=s.find(g=>g.loopKey===d||g.subflowDomainId===d||g.stepId===d),c=u?` / ${u.maxIterations} (超限→${u.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${a(d)}">🔁 ${a(d)}: ${h}${a(c)}</span>`});if(r.length===0&&o.length===0)return"";let i=o.slice(-12).reverse().map(d=>{let h=St(d.status),u=d.transitionEdgeKind?`边:${d.transitionEdgeKind}`:"",c=d.verdict?`结论:${d.verdict}`:"",g=d.nextStepId?`→ ${d.nextStepId}`:"",m=d.loopIteration>0?`循环#${d.loopIteration}`:`第${d.globalAttempt}次`,f=d.error||d.summary||"",P=d.endedAtUtc?Ge(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${h.cls}">${h.icon} ${a(d.stepId)}</span>
        <span class="tag">${a(d.stepKind)}</span>
        <span class="tag">${a(m)}</span>
        ${u?`<span class="tag tag-plan">${a(u)}</span>`:""}
        ${c?`<span class="tag">${a(c)}</span>`:""}
        ${g?`<span class="tag">${a(g)}</span>`:""}
        <span class="text-faint wf-exec-dur">${a(P)}</span>
        ${f?`<div class="wf-exec-note">${a(f)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${r.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${i?`<div class="wf-exec-list">${i}</div>`:""}
    </div>
  `}function jt(e,t,n,s,o){let r=document.getElementById("detailSlotWorkflow");if(!r)return;let i=e.detail.task;if(!(i.executionMode==="Workflow"||!!(i.workflowId||i.workflowRunId))){cn(),r.innerHTML="",delete r.dataset.wfSig;return}let h=i.workflowRunId||"",u=h?Q.workflowRunCache.get(h):void 0,c=h?Q.workflowAnalyticsCache.get(h):void 0,g=h?Q.workflowAnalyticsError.get(h):void 0,m=Array.isArray(u?.executions)?u.executions:[],f=i.workflowId?Q.workflowPreviewCache.get(i.workflowId):void 0,P=i.status==="Waiting"&&i.waitKind==="WorkflowApproval",O=h?Ut(h,u):"",T=(O?Q.workflowApprovalCache.get(O):void 0)||u?.pendingApproval||null,E=O?Q.workflowApprovalError.get(O):void 0,S=u?.maxTotalSteps||f?.preview?.maxTotalSteps||50,F=JSON.stringify({taskId:i.id,status:i.status,waitKind:i.waitKind,waitReason:i.waitReason,workflowId:i.workflowId,runId:h,runStatus:u?.run?.status,currentStepId:u?.run?.currentStepId,currentExecutionId:u?.run?.currentExecutionId,currentRound:u?.run?.currentRound,budgetExceeded:u?.run?.budgetExceededTriggered,activeBranches:u?.run?.activeParallelBranches?.map(k=>`${k.branchId}:${k.status}:${k.sessionId||""}`),totalSteps:u?.run?.totalStepsExecuted,maxSteps:S,execLen:m.length,lastExec:m[m.length-1]?.status,lastExecUpdated:m[m.length-1]?.endedAtUtc,hasPreview:!!f?.preview?.nodes?.length,approvalStep:T?.stepId,approvalNonce:T?.approvalNonce||"",requireNoteOnReject:!!T?.requireNoteOnReject,approvalErr:E,analyticsRounds:c?.rounds?.length??-1,analyticsTokens:c?`${c.totalInputTokens}:${c.totalOutputTokens}:${c.totalCachedTokens}:${c.totalEstimatedCostUsd}`:"",analyticsErr:g||"",viewMode:Q.detailWfViewMode});if(r.dataset.wfSig===F)return;let B=document.getElementById("wfApprovalNote");B&&h&&Q.workflowApprovalDraftByRun.set(h,B.value),cn(),r.dataset.wfSig=F;let L="";if(P&&h){let k=T?.approvalNonce||"",M=T?.prompt||i.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",$=Q.workflowApprovalDraftByRun.get(h)||"";L=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${a(T?.stepId||u?.run?.currentStepId||"approval")}</span>
            ${T?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${a(M)}</div>
        <textarea id="wfApprovalNote" rows="2" placeholder="${T?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${a($)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${k?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":E?`获取审批凭证失败：${a(E)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${k?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${k?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${k?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let W=u?.run?.totalStepsExecuted??0,v=u?.run?.status||(i.workflowRunId?"加载中…":"待启动"),H=u?.run?.currentRound??(c?.rounds?.length||0),N=!!f?.preview?.nodes?.length,z=N&&Q.detailWfViewMode==="graph",G=h?Gn(c,{loading:!c&&!g,error:g,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:u?.run?.budgetExceededTriggered}):"";if(r.innerHTML=`
    ${L}
    <div class="section wf-panel-section">
      <div class="section-head">
        <h3>工作流执行进度</h3>
        <div class="action-bar" style="gap:6px;">
          <span class="text-muted" style="font-size:11.5px;">
            <code>${a(i.workflowId||"Workflow")}</code>
            · 状态 <strong>${a(v)}</strong>
            · 步数 ${W}/${S}
            ${H>0?` · 轮次 <strong>R${H}</strong>`:""}
            ${u?.run?.currentStepId?` · 当前 <code>${a(u.run.currentStepId)}</code>`:""}
          </span>
          ${N?`<button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${z?"精简条":"图视图"}</button>`:""}
        </div>
      </div>
      ${z?'<div id="detailWfGraphHost"></div>':Oi(i,u,f)}
      ${Ni(u)}
      ${qi(u,f)}
      ${G}
    </div>
  `,document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{Q.detailWfViewMode=Q.detailWfViewMode==="graph"?"strip":"graph",delete r.dataset.wfSig,jt(e,t,n,s,o)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{h&&(Q.workflowAnalyticsLastFetchAt.delete(h),Q.workflowAnalyticsError.delete(h),t.getWorkflowAnalytics({runId:h,includeRounds:!0}).then(k=>{Q.workflowAnalyticsCache.set(h,k),Q.workflowAnalyticsLastFetchAt.set(h,Date.now()),Q.mountedTaskId===i.id&&(delete r.dataset.wfSig,jt(e,t,n,s,o))}).catch(k=>{Q.workflowAnalyticsError.set(h,k.message),Q.mountedTaskId===i.id&&(delete r.dataset.wfSig,jt(e,t,n,s,o))}))}),z&&f?.preview){let k=document.getElementById("detailWfGraphHost");k&&(Q.detailRuntimeCanvas=fn(k,{mode:"runtime",direction:"LR",readOnly:!0}),Q.detailRuntimeCanvas.render(Qt(f.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:u?.run,executions:m,currentPrompt:u?.currentPrompt,isApprovalWait:P,onOpenArtifact:M=>{n.onOpenDocument({taskId:i.id,taskTitle:i.title,relativePath:M,mode:"preview"})}}}))}if(P&&h){let k=document.getElementById("wfApprovalNote");k&&(k.oninput=()=>{Q.workflowApprovalDraftByRun.set(h,k.value)});let M=()=>{un(h);let l=Ut(h,Q.workflowRunCache.get(h));t.getWorkflowApproval(h).then(p=>{Q.workflowApprovalCache.set(l,p),Q.workflowApprovalError.delete(l);try{jt(e,t,n,s,o)}catch(w){C(`刷新工作流视图失败：${w.message}`)}}).catch(p=>{Q.workflowApprovalError.set(l,p.message);try{jt(e,t,n,s,o)}catch{}})},$=document.getElementById("actWfRefreshApproval");$&&($.onclick=M);let I=async l=>{let p=document.getElementById("actWfApprove"),w=document.getElementById("actWfReject");try{let U=Q.workflowRunCache.get(h),j=Ut(h,U),b=Q.workflowApprovalCache.get(j)||U?.pendingApproval,R=b?.approvalNonce;if(!R){C("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let A=document.getElementById("wfApprovalNote"),_=A?.value.trim()||void 0;if(!l&&b?.requireNoteOnReject&&!_){C("该审批步骤要求驳回时必须填写原因说明"),A?.focus();return}p&&(p.disabled=!0),w&&(w.disabled=!0),await t.resolveWorkflowApproval(h,{approved:l,approvalNonce:R,note:_,expectedTaskRevision:i.revision}),Q.workflowApprovalDraftByRun.delete(h),un(h),Q.workflowRunLastFetchAt.delete(h),C(l?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(U){await ft(U,{actionLabel:`工作流审批（工单 #${i.id}）`,onRefresh:()=>n.onRefresh()})||C(`工作流审批操作失败：${U.message}`),un(h),Q.workflowRunLastFetchAt.delete(h),M(),p&&(p.disabled=!1),w&&(w.disabled=!1)}},y=document.getElementById("actWfApprove");y&&(y.onclick=()=>{I(!0)});let D=document.getElementById("actWfReject");D&&(D.onclick=()=>{I(!1)})}}async function Ca(e,t,n){let s=e.detail.task;if(!(s.executionMode==="Workflow"||!!(s.workflowId||s.workflowRunId)))return;let r=[];if(s.workflowId&&!Q.workflowPreviewCache.has(s.workflowId)){let d=`preview:${s.workflowId}`;Q.workflowFetchInFlight.has(d)||(Q.workflowFetchInFlight.add(d),r.push(t.validateWorkflow(s.workflowId).then(h=>(Q.workflowPreviewCache.set(s.workflowId,h),!0)).catch(()=>!1).finally(()=>{Q.workflowFetchInFlight.delete(d)})))}let i=!1;if(s.workflowRunId){let d=s.workflowRunId,h=Q.workflowRunCache.get(d),u=Q.workflowRunLastFetchAt.get(d)||0,c=["Done","Cancelled"].includes(s.status);if(!h||!c&&Date.now()-u>3e3){let x=`run:${d}`;Q.workflowFetchInFlight.has(x)||(Q.workflowFetchInFlight.add(x),Q.workflowRunLastFetchAt.set(d,Date.now()),r.push(t.getWorkflowRun(d).then(T=>{if(!T?.run)return!1;if(Q.workflowRunCache.set(d,T),T.run.status!=="WaitingApproval"&&!T.run.waitingApproval)un(d);else if(T.pendingApproval?.approvalNonce){let E=Ut(d,T);Q.workflowApprovalCache.set(E,T.pendingApproval),Q.workflowApprovalError.delete(E)}return i=!0,!0}).catch(()=>!1).finally(()=>{Q.workflowFetchInFlight.delete(x)})))}let m=Q.workflowAnalyticsCache.get(d),f=Q.workflowAnalyticsLastFetchAt.get(d)||0;if(!m||!c&&Date.now()-f>5e3){let x=`analytics:${d}`;Q.workflowFetchInFlight.has(x)||(Q.workflowFetchInFlight.add(x),Q.workflowAnalyticsLastFetchAt.set(d,Date.now()),r.push(t.getWorkflowAnalytics({runId:d,includeRounds:!0}).then(T=>(Q.workflowAnalyticsCache.set(d,T),Q.workflowAnalyticsError.delete(d),!0)).catch(T=>(Q.workflowAnalyticsError.set(d,T.message),!0)).finally(()=>{Q.workflowFetchInFlight.delete(x)})))}if(s.status==="Waiting"&&s.waitKind==="WorkflowApproval"){let x=Q.workflowRunCache.get(d),T=Ut(d,x),E=!!(x?.pendingApproval?.approvalNonce||Q.workflowApprovalCache.get(T)?.approvalNonce),S=`approval:${T}`;!E&&!Q.workflowFetchInFlight.has(S)&&(Q.workflowFetchInFlight.add(S),r.push(t.getWorkflowApproval(d).then(F=>{let B=Ut(d,Q.workflowRunCache.get(d));return Q.workflowApprovalCache.set(B,F),Q.workflowApprovalError.delete(B),!0}).catch(F=>{let B=Ut(d,Q.workflowRunCache.get(d));return Q.workflowApprovalError.set(B,F.message),!0}).finally(()=>{Q.workflowFetchInFlight.delete(S)})))}else un(d)}if(r.length!==0)try{let d=await Promise.all(r);if(Q.mountedTaskId!==s.id)return;d.some(Boolean)&&n(i)}catch(d){C(`同步工作流详情失败：${d.message}`)}}function Zn(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,o=0;for(let d of e)d.status==="Done"?t++:d.status==="Cancelled"?n++:d.status==="Failed"?s++:o++;let r=e.length-n,i=r>0?Math.round(t*1e3/r)/10:0;return{totalCount:e.length,effectiveTotalCount:r,completedCount:t,cancelledCount:n,activeCount:o,failedCount:s,completionPercent:i}}function es(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,o=e.failedCount>0,r=s?"subtask-progress-fill is-done":o?"subtask-progress-fill is-warn":"subtask-progress-fill",i=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&i.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&i.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&i.push(`已撤销 ${e.cancelledCount}`);let d=i.join(" · "),h=o?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",u=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${a(d)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${r}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(u)} (${n}%)</span>
        ${h}
      </span>
    `;if(t==="detail"){let c=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&c.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&c.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&c.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${a(d)}">
        <div class="subtask-progress-head">
          <span>${c.join(" · ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${r}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${a(d)}">
      <div class="subtask-progress-head">
        <span>子单 ${a(u)} ${h}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${r}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function La(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function Aa(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function Ra(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function Da(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let o=s/n*100,r=1/n*100,d=t.find(u=>u.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&d>0&&e.currentStepStartedAtUtc){let u=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),c=Math.min(.95,Math.max(.08,u/d));return{pct:Math.min(97,Math.max(5,Math.round(o+r*c))),basePct:o,spanPct:r,currentStepEstMs:d}}let h=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(h/n*100))),basePct:o,spanPct:r,currentStepEstMs:d}}function Ln(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ge(Math.max(0,(s-n)/1e3))}function Ui(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",o=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",r=t.actualDurationMs?` ${ze(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ze(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(o)}${a(r)}</span>`}).join("")}
    </div>
  `}function ts(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),o=Math.min(s,Math.max(1,e.stageIndex||1)),r=Array.from({length:s},(c,g)=>`<span class="merge-stage-seg ${g+1<o?"is-done":g+1===o?"is-active":""}"></span>`).join(""),i=Ln(e.startedAtUtc),d=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ze(e.estimatedRemainingMs)}`:"",h=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${a(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",u=n&&n.status==="Running"?An(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${a(e.stageLabel)}</strong> (${o}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(d)}">${a(i)}${a(d)}</span>
        </div>
        <div class="merge-stage-segs">${r}</div>
        ${h}
      </div>
      ${u}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",o=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${ze(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${o}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function An(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let o=Ra(e);if(e.status==="Running"){let r=Da(e),i=e.totalStepCount||e.plannedSteps?.length||0,d=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,i)),h=i>0?`${d}/${i}`:"执行中",c=e.plannedSteps?.find(x=>x.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,g=e.startedAtUtc||"",m=e.estimatedTotalMs||0,f=Ln(g),P=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ze(e.estimatedRemainingMs)}`:"",O=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${o} ${h}
当前命令：${e.currentStepCommand||c}`)}">
        <div class="test-progress-head">
          <span>${a(o)} · <strong>${a(c)}</strong> (${a(h)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(g)}"
            data-live-est-ms="${m>0?m:""}">${a(f)}${a(P)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${O}"
            style="width:${r.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||g)}"
            data-live-bar-est-ms="${r.currentStepEstMs}"
            data-live-bar-base-pct="${r.basePct.toFixed(1)}"
            data-live-bar-span-pct="${r.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Ui(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let r=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",i=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${ze(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${o}排队 ${r}`)}">
        <div class="test-progress-head">
          <span>⏳ ${a(o)}排队 <strong>${a(r)}</strong></span>
          <span class="test-progress-meta">${a(i)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let r=e.reusableForMerge?" · 合并可复用":"",i=Ln(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${a(e.summary||"托管测试已通过")}">
        <div class="test-progress-head">
          <span>✓ ${a(o)}通过${a(r)}</span>
          <span class="test-progress-meta">${i?a(i):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${a(e.errorMessage||e.summary||"托管测试失败")}">
        <div class="test-progress-head">
          <span>✕ ${a(o)}失败</span>
          <span class="test-progress-meta">${a(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${a(e.errorMessage)}</div>`:""}
      </div>
    `:""}function Ha(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),o=Array.from({length:n},(d,h)=>`<span class="merge-stage-seg ${h+1<s?"is-done":h+1===s?"is-active":""}"></span>`).join(""),r=Ln(e.startedAtUtc),i=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ze(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>🔀 实时合并进度（阶段 ${s}/${n}）</h3>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(i)}">${a(r)}${a(i)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${a(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">⚡ 复用测试 ${a(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${o}</div>
          ${e.detailNote?`<div class="text-muted">${a(e.detailNote)}</div>`:""}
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${ze(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function Wa(e){if(!e)return"";let t=Ra(e),n=Da(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,o=e.completedStepCount||0,r=Ln(e.startedAtUtc,e.completedAtUtc),i=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",d=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",h=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,u=h?`
      <div class="test-step-list">
        ${h.map(g=>{let m=g.status==="Succeeded"?"is-pass":g.status==="Running"?"is-run":g.status==="Failed"?"is-fail":"is-pending",f=g.status==="Succeeded"?"✓":g.status==="Running"?"⟳":g.status==="Failed"?"✕":"○",P="";if(g.actualDurationMs)P=`${(g.actualDurationMs/1e3).toFixed(1)}s${g.exitCode!==null&&g.exitCode!==void 0&&g.exitCode!==0?` · exit=${g.exitCode}`:""}`;else if(g.status==="Running"){let O=g.estimatedDurationMs?` / 预计 ~${ze(g.estimatedDurationMs)}`:"";P=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(O)}">进行中${a(O)}</span>`}else g.estimatedDurationMs?P=`预计 ~${ze(g.estimatedDurationMs)}`:P=g.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${m}" title="${a(g.command)}">
              <span>${f} [${g.index}] <strong>${a(g.shortLabel)}</strong> <span class="text-faint mono">${a(g.command)}</span></span>
              <span class="test-progress-meta">${P}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((g,m)=>`
            <div class="test-step-item ${g.succeeded?"is-pass":"is-fail"}">
              <span>${g.succeeded?"✓":"✕"} [${m+1}] ${a(g.command)}</span>
              <span class="test-progress-meta">exit=${g.exitCode} · ${(g.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",c=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${ze(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${ze(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${a(t)}进度（${a(i)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${a(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${a(e.runId)}${r?` · ${a(r)}`:""}${a(c)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${a(e.verifyPreset)}</strong>${e.filter?` · Filter：<code>${a(e.filter)}</code>`:""}${s>0?` · 步骤 ${o}/${s}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${d}" style="width:${n.pct}%;"></div>
        </div>
        ${e.summary?`<div class="text-muted" style="margin-top:4px;">${a(e.summary)}</div>`:""}
        ${e.logFilePath?`
          <div class="action-bar" style="margin-top:4px;justify-content:space-between;gap:8px;">
            <span class="text-faint mono" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(e.logFilePath)}">日志：${a(e.logFilePath)}</span>
            <button type="button" class="btn btn-xs" data-open-test-log="${a(e.runId)}">📋 查看测试日志</button>
          </div>
        `:""}
        ${u}
      </div>
    </div>
  `}function Fa(e,t,n,s){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:o,sessionOpenHint:r}=e,i=o.task,d=document.getElementById("detailBody"),h=i.status==="Waiting"&&i.waitKind==="WorkflowApproval",u=i.status==="Waiting"&&i.waitKind==="HumanAction",c=i.status==="Waiting"&&i.waitKind==="UserPaused",g=document.getElementById("detailId");g.textContent=`#${i.id}`,g.className=`task-key task-key-lg ${i.status==="Failed"?"task-key-err":i.status==="PlanReady"||h||u?"task-key-warn":""}`,g.onclick=()=>Je(`#${i.id}`,"已复制工单编号");let m=document.getElementById("detailRevision");if(m){let S=i.revision??1;m.textContent=`r${S}`,m.title=`工单乐观并发修订号 r${S}`}let f=document.getElementById("detailStatus");f.textContent=jn(i.status,i.waitKind),f.className=`status-badge st-${c?"UserPaused":u?"HumanAction":i.status}`,document.getElementById("detailTitle").textContent=i.title;let P=Q.mountedTaskId===i.id&&!!d.querySelector("#detailSlotTop");if(!P){cn(),Q.lastRenderedHumanSlotKey="",Q.mountedTaskId=i.id,d.innerHTML=`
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
    `;let S=Q.commitInspectCache.get(i.id);if(S){let F=document.getElementById("commitInspectArea");if(F)try{F.innerHTML=xs(S)}catch{Q.commitInspectCache.delete(i.id)}}try{Vi(i.id,t,n)}catch(F){throw Q.mountedTaskId=null,F}}let O=d.scrollTop,x=document.getElementById("detailMsgList"),T=x.scrollTop;try{Is(e,t,n,s,r)}catch(S){throw P||(Q.mountedTaskId=null),S}d.scrollTop=O,x.scrollTop=T,document.getElementById("detailDrawer").classList.contains("hidden")&&Le("detailDrawer")}function Is(e,t,n,s,o){let{detail:r,liveSessionState:i,waiterConnected:d,collabWaiterConnected:h,mergeWaiterConnected:u,pendingMergeRetry:c,isStaleSession:g,sessionActivity:m}=e,f=r.task,P=Array.isArray(r.subtasks)?r.subtasks:[],O=Array.isArray(r.prerequisites)?r.prerequisites:[],x=Array.isArray(r.dependents)?r.dependents:[],T=Array.isArray(r.events)?r.events:[],E=Array.isArray(r.messages)?r.messages:[],S=Array.isArray(r.tags)?r.tags:[],F=Array.isArray(r.stageSpans)?r.stageSpans:[],B=Array.isArray(r.attachments)?r.attachments:[],L=Array.isArray(r.workspaceFiles)?r.workspaceFiles:[],W=Array.isArray(s.schedules)?s.schedules:[],v=f.executionMode==="Manual",H=f.status==="Waiting"&&f.waitKind==="HumanAction",N=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),z=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",G=f.status==="Waiting"&&f.waitKind==="UserPaused",k=f.workflowRunId?Q.workflowRunCache.get(f.workflowRunId):void 0,M=Array.isArray(k?.executions)?k.executions:[],I=(M.find(ie=>ie.stepId===k?.run?.currentStepId)||M[M.length-1])?.stepKind,y=N&&(k?.run?.status==="WaitingVerify"||m?.kind==="WaitingTest"||I==="Verify"),D=N&&(z||y||k?.run?.status==="WaitingApproval"||I==="Deliver"||I==="Approval"||f.status==="Running"&&!f.sessionId),l=D||G?void 0:i,p=D||G||v?!1:g,w=(D||G||v)&&m&&(m.kind==="SuspectedStale"||m.kind==="SessionNotFound")?void 0:m,U=[];if(["Done","Cancelled"].includes(f.status)||U.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),f.status==="Draft"&&U.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),f.status==="Queued"&&!v){let ie=O.filter(Lt=>Lt.status!=="Done"&&Lt.status!=="Cancelled"),ut=ie.length>0,Ht=!!s.hibernateActive,yt=Ht?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":ut?`前置依赖 ${ie.map(Lt=>`#${Lt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";U.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${ut||Ht?"disabled":""} title="${a(yt)}">▶ 立即开始执行</button>`)}f.status==="Waiting"&&!z&&!G&&!H&&U.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!N&&!v&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&U.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!N&&!v&&f.status==="PlanReady"&&U.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!N&&!v&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&U.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!N&&!v&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&U.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let j=!D&&!v&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,b=l==="NotFound";if(!D&&!v&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&(p||j||b)&&U.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),f.status==="Failed"||f.status==="Cancelled")if(N&&f.workflowRunId){let ie=Q.workflowRetryModeByTask.get(f.id)||"ResumeFailedStep";U.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${ie==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${ie==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else U.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');N&&!["Done","Cancelled"].includes(f.status)&&U.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),U.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),U.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let A=P.length>0;f.isArchived?(U.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),A&&U.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${P.length})</button>`)):(U.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),A&&U.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${P.length})</button>`));let _=[];f.isArchived&&_.push(`<div class="banner banner-warn">📦 该工单已于 ${He(f.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);let Z=f.status==="Failed"||f.lastError?Vn(f.lastError,T):null;f.status==="Failed"&&Z?.isTransientNetwork&&_.push(`<div class="banner banner-warn">🌐 <strong>${a(Z.label)}（区别于代码冲突/验证失败）</strong>：${a(Z.hint)}</div>`),c&&_.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let V=W.filter(ie=>ie.hasOverlapWarning&&ie.lastTaskId===f.id);for(let ie of V)_.push(`<div class="banner banner-err">⚠ ${a(ie.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${ie.name}」创建新工单。`)}</div>`);j?_.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):b?_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):p&&_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),r.unreadMessageCount>0&&!h&&_.push(`<div class="banner banner-warn">✉ 当前有 ${r.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let Y=s.activeMerge&&s.activeMerge.taskId===f.id?s.activeMerge:null,ne=f.status==="MergeQueued"||Y?Ha(Y,s.mergeQueueEntry):"",J=Wa(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${U.join("")}</div>
    ${_.join("")}
    ${ne}
    ${J}
  `,Qn(e,t,n,s,o),jt(e,t,n,s,o),Cn(e,t,n),Vt(e,t,n);let se=S.length?S.map(ie=>`<span class="tag tag-custom" style="border-color:${a(ie.color)};color:${a(ie.color)};">${a(ie.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',fe=r.parentTask?`<button type="button" class="link-chip" data-jump-task="${r.parentTask.id}">↑ #${r.parentTask.id} [${a(tt[r.parentTask.status]||r.parentTask.status)}] ${a(r.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',me=f.status==="Waiting"?G?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${a(f.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:z?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${a(f.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:H?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(ie=>`#${ie}`).join(", "):"等待信箱消息"}（${a(f.waitMode||"All")}）<br/>
              倒计时：<strong>${a(Kn(f.waitTimeoutAtUtc))}</strong>（监听：${h?"在线":"离线"}）
              ${f.waitReason?`<br/>原因：${a(f.waitReason)}`:""}
            </div>
          `:"",X=f.scheduledTaskId?W.find(ie=>ie.id===f.scheduledTaskId):null,te=f.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${a(X?`${X.name} (#${X.id})`:`定时任务 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${a(f.scheduledIssueKey)}</span>`:""}
        ${ka(X)}
      </div>
    `:"",K=f.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${u?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",oe=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),ae=oe.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${oe.length} 个会话（归档时将一并归档）：${oe.map(ie=>`<code>${a(ie)}</code>`).join("、")}</div>`:"",ce=ba(F),re=r.storageDirPath||"",he=["Done","Cancelled"].includes(f.status),$e=!he&&!f.isArchived,we=f.walkthroughDocPath?L.find(ie=>ie.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):L.find(ie=>ie.role==="walkthrough"),ge=f.planDocPath?L.find(ie=>ie.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):L.find(ie=>ie.role==="plan"),ke=r.governance,Se=P.some(ie=>ie.status!=="Cancelled"),q=ke?.parentAuditRoundCount??0,ee=ke?.latestParentAuditVerdict==="Passed"&&!ke?.parentAuditStale,de=ke?.latestParentAuditReportPath||null,ve=Se&&!!(ke?.requireParentAuditRound||q>0)?`
      <div class="section">
        <div class="wt-banner-card ${ee?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${ee?`✅ 父单独立审计已达成共识（第 ${q} 轮）`:q>0?ke?.parentAuditStale?`⚠️ 第 ${q} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${q} 轮独立审计未达成共识（${a(ke?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${ke?.latestParentAuditorId?`最新审查：${a(ke.latestParentAuditorId)}${de?` · ${a(de)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${de?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!he&&!f.isArchived&&!ee?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",xe=f.requireWalkthrough||we?`
      <div class="section">
        <div class="wt-banner-card ${we?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${we?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${we?`${a(we.relativePath)} · ${(we.sizeBytes/1024).toFixed(1)} KB · 更新于 ${a(He(we.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${we?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${$e?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${we?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",Ae=L.filter(ie=>!ie.isImage),je=Ae.length>0?`
      <div class="ws-file-list">
        ${Ae.map(ie=>{let ut=ie.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':ie.role==="plan"?'<span class="tag tag-warn">方案</span>':ie.isMarkdown?'<span class="tag">MD</span>':ie.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Ht=ie.sizeBytes<1024?`${ie.sizeBytes} B`:`${(ie.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(ie.relativePath)}" data-ws-istext="${ie.isText?"1":"0"}" title="${a(ie.storagePath)}">
                ${ut}
                <span class="ws-file-path">${a(ie.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ht}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${ie.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(ie.relativePath)}">📖 阅读</button>`:""}
                ${ie.isText&&$e?`<button type="button" class="btn btn-xs" data-ws-edit="${a(ie.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(ie.relativePath)}" title="下载">⬇</button>
                ${$e?`<button type="button" class="btn btn-xs" data-ws-delete="${a(ie.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",Oe=B.filter(ie=>ie.isImage),Me=L.filter(ie=>ie.isImage&&!Oe.some(ut=>ut.id===ie.attachmentId)),nt=B.filter(ie=>!ie.isImage&&!L.some(ut=>ut.attachmentId===ie.id)),it=[...Oe,...nt],vt=it.length>0?ys(it,t,{canDelete:$e}):"",bn=Me.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${Me.map(ie=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(ie.relativePath)}" title="${a(ie.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${a(ie.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(ie.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(ie.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(ie.relativePath)}">⬇</button>
              ${$e?`<button type="button" class="btn btn-xs" data-ws-delete="${a(ie.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",We=Math.max(L.length,B.length),Gs=We===0?`<div class="text-muted" style="font-size:12px;">${$e?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",ye=f.contextRefs||[],ue=f.excludedScopes||[],Te=f.changedFiles||[],Pe=r.parentContext,Qe=!!Pe?.sharedContextDocRelativePath||ye.length>0||ue.length>0?`
      <div class="section">
        <div class="section-head">
          <h3>上下文复用包</h3>
          ${Pe?.sharedContextDocRelativePath?`<button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 父单底稿（#${Pe.parentTaskId}/${a(Pe.sharedContextDocRelativePath)}）</button>`:""}
        </div>
        <div class="kv">
          ${Pe?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Pe.parentTaskId} / ${a(Pe.sharedContextDocRelativePath)}${Pe.sharedContextTotalBytes?` <span class="text-muted">（${(Pe.sharedContextTotalBytes/1024).toFixed(1)} KB${Pe.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
          ${ye.length>0?`<div class="kv-k">代码锚点（${ye.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ye.map(ie=>a(ie)).join(`
`)}</div>`:""}
          ${ue.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${ue.map(ie=>`<span class="tag">${a(ie)}</span>`).join("")}</div>`:""}
        </div>
      </div>
    `:"",Ue=Te.length>0?`<div class="kv-k">实际改动文件（${Te.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Te.map(ie=>a(ie)).join(`
`)}</div>`:"";document.getElementById("detailSlotInfo").innerHTML=`
    ${xe}
    ${ve}
    ${v?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${a(f.description||"（无详细描述）")}</div>
      </div>
    `}
    ${Qe}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${We}）</h3>
        <div class="action-bar">
          ${ge?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${$e?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${re?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(re)}">📁 ${a(re)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${je}
      <div id="detailTaskAttGallery">${vt}</div>
      ${bn}
      ${Gs}
    </div>
    <div class="section">
      <div class="section-head">
        <h3>执行与 Git 信息</h3>
        <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
      </div>
      <div class="kv">
        <div class="kv-k">类型标签</div><div>${se}</div>
        <div class="kv-k">所属父单</div><div>${fe}</div>
        ${te}
        <div class="kv-k">模式 / 交付</div><div>${f.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${f.executionMode==="PlanOnly"?"仅制定方案":f.executionMode==="ExternalSession"?"绑定现有会话":f.executionMode==="Workflow"?`工作流编排（${a(Mt(f.workflowId)||f.workflowId||"默认")}）`:"自动开发"} · ${f.autoMerge?"验证合入主干":"仅分支交付"}`} · P${f.priority}${v?"":` · ${f.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
        <div class="kv-k">${v?"协助环境":"环境 / 模型"}</div><div>${v?f.sessionId?`${a(f.adapterName)} / <strong>${a(f.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${a(f.adapterName)} / <strong>${a(f.model)}</strong>${ya(f.modelSource)} · 验证：${a(f.verifyPreset)}`}</div>
        <div class="kv-k">派发方式</div><div>${f.dispatchMode==="WakeBoundSession"?`唤醒原会话（${d?"在线":"离线"}）`:"新开会话"}</div>
        ${K}
        ${me}
        <div class="kv-k">关联会话</div>
        <div class="mono">
          ${a(f.sessionTitle||"-")}${l?` [${a(l)}]`:""}${wa(w)}<br/>
          ${w?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${a(He(w.lastUpdateTimeUtc))}</span><br/>`:""}
          ${o?`${a(o)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
          ${ae}
        </div>
        <div class="kv-k">分支 / 目录</div><div class="mono">${a(f.branchName||"-")}<br/>${a(f.worktreePath||"-")}</div>
        <div class="kv-k">合入 / 交付</div>
        <div class="mono">
          ${f.mergedCommitHash?`主干：${a(f.mergedCommitHash)}`:f.deliveredBranchHash?`分支：${a(f.deliveredBranchHash)}`:"-"}
        </div>
        ${f.planSummary?`<div class="kv-k">方案摘要</div><div class="desc-box">${a(f.planSummary)}${f.planDocPath?`
${a(f.planDocPath)}`:""}</div>`:""}
        ${f.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(f.walkthroughDocPath)}</div>`:""}
        ${f.completionSummary?`<div class="kv-k">交付摘要</div><div class="desc-box">${a(f.completionSummary)}</div>`:""}
        ${Ue}
        ${f.lastError?`<div class="kv-k">${Z?.isTransientNetwork?"网络故障说明":"最近异常"}</div><div style="color:${Z?.isTransientNetwork?"var(--warn)":"var(--err)"};white-space:pre-wrap;">${Z?`<span class="tag ${Z.isTransientNetwork?"tag-warn":"tag-err"}">${a(Z.label)}</span> `:""}${a(f.lastError)}</div>`:""}
      </div>
    </div>
    ${ce}
  `,Q.currentTaskRevisionById.set(f.id,f.revision??1),Ms(f,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${E.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=E.some(ie=>!ie.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let be=document.getElementById("detailMsgList"),Ie=[];be.innerHTML=E.length>0?E.map(ie=>{let ut=ie.senderRole==="User"?"用户":ie.fromTaskId?`工单 #${ie.fromTaskId}`:ie.senderRole,Ht=ie.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':ie.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',yt=ie.attachments||[];yt.length>0&&Ie.push(...yt);let Lt=yt.length>0?`<div class="msg-attachments">${ys(yt,t,{canDelete:!1,compact:!0})}</div>`:"",tn=ie.content?`<div class="msg-body">${a(ie.content)}</div>`:yt.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${ie.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(ut)}</strong> · <span class="tag">${a(aa[ie.kind]||ie.kind)}</span> ${Ht}</span>
              <span class="text-muted">${He(ie.createdAtUtc)}</span>
            </div>
            ${tn}
            ${Lt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',Ie.length>0&&dn(be,Ie,t);let et=new Map(s.allTasksById);for(let ie of P)et.set(ie.id,ie);let qe=P.filter(ie=>!ie.isArchived),Ve=P.filter(ie=>ie.isArchived),Ct=r.subtaskProgress||Zn(P),wn=es(Ct,"detail"),Js=ie=>{if(ie.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let ut=fa(ie,et),Ht=ut.hasInternalDeps&&ut.waveCount>1,yt=new Map;for(let bt of ut.nodes)yt.set(bt.waveIndex,(yt.get(bt.waveIndex)||0)+1);let Lt=-1,tn=[];ut.hasCycle&&tn.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let bt of ut.nodes){if(Ht&&bt.waveIndex!==Lt){Lt=bt.waveIndex;let nn=yt.get(bt.waveIndex)||1,pi=bt.inCycle?"依赖环兜底":`第 ${bt.waveIndex+1} 批${nn>1?` · 可并行 ×${nn}`:""}`;tn.push(`<div class="wave-group-head"><span class="wave-pill">${a(pi)}</span></div>`)}let wt=bt.task,ui=[...bt.inSiblingDeps.map(nn=>Ss(nn,et,!1)),...bt.externalDeps.map(nn=>Ss(nn,et,!0))].join("");tn.push(`
        <div class="subtask-row" data-jump-task="${wt.id}">
          <span class="task-key task-key-sm">#${wt.id}</span>
          <span class="status-badge st-${a(wt.status)}">${a(tt[wt.status]||wt.status)}</span>
          <span style="flex:1;min-width:120px;">${a(wt.title)}</span>
          ${ui}
          ${wt.mergedCommitHash?`<span class="tag tag-hash">${a(Tt(wt.mergedCommitHash))}</span>`:""}
          ${!wt.mergedCommitHash&&wt.deliveredBranchHash?`<span class="tag tag-branch">分支@${a(Tt(wt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return tn.join("")},Qs=Q.archivedSubtasksExpandedByParent.has(f.id),ri=Ve.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${Ve.length})</span>
        <span>${Qs?"▾":"▸"}</span>
      </button>
      ${Qs?`<div class="stack-sm">${Js(Ve)}</div>`:""}
    `:"",li=O.length?O.map(ie=>`
        <div class="subtask-row" data-jump-task="${ie.taskId}">
          <span class="task-key task-key-sm">#${ie.taskId}</span>
          <span class="status-badge st-${a(ie.status)}">${a(tt[ie.status]||ie.status)}</span>
          <span>${a(ie.title)}</span>
          ${ie.mergedCommitHash?`<span class="tag tag-hash">${a(Tt(ie.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',di=x.length?x.map(ie=>`<button type="button" class="link-chip" data-jump-task="${ie.id}">#${ie.id} ${a(ie.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>';document.getElementById("detailSlotRelations").innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>子工单（活跃 ${qe.length}${Ve.length>0?` · 已归档 ${Ve.length}`:""}）</h3>
        <span class="text-faint">按前置依赖拓扑排序</span>
      </div>
      ${wn}
      <div class="stack-sm">${Js(qe)}</div>
      ${ri}
      <h3 style="margin-top:11px;">前置依赖</h3>
      <div class="stack-sm">${li}</div>
      <h3 style="margin-top:11px;">下游依赖</h3>
      <div class="action-bar">${di}</div>
    </div>
  `;let Ys=f.status!=="Done"&&f.status!=="Cancelled",ds=document.getElementById("detailSlotCancel");Ys&&!ds.querySelector("#actCancel")?ds.innerHTML=`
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
    `:Ys||(ds.innerHTML="");let ci=T.slice().reverse().map(ie=>`
    <div class="event-item">
      <div class="event-time">${He(ie.createdAtUtc)} · ${a(ie.kind)}</div>
      <div>${a(ie.message)}</div>
      ${ie.detail?`<pre class="event-detail">${a(ie.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <div class="section">
      <h3>事件记录（最近 ${T.length} 条）</h3>
      <div>${ci}</div>
    </div>
  `,ji(f,o,t,n,e,s),Ca(e,t,ie=>{ie?Is(e,t,n,s,o):(Qn(e,t,n,s,o),jt(e,t,n,s,o),Cn(e,t,n),Vt(e,t,n))})}function Vi(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let O=document.getElementById("commitInspectArea");O.textContent="正在读取 Git 提交信息...";try{let x=await t.inspectCommits(e),T=xs(x);Q.commitInspectCache.set(e,x),O.innerHTML=T}catch(x){O.innerHTML=`<div class="banner banner-err">${a(x.message)}</div>`}})()});let o=document.getElementById("sendMsgForm"),r=document.getElementById("msgComposerWrap"),i=document.getElementById("msgPendingAtts"),d=document.getElementById("msgContent"),h=document.getElementById("msgAddImgBtn"),u=document.getElementById("msgAddFileBtn"),c=document.getElementById("msgAttImageInput"),g=document.getElementById("msgAttFileInput"),m=()=>Q.pendingMsgAttachmentsByTask.get(e)||[],f=()=>{if(!i)return;let O=m();i.classList.toggle("hidden",O.length===0&&Q.msgUploadingCount===0);let x=Q.msgUploadingCount>0?`<span class="tag tag-wait">⏳ 正在上传 ${Q.msgUploadingCount} 个附件...</span>`:"";i.innerHTML=Jn(O,t)+x,dn(i,O,t,{onRemovePending:async T=>{let E=m().filter(S=>S.id!==T.id);Q.pendingMsgAttachmentsByTask.set(e,E),f(),await t.deleteAttachment(T.id).catch(()=>{})}})},P=async O=>{if(O.length!==0){Q.msgUploadingCount+=O.length,f();try{let x=m(),T=await Bn(O,t,{maxCount:10,currentCount:x.length});T.length>0&&(Q.pendingMsgAttachmentsByTask.set(e,[...x,...T]),C(`已附加 ${T.length} 个文件，点击发送即可发出`))}catch(x){C(`附件上传失败：${x.message}`)}finally{Q.msgUploadingCount=Math.max(0,Q.msgUploadingCount-O.length),f()}}};f(),h&&c&&(h.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let O=c.files?Array.from(c.files):[];O.length>0&&P(O)}),u&&g&&(u.onclick=()=>{g.value="",g.click()},g.onchange=()=>{let O=g.files?Array.from(g.files):[];O.length>0&&P(O)}),r&&qt(r,O=>{P(O)}),d&&d.addEventListener("paste",O=>{let x=ln(O.clipboardData);x.length>0&&(O.preventDefault(),P(x))}),Ta(e,t,n),o&&(o.onsubmit=O=>{O.preventDefault(),(async()=>{try{if(Q.msgUploadingCount>0){C("请等待附件上传完成后再发送");return}let x=document.getElementById("msgKind").value,T=document.getElementById("msgContent"),E=T.value.trim(),S=m();if(!E&&S.length===0){C("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,E,x,S.map(F=>F.id)),T.value="",Q.pendingMsgAttachmentsByTask.delete(e),f(),C(S.length>0?`已发送消息（含 ${S.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(x){C(`发送失败：${x.message}`)}})()})}function ji(e,t,n,s,o,r){let i=(I,y)=>{let D=document.getElementById(I);D&&(D.onclick=()=>{y().catch(l=>C(l.message))})},d=document.getElementById("actEdit");d&&(d.onclick=()=>s.onEditTask(e,o.detail.attachments||[]));let h=document.getElementById("detailTaskAttSection"),u=document.getElementById("detailTaskAttGallery"),c=o.detail.attachments||[];u&&c.length>0&&dn(u,c,n,{onDelete:async I=>{await n.deleteAttachment(I.id),C(`已移除附件：${I.fileName}`),await s.onRefresh()}});let m=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=o.detail.workspaceFiles||[],P=e.walkthroughDocPath?f.find(I=>I.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(I=>I.role==="walkthrough"),O=e.planDocPath?f.find(I=>I.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(I=>I.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(I=>{I.onclick=()=>{let y=I.dataset.openTestLog;y&&s.onOpenTestLogFile(y)}});let x=document.getElementById("detailOpenTaskLogsBtn");x&&(x.onclick=()=>s.onOpenTaskLogs(e.id));let T=async()=>{let I=await n.openTaskStorageFolder(e.id);C(I.message||`已打开工单 #${e.id} 文件空间`)};i("actOpenStorageDir",T),i("detailOpenStorageDirBtn",T);let E=document.getElementById("detailCopyStorageDirBtn");E&&o.detail.storageDirPath&&(E.onclick=()=>Je(o.detail.storageDirPath,"已复制工单存储空间目录"));let S=document.getElementById("detailReadWalkthroughBtn");S&&P&&(S.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P.relativePath,mode:"preview",readOnly:!m,onSaved:s.onRefresh}));let F=document.getElementById("detailEditWalkthroughBtn");F&&(F.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:P?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let B=o.detail.governance?.latestParentAuditReportPath||null,L=document.getElementById("detailReadParentAuditBtn");L&&B&&(L.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:B,mode:"preview",readOnly:!0}));let W=document.getElementById("detailApproveParentAuditBtn");W&&(W.onclick=()=>{(async()=>{if(await De(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){W.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),C(`已记录父单 #${e.id} 审计通过`),await s.onRefresh()}catch(y){C(`记录父单审计失败：${y.message}`),W.disabled=!1}}})()});let v=document.getElementById("detailReadPlanBtn");v&&O&&(v.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:O.relativePath,mode:"preview",readOnly:!m,onSaved:s.onRefresh}));let H=document.getElementById("detailReadParentContextBtn"),N=o.detail.parentContext;H&&N?.sharedContextDocRelativePath&&(H.onclick=()=>s.onOpenDocument({taskId:N.parentTaskId,taskTitle:N.parentTitle,relativePath:N.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let z=document.getElementById("detailNewDocBtn");if(z&&(z.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),h&&(h.querySelectorAll("[data-ws-open]").forEach(I=>{I.onclick=()=>{let y=I.dataset.wsOpen||"",D=I.dataset.wsIstext==="1";y&&(D?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!m,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,y).catch(l=>C(`下载失败：${l.message}`)))}}),h.querySelectorAll("[data-ws-preview]").forEach(I=>{I.onclick=()=>{let y=I.dataset.wsPreview||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!m,onSaved:s.onRefresh})}}),h.querySelectorAll("[data-ws-edit]").forEach(I=>{I.onclick=()=>{let y=I.dataset.wsEdit||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),h.querySelectorAll("[data-ws-open-img]").forEach(I=>{I.onclick=()=>{let y=I.dataset.wsOpenImg||"",D=f.find(l=>l.relativePath===y);!y||!D||n.getTaskFileUrl(e.id,y,D.mimeType).then(l=>{let p={id:D.attachmentId||`file:${e.id}:${y}`,taskId:e.id,ownerKind:"Task",fileName:D.fileName,mimeType:D.mimeType,sizeBytes:D.sizeBytes,isImage:!0,storagePath:D.storagePath,relativePath:D.relativePath,createdAtUtc:D.updatedAtUtc,downloadUrl:l};Pn(p,n,l)}).catch(l=>C(`预览图片失败：${l.message}`))}}),h.querySelectorAll("[data-ws-download]").forEach(I=>{I.onclick=()=>{let y=I.dataset.wsDownload||"";y&&n.downloadTaskFile(e.id,y).catch(D=>C(`下载失败：${D.message}`))}}),h.querySelectorAll("[data-ws-delete]").forEach(I=>{I.onclick=()=>{let y=I.dataset.wsDelete||"";y&&n.deleteTaskFile(e.id,y).then(()=>(C(`已删除文件：${y}`),s.onRefresh())).catch(D=>C(`删除失败：${D.message}`))}})),m&&h){let I=async w=>{if(w.length!==0)try{let U=await Bn(w,n,{taskId:e.id,maxCount:50,currentCount:c.length});U.length>0&&(C(`已为工单 #${e.id} 添加 ${U.length} 个附件`),await s.onRefresh())}catch(U){C(`上传附件失败：${U.message}`)}};qt(h,w=>{I(w)});let y=document.getElementById("detailAddImgBtn"),D=document.getElementById("detailAddFileBtn"),l=document.getElementById("detailAttImgInput"),p=document.getElementById("detailAttFileInput");y&&l&&(y.onclick=()=>{l.value="",l.click()},l.onchange=()=>{let w=l.files?Array.from(l.files):[];w.length>0&&I(w)}),D&&p&&(D.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let w=p.files?Array.from(p.files):[];w.length>0&&I(w)})}let G=document.getElementById("actCreateSub");G&&(G.onclick=()=>s.onCreateSubtask(e.id));let k=document.getElementById("copySessionBtn");k&&(k.onclick=()=>Je(t,"已复制会话标识"));let M=document.getElementById("toggleArchivedSubsBtn");M&&(M.onclick=()=>{Q.archivedSubtasksExpandedByParent.has(e.id)?Q.archivedSubtasksExpandedByParent.delete(e.id):Q.archivedSubtasksExpandedByParent.add(e.id),Is(o,n,s,r,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(I=>{I.onclick=()=>s.onSelectTask(Number(I.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(I=>{I.onclick=y=>{y.stopPropagation(),s.onSelectTask(Number(I.dataset.depJump))}}),i("actPublish",async()=>{await n.publishTask(e.id),C(`工单 #${e.id} 已发布`),await s.onRefresh()}),i("actStartNow",async()=>{await n.startTaskNow(e.id),C(`工单 #${e.id} 已手动开始执行`),await s.onRefresh()}),i("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),C(`工单 #${e.id} 已强制唤醒`),await s.onRefresh()}),i("actSwitchNew",async()=>{await n.switchToNewSession(e.id),C(`工单 #${e.id} 已改由新会话启动`),await s.onRefresh()}),i("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),C(`工单 #${e.id} 已批准并开工`),await s.onRefresh()}catch(I){if(!await ft(I,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>s.onRefresh()}))throw I}}),i("actMerge",async()=>{let I=await n.submitForMerge(e.id,"人工手动触发交付",!0);I?.blockedByMissingTestVerification||I?.blockedByUnreadMessages?C(String(I.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):C(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await s.onRefresh()}),i("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),C(`工单 #${e.id} 已标记完成`),await s.onRefresh()});let $=document.getElementById("wfRetryMode");$&&($.onchange=()=>{Q.workflowRetryModeByTask.set(e.id,$.value)}),i("actRetry",async()=>{let I=$?.value||Q.workflowRetryModeByTask.get(e.id);await n.retryTask(e.id,I),C(`工单 #${e.id} 已重新激活${I?` (${I})`:""}`),await s.onRefresh()}),i("actWorkflowAbort",async()=>{await De(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),C(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await s.onRefresh())}),i("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),C(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await s.onRefresh()}),i("actArchive",async()=>{let I=await n.archiveTask(e.id,!0,!1);C(I.message||`工单 #${e.id} 已归档`),s.onCloseDrawer(),await s.onRefresh()}),i("actArchiveTree",async()=>{let I=await n.archiveTask(e.id,!0,!0);C(I.message||`工单 #${e.id} 及子单已归档`),s.onCloseDrawer(),await s.onRefresh()}),i("actUnarchive",async()=>{let I=await n.archiveTask(e.id,!1,!1);C(I.message||`工单 #${e.id} 已取消归档`),await s.onRefresh()}),i("actUnarchiveTree",async()=>{let I=await n.archiveTask(e.id,!1,!0);C(I.message||`工单 #${e.id} 及子单已取消归档`),await s.onRefresh()}),i("actCancel",async()=>{let I=document.getElementById("cancelPolicy").value,y=document.getElementById("cancelCleanWt").checked,D=await n.cancelTask(e.id,I,y),l=Array.isArray(D?.cancelled)?D.cancelled.length:Array.isArray(D?.cancelledIds)?D.cancelledIds.length:1;C(l>1?`工单 #${e.id} 及关联的 ${l-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await s.onRefresh()}),i("actAckMsgs",async()=>{await n.ackMessages(e.id),C("已全部标为已确认"),await s.onRefresh()})}var ns=`# 改动总结（Walkthrough）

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
`,Oa=`# 实现方案（Plan）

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
`;function Na(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),o=document.getElementById("docViewerPathInput"),r=document.getElementById("docViewerFileSelect"),i=document.getElementById("docModePreviewBtn"),d=document.getElementById("docModeEditBtn"),h=document.getElementById("docInsertWtTplBtn"),u=document.getElementById("docInsertImgBtn"),c=document.getElementById("docInsertImgInput"),g=document.getElementById("docMarkPlanCb"),m=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),P=document.getElementById("docPreviewPane"),O=document.getElementById("docEditorPane"),x=document.getElementById("docEditorTextarea"),T=document.getElementById("docSaveBtn"),E=document.getElementById("docCopyPathBtn"),S=document.getElementById("docDownloadBtn"),F=document.getElementById("closeDocViewerBtn"),B=0,L="",W=null,v="preview",H=!1,N=!1,z="",G="",k,M=()=>t.classList.contains("hidden")||H||v!=="edit"?!1:x.value!==G||o.value.trim()!==z,$=async(b,R)=>{if(r)try{let _=((await e.listTaskFiles(b)).files||[]).filter(Z=>Z.isText||Z.isMarkdown);if(r.innerHTML=['<option value="">已有文档快选...</option>',..._.map(Z=>`<option value="${a(Z.relativePath)}">${a(Z.relativePath)}</option>`)].join(""),R&&_.some(Z=>Z.relativePath.toLowerCase()===R.toLowerCase())){let Z=_.find(V=>V.relativePath.toLowerCase()===R.toLowerCase());r.value=Z?.relativePath||""}else r.value=""}catch{r.innerHTML='<option value="">已有文档快选...</option>'}},I=(b,R)=>{b.querySelectorAll("img[data-md-rel-img]").forEach(A=>{let _=A.dataset.mdRelImg||"";_&&e.getTaskFileUrl(R,_).then(Z=>{A.src=Z,A.style.cursor="zoom-in",A.onclick=()=>{let V={id:`file:${R}:${_}`,ownerKind:"Task",fileName:_.split("/").pop()||_,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:_,createdAtUtc:"",downloadUrl:Z};Pn(V,e,Z)}}).catch(()=>{A.alt=`[图片未找到: ${_}]`})}),b.querySelectorAll("a[data-md-rel-link]").forEach(A=>{A.onclick=_=>{_.preventDefault();let Z=A.dataset.mdRelLink||"";if(!Z)return;let V=Z.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(V)?U({taskId:R,taskTitle:L,relativePath:Z,mode:"preview",readOnly:H,onSaved:k}):e.downloadTaskFile(R,Z).catch(ne=>C(`下载失败：${ne.message}`))}})},y=()=>{let b=(o.value||W?.relativePath||"").trim(),R=x.value;!b||/\.(md|markdown)$/i.test(b)?(P.innerHTML=R.trim()?`<article class="md-body">${pn(R,{currentRelativePath:b})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',I(P,B)):P.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(b)}</span></div><pre><code>${a(R)}</code></pre></div>`},D=()=>{let b=!H;d.classList.toggle("hidden",!b),T.classList.toggle("hidden",!b||v!=="edit"),h.classList.toggle("hidden",!b||v!=="edit"),u.classList.toggle("hidden",!b||v!=="edit"),f.classList.toggle("hidden",!b||v!=="edit"),i.classList.toggle("active",v==="preview"),d.classList.toggle("active",v==="edit"),o.readOnly=!b||!N&&v==="preview",v==="preview"?(P.classList.remove("hidden"),O.classList.add("hidden"),y()):(P.classList.add("hidden"),O.classList.remove("hidden"),x.focus())},l=b=>{let R=x.selectionStart??x.value.length,A=x.selectionEnd??x.value.length,_=x.value.slice(0,R),Z=x.value.slice(A);x.value=`${_}${b}${Z}`;let V=R+b.length;x.selectionStart=V,x.selectionEnd=V,x.focus()},p=async b=>{if(!B||H||b.length===0)return;let R=(o.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let A of b)try{let _=(A.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),Z=R?`${R}/assets/${_}`:`assets/${_}`,V=await e.uploadAttachment(A,{taskId:B,relativePath:Z,overwrite:!0}),Y=V.relativePath||Z,ne=R&&Y.startsWith(`${R}/`)?`./${Y.slice(R.length+1)}`:`./${Y}`,J=V.isImage?`
![${V.fileName}](${ne})
`:`
[${V.fileName}](${ne})
`;l(J),C(`已写入工单空间并插入相对路径：${Y}`)}catch(_){C(`上传资源失败：${_.message}`)}},w=async()=>{let b=o.value.trim();if(!b){C("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),o.focus();return}T.disabled=!0;try{let R=await e.writeTaskTextFile(B,b,{content:x.value,markAsPlan:g.checked,markAsWalkthrough:m.checked});W=R.file,N=!1,o.value=R.file.relativePath,z=R.file.relativePath,G=x.value,s.textContent=R.file.storagePath,C(`已保存 ${R.file.relativePath}`),$(B,R.file.relativePath),k&&await k(),v="preview",D()}catch(R){C(`保存文档失败：${R.message}`)}finally{T.disabled=!1}},U=async b=>{try{if(B=b.taskId,L=b.taskTitle,H=!!b.readOnly,k=b.onSaved,W=null,n.textContent=`工单 #${b.taskId} 文档工作台 · ${b.taskTitle}`,g.checked=!!b.defaultMarkAsPlan,m.checked=!!b.defaultMarkAsWalkthrough,$(b.taskId,b.relativePath),b.relativePath){o.value=b.relativePath,s.textContent="加载中...",P.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Le("docViewerModal");try{let R=await e.readTaskTextFile(b.taskId,b.relativePath);if(!R?.file)throw new Error("文档元数据缺失");W=R.file,N=!1,o.value=R.file.relativePath,s.textContent=R.file.storagePath,x.value=R.content??"",z=R.file.relativePath,G=R.content??"",g.checked=b.defaultMarkAsPlan||R.file.role==="plan",m.checked=b.defaultMarkAsWalkthrough||R.file.role==="walkthrough",v=H?"preview":b.mode||"preview"}catch(R){!H&&b.mode==="edit"?(N=!0,x.value=b.initialTemplate==="walkthrough"?ns:b.initialTemplate==="plan"?Oa:"",z=o.value.trim(),G=x.value,s.textContent="新建工单文档（保存后自动写入工单专属存储空间）",v="edit"):(P.innerHTML=`<div class="banner banner-err">读取文档失败：${a(R.message)}</div>`,v="preview")}}else N=!0,o.value=b.initialTemplate==="walkthrough"?"walkthrough.md":b.initialTemplate==="plan"?"plan.md":"docs/notes.md",x.value=b.initialTemplate==="walkthrough"?ns:b.initialTemplate==="plan"?Oa:`# 文档标题

`,z=o.value.trim(),G=x.value,s.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",v=H?"preview":"edit",Le("docViewerModal");D()}catch(R){C(`打开文档失败：${R.message}`)}},j=()=>{Be("docViewerModal")};return Re({id:"docViewerModal",onClose:j,hasUnsavedChanges:M,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),r&&(r.onchange=()=>{let b=r.value;if(!(!b||!B)){if(M()){C("当前文档有未保存修改，请先保存后再切换文件"),r.value=W?.relativePath||"";return}U({taskId:B,taskTitle:L,relativePath:b,mode:"preview",readOnly:H,onSaved:k})}}),i.onclick=()=>{v="preview",D()},d.onclick=()=>{H||(v="edit",D())},h.onclick=()=>{x.value.trim()&&!x.value.includes("## 一、核心结论")?l(`

${ns}`):x.value.trim()||(x.value=ns),m.checked=!0,o.value.trim()||(o.value="walkthrough.md")},u.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let b=c.files?Array.from(c.files):[];b.length>0&&p(b)},qt(x,b=>{p(b)}),x.addEventListener("paste",b=>{let R=ln(b.clipboardData);R.length>0&&(b.preventDefault(),p(R))}),x.addEventListener("keydown",b=>{(b.ctrlKey||b.metaKey)&&b.key.toLowerCase()==="s"&&(b.preventDefault(),!H&&v==="edit"&&w())}),T.onclick=()=>{w()},E.onclick=()=>{let b=W?.storagePath||o.value.trim();b&&Je(b,"已复制文档路径")},S.onclick=()=>{let b=W?.relativePath||o.value.trim();!b||!B||e.downloadTaskFile(B,b).catch(R=>C(`下载失败：${R.message}`))},F.onclick=j,{openDocument:U,close:j}}function Ua(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,s]of Object.entries(e.properties))s.default!==void 0?t[n]=structuredClone(s.default):s.type==="object"?t[n]=Ua(s):s.type==="boolean"?t[n]=!1:s.type==="array"&&(t[n]=[]);return t}function _i(e,t){let n=e;for(let s of t){if(!n||typeof n!="object")return;n=n[s]}return n}function Rn(e,t,n){let s=e;for(let r=0;r<t.length-1;r++){let i=t[r];(!s[i]||typeof s[i]!="object"||Array.isArray(s[i]))&&(s[i]={}),s=s[i]}let o=t[t.length-1];n===void 0?delete s[o]:s[o]=n}function qa(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),s=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),o=Date.now().toString(36);return`ui_${n}_${s}_${o}`}function Va(e,t,n=[]){let s=e.properties||{},o=new Set(e.required||[]),r=Object.entries(s);return r.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':r.map(([i,d])=>{let h=[...n,i],u=h.join("."),c=o.has(i),g=d.title||i,m=c?' <span style="color:var(--danger);">*</span>':"",f=_i(t,h),P=d.description?`<span class="text-faint" style="font-size:11px;">${a(d.description)}</span>`:"";if(d.type==="object"&&d.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${a(g)}${m}</legend>
          ${P}
          ${Va(d,t,h)}
        </fieldset>`;if(d.type==="boolean"){let x=!!(f??d.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${a(u)}" data-ext-type="boolean" ${x?"checked":""} />
          <span><strong>${a(g)}</strong>${m}${d.description?` — <span class="text-muted">${a(d.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(d.enum)&&d.enum.length>0){let x=f!==void 0?String(f):d.default!==void 0?String(d.default):"",T=d.enum.map(E=>{let S=String(E);return`<option value="${a(S)}" ${S===x?"selected":""}>${a(S)}</option>`}).join("");return`
        <label class="field">
          <span>${a(g)}${m} <code class="text-faint" style="font-size:10.5px;">(${a(d.type)})</code></span>
          <select data-ext-field="${a(u)}" data-ext-type="${a(d.type)}">
            ${!c&&d.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${T}
          </select>
          ${P}
        </label>`}if(d.type==="integer"||d.type==="number"){let x=f!=null?String(f):"",T=[];d.minimum!==void 0&&T.push(`min=${d.minimum}`),d.maximum!==void 0&&T.push(`max=${d.maximum}`);let E=T.length>0?` [${T.join(", ")}]`:"";return`
        <label class="field">
          <span>${a(g)}${m} <code class="text-faint" style="font-size:10.5px;">${a(d.type)}${a(E)}</code></span>
          <input
            type="number"
            data-ext-field="${a(u)}"
            data-ext-type="${a(d.type)}"
            value="${a(x)}"
            ${d.minimum!==void 0?`min="${d.minimum}"`:""}
            ${d.maximum!==void 0?`max="${d.maximum}"`:""}
            step="${d.type==="integer"?"1":"any"}"
            placeholder="${d.default!==void 0?`默认 ${a(String(d.default))}`:""}"
          />
          ${P}
        </label>`}if(d.type==="array"){let x=Array.isArray(f)?f.map(String).join(`
`):"",T=d.items?.type||"string";return`
        <label class="field">
          <span>${a(g)}${m} <code class="text-faint" style="font-size:10.5px;">array&lt;${a(T)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${a(u)}" data-ext-type="array" data-ext-item-type="${a(T)}" placeholder="每行输入一项">${a(x)}</textarea>
          ${P}
        </label>`}let O=f!=null?String(f):"";return`
      <label class="field">
        <span>${a(g)}${m} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${a(u)}"
          data-ext-type="string"
          value="${a(O)}"
          ${d.minLength!==void 0?`minlength="${d.minLength}"`:""}
          ${d.maxLength!==void 0?`maxlength="${d.maxLength}"`:""}
          placeholder="${d.default!==void 0?`默认 ${a(String(d.default))}`:""}"
        />
        ${P}
      </label>`}).join("")}function ja(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),s=document.getElementById("extTabJobsBtn"),o=document.getElementById("extRefreshBtn"),r=document.getElementById("closeExtensionModalBtn"),i="run",d=null,h=null,u=[],c="",g="",m={},f="",P="",O="",x=null,T=null,E=null,S=null,F=null,B=()=>h?.extensions.find(k=>k.ref===c)??h?.extensions[0]??null,L=k=>k?.commands.find(M=>M.name===g)??k?.commands[0]??null,W=k=>{let M=B();if(!M){c="",g="";return}c=M.ref;let $=L(M);if(!$){g="";return}g=$.name,k&&(m=Ua($.inputSchema),x=null,T=null,E=null,O=qa(M.id,$.name))},v=async()=>{S="正在发现已启用扩展...",F=null,H();try{let[k,M]=await Promise.all([e.listExtensions(!1),d?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);h=k,u=M.jobs||[];let $=!!(c&&h.extensions.some(I=>I.ref===c));W(!$)}catch(k){F=k.message||"加载扩展清单失败"}finally{S=null,H()}},H=()=>{if(n.classList.toggle("active",i==="run"),s.classList.toggle("active",i==="jobs"),S&&!h){t.innerHTML=`<div class="empty-col" style="padding:28px;">${a(S)}</div>`;return}if(i==="jobs"){G();return}N()},N=()=>{let k=h?.extensions??[],M=B(),$=L(M),I=d?.snapshot?.tasks??[],y=h?.issues&&h.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${h.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${h.issues.map(w=>`<div><code>[${a(w.code)}]</code> ${a(w.message)}</div>`).join("")}
        </div>`:"",D=F?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(F)}</div>`:"",l=k.map(w=>`
      <button type="button" class="wf-lib-item ${w.ref===M?.ref?"active":""}" data-select-ext="${a(w.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${a(w.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${a(w.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${a(w.ref)} · v${a(w.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${a(w.kind)}</div>
      </button>
    `).join(""),p='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(M&&$){let w=M.permissions.map(_=>`<span class="tag-pill" style="font-size:11px;">${a(_)}</span>`).join(" "),U=M.commands.map(_=>`<option value="${a(_.name)}" ${_.name===$.name?"selected":""}>${a(_.title||_.name)} (${a(_.name)})</option>`).join(""),j=I.slice(0,80).map(_=>`<option value="${_.id}" data-rev="${_.revision??1}" ${String(_.id)===f?"selected":""}>#${_.id} [r${_.revision??1}] ${a(_.title)}</option>`).join(""),b=x?`<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:12.5px;">Step 1 预检计划已签发（15 分钟有效）</strong>
              <button type="button" class="btn btn-xs" id="extCopyPlanIdBtn">复制 planId</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${a(x.previewSummary)}</div>
            <div class="mono text-faint" style="font-size:11px;word-break:break-all;">planId: ${a(x.planId)}</div>
            <div class="text-faint" style="font-size:11px;">过期时间：${a(new Date(x.expiresAtUtc).toLocaleString())}</div>
            <div class="field-row" style="align-items:flex-end;margin-top:4px;">
              <label class="field" style="flex:1;">
                <span>幂等执行键 (key)</span>
                <input id="extRunKeyInput" type="text" value="${a(O)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${S?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",R=T?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${a(T.status)}</code> ${T.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${S?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${a(T.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${a((T.statusHistory||[]).join(" → "))}</div>
            ${T.artifacts.length>0?`
              <div style="font-size:11.5px;">
                <strong>产物清单（${T.artifacts.length}）：</strong>
                ${T.artifacts.map(_=>`
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${a(_.relativePath||_.path)} (${_.size} B | sha256:${a(_.sha256.slice(0,16))}...)
                  </div>
                `).join("")}
              </div>`:""}
          </div>`:"",A=E?`<div class="banner ${E.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${E.verified?"true ✓":"false ✕"}（${a(E.status)}）</strong>
            <div>${a(E.summary)}</div>
            ${E.artifacts.map(_=>`
              <div class="mono" style="font-size:10.5px;">
                ${_.verified?"✓":"✕"} ${a(_.relativePath||_.path)} | size=${_.actualSize??"missing"}/${_.expectedSize} | sha256=${a((_.actualSha256||"missing").slice(0,12))}...${_.mismatchReason?` [${a(_.mismatchReason)}]`:""}
              </div>
            `).join("")}
          </div>`:"";p=`
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:14px;">${a(M.name)} <span class="text-faint mono" style="font-size:11px;">v${a(M.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${a(M.description||"")}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${a(M.manifestSha256.slice(0,12))}</span>
          </div>

          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11.5px;">
            <span class="text-muted">最小权限声明：</span>
            ${w}
          </div>

          <div class="field-row">
            <label class="field" style="flex:1.4;">
              <span>选择扩展命令</span>
              <select id="extCommandSelect">${U}</select>
            </label>
            <label class="field" style="flex:1.4;">
              <span>绑定工单${$.requiresTask?" *":"（可选）"}</span>
              <select id="extTaskSelect">
                <option value="">— 不绑定工单 —</option>
                ${j}
              </select>
            </label>
            <label class="field" style="flex:0.7;">
              <span>ifRevision</span>
              <input id="extIfRevisionInput" type="number" min="1" value="${a(P)}" placeholder="自动" />
            </label>
          </div>

          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;">封闭 Schema 自动表单（additionalProperties: false）</div>
            <div id="extSchemaFormHost" class="stack-sm">
              ${Va($.inputSchema,m)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${S?"disabled":""}>
                ${S?a(S):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${b}
          ${R}
          ${A}
        </div>`}t.innerHTML=`
      ${y}
      ${D}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${l||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${p}</div>
      </div>`,z(M,$)},z=(k,M)=>{t.querySelectorAll("[data-select-ext]").forEach(b=>{b.onclick=()=>{c=b.dataset.selectExt||"",g="",F=null,W(!0),H()}});let $=document.getElementById("extCommandSelect");$&&($.onchange=()=>{g=$.value,F=null,W(!0),H()});let I=()=>{if(!x)return;x=null;let b=document.getElementById("extPlanPreviewCard");b&&b.remove();let R=document.getElementById("extExecuteRunBtn");R&&(R.disabled=!0)},y=document.getElementById("extTaskSelect"),D=document.getElementById("extIfRevisionInput");y&&(y.onchange=()=>{f=y.value;let b=y.selectedOptions[0];f&&b?.dataset.rev?(P=b.dataset.rev,D&&(D.value=P)):(P="",D&&(D.value="")),I()}),D&&(D.oninput=()=>{P=D.value.trim(),I()}),t.querySelectorAll("[data-ext-field]").forEach(b=>{let R=(b.dataset.extField||"").split(".").filter(Boolean),A=b.dataset.extType||"string",_=b.dataset.extItemType||"string",Z=()=>{if(A==="boolean")Rn(m,R,b.checked);else if(A==="integer"){let V=b.value.trim();Rn(m,R,V===""?void 0:parseInt(V,10))}else if(A==="number"){let V=b.value.trim();Rn(m,R,V===""?void 0:Number(V))}else if(A==="array"){let Y=b.value.split(/\r?\n/).map(ne=>ne.trim()).filter(Boolean).map(ne=>_==="integer"?parseInt(ne,10):_==="number"?Number(ne):_==="boolean"?ne==="true":ne);Rn(m,R,Y)}else{let V=b.value;Rn(m,R,V===""?void 0:V)}I()};b.onchange=Z,(b.tagName==="INPUT"||b.tagName==="TEXTAREA")&&(b.oninput=Z)});let l=document.getElementById("extGeneratePlanBtn");l&&k&&M&&(l.onclick=()=>{(async()=>{S="正在预检并签发计划...",F=null,H();try{let b=f?parseInt(f,10):void 0,R=P?parseInt(P,10):void 0;x=await e.planExtension({extensionRef:k.ref,command:M.name,input:m,taskId:Number.isFinite(b)?b:void 0,ifRevision:Number.isFinite(R)?R:void 0}),T=null,E=null,O=qa(k.id,M.name),C("扩展执行计划预检通过")}catch(b){F=b.message||"预检计划失败"}finally{S=null,H()}})()});let p=document.getElementById("extCopyPlanIdBtn");p&&x&&(p.onclick=()=>{Je(x.planId,"planId")});let w=document.getElementById("extRunKeyInput");w&&(w.oninput=()=>{O=w.value.trim()});let U=document.getElementById("extExecuteRunBtn");U&&x&&(U.onclick=()=>{let b=x;if(!b){F="输入参数已变更，请先重新执行 Step 1 预检生成计划。",H();return}(async()=>{let R=O.trim();if(!R){F="请提供合法的幂等执行键 (key)。",H();return}S="正在执行扩展计划...",F=null,H();try{T=await e.runExtension({planId:b.planId,key:R}),E=null;let A=await e.listExtensionJobs({limit:30}).catch(()=>null);A&&(u=A.jobs||[]),C(`扩展作业已完成（${T.status}）`)}catch(A){F=A.message||"执行扩展计划失败"}finally{S=null,H()}})()});let j=document.getElementById("extVerifyJobBtn");j&&T&&(j.onclick=()=>{(async()=>{S="正在独立回读核验产物...",F=null,H();try{E=await e.verifyExtension({jobId:T.jobId}),C(E.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(b){F=b.message||"产物核验失败"}finally{S=null,H()}})()})},G=()=>{let k=F?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(F)}</div>`:"";if(u.length===0){t.innerHTML=`${k}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
      ${k}
      <div class="stack-sm">
        ${u.map(M=>`
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${a(M.extensionRef)} / ${a(M.command)}</strong>
                <span class="tag-pill" style="margin-left:6px;font-size:10.5px;">${a(M.status)}</span>
                <span class="text-faint mono" style="margin-left:6px;font-size:10.5px;">verified=${String(M.verified)}</span>
              </div>
              <button type="button" class="btn btn-xs" data-verify-job="${a(M.jobId)}">重新核验</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${a(M.summary)}</div>
            <div class="text-faint mono" style="font-size:10.5px;">jobId=${a(M.jobId)} | key=${a(M.idempotencyKey)} | artifacts=${M.artifacts.length}</div>
          </div>
        `).join("")}
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(M=>{M.onclick=()=>{let $=M.dataset.verifyJob||"";(async()=>{try{let I=await e.verifyExtension({jobId:$});E=I,C(`${$}: ${I.verified?"核验通过 ✓":"核验失败 ✕"}`),await v()}catch(I){C(`核验失败：${I.message}`)}})()}})};return n.onclick=()=>{i="run",H()},s.onclick=()=>{i="jobs",H()},o.onclick=()=>{v()},r.onclick=()=>Be("extensionModal"),Re({id:"extensionModal"}),{async open(k){d=k,i="run",Le("extensionModal"),await v()},reset(){h=null,u=[],c="",g="",m={},x=null,T=null,E=null,F=null},close(){Be("extensionModal")}}}var Ga="agentboard.followAgent.enabled",zi=2400,Ki=9e3,Gi=12,Ji=new Set(["agent","cli","workflow"]),Qi=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function Yi(){try{return window.localStorage.getItem(Ga)==="1"}catch{return!1}}function _a(e){try{window.localStorage.setItem(Ga,e?"1":"0")}catch{}}function Es(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function za(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function Xi(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function Ka(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function Ja(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),s=document.getElementById("followAgentText"),o=document.getElementById("followAgentPopover"),r=document.getElementById("followAgentBanner"),i=Yi(),d=!1,h="",u="Connecting",c="",g=0,m=0,f=null,P=[],O,x,T=null,E=()=>u==="Connecting"?"Connecting":u==="Reconnecting"?"Reconnecting":u==="Disconnected"?"Disconnected":i?d?"Paused":f?"Following":"Waiting":"Connected",S=()=>{if(!t||!n||!s)return;let $=E(),{label:I,dotClass:y}=Ka($);t.dataset.followState=$,t.classList.toggle("is-follow-active",$==="Following"||$==="Waiting"),t.classList.toggle("is-follow-paused",$==="Paused"),n.className=`live-dot follow-dot ${y}`,s.textContent=I,t.title=`跟随智能体 (${$}) · 仓库修订 r${g} · SSE #${m}`},F=()=>{x!==void 0&&(window.clearTimeout(x),x=void 0)},B=()=>{F(),T=null,r&&(r.classList.add("hidden"),r.innerHTML="")},L=($,I=!1)=>{if(!r)return;T=$,F();let y=$.taskId?`#${$.taskId}`:"看板",D=$.revision?` · r${$.revision}`:"",l=za($.actorKind),p=Xi($.targetType);r.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${a(l)} · ${a(p)}</span>
          <strong class="mono">${a(y)}${a(D)}</strong>
          <span class="text-faint">${a(_n($.atUtc))}</span>
          ${I?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${a($.summary||$.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${I?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${$.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${pe("eye",12)}<span>定位</span></button>`:""}
        ${$.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${$.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,r.classList.remove("hidden"),r.querySelector("#followBannerResumeBtn")?.addEventListener("click",w=>{w.stopPropagation(),N()}),r.querySelector("#followBannerLocateBtn")?.addEventListener("click",w=>{w.stopPropagation(),$.taskId&&(e.onLocateTask($.taskId,$.targetType),W($.taskId))}),r.querySelector("#followBannerDetailBtn")?.addEventListener("click",w=>{w.stopPropagation(),$.taskId&&e.onOpenTaskDetail($.taskId)}),r.querySelector("#followBannerRollbackBtn")?.addEventListener("click",w=>{w.stopPropagation(),$.taskId&&e.onRollbackCheckpoint($.taskId)}),r.querySelector("#followBannerCloseBtn")?.addEventListener("click",w=>{w.stopPropagation(),B()}),x=window.setTimeout(()=>{B()},Ki)},W=$=>{O!==void 0&&(window.clearTimeout(O),O=void 0),document.querySelectorAll("[data-agent-flash]").forEach(y=>{delete y.dataset.agentFlash});let I=()=>{let y=document.querySelector(`.task-row-card[data-task-id="${$}"]`);y&&(y.dataset.agentFlash="true");let D=document.getElementById("detailId"),l=document.getElementById("detailDrawer");if(l&&!l.classList.contains("hidden")&&D?.textContent===`#${$}`){let p=l.querySelector(".modal-detail-card");p&&(p.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{I(),window.setTimeout(I,160)}),O=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(y=>{delete y.dataset.agentFlash}),O=void 0},zi)},v=()=>{if(!o)return;let $=E(),{label:I,dotClass:y}=Ka($),D=f?_n(f.atUtc):"暂无",l=f?`${f.taskId?`#${f.taskId} `:""}${f.summary||f.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",p=P.length>0?P.slice(0,6).map(w=>`
          <button type="button" class="follow-event-row" data-follow-jump="${w.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${a(za(w.actorKind))}</span>
              <span class="mono">${w.taskId?`#${w.taskId}`:"全局"}${w.revision?` · r${w.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${a(_n(w.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${a(w.summary||w.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';o.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${y}"></i>
          <strong>Follow Agent · ${a(I)}</strong>
          <span class="tag mono">${a($)}</span>
        </div>
        <button type="button" class="btn btn-xs ${i?"btn-primary":""}" id="followPopToggleBtn" data-follow-control="1">
          ${i?"关闭跟随":"开启跟随"}
        </button>
      </div>
      ${d&&i?`
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${h?`（${a(h)}）`:""}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      `:""}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${a(c||"-")} · 修订合计 r${g}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${m}</div>
        <div class="kv-k">最近提交</div><div>${a(D)} · <span class="text-muted">${a(l)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${pe("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${p}
      </div>
    `,o.querySelector("#followPopToggleBtn")?.addEventListener("click",w=>{w.stopPropagation(),z(!i)}),o.querySelector("#followPopResumeBtn")?.addEventListener("click",w=>{w.stopPropagation(),N()}),o.querySelector("#followPopReconnectBtn")?.addEventListener("click",w=>{w.stopPropagation(),e.onReconnect(),C("正在重新连接实时事件流...")}),o.querySelectorAll("[data-follow-jump]").forEach(w=>{w.addEventListener("click",U=>{U.stopPropagation();let j=Number(w.dataset.followJump);Number.isFinite(j)&&j>0&&(e.onLocateTask(j),W(j),e.onOpenTaskDetail(j))})})},H=($="")=>{!i||d||(d=!0,h=$,S(),o&&!o.classList.contains("hidden")&&v(),T&&r&&!r.classList.contains("hidden")&&L(T,!0))},N=()=>{i=!0,d=!1,h="",_a(!0),S(),o&&!o.classList.contains("hidden")&&v(),f?.taskId?(e.onLocateTask(f.taskId,f.targetType),W(f.taskId),L(f,!1)):C("已恢复 Follow Agent 实时跟随")},z=$=>{i=$,d=!1,h="",_a(i),i||B(),S(),o&&!o.classList.contains("hidden")&&v(),C(i?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},G=$=>{!i||d||Es($.target)||H("指针交互")},k=$=>{!i||d||Es($.target)||H("滚轮浏览")},M=$=>{!i||d||Qi.has($.key)||Es($.target)||H("键盘输入")};return window.addEventListener("pointerdown",G,{capture:!0,passive:!0}),window.addEventListener("wheel",k,{capture:!0,passive:!0}),window.addEventListener("keydown",M,{capture:!0,passive:!0}),S(),{getState:E,isEnabled:()=>i,setEnabled:z,resume:N,pause:H,setConnectionState($){u=$,S(),o&&!o.classList.contains("hidden")&&v()},setRepoMeta($){$.repoName!==void 0&&(c=$.repoName),typeof $.boardRevision=="number"&&(g=$.boardRevision),typeof $.latestSeq=="number"&&$.latestSeq>m&&(m=$.latestSeq),S(),o&&!o.classList.contains("hidden")&&v()},handleActivity($){typeof $.seq=="number"&&$.seq>m&&(m=$.seq),P=[$,...P.filter(y=>y.seq!==$.seq)].slice(0,Gi);let I=Ji.has(($.actorKind||"").toLowerCase());I&&(f=$),S(),o&&!o.classList.contains("hidden")&&v(),!(!i||!I)&&(d||($.taskId&&(e.onLocateTask($.taskId,$.targetType),W($.taskId)),L($,!1)))},handleResyncRequired($){typeof $.latestSeq=="number"&&$.latestSeq>m&&(m=$.latestSeq),S(),o&&!o.classList.contains("hidden")&&v()},renderPopover:v,destroy(){window.removeEventListener("pointerdown",G,{capture:!0}),window.removeEventListener("wheel",k,{capture:!0}),window.removeEventListener("keydown",M,{capture:!0}),F(),O!==void 0&&window.clearTimeout(O)}}}var Xa="agentboard.theme",Bs=new Set,_t=Zi(),Qa=null,Ya=!1;function Zi(){try{let e=window.localStorage.getItem(Xa);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function er(e){try{window.localStorage.setItem(Xa,e)}catch{}}function Za(){return _t}function Cs(){return _t==="light"||_t==="dark"?_t:Qa||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function Ps(){let e=Cs(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=_t,t.style.colorScheme=e;for(let n of Bs)n(e,_t);return e}function eo(){if(!Ya&&(Ya=!0,Ps(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{_t==="system"&&Ps()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function to(e){return _t=e,er(e),Ps()}function no(e){return Bs.add(e),()=>Bs.delete(e)}function Ls(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}function so(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((r,i)=>{let d=r.name===t?1:0,h=i.name===t?1:0;if(d!==h)return h-d;let u=r.isAvailable?1:0,c=i.isAvailable?1:0;return u!==c?c-u:r.name.localeCompare(i.name)}).map(r=>{let i=r.displayName?.trim()||r.name,d=!!(t&&r.name===t),h=!!r.capabilities?.supportsLiveProbe,u=!!r.capabilities?.supportsDynamicModelSync,c=!!r.capabilities?.supportsConnectionConfig,g=r.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${a(r.transportKind)}</span>`:"",m=d?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",f=h||u||c?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${h?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(r.name)}" title="探活检查 ${a(i)} 连接状态">探活</button>`:""}
           ${u?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(r.name)}" title="刷新并同步 ${a(i)} 可用模型列表">刷新模型</button>`:""}
           ${c?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${a(i)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${r.isAvailable?"tag-hash":"tag-warn"}" title="${a(r.statusSummary)}">
              ${a(i)}: ${r.isAvailable?"就绪":"未连"}
            </span>
            ${m}
            ${g}
          </div>
          ${f}
        </div>
        ${r.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(r.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function ao(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function tr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function nr(e){return`pwsh -File "${e}"`}function sr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function oo(e,t,n="auto"){let s=t.getBoundingClientRect(),o=window.innerWidth,r=window.innerHeight,i=10;e.style.left="0px",e.style.right="auto";let d=e.offsetWidth||320,h=e.offsetHeight||0,c=n==="left"||n==="auto"&&s.left+s.width/2<o/2?s.left:s.right-d,g=Math.max(i,o-d-i),m=Math.max(i,Math.min(c,g));e.style.left=`${Math.round(m)}px`,e.style.right="auto";let f=s.bottom+6,P=f;if(h>0&&f+h>r-i&&s.top-h-6>=i)P=s.top-h-6;else{let O=h>0?Math.min(h,r-i*2):Math.min(200,r-i*2),x=Math.max(i,r-O-i);P=Math.max(i,Math.min(f,x))}e.style.top=`${Math.round(P)}px`}function As(e,t,n){let s=t.mergeQueue,o=t.testQueue,r=s?.active,i=s?.queued||[],d=o?.running||[],h=o?.queued||[],u=o?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,c=!!(t.snapshot?.queuesPaused||s?.queuesPaused||o?.queuesPaused),g=!!t.snapshot?.hibernateActive,m=r?d.find(v=>v.taskId===r.taskId&&v.kind==="MergeVerify"):void 0,f=r?`<div class="queue-entry" data-pop-task="${r.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${r.taskId}</span> <strong>${a(r.taskTitle)}</strong></span>
         </div>
         ${ts(r,void 0,m)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',P=i.length>0?i.map(v=>`
        <div class="queue-entry" data-pop-task="${v.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${v.queuePosition}</strong> <span class="task-key task-key-sm">#${v.taskId}</span> ${a(v.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${v.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${v.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${v.estimatedWaitMs?`<span class="text-muted">预计等 ~${ze(v.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${v.priority}</span>
          </div>
        </div>
      `).join(""):"",O=d.length>0?d.map(v=>`
        <div class="queue-entry" data-pop-task="${v.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${v.taskId}</span> <strong>${a(v.taskTitle)}</strong></span>
          </div>
          ${An(v,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',x=h.length>0?h.map(v=>`
        <div class="queue-entry" data-pop-task="${v.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${v.queuePosition} 位</strong> <span class="task-key task-key-sm">#${v.taskId}</span> ${a(v.taskTitle)}</span>
            <span class="test-progress-meta">${v.estimatedRemainingMs?`约等 ~${ze(v.estimatedRemainingMs)}`:a(v.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",T=c&&!g?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",E=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${s.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",S=(o?.diagnostics||[]).filter(v=>v.severity==="Warning"||v.severity==="Error"),F=S.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${S.length} 项测试效能告警：${a(S[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${d.length}/${u}</span>
        <button type="button" class="btn btn-xs ${c?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${g?"disabled":""}>${c?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${T}
    ${E}
    ${F}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(r?1:0)+i.length}</span>
        </div>
        ${f}
        ${P?`<div class="text-muted" style="margin-top:4px;">等待顺位（${i.length}）</div>${P}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${d.length}/${u} · 队 ${h.length}</span>
        </div>
        ${O}
        ${x?`<div class="text-muted" style="margin-top:4px;">排队名单（${h.length}）</div>${x}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(v=>{v.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(v.dataset.popTask))}});let B=e.querySelector("#popToggleQueuesPausedBtn");B&&!g&&(B.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!c)});let L=e.querySelector("#popResumeQueuesBtn");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let W=e.querySelector("#popUnlockMergeBtn");if(W&&s?.mergeLockTaskId){let v=s.mergeLockTaskId;W.onclick=()=>{(async()=>await De(`确定手动解除工单 #${v} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let v of["popOpenProfilerBtn","popBannerProfilerBtn"]){let H=e.querySelector(`#${v}`);H&&n.onOpenTestProfilerModal&&(H.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ss(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:o,adapters:r,testQueue:i}=t,d=t.hasActiveRepository!==!1&&!!o,h=o?.maxConcurrency??8,u=i?.maxConcurrentTestRuns??o?.maxConcurrentTestRuns??1,c=Math.max(1,o?.totalLogicalProcessors??16),g=o?.testMaxCpuCores??0,m=g>0&&g<c?`${g}/${c}`:`不限(${c})`,f=(r||[]).find(y=>y.name==="antigravity"),P=e.dataset.antigravityConnectOpen==="1",O=tr(t),x=nr(O),T=sr(O),E=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",S=so(r,E,P),F=d&&o?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${o.activeSlotCount} 个</div>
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
      <span class="text-muted">${d&&o?`${a(o.repositoryName)} (${a(o.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${F}
    ${ar(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${E?`<span class="text-muted" style="font-size:11px;">默认：${a(E)}</span>`:""}
      </div>
      ${S}
      ${f?`
      <div id="resAntigravityForm" class="${P?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(T)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${a(x)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${a(O)}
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
  `;let B=e.querySelector("#resDecConc");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,h-1))});let L=e.querySelector("#resIncConc");L&&(L.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,h+1))});let W=e.querySelector("#resDecTest");W&&(W.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,u-1))});let v=e.querySelector("#resIncTest");v&&(v.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,u+1))});let H=e.querySelector("#resDecCores");H&&(H.onclick=()=>{if(c<=1)return;let y=g<=0||g>=c?c-1:Math.max(1,g-1);n.onUpdateRuntime(void 0,void 0,void 0,y)});let N=e.querySelector("#resIncCores");N&&(N.onclick=()=>{if(g<=0||g>=c)return;let y=g+1>=c?0:g+1;n.onUpdateRuntime(void 0,void 0,void 0,y)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(y=>{y.onclick=()=>{let D=y.dataset.presetId||"";!D||!n.onApplyPerformancePreset||(y.disabled=!0,n.onApplyPerformancePreset(D).finally(()=>{y.disabled=!1}))}});let z=e.querySelector("#resProbeAntigravityBtn");z&&(z.onclick=()=>{n.onProbeAntigravity&&(z.disabled=!0,z.textContent="检测中...",n.onProbeAntigravity().finally(()=>{z.disabled=!1,z.textContent="重连检测"}))});let G=e.querySelector("#resToggleConnectBtn"),k=e.querySelector("#resAntigravityForm");G&&k&&(G.onclick=()=>{let y=k.classList.contains("hidden");e.dataset.antigravityConnectOpen=y?"1":"0",k.classList.toggle("hidden",!y),G.textContent=y?"收起配置":"连接配置"});let M=e.querySelector("#resCopyChatPromptBtn");M&&(M.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${T}`)})});let $=e.querySelector("#resCopySyncCmdBtn");$&&($.onclick=()=>{navigator.clipboard?.writeText(x).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${x}`)})});let I=e.querySelector("#resAgSubmitBtn");I&&(I.onclick=()=>{if(!n.onConnectAntigravity)return;let y=e.querySelector("#resAgAddress")?.value.trim()??"",D=e.querySelector("#resAgToken")?.value.trim()??"",l=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!y||!D){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}I.disabled=!0,I.textContent="连接中...",n.onConnectAntigravity({lsAddress:y,csrfToken:D,projectId:l||void 0}).then(p=>{p?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{I.disabled=!1,I.textContent="连接"})}),ao(e,n)}function ar(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",s=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",o=(t.presets||[]).slice(0,6).map(r=>`<button type="button" class="btn btn-xs ${t.activePresetId===r.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(r.id)}" title="${a(r.description||r.name)}">${a(r.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">性能计划 · 最大 CPU ${a(n)}</div>
          <div class="text-muted" style="font-size:11px;">${a(s)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">⚙ 管理计划</button>
      </div>
      ${o?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${o}</div>`:""}
    </div>
  `}var io=!1,Ce=null;function Dn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function as(e){if(!Ce)return;let t=Ce.resolve;Ce=null,Be("pathPickerModal"),t(e)}async function xt(e){if(!Ce)return;let t=Dn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Ce.transport.browseFileSystem({path:e,mode:Ce.mode,includeHidden:Ce.includeHidden});if(!Ce)return;Ce.lastResult=n,Ce.currentPath=n.currentPath||"",Ce.mode==="directory"&&(Ce.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Ds()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${a(n.message)}</div>`}}function Ds(){if(!Ce||!Ce.lastResult)return;let e=Dn(),t=Ce.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Ce.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(r=>{let i=r.kind==="home"?"home":r.kind==="drive"?"hard-drive":r.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===r.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${a(r.fullPath)}" title="${a(r.fullPath)}">${pe(i,12)}<span>${a(r.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(r=>{r.onclick=()=>{xt(r.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${pe("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((r,i,d)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${i===d.length-1?"is-active":""}" data-pp-crumb="${a(r.fullPath)}" title="${a(r.fullPath)}">${a(r.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(r=>{r.onclick=()=>{let i=r.dataset.ppCrumb||"";xt(i==="__roots__"?"__roots__":i)}});let s=Ce.filterText.trim().toLowerCase(),o=(t.entries||[]).filter(r=>!s||r.name.toLowerCase().includes(s));o.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=o.map(r=>{let i=!!(Ce?.selectedPath&&Ce.selectedPath.toLowerCase()===r.fullPath.toLowerCase()),d=r.isDirectory?r.isGitRepository?"git-branch":"folder":"file-text",h=r.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",u=!r.isDirectory&&typeof r.sizeBytes=="number"?`<span class="text-faint mono">${r.sizeBytes<1024?`${r.sizeBytes} B`:`${(r.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",c=r.isDirectory||Ce?.mode==="all"?`<button type="button" class="btn btn-xs ${i?"btn-primary":""}" data-pp-select="${a(r.fullPath)}">选中</button>`:"",g=r.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${i?"is-selected":""}" data-pp-row="${a(r.fullPath)}" data-pp-dir="${r.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${r.isGitRepository?"is-git":""}">${pe(d,15)}</span>
              <span class="path-entry-name" title="${a(r.fullPath)}">${a(r.name)}</span>
              ${h}
            </div>
            <div class="path-entry-actions">
              ${u}
              ${g}
              ${c}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(r=>{let i=r.dataset.ppRow||"",d=r.dataset.ppDir==="1";r.onclick=()=>{Ce&&(d?xt(i):(Ce.selectedPath=i,Rs(),Ds()))},r.ondblclick=()=>{Ce&&(!d||Ce.mode==="directory")&&as(i)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(r=>{r.onclick=i=>{i.stopPropagation(),Ce&&(Ce.selectedPath=r.dataset.ppSelect||"",Rs(),e.listEl.querySelectorAll("[data-pp-row]").forEach(d=>{let h=(d.dataset.ppRow||"").toLowerCase()===Ce?.selectedPath.toLowerCase();d.classList.toggle("is-selected",h)}))}})),Rs()}function Rs(){if(!Ce)return;let e=Dn(),t=Ce.selectedPath||Ce.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function or(){if(io)return;io=!0;let e=Dn();Re({id:"pathPickerModal",onClose:()=>{if(Ce){let n=Ce.resolve;Ce=null,n(null)}}}),e.closeBtn.onclick=()=>as(null),e.cancelBtn.onclick=()=>as(null),e.confirmBtn.onclick=()=>{let n=Ce?.selectedPath||Ce?.currentPath||"";n&&as(n)},e.goBtn.onclick=()=>{xt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),xt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Ce?.lastResult&&xt(Ce.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{xt("__roots__")},e.refreshBtn.onclick=()=>{Ce&&xt(Ce.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Ce&&(Ce.includeHidden=e.hiddenCb.checked,xt(Ce.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Ce&&(Ce.filterText=e.filterInput.value,Ds())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Ce||!Ce.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){C("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await Ce.transport.createDirectory(Ce.currentPath,n);e.newFolderWrap.classList.add("hidden"),C(`已创建目录：${s.name}`),await xt(s.fullPath)}catch(s){C(`创建目录失败：${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function ir(e,t={}){or(),Ce&&(Ce.resolve(null),Ce=null);let n=Dn();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{Ce={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Le("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),xt(t.initialPath?.trim()||void 0)})}function Hn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let o=e.parentElement;o&&(o.insertBefore(s,e),s.appendChild(e));let r=document.createElement("button");r.type="button",r.className="btn btn-sm path-browse-btn",r.title=n.title||"浏览并选择路径",r.innerHTML=`${pe("folder",13)}<span>选择路径</span>`,r.onclick=()=>{ir(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(i=>{i&&(e.value=i,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(r)}function rr(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function ro(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function lo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${a(t)}">原地备份</span>`}return""}function os(e,t,n){let s=t.repositories||[],o=t.activeRepositoryId||null,r=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':s.map(i=>{let d=!!(o&&i.id===o),h=i.exists?i.loadError?'<span class="tag tag-warn">加载异常</span>':i.runningTaskCount>0||i.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${i.runningTaskCount}${i.mergeQueuedCount>0?` · 合并 ${i.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${i.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${d?"is-active":""}" data-switch-repo="${a(i.id)}" title="${a(i.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${d?"✓ ":""}${a(i.name)} <span class="text-muted" style="font-weight:400;">· ${a(i.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${ro(i.vcsKind)}
              ${lo(i)}
              ${(i.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="默认允许范围：${a(i.defaultAllowedScopes.join(", "))}">限范围</span>`:""}
              ${i.requireWalkthroughByDefault?'<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>':""}
              ${i.requireParentAuditRound===!1?'<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>':""}
              ${h}
            </div>
          </div>
          <div class="repo-switcher-path mono">${a(i.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${pe("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${s.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${r}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${pe("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${pe("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(i=>{i.onclick=()=>{let d=i.dataset.switchRepo||"";if(!d||d===o){e.classList.add("hidden");return}i.disabled=!0,n.onSwitchRepo(d).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function co(e,t,n,s){let o=t.adapters||[],r=t.userConfig,i=r?.defaultAdapter||"auto",d=r?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",h=[`<option value="auto"${i==="auto"?" selected":""}>自动选择可用运行环境${d?`（当前：${a(d)}）`:""}</option>`,...o.map(x=>{let T=x.displayName||x.name,E=x.isAvailable?"就绪":"未连";return`<option value="${a(x.name)}"${i===x.name?" selected":""}>${a(T)} (${E})</option>`})].join(""),u=o.map(x=>`
    <span class="tag ${x.isAvailable?"tag-hash":""}" title="${a(x.statusSummary)}">
      ${a(x.displayName||x.name)}: ${x.isAvailable?"就绪":"未连"}
    </span>
  `).join("");e.className="tree-page",e.innerHTML=`
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>欢迎使用 AgentBoard 多仓库编排看板</h2>
        <p class="text-muted">当前以无仓库模式启动。每个 Git 仓库拥有独立隔离的工单数据库、附件与工作树，你可以随时添加多个仓库并在顶栏一键切换。</p>
        ${r?.configFilePath?`<div class="text-muted mono" style="font-size:11px;margin-top:6px;">用户配置文件：${a(r.configFilePath)}</div>`:""}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>${pe("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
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
          <h3>${pe("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${pe("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
          <div class="card-meta">${u||'<span class="text-muted">暂无适配器</span>'}</div>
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
          <h3 style="margin:0;font-size:13px;">${pe("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,Hn(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),Hn(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let c=e.querySelector("#emptyAddRepoForm");c.onsubmit=x=>{x.preventDefault();let T=e.querySelector("#emptyAddRepoBtn"),E=e.querySelector("#emptyAddRepoPath").value.trim(),S=e.querySelector("#emptyAddRepoName").value.trim(),F=e.querySelector("#emptyAddRepoBranch").value.trim(),B=e.querySelector("#emptyAddInitGit").checked;E&&(T.disabled=!0,T.textContent="添加中...",n.addOrCreateRepository({path:E,name:S||void 0,baseBranch:F||void 0,createDirectory:!1,initializeGit:B,createInitialCommit:!0,activate:!0}).then(async L=>{C(`已添加仓库：${L.repository.name}`),await s.onRepositoryChanged()}).catch(L=>{C(`添加仓库失败：${L.message}`)}).finally(()=>{T.disabled=!1,T.textContent="添加并进入看板"}))};let g=e.querySelector("#emptyCreateRepoForm");g.onsubmit=x=>{x.preventDefault();let T=e.querySelector("#emptyCreateRepoBtn"),E=e.querySelector("#emptyCreateRepoPath").value.trim(),S=e.querySelector("#emptyCreateRepoName").value.trim(),F=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",B=e.querySelector("#emptyCreateInitCommit").checked;E&&(T.disabled=!0,T.textContent="创建中...",n.addOrCreateRepository({path:E,name:S||void 0,baseBranch:F,createDirectory:!0,initializeGit:!0,createInitialCommit:B,activate:!0}).then(async L=>{C(`已新建并切换到仓库：${L.repository.name}`),await s.onRepositoryChanged()}).catch(L=>{C(`新建仓库失败：${L.message}`)}).finally(()=>{T.disabled=!1,T.textContent="新建并进入看板"}))};let m=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),P=e.querySelector("#emptyPrefModelHost"),O=pt(P,{transport:n,boardState:t,adapterName:f.value,value:r?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{O.setState({adapterName:f.value})},m.onsubmit=x=>{x.preventDefault();let T=f.value,E=O.getValue();n.updateUserConfig({defaultAdapter:T,defaultModel:E}).then(async()=>{C("已保存逐用户默认执行环境配置"),await s.onUserConfigUpdated()}).catch(S=>{C(`保存失败：${S.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{s.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{s.onOpenWorkflowLibrary?.()})}function uo(e,t){let n=document.getElementById("repoManagerBody"),s=document.getElementById("repoMgrTabReposBtn"),o=document.getElementById("repoMgrTabUserBtn"),r="repos",i=null,d=[],h=null,u=null,c=[],g=()=>{for(let T of c)T.destroy();c=[]},m=()=>{g(),Be("repoManagerModal")};Re({id:"repoManagerModal",onClose:m}),document.getElementById("closeRepoManagerBtn").onclick=m,s.onclick=()=>{r="repos";try{P()}catch(T){C(`渲染仓库配置面板失败：${T.message}`)}},o.onclick=()=>{r="user";try{P()}catch(T){C(`渲染仓库配置面板失败：${T.message}`)}};async function f(T){i=T;try{let E=await e.listRepositories();d=E.repositories||[],h=E.activeRepositoryId||null,u=E.userConfig||T?.userConfig||null}catch{d=T?.repositories||[],h=T?.activeRepositoryId||null,u=T?.userConfig||null}try{P()}catch(E){C(`渲染仓库配置面板失败：${E.message}`)}}function P(){s.classList.toggle("active",r==="repos"),o.classList.toggle("active",r==="user"),r==="repos"?O():x()}function O(){g();let T=i?.adapters||[],E=d.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':d.map(B=>{let L=!!(h&&B.id===h),W=B.configuredDefaultAdapter||"",v=[`<option value=""${W?"":" selected"}>跟随用户默认${u?.effectiveDefaultAdapter?`（${a(u.effectiveDefaultAdapter)}）`:""}</option>`,...T.map(G=>{let k=G.displayName||G.name;return`<option value="${a(G.name)}"${W.toLowerCase()===G.name.toLowerCase()?" selected":""}>${a(k)}（${G.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=!!(B.configuredDefaultAdapter||B.configuredDefaultModel),N=B.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",z=B.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${L?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(B.name)}</strong>
                <span class="tag">${a(B.baseBranch||"main")}</span>
                ${ro(B.vcsKind)}
                ${lo(B)}
                ${H?`<span class="tag tag-plan" title="仓库级模型覆写：${a(N)} / ${a(z)}">仓级模型</span>`:""}
                ${L?'<span class="tag tag-hash">当前活跃</span>':""}
                ${B.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${B.loadError?`<span class="tag tag-warn" title="${a(B.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${B.activeTaskCount} · 运行 ${B.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${a(B.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${a(B.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${a(B.id)}">${v}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${a(B.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${a(B.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${H?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${a(B.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${a(N)}</code> / <code>${a(z)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${a(B.id)}" ${B.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${a(B.id)}" ${B.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${a(B.id)}">
                    <option value="Agent"${(B.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${B.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${B.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${a(B.id)}">
                    <option value="EnforceWhenDeclared"${(B.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${B.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${B.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${B.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${a(B.id)}">
                    <option value="Auto"${(B.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${B.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${B.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${a(B.id)}" ${B.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${a(B.id)}" value="${a((B.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${a(B.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${L?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${a(B.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${a(B.id)}" data-mgr-name="${a(B.name)}">移除</button>
            </div>
          </div>
        `}).join("");n.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${d.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${E}</div>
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
    `;for(let B of d){let L=n.querySelector(`[data-mgr-default-adapter="${CSS.escape(B.id)}"]`),W=n.querySelector(`[data-mgr-default-model-host="${CSS.escape(B.id)}"]`),v=n.querySelector(`[data-mgr-save-model="${CSS.escape(B.id)}"]`),H=n.querySelector(`[data-mgr-reset-model="${CSS.escape(B.id)}"]`);if(!L||!W||!v)continue;let N=pt(W,{transport:e,boardState:i,adapterName:L.value||"auto",value:B.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});c.push(N),L.onchange=()=>{N.setState({adapterName:L.value||"auto"})},v.onclick=()=>{v.disabled=!0,v.textContent="保存中...",e.updateRepositorySettings(B.id,{defaultAdapter:L.value,defaultModel:N.getValue()}).then(async z=>{d=z.repositories||d;let G=z.syncedTaskCount??0,k=G>0?`（已同步更新 ${G} 个未开始工单）`:"";C(`已保存「${z.repository.name}」默认模型配置${k}`),await t.onUserConfigUpdated(),O()}).catch(z=>{C(`保存仓库模型配置失败：${z.message}`)}).finally(()=>{v.disabled=!1,v.textContent="保存模型"})},H&&(H.onclick=()=>{H.disabled=!0,e.updateRepositorySettings(B.id,{defaultAdapter:"",defaultModel:""}).then(async z=>{d=z.repositories||d;let G=z.syncedTaskCount??0,k=G>0?`（已同步更新 ${G} 个未开始工单）`:"";C(`已恢复「${z.repository.name}」跟随用户默认模型${k}`),await t.onUserConfigUpdated(),O()}).catch(z=>{C(`恢复默认失败：${z.message}`)}).finally(()=>{H.disabled=!1})})}n.querySelectorAll("[data-mgr-wt-toggle]").forEach(B=>{B.onchange=()=>{let L=B.dataset.mgrWtToggle||"";if(!L)return;let W=B.checked;B.disabled=!0,e.updateRepositorySettings(L,{requireWalkthrough:W}).then(async v=>{d=v.repositories||d,C(`已为仓库「${v.repository.name}」${W?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(v=>{B.checked=!W,C(`更新仓库 Walkthrough 开关失败：${v.message}`)}).finally(()=>{B.disabled=!1})}}),n.querySelectorAll("[data-mgr-audit-toggle]").forEach(B=>{B.onchange=()=>{let L=B.dataset.mgrAuditToggle||"";if(!L)return;let W=B.checked;B.disabled=!0,e.updateRepositorySettings(L,{requireParentAuditRound:W}).then(async v=>{d=v.repositories||d,C(`已为仓库「${v.repository.name}」${W?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(v=>{B.checked=!W,C(`更新父单独立审计开关失败：${v.message}`)}).finally(()=>{B.disabled=!1})}}),n.querySelectorAll("[data-mgr-review-policy]").forEach(B=>{let L=B.dataset.mgrReviewPolicy||"",W=B.value;B.dataset.prev=W,B.onchange=()=>{if(!L)return;let v=B.value,H=B.dataset.prev||"Agent";B.disabled=!0,e.updateRepositorySettings(L,{reviewPolicy:v}).then(async N=>{d=N.repositories||d,B.dataset.prev=v,C(`已将「${N.repository.name}」最低审阅策略设为 ${v}`),await t.onUserConfigUpdated()}).catch(N=>{B.value=H,C(`更新审阅策略失败：${N.message}`)}).finally(()=>{B.disabled=!1})}}),n.querySelectorAll("[data-mgr-scope-mode]").forEach(B=>{let L=B.dataset.mgrScopeMode||"",W=B.value;B.dataset.prev=W,B.onchange=()=>{if(!L)return;let v=B.value,H=B.dataset.prev||"EnforceWhenDeclared";B.disabled=!0,e.updateRepositorySettings(L,{scopeEnforcement:v}).then(async N=>{d=N.repositories||d,B.dataset.prev=v,C(`已将「${N.repository.name}」范围校验模式设为 ${v}`),await t.onUserConfigUpdated()}).catch(N=>{B.value=H,C(`更新范围校验模式失败：${N.message}`)}).finally(()=>{B.disabled=!1})}}),n.querySelectorAll("[data-mgr-isolation-mode]").forEach(B=>{let L=B.dataset.mgrIsolationMode||"",W=B.value;B.dataset.prev=W,B.onchange=()=>{if(!L)return;let v=B.value,H=B.dataset.prev||"Auto";B.disabled=!0,e.updateRepositorySettings(L,{workspaceIsolationMode:v}).then(async N=>{d=N.repositories||d,B.dataset.prev=v,C(`已将「${N.repository.name}」隔离策略设为 ${v}`),await t.onUserConfigUpdated(),await f(i)}).catch(N=>{B.value=H,C(`更新隔离策略失败：${N.message}`)}).finally(()=>{B.disabled=!1})}}),n.querySelectorAll("[data-mgr-self-expand]").forEach(B=>{B.onchange=()=>{let L=B.dataset.mgrSelfExpand||"";if(!L)return;let W=B.checked;B.disabled=!0,e.updateRepositorySettings(L,{allowAgentSelfExpandScope:W}).then(async v=>{d=v.repositories||d,C(`已为「${v.repository.name}」${W?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(v=>{B.checked=!W,C(`更新自批扩范围开关失败：${v.message}`)}).finally(()=>{B.disabled=!1})}}),n.querySelectorAll("[data-mgr-save-scopes]").forEach(B=>{let L=B.dataset.mgrSaveScopes||"",W=n.querySelector(`[data-mgr-scopes-input="${CSS.escape(L)}"]`),v=()=>{if(!L||!W)return;let H=rr(W.value);B.disabled=!0,B.textContent="保存中...",e.updateRepositorySettings(L,{defaultAllowedScopes:H}).then(async N=>{d=N.repositories||d;let z=N.repository.defaultAllowedScopes||[];W.value=z.join(", "),C(z.length>0?`已保存「${N.repository.name}」默认允许范围（${z.length} 条）`:`已清空「${N.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(N=>{C(`保存默认范围失败：${N.message}`)}).finally(()=>{B.disabled=!1,B.textContent="保存范围"})};B.onclick=v,W&&(W.onkeydown=H=>{H.key==="Enter"&&(H.preventDefault(),v())})}),n.querySelectorAll("[data-mgr-switch]").forEach(B=>{B.onclick=()=>{let L=B.dataset.mgrSwitch||"";L&&(B.disabled=!0,e.switchRepository(L).then(async W=>{C(`已切换仓库：${W.repository.name}`),m(),await t.onRepositoryChanged()}).catch(W=>{C(`切换失败：${W.message}`),B.disabled=!1}))}}),n.querySelectorAll("[data-mgr-remove]").forEach(B=>{B.onclick=()=>{let L=B.dataset.mgrRemove||"",W=B.dataset.mgrName||L;L&&(async()=>{if(await De(`确定将仓库「${W}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(L,!1),C(`已移除仓库登记：${W}`),await t.onRepositoryChanged(),await f(i)}catch(H){let N=H.message;if(N.includes("force=true"))try{if(!await De(`${N}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(L,!0),C(`已强制移除仓库登记：${W}`),await t.onRepositoryChanged(),await f(i)}catch(z){C(`强制移除失败：${z.message}`)}else C(`移除失败：${N}`)}})()}});let S=n.querySelector("#mgrRepoPath");Hn(S,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let F=n.querySelector("#mgrAddRepoForm");F.onsubmit=B=>{B.preventDefault();let L=n.querySelector("#mgrAddRepoSubmitBtn"),W=n.querySelector("#mgrRepoPath").value.trim(),v=n.querySelector("#mgrRepoName").value.trim(),H=n.querySelector("#mgrRepoBranch").value.trim(),N=n.querySelector("#mgrVcsKind")?.value||"Auto",z=n.querySelector("#mgrIsolationMode")?.value||"Auto",G=n.querySelector("#mgrCreateDir").checked,k=n.querySelector("#mgrInitGit").checked||G&&(N==="Auto"||N==="Git"),M=n.querySelector("#mgrInitCommit").checked;W&&(L.disabled=!0,L.textContent="处理中...",e.addOrCreateRepository({path:W,name:v||void 0,baseBranch:H||void 0,vcsKind:N,workspaceIsolationMode:z,createDirectory:G,initializeGit:k,createInitialCommit:M,activate:!0}).then(async $=>{C(`已登记并切换到仓库：${$.repository.name}`),m(),await t.onRepositoryChanged()}).catch($=>{C(`登记仓库失败：${$.message}`)}).finally(()=>{L.disabled=!1,L.textContent="+ 登记并切换"}))}}function x(){g();let T=u,E=i?.adapters||[],S=T?.defaultAdapter||"auto",F=T?.effectiveDefaultAdapter||i?.config?.defaultAdapter||"",B=[`<option value="auto"${S==="auto"?" selected":""}>自动选择可用运行环境${F?`（当前生效：${a(F)}）`:""}</option>`,...E.map(k=>{let M=k.displayName||k.name;return`<option value="${a(k.name)}"${S===k.name?" selected":""}>${a(M)}（${k.isAvailable?"就绪":"未连"}）</option>`})].join(""),L=k=>[`<option value=""${!k||k==="auto"?" selected":""}>跟随默认执行环境${F?`（${a(F)}）`:""}</option>`,...E.map(M=>{let $=M.displayName||M.name;return`<option value="${a(M.name)}"${k.toLowerCase()===M.name.toLowerCase()?" selected":""}>${a($)}（${M.isAvailable?"就绪":"未连"}）</option>`})].join(""),W=rn.map(k=>{let $=T?.modelTiers?.[k.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${k.badgeClass}">${a(k.label.toUpperCase())}</span>
              <strong>${a(k.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${a(k.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${k.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${k.key}">${L($)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${k.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");n.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>逐用户本地配置（不进入 Git 仓库）</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${a(T?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${a(T?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${pe("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${W}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${B}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${a(T?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${a(T?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${T?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${a(T?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${a(T?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${T?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let v=n.querySelector("#ucDefaultAdapter"),H=pt(n.querySelector("#ucDefaultModelHost"),{transport:e,boardState:i,adapterName:v.value,value:T?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});c.push(H);let N={};for(let k of rn){let M=n.querySelector(`#ucTierAdapter_${k.key}`),$=n.querySelector(`#ucTierModelHost_${k.key}`),I=T?.modelTiers?.[k.key],y=M.value||v.value||"auto",D=pt($,{transport:e,boardState:i,adapterName:y,value:I?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${k.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});c.push(D),N[k.key]={adapterSelect:M,modelSelector:D},M.onchange=()=>{let p=M.value||v.value||"auto",w=p==="auto"?T?.effectiveDefaultAdapter||i?.config?.defaultAdapter||"":p,U=i?.modelsByAdapter?.[w]||[],j=D.getValue(),b=!j||U.some(R=>R.modelId.toLowerCase()===j.toLowerCase());D.setState({adapterName:p,value:b?j:U[0]?.modelId||""})};let l=n.querySelector(`[data-clear-tier="${k.key}"]`);l&&(l.onclick=()=>{M.value="",D.setState({adapterName:v.value||"auto",value:""})})}v.onchange=()=>{H.setState({adapterName:v.value});for(let k of rn){let M=N[k.key];M.adapterSelect.value||M.modelSelector.setState({adapterName:v.value||"auto"})}};let z=n.querySelector("#ucDefaultWorktreeRoot");Hn(z,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let G=n.querySelector("#userConfigForm");G.onsubmit=k=>{k.preventDefault();let M=n.querySelector("#ucSaveBtn"),$=v.value,I=H.getValue(),y=n.querySelector("#ucDefaultWorktreeRoot").value.trim(),D=n.querySelector("#ucServerHost").value.trim(),l=Number(n.querySelector("#ucServerPort").value)||18490,p=n.querySelector("#ucUpdateFeedUrl").value,w=n.querySelector("#ucNotifyHumanAction").checked,U={pro:{adapterName:N.pro.adapterSelect.value,model:N.pro.modelSelector.getValue()},flash:{adapterName:N.flash.adapterSelect.value,model:N.flash.modelSelector.getValue()},lite:{adapterName:N.lite.adapterSelect.value,model:N.lite.modelSelector.getValue()}};M.disabled=!0,e.updateUserConfig({defaultAdapter:$,defaultModel:I,modelTiers:U,defaultWorktreeRoot:y,serverHost:D,serverPort:l,updateFeedUrl:p.trim(),notifyOnHumanActionReady:w}).then(async j=>{u=j,i&&(i.userConfig=j);let b=j.syncedTaskCount??0,R=b>0?`（已同步更新 ${b} 个未开始工单）`:"";C(`逐用户配置与模型档位已保存${R}`),await t.onUserConfigUpdated(),x()}).catch(j=>{C(`保存失败：${j.message}`)}).finally(()=>{M.disabled=!1})}}return{open(T,E="repos"){r=E,Le("repoManagerModal"),f(T)},close:m}}function po(e){let t=null,n=!1,s,o=document.getElementById("systemAlertBar"),r=document.getElementById("repoPopover"),i=document.getElementById("followAgentPopover"),d=document.getElementById("queuePopover"),h=document.getElementById("resourcePopover"),u=document.getElementById("toolsMenuPopover"),c=document.getElementById("filterPopover"),g=document.getElementById("repoBadge"),m=document.getElementById("followAgentBtn"),f=document.querySelector(".view-switch"),P=document.getElementById("queuePillBtn"),O=document.getElementById("resourcePillBtn"),x=document.getElementById("toolsMenuBtn"),T=document.getElementById("moreFilterBtn"),E=document.getElementById("refreshBtn"),S=document.getElementById("createBtn"),F=document.querySelector(".filterbar"),B=document.getElementById("filterTimePreset"),L=document.getElementById("customTimeWrap"),W=document.getElementById("filterCustomFrom"),v=document.getElementById("filterCustomTo"),H=document.getElementById("filterTerminalOnly"),N=document.getElementById("filterTagSelect"),z=document.getElementById("filterIncludeChildTags"),G=document.getElementById("filterSearch"),k=document.getElementById("filterCountBadge"),M=document.getElementById("clearFilterBtn"),$=document.getElementById("activeFilterCount"),I=document.getElementById("archiveBoxBtn"),y=()=>{E.innerHTML=`${pe("refresh",13)}<span>刷新</span>`,S.innerHTML=`${pe("plus",13)}<span>新建</span>`,u.querySelectorAll("[data-menu-icon]").forEach(R=>{let A=R.dataset.menuIcon;if(A){let _=R.textContent||"";R.innerHTML=`${pe(A,14)}<span>${a(_)}</span>`}});let b={system:"monitor",light:"sun",dark:"moon"};u.querySelectorAll("[data-theme-pref]").forEach(R=>{let A=R.dataset.themePref,_=R.textContent||"";R.innerHTML=`${pe(b[A],12)}<span>${a(_)}</span>`})},D=()=>{let b=Za(),R=Cs();u.querySelectorAll("[data-theme-pref]").forEach(A=>{A.classList.toggle("active",A.dataset.themePref===b)}),x.title=`外观主题（${Ls(b,R)}）、调度管理、仓库与维护`};y(),D(),no(()=>{D(),e.onTimelineThemeChanged()}),u.querySelectorAll("[data-theme-pref]").forEach(b=>{b.onclick=()=>{let R=b.dataset.themePref,A=to(R);C(`已切换主题：${Ls(R,A)}`)}});let l=b=>{for(let R of[r,i,d,h,u,c])R!==b&&R.classList.add("hidden")},p=(b,R,A,_="auto")=>{let Z=b.classList.contains("hidden");if(l(b),!Z){b.classList.add("hidden");return}A&&A(),b.classList.remove("hidden"),oo(b,R,_)};g.onclick=b=>{b.stopPropagation(),p(r,g,()=>{let R=e.getBoardState();R&&os(r,R,e.repoSwitcherCallbacks)},"left")},m.onclick=b=>{b.stopPropagation(),p(i,m,()=>{e.onRenderFollowAgentPopover()},"right")},P.onclick=b=>{b.stopPropagation();let R=e.getBoardState();if(!Ye(R)){e.onOpenRepoManager(R,"repos");return}p(d,P,()=>{let A=e.getBoardState();A&&As(d,A,e.popoverCallbacks)},"right")},O.onclick=b=>{b.stopPropagation(),p(h,O,()=>{let R=e.getBoardState();R&&ss(h,R,e.popoverCallbacks)},"right")},x.onclick=b=>{b.stopPropagation(),p(u,x,void 0,"right")},T.onclick=b=>{b.stopPropagation(),p(c,T,void 0,"left")},window.addEventListener("resize",()=>l()),document.addEventListener("click",b=>{let R=b.target;!r.contains(R)&&!i.contains(R)&&!d.contains(R)&&!h.contains(R)&&!u.contains(R)&&!c.contains(R)&&l()});let{filterState:w}=e;B.onchange=()=>{w.timePreset=B.value,L.classList.toggle("hidden",w.timePreset!=="custom"),e.onRefreshAll(!1,!0)},W.onchange=()=>{w.customFrom=W.value,e.onRefreshAll(!1,!0)},v.onchange=()=>{w.customTo=v.value,e.onRefreshAll(!1,!0)},H.onchange=()=>{w.filterTerminalOnly=H.checked,e.onRefreshAll(!1,!0)},N.onchange=()=>{w.selectedTagId=N.value?Number(N.value):null,e.onRefreshAll(!1,!0)},z.onchange=()=>{w.includeChildTags=z.checked,e.onRefreshAll(!1,!0)},G.oninput=()=>{w.search=G.value,window.clearTimeout(s),s=window.setTimeout(()=>{e.onRefreshAll(!0,!0)},250)},M.onclick=()=>{w.timePreset="all",w.customFrom="",w.customTo="",w.filterTerminalOnly=!0,w.search="",w.selectedTagId=null,w.includeChildTags=!0,B.value="all",L.classList.add("hidden"),W.value="",v.value="",H.checked=!0,N.value="",z.checked=!0,G.value="",e.onRefreshAll(!1,!0)};function U(b){if(e.isUpdateReconnecting()){o.classList.add("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${pe("refresh",12)}<span>${a(e.getUpdateReconnectMessage()||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let se=o.querySelector("#alertOpenUpdateModalBtn");se&&(se.onclick=()=>e.onOpenUpdateModal());return}let R=e.getSystemLifecycleMode();if(R==="restarting"){o.classList.add("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${pe("refresh",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let se=o.querySelector("#alertOpenSystemModalBtn");se&&(se.onclick=()=>e.onOpenSystemModal());return}if(R==="stopped"){o.classList.remove("is-reconnecting"),o.classList.remove("hidden"),o.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${pe("power",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let se=o.querySelector("#alertOpenSystemModalBtn");se&&(se.onclick=()=>e.onOpenSystemModal());let fe=o.querySelector("#alertReconnectSystemBtn");fe&&(fe.onclick=()=>{e.onReconnectSystem()});return}o.classList.remove("is-reconnecting");let A=e.getBoardState();if(!A||!Ye(A)){o.classList.add("hidden"),o.innerHTML="";return}let{snapshot:_}=A,Z=[];!!(_.queuesPaused||A.mergeQueue?.queuesPaused||A.testQueue?.queuesPaused)&&!_.hibernateActive&&Z.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${pe("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),_.mergeLockTaskId&&Z.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${_.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${pe("lock",12)}<span>合并独占中 #${_.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let se of b)Z.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${se.lastTaskId||0}" title="${a(se.overlapWarningMessage||"")}">
          ${pe("alert",12)}<span>定时「${a(se.name)}」阻塞（跳 ${se.skippedCount} 次）</span>
        </button>
      `);let Y=_.staleSessionTaskIds||[];if(Y.length>0&&Z.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${Y[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${pe("alert",12)}<span>${Y.length} 个会话空闲疑卡住（#${Y.slice(0,3).join(", #")}${Y.length>3?"…":""}）</span>
        </button>
      `),Z.length===0){o.classList.add("hidden"),o.innerHTML="";return}o.classList.remove("hidden"),o.innerHTML=`
      <div class="alert-strip-items">${Z.join("")}</div>
      ${b.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let ne=o.querySelector("#alertResumeQueuesBtn");ne&&(ne.onclick=()=>{e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),o.querySelectorAll("[data-alert-unlock-lock]").forEach(se=>{se.onclick=()=>{let fe=Number(se.dataset.alertUnlockLock);(async()=>await De(`确定手动解除工单 #${fe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),o.querySelectorAll("[data-alert-schedule-task]").forEach(se=>{se.onclick=()=>{let fe=Number(se.dataset.alertScheduleTask);if(fe>0)e.onOpenDetail(fe);else{let me=e.getBoardState();me&&e.onOpenScheduleModal(me)}}}),o.querySelectorAll("[data-alert-jump-task]").forEach(se=>{se.onclick=()=>{e.onOpenDetail(Number(se.dataset.alertJumpTask))}});let J=o.querySelector("#alertOpenScheduleBtn");J&&(J.onclick=()=>{let se=e.getBoardState();se&&e.onOpenScheduleModal(se)})}function j(){let b=e.getBoardState();if(!b)return;let R=e.getActiveView(),A=b.repositories||[],_=document.getElementById("menuRepoMgrMeta");_&&(_.textContent=A.length>0?`${A.length} 仓库`:"未添加");let Z=document.getElementById("menuPerfPlanMeta");if(Z){let Me=b.performancePlan;Me?Me.enabled?Me.nextTrigger?Z.textContent=`下次 ${Me.nextTrigger.displayText}`:Z.textContent=(Me.presets||[]).length>0?`${Me.presets.length} 预设`:"":Z.textContent="已停用":Z.textContent=""}if(!Ye(b)){g.textContent=A.length>0?`选择仓库 (${A.length}) ▾`:"+ 添加 / 新建仓库 ▾",f.classList.remove("hidden"),F.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",R==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",R==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",R==="workflows"),e.isUpdateReconnecting()||e.getSystemLifecycleMode()!=="normal"?U([]):o.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let Me=(b.adapters||[]).filter(nt=>nt.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${Me}/${(b.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",P.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),I.textContent="已归档 (0)",I.classList.add("hidden"),e.onRenderHibernateControlsAndBanner(),h.classList.contains("hidden")||ss(h,b,e.popoverCallbacks),r.classList.contains("hidden")||os(r,b,e.repoSwitcherCallbacks);return}f.classList.remove("hidden"),F.classList.toggle("hidden",R==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:V,testQueue:Y,mergeQueue:ne}=b;g.textContent=`${V.repositoryName} · ${V.baseBranch} ▾`;let J=Math.max(1,V.totalLogicalProcessors??16),se=V.testMaxCpuCores??0,fe=se>0&&se<J?`${se}核`:"满核",me=document.getElementById("slotLiveDot");me.className=V.dispatchPaused?"live-dot is-warn":V.activeSlotCount>0?"live-dot is-run":"live-dot";let X=b.performancePlan?.currentMaxCpuPerformancePercent,te=X!=null&&X<100?` · CPU ${X}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${V.activeSlotCount}/${V.maxConcurrency} · ${fe}${te}`;let K=b.performancePlan?.recentEvents?.[0];n?K&&K.eventId!==t&&(t=K.eventId,K.triggerSource==="schedule"&&C(`性能计划已自动触发「${K.presetName}」：${K.summary}`)):(n=!0,t=K?.eventId||null);let oe=ne?.active,ae=ne?.queued?.length??0,ce=Y?.running||[],re=Y?.queued?.length??0,he=document.getElementById("queueLiveDot"),$e=document.getElementById("queuePillText");P.classList.remove("is-active","is-test-running","is-warn");let we=!!(V.queuesPaused||ne?.queuesPaused||Y?.queuesPaused);if(oe){P.classList.add("is-active"),he.className="live-dot is-merge";let Me=ae+re;$e.textContent=`合入 #${oe.taskId} ${oe.stageLabel}${Me>0?` (+${Me})`:""}`}else if(ce.length>0){P.classList.add("is-test-running"),he.className="live-dot is-test";let Me=ce[0],nt=(Me.totalStepCount||0)>0?` ${Math.min(Me.currentStepIndex||(Me.completedStepCount||0)+1,Me.totalStepCount)}/${Me.totalStepCount}`:"",it=Me.estimatedRemainingMs?` ~${ze(Me.estimatedRemainingMs)}`:"",vt=Math.max(0,ce.length-1)+re+ae;$e.textContent=`测试 #${Me.taskId}${nt}${it}${vt>0?` (+${vt})`:""}`}else if(we&&!V.hibernateActive){P.classList.add("is-warn"),he.className="live-dot is-warn";let Me=ae+re;$e.textContent=Me>0?`队列已暂停 (${Me})`:"队列已暂停"}else ae>0||re>0?(P.classList.add("is-warn"),he.className="live-dot is-warn",$e.textContent=`队列等待 ${ae+re}`):(he.className="live-dot",$e.textContent="验证空闲");e.onRenderHibernateControlsAndBanner();let ge=V.scheduledTasks||[],ke=ge.filter(Me=>Me.hasOverlapWarning),Se=ge.filter(Me=>Me.enabled).length;document.getElementById("menuScheduleMeta").textContent=ke.length>0?`⚠ ${ke.length} 告警`:Se>0?`${Se} 启用`:"";let q=document.getElementById("toolsAlertBadge");ke.length>0?(q.textContent=String(ke.length),q.classList.remove("hidden")):q.classList.add("hidden");let ee=V.archivedTaskCount??0;I.textContent=`已归档 (${ee})`,I.classList.toggle("hidden",R!=="board");let de=$t(V.tags||[]),Ee=w.selectedTagId!==null?String(w.selectedTagId):"";N.innerHTML=['<option value="">全部标签</option>',...de.map(Me=>`<option value="${Me.tag.id}">${"　".repeat(Me.depth)}${a(Me.tag.name)}</option>`)].join(""),N.value=Ee;let ve=0;w.timePreset!=="all"&&ve++,w.filterTerminalOnly||ve++,w.includeChildTags||ve++,$.textContent=String(ve),$.classList.toggle("hidden",ve===0);let xe=ve>0||!!w.search.trim()||w.selectedTagId!==null;M.classList.toggle("hidden",!xe);let Ae=Array.isArray(V.tasks)?V.tasks:[],je=V.activeTotalTaskCount??Ae.filter(Me=>!Me.isArchived).length,Oe=Ae.filter(Me=>!Me.isArchived).length;k.textContent=Oe===je?`活跃 ${je} 条`:`显示 ${Oe} / ${je} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",R==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",R==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",R==="workflows"),U(ke),e.onRenderBatchActionBar(),d.classList.contains("hidden")||As(d,b,e.popoverCallbacks),h.classList.contains("hidden")||ss(h,b,e.popoverCallbacks),r.classList.contains("hidden")||os(r,b,e.repoSwitcherCallbacks)}return{closeAllPopovers:l,renderHeaderAndPopovers:j,renderSystemAlertBar:U,resetFilterInputs(){N.value="",G.value=""},hideCustomTimeWrap(){B.value="all",L.classList.add("hidden")},focusSearch(){G.focus(),G.select()}}}function mo(e,t){let n=null,s=null,o=null,r=!1,i=document.getElementById("hibernateBanner"),d=document.getElementById("hibernateBtn"),h=document.getElementById("pauseDispatchBtn"),u=document.getElementById("hibernateReportBody"),c=document.getElementById("closeHibernateReportBtn");function g(){return s||n?.lastSuspendReport||null}function m(){let S=t.getBoardState(),F=Ye(S)?S.snapshot:null,B=!!F?.hibernateActive,L=F?.userPausedTaskCount??0,W=!!n?.hibernateActive,v=n?.userPausedTaskCount??0,H=B||W,N=Math.max(L,v),z=H?g():null,G=H?n?.manualStopRequired!==void 0?n.manualStopRequired:z?.manualStopRequired||[]:[],k=H?n?.pendingMerges!==void 0?n.pendingMerges:z?.pendingMerges||[]:[],M=H&&z?z.errors||[]:[],$=n?n.activeMergeCount:F?.activeMergeTaskId?1:0,I=n?n.activeTestCount:S?.testQueue?.running?.length??0,y=n?n.runningTaskCount:(F?.tasks||[]).filter(p=>!p.isArchived&&p.executionMode!=="ExternalSession"&&(p.status==="Running"||p.status==="Planning")).length,D=[];G.length>0&&D.push(`${G.length} 个会话需人工停止`),(k.length>0||$>0)&&D.push(`${Math.max(k.length,$)} 个原子合并进行中`),I>0&&D.push(`${I} 个测试仍在运行`),H&&y>0&&D.push(`${y} 个运行中工单未挂起`);let l=H&&D.length===0&&(n?n.safeToShutdown:!0);return{activeRepo:F,isHibernated:H,userPausedCount:N,report:z,manualStops:G,pendingMerges:k,errors:M,activeMerges:$,activeTests:I,runningTasks:y,unsafeReasons:D,safeToShutdown:l,hibernatedRepoCount:n?.hibernatedRepoCount??(B?1:0),totalRepoCount:n?.totalRepoCount??(S?.repositories?.length||(F?1:0))}}function f(){let S=m(),B=S.totalRepoCount>0||!!S.activeRepo||S.isHibernated||S.userPausedCount>0;if(d.classList.toggle("hidden",!B),d.disabled=o!==null,o==="suspend"?(d.innerHTML=`${pe("moon",12)}<span>休眠中…</span>`,d.className="btn btn-hibernate-active btn-sm"):o==="resume"?(d.innerHTML=`${pe("play",12)}<span>恢复中…</span>`,d.className="btn btn-hibernate-active btn-sm"):S.isHibernated||S.userPausedCount>0?(d.innerHTML=`${pe("play",12)}<span>恢复全部</span>`,d.className="btn btn-hibernate-active btn-sm",d.title=`一键恢复全部已休眠仓库与 ${S.userPausedCount} 个已挂起会话`):(d.innerHTML=`${pe("moon",12)}<span>休眠</span>`,d.className="btn btn-sm",d.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!S.activeRepo||S.activeRepo.hibernateActive?h.classList.add("hidden"):(h.classList.remove("hidden"),h.disabled=o!==null,h.innerHTML=S.activeRepo.dispatchPaused?`${pe("play",12)}<span>恢复派发</span>`:`${pe("pause",12)}<span>仅停派发</span>`,h.className=S.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",h.title=S.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(S.isHibernated||S.userPausedCount>0||S.manualStops.length>0||S.pendingMerges.length>0)){i.classList.add("hidden"),i.innerHTML="";return}let W=S.manualStops.length+S.pendingMerges.length+S.errors.length;i.classList.remove("hidden"),i.classList.toggle("is-unsafe",S.isHibernated&&!S.safeToShutdown);let v=S.totalRepoCount>1?`（${S.hibernatedRepoCount}/${S.totalRepoCount} 仓库已冻结）`:"",H=S.isHibernated?S.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${a(S.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',N=S.isHibernated?`💤 全局休眠中${v}`:"💤 存在待续跑的休眠会话";i.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${a(N)}</span>
        <span>已挂起 <strong>${S.userPausedCount}</strong> 个会话</span>
        ${H}
      </div>
      <div class="hibernate-banner-actions">
        ${W>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${W})</button>`:S.report||n?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${o!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let z=i.querySelector("#hibernateBannerDetailBtn");z&&(z.onclick=()=>O());let G=i.querySelector("#hibernateBannerRefreshBtn");G&&(G.onclick=()=>{x(!1)});let k=i.querySelector("#hibernateBannerResumeBtn");k&&(k.onclick=()=>{E()})}function P(){let S=m(),F=S.report,B=n,L=document.getElementById("hibernateReportSub");L&&(L.textContent=S.isHibernated?S.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let W=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${B?`${B.hibernatedRepoCount}/${B.totalRepoCount}`:F?.pausedRepoCount??S.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${S.userPausedCount}</span>
          ${F?`<span class="tag">已中止测试：${F.cancelledTestRunCount}</span>`:""}
          ${F?`<span class="tag">已排空合并：${F.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${S.safeToShutdown?"is-safe":"is-unsafe"}">
          ${S.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,v=S.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${S.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${S.manualStops.map(y=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${y.taskId} ${a(y.title)}</strong> <span class="tag">${a(y.adapterName)}</span> <span class="tag">${a(y.repoName)}</span></div>
                <div class="mono text-muted" style="font-size:11px;margin-top:3px;word-break:break-all;">会话 ID：${a(y.sessionId)}</div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(y.reason)}</div>
              </div>
              <button type="button" class="btn btn-xs hib-copy-sid-btn" data-sid="${a(y.sessionId)}">复制会话 ID</button>
            </div>
          `).join("")}
        </div>
      `:"",H=S.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${S.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${S.pendingMerges.map(y=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${y.taskId} ${a(y.title||"合并中工单")}</strong> <span class="tag">${a(y.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(y.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",N=S.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${S.errors.length}）</div>
          ${S.errors.map(y=>`<div style="font-size:12px;margin-bottom:4px;">• ${a(y)}</div>`).join("")}
        </div>
      `:"",z=F?.suspendedTasks||[],G=z.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${z.length}）</div>
          ${z.map(y=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div>
                  <strong>#${y.taskId} ${a(y.title)}</strong>
                  <span class="tag">${a(y.adapterName)}</span>
                  <span class="tag">${a(y.vcsKind)}</span>
                  ${y.manualStopRequired?'<span class="tag tag-warn">待人工停止</span>':y.sessionInterrupted?'<span class="tag tag-ok">已中断推理</span>':'<span class="tag tag-paused">已休眠</span>'}
                </div>
                ${y.note?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(y.note)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      `:"",k=!v&&!H&&!N&&!G?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";u.innerHTML=`
      ${W}
      ${v}
      ${H}
      ${N}
      ${G}
      ${k}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${S.isHibernated||S.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${o!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,u.querySelectorAll(".hib-copy-sid-btn").forEach(y=>{y.onclick=()=>{let D=y.dataset.sid||"";D&&Je(D,"已复制会话 ID")}});let M=u.querySelector("#hibModalRefreshBtn");M&&(M.onclick=()=>{x(!1).then(()=>P())});let $=u.querySelector("#hibModalResumeBtn");$&&($.onclick=()=>{Be("hibernateReportModal"),E()});let I=u.querySelector("#hibModalCloseBtn");I&&(I.onclick=()=>Be("hibernateReportModal"))}function O(){P(),Le("hibernateReportModal")}Re({id:"hibernateReportModal",onClose:()=>Be("hibernateReportModal")}),c.onclick=()=>Be("hibernateReportModal");async function x(S=!0){if(r)return n;r=!0;try{let F=await e.getHibernateStatus({scope:"all"});if(n=F,s=F.hibernateActive?F.lastSuspendReport??null:null,f(),!S){let B=m();C(F.hibernateActive?B.safeToShutdown?`休眠状态已刷新：已挂起 ${F.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${B.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return F}catch(F){return S||C(`查询休眠状态失败：${F.message}`,{isError:!0}),null}finally{r=!1}}async function T(){if(!(o||!await De("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){o="suspend",f();try{let F=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(s=F,await Promise.all([x(!0),t.onRefreshAll(!1,!0)]),(F.manualStopRequired?.length??0)>0||(F.pendingMerges?.length??0)>0||(F.errors?.length??0)>0||!F.safeToShutdown)C(`已休眠 ${F.suspendedTaskCount} 个会话，存在 ${(F.manualStopRequired?.length??0)+(F.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),O();else{let L=F.cancelledTestRunCount>0?`、中止 ${F.cancelledTestRunCount} 个测试`:"",W=F.drainedMergeCount>0?`、排空 ${F.drainedMergeCount} 个合并`:"";C(`💤 已全局休眠：挂起 ${F.suspendedTaskCount} 个会话${L}${W}，当前可安全关机`,{durationMs:5e3})}}catch(F){C(`全局休眠失败：${F.message}`,{isError:!0})}finally{o=null,f()}}}async function E(){if(!o){o="resume",f();try{let S=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});s=null,await Promise.all([x(!0),t.onRefreshAll(!1,!0)]);let F=[];S.resumedInPlaceCount>0&&F.push(`原地续跑 ${S.resumedInPlaceCount}`),S.resumedFreshSessionCount>0&&F.push(`新会话续跑 ${S.resumedFreshSessionCount}`),S.deferredByConcurrencyCount>0&&F.push(`并发延后 ${S.deferredByConcurrencyCount}`);let B=F.length>0?`（${F.join("、")}）`:"";S.errors?.length>0?C(`已恢复 ${S.resumedRepoCount} 个仓库${B}，但有 ${S.errors.length} 项错误：${S.errors[0]}`,{isError:!0,durationMs:6e3}):C(`▶ 已恢复 ${S.resumedRepoCount} 个仓库${B}`,{durationMs:4500})}catch(S){C(`恢复休眠失败：${S.message}`,{isError:!0})}finally{o=null,f()}}}return d.onclick=()=>{let S=m();S.isHibernated||S.userPausedCount>0?E():T()},h.onclick=()=>{let S=t.getBoardState();if(!Ye(S))return;let F=!S.snapshot.dispatchPaused;t.onToggleDispatchPaused(F).then(()=>{C(F?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(B=>{C(`更新派发状态失败：${B.message}`)})},{renderControlsAndBanner:f,syncStatus:x,isTrackingActive:()=>!!n?.hibernateActive||(n?.userPausedTaskCount??0)>0}}var fo=null;function go(){fo===null&&(fo=window.setInterval(Yt,1e3))}function Yt(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let o=Math.max(0,(e-s)/1e3),r=t.dataset.livePrefix||"",i=t.dataset.liveSuffix||"",d=Number(t.dataset.liveEstMs||0);if(d>0){let h=d/1e3,u=Math.max(0,h-o);o>h*1.5?(t.classList.add("is-overtime"),t.textContent=`${r}${Ge(o)} · 高于平时(~${Ge(h)})${i}`):u>=2?(t.classList.remove("is-overtime"),t.textContent=`${r}${Ge(o)} · 约剩 ${Ge(u)}${i}`):(t.classList.remove("is-overtime"),t.textContent=`${r}${Ge(o)} · 即将完成${i}`)}else t.textContent=`${r}${Ge(o)}${i}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),o=Number(t.dataset.liveBarBasePct||0),r=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||r<=0)return;let i=new Date(n).getTime();if(!Number.isFinite(i))return;let d=Math.min(.95,Math.max(.08,(e-i)/s)),h=Math.min(97,Math.max(4,Math.round(o+r*d)));t.style.width=`${h}%`})}function ho(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),o=document.getElementById("logLivePanel"),r=document.getElementById("logFilesPanel"),i=document.getElementById("logLevelSelect"),d=document.getElementById("logTaskIdInput"),h=document.getElementById("logSearchInput"),u=document.getElementById("logAutoRefreshCb"),c=document.getElementById("logRefreshLiveBtn"),g=document.getElementById("logLiveMeta"),m=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),P=document.getElementById("logFileSelect"),O=document.getElementById("logTailLinesSelect"),x=document.getElementById("logRefreshFileBtn"),T=document.getElementById("logCopyPathBtn"),E=document.getElementById("logFileMeta"),S=document.getElementById("logFileContent"),F=document.getElementById("closeLogViewerBtn"),B="live",L=null,W=[],v="",H=()=>{L!==null&&(window.clearInterval(L),L=null)},N=()=>{H(),!t.classList.contains("hidden")&&B==="live"&&u.checked&&(L=window.setInterval(()=>{k()},3e3))},z=l=>{B=l,n.classList.toggle("active",l==="live"),s.classList.toggle("active",l==="files"),o.classList.toggle("hidden",l!=="live"),r.classList.toggle("hidden",l!=="files"),N()},G=l=>{if(l.length===0){m.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let p=[...l].reverse();m.innerHTML=p.map(w=>{let U=(w.level||"Information").toLowerCase(),j=U==="error"||U==="critical"?"log-lvl-err":U==="warning"?"log-lvl-warn":U==="debug"||U==="trace"?"log-lvl-dbg":"log-lvl-inf",b=(w.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${j}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(He(w.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(w.level)}</span>
            <span class="mono text-muted" title="${a(w.category)}">${a(b)}</span>
            ${w.taskId?`<span class="tag tag-parent">#${w.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(w.message)}</div>
          ${w.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${a(w.exception)}</pre></details>`:""}
        </div>
      `}).join("")},k=async()=>{try{let l=d.value.trim().replace(/^#/,""),p=l&&/^\d+$/.test(l)?Number(l):void 0,w=await e.queryLogs({level:i.value||void 0,search:h.value.trim()||void 0,taskId:p,limit:300});g.textContent=`共 ${w.count} 条 · 服务端日志目录：${w.logsDirectory}`,G(w.entries||[])}catch(l){g.textContent=`读取日志失败：${l.message}`}},M=async(l,p)=>{try{let w=f.value||"all",U=await e.listLogFiles(w);if(W=U.files||[],W.length===0){P.innerHTML='<option value="">（暂无日志文件）</option>',E.textContent=`服务端目录：${U.logsDirectory} · 测试日志目录：${U.testLogsDirectory}`,S.textContent="暂无可查看的日志文件。";return}if(P.innerHTML=W.map(j=>{let b=(j.sizeBytes/1024).toFixed(1),R=j.kind==="test"?"[测试]":"[服务]",A=`${j.kind}::${j.fileName}`;return`<option value="${a(A)}">${a(R)} ${a(j.fileName)} (${b} KB)</option>`}).join(""),l&&p){let j=`${l}::${p}`,b=W.find(R=>`${R.kind}::${R.fileName}`.toLowerCase()===j.toLowerCase());b&&(P.value=`${b.kind}::${b.fileName}`)}await $()}catch(w){E.textContent=`加载日志文件列表失败：${w.message}`}},$=async()=>{let l=P.value;if(!l||!l.includes("::"))return;let[p,w]=l.split("::"),U=Number(O.value)||400;S.textContent="正在读取日志...";try{let j=await e.readLogFileTail(p==="test"?"test":"server",w,U);v=j.file.fullPath,E.textContent=`${j.file.fullPath} · 共 ${j.totalLines} 行${j.truncated?`（仅展示最后 ${U} 行）`:""}`,S.textContent=j.content||"（日志文件为空）",S.scrollTop=S.scrollHeight}catch(j){S.textContent=`读取日志文件失败：${j.message}`}},I=async l=>{d.value=l?String(l):"",Le("logViewerModal"),z("live"),await k()},y=async(l,p)=>{f.value=l,Le("logViewerModal"),z("files"),await M(l,p)},D=()=>{H(),Be("logViewerModal")};return Re({id:"logViewerModal",onClose:D}),n.onclick=()=>{z("live"),k()},s.onclick=()=>{z("files"),M()},i.onchange=()=>{k()},c.onclick=()=>{k()},u.onchange=N,h.addEventListener("keydown",l=>{l.key==="Enter"&&k()}),d.addEventListener("keydown",l=>{l.key==="Enter"&&k()}),f.onchange=()=>{M()},P.onchange=()=>{$()},O.onchange=()=>{$()},x.onclick=()=>{$()},T.onclick=()=>{v?Je(v,"已复制日志路径"):C("当前没有选中的日志文件")},F.onclick=D,{openLiveLogs:I,openLogFile:y,close:D}}function vo(e,t,n){let s=document.getElementById("maintModal"),o=document.getElementById("maintModelAdapter"),r=document.getElementById("maintRefreshModelsBtn"),i=document.getElementById("maintOpenTierConfigBtn"),d=document.getElementById("maintModelList"),h=document.getElementById("maintModelForm"),u=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),g=document.getElementById("maintModelDesc"),m=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),P=document.getElementById("cleanAllWorktreesBtn"),O=document.getElementById("cleanDeleteBranches"),x=null,T=[],E=()=>{if(!x)return;let B=o.value||Ze(x),L=x.adapters?.find(v=>v.name===B);if(r){let v=!!L?.capabilities?.supportsDynamicModelSync;r.classList.toggle("hidden",!v)}let W=x.modelsByAdapter?.[B]||[];d.innerHTML=W.length>0?W.map(v=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(v.displayName)}</strong>
              <span class="tag mono">${a(v.modelId)}</span>
              <span class="tag">${a(v.source)}</span>
              ${v.description?`<span class="task-id">${a(v.description)}</span>`:""}
            </div>
            ${v.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(v.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',d.querySelectorAll("[data-del-model]").forEach(v=>{v.onclick=()=>{let H=v.dataset.delModel;(async()=>{try{await e.deleteModel(B,H),C(`已移除自定义模型 ${H}`),await t()}catch(N){C(`删除失败：${N.message}`)}})()}})},S=()=>{if(T.length===0){m.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}m.innerHTML=T.map((B,L)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(B.worktreePath)}</div>
          <div class="task-id">${a(B.branchName||"(无分支)")} · ${a(B.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${L}">清理</button>
      </div>
    `).join(""),m.querySelectorAll("[data-clean-idx]").forEach(B=>{B.onclick=()=>{let L=T[Number(B.dataset.cleanIdx)];L&&(async()=>{try{let W=await e.cleanupOrphanWorktrees([L.worktreePath],O.checked);C(`已清理 ${W.cleaned} 个工作树`),await F()}catch(W){C(`清理失败：${W.message}`)}})()}})},F=async()=>{m.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let B=await e.listOrphanWorktrees();T=Array.isArray(B)?B:[],S()}catch(B){m.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${a(B.message)}</div>`}};return Re({id:"maintModal",onClose:()=>Be("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Be("maintModal"),o.onchange=E,r&&(r.onclick=()=>{let B=o.value||Ze(x);B&&(r.disabled=!0,r.textContent="刷新中...",(async()=>{try{let L=await e.refreshAdapterModels(B);C(`已刷新 ${B} 模型列表（${(L.models||[]).length} 个）`),await t()}catch(L){C(`刷新模型失败：${L.message}`)}finally{r.disabled=!1,r.textContent="刷新模型"}})())}),i&&n&&(i.onclick=()=>{Be("maintModal"),n()}),f.onclick=()=>{F()},P.onclick=()=>{(async()=>{try{let B=await e.cleanupOrphanWorktrees([],O.checked);C(`共清理 ${B.cleaned} 个残留工作树`),await F()}catch(B){C(`批量清理失败：${B.message}`)}})()},h.addEventListener("submit",B=>{B.preventDefault(),(async()=>{try{let L=o.value||Ze(x);await e.saveModel(L,u.value.trim(),c.value.trim(),g.value.trim()),h.reset(),C("模型选项已保存"),await t()}catch(L){C(`保存失败：${L.message}`)}})()}),{open(B){x=B;let L=Ze(B);o.innerHTML=(B.adapters||[]).map(W=>`<option value="${a(W.name)}" ${W.name===L?"selected":""}>${a(W.displayName||W.name)}</option>`).join(""),E(),Le("maintModal"),F()},refresh(B){x=B,s.classList.contains("hidden")||E()}}}var lr=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],At=null,gn=!1,Rt=null,hn=!1;function dr(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((i,d)=>i-d),s=n.join(",");if(s==="0,1,2,3,4,5,6")return"每天";if(s==="1,2,3,4,5")return"工作日 (周一至周五)";if(s==="0,6")return"周末 (周六、周日)";let o=[1,2,3,4,5,6,0],r={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return o.filter(i=>n.includes(i)).map(i=>r[i]).join("、")}function cr(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function ct(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let o=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",r=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";s&&(s.textContent=`当前最大 CPU 性能：${o} · ${r}`);let i=Array.isArray(e?.presets)?e.presets:[],d=Array.isArray(e?.rules)?e.rules:[],h=Array.isArray(e?.recentEvents)?e.recentEvents:[],u=At&&i.find(k=>k.id===At)||null,c=Rt&&d.find(k=>k.id===Rt)||null,g=i.length>0?i.map(k=>{let M=e.activePresetId===k.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${M?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(k.name)}</strong>
                ${M?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${k.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(k.description)}</div>`:""}
              <div class="card-meta">${cr(k)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(k.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(k.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(k.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',m=new Map(i.map(k=>[k.id,k])),f=d.length>0?d.map(k=>{let M=m.get(k.presetId),$=k.timeOfDay==="00:00"?"00:00 (午夜/24:00)":k.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${k.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a($)}</span>
                <span class="tag">${a(dr(k.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${a(M?M.name:k.presetId)}</strong>
                ${k.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(k.name||"")}${k.lastTriggeredAtUtc?` · 上次触发：${He(k.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a(k.id)}" data-next-enabled="${k.enabled?"0":"1"}">${k.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a(k.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a(k.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',P=h.length>0?h.slice(0,10).map(k=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${k.triggerSource==="schedule"?"tag-branch":""}">${k.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${a(k.presetName)}</strong>
            <span class="text-muted"> · ${a(k.summary)}</span>
            ${k.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${a(k.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${He(k.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',O=u?.dispatchPaused===!0?"pause":u?.dispatchPaused===!1?"resume":"keep",x=u?.suspendActiveSessions===!0?"suspend":u?.suspendActiveSessions===!1?"resume":"keep",T=gn?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${u?`编辑预设：${a(u.name)}`:"新增性能预设"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>预设名称 *</span>
          <input id="perfPresetName" type="text" value="${a(u?.name||"")}" placeholder="如：夜间静音 75% / 白天满负荷" required />
        </label>
        <label class="field">
          <span>派发工单动作</span>
          <select id="perfPresetDispatch">
            <option value="keep" ${O==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${O==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${O==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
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
        <input id="perfPresetDesc" type="text" value="${a(u?.description||"")}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  `:"",E=c?.daysOfWeek||[1,2,3,4,5],S=hn?`
    <form id="perfRuleForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${c?`编辑规则：${a(c.name||c.timeOfDay)}`:"新增定时规则"}</strong>
        <button type="button" id="perfCancelRuleFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>触发时间（本地时间，00:00 即午夜 24:00）*</span>
          <input id="perfRuleTime" type="time" value="${a(c?.timeOfDay||"20:00")}" required />
        </label>
        <label class="field">
          <span>应用预设 *</span>
          <select id="perfRulePreset" required>
            ${i.map(k=>`<option value="${a(k.id)}" ${c?.presetId===k.id?"selected":""}>${a(k.name)}</option>`).join("")}
          </select>
        </label>
      </div>
      <label class="field">
        <span>规则名称（可选，留空自动使用预设名）</span>
        <input id="perfRuleName" type="text" value="${a(c?.name||"")}" placeholder="如：工作日晚上停止派发" />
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
          ${lr.map(k=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${k.value}" ${E.includes(k.value)?"checked":""} />
              <span>${k.label}</span>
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
        <span class="tag">当前最大 CPU：${a(o)}</span>
        ${e.nextTrigger?`<span class="tag tag-branch">下次：${a(e.nextTrigger.displayText)} · ${a(e.nextTrigger.presetName)}</span>`:""}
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
      ${T}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${i.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${f}
      ${S}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${P}
    </div>
  `;let F=n.querySelector("#perfPlanGlobalEnabled");F&&(F.onchange=()=>{t.onSetEnabled(F.checked).then(k=>{t.onShowToast(k.enabled?"已启用自动性能计划":"已暂停自动性能计划"),ct(k,t)}).catch(k=>t.onShowToast(`切换失败：${k.message}`))});let B=n.querySelector("#perfApplyTemplateBtn");B&&(B.onclick=async()=>{try{let k=i.length>0||d.length>0,M=!1;if(k){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;M=!1}let $=await t.onApplyTemplate(M);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),ct($,t)}catch(k){t.onShowToast(`载入模板失败：${k.message}`)}});let L=n.querySelector("#perfAddPresetBtn");L&&(L.onclick=()=>{At=null,gn=!0,ct(e,t)});let W=n.querySelector("#perfCancelPresetFormBtn");W&&(W.onclick=()=>{At=null,gn=!1,ct(e,t)});let v=n.querySelector("#perfPresetForm");v&&(v.onsubmit=async k=>{k.preventDefault();let M=(n.querySelector("#perfPresetName")?.value||"").trim(),$=(n.querySelector("#perfPresetDesc")?.value||"").trim(),I=n.querySelector("#perfPresetDispatch")?.value||"keep",y=n.querySelector("#perfPresetSessions")?.value||"keep",D=(n.querySelector("#perfPresetCpu")?.value||"").trim(),l=(n.querySelector("#perfPresetCores")?.value||"").trim(),p=(n.querySelector("#perfPresetConc")?.value||"").trim(),w=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),U={id:At||"",name:M,description:$,dispatchPaused:I==="pause"?!0:I==="resume"?!1:null,suspendActiveSessions:y==="suspend"?!0:y==="resume"?!1:null,maxCpuPerformancePercent:D!==""?Number(D):null,testMaxCpuCores:l!==""?Number(l):null,maxConcurrency:p!==""?Number(p):null,maxConcurrentTestRuns:w!==""?Number(w):null};try{let j=await t.onSavePreset(U);At=null,gn=!1,t.onShowToast(`已保存性能预设「${M}」`),ct(j,t)}catch(j){t.onShowToast(`保存预设失败：${j.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(k=>{k.onclick=async()=>{let M=k.dataset.presetId||"";k.disabled=!0;try{let $=await t.onApplyPreset(M,!1);t.onShowToast($.record.succeeded?`已应用预设「${$.record.presetName}」：${$.record.summary}`:`预设「${$.record.presetName}」部分失败：${$.record.errorMessage||$.record.summary}`),ct($.snapshot,t)}catch($){t.onShowToast(`应用预设失败：${$.message}`)}finally{k.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(k=>{k.onclick=()=>{At=k.dataset.presetId||null,gn=!0,ct(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(k=>{k.onclick=async()=>{try{let M=k.dataset.presetId||"",$=i.find(D=>D.id===M);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${$?.name||M}」吗？`,"删除",!0))return;let y=await t.onDeletePreset(M);At===M&&(At=null,gn=!1),t.onShowToast("已删除性能预设"),ct(y,t)}catch(M){t.onShowToast(`删除失败：${M.message}`)}}});let H=n.querySelector("#perfAddRuleBtn");H&&(H.onclick=()=>{Rt=null,hn=!0,ct(e,t)});let N=n.querySelector("#perfCancelRuleFormBtn");N&&(N.onclick=()=>{Rt=null,hn=!1,ct(e,t)});let z=k=>{n.querySelectorAll(".perf-rule-day-cb").forEach(M=>{M.checked=k.includes(Number(M.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>z([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>z([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>z([0,6]));let G=n.querySelector("#perfRuleForm");G&&(G.onsubmit=async k=>{k.preventDefault();let M=(n.querySelector("#perfRuleTime")?.value||"").trim(),$=n.querySelector("#perfRulePreset")?.value||"",I=(n.querySelector("#perfRuleName")?.value||"").trim(),y=n.querySelector("#perfRuleNotify")?.checked??!0,D=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(l=>l.checked).map(l=>Number(l.value));try{let l=await t.onSaveRule({id:Rt||"",name:I,enabled:c?.enabled??!0,presetId:$,daysOfWeek:D,timeOfDay:M,notifyOnTrigger:y});Rt=null,hn=!1,t.onShowToast("已保存定时计划规则"),ct(l,t)}catch(l){t.onShowToast(`保存规则失败：${l.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(k=>{k.onclick=async()=>{let M=k.dataset.ruleId||"",$=k.dataset.nextEnabled==="1";try{let I=await t.onToggleRule(M,$);t.onShowToast($?"已启用定时规则":"已停用定时规则"),ct(I,t)}catch(I){t.onShowToast(`操作失败：${I.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(k=>{k.onclick=()=>{Rt=k.dataset.ruleId||null,hn=!0,ct(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(k=>{k.onclick=async()=>{let M=k.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let I=await t.onDeleteRule(M);Rt===M&&(Rt=null,hn=!1),t.onShowToast("已删除定时规则"),ct(I,t)}catch(I){t.onShowToast(`删除失败：${I.message}`)}}})}function yo(e,t,n,s){let o=document.getElementById("scheduleModal"),r=document.getElementById("scheduleList"),i=document.getElementById("scheduleForm"),d=document.getElementById("scheduleFormTitle"),h=document.getElementById("schName"),u=document.getElementById("schKind"),c=document.getElementById("schIntervalWrap"),g=document.getElementById("schCronWrap"),m=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),P=document.getElementById("schCronPreset"),O=document.getElementById("schPrecheckCommand"),x=document.getElementById("schPrecheckTimeout"),T=document.getElementById("schTitleTemplate"),E=document.getElementById("schDesc"),S=document.getElementById("schPriority"),F=document.getElementById("schMode"),B=document.getElementById("schWorkflowWrap"),L=document.getElementById("schWorkflowId"),W=document.getElementById("schWorkflowMeta"),v=document.getElementById("schWorkflowInputsHost"),H=document.getElementById("schAutoMerge"),N=document.getElementById("schTierShortcutHost"),z=document.getElementById("schAdapter"),G=document.getElementById("schModelSelectorHost"),k=document.getElementById("schPreset"),M=document.getElementById("schTagPicker"),$=document.getElementById("schEnabled"),I=document.getElementById("schPublish"),y=null,D=null,l=new Set,p=null,w=[],U=[],j={},b=0,R=()=>{let X=u.value==="Cron";c.classList.toggle("hidden",X),g.classList.toggle("hidden",!X)},A=async(X,te=!0)=>{try{let K=F.value==="Workflow";if(B.classList.toggle("hidden",!K),!K){W.textContent="",v.classList.add("hidden"),v.innerHTML="";return}let oe=++b;j=te?{...j,...mt(v)}:{};let ae=X!==void 0?X||"":L.value;ae&&!Array.from(L.options).some(re=>re.value===ae)&&(L.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(ae)}">${a(ae)}</option>`,L.value=ae);try{w=await Et(e,y?.activeRepositoryId)}catch{w=[]}if(oe!==b)return;L.innerHTML=It(w,ae),L.value=ae;let ce=w.find(re=>re.canonicalRef===ae);if(W.textContent=ce?[ce.description,ce.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ae){U=[],v.classList.add("hidden"),v.innerHTML="";return}v.classList.remove("hidden"),v.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{U=await Bt(e,ae)}catch{U=[]}if(oe!==b)return;v.innerHTML=Ft(U,j,!1,"sch")}catch{}},_=()=>{Nt(N,y,{adapterName:z.value,model:p?.getValue()||""},{onSelectTier:(X,te)=>{if(z.value==="auto")Z("auto",X);else if(te.isConfigured){let K=(y?.adapters||[]).find(oe=>oe.name.toLowerCase()===te.adapterName.toLowerCase());K&&(z.value=K.name),Z(z.value,te.model)}else Z(z.value,X),C(`${X.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);_()},onOpenTierConfig:s})},Z=(X,te)=>{if(!y)return;let K=X==="auto",oe=K?Ze(y):X,ae=y.modelsByAdapter?.[oe]||[],ce=te??(K?"flash":y.config.defaultModel||ae[0]?.modelId||"pro");p?p.setState({boardState:y,adapterName:X,value:ce,includeTierOptions:K}):p=pt(G,{transport:e,boardState:y,adapterName:X,value:ce,allowEmpty:!1,includeTierOptions:K,allowCustom:!0,onChange:()=>_()}),_()},V=(X,te,K)=>{if(!y)return;let oe=Ze(y),ae=y.adapters||[],ce=[`<option value="auto">自动（跟随用户档位 / 默认环境：${a(oe)}）</option>`,...ae.map(we=>`<option value="${a(we.name)}">${a(we.displayName||we.name)} (${we.isAvailable?"就绪":"未连"})</option>`)];X&&X!=="auto"&&!ae.some(we=>we.name===X)&&ce.push(`<option value="${a(X)}">${a(X)}</option>`),z.innerHTML=ce.join("");let re=X||oe;z.value=re,Z(re,te);let he=[...new Set(["default",...y.config?.verifyPresets||[],"skip"])];k.innerHTML=he.map(we=>`<option value="${a(we)}">${we==="default"?"默认验证":we==="skip"?"跳过验证":a(we)}</option>`).join(""),k.value=K||"default";let $e=$t(y.snapshot?.tags||[]);if($e.length===0){M.innerHTML='<div class="empty-col">暂无标签</div>';return}M.innerHTML=$e.map(({tag:we,depth:ge})=>`
      <label class="picker-row" style="padding-left:${ge*14+4}px;">
        <input type="checkbox" data-sch-tag="${we.id}" ${l.has(we.id)?"checked":""} />
        <span class="color-dot" style="background:${a(we.color)};"></span>
        <span class="picker-text">${a(we.name)}</span>
      </label>
    `).join(""),M.querySelectorAll("[data-sch-tag]").forEach(we=>{we.onchange=()=>{let ge=Number(we.dataset.schTag);we.checked?l.add(ge):l.delete(ge)}})},Y=()=>{D=null,l=new Set,d.textContent="新建定时任务",i.reset(),u.value="Interval",m.value="60",f.value="0 9 * * *",P.value="",O.value="",x.value="0",S.value="50",F.value="AutoImplement",L.innerHTML='<option value="">— 请选择工作流模板 —</option>',L.value="",U=[],j={},H.value=y?.config.autoMergeByDefault===!1?"false":"true",$.checked=!0,I.checked=!0,R(),A("",!1),V()},ne=X=>{if(D=X.id,l=new Set(X.tagIds||[]),d.textContent=`编辑定时任务 #${X.id}：${X.name}`,h.value=X.name,u.value=X.scheduleKind,m.value=String(X.intervalMinutes||60),f.value=X.cronExpression||"0 9 * * *",P.value="",O.value=X.precheckCommand||"",x.value=String(typeof X.precheckTimeoutSeconds=="number"&&X.precheckTimeoutSeconds>=0?X.precheckTimeoutSeconds:0),T.value=X.taskTitleTemplate,E.value=X.taskDescription||"",S.value=String(X.priority),!Array.from(F.options).some(K=>K.value===X.executionMode)&&X.executionMode){let K=document.createElement("option");K.value=X.executionMode,K.textContent=X.executionMode,K.hidden=!0,F.appendChild(K)}F.value=X.executionMode||"AutoImplement";let te=X.workflowId||"";L.innerHTML=te?`<option value="">— 请选择工作流模板 —</option><option value="${a(te)}">${a(te)}</option>`:'<option value="">— 请选择工作流模板 —</option>',L.value=te,H.value=X.autoMerge?"true":"false",$.checked=X.enabled,I.checked=X.publishImmediately,j=X.workflowInputs?{...X.workflowInputs}:{},R(),A(te,!0),V(X.adapterName,X.model,X.verifyPreset)},J=X=>{if(X.scheduleKind==="Cron")return`Cron: ${X.cronExpression||"-"}`;let te=X.intervalMinutes;return te%1440===0?`每 ${te/1440} 天`:te%60===0?`每 ${te/60} 小时`:`每 ${te} 分钟`},se=X=>{let te=!!(X.precheckCommand&&X.precheckCommand.trim()),K=X.lastPrecheckOutcome&&X.lastPrecheckOutcome!=="None";if(!te&&!K&&(X.healthySkipCount||0)<=0)return"";let oe=Tn(X.lastPrecheckOutcome),ae=X.precheckTimeoutSeconds>0?`${X.precheckTimeoutSeconds}s`:"不限时",ce=X.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${a(He(X.lastPrecheckAtUtc))}</span>`:"",re=te?`<div class="schedule-precheck-cmd" title="${a(X.precheckCommand)}">命令 (${ae})：${a(X.precheckCommand)}</div>`:"",he=X.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(X.lastPrecheckSummary)}">${a(X.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${oe.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${oe.tagClass}">${a(oe.label)}</span>
            <span class="tag">健康跳过 ${X.healthySkipCount||0} 次</span>
          </span>
          ${ce}
        </div>
        ${re}
        ${he}
      </div>
    `},fe=()=>{if(!y)return;let X=y.snapshot?.scheduledTasks||[];if(X.length===0){r.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}r.innerHTML=X.map(K=>{let oe=K.lastTaskStatus?tt[K.lastTaskStatus]||K.lastTaskStatus:"已移除",ae=!!(K.lastTaskId&&K.lastTaskStatus&&!["Done","Cancelled"].includes(K.lastTaskStatus)),ce=!!(K.precheckCommand&&K.precheckCommand.trim()),re=Tn(K.lastPrecheckOutcome),he=K.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${K.lastTaskId}">上次工单 #${K.lastTaskId} [${a(oe)}]</button>`:'<span class="task-id">尚未触发建单</span>',$e=se(K),we=K.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${a(K.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${K.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${K.lastTaskId}">查看阻塞工单 #${K.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${K.id}">消除警告</button>
            </div>
          </div>
        `:"",ge=ce||K.lastPrecheckOutcome&&K.lastPrecheckOutcome!=="None"?`<span class="tag ${re.tagClass}">${a(re.label)}</span>`:"",ke=ce||(K.healthySkipCount||0)>0?` · 健康跳过 ${K.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${K.hasOverlapWarning||K.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(K.name)}</strong>
              <span class="tag ${K.enabled?"tag-hash":""}">${K.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${a(J(K))}</span>
              ${K.executionMode==="Workflow"||K.workflowId?`<span class="tag tag-wf">WF:${a(Mt(K.workflowId)||"Workflow")}</span>`:""}
              ${ge}
              ${!ce&&ae?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${K.id} · 建单 ${K.triggerCount} 次${ke}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${a(K.taskTitleTemplate)} · ${a(K.model)} · P${K.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${K.enabled?a(He(K.nextRunAtUtc)):"已停用"}</strong>
            ${K.lastTriggeredAtUtc?` · 上次建单：${a(He(K.lastTriggeredAtUtc))}`:""}
          </div>
          ${$e}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${he}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${K.id}" data-next-enabled="${K.enabled?"false":"true"}">${K.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${K.id}">${ce?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${K.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${K.id}">删除</button>
            </div>
          </div>
          ${we}
        </div>
      `}).join("");let te=new Map(X.map(K=>[K.id,K]));r.querySelectorAll("[data-jump-sch-task]").forEach(K=>{K.onclick=()=>{Be("scheduleModal"),n(Number(K.dataset.jumpSchTask))}}),r.querySelectorAll("[data-toggle-sch]").forEach(K=>{K.onclick=()=>{let oe=Number(K.dataset.toggleSch),ae=K.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(oe,ae),C(ae?"定时任务已启用":"定时任务已停用"),await t()}catch(ce){C(`切换失败：${ce.message}`)}})()}}),r.querySelectorAll("[data-trigger-sch]").forEach(K=>{K.onclick=()=>{let oe=Number(K.dataset.triggerSch),ae=K.textContent||"立即触发";K.disabled=!0,K.textContent="执行中…",(async()=>{try{let ce=await e.triggerScheduleNow(oe);C(ce.message||(ce.created?"已触发创建工单":"检查完成")),await t()}catch(ce){C(`触发失败：${ce.message}`)}finally{K.disabled=!1,K.textContent=ae}})()}}),r.querySelectorAll("[data-clear-sch-warn]").forEach(K=>{K.onclick=()=>{let oe=Number(K.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(oe),C("警告标识已消除"),await t()}catch(ae){C(`消除失败：${ae.message}`)}})()}}),r.querySelectorAll("[data-edit-sch]").forEach(K=>{K.onclick=()=>{let oe=te.get(Number(K.dataset.editSch));oe&&ne(oe)}}),r.querySelectorAll("[data-del-sch]").forEach(K=>{K.onclick=()=>{let oe=Number(K.dataset.delSch);(async()=>{try{await e.deleteSchedule(oe),C("定时任务已删除"),D===oe&&Y(),await t()}catch(ae){C(`删除失败：${ae.message}`)}})()}})};u.onchange=R,F.onchange=()=>{A(void 0,!0)},L.onchange=()=>{j={},A(L.value,!1)},z.onchange=()=>{let X=z.value,te=p?.getValue()||"",K=X==="auto"?Ze(y):X,oe=y?.modelsByAdapter?.[K]||[],ae=X==="auto"||oe.some(ce=>ce.modelId.toLowerCase()===te.toLowerCase());Z(X,ae?te:oe[0]?.modelId||te)},P.onchange=()=>{P.value&&(f.value=P.value)};let me=()=>{p?.destroy(),p=null,Be("scheduleModal")};return Re({id:"scheduleModal",onClose:me}),document.getElementById("closeScheduleModalBtn").onclick=me,document.getElementById("resetScheduleFormBtn").onclick=()=>Y(),i.addEventListener("submit",X=>{X.preventDefault(),(async()=>{try{if(F.value==="Workflow"&&!L.value){C("选择工作流编排模式时请选择工作流模板");return}let te;if(F.value==="Workflow"&&L.value){let re={...j,...mt(v)};for(let he of U)if(he.required&&!(re[he.name]??"").trim()){C(`请填写工作流必填参数：${he.name}`);return}te=Ot(re)}let K=O.value.trim(),oe=Number(x.value),ae=Number.isFinite(oe)&&x.value.trim()!==""?Math.max(0,Math.round(oe)):0,ce={name:h.value.trim(),enabled:$.checked,scheduleKind:u.value,intervalMinutes:Number(m.value)||60,cronExpression:u.value==="Cron"?f.value.trim():null,taskTitleTemplate:T.value.trim(),taskDescription:E.value.trim(),priority:Number(S.value)||50,executionMode:F.value,workflowId:F.value==="Workflow"?L.value:null,clearWorkflowId:D!==null&&F.value!=="Workflow",...F.value==="Workflow"&&te?{workflowInputs:te}:{},clearWorkflowInputs:D!==null&&(F.value!=="Workflow"||!te),autoMerge:H.value==="true",adapterName:z.value,model:p?.getValue()||"pro",verifyPreset:k.value,tagIds:[...l],publishImmediately:I.checked,precheckCommand:K||null,clearPrecheckCommand:D!==null&&!K,precheckTimeoutSeconds:ae};D!==null?(await e.updateSchedule(D,ce),C("定时任务已更新")):(await e.createSchedule(ce),C("定时任务已创建")),Y(),await t()}catch(te){C(`保存定时任务失败：${te.message}`)}})()}),{open(X){y=X,Y(),fe(),Le("scheduleModal",{focusSelector:"#schName"})},refresh(X){y=X,o.classList.contains("hidden")||(p?.setState({boardState:X}),_(),fe())}}}function ur(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let s=n.defaultValue??"",o=n.required?' <span style="color:var(--err);">*</span>':"",r=n.description?`<span class="text-faint" style="font-size:11px;">${a(n.description)}</span>`:"";return`
      <label class="field">
        <span>${a(n.name)}${o} <code class="text-faint">(${a(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${a(n.name)}" value="${a(s)}" placeholder="${a(n.defaultValue??`输入 ${n.name}`)}" />
        ${r}
      </label>
    `}).join("")}</div>`}function bo(e,t={}){let n=document.getElementById("sessionLocalModal"),s=document.getElementById("closeSessionLocalModalBtn"),o=document.getElementById("wfLocalRefreshBtn"),r=document.getElementById("wfLocalActiveOnly"),i=document.getElementById("wfLocalToggleLaunchBtn"),d=document.getElementById("wfLocalLaunchWrap"),h=document.getElementById("wfLocalLaunchForm"),u=document.getElementById("wfLocalLaunchWfId"),c=document.getElementById("wfLocalLaunchMeta"),g=document.getElementById("wfLocalLaunchInputsHost"),m=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),P=document.getElementById("wfLocalDetailHost"),O=[],x=null,T=null,E=new Map,S=new Map,F=new Map,B=new Map,L=new Map,W=new Map,v=[],H=[],N=0,z=null,G="graph",k=()=>{z&&(z.destroy(),z=null)},M=(j,b)=>`${j}:${b?.run?.currentExecutionId||b?.run?.currentStepId||""}`,$=j=>{let b=`${j}:`;for(let R of[...E.keys()])(R===j||R.startsWith(b))&&E.delete(R);for(let R of[...S.keys()])(R===j||R.startsWith(b))&&S.delete(R)},I=j=>{let b=j.filter(A=>!A.isTerminal).length,R=j.filter(A=>A.waitingApproval||A.status==="WaitingApproval").length;t.onCountsChanged?.(b,R)},y=async j=>{let b=++N,R=j!==void 0?j:u.value;try{v=await Et(e,null)}catch{v=[]}if(b!==N)return;let A=v.filter(Z=>(!Z.kind||Z.kind==="Workflow")&&!Z.hasCommandVerify);u.innerHTML=It(A,R,"— 选择可轻量运行的工作流 —"),u.value=R;let _=A.find(Z=>Z.canonicalRef===R);if(c.textContent=_?.description||"",!R){H=[],g.innerHTML="",g.classList.add("hidden");return}g.classList.remove("hidden"),g.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{H=await Bt(e,R)}catch{H=[]}b===N&&(g.innerHTML=ur(H))},D=()=>{let j=r.checked?O.filter(b=>!b.isTerminal):O;if(j.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${r.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}f.innerHTML=j.map(b=>{let R=vs(b.status),A=x===b.runId,_=b.waitingApproval||b.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${A?"is-selected":""}${_?" is-approval-item":""}" data-local-run="${a(b.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(b.workflowName||Mt(b.workflowId))}</strong>
            <span class="tag ${R.cls}">${a(R.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(b.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${b.totalStepsExecuted}</span>
            ${b.currentStepId?`<span class="tag tag-plan">当前: ${a(b.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${a(He(b.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(b=>{b.onclick=()=>{let R=b.dataset.localRun;R&&p(R)}})},l=()=>{let j=document.getElementById("wfLocalApprovalNote");if(j&&x&&F.set(x,j.value),!T?.run){P.dataset.wfLocalSig!=="__empty__"&&(k(),P.dataset.wfLocalSig="__empty__",P.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:b,currentPrompt:R}=T,A=Array.isArray(T.executions)?T.executions:[],_=b.waitingApproval||b.status==="WaitingApproval",Z=M(b.runId,T),V=T.pendingApproval||E.get(Z)||null,Y=S.get(Z),ne=B.get(b.runId),J=L.get(b.runId),se=W.get(b.workflowId),fe=vs(b.status),me=T.maxTotalSteps||se?.preview?.maxTotalSteps||50,X=JSON.stringify({runId:b.runId,status:b.status,isTerminal:b.isTerminal,waitingApproval:_,currentStepId:b.currentStepId,currentExecutionId:b.currentExecutionId,totalStepsExecuted:b.totalStepsExecuted,maxSteps:me,lastError:b.lastError,outcomeSummary:b.outcomeSummary,execLen:A.length,lastExecStatus:A[A.length-1]?.status,lastExecEnded:A[A.length-1]?.endedAtUtc,loopDomains:b.loopDomainIterations,hasPreview:!!se?.preview?.nodes?.length,approvalStep:V?.stepId,approvalNonce:V?.approvalNonce||"",requireNoteOnReject:!!V?.requireNoteOnReject,approvalErr:Y,analyticsRounds:ne?.rounds?.length??-1,analyticsTokens:ne?`${ne.totalInputTokens}:${ne.totalOutputTokens}:${ne.totalCachedTokens}:${ne.totalEstimatedCostUsd}`:"",analyticsErr:J||"",promptStep:R?.stepId,promptText:R?.fullPrompt||R?.prompt||"",viewMode:G});if(P.dataset.wfLocalSig===X)return;k(),P.dataset.wfLocalSig=X;let te="";if(_){let ge=V?.approvalNonce||"",ke=V?.prompt||R?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Se=F.get(b.runId)||"";te=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${a(V?.stepId||b.currentStepId||"approval")})</span>
            ${V?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${a(ke)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${V?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${a(Se)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${ge?"审批凭证 (approvalNonce) 已就绪":Y?`获取审批凭证失败：${a(Y)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${ge?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${ge?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${ge?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let K=new Map(A.map(ge=>[ge.stepId,ge])),oe=se?.preview?.nodes?.length?se.preview.nodes.map(ge=>({id:ge.id,label:ge.label||ge.id,kind:ge.kind,parallelBranchIds:ge.parallelBranchIds})):A.reduce((ge,ke)=>(ke.stepId.includes("/")&&ge.some(Se=>Se.id===ke.stepId.split("/")[0])||ge.some(Se=>Se.id===ke.stepId)||ge.push({id:ke.stepId,label:ke.stepId,kind:ke.stepKind}),ge),[]),ae=oe.length>0?`<div class="wf-progress-strip">${oe.map((ge,ke)=>{let Se=K.get(ge.id),q=b.currentStepId===ge.id,ee=Se?.status||"Pending";q&&_?ee="WaitingApproval":q&&b.status==="WaitingVerify"&&(!Se||Se.status==="Pending"||Se.status==="Running")?ee="WaitingVerify":q&&b.status==="WaitingMerge"&&(!Se||Se.status==="Pending"||Se.status==="Running")?ee="WaitingMerge":q&&b.status==="Running"&&(!Se||Se.status==="Pending")&&(ee="Running");let de=St(ee),Ee=Se&&(Se.globalAttempt>1||Se.loopIteration>0)?`<span class="wf-step-iter">#${Se.globalAttempt}${Se.loopIteration>0?`/L${Se.loopIteration}`:""}</span>`:"",ve="";if(ge.kind.toLowerCase()==="parallel"){let xe=ge.parallelBranchIds?.length?ge.parallelBranchIds:[...new Set(A.filter(Ae=>Ae.stepId.startsWith(`${ge.id}/`)).map(Ae=>Ae.stepId))];xe.length>0&&(ve=`<span class="wf-step-iter">⑂${xe.filter(je=>{let Oe=K.get(je);return Oe&&(Oe.status==="Completed"||Oe.status==="Done"||Oe.status==="Skipped")}).length}/${xe.length}</span>`)}return`
            ${ke>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${de.cls}${q?" is-current":""}">
              <span>${de.icon}</span>
              <span class="wf-step-name">${a(ge.label)}</span>
              <span class="wf-step-kind">${a(ge.kind)}</span>
              ${ve}
              ${Ee}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',re=Object.entries(b.loopDomainIterations||{}).map(([ge,ke])=>`<span class="tag tag-wf">🔁 ${a(ge)}: ${ke}</span>`).join(" "),he=A.slice(-15).reverse().map(ge=>{let ke=St(ge.status),Se=ge.error||ge.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${ke.cls}">${ke.icon} ${a(ge.stepId)}</span>
          <span class="tag">${a(ge.stepKind)}</span>
          <span class="tag">${ge.loopIteration>0?`循环#${ge.loopIteration}`:`第${ge.globalAttempt}次`}</span>
          ${ge.verdict?`<span class="tag">结论:${a(ge.verdict)}</span>`:""}
          ${ge.nextStepId?`<span class="tag">→ ${a(ge.nextStepId)}</span>`:""}
          ${Se?`<div class="wf-exec-note">${a(Se)}</div>`:""}
        </div>
      `}).join(""),$e=!!se?.preview?.nodes?.length,we=$e&&G==="graph";if(P.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${a(b.workflowName||b.workflowId)}</strong>
            <span class="tag ${fe.cls}">${a(fe.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${a(b.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${a(b.workflowId)}</code> · 步数 ${b.totalStepsExecuted}/${me}
            ${b.storageDirPath?` · 存储: <code class="mono">${a(b.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${b.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${b.lastError?`<div class="banner banner-err">${a(b.lastError)}</div>`:""}
      ${b.outcomeSummary?`<div class="banner banner-info">${a(b.outcomeSummary)}</div>`:""}
      ${te}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${re||'<span class="text-faint">无循环迭代</span>'}</div>
            ${$e?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${we?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${we?'<div id="wfLocalGraphHost"></div>':ae}
      </div>

      ${R&&!b.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${a(R.stepId||"")})</h3>
            ${R.effectiveSessionMode?`<span class="tag">${a(R.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${a(R.fullPrompt||R.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${A.length})</h3>
        </div>
        <div class="wf-exec-list">${he||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${Gn(ne,{loading:!ne&&!J,error:J,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:b.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{G=G==="graph"?"strip":"graph",delete P.dataset.wfLocalSig,l()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:b.runId,includeRounds:!0}).then(ge=>{B.set(b.runId,ge),L.delete(b.runId),x===b.runId&&(delete P.dataset.wfLocalSig,l())}).catch(ge=>{L.set(b.runId,ge.message),x===b.runId&&(delete P.dataset.wfLocalSig,l())})}),we&&se?.preview){let ge=document.getElementById("wfLocalGraphHost");ge&&(z=fn(ge,{mode:"runtime",direction:"LR",readOnly:!0}),z.render(Qt(se.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:b,executions:A,currentPrompt:R,isApprovalWait:_}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{Je(b.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{U(),t.onOpenLibrary?.(b.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await De(`确定取消轻量流程 ${b.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(b.runId,"用户在轻量流程面板取消运行"),C(`已取消 ${b.runId}`),await w(b.runId)}catch(ke){C(`取消失败：${ke.message}`)}})()}),_){let ge=document.getElementById("wfLocalApprovalNote");ge&&(ge.oninput=()=>F.set(b.runId,ge.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{$(b.runId),delete P.dataset.wfLocalSig,p(b.runId)});let ke=async Se=>{try{let q=T?.pendingApproval||E.get(M(b.runId,T)),ee=q?.approvalNonce;if(!ee){C("尚未获取到审批凭证 (approvalNonce)");return}let de=document.getElementById("wfLocalApprovalNote"),Ee=de?.value.trim()||void 0;if(!Se&&q?.requireNoteOnReject&&!Ee){C("该审批步骤要求驳回时必须填写原因说明"),de?.focus();return}await e.resolveWorkflowApproval(b.runId,{approved:Se,approvalNonce:ee,note:Ee}),F.delete(b.runId),$(b.runId),delete P.dataset.wfLocalSig,C(Se?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await w(b.runId)}catch(q){C(`审批失败：${q.message}`),$(b.runId),delete P.dataset.wfLocalSig,await p(b.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{ke(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{ke(!1)})}},p=async j=>{try{x=j,D();let b=await e.getWorkflowRun(j);if(x!==j)return;if(!b?.run)throw new Error("工作流运行详情数据不完整");T=b;let R=b.run.waitingApproval||b.run.status==="WaitingApproval",A=M(j,b);if(!R)$(j);else if(b.pendingApproval?.approvalNonce)E.set(A,b.pendingApproval),S.delete(A);else if(!E.get(A)?.approvalNonce)try{let _=await e.getWorkflowApproval(j);x===j&&(E.set(A,_),S.delete(A))}catch(_){S.set(A,_.message)}if(b.run.workflowId&&!W.has(b.run.workflowId))try{let _=await e.validateWorkflow(b.run.workflowId);W.set(b.run.workflowId,_)}catch{}try{let _=await e.getWorkflowAnalytics({runId:j,includeRounds:!0});x===j&&(B.set(j,_),L.delete(j))}catch(_){x===j&&L.set(j,_.message)}x===j&&l()}catch(b){k(),delete P.dataset.wfLocalSig,P.innerHTML=`<div class="banner banner-err">读取运行详情失败：${a(b.message)}</div>`}},w=async j=>{try{O=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],I(O),D();let R=j||(x&&O.some(A=>A.runId===x)?x:null)||O.find(A=>!A.isTerminal)?.runId||O[0]?.runId||null;R?await p(R):(x=null,T=null,l())}catch(b){f.innerHTML=`<div class="banner banner-err">${a(b.message)}</div>`}},U=()=>{k(),Be("sessionLocalModal")};return Re({id:"sessionLocalModal",onClose:U}),s.onclick=U,o.onclick=()=>{w()},r.onchange=D,i.onclick=()=>{let j=d.classList.contains("hidden");d.classList.toggle("hidden",!j),j&&y()},u.onchange=()=>{y(u.value)},h.addEventListener("submit",j=>{j.preventDefault(),(async()=>{let b=u.value;if(!b){C("请选择要启动的工作流模板");return}let R=mt(g);for(let A of H)if(A.required&&!(R[A.name]??"").trim()){C(`请填写必填参数：${A.name}`);return}m.disabled=!0,m.textContent="启动中…";try{let _=(await e.startSessionLocalWorkflow({workflowId:b,inputs:Object.keys(R).length>0?R:void 0})).run?.runId;d.classList.add("hidden"),C(_?`已启动轻量流程 ${_}`:"已启动轻量流程"),await w(_)}catch(A){C(`启动失败：${A.message}`)}finally{m.disabled=!1,m.textContent="启动 wfl_* 运行"}})()}),{async open(j){Le("sessionLocalModal");try{j?(d.classList.remove("hidden"),await y(j)):d.classList.add("hidden"),await w()}catch(b){C(`打开轻量流程面板失败：${b.message}`)}},async refreshBadge(){try{let j=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});I(Array.isArray(j?.runs)?j.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await w()}catch{}},resetCaches(){k(),W.clear(),E.clear(),S.clear(),F.clear(),B.clear(),L.clear(),x=null,T=null,O=[],delete P.dataset.wfLocalSig},close:U}}var pr=600,mr=18e4,Xt=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),fr=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function st(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function is(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function gr(e){return e==null||!Number.isFinite(e)||e<=0?"":`${is(e)}/s`}function hr(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=is(e.downloadedBytes),o=e.totalBytes?` / ${is(e.totalBytes)}`:"",r=gr(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${s}${o}${r?` (${r})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function wo(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),o=null,r=!1,i=!1,d=!1,h=!1,u=!1,c=null,g=!1,m=null,f=null,P=!1,O=null,x=null,T,E=!1,S=!1,F=(l,p)=>{if(!l)return!1;if(p!==null&&l.finishedAtUtc){let w=Date.parse(l.finishedAtUtc);if(Number.isFinite(w)&&w<p-5e3)return!1}return!0},B=()=>{Be("updateModal")};Re({id:"updateModal",onClose:B}),s.onclick=B;let L=(l,p)=>{P===l&&!p||(P=l,l&&O===null?O=Date.now():l||(O=null),t.onReconnectingChange(l,p))},W=()=>{T!==void 0&&(window.clearTimeout(T),T=void 0)},v=()=>{W(),T=window.setTimeout(()=>{z()},pr)},H=l=>{o=l,c=null,t.onStatusLoaded?.(l)},N=l=>{let p=f,w=F(l.lastResult,p)?l.lastResult:null,U=w?l:{...l,lastResult:null};if(W(),g=!1,m=null,f=null,x=null,L(!1),H(U),D(),w&&(w.rolledBack||!w.succeeded)){let b=w.message||(w.rolledBack?`更新失败并已自动回滚至 ${st(w.fromVersion)}`:`更新未成功（${st(w.fromVersion)} → ${st(w.toVersion)}）`);C(b,{isError:!0,durationMs:12e3});return}let j=st(w?.toVersion||U.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),C(`已热更新至 ${j}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(U),C(`已更新至 ${j}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function z(){if(!E){E=!0;try{let l=await e.getUpdateStatus();if(g&&m&&l.bootId&&l.bootId!==m){N(l);return}if(H(l),l.state==="Switching"){g=!0,m||(m=l.bootId),f===null&&(f=Date.now()),L(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),D(),v();return}if(Xt.has(l.state)){D(),v();return}W();let p=g;g=!1,m=null,f=null,L(!1),D(),p&&l.state==="Failed"&&l.errorMessage&&C(`更新失败：${l.errorMessage}`,{isError:!0})}catch{if(g||P||o?.state==="Switching"){if(P||L(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(O?Date.now()-O:0)>=mr){W(),g=!1,L(!1),x="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",D(),C(x,{isError:!0});return}D(),v()}else W()}finally{E=!1}}}function G(){W(),v()}async function k(){r=!0,c=null,kt("updateModal")&&D();try{let l=await e.getUpdateStatus();return H(l),Xt.has(l.state)&&(l.state!=="Checking"&&(g=!0,m||(m=l.bootId),f===null&&(f=Date.now())),l.state==="Switching"&&L(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),G()),l}catch(l){return c=l.message||"读取更新状态失败",null}finally{r=!1,kt("updateModal")&&D()}}async function M(){if(!(i||g||P)){i=!0,x=null,c=null,D();try{let l=await e.checkForUpdates();H(l),l.state==="Failed"&&l.errorMessage?C(`检查更新失败：${l.errorMessage}`,{isError:!0}):l.lastCheck&&(l.lastCheck.hasUpdate?C(`发现新版本 ${st(l.lastCheck.latestVersion)}`):C("当前已是最新版本"))}catch(l){let p=l.message||"检查更新失败";c=p,C(`检查更新失败：${p}`,{isError:!0})}finally{i=!1,D()}}}async function $(){if(!o||!o.lastCheck?.canApply||g||P)return;let l=o.activeMergeCount>0||o.activeTestCount>0;if(!(u&&l&&!await De(`当前仍有 ${o.activeMergeCount} 个在途合并与 ${o.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){m=o.bootId,g=!0,f=Date.now(),x=null,c=null,D();try{let p=await e.applyUpdate(u);if(H(p),p.bootId&&m&&p.bootId!==m){N(p);return}p.state==="Switching"&&L(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Xt.has(p.state)?(D(),G()):(g=!1,m=null,f=null,D(),p.state==="Failed"&&p.errorMessage&&C(`启动热更新失败：${p.errorMessage}`,{isError:!0}))}catch(p){let w=p.message||"触发更新失败";g=!1,m=null,f=null,c=w,D(),C(`触发更新失败：${w}`,{isError:!0})}}}async function I(){if(!d){d=!0,D();try{let l=await e.cancelUpdate();H(l),Xt.has(l.state)||(W(),g=!1,m=null,f=null,L(!1)),C("已请求取消更新")}catch(l){C(`取消更新失败：${l.message}`,{isError:!0})}finally{d=!1,D()}}}async function y(){if(!h){h=!0,D();try{let l=await e.dismissUpdateResult();H(l)}catch(l){C(`关闭更新结果提示失败：${l.message}`,{isError:!0})}finally{h=!1,D()}}}function D(){if(!kt("updateModal"))return;if(r&&!o){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!o){n.innerHTML=`
        <div class="banner banner-err">${a(c||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let re=n.querySelector("#updateRetryLoadBtn");re&&(re.onclick=()=>{k()});return}let l=o,p=l.installMode==="ReleaseBundle",w=p?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',U=Tt(l.currentCommit),j=i||P||Xt.has(l.state),b=P||Xt.has(l.state),R=!P&&fr.has(l.state),A=p?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${a(l.effectiveFeedUrl||l.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${j?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${a(l.gitBranch||"未知分支")}${l.gitUpstream?` → ${a(l.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,_="";if(l.lastResult){let re=l.lastResult,$e=re.rolledBack||!re.succeeded?"banner-err":"banner-ok",we=re.rolledBack?`上次更新失败，已自动回滚至 ${st(re.fromVersion)}`:re.succeeded?`已成功更新：${st(re.fromVersion)} → ${st(re.toVersion)}`:`上次更新未成功（${st(re.fromVersion)} → ${st(re.toVersion)}）`;_=`
        <div class="banner ${$e} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${a(we)}</strong></div>
            ${re.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${a(re.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${a(He(re.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${h?"disabled":""}>知道了</button>
        </div>
      `}let Z=x||c||(l.state==="Failed"?l.errorMessage:null),V=Z?`<div class="banner banner-err">${a(Z)}</div>`:"",Y="";if(b){let re=hr(l,P),he=re.percent!==null?`${Math.max(2,Math.min(100,re.percent))}%`:"100%",$e=P||l.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",we=P||l.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",ge=P||l.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${l.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";Y=`
        <div class="${we}">
          <div class="test-progress-head">
            <span><strong>${a(re.title)}</strong></span>
            <span class="test-progress-meta">${a(re.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${$e}" style="width:${he};"></span>
          </div>
          ${ge}
          ${R?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${d?"disabled":""}>${d?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let ne="",J=l.lastCheck;if(J&&!P&&l.state!=="Switching")if(!J.hasUpdate)ne=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${a(st(J.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${a(He(J.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let re=[];J.assetSizeBytes&&re.push(`<span class="tag">包体积 ${a(is(J.assetSizeBytes))}</span>`),J.latestCommit&&re.push(`<span class="tag mono">${a(Tt(J.latestCommit))}</span>`),!p&&J.behindCount>0&&re.push(`<span class="tag tag-hash">落后 ${J.behindCount} 提交</span>`),!p&&J.aheadCount>0&&re.push(`<span class="tag tag-warn">领先 ${J.aheadCount} 提交</span>`),!p&&J.dirtyFileCount>0&&re.push(`<span class="tag tag-warn">未提交改动 ${J.dirtyFileCount} 项</span>`),J.publishedAtUtc&&re.push(`<span class="text-muted" style="font-size:11px;">发布于 ${a(He(J.publishedAtUtc))}</span>`);let he=l.activeMergeCount>0||l.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${l.activeMergeCount}</strong> 个在途合并、<strong>${l.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",$e=J.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${a(J.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,we=J.canApply&&!b?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${u?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";ne=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${a(He(J.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${a(st(J.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${a(st(J.latestVersion))}</strong>
              ${re.join("")}
            </div>
            ${J.releaseNotes?`<pre class="update-notes-pre">${a(J.releaseNotes)}</pre>`:""}
            ${he}
            ${$e}
            ${we}
          </div>
        `}else!J&&!b&&(ne=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let se=!!(J?.hasUpdate&&J?.canApply&&!j),fe=!!J?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${a(st(l.currentVersion))}</span>
            ${U?`<span class="tag mono" title="${a(l.currentCommit)}">${a(U)}</span>`:""}
            ${w}
          </div>
          ${l.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${a(He(l.builtAtUtc))}</span>`:""}
        </div>
        ${l.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${a(l.installDirectory)}</div>`:""}
        ${A}
      </div>

      ${_}
      ${V}
      ${Y}
      ${ne}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${j?"disabled":""}>
          ${pe("refresh",13)}<span>${i?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${fe?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${se?"":"disabled"}>
              ${pe("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let me=n.querySelector("#updateEditFeedBtn");me&&(me.onclick=()=>{B(),t.onOpenUpdateFeedSettings()});let X=n.querySelector("#updateDismissResultBtn");X&&(X.onclick=()=>{y()});let te=n.querySelector("#updateCancelBtn");te&&(te.onclick=()=>{I()});let K=n.querySelector("#updateForceDuringMergeCb");K&&(K.onchange=()=>{u=K.checked});let oe=n.querySelector("#updateCheckBtn");oe&&(oe.onclick=()=>{M()});let ae=n.querySelector("#updateApplyBtn");ae&&(ae.onclick=()=>{$()});let ce=n.querySelector("#updateCloseFootBtn");ce&&(ce.onclick=B)}return{open(){Le("updateModal"),D(),k()},close:B,async loadInitialStatus(){try{let l=await e.getUpdateStatus();if(H(l),Xt.has(l.state)&&(l.state!=="Checking"&&(g=!0,m=l.bootId,f===null&&(f=Date.now())),l.state==="Switching"&&L(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),G()),!S&&l.lastResult){S=!0;let p=l.lastResult;p.rolledBack?C(`上次更新失败，已自动回滚至 ${st(p.fromVersion)}${p.message?`：${p.message}`:""}`,{isError:!0,durationMs:12e3}):p.succeeded?C(`已成功热更新至 ${st(p.toVersion)}`,{durationMs:6e3}):C(`上次更新未完成：${p.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return l}catch{return null}}}}var vr=600,ko=6e4;function yr(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let s=Math.floor(n/60);if(s<60)return`${s} 分钟`;let o=Math.floor(s/60),r=s%60;if(o<24)return r>0?`${o} 小时 ${r} 分钟`:`${o} 小时`;let i=Math.floor(o/24),d=o%24;return d>0?`${i} 天 ${d} 小时`:`${i} 天`}function $o(e,t){let n=document.getElementById("systemModalBody"),s=document.getElementById("closeSystemModalBtn"),o=null,r=!1,i=null,d=null,h="normal",u=null,c=null,g=null,m,f=!1,P=()=>{Be("systemModal")};Re({id:"systemModal",onClose:P}),s.onclick=P;let O=()=>{m!==void 0&&(window.clearTimeout(m),m=void 0)},x=(H,N)=>{h=H,t.onLifecycleModeChange(H,N)},T=()=>{O(),m=window.setTimeout(()=>{E()},vr)};async function E(){if(!(f||h!=="restarting")){f=!0;try{let H=await e.getSystemStatus();if(u&&H.bootId&&H.bootId!==u){O(),o=H,i=null,g=null,u=null,c=null,d=null,x("normal"),e.resumeAutoSync(),kt("systemModal")&&v(),C(`AgentBoard 已重启完成（PID ${H.pid}）`),await t.onRestartCompleted();return}if((c?Date.now()-c:0)>=ko){O(),g="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",x("normal"),kt("systemModal")&&v(),C(g,{isError:!0});return}T()}catch{if((c?Date.now()-c:0)>=ko){O(),g="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",x("normal"),kt("systemModal")&&v(),C(g,{isError:!0});return}T()}finally{f=!1}}}async function S(){if(h!=="restarting"){r=!0,i=null,kt("systemModal")&&v();try{o=await e.getSystemStatus(),i=null,g=null,h==="stopped"&&(x("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(H){i=H.message||"无法连接到 AgentBoard 服务"}finally{r=!1,kt("systemModal")&&v()}}}function F(H){if(!H)return"";let N=[];return H.runningTaskCount>0&&N.push(`${H.runningTaskCount} 个进行中工单`),H.activeMergeCount>0&&N.push(`${H.activeMergeCount} 个在途合并`),H.activeTestCount>0&&N.push(`${H.activeTestCount} 个在途测试`),N.join("、")}async function B(){if(d||h==="restarting")return;let H=F(o),N=H?`当前仍有 ${H}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await De(N,"重启 AgentBoard","确认重启",!1)){d="restart",i=null,g=null,u=o?.bootId||null,v();try{let G=await e.restartSystem();!u&&G.bootId&&(u=G.bootId),d=null,c=Date.now(),x("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),v(),T()}catch(G){d=null;let k=G.message||"发起重启失败";i=k,v(),C(`重启失败：${k}`,{isError:!0})}}}async function L(){if(d||h==="restarting")return;let H=F(o),N=H?`当前仍有 ${H}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await De(N,"关闭 AgentBoard","确认关闭",!0)){d="shutdown",i=null,g=null,v();try{await e.shutdownSystem(),d=null,O(),e.stopAutoSync(),x("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),v(),C("已发送关闭指令，AgentBoard 服务正在停止")}catch(G){d=null;let k=G.message||"发起关闭失败";i=k,v(),C(`关闭失败：${k}`,{isError:!0})}}}async function W(){if(!r){r=!0,i=null,v();try{let H=await e.getSystemStatus();o=H,x("normal"),e.resumeAutoSync(),C(`已重新连接到 AgentBoard（PID ${H.pid}）`),await t.onRestartCompleted()}catch(H){i=H.message||"服务尚未启动，暂时无法连接",C("AgentBoard 服务尚未运行",{isError:!0})}finally{r=!1,kt("systemModal")&&v()}}}function v(){let H=o,N=h==="restarting",z=h==="stopped",G=!!H?.isUpdating,k=N||z||G||d!==null,M=H?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${a(st(H.version))}</span>
              <span class="tag">${H.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${H.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${H.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${a(H.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${a(He(H.startedAtUtc))}">${a(yr(H.startedAtUtc))}</span>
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
      `:r?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",$="";if(N)$=`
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
      `;else if(z)$=`
        <div class="banner banner-warn system-stopped-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>AgentBoard 后台服务已关闭</strong></div>
            <div style="margin-top:3px;font-size:11.5px;line-height:1.45;">
              自动同步已暂停。如需恢复使用，请手动重新启动服务（或重新触发客户端自动启动）后点击右侧「重新连接」。
            </div>
          </div>
          <button type="button" id="systemReconnectBtn" class="btn btn-primary btn-xs" ${r?"disabled":""}>
            ${r?"连接中...":"重新连接"}
          </button>
        </div>
      `;else if(G)$=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let U=F(H);U&&($=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${a(U)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let I=g||i,y=I?`<div class="banner banner-err">${a(I)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${M}
        ${$}
        ${y}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${pe("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${k?"disabled":""}>
              ${pe("refresh",13)}<span>${d==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${pe("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${k?"disabled":""}>
              ${pe("power",13)}<span>${d==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${z?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${r||N?"disabled":""}>
              ${pe("refresh",12)}<span>${r?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let D=n.querySelector("#systemRestartBtn");D&&(D.onclick=()=>{B()});let l=n.querySelector("#systemShutdownBtn");l&&(l.onclick=()=>{L()});let p=n.querySelector("#systemRefreshBtn");p&&(p.onclick=()=>{S()});let w=n.querySelector("#systemReconnectBtn");w&&(w.onclick=()=>{W()})}return{open(){Le("systemModal"),v(),h!=="restarting"&&h!=="stopped"&&S()},reconnect(){return W()},getMode(){return h}}}var Zt=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function So(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],o=n[2],r=n[3];return`#${s}${s}${o}${o}${r}${r}`.toLowerCase()}return t}function xo(e,t={}){let n=So(t.initialColor||Zt[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${a(n)};"></span>
          <input type="color" class="color-native-input" value="${a(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${pe("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${a(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${Zt.map(h=>`
          <button type="button" class="color-preset-dot ${h.toLowerCase()===n?"is-active":""}" data-preset-color="${h}" style="background:${h};" title="${h}" aria-label="选择颜色 ${h}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),o=e.querySelector(".color-swatch-preview"),r=e.querySelector(".color-hex-input"),i=Array.from(e.querySelectorAll("[data-preset-color]")),d=(h,u)=>{n=So(h,n),s.value=n,r.value=n,o.style.background=n;for(let c of i)c.classList.toggle("is-active",(c.dataset.presetColor||"").toLowerCase()===n);u&&t.onChange?.(n)};s.addEventListener("input",()=>{d(s.value,!0)}),r.addEventListener("input",()=>{let h=r.value.trim();/^#[0-9a-fA-F]{6}$/.test(h)&&d(h,!0)}),r.addEventListener("blur",()=>{d(r.value,!0)});for(let h of i)h.onclick=()=>{d(h.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:h=>d(h,!1)}}function To(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),o=document.getElementById("tagForm"),r=document.getElementById("tagFormTitle"),i=document.getElementById("tagName"),d=document.getElementById("tagParent"),h=document.getElementById("tagColorPickerHost"),u=document.getElementById("tagDesc"),c=document.getElementById("tagDefaultModelHost"),g=document.getElementById("tagDefaultPreset"),m=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),P=document.getElementById("tagWorkflowMeta"),O=document.getElementById("tagWorkflowInputsHost"),x=document.getElementById("tagPromptHint"),T=document.getElementById("tagSortOrder"),E=document.getElementById("tagDeletePolicy"),S=xo(h,{initialColor:Zt[0]}),F=null,B=null,L=null,W=[],v=[],H={},N=0,z=async(y=!0,D)=>{try{let l=++N;H=y?{...H,...mt(O)}:{};let p=D!==void 0?D||"":f.value;p&&!Array.from(f.options).some(U=>U.value===p)&&(f.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${a(p)}">${a(p)}</option>`,f.value=p);try{W=await Et(e,F?.activeRepositoryId)}catch{W=[]}if(l!==N)return;f.innerHTML=It(W,p,"（不指定 / 继承父级或默认）"),f.value=p;let w=W.find(U=>U.canonicalRef===p);if(P.textContent=w?[w.description,w.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!p){v=[],O.classList.add("hidden"),O.innerHTML="";return}O.classList.remove("hidden"),O.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{v=await Bt(e,p)}catch{v=[]}if(l!==N)return;O.innerHTML=Ft(v,H,!1,"tag")}catch{}},G=(y,D="")=>{if(!F)return;let l=$t(F.snapshot?.tags||[]);d.innerHTML=['<option value="">（根级标签）</option>',...l.filter(U=>U.tag.id!==y).map(U=>`<option value="${U.tag.id}">${"　".repeat(U.depth)}${a(U.tag.name)}</option>`)].join("");let p=Ze(F);L?L.setState({boardState:F,adapterName:p,value:D,includeTierOptions:!0}):L=pt(c,{transport:e,boardState:F,adapterName:p,value:D,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let w=[...new Set(["default",...F.config?.verifyPresets||[],"skip"])];g.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...w.map(U=>`<option value="${a(U)}">${U==="default"?"默认验证":U==="skip"?"跳过验证":a(U)}</option>`)].join("")},k=(y=null)=>{B=null,r.textContent=y?`新建子标签（父标签 #${y}）`:"新建标签",o.reset(),S.setValue(Zt[0]),T.value="0",m.value="",H={},f.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',f.value="",G(null,""),d.value=y?String(y):"",z(!1,"")},M=y=>{B=y.id,r.textContent=`编辑标签 #${y.id}：${y.name}`,G(y.id,y.defaultModel||""),i.value=y.name,d.value=y.parentId?String(y.parentId):"",S.setValue(y.color||Zt[0]),u.value=y.description||"",g.value=y.defaultVerifyPreset||"",m.value=y.defaultRequireWalkthrough===!0?"true":y.defaultRequireWalkthrough===!1?"false":"",H=y.defaultWorkflowInputs?{...y.defaultWorkflowInputs}:{},x.value=y.promptHint||"",T.value=String(y.sortOrder||0),z(!0,y.defaultWorkflowId||"")},$=()=>{if(!F)return;let y=F.snapshot?.tags||[],D=$t(y);if(D.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}s.innerHTML=D.map(({tag:p,depth:w})=>`
      <div class="tag-tree-row" style="padding-left:${w*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(p.color)};"></span>
          <strong>${a(p.name)}</strong>
          ${p.defaultModel?`<span class="tag">${a(p.defaultModel)}</span>`:""}
          ${p.defaultVerifyPreset?`<span class="tag">${a(p.defaultVerifyPreset)}</span>`:""}
          ${p.defaultWorkflowId?`<span class="tag tag-wf">WF:${a(Mt(p.defaultWorkflowId))}</span>`:""}
          ${p.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':p.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${p.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${p.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${p.id}">删</button>
        </div>
      </div>
    `).join("");let l=new Map((F.snapshot?.tags||[]).map(p=>[p.id,p]));s.querySelectorAll("[data-add-child]").forEach(p=>{p.onclick=()=>k(Number(p.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(p=>{p.onclick=()=>{let w=l.get(Number(p.dataset.editTag));w&&M(w)}}),s.querySelectorAll("[data-del-tag]").forEach(p=>{p.onclick=()=>{let w=Number(p.dataset.delTag);(async()=>{try{await e.deleteTag(w,E.value),C("标签已移除"),B===w&&k(),await t()}catch(U){C(`删除失败：${U.message}`)}})()}})},I=()=>{L?.destroy(),L=null,Be("tagModal")};return Re({id:"tagModal",onClose:I}),document.getElementById("closeTagModalBtn").onclick=I,document.getElementById("resetTagFormBtn").onclick=()=>k(),f.onchange=()=>{H={},z(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let y=await e.seedDefaultTags();C(y.createdCount>0?`已补充导入 ${y.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(y){C(`导入默认标签失败：${y.message}`)}})()},o.addEventListener("submit",y=>{y.preventDefault(),(async()=>{try{let D=d.value?Number(d.value):null,l={name:i.value.trim(),color:S.getValue()||Zt[0],description:u.value.trim(),sortOrder:Number(T.value)||0},p=L?.getValue()||"",w=f.value?Ot({...H,...mt(O)}):void 0;B!==null?(D!==null?l.parentId=D:l.clearParentId=!0,p?l.defaultModel=p:l.clearDefaultModel=!0,g.value?l.defaultVerifyPreset=g.value:l.clearDefaultVerifyPreset=!0,m.value==="true"?l.defaultRequireWalkthrough=!0:m.value==="false"?l.defaultRequireWalkthrough=!1:l.clearDefaultRequireWalkthrough=!0,f.value?(l.defaultWorkflowId=f.value,w?l.defaultWorkflowInputs=w:l.clearDefaultWorkflowInputs=!0):(l.clearDefaultWorkflowId=!0,l.clearDefaultWorkflowInputs=!0),x.value.trim()?l.promptHint=x.value.trim():l.clearPromptHint=!0,await e.updateTag(B,l),C("标签已更新")):(D!==null&&(l.parentId=D),p&&(l.defaultModel=p),g.value&&(l.defaultVerifyPreset=g.value),m.value==="true"?l.defaultRequireWalkthrough=!0:m.value==="false"&&(l.defaultRequireWalkthrough=!1),f.value&&(l.defaultWorkflowId=f.value,w&&(l.defaultWorkflowInputs=w)),x.value.trim()&&(l.promptHint=x.value.trim()),await e.createTag(l),C("标签已创建")),k(),await t()}catch(D){C(`保存标签失败：${D.message}`)}})()}),{open(y){F=y,k(),$(),Le("tagModal",{focusSelector:"#tagName"})},refresh(y){F=y,n.classList.contains("hidden")||(L?.setState({boardState:y}),$())}}}function Mo(e,t,n){let s=document.getElementById("taskModal"),o=document.getElementById("taskModalTitle"),r=document.getElementById("taskForm"),i=document.getElementById("inTitle"),d=document.getElementById("inDesc"),h=document.getElementById("inPriority"),u=document.getElementById("inMode"),c=document.getElementById("taskAutoMergeWrap"),g=document.getElementById("taskManualNotice"),m=document.getElementById("taskAiConfigWrap"),f=document.getElementById("taskWalkthroughWrap"),P=document.getElementById("taskWorkflowLockNotice"),O=document.getElementById("taskWorkflowWrap"),x=document.getElementById("inWorkflowId"),T=document.getElementById("inWorkflowMeta"),E=document.getElementById("inWorkflowInputsHost"),S=document.getElementById("inAutoMerge"),F=document.getElementById("inParentTask"),B=document.getElementById("taskTierShortcutHost"),L=document.getElementById("inAdapter"),W=document.getElementById("inModelSelectorHost"),v=document.getElementById("inPreset"),H=document.getElementById("inRequireWalkthrough"),N=document.getElementById("publishFieldWrap"),z=document.getElementById("inPublish"),G=document.getElementById("tagPicker"),k=document.getElementById("depSearchInput"),M=document.getElementById("depShowDone"),$=document.getElementById("depSelectedChips"),I=document.getElementById("depPicker"),y=document.getElementById("submitTaskBtn"),D=document.getElementById("taskAddImgBtn"),l=document.getElementById("taskAddFileBtn"),p=document.getElementById("taskAttImageInput"),w=document.getElementById("taskAttFileInput"),U=document.getElementById("taskAttDropZone"),j=document.getElementById("taskAttEmptyHint"),b=document.getElementById("taskAttList"),R=null,A=null,_=new Set,Z=new Set,V=[],Y=new Set,ne=0,J=!1,se=!1,fe=!1,me=!1,X=!1,te=null,K=!0,oe="",ae=null,ce=[],re=[],he={},$e=0;H.onchange=()=>{fe=!0};let we=()=>!!A?.workflowRunId,ge=()=>!!(A&&(A.workflowRunId||!["Draft","Blocked","Queued"].includes(A.status))),ke=d.placeholder||"",Se=()=>{let ye=u.value==="Manual";g.classList.toggle("hidden",!ye),c.classList.toggle("hidden",ye),m.classList.toggle("hidden",ye),f.classList.toggle("hidden",ye),d.placeholder=ye?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:ke},q=async(ye=!0,ue)=>{try{let Te=u.value==="Workflow",Pe=we();if(P.classList.toggle("hidden",!Pe),u.disabled=ge(),x.disabled=Pe,Se(),O.classList.toggle("hidden",!Te),!Te){T.textContent="",E.classList.add("hidden"),E.innerHTML="";return}let _e=++$e;he=ye?{...he,...mt(E)}:{};let Ue=ue!==void 0?ue||"":x.value||A?.workflowId||"";Ue&&!Array.from(x.options).some(Ie=>Ie.value===Ue)&&(x.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(Ue)}">${a(Ue)}</option>`,x.value=Ue);try{ce=await Et(e,R?.activeRepositoryId)}catch{ce=[]}if(_e!==$e)return;x.innerHTML=It(ce,Ue),x.value=Ue;let be=ce.find(Ie=>Ie.canonicalRef===Ue);if(T.textContent=be?[be.description,be.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Ue?"":"请选择要执行的工作流模板",!Ue){re=[],E.classList.add("hidden"),E.innerHTML="";return}E.classList.remove("hidden"),E.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{re=await Bt(e,Ue)}catch{re=[]}if(_e!==$e)return;E.innerHTML=Ft(re,he,Pe,"task")}catch{}},ee=()=>{Nt(B,R,{adapterName:L.value,model:te||ae?.getValue()||""},{onSelectTier:(ue,Te)=>{if(J=!0,K=!1,te=ue,Te.isConfigured){if(R?.adapters?.some(Pe=>Pe.name.toLowerCase()===Te.adapterName.toLowerCase())){let Pe=R.adapters.find(_e=>_e.name.toLowerCase()===Te.adapterName.toLowerCase()).name;L.value=Pe}Ae(L.value,Te.model)}else Ae(L.value,ue),C(`${ue.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);ee()},onOpenTierConfig:n?()=>{n()}:void 0});let ye=B.querySelector(".tier-shortcut-bar");if(ye&&R){let ue=Ze(R),Te=R.config?.defaultModel||"pro",Pe=document.createElement("button");Pe.type="button",Pe.className=`btn btn-xs${K?" btn-primary":""}`,Pe.title=`跟随当前默认配置（${ue} / ${Te}），默认配置变更时未开始工单会自动同步`,Pe.textContent=K?"✓ 跟随默认":"跟随默认",Pe.onclick=()=>{J=!0,K=!0,te=null,L.value=ue,Ae(ue,Te)},ye.appendChild(Pe)}},de=()=>JSON.stringify({title:i.value,desc:d.value,priority:h.value,mode:u.value,workflowId:x.value,workflowInputs:u.value==="Workflow"?{...he,...mt(E)}:{},autoMerge:S.value,parent:F.value,adapter:L.value,model:ae?.getValue()||"",preset:v.value,walkthrough:H.checked,publish:z.checked,deps:[..._].sort((ye,ue)=>ye-ue),tags:[...Z].sort((ye,ue)=>ye-ue),attIds:V.map(ye=>ye.id)}),Ee=()=>s.classList.contains("hidden")?!1:ne>0||Y.size>0?!0:de()!==oe,ve=()=>{j.classList.toggle("hidden",V.length>0||ne>0);let ye=ne>0?`<span class="tag tag-wait">⏳ 正在上传 ${ne} 个附件...</span>`:"";b.innerHTML=Jn(V,e)+ye,dn(b,V,e,{onRemovePending:async ue=>{V=V.filter(Te=>Te.id!==ue.id),ve(),Y.has(ue.id)&&(Y.delete(ue.id),await e.deleteAttachment(ue.id).catch(()=>{}))}})},xe=async ye=>{if(ye.length!==0){ne+=ye.length,ve();try{let ue=await Bn(ye,e,{maxCount:50,currentCount:V.length});for(let Te of ue)V.push(Te),Y.add(Te.id);ue.length>0&&C(`已添加 ${ue.length} 个附件`)}catch(ue){C(`上传附件失败：${ue.message}`)}finally{ne=Math.max(0,ne-ye.length),ve()}}};D.onclick=()=>{p.value="",p.click()},l.onclick=()=>{w.value="",w.click()},p.onchange=()=>{let ye=p.files?Array.from(p.files):[];ye.length>0&&xe(ye)},w.onchange=()=>{let ye=w.files?Array.from(w.files):[];ye.length>0&&xe(ye)},qt(U,ye=>{xe(ye)}),qt(d,ye=>{xe(ye)}),d.addEventListener("paste",ye=>{let ue=ln(ye.clipboardData);ue.length>0&&(ye.preventDefault(),xe(ue))});let Ae=(ye,ue)=>{if(!R)return;let Te=R.modelsByAdapter?.[ye]||[],Pe=ue||Te[0]?.modelId||"";ae?ae.setState({boardState:R,adapterName:ye,value:Pe}):ae=pt(W,{transport:e,boardState:R,adapterName:ye,value:Pe,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{J=!0,K=!1,te=null,ee()}}),ee()},je=()=>{if(!R)return;let ye=$t(R.snapshot.tags||[]);if(ye.length===0){G.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}G.innerHTML=ye.map(({tag:ue,depth:Te})=>{let Pe=Z.has(ue.id)?"checked":"",_e=[ue.defaultModel?`模型:${ue.defaultModel}`:"",ue.defaultVerifyPreset?`验证:${ue.defaultVerifyPreset}`:"",ue.defaultWorkflowId?`工作流:${ue.defaultWorkflowId}`:"",ue.defaultRequireWalkthrough===!0?"需WT":ue.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Te*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${Pe} />
          <span class="color-dot" style="background:${a(ue.color)};"></span>
          <span>${a(ue.name)}</span>
          ${_e?`<span class="task-id">(${a(_e)})</span>`:""}
        </label>
      `}).join(""),G.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let Te=Number(ue.value);ue.checked?Z.add(Te):Z.delete(Te),!A&&R&&Oe(R.snapshot?.tags||[])}})},Oe=ye=>{let ue=new Map(ye.map(be=>[be.id,be])),Te=null,Pe=null,_e=null,Qe=null,Ue=null;for(let be of Z){let Ie=be,et=new Set;for(;Ie&&!et.has(Ie);){et.add(Ie);let qe=ue.get(Ie);if(!qe)break;!Te&&qe.defaultModel&&(Te=qe.defaultModel),!Pe&&qe.defaultVerifyPreset&&(Pe=qe.defaultVerifyPreset),!Qe&&qe.defaultWorkflowId?(Qe=qe.defaultWorkflowId,qe.defaultWorkflowInputs&&Object.keys(qe.defaultWorkflowInputs).length>0&&(Ue={...qe.defaultWorkflowInputs})):!Ue&&qe.defaultWorkflowInputs&&Object.keys(qe.defaultWorkflowInputs).length>0&&(Ue={...qe.defaultWorkflowInputs}),_e===null&&typeof qe.defaultRequireWalkthrough=="boolean"&&(_e=qe.defaultRequireWalkthrough),Ie=qe.parentId}}if(!J&&Te){let be=Gt(Te);if(be&&R){K=!1,te=be;let Ie=In(R,be);if(Ie.isConfigured){let et=(R.adapters||[]).find(qe=>qe.name.toLowerCase()===Ie.adapterName.toLowerCase());et&&(L.value=et.name),Ae(L.value,Ie.model)}else Ae(L.value,Te)}else K=!1,te=null,Ae(L.value,Te)}else if(!J&&!Te&&R){K=!0,te=null;let be=Ze(R);L.value=be,Ae(be,R.config?.defaultModel||"pro")}if(!se&&Pe&&(v.value=Pe),!fe){let be=!!F.value;H.checked=be?!1:_e!==null?_e:!!R?.config?.requireWalkthroughByDefault}!me&&!X&&(Qe?(u.value="Workflow",he=Ue?{...Ue}:{},q(!0,Qe)):u.value==="Workflow"&&(u.value="AutoImplement",x.value="",he={},q(!1,"")))},Me=()=>{if(!R)return;let ye=R.snapshot?.tasks||[],ue=new Map((R.snapshot?.tags||[]).map(be=>[be.id,be])),Te=new Map(ye.map(be=>[be.id,be])),Pe=k.value.trim().toLowerCase(),_e=M.checked,Qe=A?.id??-1;_.size===0?$.innerHTML='<span class="task-id">未选择前置工单</span>':($.innerHTML=[..._].map(be=>{let Ie=Te.get(be),et=Ie?`#${Ie.id} ${Ie.title}`:`#${be}`;return`<span class="chip">#${be} ${a(Ie?Ie.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${be}" title="${a(et)}">×</button></span>`}).join(""),$.querySelectorAll("[data-remove-dep]").forEach(be=>{be.onclick=()=>{_.delete(Number(be.dataset.removeDep)),Me()}}));let Ue=ye.filter(be=>!be.isArchived&&be.id!==Qe&&be.status!=="Cancelled").filter(be=>_e||be.status!=="Done"||_.has(be.id)).filter(be=>{if(!Pe)return!0;let Ie=Pe.startsWith("#")?Pe.slice(1):Pe,et=(be.tagIds||[]).map(qe=>ue.get(qe)?.name||"").join(" ").toLowerCase();return String(be.id).includes(Ie)||be.title.toLowerCase().includes(Pe)||(tt[be.status]||be.status).toLowerCase().includes(Pe)||et.includes(Pe)}).sort((be,Ie)=>{let et=be.status==="Done"?1:0,qe=Ie.status==="Done"?1:0;return et!==qe?et-qe:Ie.id-be.id});I.innerHTML=Ue.length>0?Ue.slice(0,80).map(be=>{let Ie=_.has(be.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${be.id}" ${Ie} />
              <span class="status-badge st-${a(be.status)}">${a(tt[be.status]||be.status)}</span>
              <span class="task-key task-key-sm">#${be.id}</span>
              <span class="picker-text">${a(be.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',I.querySelectorAll('input[type="checkbox"]').forEach(be=>{be.onchange=()=>{let Ie=Number(be.value);be.checked?_.add(Ie):_.delete(Ie),Me()}})};L.onchange=()=>{J=!0,K=!1,te=null;let ye=L.value,ue=ae?.getValue()||"",Te=R?.modelsByAdapter?.[ye]||[],Pe=Te.some(_e=>_e.modelId.toLowerCase()===ue.toLowerCase());Ae(ye,Pe?ue:Te[0]?.modelId||ue)},v.onchange=()=>{se=!0},u.onchange=()=>{me=!0,q(!0)},x.onchange=()=>{X=!0,he={},q(!1,x.value)},F.onchange=()=>{!A&&R&&Oe(R.snapshot?.tags||[])},k.oninput=Me,M.onchange=Me;let nt=(ye,ue,Te,Pe,_e,Qe)=>{R=ye,L.innerHTML=(ye.adapters||[]).map(Ie=>`<option value="${a(Ie.name)}">${a(Ie.displayName||Ie.name)} (${Ie.isAvailable?"就绪":"未连"})</option>`).join(""),L.value=Pe;let Ue=[...new Set(["default",...ye.config?.verifyPresets||[],"skip"])];v.innerHTML=Ue.map(Ie=>`<option value="${a(Ie)}">${Ie==="default"?"默认验证":Ie==="skip"?"跳过验证":a(Ie)}</option>`).join(""),v.value=Ue.includes(Qe)?Qe:"default";let be=(ye.snapshot?.tasks||[]).filter(Ie=>!Ie.isArchived&&Ie.id!==ue&&Ie.status!=="Cancelled");F.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...be.map(Ie=>`<option value="${Ie.id}">#${Ie.id} [${a(tt[Ie.status]||Ie.status)}] ${a(Ie.title)}</option>`)].join(""),F.value=Te?String(Te):"",Ae(Pe,_e),k.value="",M.checked=!1,je(),Me()},it=(ye,ue=null,Te)=>{A=null,J=!1,se=!1,fe=!1,me=!1,X=!1,K=!0,te=null,_=new Set,Z=new Set,V=[],Y=new Set,ne=0,re=[],he={},o.textContent=ue?`派发子工单（父工单 #${ue}）`:"新建工单",y.textContent="创建工单",N.classList.remove("hidden"),r.reset(),h.value="50",u.value="AutoImplement",u.disabled=!1,x.disabled=!1,x.innerHTML='<option value="">— 请选择工作流模板 —</option>',x.value="",S.value=ye.config.autoMergeByDefault?"true":"false",H.checked=ue?!1:!!ye.config.requireWalkthroughByDefault,z.checked=!0,nt(ye,null,ue,Ze(ye),ye.config.defaultModel||"pro","default"),q(!1,""),ve(),Te?.title&&(i.value=Te.title),Te?.description&&(d.value=Te.description),oe=de(),Le("taskModal",{focusSelector:"#inTitle"})},vt=(ye,ue,Te)=>{if(A=ue,J=!1,se=!0,fe=!0,me=!0,X=!!ue.workflowId,re=[],he=ue.workflowInputs?{...ue.workflowInputs}:{},K=ue.modelSource==="default",te=ue.modelSource?.startsWith("tier:")?Gt(ue.modelSource.slice(5)):null,_=new Set(ue.dependencyIds||[]),Z=new Set(ue.tagIds||[]),V=Te?[...Te]:[],Y=new Set,ne=0,o.textContent=`编辑工单 #${ue.id} · r${ue.revision??1}`,y.textContent="保存修改",N.classList.add("hidden"),i.value=ue.title,d.value=ue.description,h.value=String(ue.priority),!Array.from(u.options).some(Qe=>Qe.value===ue.executionMode)&&ue.executionMode){let Qe=document.createElement("option");Qe.value=ue.executionMode,Qe.textContent=ue.executionMode,Qe.hidden=!0,u.appendChild(Qe)}u.value=ue.executionMode||"AutoImplement";let _e=ue.workflowId||"";if(x.innerHTML=_e?`<option value="">— 请选择工作流模板 —</option><option value="${a(_e)}">${a(_e)}</option>`:'<option value="">— 请选择工作流模板 —</option>',x.value=_e,S.value=ue.autoMerge?"true":"false",H.checked=!!ue.requireWalkthrough,nt(ye,ue.id,ue.parentTaskId??null,ue.adapterName,ue.model,ue.verifyPreset),q(!0,_e),ve(),oe=de(),Le("taskModal",{focusSelector:"#inTitle"}),!Te){let Qe=ue.id;e.getTask(Qe).then(Ue=>{if(A?.id===Qe&&Ue?.detail?.attachments){let be=V.filter(Ie=>Y.has(Ie.id));V=[...Ue.detail.attachments,...be],ve(),oe=de()}}).catch(()=>{})}},bn=()=>{let ye=[...Y];Y.clear();for(let ue of ye)e.deleteAttachment(ue).catch(()=>{})},We=()=>{bn(),ae?.destroy(),ae=null,Be("taskModal"),A=null,V=[]};return Re({id:"taskModal",onClose:We,hasUnsavedChanges:Ee,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=We,document.getElementById("cancelTaskModalBtn").onclick=We,r.addEventListener("submit",ye=>{ye.preventDefault(),(async()=>{try{let ue=L.value,Te=ae?.getValue()||"",Pe=u.value==="Manual",_e=!!ae?.isCustomValue(),Qe=!!ae?.shouldSaveCustom();if(!Pe&&!Te){C("请选择或输入有效的模型 ID");return}if(!Pe&&_e&&Qe&&await e.saveModel(ue,Te,Te,"开单时保存的自定义模型"),ne>0){C("请等待附件上传完成后再提交");return}let Ue=F.value,be=Ue?Number(Ue):void 0,Ie=V.map(Ct=>Ct.id),et=we();if(u.value==="Workflow"&&!x.value&&!et){C("选择工作流编排模式时必须指定工作流模板");return}let qe;if(!et&&u.value==="Workflow"&&x.value){let Ct={...he,...mt(E)};for(let wn of re)if(wn.required&&!(Ct[wn.name]??"").trim()){C(`请填写工作流必填参数：${wn.name}`);return}qe=Ot(Ct)}let Ve={title:i.value.trim(),description:d.value.trim(),priority:Number(h.value),executionMode:u.value,autoMerge:S.value==="true",requireWalkthrough:H.checked,verifyPreset:v.value,dependencyIds:[..._],tagIds:[...Z],attachmentIds:Ie};if(A)et||ge()?delete Ve.executionMode:u.value==="Workflow"&&x.value?(Ve.workflowId=x.value,qe?Ve.workflowInputs=qe:A.workflowInputs&&Object.keys(A.workflowInputs).length>0&&(Ve.clearWorkflowInputs=!0)):(A.workflowId&&(Ve.clearWorkflowId=!0),A.workflowInputs&&Object.keys(A.workflowInputs).length>0&&(Ve.clearWorkflowInputs=!0)),J&&(K?Ve.useDefaultModel=!0:te?(Ve.adapterName="auto",Ve.model=te):(Ve.adapterName=ue,Ve.model=Te)),be?Ve.parentTaskId=be:Ve.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(A.status)||A.executionMode==="Manual"&&A.status==="Waiting"&&A.waitKind==="HumanAction"||delete Ve.dependencyIds,typeof A.revision=="number"&&A.revision>0&&(Ve.expectedRevision=A.revision),await e.updateTask(A.id,Ve),Y.clear(),C(`工单 #${A.id} 已保存修改`);else{K||(te?(Ve.adapterName="auto",Ve.model=te):J&&(Ve.adapterName=ue,Ve.model=Te)),be&&(Ve.parentTaskId=be),u.value==="Workflow"&&x.value&&(Ve.workflowId=x.value,qe&&(Ve.workflowInputs=qe)),Ve.publishImmediately=z.checked;let Ct=await e.createTask(Ve);Y.clear(),C(`已创建工单 #${Ct.id}`)}We(),await t()}catch(ue){await ft(ue,{actionLabel:A?`保存工单 #${A.id}`:"保存工单",onRefresh:async()=>{We(),await t()}})||C(`操作失败：${ue.message}`)}})()}),{openCreate:it,openEdit:vt,refresh:ye=>{R=ye,s.classList.contains("hidden")||(ae?.setState({boardState:ye}),ee())},close:We}}function Io(e,t){let n=document.getElementById("testProfilerBody"),s=document.getElementById("profTabRadarBtn"),o=document.getElementById("profTabSlowBtn"),r=document.getElementById("profTabSmartBtn"),i=document.getElementById("profRefreshBtn"),d=document.getElementById("closeTestProfilerBtn"),h="radar",u=null,c=null,g=null,m="",f="",P=!1,O="Tools/Testing/SmartTest.json",x=!1,T=()=>{s.classList.toggle("active",h==="radar"),o.classList.toggle("active",h==="slow"),r.classList.toggle("active",h==="smart")},E=()=>{if(T(),x&&!u&&h!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}h==="radar"?S():h==="slow"?F():B()},S=()=>{if(!u){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let N=u.latestProfile,z=u.activeDiagnostics||[],G=u.recentRuns||[],k=(u.flakyTests||[]).filter(j=>j.flakyTransitions>0).length,M=N?`${Number(N.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(N.parallelismEfficiencyRatio??0)*100)}%)`:"-",$=N?ze(N.wallDurationMs):"-",I=N?`${N.totalCases} 项（${N.failedCases} 失败）`:"暂无明细",y=z.length>0?z.map(j=>`
            <div class="prof-diag-card ${j.severity==="Error"?"prof-diag-err":j.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${a(j.code)}</span>
                <strong>${a(j.title)}</strong>
              </div>
              <div class="prof-diag-msg">${a(j.message)}</div>
              ${j.suggestion?`<div class="prof-diag-sug">💡 ${a(j.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',D=Array.isArray(N?.stepProfiles)?N.stepProfiles:[],l=N&&D.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${N.taskId} · ${a(N.runId)}）</span></div>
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
              ${D.map(j=>`
                <tr class="${j.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${a(j.stepCommand)}">${j.isSerialBottleneck?"⚠ ":""}${a(j.shortLabel)}</td>
                  <td>${a(ze(j.wallDurationMs))}</td>
                  <td>${j.cumulativeCaseDurationMs>0?a(ze(j.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${j.allocatedCores} 核</td>
                  <td>${(j.effectiveParallelism??0)>0?`${Number(j.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${j.totalCases>0?`${j.totalCases}${j.failedCases>0?` (${j.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",p=Math.max(1,...G.map(j=>j.wallDurationMs)),w=G.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${G.length} 次）</span></div>
        <div class="prof-trend-list">
          ${G.slice().reverse().map(j=>{let b=Math.max(4,Math.round(j.wallDurationMs/p*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${j.taskId} · ${a(j.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${j.failedCases>0?"is-fail":""}" style="width:${b}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${a(ze(j.wallDurationMs))} · ${Number(j.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${a($)}</div>
          <div class="prof-kpi-sub">${a(I)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${a(M)}</div>
          <div class="prof-kpi-sub">${N?`配额 ${N.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${z.length}</div>
          <div class="prof-kpi-sub">${u.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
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
      <div class="stack-sm">${y}</div>
      ${l}
      ${w}
    `;let U=document.getElementById("profCreateOptTaskBtn");U&&(U.onclick=()=>{let j=[];if(z.length>0){j.push("## 检测到的测试瓶颈告警");for(let b of z)j.push(`- [${b.code}] ${b.title}: ${b.message}${b.suggestion?`（建议：${b.suggestion}）`:""}`);j.push("")}if((u?.slowestSuites||[]).length>0){j.push("## Top 慢测试套件/类");for(let b of(u?.slowestSuites||[]).slice(0,8))j.push(`- ${b.suiteKey}: 中位 ${(b.medianDurationMs/1e3).toFixed(1)}s（占比 ${b.sharePercent}% / ${b.caseCount} 用例）`)}H(),t("优化高耗时测试套件与并行分片效率",j.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},F=()=>{let N=u?.slowestSuites||[],z=u?.latestProfile?.topSlowCases||[],G=u?.flakyTests||[],k=N.length>0?`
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
              ${N.map(I=>{let y=I.deltaVsBaselineMs?`${I.deltaVsBaselineMs>0?"+":""}${ze(I.deltaVsBaselineMs)}`:"-",D=(I.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"";return`
                  <tr>
                    <td class="mono">${a(I.suiteKey)}</td>
                    <td>${a(ze(I.medianDurationMs))}</td>
                    <td>${a(ze(I.latestDurationMs))}</td>
                    <td ${D}>${a(y)}</td>
                    <td>${I.caseCount}</td>
                    <td>${Number(I.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',M=z.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${z.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${z.map(I=>`
                <tr>
                  <td class="mono">${a(I.suiteKey)}</td>
                  <td class="mono">${a(I.caseName)}</td>
                  <td>${a(ze(I.durationMs))}</td>
                  <td>${a(I.outcome)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",$=G.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${G.map(I=>`
                <tr>
                  <td class="mono">${a(`${I.suiteKey}.${I.caseName}`)}</td>
                  <td><strong style="color:${I.flakyTransitions>0?"var(--warn)":"inherit"};">${I.flakyTransitions}</strong></td>
                  <td>${I.passCount} / ${I.failCount}</td>
                  <td class="text-muted">${a(I.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${k}
      ${M}
      ${$}
    `},B=()=>{let N=c?.configHealth||u?.configHealth,z=N?`${N.status}${N.hotReloaded?" · 已热重载":""}`:"未检测",G=c?.previewSteps||[],k=(g?.projectGraph?.length?g.projectGraph:c?.projectGraph)||[],M=g?JSON.stringify(g.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${a(z)}</strong>
          ${N?.preset?`<span class="tag">preset: ${a(N.preset)}</span>`:""}
          ${N?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${a(N?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${a(N?.externalSmartTestPath||"未独立外置")}
        </div>
        ${N?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${N.warnings.map(a).join("；")}</div>`:""}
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${a(f)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${P?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${G.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${G.length} 步${c?.detectedPreset?` · 识别生态 ${a(c.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${G.map(w=>`
                <tr>
                  <td>${w.index}</td>
                  <td>${a(w.shortLabel)}</td>
                  <td class="mono">${w.parallelBatchId?a(w.parallelBatchId):"串行"}${w.overrideMaxCpuCores?` · ${w.overrideMaxCpuCores}核(off=${w.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${a(w.command)}</td>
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
              ${k.slice(0,20).map(w=>{let U=Array.isArray(w.coveredTestIds)?w.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${a(w.name)}</strong></td>
                    <td>${w.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${a(w.directoryPrefix||w.relativePath)}</td>
                    <td class="mono">${U.length>0?a(U.join(", ")):"-"}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${g?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${a(g.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${a(O)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(g.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(g.notes||[]).map(a).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${a(M)}</pre>
      `:""}
    `;let $=document.getElementById("profPresetSelect");$.value=m,$.onchange=()=>{m=$.value};let I=document.getElementById("profChangedPathsInput");I.onchange=()=>{f=I.value};let y=document.getElementById("profForceFullCb");y.onchange=()=>{P=y.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{W()},document.getElementById("profGenerateDraftBtn").onclick=()=>{v(!1)};let D=document.getElementById("profWritePathInput");D&&(D.onchange=()=>{O=D.value.trim()||"Tools/Testing/SmartTest.json"});let l=document.getElementById("profCopyDraftBtn");l&&M&&(l.onclick=()=>{Je(M,"已复制推荐 SmartTest JSON")});let p=document.getElementById("profWriteDraftBtn");p&&(p.onclick=()=>{(async()=>{let w=(D?.value||O).trim()||"Tools/Testing/SmartTest.json";await De(`确定将自动生成的推荐分片配置写入仓库文件 ${w} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await v(!0,w)})()})},L=async()=>{x=!0;try{E(),u=await e.getTestProfiler(15,15)}catch(N){C(`加载测试性能画像失败：${N.message}`)}finally{x=!1;try{E()}catch(N){C(`渲染测试性能画像失败：${N.message}`)}}},W=async()=>{try{let N=f.split(/[,;\n]/).map(z=>z.trim()).filter(Boolean);c=await e.previewSmartTest({preset:m||void 0,changedPaths:N.length>0?N:void 0,forceFull:P}),E()}catch(N){C(`预览智能分片失败：${N.message}`)}},v=async(N,z)=>{try{g=await e.generateSmartTest({preset:m||void 0,writeFile:N,outputPath:z||O}),N?(C(g.writtenFilePath?`已写入 ${g.writtenFilePath}`:"已写入推荐配置文件"),await W()):E()}catch(G){C(`生成推荐分片配置失败：${G.message}`)}},H=()=>{Be("testProfilerModal")};return Re({id:"testProfilerModal",onClose:H}),d.onclick=H,i.onclick=()=>{h==="smart"?W():L()},s.onclick=()=>{h="radar",E()},o.onclick=()=>{h="slow",E()},r.onclick=()=>{h="smart",E(),c||W()},{open:async()=>{h="radar",Le("testProfilerModal"),await L()},reset:()=>{u=null,c=null,g=null},close:H}}var br=new Set(["Draft","Blocked","Queued"]),wr=new Set(["Planning","Running","Waiting","MergeQueued"]),kr=new Set(["Done","Cancelled"]),Eo=8,lt=null;function vn(e){lt&&lt.container===e&&(e.removeEventListener("scroll",lt.onScroll),e.removeEventListener("click",lt.onClick),e.removeEventListener("keydown",lt.onKeyDown),lt.resizeObserver&&lt.resizeObserver.disconnect(),lt.scrollRafId!==null&&window.cancelAnimationFrame(lt.scrollRafId),lt.measureRafId!==null&&window.cancelAnimationFrame(lt.measureRafId),lt=null),delete e.dataset.vboardMounted}function Ao(e,t){let n=lt;if(!n||n.container!==e)return;let s=n.items.findIndex(r=>r.kind==="section-head"&&r.section===t);if(s<0)return;let o=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:o,behavior:"smooth"})}function Ws(e,t){let n=lt;if(!n||n.container!==e)return!1;let s=n.items.findIndex(d=>d.kind==="task-row"&&d.task.id===t);if(s<0)return!1;let o=n.offsets[s]??0,r=e.clientHeight||window.innerHeight||640,i=Math.max(0,o-Math.round(r*.25));return e.scrollTo({top:i,behavior:"smooth"}),Wn(n,!1),!0}function Ro(e,t,n,s){let{snapshot:o,mergeQueue:r}=t,i=Array.isArray(o?.tasks)?o.tasks:[],d=Array.isArray(o?.tags)?o.tags:[],h=new Map(d.map(p=>[p.id,p])),u=new Map;for(let p of o?.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let w=u.get(p.lastTaskId)||[];w.push(p),u.set(p.lastTaskId,w)}let c=new Set(o?.staleSessionTaskIds||[]),g=o?.sessionActivities||{},m=o?.unreadMessageCounts||{},f=Pr(i,o?.subtaskProgressByTaskId),P=La(t.testQueue),O=Aa(r),x=r?.active??null,T=new Map(i.map(p=>[p.id,p])),E=o?.statusEnteredAtUtcByTaskId||{},S={boardState:t,taskById:T,tagById:h,blockingSchedulesByTaskId:u,staleSet:c,sessionActivities:g,unreadCounts:m,subtaskProgressMap:f,testRunByTaskMap:P,mergeEntryByTaskMap:O,activeMerge:x,statusEnteredAtByTask:E,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},F=p=>!p.isArchived&&(p.status==="Failed"||p.status==="PlanReady"||p.status==="Waiting"&&(p.waitKind==="WorkflowApproval"||p.waitKind==="HumanAction")),B=i.filter(F).sort((p,w)=>{let U=Po(p,E),j=Po(w,E);return U-j||p.id-w.id}),L=i.filter(p=>!p.isArchived&&!F(p)),W=Co(L),v=Lo(W),H=L.filter(p=>br.has(p.status)).length,N=L.filter(p=>wr.has(p.status)).length,z=L.filter(p=>kr.has(p.status)).length,G=L.filter(p=>p.status==="Done").map(p=>p.id),k=i.filter(p=>!!p.isArchived),M=n.archivedSectionExpanded?k.length:o.archivedTaskCount??k.length,$=n.archivedSectionExpanded?Co(k,"desc"):[],I=Lo($),y=$r(e,S,s),D=e.clientWidth||window.innerWidth||1024;y.lastContainerWidth>0&&Math.abs(D-y.lastContainerWidth)>12&&y.measuredHeights.clear(),y.lastContainerWidth=D,y.ctx=S,y.callbacks=s,y.mainParentIds=v,y.archivedParentIds=I,y.doneIds=G,y.sectionTaskIds={attention:B.map(p=>p.id),main:L.map(p=>p.id),archived:n.archivedSectionExpanded?k.map(p=>p.id):[]};let l=Sr({attentionTasks:B,mainTasksCount:L.length,mainForest:W,mainParentIds:v,notStartedCount:H,inProgressCount:N,completedCount:z,doneIds:G,archivedCountDisplay:M,archivedForest:$,archivedParentIds:I,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:y.sectionTaskIds,containerWidth:D});y.orderedVisibleTaskIds=l.filter(p=>p.kind==="task-row").map(p=>p.task.id),y.items=l,Fs(y),Wn(y,!0)}function $r(e,t,n){if(lt&&lt.container===e&&e.dataset.vboardMounted==="1")return lt;vn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),o=e.querySelector(".vboard-window"),r={container:e,spacerEl:s,windowEl:o,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{r.scrollRafId===null&&(r.scrollRafId=window.requestAnimationFrame(()=>{r.scrollRafId=null,Wn(r,!1)}))},onClick:i=>Ir(i,r),onKeyDown:i=>Er(i,r)};return e.addEventListener("scroll",r.onScroll,{passive:!0}),e.addEventListener("click",r.onClick),e.addEventListener("keydown",r.onKeyDown),typeof ResizeObserver<"u"&&(r.resizeObserver=new ResizeObserver(()=>{let i=e.clientWidth||0;i>0&&Math.abs(i-r.lastContainerWidth)>12?(r.lastContainerWidth=i,r.measuredHeights.clear(),Fs(r),Wn(r,!0)):Wn(r,!1)}),r.resizeObserver.observe(e)),lt=r,r}function Sr(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:o,mainParentIds:r,notStartedCount:i,inProgressCount:d,completedCount:h,doneIds:u,archivedCountDisplay:c,archivedForest:g,archivedParentIds:m,archivedExpanded:f,collapsedTaskIds:P,selectedTaskIds:O,sectionTaskIds:x,containerWidth:T}=e,E=L=>{let W=x[L]||[];if(W.length===0)return"";let v=W.filter(z=>O.has(z)).length,H=v>0&&v===W.length,N=v>0&&v<W.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${L}" title="${H?"取消全选本分区工单":`全选本分区全部 ${W.length} 条工单`}">
        <input type="checkbox" class="section-select-check${N?" is-partial":""}" data-section-select="${L}" ${H?"checked":""} />
      </label>
    `},S=n.filter(L=>L.status==="Failed").length,F=n.filter(L=>L.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${E("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${S>0?`<span class="tag tag-err">需介入 ${S}</span>`:""}
          ${F>0?`<span class="tag tag-warn">待审核 ${F}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${pe("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((L,W)=>{t.push({kind:"task-row",key:`task:att:${L.id}`,section:"attention",task:L,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:W===n.length-1,estimatedHeight:Hs(L,T)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:o.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${E("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${s}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${i}</span>
            <span class="tag tag-plan">进行中 ${d}</span>
            <span class="tag tag-ok">已完成 ${h}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${r.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${pe("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${pe("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${u.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${pe("archive",13)}<span>归档已完成 (${u.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let B=Bo(o,P);if(B.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):B.forEach((L,W)=>{t.push({kind:"task-row",key:`task:main:${L.node.task.id}`,section:"main",task:L.node.task,depth:L.depth,hasChildren:L.hasChildren,isExpanded:L.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:L.node.parentInSameSection,isLastInSection:W===B.length-1,estimatedHeight:Hs(L.node.task,T)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&g.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?E("archived"):""}
          <span class="section-collapse-caret">${pe(f?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${c}</span>
          <span class="text-faint">${f?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${f&&m.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${pe("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${pe("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),f){let L=Bo(g,P);L.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):L.forEach((W,v)=>{t.push({kind:"task-row",key:`task:arch:${W.node.task.id}`,section:"archived",task:W.node.task,depth:W.depth,hasChildren:W.hasChildren,isExpanded:W.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:W.node.parentInSameSection,isLastInSection:v===L.length-1,estimatedHeight:Hs(W.node.task,T)})})}return t}function Hs(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Fs(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],o=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+o}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function xr(e,t,n){if(n<=0)return 0;let s=0,o=n-1;for(;s<o;){let r=s+o+1>>1;e[r]<=t?s=r:o=r-1}return s}function Wn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),o=Math.max(200,e.container.clientHeight||window.innerHeight||640),r=s+o,i=xr(e.offsets,s,n),d=i;for(;d<n-1&&e.offsets[d+1]<r;)d++;let h=Math.max(0,i-Eo),u=Math.min(n-1,d+Eo);if(!t&&h===e.lastRenderStart&&u===e.lastRenderEnd)return;e.lastRenderStart=h,e.lastRenderEnd=u;let c=[];for(let m=h;m<=u;m++)c.push(Mr(e.items[m],e.ctx));let g=e.offsets[h]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(g)}px, 0)`,e.windowEl.innerHTML=c.join(""),Yt(),Tr(e,h)}function Tr(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,o=!1;for(let d=0;d<n.length;d++){let h=n[d],u=h.dataset.vkey;if(!u)continue;let c=h.offsetHeight;if(c>0){let g=e.measuredHeights.get(u);(g===void 0||Math.abs(g-c)>=1)&&(e.measuredHeights.set(u,c),o=!0)}}if(!o)return;Fs(e);let r=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(r)}px, 0)`;let i=r-s;e.container.scrollTop>0&&Math.abs(i)>=1&&Math.abs(i)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+i))})}function Mr(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${a(e.key)}"></div>`;if(e.kind==="section-head"){let d=`vsec-${e.section}`,h=e.isSolo?"is-last-in-section":"",u=e.hasItems?"is-has-items":"is-empty",c=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${d} ${u} ${c} ${h}" data-vkey="${a(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let d=`vsec-${e.section}`,h=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${d} ${h}" data-vkey="${a(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let d=0;d<n;d++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let o=Br(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),r=`vsec-${e.section}`,i=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${r} ${i}" data-vkey="${a(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${o}</div>
      </div>
    </div>
  `}function Ir(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-section-select]");if(s){e.stopPropagation();let x=s.dataset.sectionSelect,T=t.sectionTaskIds[x]||[];t.callbacks.onToggleSectionSelection(T,s.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let r=n.closest(".card-select-check");if(r){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(r.dataset.taskId),r.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let d=n.closest(".card-open-folder-btn");if(d){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(d.dataset.taskId));return}let h=n.closest("[data-toggle-tree]");if(h){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(h.dataset.toggleTree));return}let u=n.closest(".card-force-wake");if(u){e.stopPropagation(),t.callbacks.onForceWake(Number(u.dataset.taskId));return}let c=n.closest(".card-archive-btn");if(c){e.stopPropagation(),t.callbacks.onArchiveTask(Number(c.dataset.taskId),c.dataset.nextArchived==="true");return}let g=n.closest(".card-approve-btn");if(g){e.stopPropagation(),t.callbacks.onApprovePlan(Number(g.dataset.taskId));return}let m=n.closest(".card-complete-manual-btn");if(m){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(m.dataset.taskId));return}let f=n.closest(".card-retry-btn");if(f){e.stopPropagation(),t.callbacks.onRetryTask(Number(f.dataset.taskId));return}let P=n.closest(".card-start-now-btn");if(P){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(P.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let x=[...t.doneIds];if(x.length===0)return;(async()=>await De(`确定将当前看板中全部 ${x.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(x))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let O=n.closest(".task-row-card");if(O&&O.dataset.taskId){let x=Number(O.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(x,!t.ctx.selectedTaskIds.has(x),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(x)}}function Er(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function Bo(e,t){let n=[],s=(o,r)=>{for(let i of o){let d=i.children.length>0,h=!t.has(i.task.id);n.push({node:i,depth:r,hasChildren:d,isExpanded:h}),d&&h&&s(i.children,r+1)}};return s(e,0),n}function Po(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function Co(e,t="asc"){let n=new Map(e.map(c=>[c.id,c])),s=new Map,o=[];for(let c of e)if(c.parentTaskId&&n.has(c.parentTaskId)&&c.parentTaskId!==c.id){let g=s.get(c.parentTaskId)||[];g.push(c),s.set(c.parentTaskId,g)}else o.push(c);let r=t==="desc"?(c,g)=>g.id-c.id:(c,g)=>c.id-g.id;o.sort(r);for(let c of s.values())c.sort((g,m)=>g.id-m.id);let i=new Set,d=(c,g)=>{i.add(c.id);let m=s.get(c.id)||[],f=[];for(let P of m)i.has(P.id)||f.push(d(P,!0));return{task:c,children:f,parentInSameSection:g}},h=o.map(c=>d(c,!1)),u=e.filter(c=>!i.has(c.id)).sort(r);for(let c of u)i.has(c.id)||h.push(d(c,!1));return h}function Lo(e){let t=[],n=s=>{for(let o of s)o.children.length>0&&(t.push(o.task.id),n(o.children))};return n(e),t}function Br(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],o=e.executionMode==="Manual",r=e.status==="Waiting"&&e.waitKind==="HumanAction",i=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),d=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",h=e.status==="Waiting"&&e.waitKind==="UserPaused",u=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],g=i&&(u==="WaitingVerify"||c?.kind==="WaitingTest"),m=i&&(u==="WaitingMerge"||c?.kind==="WaitingMerge"),f=i&&(d||g||m||u==="WaitingApproval"||u==="WaitingVerify"||u==="WaitingMerge"||c?.kind==="WaitingTest"||c?.kind==="WaitingMerge"||c?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),P=f||h||o?!1:t.staleSet.has(e.id),O=(f||h||o)&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,x=t.unreadCounts[String(e.id)]||0,T=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,E=t.boardState.snapshot.mergeLockTaskId===e.id,S=t.testRunByTaskMap.get(e.id),F=h?"card-st-UserPaused":r?"card-st-HumanAction":`card-st-${e.status}`,B=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||d||r?"task-key-warn":"",L=s.length>0?"card-schedule-warn":"",W=e.isArchived?"card-is-archived":"",v=t.selectedTaskIds.has(e.id),H=v?"card-is-selected":"",N="";n.isTreeSection&&(n.hasChildren?N=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${pe(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:N='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let z="";if(e.status==="Failed"&&e.lastError){let D=Vn(e.lastError);D?.isTransientNetwork?z=`<div class="row-excerpt row-excerpt-warn" title="${a(D.hint)}">🌐 ${a(D.label)}（代码无异常）：${a(e.lastError)}</div>`:z=`<div class="row-excerpt row-excerpt-err" title="${a(e.lastError)}">${D?`[${a(D.label)}] `:""}${a(e.lastError)}</div>`}else if(e.status==="PlanReady"&&e.planSummary)z=`<div class="row-excerpt row-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`;else if(r&&e.description){let D=e.description.split(/\r?\n/).map(l=>l.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);D&&(z=`<div class="row-excerpt row-excerpt-warn" title="${a(D)}">${a(D)}</div>`)}let G=[];if(n.showEnteredWait){let D=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,l=Math.max(0,(Date.now()-new Date(D).getTime())/1e3);G.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${pe("clock",12)}
        <span data-live-since="${a(D)}" data-live-prefix="已等待 ">已等待 ${a(Ge(l))}</span>
      </span>
    `)}if(e.status==="Waiting")if(h){let D=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";G.push(`
        <span class="telemetry-pill is-paused" title="${a(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${pe("moon",12)}
          <span>💤 已休眠 · ${a(D)}</span>
        </span>
      `)}else if(d)G.push(`
        <span class="telemetry-pill is-warn" title="${a(e.waitReason||"工作流挂起等待人工审批")}">
          ${pe("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(r)G.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${pe("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let D=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(l=>`#${l}`).join(","):"信箱";G.push(`
        <span class="telemetry-pill is-wait" title="${a(e.waitReason||"协作挂起等待")}">
          ${pe("clock",12)}
          <span>等 ${a(D)} · ${a(Kn(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let k=es(t.subtaskProgressMap.get(e.id),"row");if(k&&G.push(k),e.status==="MergeQueued"){let D=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,l=t.mergeEntryByTaskMap.get(e.id),p=ts(D,l,S);p&&G.push(`<div class="row-progress-slot">${p}</div>`)}else{let D=An(S,e.status,!0);D&&G.push(`<div class="row-progress-slot">${D}</div>`)}let M=Lr(O,P);M&&G.push(M);let $=[];e.parentTaskId&&!n.parentInSameSection&&$.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${pe("arrow-up",10)}#${e.parentTaskId}</span>`),x>0&&$.push(`<span class="tag tag-msg">${pe("mail",11)}<span>${x}</span></span>`),T>0&&$.push(`<span class="tag" title="含 ${T} 个附件">${pe("paperclip",11)}<span>${T}</span></span>`),e.requireWalkthrough?$.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${a(e.walkthroughDocPath)}">${pe("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${pe("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&$.push(`<span class="tag" title="Walkthrough：${a(e.walkthroughDocPath)}">${pe("file-text",11)}<span>WT</span></span>`),E&&$.push(`<span class="tag tag-warn">${pe("lock",11)}<span>合并锁</span></span>`);for(let D of s)$.push(`<span class="tag tag-err" title="${a(D.overlapWarningMessage||"")}">${pe("alert",11)}<span>阻塞:${a(D.name)}</span></span>`);if(o&&$.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&$.push('<span class="tag tag-plan">仅Plan</span>'),i){let D=Mt(e.workflowId)||"Workflow";$.push(`<span class="tag tag-wf" title="工作流：${a(e.workflowId||"Workflow")}${e.workflowRunId?` (${a(e.workflowRunId)})`:""}">WF:${a(D)}</span>`),g?$.push('<span class="tag tag-plan">Verify步骤</span>'):m?$.push('<span class="tag tag-plan">Merge步骤</span>'):!d&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&$.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&$.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(D=>`#${D}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?$.push(`<span class="tag tag-hash">${a(Tt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&$.push(`<span class="tag tag-branch">分支@${a(Tt(e.deliveredBranchHash))}</span>`);let I=(e.tagIds||[]).map(D=>t.tagById.get(D)).filter(D=>!!D);for(let D of I.slice(0,2))$.push(`<span class="tag tag-custom" style="border-color:${a(D.color)};color:${a(D.color)};">${a(D.name)}</span>`);I.length>2&&$.push(`<span class="tag">+${I.length-2}</span>`);let y=[];return y.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${pe("folder",12)}</button>`),!e.isArchived&&Cr(e,t)&&y.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${pe("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&y.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${pe("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&y.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${pe("check",11)}<span>批准开工</span></button>`),!e.isArchived&&r&&y.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${pe("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&y.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${pe("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&y.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${pe("archive",12)}<span>归档</span></button>`),e.isArchived&&y.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${pe("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${F} ${L} ${W} ${H}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${v?"checked":""} />
        </label>
        ${N}
        <span class="task-key ${B}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${a(h?"UserPaused":r?"HumanAction":e.status)}">${a(jn(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${a(e.title)}">${a(e.title)}</div>
          ${z}
        </div>
      </div>
      <div class="row-center">
        ${G.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${$.join("")}</div>
        <span class="row-model-hint" title="${o?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${a(e.model)}`}">P${e.priority} · ${o?"人工参与":a(e.model)}</span>
        ${y.length>0?`<div class="row-actions">${y.join("")}</div>`:""}
      </div>
    </article>
  `}function Pr(e,t){let n=new Map;if(t){for(let[o,r]of Object.entries(t)){let i=Number(o);Number.isFinite(i)&&r&&r.totalCount>0&&n.set(i,r)}return n}let s=new Map;for(let o of e){if(!o.parentTaskId)continue;let r=s.get(o.parentTaskId)||[];r.push(o),s.set(o.parentTaskId,r)}for(let[o,r]of s.entries()){let i=Zn(r);i&&n.set(o,i)}return n}function Cr(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let o=t.taskById.get(s);if(o&&o.status!=="Done"&&o.status!=="Cancelled")return!1}return!0}function Lr(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${pe("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${pe("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${pe("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${pe("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${pe("bot",11)}<span>子代理${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${pe("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${pe("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${pe("alert",11)}<span>疑卡住</span></span>`:""}}var Os=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],Ns=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],qs=80,en=new Set,gt="full",Do="",Ho=0,Wo=0,Xe=0,dt=0,Us=0,Fn=null;function On(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Ar(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(o=>`<span class="badge badge-muted" title="输入 ${(o.inputTokens??0).toLocaleString()} / 输出 ${(o.outputTokens??0).toLocaleString()} / 缓存 ${(o.cachedTokens??0).toLocaleString()}">${a(o.key)}: ${On(o.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(o=>`<span class="badge badge-info">${a(o.key)} (${o.entryCount})</span>`).join(" "),s=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${On(e.totalTokens)}</strong> <span class="text-faint">(入 ${On(e.totalInputTokens)} / 出 ${On(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${On(e.totalCachedTokens)}`:""})</span></span>
        ${s}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Rr=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Dr(e,t,n){let s=Math.max(6e4,t-e),o=Math.max(3,Math.min(10,Math.floor(n/108))),r=s/o,i=Ns[Ns.length-1];for(let c of Ns)if(c>=r){i=c;break}let d=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),h=Math.ceil(e/i)*i,u=[];for(let c=h;c<=t;c+=i){let g=(c-e)/s*100;g>=0&&g<=100&&u.push({ms:c,pct:g,label:zn(c,d)})}return(u.length===0||u[0].pct>14)&&u.unshift({ms:e,pct:0,label:zn(e,d)}),u[u.length-1].pct<86&&u.push({ms:t,pct:100,label:zn(t,d)}),u}function Fo(e,t,n,s){Fn&&(Fn.disconnect(),Fn=null),e.className="timeline-page";let o=Array.isArray(n)?n:[],r=Array.isArray(t?.tasks)?t.tasks:[],i=new Map(o.map(Y=>[Y.id,Y])),d=new Date(t.windowStartUtc).getTime(),h=Math.max(d+6e4,new Date(t.windowEndUtc).getTime()),u=`${s.rangePreset}|${s.includeArchived}`;Do!==u||dt<=Xe||Xe<d-12e4||dt>h+3e5?(Do=u,Xe=d,dt=h):Math.abs(dt-Wo)<9e4&&Math.abs(Xe-Ho)<9e4?(Xe=d,dt=h):(Xe=Math.max(d,Math.min(Xe,h-6e4)),dt=Math.min(h,Math.max(Xe+6e4,dt))),Ho=d,Wo=h;let c=t.excludedArchivedTaskCount??0,g=Rr.map(Y=>`
    <button type="button" class="view-btn ${s.rangePreset===Y.key?"active":""}" data-tl-range="${Y.key}">${Y.label}</button>
  `).join(""),m=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${c>0?` (${c})`:""}</button>`,f=Os.map(Y=>`
      <button type="button" class="legend-item legend-toggle ${en.has(Y.key)?"is-hidden":""}" data-series-toggle="${Y.key}" title="点击开关该曲线">
        <i class="${Y.swatchClass}" style="border-top-color:${Y.color};"></i>
        <span>${a(Y.label)}</span>
      </button>
    `).join(""),P=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(Y=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${sn[Y]};"></i>
      ${a(tt[Y])}
    </span>
  `).join("");e.innerHTML=`
    <section class="tl-kpi-strip">
      <div class="tl-kpi-items">
        <span class="tl-kpi-item">峰值活跃 <strong style="color:var(--accent);">${t.peakActiveConcurrency} / ${t.maxConcurrency}</strong></span>
        <span class="tl-kpi-item">均值活跃 <strong style="color:var(--ok);">${t.averageActiveConcurrency}</strong></span>
        <span class="tl-kpi-item">峰值测试 <strong style="color:var(--purple);">${t.peakTestConcurrency??0} / ${t.maxConcurrentTestRuns??1}</strong></span>
        <span class="tl-kpi-item">峰值测试排队 <strong style="color:var(--accent);">${t.peakQueuedTestCount??0}</strong> <span class="text-faint">(均 ${t.averageQueuedTestCount??0})</span></span>
        <span class="tl-kpi-item">工单数 <strong>${r.length}</strong></span>
      </div>
      <div class="tl-kpi-controls">
        <div class="view-switch tl-range-switch" role="group" aria-label="时间线范围">
          ${g}
        </div>
        ${m}
      </div>
    </section>

    ${Ar(s.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${f}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${gt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${gt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${gt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${gt==="mini"?"is-mini":gt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
          <span class="text-faint">共 ${r.length} 条工单</span>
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
      ${P}
    </div>
  `;let O=e.querySelector("#tlWorkspace"),x=e.querySelector("#tlChartBand"),T=e.querySelector("#tlYAxisCol"),E=e.querySelector("#tlChartWrap"),S=e.querySelector("#tlTopAxisTrack"),F=e.querySelector("#tlTopTicks"),B=e.querySelector("#tlBottomTicks"),L=e.querySelector("#tlScroll"),W=e.querySelector("#tlRowsHost"),v=e.querySelector("#tlCrosshairLine"),H=e.querySelector("#tlCrosshairPill"),N=e.querySelector("#tlChartTooltip"),z=Date.now(),G=t.concurrencySeries||[],k=G.map(Y=>new Date(Y.atUtc).getTime()),M=[],$=()=>S.getBoundingClientRect(),I=()=>window.innerWidth<=640?60:44,y=()=>{let Y=Math.max(240,S.clientWidth||640);M=Dr(Xe,dt,Y);let ne=M.map((J,se)=>`<span class="tl-tick-label ${se===0&&J.pct<4?"is-first":se===M.length-1&&J.pct>96?"is-last":""}" style="left:${J.pct.toFixed(3)}%;">${a(J.label)}</span>`).join("");F.innerHTML=ne,B.innerHTML=ne},D=()=>{if(gt==="collapsed")return;let Y=Math.max(240,Math.floor(E.clientWidth||S.clientWidth||640)),ne=gt==="mini"?64:154,J=10,fe=Math.max(24,ne-J-8),me=Math.max(1,dt-Xe),X=Os.filter(ve=>!en.has(ve.key)),te=G.reduce((ve,xe)=>Math.max(ve,xe.activeExecutionCount,xe.activeTestCount??0,xe.queuedTestCount??0,xe.waitingCount,xe.mergeQueuedCount,xe.planReadyCount),0),K=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,te+1,2),oe=ve=>(ve-Xe)/me*Y,ae=ve=>J+fe-ve/K*fe;T.innerHTML=`<span>${K}</span>${gt==="full"?`<span>${Math.round(K/2)}</span>`:""}<span>0</span>`;let ce=fe/K,re=Math.min(3.2,Math.max(1.8,ce*.22)),he=J+2,$e=J+fe-1.5,we=new Map;for(let ve of X)we.set(ve.key,new Array(G.length));for(let ve=0;ve<G.length;ve++){let xe=G[ve],Ae=new Map;for(let je of X){let Oe=je.pick(xe),Me=Ae.get(Oe)||[];Me.push(je),Ae.set(Oe,Me)}for(let[je,Oe]of Ae.entries()){let Me=ae(je),nt=Oe.length;for(let it=0;it<nt;it++){let vt=Me;nt>1?vt=je===0?$e-(nt-1-it)*re:Me+(it-(nt-1)/2)*re:je===0&&(vt=$e),we.get(Oe[it].key)[ve]=Math.max(he,Math.min($e,vt))}}}let ge=ve=>{if(G.length===0)return"";let xe=we.get(ve.key);if(!xe||xe.length===0)return"";let Ae=`M ${oe(k[0]).toFixed(1)} ${xe[0].toFixed(1)}`;for(let je=1;je<G.length;je++){let Oe=xe[je-1].toFixed(1),Me=oe(k[je]).toFixed(1),nt=xe[je].toFixed(1);Ae+=` L ${Me} ${Oe} L ${Me} ${nt}`}return Ae},ke=()=>{if(G.length===0||en.has("active"))return"";let ve=`M ${oe(k[0]).toFixed(1)} ${ae(G[0].activeExecutionCount).toFixed(1)}`;for(let Oe=1;Oe<G.length;Oe++){let Me=ae(G[Oe-1].activeExecutionCount).toFixed(1),nt=oe(k[Oe]).toFixed(1),it=ae(G[Oe].activeExecutionCount).toFixed(1);ve+=` L ${nt} ${Me} L ${nt} ${it}`}let xe=oe(k[G.length-1]).toFixed(1),Ae=oe(k[0]).toFixed(1),je=(J+fe).toFixed(1);return`${ve} L ${xe} ${je} L ${Ae} ${je} Z`},Se=M.map(ve=>{let xe=ve.pct/100*Y;return`<line x1="${xe.toFixed(1)}" y1="${J}" x2="${xe.toFixed(1)}" y2="${(J+fe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),q=[0,Math.round(K/2),K].filter((ve,xe,Ae)=>Ae.indexOf(ve)===xe).map(ve=>{let xe=ae(ve);return`<line x1="0" y1="${xe.toFixed(1)}" x2="${Y}" y2="${xe.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),ee=ae(t.maxConcurrency),de=ke(),Ee=X.map(ve=>{let xe=ge(ve);if(!xe)return"";let Ae=ve.dashArray?` stroke-dasharray="${ve.dashArray}"`:"";return`<path d="${xe}" fill="none" stroke="${ve.color}" stroke-width="${ve.strokeWidth}"${Ae} stroke-linejoin="round" stroke-linecap="round" />`}).join("");E.innerHTML=`
      <svg width="${Y}" height="${ne}" viewBox="0 0 ${Y} ${ne}" class="concurrency-svg" preserveAspectRatio="none">
        ${q}
        ${Se}
        <line x1="0" y1="${ee.toFixed(1)}" x2="${Y}" y2="${ee.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${de?`<path d="${de}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ee}
      </svg>
    `},l=()=>{let Y=r.length;if(Y===0){W.style.paddingTop="0px",W.style.paddingBottom="0px",W.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let ne=I(),J=Math.max(1,dt-Xe),se=Y>qs,fe=0,me=Y;if(se){let K=L.clientHeight||480,oe=Math.ceil(K/ne);fe=Math.max(0,Math.floor(L.scrollTop/ne)-8),me=Math.min(Y,fe+oe+16),W.style.paddingTop=`${fe*ne}px`,W.style.paddingBottom=`${Math.max(0,Y-me)*ne}px`}else W.style.paddingTop="0px",W.style.paddingBottom="0px";let X=M.map(K=>`<span class="gantt-gridline" style="left:${K.pct.toFixed(3)}%;"></span>`).join(""),te=r.slice(fe,me);W.innerHTML=te.map(K=>{let oe=(K.tagIds||[]).slice(0,1).map(re=>{let he=i.get(re);return he?`<span class="tag tag-custom" style="border-color:${a(he.color)};color:${a(he.color)};">${a(he.name)}</span>`:""}).join(""),ae=(K.spans||[]).map(re=>{let he=new Date(re.startedAtUtc).getTime(),$e=re.endedAtUtc?new Date(re.endedAtUtc).getTime():z;if($e<=Xe||he>=dt)return"";let we=Math.max(Xe,he),ge=Math.min(dt,$e);if(ge<=we)return"";let ke=(we-Xe)/J*100,Se=Math.max(.45,(ge-we)/J*100),q=sn[re.status]||"#64748b",ee=Math.max(0,($e-he)/1e3),de=`${tt[re.status]||re.status}（第 ${re.attempt} 次）
${He(re.startedAtUtc)} ~ ${re.endedAtUtc?He(re.endedAtUtc):"进行中"}
耗时：${Ge(ee)}${re.note?`
说明：${re.note}`:""}`;return`<div class="gantt-seg" style="left:${ke.toFixed(3)}%;width:${Se.toFixed(3)}%;background:${q};" title="${a(de)}"></div>`}).join(""),ce=K.currentStatus==="Failed"?"task-key-err":K.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${K.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ce}">#${K.taskId}</span>
              <span class="gantt-title" title="${a(K.title)}">${a(K.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(K.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(tt[K.currentStatus]||K.currentStatus)}</span>
              ${oe}
            </div>
          </div>
          <div class="gantt-track">
            ${X}
            <div class="gantt-bar-wrap">${ae}</div>
          </div>
        </div>
      `}).join("")},p=()=>{y(),D(),l()},w=(Y,ne)=>{let J=$(),se=O.getBoundingClientRect();if(J.width<=0)return;let fe=Y-J.left;if(fe<0||fe>J.width){U();return}let me=J.left-se.left+fe,X=(gt==="collapsed"?S:x).getBoundingClientRect().top-se.top,te=L.getBoundingClientRect().bottom-se.top;v.style.top=`${Math.max(0,Math.round(X))}px`,v.style.height=`${Math.max(0,Math.round(te-X))}px`,v.style.transform=`translateX(${me.toFixed(1)}px)`,v.classList.remove("hidden");let K=fe/J.width,oe=Xe+K*(dt-Xe);H.textContent=us(oe);let ae=Math.max(58,Math.min(J.width-58,fe));if(H.style.left=`${ae.toFixed(0)}px`,H.classList.remove("hidden"),ne&&G.length>0&&gt!=="collapsed"){let ce=0;for(let Se=0;Se<k.length&&k[Se]<=oe;Se++)ce=Se;let re=G[ce],he=Os.map(Se=>`
        <div class="chart-tooltip-row" ${en.has(Se.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Se.color};"></i>${a(Se.label)}</span>
          <span class="chart-tooltip-val">${Se.pick(re)}</span>
        </div>
      `).join("");N.innerHTML=`
        <div class="chart-tooltip-time">${a(us(oe))}</div>
        ${he}
      `,N.classList.remove("hidden");let $e=N.offsetWidth||180,we=x.getBoundingClientRect().top-se.top+8,ge=me+12,ke=ge+$e>se.width-8?Math.max(8,me-$e-12):ge;N.style.top=`${Math.round(we)}px`,N.style.left=`${Math.round(ke)}px`}else N.classList.add("hidden")},U=()=>{v.classList.add("hidden"),H.classList.add("hidden"),N.classList.add("hidden")},j=(Y,ne=.5)=>{let J=Math.max(6e4,h-d),se=dt-Xe,fe=Math.min(J,6e4),me=Math.max(fe,Math.min(J,se*Y)),te=Xe+se*ne-me*ne,K=te+me;te<d&&(te=d,K=Math.min(h,te+me)),K>h&&(K=h,te=Math.max(d,K-me)),Xe=te,dt=K,p()},b=()=>{Xe=d,dt=h,p()},R=e.querySelector("#tlToggleArchivedBtn");R&&(R.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(Y=>{Y.onclick=()=>{let ne=Y.dataset.tlRange;ne&&ne!==s.rangePreset&&s.onChangeRangePreset(ne)}}),e.querySelectorAll("[data-series-toggle]").forEach(Y=>{Y.onclick=()=>{let ne=Y.dataset.seriesToggle;en.has(ne)?(en.delete(ne),Y.classList.remove("is-hidden")):(en.add(ne),Y.classList.add("is-hidden")),D()}}),e.querySelectorAll("[data-chart-mode]").forEach(Y=>{Y.onclick=()=>{gt=Y.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(ne=>ne.classList.toggle("active",ne===Y)),x.classList.toggle("is-mini",gt==="mini"),x.classList.toggle("is-collapsed",gt==="collapsed"),p()}}),e.querySelector("#tlZoomInBtn").onclick=()=>j(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>j(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>b(),S.ondblclick=()=>b();let A=null,_=0,Z=0;S.onmousedown=Y=>{A=Y.clientX,_=Xe,Z=dt;let ne=se=>{if(A===null)return;let fe=Math.max(1,S.clientWidth),me=se.clientX-A,X=Z-_,te=-(me/fe)*X,K=_+te,oe=Z+te;K<d&&(K=d,oe=d+X),oe>h&&(oe=h,K=Math.max(d,h-X)),Xe=K,dt=oe,p()},J=()=>{A=null,window.removeEventListener("mousemove",ne),window.removeEventListener("mouseup",J)};window.addEventListener("mousemove",ne),window.addEventListener("mouseup",J)};let V=(Y,ne)=>{if(ne&&!Y.ctrlKey&&!Y.metaKey)return;Y.preventDefault();let J=$(),se=J.width>0?Math.max(0,Math.min(1,(Y.clientX-J.left)/J.width)):.5;j(Y.deltaY>0?1.35:.74,se)};if(S.addEventListener("wheel",Y=>V(Y,!1),{passive:!1}),O.addEventListener("wheel",Y=>V(Y,!0),{passive:!1}),E.onmousemove=Y=>w(Y.clientX,!0),L.onmousemove=Y=>w(Y.clientX,!1),O.onmouseleave=()=>U(),W.onclick=Y=>{let ne=Y.target.closest(".gantt-row");ne&&ne.dataset.taskId&&s.onSelectTask(Number(ne.dataset.taskId))},L.onscroll=()=>{Us=L.scrollTop,r.length>qs&&l()},p(),L.scrollTop=Us,r.length>qs&&Us>0&&l(),typeof ResizeObserver<"u"){let Y=Math.floor(S.clientWidth);Fn=new ResizeObserver(()=>{let ne=Math.floor(S.clientWidth);ne>0&&Math.abs(ne-Y)>=6&&(Y=ne,p())}),Fn.observe(S)}}var Uo="agentboard.workflow.nodes.v1",rs="agentboard.workflow.clipboard.v1",Dt=null,Vs=new Set,Oo=!1;function zt(e){return JSON.parse(JSON.stringify(e))}function Hr(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===Uo&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function js(){for(let e of Vs)try{e()}catch{}}function Vo(e){if(Vs.add(e),!Oo&&typeof window<"u"){Oo=!0;try{window.addEventListener("storage",t=>{t.key===rs&&(Dt=jo(),js())})}catch{}}return()=>{Vs.delete(e)}}function jo(){try{let e=window.localStorage.getItem(rs);if(!e)return null;let t=JSON.parse(e);return Hr(t)?t:null}catch{return null}}function Nn(){if(Dt)return Dt;let e=jo();return e&&(Dt=e),Dt}function _o(){Dt=null;try{window.localStorage.removeItem(rs)}catch{}js()}function zo(e){Dt=zt(e);try{window.localStorage.setItem(rs,JSON.stringify(Dt))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Dt,null,2)).catch(()=>{})}catch{}js()}function Wr(e){let t=[],n=(s,o,r,i)=>{let d=(o||"").trim();d&&t.push({edgeKind:s,target:d,branchName:r,exitName:i})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let s of e.branches||[])n("decisionBranch",s.target,s.name);for(let[s,o]of Object.entries(e.exits||{}))n("subflowExit",o,void 0,s);return t}function Fr(e){let t=new Set,n=JSON.stringify(e),s=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,o;for(;(o=s.exec(n))!==null;)t.add(o[1]);let r=i=>{if(!i)return;let d=/\binputs\.([a-zA-Z0-9_-]+)/g,h;for(;(h=d.exec(i))!==null;)t.add(h[1])};for(let i of e){r(i.when);for(let d of i.parallelBranches||[])r(d.when)}return t}function _s(e,t,n){let s=new Set(t),o=(e.steps||[]).filter(T=>s.has(T.id));if(o.length===0)return null;let r=new Map,i=new Map;for(let T of o)r.set(T.id,0),i.set(T.id,[]);let d=[];for(let T of o)for(let E of Wr(T))s.has(E.target)?E.target!==T.id&&(i.get(T.id).push(E.target),r.set(E.target,(r.get(E.target)||0)+1)):mn(E.target)||d.push({fromStepId:T.id,edgeKind:E.edgeKind,branchName:E.branchName,exitName:E.exitName,originalTarget:E.target});let h=o.filter(T=>(r.get(T.id)||0)===0).map(T=>T.id),u=[],c=[...h],g=new Set(c),m=new Map(r);for(;c.length>0;){let T=c.shift();u.push(T);for(let E of i.get(T)||[]){let S=(m.get(E)||1)-1;m.set(E,S),S<=0&&!g.has(E)&&(g.add(E),c.push(E))}}for(let T of o)g.has(T.id)||u.push(T.id);let f=new Map(o.map(T=>[T.id,T])),P=u.map(T=>zt(f.get(T))),O=Fr(P),x={};for(let T of O)e.inputs&&e.inputs[T]&&(x[T]=zt(e.inputs[T]));return{type:Uo,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:P,referencedInputs:x,entryStepIds:h.length>0?h:[P[0].id],danglingEdges:d}}function No(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function qo(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let s=e.slice(0,n);if(t[s])return`${t[s]}${e.slice(n)}`}return e}function Ko(e,t){let n=Object.keys(t).filter(i=>t[i]!==i);if(n.length===0)return e;n.sort((i,d)=>d.length-i.length);let s=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(No).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),o=new RegExp(`(\\bsteps\\.)(${n.map(No).join("|")})(\\.|\\/)`,"g"),r=(i,d)=>{if(typeof i=="string"){let h=i.replace(s,(u,c,g,m)=>`${c}${t[g]||g}${m}`);return d==="expression"&&(h=h.replace(o,(u,c,g,m)=>`${c}${t[g]||g}${m}`)),h}if(Array.isArray(i))return d==="stepIds"?i.map(h=>typeof h=="string"?qo(h,t):r(h)):i.map(h=>r(h));if(i&&typeof i=="object"){let h={};for(let[u,c]of Object.entries(i))u==="againstStepId"&&typeof c=="string"?h[u]=qo(c,t):h[u]=r(c,u);return h}return i};return r(e)}function Or(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let s=n.replace(/_\d+$/,""),o=2;for(;t.has(`${s}_${o}`);)o++;let r=`${s}_${o}`;return t.add(r),r}function Go(e,t,n={}){let s=zt(e);s.steps=s.steps||[],s.inputs=s.inputs||{};let o=new Set(s.steps.map(E=>E.id)),r=new Set(o),i=new Set(t.steps.map(E=>E.id)),d={};for(let E of t.steps)d[E.id]=Or(E.id,r);let h={},u=(E,S,F,B,L)=>{let W=h[E]||[];W.push({fromStepId:E,edgeKind:S,branchName:B,exitName:L,originalTarget:F,suggestedTarget:o.has(F)?F:void 0}),h[E]=W},c=(E,S,F,B,L)=>{let W=(F||"").trim();if(W){if(mn(W))return W;if(i.has(W))return d[W];u(E,S,W,B,L)}},g=[];for(let E of t.steps){let S=Ko(zt(E),d),F=d[E.id];if(S.id=F,S.next&&(S.next=c(F,"next",S.next)),S.onApprove&&(S.onApprove=c(F,"onApprove",S.onApprove)),S.onReject&&(S.onReject=c(F,"onReject",S.onReject)),S.onPass&&(S.onPass=c(F,"onPass",S.onPass)),S.onFail&&(S.onFail=c(F,"onFail",S.onFail)),S.onMergeFail&&(S.onMergeFail=c(F,"onMergeFail",S.onMergeFail)),S.onMaxIterations&&(S.onMaxIterations=c(F,"onMaxIterations",S.onMaxIterations)),Array.isArray(S.branches)&&(S.branches=S.branches.map(B=>({...B,target:c(F,"decisionBranch",B.target,B.name)||""}))),S.exits&&typeof S.exits=="object"){let B={};for(let[L,W]of Object.entries(S.exits)){let v=c(F,"subflowExit",W,void 0,L);v&&(B[L]=v)}S.exits=B}g.push(S)}let m=null,f=t.entryStepIds[0]?d[t.entryStepIds[0]]:g[0]?.id;if(n.anchorStepId&&f){let E=s.steps.find(S=>S.id===n.anchorStepId);if(E){let S=ht(E.kind);S==="agent"||S==="parallel"?(E.next=f,m=E.id):S==="approval"?(E.onApprove=f,m=E.id):(S==="verify"||S==="publish")&&(E.onPass=f,m=E.id)}}s.steps.push(...g),!s.entry&&f&&(s.entry=f);let P=[];for(let[E,S]of Object.entries(t.referencedInputs||{}))s.inputs[E]||(s.inputs[E]=zt(S),P.push(E));let O=Object.entries(d).filter(([E,S])=>E!==S).length,x=Object.values(h).reduce((E,S)=>E+S.length,0),T=[`已粘贴 ${g.length} 个节点`];return O>0&&T.push(`重命名 ${O} 个冲突 ID`),P.length>0&&T.push(`自动导入 ${P.length} 个 inputs`),m&&T.push(`已接在 ${m} 后`),x>0&&T.push(`${x} 条外部悬空边待连线`),{nextDef:s,pastedStepIds:g.map(E=>E.id),renamedMap:d,importedInputNames:P,danglingByStep:h,anchoredFrom:m,summary:T.join(" · ")}}function Jo(e,t,n,s){let o=_s(e,t,e.id);if(!o||o.steps.length===0)return null;let r=new Set(o.steps.map(u=>u.id)),i=[],d=u=>{let c=u.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return i.includes(c)||i.push(c),c},h=zt(o.steps).map(u=>{let c=(g,m,f)=>{let P=(m||"").trim();return P?r.has(P)||mn(P)?P:d(f||(g==="onFail"||g==="onReject"?"fail":"done")):void 0};if(u.next&&(u.next=c("next",u.next)),u.onApprove&&(u.onApprove=c("onApprove",u.onApprove)),u.onReject&&(u.onReject=c("onReject",u.onReject)),u.onPass&&(u.onPass=c("onPass",u.onPass)),u.onFail&&(u.onFail=c("onFail",u.onFail)),u.onMergeFail&&(u.onMergeFail=c("onMergeFail",u.onMergeFail)),u.onMaxIterations&&(u.onMaxIterations=c("onMaxIterations",u.onMaxIterations)),u.exits&&typeof u.exits=="object"){let g={};for(let[m,f]of Object.entries(u.exits)){let P=c("subflowExit",f,m);P&&(g[m]=P)}u.exits=g}return Array.isArray(u.branches)&&(u.branches=u.branches.map(g=>{let m={...g,target:c("decisionBranch",g.target,g.name)||d(g.name||"done")};return delete m.startsNewRound,m})),u});return i.length===0&&i.push("done"),{schemaVersion:1,id:n,name:s||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:o.entryStepIds[0]||h[0].id,maxTotalSteps:25,inputs:o.referencedInputs,exits:i,steps:h}}function Qo(e,t,n){let s=n.trim();if(!s||s===t)return e;let o={[t]:s},r=Ko(zt(e),o);r.entry===t&&(r.entry=s),r.budgets?.onBudgetExceeded===t&&(r.budgets={...r.budgets,onBudgetExceeded:s});for(let i of r.steps||[]){if(i.id===t&&(i.id=s),i.next===t&&(i.next=s),i.onApprove===t&&(i.onApprove=s),i.onReject===t&&(i.onReject=s),i.onPass===t&&(i.onPass=s),i.onFail===t&&(i.onFail=s),i.onMergeFail===t&&(i.onMergeFail=s),i.onMaxIterations===t&&(i.onMaxIterations=s),Array.isArray(i.branches))for(let d of i.branches)d.target===t&&(d.target=s);if(i.exits)for(let d of Object.keys(i.exits))i.exits[d]===t&&(i.exits[d]=s)}return r}var Nr=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function at(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var Fe=(e,t)=>e.map(([n,s])=>`<option value="${a(n)}"${t===n?" selected":""}>${a(s)}</option>`).join(""),Ke=(e,t,n,s,o={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${o.type||"text"}"${o.cls?` class="${o.cls}"`:""} value="${a(String(n))}"${o.ph?` placeholder="${a(o.ph)}"`:""}${o.min!==void 0?` min="${o.min}"`:""}${o.max!==void 0?` max="${o.max}"`:""}${s?" disabled":""}/></label>`,Ne=(e,t,n,s,o="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${o?` ${o}`:""}${s?" disabled":""}>${n}</select></label>`;function Pt(e,t,n){let s=(t||"").trim(),o=[["","— 未连接 —"]],r=new Set(["","$escalate","$fail"]);for(let i of e.steps||[])i.id!==n&&(r.add(i.id),o.push([i.id,i.title?`${i.id} (${i.title})`:i.id]));if(e.kind?.toLowerCase()==="subflow")for(let i of e.exits||[])r.add(i),o.push([i,`出口: ${i}`]);return o.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),s&&!r.has(s)&&o.push([s,`${s} (未定义)`]),Fe(o,s)}function Yo(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function Xo(e,t,n,s){let o=e||[],r=o.map(h=>`<span class="wf-skill-tag"><span>${a(h)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${a(h)}" data-skill-prefix="${s}">×</button>`}</span>`).join(""),i=t.filter(h=>!o.includes(h.canonicalRef)&&!o.includes(h.bareId)),d=!n&&o.length<8?`<select class="wf-mini-select" data-add-skill="${s}"><option value="">+ 添加 Skill (${o.length}/8)…</option>${i.map(h=>`<option value="${a(h.canonicalRef)}">[${a(h.layer)}] ${a(h.name||h.bareId)} (${(h.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${s}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${s}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${r||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${d}</div>`}function Zo(e,t,n){let s=e||{},o=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${s.enabled?" checked":""}${o}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(s.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+Ne("模式 (mode)",`${n}KnowMode`,Fe([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],at(s.mode)),t)+Ne("范围 (scope)",`${n}KnowScope`,Fe([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],at(s.scope)),t)+'</div><div class="wf-insp-row">'+Ne("来源 (sourceKind)",`${n}KnowSource`,Fe(["all","lesson","task","audit","workflow"].map(r=>[r,r]),s.sourceKind||"all"),t)+Ke("分类 (category)",`${n}KnowCategory`,s.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+Ke("条数",`${n}KnowMaxItems`,s.maxItems??5,t,{type:"number",min:1,max:20})+Ke("字节",`${n}KnowMaxBytes`,s.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+Ke("查询词 (query)",`${n}KnowQuery`,s.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function zs(e,t,n){let s=t?" disabled":"",o=e.map((r,i)=>{let d=at(r.kind||"artifact_exists")||"artifact_exists",h="";if(d==="artifact_exists")h=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${i}" value="${a(r.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${s}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${i}"${s}>${Fe([["","scope: storage"],["workspace","workspace"],["auto","auto"]],at(r.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${i}"${r.nonEmpty?" checked":""}${s}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${i}" value="${a(r.minBytes!=null?String(r.minBytes):"")}" placeholder="minBytes (可选)"${s}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${i}" value="${a(r.maxBytes!=null?String(r.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${s}/></div>`;else if(d==="verdict")h=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${i}" value="${a(r.artifactPath||"")}" placeholder="产物路径 (可选)"${s}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${i}" value="${a((r.passValues||[]).join(","))}" placeholder="passValues"${s}/><input type="text" data-ck-field="failValues" data-ck-idx="${i}" value="${a((r.failValues||[]).join(","))}" placeholder="failValues"${s}/></div>`;else if(d==="reviewer_independent"){let u=r.requireCandidateMatchMode!=null?String(r.requireCandidateMatchMode).toLowerCase():"";h=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${i}" value="${a(r.againstStepId||"")}" placeholder="againstStepId (如 implement)"${s}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${i}" value="${a((r.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${s}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${i}"${r.requireDistinctReviewers!==!1?" checked":""}${s}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${i}"${s}>${Fe([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],u)}</select></div>`}else d==="test_passed"?h=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${i}" value="${a(r.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${s}/>`:d==="expression"&&(h=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${i}" value="${a(r.expression||"")}" placeholder="安全布尔表达式"${s}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${i}"${s}>${Fe(Nr,d)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${i}" data-ck-group="${n}">✕</button>`}</div>${h}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${o||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function ei(e){let t=[],n=()=>{for(let u of t)try{u.destroy()}catch{}t=[]},s=(u,c,g,m,f)=>{let P=u.querySelector(`[data-ck-container="${c}"]`);P&&(P.querySelector(`[data-ck-add="${c}"]`)?.addEventListener("click",()=>{f.onMutate(O=>m(O,[...g(O),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),P.querySelectorAll(`[data-ck-rm][data-ck-group="${c}"]`).forEach(O=>{O.onclick=()=>{let x=Number(O.dataset.ckRm);f.onMutate(T=>m(T,g(T).filter((E,S)=>S!==x)))}}),P.querySelectorAll("[data-ck-field]").forEach(O=>{O.onchange=()=>{let x=Number(O.dataset.ckIdx),T=O.dataset.ckField;f.onMutate(E=>{let S=[...g(E)];if(T==="kind"){let F=O.value.trim()||"artifact_exists";S[x]=F==="artifact_exists"?{kind:F,artifactPath:"",nonEmpty:!0}:{kind:F}}else{let F={...S[x]||{kind:"artifact_exists"}};if(T==="nonEmpty")F.nonEmpty=O.checked;else if(T==="requireDistinctReviewers")F.requireDistinctReviewers=O.checked;else if(T==="minBytes"||T==="maxBytes"){let B=O.value.trim(),L=B===""?void 0:Number(B);F[T]=L!==void 0&&Number.isFinite(L)&&L>=0?Math.floor(L):void 0}else if(T==="passValues"||T==="failValues"||T==="stepIds"){let B=O.value.split(",").map(L=>L.trim()).filter(Boolean);F[T]=B.length>0?B:void 0}else F[T]=O.value.trim()||void 0;S[x]=F}m(E,S)})}}))},o=(u,c,g,m,f,P)=>{if(f.readOnly){c&&(c.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${a(m||"继承默认模型")}</div>`);return}u&&Nt(u,f.boardState,{adapterName:g||"auto",model:m||""},{onSelectTier:O=>P(O),onOpenTierConfig:f.onOpenUserTierConfig}),c&&t.push(pt(c,{transport:f.transport,boardState:f.boardState,adapterName:g||f.boardState?.config?.defaultAdapter||"antigravity",value:m||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:O=>P(O||void 0)}))},r=(u,c,g,m)=>{e.querySelector(`#${u}KnowEnabled`)?.addEventListener("change",P=>{let O=P.target.checked;m.onMutate(x=>{g(x,O?{...c(x)||{},enabled:!0}:void 0)})});let f=(P,O)=>{let x=e.querySelector(`#${u}${P}`);x&&(x.onchange=()=>m.onMutate(T=>{let E={...c(T)||{},enabled:!0};O(E,x.value),g(T,E)}))};f("KnowMode",(P,O)=>{P.mode=O||void 0}),f("KnowScope",(P,O)=>{P.scope=O||void 0}),f("KnowSource",(P,O)=>{P.sourceKind=O||void 0}),f("KnowCategory",(P,O)=>{P.category=O.trim()||void 0}),f("KnowMaxItems",(P,O)=>{let x=Number(O);P.maxItems=Number.isFinite(x)&&x>=1?Math.floor(x):5}),f("KnowMaxBytes",(P,O)=>{let x=Number(O);P.maxBytes=Number.isFinite(x)&&x>=256?Math.floor(x):2048}),f("KnowQuery",(P,O)=>{P.query=O.trim()||void 0})},i=u=>{let{def:c,readOnly:g,skills:m,schema:f}=u,P=g?" disabled":"",O=c.defaults||{},x=O.knowledge||{},T=c.contextPrefix||{},E=c.budgets||{},S=(c.kind||"").toLowerCase()==="subflow",F=Object.entries(c.inputs||{}),B=c.exits||[],L=f?.availableAdapters?.length?f.availableAdapters:(u.boardState?.adapters||[]).map(k=>k.name),W=f?.verifyPresets?.length?f.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],v=(c.steps||[]).some(k=>ht(k.kind)==="verify"&&(k.verifyMode==="Command"||(k.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${c.steps?.length||0} 步骤</span></div><div class="action-bar">${g?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(g?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(v?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+Ke("名称","wfMetaName",c.name||"",g)+`<div class="wf-insp-row">${Ke("流程 ID","wfMetaId",c.id||"",g,{cls:"mono"})}${Ne("类型","wfMetaKind",Fe([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(c.kind||"workflow").toLowerCase()),g)}</div><div class="wf-insp-row">${Ne("入口步骤","wfMetaEntry",Fe((c.steps||[]).map(k=>[k.id,k.id]),c.entry||""),g)}${Ke("最大步数","wfMetaMaxSteps",c.maxTotalSteps??50,g,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${P}>${a(c.description||"")}</textarea></label></div>`+(S?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${Ke("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",E.maxTotalTokens??"",g,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${Ke("最大估算成本 USD","wfBudgetCost",E.maxEstimatedCostUsd??"",g,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+Ne("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",Pt(c,E.onBudgetExceeded),g)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${P}>${a((T.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${Ke("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",T.maxBytes??"",g,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${T.includeMissingHint?" checked":""}${P}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${Ne("默认 Adapter","wfDefAdapter",Fe([["","自动"],...L.map(k=>[k,k])],O.adapter||""),g)}${Ne("VerifyPreset","wfDefVerifyPreset",Fe([["","默认"],...W.map(k=>[k,k])],O.verifyPreset||""),g)}</div><div class="wf-insp-row">${Ne("Workspace","wfDefWorkspace",Fe([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],at(O.workspace)),g)}${Ne("Session","wfDefSession",Fe([["","未指定"],["reuse","reuse"],["fresh","fresh"]],at(O.session)),g)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${Xo(O.skills||[],m,g,"defaults")}</div>`+Zo(x,g,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(F.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':F.map(([k,M])=>`<div class="wf-kv-card" data-input-name="${a(k)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${a(k)}" value="${a(k)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${P}/><select data-in-field="type"${P}>${Fe([["string","string"],["boolean","boolean"],["number","number"]],M.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${M.required?" checked":""}${P}/>必填</label>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${a(k)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${a(M.default??"")}" placeholder="默认值"${P}/><input type="text" data-in-field="description" value="${a(M.description||"")}" placeholder="说明"${P}/></div></div>`).join(""))+"</div></div>"+(S?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${B.map(k=>`<span class="wf-skill-tag mono">${a(k)}${g?"":`<button type="button" class="wf-tag-x" data-rm-exit="${a(k)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>u.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),o(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),O.adapter||"",O.model||"",u,k=>{u.onMutate(M=>{M.defaults={...M.defaults||{},model:k}})}),g)return;let H=(k,M)=>{let $=e.querySelector(`#${k}`);$&&($.onchange=()=>u.onMutate(I=>M(I,$.value)))},N=k=>{k.budgets&&k.budgets.maxTotalTokens==null&&k.budgets.maxEstimatedCostUsd==null&&!k.budgets.onBudgetExceeded&&(k.budgets=void 0)},z=k=>{k.contextPrefix&&(!k.contextPrefix.files||k.contextPrefix.files.length===0)&&k.contextPrefix.maxBytes==null&&!k.contextPrefix.includeMissingHint&&(k.contextPrefix=void 0)};H("wfMetaName",(k,M)=>{k.name=M.trim()}),H("wfMetaId",(k,M)=>{M.trim()&&(k.id=M.trim())}),H("wfMetaKind",(k,M)=>{k.kind=M,M==="subflow"&&((!k.exits||k.exits.length===0)&&(k.exits=["done"]),k.budgets=void 0)}),H("wfMetaEntry",(k,M)=>{k.entry=M}),H("wfMetaMaxSteps",(k,M)=>{let $=Number(M);k.maxTotalSteps=Number.isFinite($)&&$>0?$:50}),H("wfMetaDesc",(k,M)=>{k.description=M.trim()}),H("wfBudgetTokens",(k,M)=>{k.budgets={...k.budgets||{},maxTotalTokens:Yo(M)??null},N(k)}),H("wfBudgetCost",(k,M)=>{k.budgets={...k.budgets||{},maxEstimatedCostUsd:Yo(M)??null},N(k)}),H("wfBudgetExceeded",(k,M)=>{k.budgets={...k.budgets||{},onBudgetExceeded:M.trim()||void 0},N(k)}),H("wfCtxPrefixFiles",(k,M)=>{let $=M.split(/[\n,]/).map(I=>I.trim()).filter(Boolean).slice(0,5);k.contextPrefix={...k.contextPrefix||{},files:$},z(k)}),H("wfCtxPrefixMaxBytes",(k,M)=>{let $=M.trim()===""?void 0:Number(M);k.contextPrefix={...k.contextPrefix||{},maxBytes:$!==void 0&&Number.isFinite($)?Math.floor($):void 0},z(k)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",k=>{let M=k.target.checked;u.onMutate($=>{$.contextPrefix={...$.contextPrefix||{},includeMissingHint:M||void 0},z($)})}),H("wfDefAdapter",(k,M)=>{k.defaults={...k.defaults||{},adapter:M||void 0}}),H("wfDefVerifyPreset",(k,M)=>{k.defaults={...k.defaults||{},verifyPreset:M||void 0}}),H("wfDefWorkspace",(k,M)=>{k.defaults={...k.defaults||{},workspace:M||void 0}}),H("wfDefSession",(k,M)=>{k.defaults={...k.defaults||{},session:M||void 0}}),r("wfDef",k=>k.defaults?.knowledge,(k,M)=>{k.defaults={...k.defaults||{},knowledge:M}},u);let G=k=>{let M=k.trim();M&&u.onMutate($=>{let I=[...$.defaults?.skills||[]];!I.includes(M)&&I.length<8&&I.push(M),$.defaults={...$.defaults||{},skills:I}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",k=>{G(k.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let k=e.querySelector('[data-add-custom-skill-input="defaults"]');k?.value.trim()&&G(k.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(k=>{k.onclick=()=>u.onMutate(M=>{M.defaults={...M.defaults||{},skills:(M.defaults?.skills||[]).filter($=>$!==k.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{u.onMutate(k=>{k.inputs=k.inputs||{};let M=Object.keys(k.inputs).length+1;for(;k.inputs[`param_${M}`];)M++;k.inputs[`param_${M}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(k=>{k.onclick=()=>u.onMutate(M=>{M.inputs&&delete M.inputs[k.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(k=>{let M=k.dataset.inputName,$=k.querySelector("[data-in-rename]");$&&($.onchange=()=>{let I=$.value.trim();if(!I||I===M){$.value=M;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(I)){C("输入参数名仅支持字母、数字、下划线和短横线"),$.value=M;return}if(c.inputs&&c.inputs[I]!==void 0){C(`输入参数 '${I}' 已存在`),$.value=M;return}u.onMutate(y=>{if(!y.inputs||y.inputs[M]===void 0)return;let D={};for(let[l,p]of Object.entries(y.inputs))D[l===M?I:l]=p;y.inputs=D})}),k.querySelectorAll("[data-in-field]").forEach(I=>{I.onchange=()=>u.onMutate(y=>{y.inputs=y.inputs||{};let D={...y.inputs[M]||{type:"string"}},l=I.dataset.inField;l==="required"?D.required=I.checked:l==="default"?D.default=I.value===""?void 0:I.value:l==="type"?D.type=I.value:l==="description"&&(D.description=I.value.trim()||void 0),y.inputs[M]=D})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{u.onMutate(k=>{k.exits=[...k.exits||[]];let M=k.exits.length+1;for(;k.exits.includes(`exit_${M}`);)M++;k.exits.push(`exit_${M}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(k=>{k.onclick=()=>u.onMutate(M=>{M.exits=(M.exits||[]).filter($=>$!==k.dataset.rmExit)})})},d=(u,c)=>{let{def:g,readOnly:m,skills:f,schema:P,subflows:O}=u,x=m?" disabled":"",T=ht(c.kind),E=u.danglingByStep[c.id]||[],S=P?.availableAdapters?.length?P.availableAdapters:(u.boardState?.adapters||[]).map(l=>l.name),F=P?.verifyPresets?.length?P.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],B=P?.checkPresets||[],L=at(c.verifyMode||c.mode||"test_queue")||"test_queue",W=at(c.deliverMode||c.mode||"auto")||"auto",v=at(c.publishMode||c.mode||"push_branch")||"push_branch",H=[...Object.keys(g.inputs||{}).map(l=>`{{inputs.${l}}}`),...(g.steps||[]).filter(l=>l.id!==c.id).slice(0,4).map(l=>`{{steps.${l.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],N=E.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${E.length} 条悬空出边</div>${E.map((l,p)=>`<div class="wf-dangling-row"><span><code>${a(l.edgeKind)}</code> 原→<code>${a(l.originalTarget)}</code></span><div class="action-bar">${!m&&l.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${p}">一键连向 ${a(l.suggestedTarget)}</button>`:""}${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${p}">忽略</button>`}</div></div>`).join("")}</div>`:"",z=T==="agent"||T==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${Ne("自动注入 Diff (includeDiff)","wfStepIncludeDiff",Fe([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],at(c.includeDiff)),m)}${Ke("Diff 上限字节","wfStepDiffMaxBytes",c.diffMaxBytes??"",m,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",G="";if(T==="agent"){let l=c.outputs||[];G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${Ne("Adapter","wfStepAdapter",Fe([["","继承"],...S.map(p=>[p,p])],c.adapter||""),m)}${Ne("Workspace","wfStepWorkspace",Fe([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],at(c.workspace)),m)}${Ne("Session","wfStepSession",Fe([["","继承"],["reuse","reuse"],["fresh","fresh"]],at(c.session)),m)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${Xo(c.skills||[],f,m,"step")}</div>`+Zo(c.knowledge,m,"wfStep")+z+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(m?"":`<div class="wf-var-chips">${H.map(p=>`<button type="button" class="wf-var-chip mono" data-insert-var="${a(p)}">${a(p)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${x}>${a(c.prompt||"")}</textarea><div class="wf-insp-row">${Ne("证据类型","wfStepEvidence",Fe(["","none","plan","review","code","walkthrough","artifact"].map(p=>[p,p||"默认"]),at(c.evidenceKind)),m)}${Ne("治理桥接","wfStepBridge",Fe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(p=>[p,p||"无"]),at(c.governanceBridge)),m)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(l.map((p,w)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${w}" value="${a(p.path)}" placeholder="plan.md"${x}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${w}"${p.required!==!1?" checked":""}${x}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${w}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${Ne("匹配模式","wfExitMatch",Fe([["all","all (全部满足)"],["any","any (任一满足)"]],(c.exitConditions?.match||"all").toLowerCase()),m)}${Ke("最大拒退","wfExitMaxRej",c.exitConditions?.maxRejections??3,m,{type:"number",min:1,max:10})}</div>${zs(c.exitConditions?.checks||[],m,"exit")}</div>`}else if(T==="parallel"){let l=c.parallelBranches||[],p=at(c.joinMode||"all")||"all";G=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${l.length}/6)</span>${!m&&l.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${a(c.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+Ne("汇合策略 (joinMode)","wfParallelJoinMode",Fe([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],p),m)+'<div class="wf-kv-list" style="margin-top:4px;">'+(l.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':l.map((w,U)=>`
              <details class="wf-parallel-branch-editor" ${U===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${a(w.id||`branch_${U+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(w.title||"")}</span>
                  ${w.model?`<span class="tag">${a(w.model)}</span>`:""}
                  ${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${U}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${U}" value="${a(w.id)}"${x}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${U}" value="${a(w.title||"")}" placeholder="独立评审 A"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${U}" value="${a(w.adapter||"")}" placeholder="继承或 {{inputs.*}}"${x}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${U}" value="${a(w.model||"")}" placeholder="pro / flash / {{inputs.*}}"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${U}" value="${a(w.when||"")}" placeholder="可选 inputs.* 表达式"${x}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${U}"${x}>${Fe([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],at(w.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${U}" value="${a(w.diffMaxBytes!=null?String(w.diffMaxBytes):"")}" placeholder="16384"${x}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${U}"${x}>${Fe(["","none","plan","review","code","walkthrough","artifact"].map(j=>[j,j||"默认"]),at(w.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${U}"${x}>${Fe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(j=>[j,j||"无"]),at(w.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${U}" value="${a((w.skills||[]).join(", "))}" placeholder="可选"${x}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${U}" value="${a((w.outputs||[]).map(j=>j.path).join(", "))}" placeholder="review-a.md"${x}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${U}" placeholder="输入该并行分支的独立审阅/分析指令..."${x}>${a(w.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${zs(w.exitConditions?.checks||[],m,`pb_exit_${U}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(T==="approval")G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${x}>${a(c.prompt||"")}</textarea></label>${Ke("关联产物路径（逗号分隔）","wfStepArtifacts",(c.artifactPaths||[]).join(", "),m,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${c.requireNoteOnReject?" checked":""}${x}/>驳回时必须填写原因说明</label></div>`;else if(T==="verify"){let l=c.checks?.length?c.checks:c.check?.checks||[],p=[["","— 选择预设 —"],...B.map(w=>[w.name,w.description?`${w.name} · ${w.description}`:w.name])];c.checkPreset&&!B.some(w=>w.name===c.checkPreset)&&p.push([c.checkPreset,c.checkPreset]),G='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+Ne("验证模式 (mode)","wfVerifyMode",Fe([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],L),m)+(L==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(L==="test_queue"?`<div class="wf-insp-row">${Ne("VerifyPreset","wfStepVerifyPreset",Fe([["","默认"],...F.map(w=>[w,w])],c.verifyPreset||""),m)}${Ke("Filter","wfStepFilter",c.filter||"",m,{cls:"mono"})}</div>`:"")+(L==="check_preset"?Ne("CheckPreset","wfStepCheckPreset",Fe(p,c.checkPreset||""),m):"")+(L==="check"?`${Ne("匹配模式","wfVerifyMatch",Fe([["all","all"],["any","any"]],(c.match||c.check?.match||"all").toLowerCase()),m)}${zs(l,m,"verify")}`:"")+(L==="command"?`${Ke("命令 (command)","wfStepCommand",c.command||"",m,{cls:"mono"})}<div class="wf-insp-row">${Ke("工作目录","wfStepWorkDir",c.workingDirectory||"",m,{cls:"mono"})}${Ke("超时(秒)","wfStepTimeout",c.timeoutSeconds??300,m,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(T==="decision"){let l=c.branches||[];G=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${x}>${a(c.prompt||"")}</textarea></label>`+z+'<div class="wf-kv-list">'+(l.map((p,w)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${w}" value="${a(p.name)}" placeholder="分支名"${x}/><select data-br-field="role" data-br-idx="${w}"${x}>${Fe([["pass","pass"],["fail","fail"],["escalate","escalate"]],(p.role||"pass").toLowerCase())}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${w}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${w}"${x}>${Pt(g,p.target,c.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${w}"${p.countsTowardLoop??p.role?.toLowerCase()==="fail"?" checked":""}${x}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${w}"${p.startsNewRound?" checked":""}${x}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(T==="publish")G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${Ne("发布模式","wfPublishMode",Fe([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],v),m)}<div class="wf-insp-row">${Ke("目标分支","wfStepTargetBranch",c.targetBranch||"",m,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${Ke("远端分支","wfStepRemoteBranch",c.remoteBranch||"",m,{cls:"mono"})}</div></div>`;else if(T==="deliver")G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${Ne("交付模式","wfDeliverMode",Fe([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],W),m)}<div class="wf-insp-row">${Ke("目标分支","wfStepTargetBranch",c.targetBranch||"",m,{cls:"mono",ph:"默认主干"})}${Ke("Walkthrough","wfStepWalkthrough",c.walkthroughPath||"",m,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${c.pushBranch?" checked":""}${x}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${x}>${a(c.summaryTemplate||"")}</textarea></label></div>`;else if(T==="subflow"){let l=[["","— 选择子流程 —"],...O.map(w=>[w.canonicalRef,`${w.name||w.bareId} (${w.canonicalRef})`])];c.uses&&!O.some(w=>w.canonicalRef===c.uses||w.bareId===c.uses)&&l.push([c.uses,c.uses]);let p=Object.entries(c.exits||{});G=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${Ne("引用子流程 (uses)","wfStepUses",Fe(l,c.uses||""),m)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${p.map(([w,U])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${a(w)}" value="${a(w)}" style="max-width:96px;"${x}/><select data-sf-exit="${a(w)}"${x}>${Pt(g,U,c.id)}</select>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${a(w)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let k=T!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${Ne("检查点 (checkpoint)","wfStepCheckpoint",Fe([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],at(c.checkpoint)),m)}${Ke("检查点标签","wfStepCheckpointLabel",c.checkpointLabel||"",m,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+Ke("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",c.resourceLock||"",m,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",M="";if(T==="agent"||T==="parallel"?M=Ne("下一步 (next)","",Pt(g,c.next,c.id),m,'data-edge-field="next"'):T==="approval"?M=`<div class="wf-insp-row">${Ne("批准 (onApprove)","",Pt(g,c.onApprove,c.id),m,'data-edge-field="onApprove"')}${Ne("驳回 (onReject)","",Pt(g,c.onReject,c.id),m,'data-edge-field="onReject"')}</div>`:T==="verify"||T==="publish"?M=`<div class="wf-insp-row">${Ne("通过 (onPass)","",Pt(g,c.onPass,c.id),m,'data-edge-field="onPass"')}${Ne("失败 (onFail)","",Pt(g,c.onFail,c.id),m,'data-edge-field="onFail"')}</div>`:T==="deliver"&&(M=Ne("合入失败 (onMergeFail)","",Pt(g,c.onMergeFail,c.id),m,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(c.title||c.id)}</strong><span class="tag">${a(T)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${m?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${N}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${Ke("步骤 ID（级联重命名）","wfStepId",c.id,m,{cls:"mono"})}${Ne("类型","wfStepKind",Fe(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(l=>[l,l]),T),m)}</div><div class="wf-insp-row">${Ke("显示标题","wfStepTitle",c.title||"",m,{ph:"步骤标题"})}${Ke("条件跳过 (when)","wfStepWhen",c.when||"",m,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+G+k+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${M}<div class="wf-insp-row" style="margin-top:4px;">${Ke("最大循环","wfStepMaxIter",c.maxIterations??"",m,{type:"number",min:1,max:50,ph:"无限制"})}${Ne("超限逃逸","",Pt(g,c.onMaxIterations,c.id),m,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(l=>{l.onclick=()=>{let p=E[Number(l.dataset.danglingConnect)];p?.suggestedTarget&&u.onResolveDangling(c.id,p,p.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(l=>{l.onclick=()=>u.onDismissDangling(c.id,Number(l.dataset.danglingDismiss))}),T==="agent"&&o(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),c.adapter||g.defaults?.adapter||"",c.model||"",u,l=>{u.onMutate(p=>{let w=p.steps.find(U=>U.id===c.id);w&&(w.model=l)})}),m)return;let $=l=>{u.onMutate(p=>{let w=p.steps.find(U=>U.id===c.id);w&&l(w)})},I=e.querySelector("#wfStepId");I&&(I.onchange=()=>{let l=I.value.trim();if(!(!l||l===c.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(l)){C("步骤 ID 仅支持字母、数字、下划线和短横线"),I.value=c.id;return}if(g.steps.some(p=>p.id===l)){C(`步骤 ID '${l}' 已存在`),I.value=c.id;return}u.onMutate(p=>{let w=Qo(p,c.id,l);p.entry=w.entry,p.budgets=w.budgets,p.steps=w.steps}),u.onSelectSteps([l])}});let y=(l,p)=>{let w=e.querySelector(`#${l}`);w&&(w.onchange=()=>$(U=>p(U,w.value)))};y("wfStepKind",(l,p)=>{l.kind=p,l.mode=void 0,l.verifyMode=void 0,l.deliverMode=void 0,l.publishMode=void 0,p==="verify"?l.mode="test_queue":p==="deliver"?l.mode="auto":p==="publish"?l.mode="push_branch":p==="parallel"&&(l.joinMode=l.joinMode||"all",(!l.parallelBranches||l.parallelBranches.length===0)&&(l.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),y("wfStepTitle",(l,p)=>{l.title=p.trim()||void 0}),y("wfStepWhen",(l,p)=>{l.when=p.trim()||void 0}),y("wfStepAdapter",(l,p)=>{l.adapter=p||void 0}),y("wfStepWorkspace",(l,p)=>{l.workspace=p||void 0}),y("wfStepSession",(l,p)=>{l.session=p||void 0}),y("wfStepPrompt",(l,p)=>{l.prompt=p||void 0}),y("wfStepEvidence",(l,p)=>{l.evidenceKind=p||void 0}),y("wfStepBridge",(l,p)=>{l.governanceBridge=p||void 0}),y("wfStepCheckpoint",(l,p)=>{l.checkpoint=p||void 0}),y("wfStepCheckpointLabel",(l,p)=>{l.checkpointLabel=p.trim()||void 0}),y("wfStepIncludeDiff",(l,p)=>{l.includeDiff=p||void 0}),y("wfStepDiffMaxBytes",(l,p)=>{let w=p.trim()===""?void 0:Number(p);l.diffMaxBytes=w!==void 0&&Number.isFinite(w)&&w>=1024?Math.floor(w):void 0}),y("wfStepResourceLock",(l,p)=>{l.resourceLock=p.trim()||void 0}),y("wfParallelJoinMode",(l,p)=>{l.joinMode=p||"all"}),y("wfStepArtifacts",(l,p)=>{l.artifactPaths=p.split(",").map(w=>w.trim()).filter(Boolean)}),y("wfVerifyMode",(l,p)=>{l.mode=p,l.verifyMode=void 0}),y("wfStepVerifyPreset",(l,p)=>{l.verifyPreset=p||void 0}),y("wfStepFilter",(l,p)=>{l.filter=p.trim()||void 0}),y("wfStepCheckPreset",(l,p)=>{l.checkPreset=p||void 0}),y("wfVerifyMatch",(l,p)=>{l.match=p}),y("wfStepCommand",(l,p)=>{l.command=p.trim()||void 0}),y("wfStepWorkDir",(l,p)=>{l.workingDirectory=p.trim()||void 0}),y("wfStepTimeout",(l,p)=>{l.timeoutSeconds=Number(p)||void 0}),y("wfPublishMode",(l,p)=>{l.mode=p,l.publishMode=void 0}),y("wfDeliverMode",(l,p)=>{l.mode=p,l.deliverMode=void 0}),y("wfStepTargetBranch",(l,p)=>{l.targetBranch=p.trim()||void 0}),y("wfStepRemoteBranch",(l,p)=>{l.remoteBranch=p.trim()||void 0}),y("wfStepWalkthrough",(l,p)=>{l.walkthroughPath=p.trim()||void 0}),y("wfStepSummaryTpl",(l,p)=>{l.summaryTemplate=p||void 0}),y("wfStepUses",(l,p)=>{l.uses=p||void 0}),y("wfStepMaxIter",(l,p)=>{let w=Number(p);l.maxIterations=Number.isFinite(w)&&w>=1?w:void 0}),y("wfExitMatch",(l,p)=>{l.exitConditions={...l.exitConditions||{},match:p}}),y("wfExitMaxRej",(l,p)=>{l.exitConditions={...l.exitConditions||{},maxRejections:Number(p)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",l=>$(p=>{p.requireNoteOnReject=l.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",l=>$(p=>{p.pushBranch=l.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(l=>{l.onclick=()=>{let p=e.querySelector("#wfStepPrompt"),w=l.dataset.insertVar||"";if(!p||!w)return;let U=p.selectionStart??p.value.length,j=p.selectionEnd??p.value.length;p.value=p.value.slice(0,U)+w+p.value.slice(j),p.focus(),p.setSelectionRange(U+w.length,U+w.length),$(b=>{b.prompt=p.value})}});let D=l=>{let p=l.trim();p&&$(w=>{let U=[...w.skills||[]];!U.includes(p)&&U.length<8&&U.push(p),w.skills=U})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",l=>{D(l.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let l=e.querySelector('[data-add-custom-skill-input="step"]');l?.value.trim()&&D(l.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(l=>{l.onclick=()=>$(p=>{p.skills=(p.skills||[]).filter(w=>w!==l.dataset.rmSkill)})}),T==="agent"&&r("wfStep",l=>l.steps.find(p=>p.id===c.id)?.knowledge,(l,p)=>{let w=l.steps.find(U=>U.id===c.id);w&&(w.knowledge=p)},u),T==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>$(l=>{let p=[...l.parallelBranches||[]];if(p.length>=6)return;let w=p.length+1;for(;p.some(U=>U.id===`branch_${w}`);)w++;p.push({id:`branch_${w}`,title:`并行分支 ${w}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),l.parallelBranches=p})),e.querySelectorAll("[data-pb-rm]").forEach(l=>{l.onclick=p=>{p.preventDefault(),p.stopPropagation();let w=Number(l.dataset.pbRm);$(U=>{U.parallelBranches=(U.parallelBranches||[]).filter((j,b)=>b!==w)})}}),e.querySelectorAll("[data-pb-field]").forEach(l=>{l.onchange=()=>{let p=Number(l.dataset.pbIdx),w=l.dataset.pbField,U=l.value;$(j=>{let b=[...j.parallelBranches||[]],R=b[p];if(R){if(w==="id"){let A=U.trim();if(!A||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(A)){C("分支 ID 仅支持字母、数字、下划线和短横线"),l.value=R.id;return}if(b.some((_,Z)=>Z!==p&&_.id===A)){C(`并行分支 ID '${A}' 已存在`),l.value=R.id;return}R.id=A}else if(w==="diffMaxBytes"){let A=U.trim()===""?void 0:Number(U);R.diffMaxBytes=A!==void 0&&Number.isFinite(A)&&A>=1024?Math.floor(A):void 0}else w==="skills"?R.skills=U.split(",").map(A=>A.trim()).filter(Boolean).slice(0,8):w==="outputs"?R.outputs=U.split(",").map(A=>A.trim()).filter(Boolean).map(A=>({path:A,required:!0})):w==="prompt"?R.prompt=U||void 0:R[w]=U.trim()||void 0;j.parallelBranches=b}})}}),(c.parallelBranches||[]).forEach((l,p)=>{s(e,`pb_exit_${p}`,w=>w.steps.find(U=>U.id===c.id)?.parallelBranches?.[p]?.exitConditions?.checks||[],(w,U)=>{let j=w.steps.find(b=>b.id===c.id)?.parallelBranches?.[p];j&&(j.exitConditions=U.length>0?{...j.exitConditions||{},checks:U}:void 0)},u)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>$(l=>{l.outputs=[...l.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(l=>{l.onchange=()=>$(p=>{p.outputs?.[Number(l.dataset.outPath)]&&(p.outputs[Number(l.dataset.outPath)].path=l.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(l=>{l.onchange=()=>$(p=>{p.outputs?.[Number(l.dataset.outReq)]&&(p.outputs[Number(l.dataset.outReq)].required=l.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(l=>{l.onclick=()=>$(p=>{p.outputs=(p.outputs||[]).filter((w,U)=>U!==Number(l.dataset.outRm))})}),s(e,"exit",l=>l.steps.find(p=>p.id===c.id)?.exitConditions?.checks||[],(l,p)=>{let w=l.steps.find(U=>U.id===c.id);w&&(w.exitConditions=p.length>0?{...w.exitConditions||{},checks:p}:void 0)},u),s(e,"verify",l=>{let p=l.steps.find(w=>w.id===c.id);return p?.checks?.length?p.checks:p?.check?.checks||[]},(l,p)=>{let w=l.steps.find(U=>U.id===c.id);w&&(w.checks=p,w.check=void 0)},u),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>$(l=>{l.branches=[...l.branches||[],{name:`branch_${(l.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(l=>{l.onclick=()=>$(p=>{p.branches=(p.branches||[]).filter((w,U)=>U!==Number(l.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(l=>{l.onchange=()=>$(p=>{let w=p.branches?.[Number(l.dataset.brIdx)];if(!w)return;let U=l.dataset.brField;U==="countsTowardLoop"?w.countsTowardLoop=l.checked:U==="startsNewRound"?w.startsNewRound=l.checked||void 0:U==="name"?w.name=l.value.trim():U==="role"?w.role=l.value:U==="target"&&(w.target=l.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>$(l=>{l.exits={...l.exits||{}};let p=Object.keys(l.exits).length+1,w=p===1?"done":`exit_${p}`;for(;l.exits[w]!==void 0;)p++,w=`exit_${p}`;l.exits[w]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(l=>{l.onchange=()=>{let p=l.dataset.sfExitRename,w=l.value.trim();if(!w||w===p){l.value=p;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(w)){C("出口名仅支持字母、数字、下划线和短横线"),l.value=p;return}if(c.exits&&c.exits[w]!==void 0){C(`出口 '${w}' 已存在`),l.value=p;return}$(U=>{if(!U.exits||U.exits[p]===void 0)return;let j={};for(let[b,R]of Object.entries(U.exits))j[b===p?w:b]=R;U.exits=j})}}),e.querySelectorAll("[data-sf-exit]").forEach(l=>{l.onchange=()=>$(p=>{p.exits={...p.exits||{},[l.dataset.sfExit]:l.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(l=>{l.onclick=()=>$(p=>{p.exits&&delete p.exits[l.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(l=>{l.onchange=()=>$(p=>{p[l.dataset.edgeField]=l.value||void 0})})},h=u=>{let{def:c,selectedStepIds:g,readOnly:m,skills:f}=u,P=new Set(g),O=(c.steps||[]).filter(T=>P.has(T.id)),x=O.filter(T=>ht(T.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${O.length} 个节点</strong>${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${O.map(T=>`<span class="tag mono">${a(T.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${O.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${m?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!m&&x>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${x} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${f.map(T=>`<option value="${a(T.canonicalRef)}">[${a(T.layer)}] ${a(T.name||T.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>u.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(T=>{T.onclick=()=>{let E=T.dataset.batchTier||void 0;u.onMutate(S=>{for(let F of S.steps)P.has(F.id)&&ht(F.kind)==="agent"&&(F.model=E)}),C(`已批量设置 ${x} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",T=>{let E=T.target.value;E&&(u.onMutate(S=>{for(let F of S.steps)if(P.has(F.id)&&ht(F.kind)==="agent"){let B=[...F.skills||[]];!B.includes(E)&&B.length<8&&B.push(E),F.skills=B}}),C(`已向 ${x} 个节点追加 Skill`))})};return{render(u){if(n(),u.selectedStepIds.length>1)h(u);else if(u.selectedStepIds.length===1){let c=(u.def.steps||[]).find(g=>g.id===u.selectedStepIds[0]);c?d(u,c):i(u)}else i(u)},destroy(){n()}}}function ti(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function ni(e,t,n={}){let{state:s}=e,o=null,r=null,i=null,d=null,h=null,u=()=>!!(o&&o.querySelector(".wf-studio")),c=()=>{if(!o)return;let v=o.querySelector("#wfStudioList");if(!v)return;let H=s.searchQuery.trim().toLowerCase(),N=s.workflows.filter(z=>!s.includeShadowed&&z.shadowedBy||s.layerFilter&&z.layer!==s.layerFilter||s.kindFilter&&z.kind!==s.kindFilter?!1:H?`${z.canonicalRef} ${z.bareId} ${z.name} ${z.description}`.toLowerCase().includes(H):!0);if(N.length===0){v.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}v.innerHTML=N.map(z=>`
        <button type="button" class="wf-lib-item ${s.selectedRef===z.canonicalRef&&!s.isNewDraft?"is-selected":""}" data-studio-ref="${a(z.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(z.name||z.bareId)}</strong>
            ${ti(z.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${a(z.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${z.kind==="Subflow"?"子流程":"主流程"}</span>
            ${z.isReadOnly?'<span class="tag">只读</span>':""}
            ${z.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${z.shadowedBy?`<span class="tag tag-warn">被 ${a(z.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),v.querySelectorAll("[data-studio-ref]").forEach(z=>{z.onclick=()=>{let G=z.dataset.studioRef;G&&e.loadWorkflowByRef(G)}})},g=()=>{if(!o)return;let v=o.querySelector("#wfClipboardTray");if(!v)return;let H=Nn();if(!H){v.classList.add("hidden"),v.innerHTML="";return}let N=s.selectedStepIds.length===1;v.classList.remove("hidden"),v.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${H.steps.length}</strong> 个节点 <span class="text-muted mono">(${a(H.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${N?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${a(s.selectedStepIds[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,v.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!1)}),v.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!0)}),v.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{_o()})},m=()=>{if(!o)return;let v=o.querySelector("#wfDiskConflictBanner");if(v){if(!s.diskConflictSha){v.classList.add("hidden"),v.innerHTML="";return}v.classList.remove("hidden"),v.innerHTML=`
      <span>⚠ 磁盘版本已更新${s.isDirty?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${s.isDirty?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,v.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{s.selectedRef&&e.loadWorkflowByRef(s.selectedRef,!0)}),v.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!0)}),v.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{s.diskConflictIgnoredSha=s.diskConflictSha,s.diskConflictSha=null,m()})}},f=()=>{if(!o)return;let v=o.querySelector("#wfStudioDiagBar");if(!v)return;if(s.diagnostics.length===0){v.classList.add("hidden"),v.innerHTML="";return}let H=s.diagnostics.filter(N=>!N.isWarning).length;v.classList.remove("hidden"),v.innerHTML=`
      <div class="wf-diag-chips">
        ${s.diagnostics.slice(0,6).map(N=>`
          <button type="button" class="wf-diag-chip ${N.isWarning?"is-warn":"is-err"}" data-diag-step="${a(N.stepId||"")}" title="${a(N.message)}">
            ${N.isWarning?"⚠":"✕"} [${a(N.code)}] ${N.stepId?`${a(N.stepId)}: `:""}${a(N.message)}
          </button>
        `).join("")}
        ${s.diagnostics.length>6?`<span class="text-muted" style="font-size:11px;">+${s.diagnostics.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${H>0?`${H} 错误`:"仅警告"}</span>
    `,v.querySelectorAll("[data-diag-step]").forEach(N=>{N.onclick=()=>{let z=N.dataset.diagStep?.split("/")[0];!z||!s.draftDef||s.draftDef.steps.some(G=>G.id===z)&&(s.selectedStepIds=[z],s.activePane="canvas",F(!1),r?.centerOnNodes([z]))}})},P=()=>{if(!o)return;let v=o.querySelector("#wfStudioTitle"),H=o.querySelector("#wfStudioMeta");v&&(v.innerHTML=`
        <span>${a(s.draftDef?.name||s.draftDef?.id||"未选择工作流")}</span>
        ${s.isDirty?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${ti(s.loadedLayer)}
        ${s.loadedReadOnly?'<span class="tag">只读</span>':""}
      `),H&&(H.textContent=s.selectedRef||(s.draftDef?`${s.draftScope}:${s.draftDef.id} (草稿)`:""));let N=o.querySelector("#wfUndoBtn"),z=o.querySelector("#wfRedoBtn");N&&(N.disabled=s.loadedReadOnly||s.undoStack.length===0),z&&(z.disabled=s.loadedReadOnly||s.redoStack.length===0);let G=o.querySelector("#wfSaveBtn"),k=o.querySelector("#wfForkBtn"),M=o.querySelector("#wfDeleteBtn"),$=o.querySelector("#wfRunLocalBtn"),I=o.querySelector("#wfSaveScopeSel");if(G&&(G.classList.toggle("hidden",s.loadedReadOnly),G.disabled=s.hasCommandVerify&&t.mode==="mcp"),k&&k.classList.toggle("hidden",!s.loadedReadOnly),M&&M.classList.toggle("hidden",s.loadedReadOnly||s.isNewDraft||!s.selectedRef),$){let p=!!(s.selectedRef&&!s.isDirty&&s.sessionLocalCompatible&&(s.draftDef?.kind||"workflow").toLowerCase()!=="subflow");$.classList.toggle("hidden",!p)}if(I){I.classList.toggle("hidden",s.loadedReadOnly);let p=I.querySelector('option[value="repo"]');p&&(p.disabled=!s.hasRepoLibrary),I.value=s.draftScope}let y=o.querySelector("#wfTrustBar");if(y){y.classList.toggle("hidden",!s.hasCommandVerify||s.loadedReadOnly);let p=y.querySelector("#wfStudioTrustCommandVerify"),w=y.querySelector("#wfStudioTrustHint");p&&(p.disabled=t.mode==="mcp",p.checked=s.trustCommandVerify),w&&(w.textContent=t.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}o.querySelectorAll("[data-studio-pane]").forEach(p=>{p.classList.toggle("active",p.dataset.studioPane===s.activePane)}),o.querySelectorAll("[data-graph-mode]").forEach(p=>{p.classList.toggle("active",p.dataset.graphMode===s.graphViewMode)});let D=o.querySelector("#wfDirToggleBtn");D&&(D.textContent=s.direction==="TD"?"方向: 纵向":"方向: 横向");let l=o.querySelector("#wfToolToggleBtn");l&&(l.textContent=s.interactionTool==="pan"?"抓手":"框选"),g()},O=()=>{if(!o)return;let v=o.querySelector("#wfStudioYamlEditor");v&&(v.readOnly=s.loadedReadOnly,document.activeElement!==v&&(v.value=s.draftYaml));let H=o.querySelector("#wfStudioMermaidPre");H&&(H.textContent=s.preview?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),f(),P()},x=()=>{if(!o)return;let v=o.querySelector(".wf-studio");v&&(v.classList.toggle("is-lib-open",s.libraryDrawerOpen),v.classList.toggle("is-sheet-open",s.narrowSheetOpen))},T=()=>{if(!i||!s.draftDef)return;let v=s.workflows.filter(H=>H.kind==="Subflow");i.render({transport:t,boardState:s.boardState,def:s.draftDef,selectedStepIds:s.selectedStepIds,readOnly:s.loadedReadOnly,skills:s.skills,schema:s.schema,subflows:v,danglingByStep:s.danglingByStep,onMutate:(H,N)=>{e.mutateDefinition(H,N)},onSelectSteps:H=>{s.selectedStepIds=H,S()},onResolveDangling:(H,N,z)=>e.handleResolveDangling(H,N,z),onDismissDangling:(H,N)=>e.handleDismissDangling(H,N),onCopySelection:()=>e.handleCopySelection(),onDeleteSelection:()=>{e.handleDeleteSelection()},onSaveAsSubflow:()=>{e.handleSaveAsSubflow()},onForkWorkflow:()=>{e.forkCurrentToCustom()},onOpenUserTierConfig:n.onOpenUserTierConfig,onCloseSheet:()=>{s.narrowSheetOpen=!1,x()}})},E=(v=!1)=>{if(o){if(r&&(s.draftDef||s.preview)){let H=s.graphViewMode==="flattened"&&s.preview?Qt(s.preview,s.draftDef,s.diagnostics):s.draftDef?Ea(s.draftDef,s.diagnostics,s.danglingByStep):Qt(s.preview,null,s.diagnostics);r.render(H,{direction:s.direction,readOnly:s.loadedReadOnly||s.graphViewMode==="flattened",selectedStepIds:s.selectedStepIds,selectedEdgeId:s.selectedEdge?.id||null,fitIfFirst:v})}g()}},S=(v=!1)=>{o&&(E(v),T())},F=(v=!1)=>{o&&(o.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",s.activePane!=="canvas"),o.querySelector("#wfPaneYaml")?.classList.toggle("hidden",s.activePane!=="yaml"),o.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",s.activePane!=="mermaid"),c(),P(),m(),O(),S(v),x())},B=()=>`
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
          <input id="wfStudioSearch" type="text" value="${a(s.searchQuery)}" placeholder="搜索 ID / 名称 / 描述..." />
          <div class="wf-insp-row">
            <select id="wfStudioLayerFilter">
              <option value="">全部层级</option>
              <option value="Repo" ${s.layerFilter==="Repo"?"selected":""}>仓库 (Repo)</option>
              <option value="Global" ${s.layerFilter==="Global"?"selected":""}>全局 (Global)</option>
              <option value="Builtin" ${s.layerFilter==="Builtin"?"selected":""}>内置 (Builtin)</option>
            </select>
            <select id="wfStudioKindFilter">
              <option value="">全部类型</option>
              <option value="Workflow" ${s.kindFilter==="Workflow"?"selected":""}>主流程</option>
              <option value="Subflow" ${s.kindFilter==="Subflow"?"selected":""}>子流程</option>
            </select>
          </div>
          <label class="checkbox-inline" style="font-size:11px;">
            <input id="wfStudioIncludeShadowed" type="checkbox" ${s.includeShadowed?"checked":""} />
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
  `,L=v=>{let H=v.querySelector("#wfPaneCanvas"),N=v.querySelector("#wfStudioInspector");r=fn(H,{mode:"studio",direction:s.direction,readOnly:s.loadedReadOnly,initialViewport:s.savedViewport,onSelectionChange:(y,D)=>{s.selectedStepIds=y,s.selectedEdge=D,y.length>0&&v.clientWidth<720&&(s.narrowSheetOpen=!0,x()),T(),g()},onConnectPort:(y,D,l)=>{e.handleConnectPort(y,D,l)},onDeleteEdge:y=>{s.selectedEdge=y,e.handleDeleteSelection()},onNodeDoubleClick:y=>{s.selectedStepIds=[y],s.narrowSheetOpen=!0,x(),T()},onViewportChange:y=>{s.savedViewport=y}}),r.setInteractionTool(s.interactionTool),i=ei(N);let z=v.querySelector("#wfStudioSearch");z.oninput=()=>{s.searchQuery=z.value,c()};let G=v.querySelector("#wfStudioLayerFilter");G.onchange=()=>{s.layerFilter=G.value,c()};let k=v.querySelector("#wfStudioKindFilter");k.onchange=()=>{s.kindFilter=k.value,c()};let M=v.querySelector("#wfStudioIncludeShadowed");M.onchange=()=>{s.includeShadowed=M.checked,c()},v.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("workflow")}),v.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("subflow")}),v.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Kt(),e.loadCatalog()}),v.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!s.libraryDrawerOpen,x()}),v.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,x()}),v.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,x()}),v.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{s.narrowSheetOpen=!s.narrowSheetOpen,x()}),v.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!1)}),v.querySelector("#wfForkBtn")?.addEventListener("click",()=>{e.forkCurrentToCustom()}),v.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{e.handleDeleteWorkflow()}),v.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{s.selectedRef&&n.onStartSessionLocal?.(s.selectedRef)}),v.querySelector("#wfSaveScopeSel")?.addEventListener("change",y=>{let D=y.target.value;s.draftScope=D==="repo"&&s.hasRepoLibrary?"repo":"global"}),v.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",y=>{s.trustCommandVerify=y.target.checked}),v.querySelectorAll("[data-studio-pane]").forEach(y=>{y.onclick=()=>{let D=y.dataset.studioPane;if(D===s.activePane)return;let l=s.activePane==="yaml";s.activePane=D,F(!1),l&&s.isDirty&&e.syncFromYaml()}}),v.querySelectorAll("[data-graph-mode]").forEach(y=>{y.onclick=()=>{let D=y.dataset.graphMode;D!==s.graphViewMode&&(s.graphViewMode=D,D==="flattened"&&!s.preview&&s.draftDef?e.syncFromDefinition(!0):(P(),S(!1)))}}),v.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{s.direction=s.direction==="TD"?"LR":"TD",P(),S(!1),window.requestAnimationFrame(()=>r?.fitToView())}),v.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{s.interactionTool=s.interactionTool==="pan"?"select":"pan",r?.setInteractionTool(s.interactionTool),P()}),v.querySelector("#wfFitBtn")?.addEventListener("click",()=>r?.fitToView()),v.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>r?.zoomBy(1.18)),v.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>r?.zoomBy(1/1.18)),v.querySelector("#wfUndoBtn")?.addEventListener("click",()=>e.applyUndoRedo("undo")),v.querySelector("#wfRedoBtn")?.addEventListener("click",()=>e.applyUndoRedo("redo"));let $=v.querySelector("#wfAddStepSel");$.onchange=()=>{let y=$.value;$.value="",y&&e.handleAddStep(y)};let I=v.querySelector("#wfStudioYamlEditor");I.oninput=()=>{e.cancelPendingSync(),s.draftYaml=I.value,s.loadedReadOnly||(s.isDirty=!0,s.yamlDirtyFromDef=!1,P())},v.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{e.syncFromYaml().then(y=>{C(y?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),v.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{Je(s.draftYaml,"已复制工作流 YAML")}),v.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{s.preview?.mermaid&&Je(s.preview.mermaid,"已复制 Mermaid 源码")}),d=Vo(()=>{u()&&g()}),h=y=>{if(!u()||$n()!==null)return;let D=y.target,l=D?.tagName;if(l==="INPUT"||l==="TEXTAREA"||l==="SELECT"||!!D?.isContentEditable){(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),e.handleSaveWorkflow(!1));return}let w=y.ctrlKey||y.metaKey,U=y.key.toLowerCase();w&&U==="z"&&!y.shiftKey?(y.preventDefault(),e.applyUndoRedo("undo")):w&&U==="z"&&y.shiftKey||w&&U==="y"?(y.preventDefault(),e.applyUndoRedo("redo")):w&&U==="c"&&s.selectedStepIds.length>0?(y.preventDefault(),e.handleCopySelection()):w&&U==="v"&&Nn()?(y.preventDefault(),e.handleSmartPaste(!1)):w&&U==="s"?(y.preventDefault(),e.handleSaveWorkflow(!1)):w&&U==="a"&&s.activePane==="canvas"&&s.draftDef?(y.preventDefault(),s.selectedStepIds=(s.draftDef.steps||[]).map(j=>j.id),S(!1)):(y.key==="Delete"||y.key==="Backspace")&&s.activePane==="canvas"&&!s.loadedReadOnly&&(s.selectedStepIds.length>0||s.selectedEdge)?(y.preventDefault(),e.handleDeleteSelection()):!w&&y.key==="0"&&s.activePane==="canvas"?(y.preventDefault(),r?.fitToView()):y.key==="Escape"&&(s.narrowSheetOpen?(s.narrowSheetOpen=!1,x()):s.libraryDrawerOpen?(s.libraryDrawerOpen=!1,x()):(s.selectedStepIds.length>0||s.selectedEdge)&&(s.selectedStepIds=[],s.selectedEdge=null,S(!1)))},window.addEventListener("keydown",h)},W=()=>{e.cancelPendingSync(),r&&(s.savedViewport=r.getViewport(),r.destroy(),r=null),i&&(i.destroy(),i=null),d&&(d(),d=null),h&&(window.removeEventListener("keydown",h),h=null),o=null};return{mount(v){W(),o=v,v.className="wf-studio-host",v.innerHTML=B(),L(v)},unmount:W,isMounted:u,renderSidebarList:c,renderClipboardTray:g,renderDiskConflictBanner:m,updateDiagnosticsUi:f,renderToolbarState:P,updateYamlAndMetaUi:O,renderInspectorOnly:T,renderCanvasOnly:E,renderCanvasAndInspector:S,renderAllPanes:F,centerOnNodes(v){r?.centerOnNodes(v)},async flushFocusedInspectorInput(){let v=o?.querySelector("#wfStudioInspector"),H=document.activeElement;v&&H&&v.contains(H)&&(H.blur(),await Promise.resolve())},isInspectorFocused(){let v=o?.querySelector("#wfStudioInspector");return!!(v&&document.activeElement&&v.contains(document.activeElement))},setCatalogError(v){let H=o?.querySelector("#wfStudioList");H&&(H.innerHTML=`<div class="banner banner-err">${a(v)}</div>`)}}}var qr=50;function yn(e){return JSON.parse(JSON.stringify(e))}function Ur(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function Ks(e){return e?JSON.stringify({repoId:e.activeRepositoryId||"",defaultAdapter:e.config?.defaultAdapter||"",defaultModel:e.config?.defaultModel||"",verifyPresets:e.config?.verifyPresets||[],tiers:e.userConfig?.modelTiers||null,adapters:(e.adapters||[]).map(t=>`${t.name}:${t.isAvailable}:${t.statusSummary||""}`)}):""}function si(e,t={}){let n={boardState:null,workflows:[],hasRepoLibrary:!1,skills:[],schema:null,skillsLoaded:!1,searchQuery:"",layerFilter:"",kindFilter:"",includeShadowed:!0,selectedRef:null,loadedLayer:"Global",loadedReadOnly:!1,loadedSourceSha256:"",diskConflictSha:null,diskConflictIgnoredSha:null,draftDef:null,draftYaml:"",draftScope:"global",draftHasComments:!1,visualCommentWarned:!1,isDirty:!1,yamlDirtyFromDef:!1,isNewDraft:!1,trustCommandVerify:!1,lastBoardInspectorSig:"",preview:null,diagnostics:[],hasCommandVerify:!1,sessionLocalCompatible:!1,activePane:"canvas",graphViewMode:"author",direction:"TD",interactionTool:"pan",savedViewport:null,selectedStepIds:[],selectedEdge:null,danglingByStep:{},undoStack:[],redoStack:[],libraryDrawerOpen:!1,narrowSheetOpen:!1},s=null,o,r=0,i=()=>!!s?.isMounted(),d=()=>{window.clearTimeout(o),o=void 0,r++},h=()=>{n.draftDef&&(n.undoStack.push({def:yn(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:yn(n.danglingByStep)}),n.undoStack.length>qr&&n.undoStack.shift(),n.redoStack=[])},u=async(M=!1)=>{if(!n.draftDef)return!1;window.clearTimeout(o),o=void 0;let $=async()=>{if(!n.draftDef)return!1;let I=++r;try{let y=await e.serializeWorkflow({definition:n.draftDef,workflowId:n.draftDef.id||"custom-flow",scope:n.draftScope});return I!==r?!1:(n.draftYaml=y.yamlContent||n.draftYaml,n.yamlDirtyFromDef=!1,n.preview=y.preview||null,n.diagnostics=y.diagnostics||[],n.hasCommandVerify=!!y.hasCommandVerify,n.sessionLocalCompatible=!!y.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasOnly(),!0)}catch(y){return I!==r||(n.diagnostics=[{code:"SERIALIZE_ERROR",message:y.message}],s?.updateDiagnosticsUi()),!1}};return M?await $():(o=window.setTimeout(()=>{$()},220),!0)},c=async()=>{let M=++r;try{let $=await e.parseWorkflow({yamlContent:n.draftYaml,workflowId:n.draftDef?.id||void 0,scope:n.draftScope});return M!==r?!1:($.definition&&(n.draftDef=$.definition),n.draftHasComments=!!$.hasComments,n.preview=$.preview||null,n.diagnostics=$.diagnostics||[],n.hasCommandVerify=!!$.hasCommandVerify,n.sessionLocalCompatible=!!$.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasAndInspector(),$.valid)}catch($){return n.diagnostics=[{code:"PARSE_ERROR",message:$.message}],s?.updateDiagnosticsUi(),!1}},g=async(M,$,I={})=>{if(!n.draftDef)return!1;if(n.loadedReadOnly)return C("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(n.draftHasComments&&!n.visualCommentWarned&&!I.skipCommentPrompt){if(!await De(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;n.visualCommentWarned=!0}return h(),M(n.draftDef),I.nextSelection&&(n.selectedStepIds=I.nextSelection),I.nextDangling&&(n.danglingByStep=I.nextDangling),n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1),!0},m=M=>{if(!n.draftDef||n.loadedReadOnly)return;let $=M==="undo"?n.undoStack:n.redoStack,I=M==="undo"?n.redoStack:n.undoStack,y=$.pop();y&&(I.push({def:yn(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:yn(n.danglingByStep)}),n.draftDef=y.def,n.selectedStepIds=y.selectedStepIds,n.danglingByStep=y.danglingByStep,n.selectedEdge=null,n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1))},f=async()=>{if(!n.skillsLoaded){n.skillsLoaded=!0;try{let[M,$]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);M?.skills&&(n.skills=M.skills),$&&(n.schema=$),i()&&s?.renderInspectorOnly()}catch{}}},P=async(M,$=!1)=>{if(!(!$&&n.isDirty&&!await De("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){d();try{let I=await e.getWorkflow(M);n.selectedRef=I.canonicalRef,n.loadedLayer=I.layer,n.loadedReadOnly=!!I.isReadOnly,n.loadedSourceSha256=I.sourceSha256||"",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftYaml=I.yamlContent||"",n.draftDef=I.definition?yn(I.definition):null,n.draftHasComments=!!I.hasComments,n.visualCommentWarned=!1,n.draftScope=I.layer==="Repo"&&n.hasRepoLibrary?"repo":"global",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.trustCommandVerify=!1,n.preview=I.preview||null,n.diagnostics=I.diagnostics||[],n.hasCommandVerify=!!I.hasCommandVerify,n.sessionLocalCompatible=typeof I.sessionLocalCompatible=="boolean"?I.sessionLocalCompatible:!!(I.valid&&!I.hasCommandVerify),n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.libraryDrawerOpen=!1,n.narrowSheetOpen=!1,n.draftDef||(n.activePane="yaml"),t.onSelectedRefChange?.(n.selectedRef),i()&&s?.renderAllPanes(!0)}catch(I){C(`加载工作流失败：${I.message}`)}}},O=async M=>{try{let $=await e.listWorkflows({includeShadowed:!0});if(n.workflows=$.workflows||[],n.hasRepoLibrary=!!$.hasRepoLibrary,!n.hasRepoLibrary&&n.draftScope==="repo"&&(n.draftScope="global"),n.selectedRef&&!n.isNewDraft){let y=n.workflows.find(D=>D.canonicalRef===n.selectedRef);y&&n.loadedSourceSha256&&y.sourceSha256&&y.sourceSha256!==n.loadedSourceSha256&&y.sourceSha256!==n.diskConflictIgnoredSha&&(n.diskConflictSha=y.sourceSha256)}i()&&(s?.renderSidebarList(),s?.renderDiskConflictBanner());let I=M||(n.draftDef?null:n.selectedRef||n.workflows[0]?.canonicalRef||null);I&&I!==n.selectedRef?await P(I,!0):I&&!n.draftDef&&await P(I,!0)}catch($){i()&&s?.setCatalogError($.message)}},x=async M=>{if(n.isDirty&&!await De("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;d();let $=Ur(M);n.selectedRef=null,n.loadedLayer=n.hasRepoLibrary?"Repo":"Global",n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftDef=$,n.draftScope=n.hasRepoLibrary?"repo":"global",n.draftHasComments=!1,n.visualCommentWarned=!1,n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.trustCommandVerify=!1,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.activePane="canvas",n.graphViewMode="author",n.libraryDrawerOpen=!1,t.onSelectedRefChange?.(null),i()&&s?.renderAllPanes(!0),await u(!0)},T=async()=>{if(!n.draftDef)return!1;d();let M=(n.draftDef.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),$=M.endsWith("-custom")?`${M}-2`:`${M}-custom`;return n.draftDef=yn(n.draftDef),n.draftDef.id=$,n.draftDef.name=`${n.draftDef.name||M} (自定义副本)`,n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.graphViewMode="author",n.undoStack=[],n.redoStack=[],t.onSelectedRefChange?.(null),i()&&s?.renderAllPanes(!1),await u(!0),C(`已派生自定义副本 ${$}，可自由编辑并保存`),!0};return{state:n,bindDom(M){s=M},cancelPendingSync:d,syncFromDefinition:u,syncFromYaml:c,mutateDefinition:g,applyUndoRedo:m,loadSkillsAndSchema:f,loadCatalog:O,loadWorkflowByRef:P,startNewWorkflow:x,forkCurrentToCustom:T,handleCopySelection:()=>{if(!n.draftDef||n.selectedStepIds.length===0){C("请先在画布中选中至少 1 个节点");return}let M=_s(n.draftDef,n.selectedStepIds,n.selectedRef||n.draftDef.id||"draft");M&&(zo(M),C(`已复制 ${M.steps.length} 个节点（可跨工作流粘贴）`),s?.renderClipboardTray())},handleSmartPaste:async(M=!1)=>{let $=Nn();if(!$){C("剪贴板为空，请先在任意工作流中复制节点");return}if(n.draftDef||await x("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await De(`当前打开的是只读内置模板 (${n.selectedRef||n.draftDef.id})。
是否一键派生自定义副本并将剪贴板中的 ${$.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await T()}let I=M&&n.selectedStepIds.length===1?n.selectedStepIds[0]:null,y=Go(n.draftDef,$,{anchorStepId:I}),D={...n.danglingByStep};for(let[p,w]of Object.entries(y.danglingByStep))D[p]=[...D[p]||[],...w];await g(p=>{p.entry=y.nextDef.entry,p.inputs=y.nextDef.inputs,p.steps=y.nextDef.steps},"智能粘贴节点",{nextSelection:y.pastedStepIds,nextDangling:D})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes(y.pastedStepIds)),C(y.summary))},handleDeleteSelection:async()=>{if(!n.draftDef||n.loadedReadOnly)return;if(n.selectedEdge){let $=n.selectedEdge;await g(I=>{let y=I.steps.find(D=>D.id===$.from);y&&($.kind==="next"&&y.next===$.to?y.next=void 0:$.kind==="onApprove"&&y.onApprove===$.to?y.onApprove=void 0:$.kind==="onReject"&&y.onReject===$.to?y.onReject=void 0:$.kind==="onPass"&&y.onPass===$.to?y.onPass=void 0:$.kind==="onFail"&&y.onFail===$.to?y.onFail=void 0:$.kind==="onMergeFail"&&y.onMergeFail===$.to?y.onMergeFail=void 0:$.kind==="decisionBranch"&&y.branches?y.branches=y.branches.filter(D=>!(D.target===$.to&&(!$.branchName||D.name===$.branchName))):$.kind==="subflowExit"&&y.exits&&$.exitName&&delete y.exits[$.exitName])},"删除连线"),n.selectedEdge=null;return}if(n.selectedStepIds.length===0)return;let M=new Set(n.selectedStepIds);await g($=>{$.steps=$.steps.filter(I=>!M.has(I.id));for(let I of $.steps)if(I.next&&M.has(I.next)&&(I.next=void 0),I.onApprove&&M.has(I.onApprove)&&(I.onApprove=void 0),I.onReject&&M.has(I.onReject)&&(I.onReject=void 0),I.onPass&&M.has(I.onPass)&&(I.onPass=void 0),I.onFail&&M.has(I.onFail)&&(I.onFail=void 0),I.onMergeFail&&M.has(I.onMergeFail)&&(I.onMergeFail=void 0),I.onMaxIterations&&M.has(I.onMaxIterations)&&(I.onMaxIterations=void 0),I.branches&&(I.branches=I.branches.map(y=>M.has(y.target)?{...y,target:""}:y)),I.exits)for(let y of Object.keys(I.exits))M.has(I.exits[y])&&delete I.exits[y];M.has($.entry)&&($.entry=$.steps[0]?.id||""),$.budgets?.onBudgetExceeded&&M.has($.budgets.onBudgetExceeded)&&($.budgets={...$.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let $ of M)delete n.danglingByStep[$]},handleAddStep:async M=>{if(n.draftDef||await x("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await De("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await T()}let $=new Set(n.draftDef.steps.map(U=>U.id)),I=1,y=`${M}_${I}`;for(;$.has(y);)I++,y=`${M}_${I}`;let l={id:y,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[M]||M,kind:M};M==="agent"?(l.workspace="isolated",l.session="fresh",l.prompt="请完成本步骤任务并汇报结果。"):M==="parallel"?(l.joinMode="all",l.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):M==="verify"?(l.mode="test_queue",l.verifyPreset="default"):M==="publish"?l.mode="push_branch":M==="deliver"?l.mode="auto":M==="decision"?l.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:M==="subflow"&&(l.uses=n.workflows.find(U=>U.kind==="Subflow")?.canonicalRef||"",l.exits={done:""});let p=n.selectedStepIds.length===1?n.selectedStepIds[0]:null;await g(U=>{if(U.steps.push(l),U.entry||(U.entry=y),p){let j=U.steps.find(b=>b.id===p);if(j){let b=ht(j.kind);(b==="agent"||b==="parallel")&&!j.next?j.next=y:b==="approval"&&!j.onApprove?j.onApprove=y:(b==="verify"||b==="publish")&&!j.onPass&&(j.onPass=y)}}},`添加节点 ${y}`,{nextSelection:[y]})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes([y])))},handleSaveAsSubflow:async()=>{if(!n.draftDef||n.selectedStepIds.length===0)return;let M=`${(n.draftDef.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,$=Jo(n.draftDef,n.selectedStepIds,M,`${n.draftDef.name||"子流程"} · 提取`);$&&(n.isDirty&&!await De("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftDef=$,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",d(),n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.selectedStepIds=[],n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.activePane="canvas",n.graphViewMode="author",t.onSelectedRefChange?.(null),s?.renderAllPanes(!0),await u(!0),C(`已从选中节点提取子流程 ${$.id}，请确认 exits 后保存`)))},handleSaveWorkflow:async(M=!1)=>{if(n.activePane==="yaml")await c();else if(n.draftDef&&(await s?.flushFocusedInspectorInput(),(n.yamlDirtyFromDef||!n.draftYaml.trim())&&!await u(!0))){C("工作流 YAML 序列化失败，请检查属性配置后重试");return}let $=(n.draftDef?.id||"").trim();if(!$){C("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(n.draftScope==="repo"&&!n.hasRepoLibrary){C("当前无活跃仓库，请保存至全局库 (Global)"),n.draftScope="global";return}if(n.hasCommandVerify&&e.mode==="mcp"){C("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(n.hasCommandVerify&&!n.trustCommandVerify){C("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let I=!M&&!n.isNewDraft&&n.selectedRef===`${n.draftScope}:${$}`&&n.loadedSourceSha256?n.loadedSourceSha256:void 0;try{let y=await e.saveWorkflow({workflowId:$,yamlContent:n.draftYaml,scope:n.draftScope,trustCommandVerify:e.mode==="web"&&n.hasCommandVerify&&n.trustCommandVerify,expectedSourceSha256:I});Kt(),n.loadedSourceSha256=y.sourceSha256||"",n.selectedRef=y.canonicalRef,n.loadedLayer=y.layer,n.loadedReadOnly=!1,n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.diskConflictSha=null,n.diskConflictIgnoredSha=null,C(`已保存工作流：${y.canonicalRef}`),t.onSelectedRefChange?.(n.selectedRef),await O(y.canonicalRef),await t.onLibraryChanged?.(),s?.renderToolbarState(),s?.renderDiskConflictBanner()}catch(y){let D=y;D.status===409||D.code==="WORKFLOW_CONFLICT"||D.message.includes("WORKFLOW_CONFLICT")?(n.diskConflictSha=D.actualSourceSha256||"updated",s?.renderDiskConflictBanner(),C("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):C(`保存失败：${D.message}`)}},handleDeleteWorkflow:async()=>{if(!n.selectedRef||n.loadedReadOnly||n.isNewDraft)return;let M=n.loadedLayer==="Repo"?"repo":"global";if(await De(`确定删除工作流 ${n.selectedRef} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){d();try{await e.deleteWorkflow(n.selectedRef,M),Kt(),C(`已删除工作流：${n.selectedRef}`),n.selectedRef=null,n.draftDef=null,n.isDirty=!1,n.yamlDirtyFromDef=!1,await O(),await t.onLibraryChanged?.()}catch(I){C(`删除失败：${I.message}`)}}},handleConnectPort:(M,$,I)=>{!n.draftDef||n.loadedReadOnly||n.graphViewMode==="flattened"||(g(y=>{let D=y.steps.find(l=>l.id===M);if(D){if($==="next")D.next=I;else if($==="onApprove")D.onApprove=I;else if($==="onReject")D.onReject=I;else if($==="onPass")D.onPass=I;else if($==="onFail")D.onFail=I;else if($==="onMergeFail")D.onMergeFail=I;else if($==="decisionBranch"){D.branches=[...D.branches||[]];let l=D.branches.find(p=>!p.target);l?l.target=I:D.branches.push({name:`to_${I}`,target:I,role:"pass"})}else if($==="subflowExit"){let l={...D.exits||{}},p=Object.entries(l).find(([,U])=>!U||!String(U).trim()),w=p?p[0]:"done";l[w]=I,D.exits=l}}},`连接 ${M} → ${I}`),n.danglingByStep[M]&&(n.danglingByStep[M]=n.danglingByStep[M].filter(y=>y.edgeKind!==$),n.danglingByStep[M].length===0&&delete n.danglingByStep[M]))},handleResolveDangling:(M,$,I)=>{g(y=>{let D=y.steps.find(l=>l.id===M);if(D)if($.edgeKind==="next")D.next=I;else if($.edgeKind==="onApprove")D.onApprove=I;else if($.edgeKind==="onReject")D.onReject=I;else if($.edgeKind==="onPass")D.onPass=I;else if($.edgeKind==="onFail")D.onFail=I;else if($.edgeKind==="onMergeFail")D.onMergeFail=I;else if($.edgeKind==="onMaxIterations")D.onMaxIterations=I;else if($.edgeKind==="decisionBranch"&&D.branches){let l=D.branches.find(p=>p.name===$.branchName);l&&(l.target=I)}else $.edgeKind==="subflowExit"&&$.exitName&&(D.exits={...D.exits||{},[$.exitName]:I})},"重连悬空边"),n.danglingByStep[M]=(n.danglingByStep[M]||[]).filter(y=>y!==$),n.danglingByStep[M].length===0&&delete n.danglingByStep[M]},handleDismissDangling:(M,$)=>{n.danglingByStep[M]=(n.danglingByStep[M]||[]).filter((I,y)=>y!==$),n.danglingByStep[M].length===0&&delete n.danglingByStep[M],s?.renderCanvasAndInspector()},updateBoardState:M=>{if(n.boardState=M,!i())return;let $=Ks(M);$!==n.lastBoardInspectorSig&&(n.lastBoardInspectorSig=$,!s?.isInspectorFocused()&&s?.renderInspectorOnly())},resetForRepositoryChange:()=>{d(),n.skillsLoaded=!1,n.skills=[],n.schema=null,n.lastBoardInspectorSig="",n.loadedLayer==="Repo"&&(n.selectedRef=null,n.draftDef=null,n.draftYaml="",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={}),i()&&(f(),O())}}}function ai(e,t={}){let n=si(e,t),s=ni(n,e,t);return n.bindDom(s),{async mount(o,r,i){s.unmount(),n.state.boardState=r,n.state.lastBoardInspectorSig=Ks(r),s.mount(o),n.loadSkillsAndSchema(),n.state.draftDef&&(!i||i===n.state.selectedRef)?(s.renderAllPanes(!1),n.loadCatalog()):await n.loadCatalog(i||n.state.selectedRef)},unmount:s.unmount,updateBoardState(o){n.updateBoardState(o)},async openRef(o){o&&o!==n.state.selectedRef&&await n.loadWorkflowByRef(o)},async refreshCatalogOnly(){s.isMounted()&&await n.loadCatalog()},resetForRepositoryChange(){n.resetForRepositoryChange()},getSelectedRef(){return n.state.selectedRef},hasUnsavedDraft(){return n.state.isDirty}}}function oi(e){eo();let t=null,n=null,s=null,o=null,r=ms(),i=r.view||"board",d=r.ref||null,h=!1,u=!1,c=new Set,g=new Set,m=null,f=!0,P="24h",O=new Map,x=0,T=!1,E="",S="normal",F="",B={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},L=document.getElementById("mainContent"),W=document.getElementById("batchActionBar"),v=document.getElementById("refreshBtn"),H=document.getElementById("createBtn"),N=document.getElementById("archiveBoxBtn"),z=document.getElementById("sessionLocalBtn"),G=document.getElementById("sessionLocalBadge");go();let k=Ja({onLocateTask:q=>{i!=="board"&&(i="board",an("board"),he()),Ws(L,q)||te.refreshAll(!0,!0).then(()=>{Ws(L,q)})},onOpenTaskDetail:q=>{ke(q,!1)},onRollbackCheckpoint:q=>{bs(q),ke(q,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),te.refreshAll(!0,!1)}}),M=()=>{I(),ks(),Kt(),b.reset(),R.reset(),V.resetCaches(),u=!1,c.clear(),g.clear(),m=null,O.clear(),B.selectedTagId=null,B.search="",X.resetFilterInputs(),n=null,s=null,te.resetSignatures(),Y.resetForRepositoryChange()},$=uo(e,{onRepositoryChanged:async()=>{M(),await te.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await te.refreshAll(!1,!0)}}),I=()=>{o=null,ws(),Be("detailDrawer")};Re({id:"detailDrawer",onClose:I,hasUnsavedChanges:$s,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),Re({id:"attachModal",onClose:()=>Be("attachModal"),hasUnsavedChanges:()=>{let q=document.getElementById("attachModal");if(!q||q.classList.contains("hidden"))return!1;let ee=document.getElementById("inAttachSessionId").value.trim(),de=document.getElementById("inAttachTitle").value.trim(),Ee=document.getElementById("inAttachDesc").value.trim();return!!(ee||de||Ee)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),Re({id:"perfPlanModal",onClose:()=>Be("perfPlanModal")}),Re({id:"fastForwardModal",onClose:()=>Be("fastForwardModal")});let y=()=>{$.open(t,"user")},D=Mo(e,async()=>{await te.refreshAll(!1,!0)},y),l=ua(e,async q=>{q&&(g.clear(),m=null),await te.refreshAll(!1,!0)},y),p=To(e,async()=>{await te.refreshAll(!1,!0)}),w=vo(e,async()=>{await te.refreshAll(!1,!0)},y),U=Na(e),j=ho(e),b=Io(e,(q,ee)=>{Ye(t)&&D.openCreate(t,null,{title:q,description:ee})}),R=ja(e),A=wo(e,{onOpenUpdateFeedSettings:()=>{$.open(t,"user")},onReconnectingChange:(q,ee)=>{T=q,E=ee||"新版服务正在重启，预计 2~10 秒自动重连...";let de=(t?.snapshot?.scheduledTasks||[]).filter(Ee=>Ee.hasOverlapWarning);X.renderSystemAlertBar(de)},onStatusLoaded:q=>{let ee=document.getElementById("menuUpdateMeta");if(ee){let de=st(q.currentVersion);ee.textContent=q.lastCheck?.hasUpdate?`${de} · 有新版`:de}},onUpdateCompleted:async()=>{await te.refreshAll(!1,!0)}}),_=$o(e,{onLifecycleModeChange:(q,ee)=>{S=q,F=ee||"";let de=(t?.snapshot?.scheduledTasks||[]).filter(Ee=>Ee.hasOverlapWarning);X.renderSystemAlertBar(de)},onRestartCompleted:async()=>{await te.refreshAll(!1,!0)}}),Z=yo(e,async()=>{await te.refreshAll(!1,!0)},q=>{ke(q,!1)},y),V=bo(e,{onCountsChanged:(q,ee)=>{let de=document.getElementById("menuSessionLocalMeta");de&&(de.textContent=ee>0?`⚠ ${ee} 待审`:q>0?`${q} 运行`:""),ee>0?(G.textContent=String(ee),G.classList.remove("hidden"),z.classList.add("btn-warn")):q>0?(G.textContent=String(q),G.classList.remove("hidden"),z.classList.remove("btn-warn")):(G.classList.add("hidden"),z.classList.remove("btn-warn"))},onOpenLibrary:q=>{ne(q)}}),Y=ai(e,{onLibraryChanged:async()=>{await te.refreshAll(!1,!0)},onStartSessionLocal:q=>{V.open(q)},onSelectedRefChange:q=>{i==="workflows"&&an("workflows",q)},onOpenUserTierConfig:y});function ne(q){q&&(d=q),i!=="workflows"?(i="workflows",an("workflows",q||Y.getSelectedRef()),he()):q&&(an("workflows",q),Y.openRef(q))}let J={onSelectTask:q=>{ke(q,!1)},onUpdateRuntime:async(q,ee,de,Ee,ve,xe)=>{try{await e.updateRuntime(q,ee,de,Ee,ve,xe),ve&&C("已手动解除合并独占锁"),xe!==void 0&&C(xe?"已暂停合并与测试队列":"已恢复合并与测试队列"),await te.refreshAll(!1,!0)}catch(Ae){C(`更新运行配置失败：${Ae.message}`)}},onProbeAntigravity:async()=>{try{let q=await e.probeAntigravity();return C(q.message||(q.connected?"Antigravity 连接正常":"Antigravity 未连接")),await te.refreshAll(!1,!0),q}catch(q){return C(`检测 Antigravity 连接失败：${q.message}`),null}},onConnectAntigravity:async q=>{try{let ee=await e.connectAntigravity(q);return C(ee.message||(ee.connected?"Antigravity 已连接":"Antigravity 连接失败")),ee.connected&&await te.refreshAll(!1,!0),ee}catch(ee){return C(`连接 Antigravity 失败：${ee.message}`),null}},onProbeAdapter:async q=>{try{let ee=await e.probeAdapter(q),de=ee.connected?`${q} 连接正常`:`${q} 未连接`,Ee=typeof ee.syncedModelCount=="number"&&ee.syncedModelCount>0?`（已同步 ${ee.syncedModelCount} 个模型）`:"";return C(`${ee.message||de}${Ee}`),await te.refreshAll(!1,!0),ee}catch(ee){return C(`检测 ${q} 连接失败：${ee.message}`),null}},onRefreshAdapterModels:async q=>{try{let ee=await e.refreshAdapterModels(q),de=ee.models?.length??0;return C(`已刷新 ${ee.adapterName||q} 模型列表（共 ${de} 个模型）`),await te.refreshAll(!1,!0),ee}catch(ee){return C(`刷新 ${q} 模型失败：${ee.message}`),null}},onApplyPerformancePreset:async q=>{try{let ee=await e.applyPerformancePreset(q,!1);C(ee.record.succeeded?`已应用性能预设「${ee.record.presetName}」：${ee.record.summary}`:`预设「${ee.record.presetName}」部分失败：${ee.record.errorMessage||ee.record.summary}`),await te.refreshAll(!1,!0),fe.syncStatus(!0)}catch(ee){C(`应用性能预设失败：${ee.message}`)}},onOpenPerformancePlanModal:()=>{X.closeAllPopovers(),oe()},onOpenTestProfilerModal:()=>{X.closeAllPopovers(),Ye(t)&&b.open(t)},onShowToast:q=>{C(q)}},se={onSwitchRepo:async q=>{try{let ee=await e.switchRepository(q);C(`已切换仓库：${ee.repository.name}`),M(),await te.refreshAll(!1,!0)}catch(ee){C(`切换仓库失败：${ee.message}`)}},onOpenManager:q=>{$.open(t,q)}},fe=mo(e,{getBoardState:()=>t,onRefreshAll:(q,ee)=>te.refreshAll(q,ee),onToggleDispatchPaused:q=>J.onUpdateRuntime(q)}),X=po({getBoardState:()=>t,getActiveView:()=>i,filterState:B,popoverCallbacks:J,repoSwitcherCallbacks:se,isUpdateReconnecting:()=>T,getUpdateReconnectMessage:()=>E,getSystemLifecycleMode:()=>S,getSystemLifecycleMessage:()=>F,onRenderHibernateControlsAndBanner:()=>fe.renderControlsAndBanner(),onRenderBatchActionBar:()=>{ra({batchActionBarEl:W,transport:e,getBoardState:()=>t,getActiveView:()=>i,selectedTaskIds:g,clearLastSelectedTaskId:()=>{m=null},getSelectedTaskId:()=>o,onCloseDetailDrawer:I,onOpenBatchEdit:(q,ee)=>l.open(q,ee),onRenderMainView:he,onRefreshAll:(q,ee)=>te.refreshAll(q,ee)})},onRenderFollowAgentPopover:()=>k.renderPopover(),onOpenUpdateModal:()=>A.open(),onOpenSystemModal:()=>_.open(),onReconnectSystem:()=>_.reconnect(),onOpenScheduleModal:q=>Z.open(q),onOpenDetail:q=>{ke(q,!1)},onOpenRepoManager:(q,ee)=>$.open(q,ee),onTimelineThemeChanged:()=>{i==="timeline"&&t&&n&&Ye(t)&&he()},onRefreshAll:(q,ee)=>te.refreshAll(q,ee)}),te=ia(e,{getBoardState:()=>t,setBoardState:q=>{t=q},getTimelineReport:()=>n,setTimelineReport:q=>{n=q},setLedgerReport:q=>{s=q},getActiveView:()=>i,getFilterState:()=>B,getArchivedSectionExpanded:()=>u,getTimelineIncludeArchived:()=>f,getTimelineRangePreset:()=>P,getSelectedTaskId:()=>o,isWorkflowStudioMounted:()=>h,isUpdateReconnecting:()=>T,getSystemLifecycleMode:()=>S,isHibernateTrackingActive:()=>fe.isTrackingActive(),onFollowAgentRepoMeta:q=>k.setRepoMeta(q),liveEventCallbacks:{onConnectionState:q=>k.setConnectionState(q),onConnectedMeta:q=>{typeof q.latestSeq=="number"&&k.setRepoMeta({latestSeq:q.latestSeq})},onActivity:q=>k.handleActivity(q),onResyncRequired:q=>k.handleResyncRequired(q)},onRenderMainView:()=>he(),onRenderHeaderAndPopovers:()=>X.renderHeaderAndPopovers(),onSyncHibernateStatus:q=>{fe.syncStatus(q)},onOpenDetailSilent:q=>ke(q,!0),onRefreshWorkflowCatalog:()=>{Y.refreshCatalogOnly()},onRefreshSessionLocalIfOpen:()=>{V.refreshIfOpen()},onRenderErrorState:(q,ee)=>re(q,ee),onInitialConnected:()=>{A.loadInitialStatus(),fe.syncStatus(!0)}}),K={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async q=>{let ee=await e.setPerformancePlanEnabled(q);return await te.refreshAll(!0,!0),ee},onSavePreset:async q=>{let ee=await e.savePerformancePreset(q);return await te.refreshAll(!0,!0),ee.snapshot},onDeletePreset:async q=>{let ee=await e.deletePerformancePreset(q);return await te.refreshAll(!0,!0),ee},onApplyPreset:async(q,ee)=>{let de=await e.applyPerformancePreset(q,ee);return await te.refreshAll(!0,!0),fe.syncStatus(!0),de},onSaveRule:async q=>{let ee=await e.savePerformanceRule(q);return await te.refreshAll(!0,!0),ee.snapshot},onDeleteRule:async q=>{let ee=await e.deletePerformanceRule(q);return await te.refreshAll(!0,!0),ee},onToggleRule:async(q,ee)=>{let de=await e.togglePerformanceRule(q,ee);return await te.refreshAll(!0,!0),de.snapshot},onApplyTemplate:async q=>{let ee=await e.applyPerformanceTemplate(q);return await te.refreshAll(!0,!0),ee},onConfirm:(q,ee,de="确定",Ee=!1)=>De(ee,q,de,Ee),onShowToast:q=>C(q)};async function oe(){Le("perfPlanModal");try{t?.performancePlan&&ct(t.performancePlan,K);let q=await e.getPerformancePlans();ct(q,K)}catch(q){C(`加载性能计划失败：${q.message}`)}}function ae(){if(!t||!t.snapshot){C("请先添加或选择一个 Git 仓库");return}let q=document.getElementById("fastForwardTargetHint");q&&(q.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Le("fastForwardModal")}async function ce(){try{if(!Ye(t)){C("请先添加或选择一个 Git 仓库");return}i!=="board"&&(i="board"),u?he():(u=!0,await te.refreshAll(!1,!0)),window.requestAnimationFrame(()=>{Ao(L,"archived")})}catch(q){C(`跳转归档区失败：${q.message}`)}}function re(q,ee){if(t){C(`${q}：${ee}`);return}vn(L),L.className="tree-page",L.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(q)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(ee)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let de=document.getElementById("retryBootBtn");de&&(de.onclick=()=>{te.refreshAll(!1,!0)})}function he(){if(t){if(X.renderHeaderAndPopovers(),i==="workflows"){W.classList.add("hidden"),vn(L);let q=d;d=null,h?(Y.updateBoardState(t),q&&Y.openRef(q)):(h=!0,Y.mount(L,t,q)),Yt();return}if(h&&(Y.unmount(),h=!1),!Ye(t)){W.classList.add("hidden"),vn(L),co(L,t,e,{onRepositoryChanged:async()=>{M(),await te.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await te.refreshAll(!1,!0)},onOpenWorkflowLibrary:()=>{ne()},onOpenSessionLocal:()=>{V.open()}});return}i==="board"?Ro(L,t,{archivedSectionExpanded:u,collapsedTaskIds:c,selectedTaskIds:g},{onSelectTask:q=>{ke(q,!1)},onToggleTaskSelection:(q,ee,de,Ee)=>{if(de&&m!==null&&Ee.length>0){let ve=Ee.indexOf(m),xe=Ee.indexOf(q);if(ve>=0&&xe>=0){let Ae=Math.min(ve,xe),je=Math.max(ve,xe);for(let Oe=Ae;Oe<=je;Oe++)ee?g.add(Ee[Oe]):g.delete(Ee[Oe])}else ee?g.add(q):g.delete(q)}else ee?g.add(q):g.delete(q);m=q,he()},onToggleSectionSelection:(q,ee)=>{for(let de of q)ee?g.add(de):g.delete(de);he()},onOpenTaskFolder:q=>{(async()=>{try{let ee=await e.openTaskStorageFolder(q);C(ee.message||`已打开工单 #${q} 文件空间`)}catch(ee){C(`打开文件空间失败：${ee.message}`)}})()},onForceWake:q=>{(async()=>{try{await e.forceWake(q,"用户从看板卡片点击强制唤醒"),C(`工单 #${q} 已强制唤醒`),await te.refreshAll(!1,!0)}catch(ee){C(`强制唤醒失败：${ee.message}`)}})()},onApprovePlan:q=>{(async()=>{let ee=t?.snapshot?.tasks?.find(de=>de.id===q);try{await e.approvePlan(q,!0,{expectedRevision:ee?.revision,expectedPlanSha256:ee?.currentPlanSha256??void 0}),C(`工单 #${q} 已批准并开工`),await te.refreshAll(!1,!0)}catch(de){await ft(de,{actionLabel:`批准工单 #${q} 方案`,onRefresh:()=>te.refreshAll(!1,!0)})||C(`批准失败：${de.message}`)}})()},onCompleteManualTask:q=>{(async()=>{let ee=t?.snapshot?.tasks?.find(Ee=>Ee.id===q);if(await De(`确认人工参与工单 #${q}${ee?`《${ee.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(q,"人工确认完成"),C(`人工参与工单 #${q} 已确认完成`),await te.refreshAll(!1,!0)}catch(Ee){C(`标记完成失败：${Ee.message}`)}})()},onRetryTask:q=>{(async()=>{try{await e.retryTask(q),C(`工单 #${q} 已重新激活`),await te.refreshAll(!1,!0)}catch(ee){C(`重新激活失败：${ee.message}`)}})()},onStartTaskNow:q=>{(async()=>{try{await e.startTaskNow(q),C(`工单 #${q} 已手动开始执行`),await te.refreshAll(!1,!0)}catch(ee){C(`手动开始执行失败：${ee.message}`)}})()},onArchiveTask:(q,ee)=>{(async()=>{try{let de=await e.archiveTask(q,ee);C(de.message||(ee?`工单 #${q} 已归档`:`工单 #${q} 已取消归档`)),ee&&o===q&&I(),await te.refreshAll(!1,!0)}catch(de){C(`归档操作失败：${de.message}`)}})()},onBulkArchiveDone:q=>{q.length&&(async()=>{C(`正在归档 ${q.length} 条已完成工单...`);try{let ee=await e.archiveTasksBatch(q,!0);o!==null&&q.includes(o)&&I(),C(ee.message||`已归档 ${ee.archivedTaskCount??q.length} 条已完成工单`),await te.refreshAll(!1,!0)}catch(ee){C(`批量归档失败：${ee.message}`)}})()},onToggleTreeNode:q=>{c.has(q)?c.delete(q):c.add(q),he()},onSetTreeCollapsedAll:(q,ee)=>{for(let de of q)ee?c.add(de):c.delete(de);he()},onToggleArchivedSection:()=>{u=!u,te.refreshAll(!1,!0)}}):(vn(L),n?Fo(L,n,t.snapshot.tags||[],{onSelectTask:q=>{ke(q,!1)},includeArchived:f,onToggleIncludeArchived:()=>{f=!f,te.refreshAll(!1,!0)},rangePreset:B.timePreset!=="all"?B.timePreset==="custom"?"custom":B.timePreset:P,onChangeRangePreset:q=>{P=q,B.timePreset!=="all"&&(B.timePreset="all",X.hideCustomTimeWrap()),te.refreshAll(!1,!0)},ledgerReport:s}):(L.className="tree-page",L.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),Yt(),D.refresh(t),l.refresh(t),p.refresh(t),w.refresh(t),Z.refresh(t)}}function $e(q,ee){if(O.delete(q),O.set(q,ee),O.size>40){let de=O.keys().next().value;de!==void 0&&O.delete(de)}}function we(q){let ee=t?.snapshot;if(!ee)return null;let de=ee.tasks||[],Ee=de.find(We=>We.id===q);if(!Ee)return null;let ve=new Map(de.map(We=>[We.id,We])),xe=new Map((ee.tags||[]).map(We=>[We.id,We])),Ae=Ee.parentTaskId?ve.get(Ee.parentTaskId)??null:null,je=de.filter(We=>We.parentTaskId===q),Oe=de.filter(We=>(We.dependencyIds||[]).includes(q)),Me=(Ee.dependencyIds||[]).map(We=>ve.get(We)).filter(We=>!!We).map(We=>({taskId:We.id,title:We.title,status:We.status,mergedCommitHash:We.mergedCommitHash??null})),nt=(Ee.tagIds||[]).map(We=>xe.get(We)).filter(We=>!!We),it=t?.testQueue,bn=[...it?.running||[],...it?.queued||[],...it?.recentCompleted||[]].find(We=>We.taskId===q)??null;return{detail:{task:Ee,parentTask:Ae,subtasks:je,subtaskProgress:ee.subtaskProgressByTaskId?.[String(q)]??null,tags:nt,prerequisites:Me,dependents:Oe,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:ee.unreadMessageCounts?.[String(q)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(q),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(q),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(q),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(q),isStaleSession:(ee.staleSessionTaskIds||[]).includes(q),sessionActivity:ee.sessionActivities?.[String(q)]??null,latestTestRun:bn}}function ge(q){if(!q?.detail?.task)throw new Error("工单详情数据不完整");let ee=new Map((t?.snapshot?.tasks||[]).map(ve=>[ve.id,ve])),de=t?.mergeQueue?.active??null,Ee=t?.mergeQueue?.queued?.find(ve=>ve.taskId===q.detail.task.id);Fa(q,e,{onRefresh:()=>te.refreshAll(!0,!0),onSelectTask:ve=>{ke(ve,!1)},onEditTask:(ve,xe)=>{t&&D.openEdit(t,ve,xe)},onCreateSubtask:ve=>{t&&D.openCreate(t,ve)},onOpenDocument:ve=>{U.openDocument(ve)},onOpenTaskLogs:ve=>{j.openLiveLogs(ve)},onOpenTestLogFile:ve=>{let xe=ve.startsWith("run-")?`${ve}.log`:`run-${ve}.log`;j.openLogFile("test",xe)},onCloseDrawer:I},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:ee,activeMerge:de,mergeQueueEntry:Ee,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),Yt()}async function ke(q,ee){if(ee){let Ee=document.getElementById("detailDrawer");if(!Ee||Ee.classList.contains("hidden"))return}let de=++x;if(o=q,!ee){let Ee=O.get(q),ve=!1;if(Ee)try{ge(Ee),ve=!0}catch{O.delete(q)}if(!ve)try{let xe=we(q);if(xe){ge(xe);let Ae=document.getElementById("detailSlotEvents");Ae&&(Ae.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let Ee=await e.getTask(q);if(de!==x||o!==q)return;if(!Ee?.detail?.task)throw new Error("服务端返回的工单详情格式异常");ge(Ee),$e(q,Ee)}catch(Ee){if(T||S!=="normal")return;!ee&&de===x&&o===q&&C(`读取详情失败：${Ee.message}`)}}v.onclick=()=>{te.refreshAll(!1,!0)},H.onclick=()=>{X.closeAllPopovers(),Ye(t)&&D.openCreate(t,null)},z.onclick=()=>{X.closeAllPopovers(),V.open()},N.onclick=()=>{X.closeAllPopovers(),ce()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{X.closeAllPopovers(),ne()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{X.closeAllPopovers(),V.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{X.closeAllPopovers(),$.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{X.closeAllPopovers(),oe()},document.getElementById("menuTestProfilerBtn").onclick=()=>{X.closeAllPopovers(),Ye(t)?b.open(t):C("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{X.closeAllPopovers(),R.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{X.closeAllPopovers(),ae()},document.getElementById("menuScheduleBtn").onclick=()=>{X.closeAllPopovers(),Ye(t)?Z.open(t):C("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{X.closeAllPopovers(),Ye(t)?p.open(t):C("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{X.closeAllPopovers(),Ye(t)?w.open(t):C("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{X.closeAllPopovers(),j.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{X.closeAllPopovers(),A.open()},document.getElementById("menuSystemBtn").onclick=()=>{X.closeAllPopovers(),_.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(X.closeAllPopovers(),!Ye(t)){C("请先添加或选择一个 Git 仓库");return}Le("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Be("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Be("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Be("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Be("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Be("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let q=document.getElementById("confirmFastForwardBtn"),ee=document.getElementById("fastForwardCleanUntracked").checked;q.disabled=!0,q.textContent="正在快进...",e.fastForwardMain(ee).then(de=>(Be("fastForwardModal"),C(de.message||"本地 main 已快进至远端"),te.refreshAll(!1,!0))).catch(de=>{C(`快进本地 main 失败：${de.message}`)}).finally(()=>{q.disabled=!1,q.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Un("detailDrawer","button")};let Se=q=>{i!==q&&(i=q,an(q,q==="workflows"?Y.getSelectedRef():null),he(),q==="timeline"&&te.refreshAll(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Se("board"),document.getElementById("viewTimelineBtn").onclick=()=>Se("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Se("workflows"),te.bindHashChange({onOpenWorkflowStudio:q=>ne(q),onSwitchView:q=>Se(q)}),document.getElementById("attachForm").addEventListener("submit",q=>{q.preventDefault(),(async()=>{try{let ee=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Be("attachModal"),C(`已绑定现有会话为工单 #${ee.id}`),await te.refreshAll(!1,!0)}catch(ee){C(`绑定失败：${ee.message}`)}})()}),window.addEventListener("keydown",q=>{if(q.key==="Escape"){X.closeAllPopovers(),$n()===null&&g.size>0&&(g.clear(),m=null,he());return}if($n()!==null)return;let ee=q.target?.tagName;ee==="INPUT"||ee==="TEXTAREA"||ee==="SELECT"||q.ctrlKey||q.metaKey||q.altKey||(q.key==="/"?i!=="workflows"&&(q.preventDefault(),X.focusSearch()):q.key==="1"?Se("board"):q.key==="2"?Se("timeline"):q.key==="3"&&Se("workflows"))}),window.addEventListener("error",q=>{re("看板脚本运行异常",q.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",q=>{if(T||S!=="normal")return;let ee=q.reason instanceof Error?q.reason.message:String(q.reason??"未知异步错误");re("看板异步请求异常",ee)}),te.connectAndStart()}function ii(e,t,n){let s=new Error(e);if(typeof n=="number"&&(s.status=n),!t)return s;let o=t.details&&typeof t.details=="object"?t.details:void 0;typeof t.code=="string"&&t.code.trim()&&(s.code=t.code.trim()),typeof t.actualSourceSha256=="string"&&t.actualSourceSha256.trim()&&(s.actualSourceSha256=t.actualSourceSha256.trim()),typeof t.taskId=="number"?s.taskId=t.taskId:typeof o?.taskId=="number"&&(s.taskId=o.taskId),typeof t.expectedRevision=="number"?s.expectedRevision=t.expectedRevision:typeof o?.expectedRevision=="number"&&(s.expectedRevision=o.expectedRevision),typeof t.currentRevision=="number"?s.currentRevision=t.currentRevision:typeof o?.currentRevision=="number"&&(s.currentRevision=o.currentRevision),typeof t.lastReason=="string"&&(s.lastReason=t.lastReason),typeof t.retryable=="boolean"?s.retryable=t.retryable:typeof o?.retryable=="boolean"&&(s.retryable=o.retryable),typeof t.checkpointId=="string"?s.checkpointId=t.checkpointId:typeof o?.checkpointId=="string"&&(s.checkpointId=o.checkpointId),typeof t.expectedFingerprint=="string"?s.expectedFingerprint=t.expectedFingerprint:typeof o?.expectedFingerprint=="string"&&(s.expectedFingerprint=o.expectedFingerprint),typeof t.currentFingerprint=="string"?s.currentFingerprint=t.currentFingerprint:typeof o?.currentFingerprint=="string"&&(s.currentFingerprint=o.currentFingerprint);let r=Array.isArray(t.divergedFiles)?t.divergedFiles:Array.isArray(o?.divergedFiles)?o.divergedFiles:void 0;return r&&(s.divergedFiles=r.map(String)),o&&(s.details=o),s}function ot(e){let t=new URLSearchParams;for(let[s,o]of Object.entries(e))o==null||o===""||(Array.isArray(o)?o.length>0&&t.set(s,o.join(",")):t.set(s,String(o)));let n=t.toString();return n?`?${n}`:""}async function le(e,t={}){let n=await fetch(e,{headers:{"Content-Type":"application/json",...t.headers||{}},...t}),s=await n.text(),o={};if(s)try{o=JSON.parse(s)}catch{throw n.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${n.status}）`)}if(!n.ok){let r=typeof o.error=="string"&&o.error||`请求失败（HTTP ${n.status}）`;throw ii(r,o,n.status)}return o}var ls=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",s=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let o=JSON.parse(s.data||"{}");typeof o.latestSeq=="number"&&o.latestSeq>0&&(this.lastEventSeq===null||o.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=o.latestSeq),this.liveCallbacks?.onConnectedMeta?.(o)}catch{}}),n.addEventListener("board_activity",s=>{if(!this.autoSyncStopped)try{let o=s,r=JSON.parse(o.data||"{}"),i=typeof r.seq=="number"?r.seq:Number(o.lastEventId||0);if(Number.isFinite(i)&&i>0){if(this.lastEventSeq!==null&&i<=this.lastEventSeq)return;this.lastEventSeq=i,r.seq=i}this.liveCallbacks?.onActivity?.(r)}catch{}}),n.addEventListener("resync_required",s=>{if(!this.autoSyncStopped){try{let o=JSON.parse(s.data||"{}");typeof o.latestSeq=="number"&&o.latestSeq>=0&&(this.lastEventSeq=o.latestSeq),this.liveCallbacks?.onResyncRequired?.(o)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return le(`/api/board${ot(t)}`)}listArchivedTasks(t){return le(`/api/tasks/archived${ot(t)}`)}getTask(t){return le(`/api/tasks/${t}`)}createTask(t){return le("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return le(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return le("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return le("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return le(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return le(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,s){let o={launchNewSession:n};return s?.expectedRevision!==void 0&&(o.expectedRevision=s.expectedRevision),s?.expectedPlanSha256&&(o.expectedPlanSha256=s.expectedPlanSha256),le(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(o)})}getTaskGovernance(t){return le(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return le(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return le(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return le(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,s=!1){return le(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...s?{force:!0}:{}})})}submitForMerge(t,n,s=!1,o){return le(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:s,...o?.skipTestCheck!==void 0?{skipTestCheck:o.skipTestCheck}:{},...o?.selfReviewSummary!==void 0?{selfReviewSummary:o.selfReviewSummary}:{},...o?.reviewFindings!==void 0?{reviewFindings:o.reviewFindings}:{},...o?.walkthroughDocPath!==void 0?{walkthroughDocPath:o.walkthroughDocPath}:{},...o?.walkthroughContent!==void 0?{walkthroughContent:o.walkthroughContent}:{},...o?.unresolved!==void 0?{unresolved:o.unresolved}:{}})})}completeTask(t,n,s){return le(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:s?.trim()||void 0})})}launchAssistSession(t,n){return le(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return le(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return le(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return le(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return le(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return le(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return le("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s,o){return le(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s,...o?{reason:o}:{}})})}listWorkflows(t={}){return le(`/api/workflows${ot(t)}`)}getWorkflow(t){return le(`/api/workflows/item${ot({ref:t})}`)}parseWorkflow(t){return le("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return le("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return le("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return le("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return le("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return le(`/api/workflows/item${ot({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return le(`/api/skills${ot(t)}`)}getWorkflowSchema(){return le("/api/workflows/schema")}getWorkflowAnalytics(t={}){return le(`/api/workflows/analytics${ot({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listWorkflowRuns(t={}){return le(`/api/workflows/runs${ot({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return le("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return le(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return le(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return le(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return le(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return le(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return le(`/api/analytics/timeline${ot(t)}`)}getLedgerAnalytics(t={}){return le(`/api/analytics/ledger${ot(t)}`)}inspectCommits(t){return le(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,o){return le(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:o&&o.length>0?o:[]})})}ackMessages(t){return le(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return le(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return le(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let o=await fetch("/api/attachments",{method:"POST",body:s}),r=await o.text(),i={};if(r)try{i=JSON.parse(r)}catch{throw o.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${o.status}）`)}if(!o.ok)throw new Error(typeof i.error=="string"&&i.error||`上传附件失败（HTTP ${o.status}）`);return i}deleteAttachment(t){return le(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(o=>encodeURIComponent(o)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return le(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return le(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return le(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return le(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return le(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let o=this.encodeTaskFileUrl(t,n),r=document.createElement("a");r.href=`${o}?download=1`,r.download=s||n.split("/").pop()||"file",r.rel="noopener",document.body.appendChild(r),r.click(),r.remove()}queryLogs(t={}){return le(`/api/logs${ot(t)}`)}listLogFiles(t="all"){return le(`/api/logs/files${ot({kind:t})}`)}readLogFileTail(t,n,s=400){return le(`/api/logs/files/content${ot({kind:t,file:n,tailLines:s})}`)}createTag(t){return le("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return le(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return le(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return le("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,o){return le("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:o})})}deleteModel(t,n){return le(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,o,r,i){return le("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:o,clearMergeLock:r,queuesPaused:i})})}async listOrphanWorktrees(){let t=await le("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return le("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return le("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return le("/api/performance-plans")}setPerformancePlanEnabled(t){return le("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return le("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return le(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return le(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return le("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return le(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return le(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return le("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return le("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return le(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return le(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return le(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return le(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return le(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return le("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return le("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return le(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return le(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return le("/api/repos")}addOrCreateRepository(t){return le("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return le(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return le(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return le(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return le("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return le(`/api/fs/browse${ot({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return le("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return le("/api/update/status")}checkForUpdates(){return le("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return le("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return le("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return le("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return le("/api/system/status")}restartSystem(){return le("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return le("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return le(`/api/system/hibernate-status${ot({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return le("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return le("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return le(`/api/tests/profiler${ot({top:t,recentRuns:n})}`)}previewSmartTest(t){return le(`/api/tests/smart-config/preview${ot({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return le("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return le(`/api/extensions${ot({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return le(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return le("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return le("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return le("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return le(`/api/extensions/jobs${ot({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};oi(new ls);})();
