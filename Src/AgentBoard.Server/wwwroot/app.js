"use strict";(()=>{var Ji={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function fe(e,t=14,n=""){let s=Ji[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var Qi=1e3,Yi=10,Qn=new Map,rt=[],En=new Map,ga=!1;function xs(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function ha(){rt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(Qi+t*Yi))})}function Xi(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function va(){ga||(ga=!0,window.addEventListener("keydown",e=>{if(rt.length===0)return;let t=rt[rt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){rt.pop();return}if(e.key==="Escape"){if(Qn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Yn(t.id,"escape");return}if(e.key==="Tab"){let s=xs(n);if(s.length===0)return;let r=s[0],i=s[s.length-1],o=document.activeElement;!o||!n.contains(o)?(e.preventDefault(),(e.shiftKey?i:r).focus()):e.shiftKey&&o===r?(e.preventDefault(),i.focus()):!e.shiftKey&&o===i&&(e.preventDefault(),r.focus())}},!0))}function We(e){va(),Qn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;En.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{En.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=En.get(e.id)===!0;En.set(e.id,!1),s&&n.target===t&&Yn(e.id,"backdrop")}))}function Re(e,t){va(),Qn.has(e)||We({id:e});let n=document.getElementById(e);if(!n)return;let s=rt.findIndex(o=>o.id===e),r=null;if(s>=0)r=rt[s].openerEl,rt.splice(s,1);else{let o=document.activeElement;o&&!n.contains(o)&&(r=o)}if(rt.push({id:e,openerEl:r}),ha(),n.classList.remove("hidden"),t?.focusSelector){let o=n.querySelector(t.focusSelector);if(o){o.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let o=n.querySelector("[autofocus]")||xs(n)[0];o?o.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function Te(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),En.delete(e);let n=rt.findIndex(r=>r.id===e),s=null;if(n>=0&&(s=rt[n].openerEl,rt.splice(n,1)),ha(),s&&s.isConnected&&rt.length===0)s.focus();else if(rt.length>0){let r=document.getElementById(rt[rt.length-1].id);r&&!r.contains(document.activeElement)&&xs(r)[0]?.focus()}}function Yn(e,t="button"){let n=Qn.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(Xi(s),A(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||Te(e)):Te(e),!0)}function Mt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Pn(){for(let e=rt.length-1;e>=0;e--){let t=rt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}var wa={Approved:"已批准",Pending:"待审批",Rejected:"已驳回",Superseded:"已失效/终态关闭"},Cn={None:"无",RebaseConflict:"变基冲突",VerifyFailed:"验证失败",PushRejected:"推送被拒",WorkspaceInvalid:"工作区无效",InternalError:"内部异常",DeliveryVerificationFailed:"交付校验失败",TransientNetworkFailed:"纯网络抖动故障"};function Xn(e,t){let n=(e||"").trim(),s=t?.slice().reverse().find(i=>i.kind==="MergeFailed"||i.kind==="DeliveryMismatch"),r=`${n}
${s?.message||""}`;return r.trim()?/TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(r)?{kind:"TransientNetworkFailed",label:Cn.TransientNetworkFailed,isTransientNetwork:!0,hint:"远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。"}:/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(r)?{kind:"DeliveryVerificationFailed",label:Cn.DeliveryVerificationFailed,isTransientNetwork:!1,hint:"交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。"}:/推送被拒|PUSH_REJECTED/i.test(r)?{kind:"PushRejected",label:Cn.PushRejected,isTransientNetwork:!1,hint:"上游主干已推进导致推送被拒，需同步最新主干后重交卷。"}:/变基冲突|REBASE_CONFLICT/i.test(r)?{kind:"RebaseConflict",label:Cn.RebaseConflict,isTransientNetwork:!1,hint:"合入主干时发生代码变基冲突，需解决冲突后重新验证提交。"}:/验证失败|VerifyFailed|测试失败/i.test(r)?{kind:"VerifyFailed",label:Cn.VerifyFailed,isTransientNetwork:!1,hint:"合入前构建或测试验证未通过，需修复代码或测试后重新提交。"}:null:null}function tt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let s=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(s)return s;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var nt={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},fn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},ka={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function Zn(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":nt[e]||e}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function ct(e){return e?e.slice(0,10):""}function De(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function es(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${s} ${r}:${i}`}function ts(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${r}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${s}:${r}`}function Ts(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${r}:${i}:${o}`}function _e(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let r=Math.floor(n/60),i=n%60;return i>0?`${r}h ${i}m`:`${r}h`}function ze(e){return e==null||!Number.isFinite(e)?"":_e(Math.max(0,e)/1e3)}function ns(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${_e(t)}`}var ya=4500,Zi=1e4;function er(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function A(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??er(e),r=t?.durationMs??(s?Zi:ya);n._duration=r;let i=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??ya)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${fe("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${fe("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${fe("x",13)}</button>`;let v=n.querySelector(".toast-close-btn");v&&(v.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function Oe(e,t="已复制"){if(!navigator.clipboard){A(e);return}navigator.clipboard.writeText(e).then(()=>A(`${t}：${e}`)).catch(()=>A(e))}function It(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let l=o.parentId&&n.has(o.parentId)?o.parentId:null,v=t.get(l)||[];v.push(o),t.set(l,v)}for(let o of t.values())o.sort((l,v)=>l.sortOrder-v.sortOrder||l.id-v.id);let s=[],r=new Set,i=(o,l,v)=>{let u=t.get(o)||[];for(let c of u){if(r.has(c.id))continue;r.add(c.id);let m=v?`${v} / ${c.name}`:c.name;s.push({tag:c,depth:l,fullPath:m}),i(c.id,l+1,m)}};return i(null,0,""),s}function Ms(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,r=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Ln=null,ba=!1;function Fe(e,t="确认操作",n="确定",s=!1){let r=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),v=document.getElementById("confirmModalCancelBtn"),u=document.getElementById("confirmModalCloseBtn");return!r||!i||!o||!l||!v||!u?Promise.resolve(!1):(Ln&&Ln(!1),ba||(ba=!0,We({id:"confirmModal",onClose:()=>{Ln?.(!1)}})),i.textContent=t,o.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(c=>{let m=!1,f=g=>{m||(m=!0,Ln=null,l.onclick=null,v.onclick=null,u.onclick=null,Te("confirmModal"),c(g))};Ln=f,l.onclick=()=>f(!0),v.onclick=()=>f(!1),u.onclick=()=>f(!1),Re("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function An(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function Xe(e){return!!(e&&e.hasActiveRepository!==!1&&e.snapshot)}function Is(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),s=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:s}}catch{}return{}}function gn(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function $a(e){let t=e.snapshot?(()=>{let{generatedAtUtc:n,...s}=e.snapshot;return s})():null;return JSON.stringify({hasActiveRepository:e.hasActiveRepository!==!1&&!!e.snapshot,activeRepositoryId:e.activeRepositoryId??null,repositories:e.repositories??[],userConfig:e.userConfig??null,snapshot:t,adapters:e.adapters,modelsByAdapter:e.modelsByAdapter,connectedWaiterTaskIds:e.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:e.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:e.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:e.pendingMergeRetryTaskIds,testQueue:e.testQueue,mergeQueue:e.mergeQueue,performancePlan:e.performancePlan})}function Sa(e,t){let n=!1,s=!1,r=!0,i=!1,o="",l="",v="",u=m=>{t.onFollowAgentRepoMeta({repoName:m.snapshot?.repositoryName||"",boardRevision:typeof m.boardRevision=="number"?m.boardRevision:(m.snapshot?.tasks||[]).reduce((f,g)=>f+(g.revision??1),0),latestSeq:m.latestActivitySeq})};async function c(m=!1,f=!1){if(!(m&&t.getSystemLifecycleMode()==="stopped")){if(n){s=!0,i=i||f,r=r&&m;return}n=!0;try{let g=t.getFilterState(),R=Ms(g,t.getArchivedSectionExpanded()),F=await e.getSnapshot(R),T=$a(F),P=t.getBoardState(),L=f||!P||T!==o;t.setBoardState(F),o=T,u(F);let $=!1;if(t.getActiveView()==="timeline"&&Xe(F)){let B=g.timePreset==="all"?{...g,timePreset:t.getTimelineRangePreset()}:g,C=Ms(B,t.getTimelineIncludeArchived()),[h,W]=await Promise.all([e.getTimeline(C),e.getLedgerAnalytics({fromUtc:C.fromUtc,toUtc:C.toUtc}).catch(()=>null)]),O=JSON.stringify(h),K=JSON.stringify(W);$=f||!t.getTimelineReport()||O!==l||K!==v,t.setTimelineReport(h),t.setLedgerReport(W),l=O,v=K}L||$?t.onRenderMainView():t.onRenderHeaderAndPopovers(),(Xe(F)&&(!!F.snapshot.hibernateActive||(F.snapshot.userPausedTaskCount??0)>0)||t.isHibernateTrackingActive())&&t.onSyncHibernateStatus(!0);let I=t.getSelectedTaskId();I!==null&&Xe(F)&&await t.onOpenDetailSilent(I),t.getActiveView()==="workflows"&&t.isWorkflowStudioMounted()&&t.onRefreshWorkflowCatalog(),t.onRefreshSessionLocalIfOpen()}catch(g){if(t.isUpdateReconnecting()||t.getSystemLifecycleMode()!=="normal")return;let R=g.message||String(g);t.getBoardState()?m||A(`刷新失败：${R}`):t.onRenderErrorState("暂时无法读取 AgentBoard 数据（将自动重试）",R)}finally{if(n=!1,s){let g=r,R=i;s=!1,r=!0,i=!1,g&&t.getSystemLifecycleMode()==="stopped"||c(g,R)}}}}return t.liveEventCallbacks&&e.setLiveEventCallbacks?.({...t.liveEventCallbacks,onResyncRequired:m=>{t.liveEventCallbacks?.onResyncRequired?.(m),c(!0,!0)}}),{refreshAll:c,resetSignatures(){o="",l="",v=""},connectAndStart(){(async()=>{try{await e.connect(m=>{!m||typeof m!="object"||!("snapshot"in m)&&!("hasActiveRepository"in m)||(t.setBoardState(m),o=$a(m),u(m),t.onRenderMainView())},()=>{c(!0,!1)},m=>{let f=document.getElementById("bootSubText");f&&!t.getBoardState()&&(f.textContent=m)}),t.getBoardState()||await c(!1,!0),t.onInitialConnected?.()}catch(m){t.onRenderErrorState("连接 AgentBoard 失败",m.message||String(m))}})()},bindHashChange(m){window.addEventListener("hashchange",()=>{let f=Is();f.view&&(f.view==="workflows"?m.onOpenWorkflowStudio(f.ref):m.onSwitchView(f.view))})}}}function xa(e){let{batchActionBarEl:t,transport:n,selectedTaskIds:s}=e,r=e.getBoardState();if(!r||!Xe(r)||e.getActiveView()!=="board"){t.classList.add("hidden"),t.innerHTML="";return}let i=r.snapshot.tasks||[],o=new Map(i.map(h=>[h.id,h]));for(let h of[...s])o.has(h)||s.delete(h);if(s.size===0){t.classList.add("hidden"),t.innerHTML="";return}let l=[...s].map(h=>o.get(h)).filter(h=>!!h),v=l.filter(h=>h.status!=="Done"&&h.status!=="Cancelled"),u=l.filter(h=>!h.isArchived&&h.status==="Draft"),c=l.filter(h=>!h.isArchived&&(h.status==="Failed"||h.status==="Cancelled")),m=l.filter(h=>!h.isArchived),f=l.filter(h=>!!h.isArchived),g=l.filter(h=>!h.isArchived&&h.status!=="Done"&&h.status!=="Cancelled"),R=i.filter(h=>!h.isArchived&&["Draft","Blocked","Queued"].includes(h.status));t.classList.remove("hidden"),t.innerHTML=`
    <div class="batch-bar-left">
      <span class="batch-count-pill">已选 <strong>${l.length}</strong> 条工单</span>
      ${R.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${R.length})</button>`:""}
      <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${i.length})</button>
      <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
    </div>
    <div class="batch-bar-actions">
      <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${v.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${fe("edit",12)}<span>批量编辑${v.length>0?` (${v.length})`:""}</span></button>
      ${u.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${fe("play",12)}<span>发布 (${u.length})</span></button>`:""}
      ${c.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${fe("rotate-ccw",12)}<span>重激活 (${c.length})</span></button>`:""}
      ${m.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${fe("archive",12)}<span>归档 (${m.length})</span></button>`:""}
      ${f.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${fe("archive-restore",12)}<span>恢复 (${f.length})</span></button>`:""}
      ${g.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${fe("x",12)}<span>撤销 (${g.length})</span></button>`:""}
    </div>
  `;let F=t.querySelector("#batchSelectNotStartedBtn");F&&(F.onclick=()=>{s.clear();for(let h of R)s.add(h.id);e.onRenderMainView()}),t.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let h of i)s.add(h.id);e.onRenderMainView()},t.querySelector("#batchClearSelectionBtn").onclick=()=>{s.clear(),e.clearLastSelectedTaskId(),e.onRenderMainView()};let T=t.querySelector("#batchOpenEditBtn");T&&(T.onclick=()=>{let h=e.getBoardState();h&&l.length>0&&e.onOpenBatchEdit(h,l)});let P=t.querySelector("#batchPublishBtn");P&&(P.onclick=()=>{(async()=>{try{let h=await n.batchUpdateTasks({taskIds:u.map(W=>W.id),publishDrafts:!0});A(h.message||`已批量发布 ${h.updatedCount} 条草稿工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){A(`批量发布失败：${h.message}`)}})()});let L=async(h,W,O)=>{let K=0,Q=[];for(let S of h)try{await O(S),K++}catch(E){let k=E instanceof Error?E.message:String(E);console.warn(`[AgentBoard] 批量${W}工单 #${S.id} 失败:`,E),Q.push(`#${S.id}: ${k}`)}return{okCount:K,failures:Q}},$=(h,W,O)=>{if(O.length===0)return`已批量${h} ${W} 条工单`;let K=O.slice(0,3).join("；"),Q=O.length>3?` 等 ${O.length} 项`:"";return`已${h} ${W} 条工单，${O.length} 条失败（${K}${Q}）`},D=t.querySelector("#batchRetryBtn");D&&(D.onclick=()=>{(async()=>{let{okCount:h,failures:W}=await L(c,"重新激活",O=>n.retryTask(O.id));A($("重新激活",h,W)),s.clear(),await e.onRefreshAll(!1,!0)})()});let I=t.querySelector("#batchArchiveBtn");I&&(I.onclick=()=>{(async()=>{if(await Fe(`确定批量归档已选的 ${m.length} 条工单吗？`,"批量归档工单","确认归档"))try{let W=m.map(Q=>Q.id),O=await n.archiveTasksBatch(W,!0),K=e.getSelectedTaskId();K!==null&&W.includes(K)&&e.onCloseDetailDrawer(),A(O.message||`已批量归档 ${W.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(W){A(`批量归档失败：${W.message}`)}})()});let B=t.querySelector("#batchUnarchiveBtn");B&&(B.onclick=()=>{(async()=>{try{let h=f.map(O=>O.id),W=await n.archiveTasksBatch(h,!1);A(W.message||`已批量恢复 ${h.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){A(`批量恢复失败：${h.message}`)}})()});let C=t.querySelector("#batchCancelBtn");C&&(C.onclick=()=>{(async()=>{if(!await Fe(`确定批量撤销已选的 ${g.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let{okCount:W,failures:O}=await L(g,"撤销",K=>n.cancelTask(K.id,"KeepDependentsBlocked",!1));A($("撤销",W,O)),s.clear(),await e.onRefreshAll(!1,!0)})()})}function Rn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function tr(e){let t=!1,n=!1;for(let s=0;s<e.length;s++){let r=e[s];if(r==="'"&&!n)t=!t;else if(r==='"'&&!t)n=!n;else if(r==="#"&&!t&&!n&&(s===0||/\s/.test(e[s-1])))return e.slice(0,s).trim()}return e.trim()}function nr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],s=!1,r=-1,i=-1,o=null;for(let l of t){let v=l.trim();if(!v||v.startsWith("#"))continue;let u=l.length-l.trimStart().length;if(!s){u===0&&/^inputs\s*:\s*(#.*)?$/.test(v)&&(s=!0,r=u);continue}if(u<=r)break;let c=tr(v),m=c.indexOf(":");if(m<=0)continue;let f=c.slice(0,m).trim(),g=c.slice(m+1).trim();o===null||u<=i?(o&&n.push(o),i=u,o={name:Rn(f),type:"string",required:!1,defaultValue:g?Rn(g):void 0}):o&&(f==="type"&&g?o.type=Rn(g):f==="required"?o.required=g.toLowerCase()==="true":f==="default"&&g!=="null"&&g!=="~"?o.defaultValue=Rn(g):f==="description"&&g&&(o.description=Rn(g)))}return o&&n.push(o),n}function sr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function yt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Pt(e,t,n="— 请选择工作流模板 —"){let s=e.filter(l=>!l.kind||l.kind==="Workflow"),r=s.length>0?s:e,i=[`<option value="">${a(n)}</option>`],o=!!(t&&r.some(l=>l.canonicalRef===t));t&&!o&&i.push(`<option value="${a(t)}">${a(t)} (已配置)</option>`);for(let l of r)i.push(`<option value="${a(l.canonicalRef)}">${a(sr(l))}</option>`);return i.join("")}function Vt(e,t,n,s){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let o=t[i.name]??i.defaultValue??"",l=i.required?' <span style="color:var(--err);">*</span>':"",v=i.description?`<span class="text-faint" style="font-size:11px;">${a(i.description)}</span>`:"",u=`${s}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${a(i.name)}${l} <code class="text-faint">(${a(i.type||"string")})</code></span>
        <input id="${a(u)}" type="text" data-wf-input="${a(i.name)}" value="${a(o)}" placeholder="${a(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${v}
      </label>
    `}).join("")}</div>`}function gt(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let s=n.dataset.wfInput;s&&(t[s]=n.value)}),t}function _t(e){let t={};for(let[n,s]of Object.entries(e)){let r=n.trim();r&&s!==""&&(t[r]=s)}return Object.keys(t).length>0?t:void 0}var Es=new Map,Ps=new Map;function Wt(){Es.clear(),Ps.clear()}function tn(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function bt(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function Ct(e,t,n=!1){let s=t??"__global__";if(!n){let o=Es.get(s);if(o)return o}let r=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(r?.workflows)?r.workflows:[];return Es.set(s,i),i}async function Lt(e,t,n=!1){if(!t)return[];let s=n?void 0:Ps.get(t);if(s)return s;let r=await e.getWorkflow(t),i;return r.definition&&r.definition.inputs&&typeof r.definition.inputs=="object"?i=Object.entries(r.definition.inputs).map(([o,l])=>({name:o,type:l?.type||"string",required:!!l?.required,defaultValue:l?.default!=null?String(l.default):"",description:l?.description||""})):i=nr(r.yamlContent),Ps.set(t,i),i}function jt(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Bs(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function Ta(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function Ma(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function Ia(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${Ma(e)}`,cls:n}}function ar(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let s=e.metrics?.[n],r=e.metricDeltas?.[n],i=r!==void 0?Ia(r):null;return`<span class="wf-kpi-chip">${a(n)}=${a(Ma(s))}${i?` <span class="wf-kpi-delta ${i.cls}">(${a(i.text)})</span>`:""}</span>`}).join("")}function or(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,s])=>{if(s==null||!Number.isFinite(s))return`<span class="wf-kpi-chip">${a(n)}: —</span>`;let r=Ia(s);return`<span class="wf-kpi-chip">${a(n)}: <span class="wf-kpi-delta ${r.cls}">${a(r.text)}/1M</span></span>`}).join("")}function ss(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${a(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
    `;let s=Array.isArray(e.rounds)?e.rounds:[],r=e.totalInputTokens>0?e.totalCachedTokens/e.totalInputTokens:null,i=(e.totalInputTokens||0)+(e.totalOutputTokens||0),o=`
    <div class="wf-analytics-summary">
      <span class="wf-analytics-stat" title="输入 ${e.totalInputTokens} / 输出 ${e.totalOutputTokens}">
        总 Token <strong>${a(jt(i))}</strong>
        <span class="text-faint">(${a(jt(e.totalInputTokens))} in / ${a(jt(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${a(Ta(r))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${a(jt(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${a(Bs(e.totalEstimatedCostUsd))}</strong>
      </span>
      <span class="wf-analytics-stat">
        轮次 <strong>${s.length}</strong>
      </span>
      ${t.budgetExceededTriggered?'<span class="tag tag-warn">⚠ 已触发预算上限</span>':""}
    </div>
  `,l=s.length>0?`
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
            ${s.map(u=>{let c=[u.startCheckpointId?`起:${u.startCheckpointId}`:"",u.endCheckpointId?`止:${u.endCheckpointId}`:""].filter(Boolean).join(" · "),m=u.durationSeconds!=null&&Number.isFinite(u.durationSeconds)?_e(u.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${a(c||`第 ${u.roundIndex} 轮`)}">
                    <strong>R${u.roundIndex}</strong>
                    ${c?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${u.stepExecutionCount}</td>
                  <td class="mono">${a(m)}</td>
                  <td class="mono" title="输入 ${u.inputTokens} / 输出 ${u.outputTokens}">${a(jt(u.inputTokens))} / ${a(jt(u.outputTokens))}</td>
                  <td class="mono" title="缓存 ${u.cachedTokens} / 总输入 ${u.inputTokens}">${a(Ta(u.cacheHitRate))}${u.cachedTokens>0?` <span class="text-faint">(${a(jt(u.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${a(Bs(u.estimatedCostUsd))}</td>
                  <td>${ar(u)}</td>
                  <td>${or(u)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',v=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(u=>`<span class="tag mono" title="${a(`${u.adapterName}/${u.model} · ${u.stepExecutionCount} 步 · cache ${u.cachedTokens}`)}">${a(u.model)}: ${a(jt(u.inputTokens+u.outputTokens))} · ${a(Bs(u.estimatedCostUsd))}</span>`).join("")}
      </div>`:"";return`
    <div class="wf-analytics-box">
      <div class="wf-analytics-head">
        <strong>分轮 Token / Cache / KPI 账本</strong>
        ${n}
      </div>
      ${o}
      ${l}
      ${v}
    </div>
  `}var vn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function nn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function Dn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],r=tt(e),i=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:r,o=e?.adapters?.find(c=>c.name.toLowerCase()===i.toLowerCase()),l=s?.model?.trim()||t,u=(e?.modelsByAdapter?.[i]||[]).find(c=>c.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:i,adapterDisplayName:o?.displayName||i,model:l,modelDisplayName:u?.displayName||l}}function zt(e,t,n,s){let r=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),o=nn(i),l=vn.map(u=>{let c=Dn(t,u.key),m=c.isConfigured&&c.adapterName.toLowerCase()===r&&c.model.toLowerCase()===i,f=o===u.key&&(r==="auto"||r===""||!c.isConfigured),g=m||f,R=c.isConfigured?`${c.adapterDisplayName} · ${c.modelDisplayName}`:"未配置（点配置）",F=c.isConfigured?`${u.label} 档位 → ${c.adapterDisplayName} (${c.adapterName}) / ${c.modelDisplayName} (${c.model})`:`${u.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${u.badgeClass}${g?" is-active":""}${c.isConfigured?"":" is-unconfigured"}" data-tier-key="${u.key}" title="${a(F)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${a(u.label)}</span>
          ${g?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${a(R)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${fe("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(u=>{u.onclick=()=>{let c=u.dataset.tierKey,m=Dn(t,c);s.onSelectTier(c,m)}});let v=e.querySelector(".tier-config-link");v&&s.onOpenTierConfig&&(v.onclick=()=>s.onOpenTierConfig?.())}var ir={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function rr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function lr(e){return ir[e]||e||"模型"}var hn=null;function ft(e,t){let n=t.boardState,s=t.adapterName||"",r=t.value??"",i=!!t.allowEmpty,o=t.emptyLabel||"（留空 / 跟随默认）",l=!!t.includeTierOptions,v=t.allowCustom!==!1,u=!!t.allowSaveCustom,c=t.placeholder||"选择模型...",m=!1,f=!1,g=!1,R=!1,F="",T=-1,P=null;e.classList.add("ms-host");let L=()=>s&&s!=="auto"&&s!=="tier"?s:tt(n),$=()=>{let d=L();return n?.adapters?.find(p=>p.name.toLowerCase()===d.toLowerCase())||null},D=()=>{let d=L();if(!n?.modelsByAdapter)return[];let p=n.modelsByAdapter[d];if(p)return p;let w=Object.keys(n.modelsByAdapter).find(U=>U.toLowerCase()===d.toLowerCase());return w?n.modelsByAdapter[w]:[]},I=()=>{let d=[],p=new Set;if(l)for(let U of vn){let V=Dn(n,U.key),y=V.isConfigured?`→ ${V.adapterDisplayName} / ${V.modelDisplayName}`:`→ 跟随默认环境 (${V.adapterDisplayName})`;d.push({group:"tier",value:U.key,displayName:`${U.label} 档位`,subtitle:U.key,description:`${U.shortDesc} ${y}`,sourceLabel:"用户档位",tierKey:U.key}),p.add(U.key.toLowerCase())}let w=D();for(let U of w){let V=U.modelId.toLowerCase();l&&p.has(V)||(p.add(V),d.push({group:rr(U),value:U.modelId,displayName:U.displayName||U.modelId,subtitle:U.displayName&&U.displayName!==U.modelId?U.modelId:"",description:U.description||"",sourceLabel:lr(U.source)}))}return d},B=d=>{if(!d)return null;let p=I(),w=p.find(U=>U.value.toLowerCase()===d.toLowerCase());if(w)return w;if(l){let U=nn(d);if(U)return p.find(V=>V.group==="tier"&&V.value===U)||null}return null},C=d=>d?B(d)!==null:i,h=()=>{t.onChange?.(r,{isCustom:m||!!r&&!C(r),saveCustom:f})},W=()=>{R&&(R=!1,F="",T=-1,P&&(P.remove(),P=null),document.removeEventListener("mousedown",O,!0),document.removeEventListener("keydown",K,!0),window.removeEventListener("resize",Q),hn===W&&(hn=null),N())},O=d=>{let p=d.target;p&&(e.contains(p)||P?.contains(p)||W())},K=d=>{R&&d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),W())},Q=()=>{if(!P)return;let d=e.querySelector(".ms-trigger");if(!d)return;let p=d.getBoundingClientRect(),w=Math.max(p.width,280),U=Math.min(w,window.innerWidth-20),V=Math.max(10,Math.min(p.left,window.innerWidth-U-10)),y=window.innerHeight-p.bottom-12,M=p.top-12,x=y<220&&M>y,_=Math.max(160,Math.min(340,x?M:y));P.style.width=`${U}px`,P.style.left=`${V}px`,x?(P.style.top="auto",P.style.bottom=`${window.innerHeight-p.top+4}px`):(P.style.bottom="auto",P.style.top=`${p.bottom+4}px`);let X=P.querySelector(".ms-list");X&&(X.style.maxHeight=`${Math.max(120,_-92)}px`)},S=(d,p=!1)=>{r=d,m=p,p||(f=!1),W(),N(),h(),p&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},E=async()=>{let d=L();if(!(!d||g)){g=!0,N(),R&&H();try{let p=await t.transport.refreshAdapterModels(d);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[p.adapterName||d]:p.models||[]}),t.onModelsRefreshed?.(p.adapterName||d,p.models||[]),A(`已刷新 ${d} 模型列表（${(p.models||[]).length} 个）`)}catch(p){A(`刷新模型失败：${p.message}`)}finally{g=!1,N(),R&&H()}}},k=()=>{let d=F.trim().toLowerCase(),p=[];i&&(!d||o.toLowerCase().includes(d)||"默认".includes(d)||"留空".includes(d))&&p.push({type:"empty"});for(let w of I())(!d||w.displayName.toLowerCase().includes(d)||w.value.toLowerCase().includes(d)||w.description.toLowerCase().includes(d)||w.sourceLabel.toLowerCase().includes(d))&&p.push({type:"entry",entry:w});return p},H=()=>{if(!P)return;let d=P.querySelector(".ms-list");if(!d)return;let p=k();if(p.length===0){d.innerHTML=`<div class="ms-empty">未找到匹配「${a(F)}」的模型${v?"，可在下方手动输入自定义 ID":""}</div>`;return}let w={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},U=[],V=0,y=null;for(let M of p){if(M.type==="empty"){let j=!m&&r==="",te=V===T;U.push(`
          <button type="button" class="ms-option${j?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${V}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${a(o)}</span>
            </div>
            ${j?'<span class="ms-check">✓</span>':""}
          </button>
        `),V++;continue}let{entry:x}=M;x.group!==y&&(y=x.group,U.push(`<div class="ms-group-label">${a(w[x.group])}</div>`));let _=!m&&r.toLowerCase()===x.value.toLowerCase(),X=V===T,se=x.tierKey?`<span class="ms-tier-tag tier-badge-${x.tierKey}">${a(x.tierKey.toUpperCase())}</span>`:"";U.push(`
        <button type="button" class="ms-option${_?" is-selected":""}${X?" is-highlighted":""}" data-ms-idx="${V}" data-ms-val="${a(x.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${se}
              <span class="ms-option-name">${a(x.displayName)}</span>
              ${x.subtitle?`<span class="ms-option-id mono">${a(x.subtitle)}</span>`:""}
              <span class="ms-option-source">${a(x.sourceLabel)}</span>
            </div>
            ${x.description?`<div class="ms-option-desc">${a(x.description)}</div>`:""}
          </div>
          ${_?'<span class="ms-check">✓</span>':""}
        </button>
      `),V++}d.innerHTML=U.join(""),d.querySelectorAll("[data-ms-val]").forEach(M=>{M.onclick=()=>{S(M.dataset.msVal??"",!1)}})},b=()=>{if(R){W();return}hn&&hn!==W&&hn(),hn=W,R=!0,F="",T=-1;let d=$(),p=!!d?.capabilities?.supportsDynamicModelSync,w=L();P=document.createElement("div"),P.className="ms-dropdown",P.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${a(d?.displayName||w||"")} 模型名称或 ID..." />
        ${p?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${a(d?.displayName||w)} 重新拉取模型列表">${fe("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${v?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(P),H(),Q(),N();let U=P.querySelector(".ms-search-input");U.oninput=()=>{F=U.value,T=0,H()},U.onkeydown=M=>{let x=k();if(M.key==="ArrowDown")M.preventDefault(),x.length>0&&(T=(T+1)%x.length,H(),P?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(M.key==="ArrowUp")M.preventDefault(),x.length>0&&(T=T<=0?x.length-1:T-1,H(),P?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(M.key==="Enter"){M.preventDefault();let _=x[T>=0?T:0];_?S(_.type==="empty"?"":_.entry.value,!1):v&&F.trim()&&S(F.trim(),!0)}};let V=P.querySelector(".ms-dropdown-refresh");V&&(V.onclick=()=>{E()});let y=P.querySelector(".ms-custom-trigger");y&&(y.onclick=()=>{let M=F.trim()||r;S(M,!0)}),window.setTimeout(()=>U.focus(),0),document.addEventListener("mousedown",O,!0),document.addEventListener("keydown",K,!0),window.addEventListener("resize",Q)},N=()=>{let p=!!$()?.capabilities?.supportsDynamicModelSync,w=B(r),U="";m?U=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${a(r||"手动输入中...")}</span></span>`:r?w?U=`
        <span class="ms-trigger-text">
          ${w.tierKey?`<span class="ms-tier-tag tier-badge-${w.tierKey}">${a(w.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${a(w.displayName)}</span>
          ${w.subtitle?`<span class="ms-trigger-id mono">${a(w.subtitle)}</span>`:""}
        </span>
      `:U=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${a(r)}</span><span class="ms-option-source">自定义</span></span>`:U=`<span class="ms-trigger-text ms-trigger-placeholder">${a(i?o:c)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${R?" is-open":""}" aria-expanded="${R?"true":"false"}">
          ${U}
          <span class="ms-chevron">▾</span>
        </button>
        ${p?`<button type="button" class="btn btn-sm ms-refresh-btn${g?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${g?"disabled":""}>${fe("refresh",13)}</button>`:""}
      </div>
      ${v&&m?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${a(r)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${u?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${f?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let V=e.querySelector(".ms-trigger");V.onclick=()=>b();let y=e.querySelector(".ms-refresh-btn");y&&(y.onclick=()=>{E()});let M=e.querySelector(".ms-custom-input");M&&(M.oninput=()=>{r=M.value.trim(),h()});let x=e.querySelector(".ms-save-custom-cb");x&&(x.onchange=()=>{f=x.checked,h()});let _=e.querySelector(".ms-back-picker-btn");_&&(_.onclick=()=>{m=!1,f=!1,N(),b()})};return N(),{getValue:()=>r.trim(),isCustomValue:()=>m||!!r.trim()&&!C(r.trim()),shouldSaveCustom:()=>m&&f,setState(d){d.boardState!==void 0&&(n=d.boardState),d.adapterName!==void 0&&(s=d.adapterName),d.includeTierOptions!==void 0&&(l=d.includeTierOptions),d.allowEmpty!==void 0&&(i=d.allowEmpty),d.value!==void 0&&(r=d.value,m=!1,f=!1),N(),R&&H()},destroy(){W(),e.innerHTML=""}}}var dr={AutoImplement:"自动开发",PlanOnly:"仅制定方案",Workflow:"工作流编排",Manual:"人工参与"};function Ba(e,t,n){let s=document.getElementById("batchEditModal"),r=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),o=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),v=document.getElementById("bePriority"),u=document.getElementById("bePriorityHint"),c=document.getElementById("beMode"),m=document.getElementById("beWorkflowWrap"),f=document.getElementById("beWorkflowId"),g=document.getElementById("beWorkflowMeta"),R=document.getElementById("beClearWorkflow"),F=document.getElementById("beWorkflowInputsHost"),T=document.getElementById("beAutoMerge"),P=document.getElementById("beRequireWalkthrough"),L=document.getElementById("bePreset"),$=document.getElementById("beParentTask"),D=document.getElementById("beModelMode"),I=document.getElementById("beTierShortcutHost"),B=document.getElementById("beModelCustomWrap"),C=document.getElementById("beAdapter"),h=document.getElementById("beModelSelectorHost"),W=document.getElementById("beModelHint"),O=document.getElementById("beTagMode"),K=document.getElementById("beTagPickerWrap"),Q=document.getElementById("beTagPicker"),S=document.getElementById("bePublishDraftsWrap"),E=document.getElementById("bePublishDrafts"),k=document.getElementById("bePublishDraftsLabel"),H=document.getElementById("beChangeSummary"),b=document.getElementById("submitBatchEditBtn"),N=null,d=[],p="keep",w=null,U=new Set,V=null,y=[],M=[],x=0,_=()=>{let ie=se();return ie.length>0&&ie.every(ee=>!!ee.workflowRunId)},X=async ie=>{try{let ue=se().some(xe=>xe.executionMode==="Workflow"||!!xe.workflowId),re=c.value==="Workflow"||c.value===""&&ue;m.classList.toggle("hidden",!re);let de=_();if(c.disabled=de,f.disabled=de||R.checked,R.disabled=de||c.value==="Workflow",c.value==="Workflow"&&(R.checked=!1),!re){g.textContent="",F.classList.add("hidden"),F.innerHTML="";return}let ke=++x,we=ie!==void 0?ie||"":f.value;try{y=await Ct(e,N?.activeRepositoryId)}catch{y=[]}if(ke!==x)return;f.innerHTML=Pt(y,we,"— 保持各工单原样 —"),f.value=we;let he=y.find(xe=>xe.canonicalRef===we);if(g.textContent=he?[he.description,he.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!we||R.checked){M=[],F.classList.add("hidden"),F.innerHTML="";return}F.classList.remove("hidden"),F.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{M=await Lt(e,we)}catch{M=[]}if(ke!==x)return;F.innerHTML=Vt(M,{},de,"be"),z()}catch{}},se=()=>d.filter(ie=>ie.status!=="Done"&&ie.status!=="Cancelled"),j=(ie,ee)=>{let ue=ie?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",ee)},te=()=>{if(D.value=p,B.classList.toggle("hidden",p!=="custom"),j(D,p!=="keep"),N){let ee=tt(N),ue=N.config?.defaultModel||"pro";p==="keep"?W.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":p==="default"?W.textContent=`将重置为跟随默认配置（当前：${ee} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:p==="tier"&&w?W.textContent=`将绑定至用户级 ${w.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:W.textContent="将统一设为下方指定的具体运行环境与模型。"}zt(I,N,{adapterName:p==="custom"?C.value:"auto",model:p==="tier"?w||"":p==="custom"&&V?.getValue()||""},{onSelectTier:(ee,ue)=>{p="tier",w=ee,ue.isConfigured||A(`${ee.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),te(),z()},onOpenTierConfig:n?()=>n():void 0});let ie=I.querySelector(".tier-shortcut-bar");if(ie){let ee=document.createElement("button");ee.type="button",ee.className=`btn btn-xs${p==="keep"?" btn-primary":""}`,ee.textContent=p==="keep"?"✓ 保持原样":"保持原样",ee.onclick=()=>{p="keep",w=null,te(),z()},ie.prepend(ee);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${p==="default"?" btn-primary":""}`,ue.textContent=p==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{p="default",w=null,te(),z()},ie.appendChild(ue)}},Y=(ie,ee)=>{if(!N)return;let ue=N.modelsByAdapter?.[ie]||[],re=ee||ue[0]?.modelId||"";V?V.setState({boardState:N,adapterName:ie,value:re}):V=ft(h,{transport:e,boardState:N,adapterName:ie,value:re,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{z()}})},oe=()=>{let ie=O.value;if(K.classList.toggle("hidden",!ie),j(O,!!ie),!ie||!N)return;let ee=It(N.snapshot?.tags||[]);if(ee.length===0){Q.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}Q.innerHTML=ee.map(({tag:ue,depth:re})=>{let de=U.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${re*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${de} />
          <span class="color-dot" style="background:${a(ue.color)};"></span>
          <span>${a(ue.name)}</span>
        </label>
      `}).join(""),Q.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let re=Number(ue.value);ue.checked?U.add(re):U.delete(re),z()}})},pe=()=>{let ee={taskIds:se().map(ke=>ke.id)},ue=[],re=v.value.trim();if(re!==""&&(ee.priority=Number(re),ue.push(`优先级 → P${re}`)),j(v,re!==""),c.value){ee.executionMode=c.value;let ke=dr[c.value]||c.value;ue.push(`执行模式 → ${ke}`)}if(j(c,!!c.value),R.checked&&!R.disabled)ee.clearWorkflowId=!0,ee.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(f.value&&!m.classList.contains("hidden")&&(ee.workflowId=f.value,ue.push(`工作流 → ${f.value}`),!_())){let ke=_t(gt(F));ke&&(ee.workflowInputs=ke,ue.push(`工作流参数 (${Object.keys(ke).length} 项)`))}if(j(f,!!(f.value||R.checked)),T.value&&(ee.autoMerge=T.value==="true",ue.push(`交付方式 → ${ee.autoMerge?"验证合入主干":"仅保留分支"}`)),j(T,!!T.value),P.value&&(ee.requireWalkthrough=P.value==="true",ue.push(`Walkthrough → ${ee.requireWalkthrough?"必须提交":"不强制"}`)),j(P,!!P.value),p==="default")ee.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(p==="tier"&&w)ee.adapterName="auto",ee.model=w,ue.push(`模型 → ${w.toUpperCase()} 档位`);else if(p==="custom"){let ke=V?.getValue()?.trim()||"";C.value&&ke&&(ee.adapterName=C.value,ee.model=ke,ue.push(`模型 → ${C.value} / ${ke}`))}L.value&&(ee.verifyPreset=L.value,ue.push(`验证预设 → ${L.value}`)),j(L,!!L.value),$.value==="__clear__"?(ee.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):$.value&&(ee.parentTaskId=Number($.value),ue.push(`所属父工单 → #${$.value}`)),j($,!!$.value);let de=O.value;return de==="replace"?(ee.tagIds=[...U],ue.push(`标签覆盖 (${U.size} 项)`)):de==="add"&&U.size>0?(ee.addTagIds=[...U],ue.push(`追加标签 (+${U.size})`)):de==="remove"&&U.size>0&&(ee.removeTagIds=[...U],ue.push(`移除标签 (-${U.size})`)),E.checked&&!S.classList.contains("hidden")&&(ee.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:ee,labels:ue}},z=()=>{let ie=se(),{labels:ee}=pe();if(ie.length===0){H.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",b.disabled=!0;return}if(ee.length===0){H.textContent=`尚未改动任何字段（共 ${ie.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,b.disabled=!0;return}H.textContent=`将更新 ${ie.length} 条工单的 ${ee.length} 项改动：${ee.join(" · ")}（其余字段维持各工单原样）。`,b.disabled=!1};v.oninput=z,c.onchange=()=>{X(),z()},f.onchange=()=>{X(f.value),z()},R.onchange=()=>{X(),z()},F.oninput=z,T.onchange=z,P.onchange=z,L.onchange=z,$.onchange=z,E.onchange=z,D.onchange=()=>{let ie=D.value;if(p=ie,ie==="tier"&&!w?w="pro":ie!=="tier"&&(w=null),ie==="custom"&&N){let ee=C.value||tt(N),ue=N.modelsByAdapter?.[ee]||[];Y(ee,V?.getValue()||ue[0]?.modelId||N.config?.defaultModel||"pro")}te(),z()},C.onchange=()=>{let ie=C.value,ee=V?.getValue()||"",ue=N?.modelsByAdapter?.[ie]||[],re=ue.some(de=>de.modelId.toLowerCase()===ee.toLowerCase());Y(ie,re?ee:ue[0]?.modelId||ee),z()},O.onchange=()=>{oe(),z()};let J=(ie,ee)=>{N=ie,d=[...ee],p="keep",w=null,U=new Set;let ue=se(),re=d.length-ue.length,de=ue.filter(Pe=>Pe.status==="Draft").length,ke=ue.filter(Pe=>!!Pe.workflowRunId).length;r.textContent=`批量编辑工单（已选 ${d.length} 条）`;let we=d.slice(0,12).map(Pe=>`#${Pe.id}`).join("、");i.textContent=`${we}${d.length>12?` 等共 ${d.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let he=[];re>0&&he.push(`包含 ${re} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),ke>0&&he.push(`其中 ${ke} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),he.length>0?(o.textContent=`提示：${he.join(" ")}`,o.classList.remove("hidden")):o.classList.add("hidden"),l.reset(),v.value="";let xe=[...new Set(ue.map(Pe=>Pe.priority))];xe.length===1?u.textContent=`当前一致：P${xe[0]}（留空保持原样）`:xe.length>1?u.textContent=`当前混合：P${Math.min(...xe)} ~ P${Math.max(...xe)}（留空保持各自原样）`:u.textContent="留空保持各工单原样",c.value="",f.innerHTML='<option value="">— 保持各工单原样 —</option>',f.value="",R.checked=!1,M=[],T.value="",P.value="",C.innerHTML=(ie.adapters||[]).map(Pe=>`<option value="${a(Pe.name)}">${a(Pe.displayName||Pe.name)} (${Pe.isAvailable?"就绪":"未连"})</option>`).join(""),C.value=tt(ie);let Ie=[...new Set(["default",...ie.config?.verifyPresets||[],"skip"])];L.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Ie.map(Pe=>`<option value="${a(Pe)}">${Pe==="default"?"默认验证":Pe==="skip"?"跳过验证":a(Pe)}</option>`)].join(""),L.value="";let He=new Set(d.map(Pe=>Pe.id)),Ke=(ie.snapshot?.tasks||[]).filter(Pe=>!Pe.isArchived&&!He.has(Pe.id)&&Pe.status!=="Cancelled");$.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...Ke.map(Pe=>`<option value="${Pe.id}">#${Pe.id} [${a(nt[Pe.status]||Pe.status)}] ${a(Pe.title)}</option>`)].join(""),$.value="",O.value="",K.classList.add("hidden"),de>0?(S.classList.remove("hidden"),E.checked=!1,k.textContent=`同时发布其中 ${de} 条草稿工单进入调度`):(S.classList.add("hidden"),E.checked=!1),te(),X(""),z(),Re("batchEditModal")},ae=()=>{V?.destroy(),V=null,d=[],Te("batchEditModal")};return We({id:"batchEditModal",onClose:ae}),document.getElementById("closeBatchEditModalBtn").onclick=ae,document.getElementById("cancelBatchEditBtn").onclick=ae,l.addEventListener("submit",ie=>{ie.preventDefault(),(async()=>{try{let{payload:ee,labels:ue}=pe();if(ee.taskIds.length===0){A("没有可编辑的未终结工单");return}if(ue.length===0){A("请至少修改一个字段后再保存");return}if(p==="custom"){let de=!!V?.isCustomValue(),ke=!!V?.shouldSaveCustom();de&&ke&&ee.adapterName&&ee.model&&await e.saveModel(ee.adapterName,ee.model,ee.model,"批量编辑时保存的自定义模型")}b.disabled=!0,b.textContent="正在应用...";let re=await e.batchUpdateTasks(ee);if(re.failedTasks&&re.failedTasks.length>0){let de=re.failedTasks[0];A(`${re.message}（例如 #${de.taskId}：${de.error}）`)}else A(re.message||`已批量更新 ${re.updatedCount} 条工单`);ae(),await t(re.updatedCount>0)}catch(ee){A(`批量修改失败：${ee.message}`)}finally{b.disabled=!1,b.textContent="应用批量修改"}})()}),{open:J,refresh:ie=>{N=ie,s.classList.contains("hidden")||(V?.setState({boardState:ie}),te())},close:ae}}function Ea(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Cs(e){return e==null||!Number.isFinite(e)?"-":`${Math.round(e*100)}%`}function Pa(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Ca(e){let t=(e||"").toLowerCase();return t==="builtin"?'<span class="tag tag-wf">builtin</span>':t==="verified"?'<span class="tag tag-ok">verified</span>':`<span class="tag tag-warn">${a(e||"draft")}</span>`}function La(e){switch(e){case"Pending":return'<span class="tag tag-warn">待审批</span>';case"TrialApproved":return'<span class="tag tag-plan">已准试用</span>';case"Promoted":return'<span class="tag tag-ok">已晋升</span>';case"Rejected":return'<span class="tag tag-err">已拒绝</span>';default:return`<span class="tag">${a(e)}</span>`}}function Aa(e){return e==="CheckPresetProposal"?'<span class="tag tag-warn">CheckPreset 提案</span>':'<span class="tag tag-wf">Draft Brick</span>'}function cr(e,t){let n=e.replace(/\r\n/g,`
`).split(`
`),s=t.replace(/\r\n/g,`
`).split(`
`);if(n.length*s.length>16e4)return[...n.slice(0,120).map((c,m)=>({kind:"del",oldNo:m+1,text:c})),...s.slice(0,120).map((c,m)=>({kind:"add",newNo:m+1,text:c}))];let r=n.length,i=s.length,o=Array.from({length:r+1},()=>new Uint16Array(i+1));for(let c=r-1;c>=0;c--)for(let m=i-1;m>=0;m--)o[c][m]=n[c]===s[m]?o[c+1][m+1]+1:Math.max(o[c+1][m],o[c][m+1]);let l=[],v=0,u=0;for(;v<r&&u<i;)n[v]===s[u]?(l.push({kind:"ctx",oldNo:v+1,newNo:u+1,text:n[v]}),v++,u++):o[v+1][u]>=o[v][u+1]?(l.push({kind:"del",oldNo:v+1,text:n[v]}),v++):(l.push({kind:"add",newNo:u+1,text:s[u]}),u++);for(;v<r;)l.push({kind:"del",oldNo:v+1,text:n[v]}),v++;for(;u<i;)l.push({kind:"add",newNo:u+1,text:s[u]}),u++;return l}function ur(e,t){if(e===null)return`
      <div class="l4-diff-box mono">
        ${t.replace(/\r\n/g,`
`).split(`
`).map((o,l)=>`
          <div class="l4-diff-line is-add">
            <span class="l4-diff-no">${l+1}</span>
            <span class="l4-diff-sign">+</span>
            <span class="l4-diff-txt">${a(o)}</span>
          </div>
        `).join("")}
      </div>
    `;let n=cr(e,t),s=n.filter(i=>i.kind==="add").length,r=n.filter(i=>i.kind==="del").length;return`
    <div class="l4-diff-summary">
      <span class="tag tag-ok">+${s} 新增</span>
      <span class="tag tag-err">-${r} 删除</span>
      <span class="text-faint" style="font-size:11px;">与当前受信任同名 Brick 对比</span>
    </div>
    <div class="l4-diff-box mono">
      ${n.map(i=>`
        <div class="l4-diff-line is-${i.kind}">
          <span class="l4-diff-no">${i.oldNo??""}/${i.newNo??""}</span>
          <span class="l4-diff-sign">${i.kind==="add"?"+":i.kind==="del"?"-":" "}</span>
          <span class="l4-diff-txt">${a(i.text)}</span>
        </div>
      `).join("")}
    </div>
  `}function Ra(e,t={}){let n=document.getElementById("brickDraftModal"),s=document.getElementById("closeBrickDraftModalBtn"),r=document.getElementById("brickDraftRefreshBtn"),i=document.getElementById("brickTabCatalogBtn"),o=document.getElementById("brickTabDraftsBtn"),l=document.getElementById("brickTabPromotionsBtn"),v=document.getElementById("brickDraftTabBadge"),u=document.getElementById("brickPromoTabBadge"),c=document.getElementById("brickDraftModalBody"),m="bricks",f=!1,g=[],R="",F="",T="",P=!1,L=!1,$=null,D=new Map,I=[],B="",C="",h=null,W="diff",O="repo",K=!1,Q=null,S=[],E=null,k=0,H=0,b=()=>{i.classList.toggle("active",m==="bricks"),o.classList.toggle("active",m==="drafts"),l.classList.toggle("active",m==="promotions");let M=I.filter(x=>x.approvalStatus==="Pending").length;v.textContent=String(M),v.classList.toggle("hidden",M===0),t.onPendingCountChanged?.(M),u.textContent=String(S.length),u.classList.toggle("hidden",S.length===0)},N=async M=>{if(D.has(M))return D.get(M);let x=k;try{let _=await e.getBrick(M);return x!==k?null:(D.set(M,_),_)}catch{return null}},d=()=>{let M=R.trim().toLowerCase(),x=[...new Set(g.map(z=>z.brick?.phase).filter(z=>!!z))].sort(),_=g.filter(z=>F&&z.layer!==F||T&&(z.brick?.phase||"")!==T?!1:M?[z.canonicalRef,z.bareId,z.name,z.description,z.brick?.phase||"",...z.brick?.tags||[],...z.brick?.capabilities||[]].join(" ").toLowerCase().includes(M):!0);$&&!_.some(z=>z.canonicalRef===$)?$=_[0]?.canonicalRef??null:!$&&_.length>0&&($=_[0].canonicalRef);let X=_.find(z=>z.canonicalRef===$)??null,se=X?D.get(X.canonicalRef)??null:null,j=_.length>0?_.map(z=>{let J=z.canonicalRef===$,ae=z.analytics,G=ae?ae.totalInputTokens+ae.totalOutputTokens:0;return`
            <button type="button" class="wf-lib-item ${J?"is-selected":""}" data-brick-ref="${a(z.canonicalRef)}">
              <div class="wf-lib-item-top">
                <strong class="wf-lib-item-name">${a(z.name||z.bareId)}</strong>
                <span class="action-bar" style="gap:3px;">${Pa(z.layer)}${Ca(z.trustLevel)}</span>
              </div>
              <div class="wf-lib-item-ref mono">${a(z.canonicalRef)}</div>
              <div class="wf-lib-item-badges">
                ${z.brick?.phase?`<span class="tag tag-plan">${a(z.brick.phase)}</span>`:""}
                ${(z.brick?.capabilities||[]).slice(0,2).map(ie=>`<span class="tag tag-ok">⚡ ${a(ie)}</span>`).join("")}
                ${(z.brick?.tags||[]).slice(0,2).map(ie=>`<span class="tag">#${a(ie)}</span>`).join("")}
                ${z.shadowedBy?`<span class="tag tag-warn">被 ${a(z.shadowedBy)} 遮蔽</span>`:""}
                ${z.brick&&!z.brick.enabled?'<span class="tag tag-err">已禁用</span>':""}
              </div>
              <div class="l4-mini-metrics">
                <span>调用 <strong>${ae?.invocationCount??0}</strong></span>
                <span>通过率 <strong>${ae&&ae.invocationCount>0?Cs(ae.passRate):"-"}</strong></span>
                <span>均耗 <strong>${ae?.averageDurationSeconds?_e(ae.averageDurationSeconds):"-"}</strong></span>
                <span>Token <strong>${G>0?Ea(G):"-"}</strong></span>
              </div>
            </button>
          `}).join(""):'<div class="empty-col" style="padding:18px;">未匹配到符合条件的 Brick 积木。</div>',te='<div class="empty-col" style="padding:20px;">选择左侧一个 Brick 查看能力声明、契约参数、历史统计与 YAML 源码。</div>';if(X){let z=se?.analytics??X.analytics,J=X.brick,ae=z?z.totalInputTokens+z.totalOutputTokens:0,G=Object.entries(X.inputs||{});te=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(X.name||X.bareId)}</strong>
              ${Pa(X.layer)}
              ${Ca(X.trustLevel)}
              ${J?.phase?`<span class="tag tag-plan">阶段: ${a(J.phase)}</span>`:""}
              ${X.hasCommandVerify?'<span class="tag tag-warn">含 verify(command)</span>':""}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">${a(X.canonicalRef)} · sha:${a(ct(X.sourceSha256))}</div>
            ${X.description?`<div class="text-muted" style="font-size:12px;margin-top:4px;">${a(X.description)}</div>`:""}
          </div>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-xs" id="brickCopyRefBtn">复制引用</button>
            ${t.onOpenWorkflowStudio?'<button type="button" class="btn btn-primary btn-xs" id="brickOpenStudioBtn">在工作流 Studio 打开</button>':""}
          </div>
        </div>

        <div class="l4-kpi-grid">
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">历史调用 / 运行</span>
            <strong class="l4-kpi-val">${z?`${z.invocationCount} / ${z.runCount}`:"0 / 0"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">通过率</span>
            <strong class="l4-kpi-val">${z&&z.invocationCount>0?Cs(z.passRate):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">平均耗时</span>
            <strong class="l4-kpi-val">${z?.averageDurationSeconds?_e(z.averageDurationSeconds):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">累计 Token / 费用</span>
            <strong class="l4-kpi-val">${ae>0?Ea(ae):"0"}${z&&z.totalEstimatedCostUsd>0?` · $${z.totalEstimatedCostUsd.toFixed(3)}`:""}</strong>
          </div>
        </div>

        <div class="section">
          <div class="section-head"><h3>能力声明与契约边界</h3></div>
          <div class="l4-meta-rows">
            <div class="l4-meta-row">
              <span class="l4-meta-k">能力声明 (capabilities)</span>
              <div class="l4-chip-wrap">${(J?.capabilities||[]).length>0?J.capabilities.map(ie=>`<span class="tag tag-ok">⚡ ${a(ie)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">标签 (tags)</span>
              <div class="l4-chip-wrap">${(J?.tags||[]).length>0?J.tags.map(ie=>`<span class="tag">#${a(ie)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">兼容载体 (carriers)</span>
              <div class="l4-chip-wrap">${(J?.compatibleCarriers||[]).length>0?J.compatibleCarriers.map(ie=>`<span class="tag tag-wf">${a(ie)}</span>`).join(""):'<span class="text-faint">默认全部</span>'}</div>
            </div>
            <div class="l4-meta-row">
              <span class="l4-meta-k">出口 (exits)</span>
              <div class="l4-chip-wrap">${(X.exits||[]).length>0?X.exits.map(ie=>`<span class="tag mono">${a(ie)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
            </div>
            ${J?.workspaceRequirement?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">工作区要求</span>
                <span class="tag mono">${a(J.workspaceRequirement)}</span>
              </div>
            `:""}
            ${G.length>0?`
              <div class="l4-meta-row">
                <span class="l4-meta-k">输入参数 (inputs)</span>
                <div class="l4-chip-wrap">${G.map(([ie,ee])=>`<span class="tag mono" title="${a(ee.description||"")}">${a(ie)}${ee.required?"*":""}</span>`).join("")}</div>
              </div>
            `:""}
          </div>
        </div>

        <div class="section">
          <div class="section-head">
            <h3>Brick YAML 定义</h3>
            ${se?.yamlContent?'<button type="button" class="btn btn-xs" id="brickCopyYamlBtn">复制 YAML</button>':""}
          </div>
          ${se?`<pre class="l4-code-pre mono">${a(se.yamlContent||"")}</pre>`:'<div class="text-faint" style="font-size:11.5px;">正在加载 YAML 源码…</div>'}
        </div>
      `}let Y=c.querySelector("#brickCatalogList"),oe=c.querySelector("#brickCatalogInspector");if(!c.querySelector("#brickCatalogFilterBar")||!Y||!oe){c.innerHTML=`
        <div class="l4-filter-bar" id="brickCatalogFilterBar">
          <input type="text" id="brickSearchInput" value="${a(R)}" placeholder="搜索 Brick 名称 / 标签 / 能力 / 阶段..." style="flex:1;min-width:180px;" />
          <select id="brickLayerSel" class="inline-select">
            <option value="">全部层级</option>
            <option value="Builtin" ${F==="Builtin"?"selected":""}>Builtin 内置</option>
            <option value="Global" ${F==="Global"?"selected":""}>Global 用户</option>
            <option value="Repo" ${F==="Repo"?"selected":""}>Repo 仓库</option>
          </select>
          <select id="brickPhaseSel" class="inline-select">
            <option value="">全部阶段</option>
            ${x.map(ee=>`<option value="${a(ee)}" ${T===ee?"selected":""}>${a(ee)}</option>`).join("")}
          </select>
          <label class="checkbox-inline" style="font-size:11.5px;">
            <input type="checkbox" id="brickShadowedCb" ${P?"checked":""} />
            <span>含被遮蔽</span>
          </label>
          <label class="checkbox-inline" style="font-size:11.5px;">
            <input type="checkbox" id="brickDisabledCb" ${L?"checked":""} />
            <span>含已禁用</span>
          </label>
        </div>
        <div class="wf-lib-split">
          <div class="wf-lib-sidebar">
            <div class="wf-lib-list" id="brickCatalogList"></div>
          </div>
          <div class="wf-lib-inspector" id="brickCatalogInspector"></div>
        </div>
      `;let z=c.querySelector("#brickSearchInput");z&&(z.oninput=()=>{R=z.value,d()});let J=c.querySelector("#brickLayerSel");J&&(J.onchange=()=>{F=J.value,d()});let ae=c.querySelector("#brickPhaseSel");ae&&(ae.onchange=()=>{T=ae.value,d()});let G=c.querySelector("#brickShadowedCb");G&&(G.onchange=()=>{P=G.checked,V()});let ie=c.querySelector("#brickDisabledCb");ie&&(ie.onchange=()=>{L=ie.checked,V()}),Y=c.querySelector("#brickCatalogList"),oe=c.querySelector("#brickCatalogInspector")}else{let z=c.querySelector("#brickPhaseSel");if(z){let J=["",...x],ae=Array.from(z.options).map(G=>G.value);(J.length!==ae.length||J.some((G,ie)=>G!==ae[ie]))&&(z.innerHTML=`<option value="">全部阶段</option>${x.map(G=>`<option value="${a(G)}" ${T===G?"selected":""}>${a(G)}</option>`).join("")}`),z.value=T}}if(Y.innerHTML=j,oe.innerHTML=te,Y.querySelectorAll("[data-brick-ref]").forEach(z=>{z.onclick=()=>{let J=z.dataset.brickRef||"";if(J&&($=J,d(),!D.has(J))){let ae=k;N(J).then(G=>{G&&ae===k&&m==="bricks"&&$===J&&d()})}}}),X&&!se){let z=X.canonicalRef,J=k;N(z).then(ae=>{ae&&J===k&&m==="bricks"&&$===z&&d()})}oe.querySelector("#brickCopyRefBtn")?.addEventListener("click",()=>{X&&Oe(X.canonicalRef,"已复制 Brick 引用")}),oe.querySelector("#brickOpenStudioBtn")?.addEventListener("click",()=>{X&&(y(),t.onOpenWorkflowStudio?.(X.canonicalRef))}),oe.querySelector("#brickCopyYamlBtn")?.addEventListener("click",()=>{se?.yamlContent&&Oe(se.yamlContent,"已复制 Brick YAML")})},p=()=>{let M=I.filter(Y=>!(B&&Y.assetKind!==B||C&&Y.approvalStatus!==C));h&&!M.some(Y=>Y.draftId===h)?h=M[0]?.draftId??null:!h&&M.length>0&&(h=M.find(Y=>Y.approvalStatus==="Pending")?.draftId??M[0].draftId);let x=M.find(Y=>Y.draftId===h)??null,_=x&&x.assetKind==="Brick"?g.find(Y=>Y.bareId===x.bareId&&!Y.shadowedBy)??g.find(Y=>Y.bareId===x.bareId)??null:null,X=_?D.get(_.canonicalRef)??null:null;_&&!X&&N(_.canonicalRef).then(()=>{m==="drafts"&&h===x?.draftId&&p()});let se=Q?`<div class="banner banner-err">${a(Q)}</div>`:M.length>0?M.map(Y=>{let oe=Y.draftId===h,pe=Y.approvalStatus==="Pending";return`
              <button type="button" class="wf-lib-item ${oe?"is-selected":""}${pe?" is-approval-item":""}" data-draft-id="${a(Y.draftId)}">
                <div class="wf-lib-item-top">
                  <strong class="wf-lib-item-name">${a(Y.bareId)}</strong>
                  ${La(Y.approvalStatus)}
                </div>
                <div class="wf-lib-item-ref mono">${a(Y.draftId)}</div>
                <div class="wf-lib-item-badges">
                  ${Aa(Y.assetKind)}
                  ${Y.sourceTaskId?`<span class="tag">#${Y.sourceTaskId}</span>`:""}
                  <span class="text-faint mono" style="font-size:10px;">sha:${a(ct(Y.contentSha256))}</span>
                </div>
              </button>
            `}).join(""):'<div class="empty-col" style="padding:18px;">暂无待审或历史草稿资产（Draft Brick / CheckPresetProposal）。</div>',j='<div class="empty-col" style="padding:20px;">选择左侧一条草稿资产查看内容 Diff 并进行轻量独立审批。</div>';if(x){let Y=x.approvalStatus==="Pending",oe=x.approvalStatus==="Pending"||x.approvalStatus==="TrialApproved",pe=x.approvalStatus==="Pending"||x.approvalStatus==="TrialApproved",z=x.assetKind==="Brick",J=W==="diff";j=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(x.bareId)}</strong>
              ${Aa(x.assetKind)}
              ${La(x.approvalStatus)}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">
              ${a(x.draftId)} · SHA-256: <button type="button" class="btn btn-ghost btn-xs mono" id="draftCopyShaBtn" title="复制完整 SHA-256">${a(ct(x.contentSha256))}</button>
              · 创建于 ${a(De(x.createdAtUtc))}
            </div>
            <div class="action-bar" style="gap:6px;margin-top:4px;font-size:11px;">
              ${x.sourceTaskId?`<button type="button" class="btn btn-xs" id="draftOpenTaskBtn">来源工单 #${x.sourceTaskId}</button>`:""}
              ${x.sourceRunId?`<span class="tag mono">来源运行: ${a(x.sourceRunId)}</span>`:""}
              ${x.approvedBy?`<span class="text-faint">审批人: ${a(x.approvedBy)} ${x.approvedAtUtc?`(${a(De(x.approvedAtUtc))})`:""}</span>`:""}
            </div>
          </div>
        </div>

        ${x.approvalStatus==="Promoted"&&x.promotedTargetRef?`
          <div class="banner banner-info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span>✓ 已晋升至受信任库：<code>${a(x.promotedTargetRef)}</code></span>
            ${z&&t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="draftOpenPromotedBtn">在 Studio 打开</button>':""}
          </div>
        `:""}

        ${Y||oe||pe?`
          <div class="l4-approval-strip">
            <div class="l4-approval-strip-info">
              <strong>轻量独立审批</strong>
              <span class="text-faint">校验内容指纹 <code>${a(ct(x.contentSha256))}</code>，点击即生效（无重型弹窗打断）。</span>
            </div>
            <div class="action-bar" style="gap:6px;flex-wrap:wrap;">
              ${Y?`<button type="button" class="btn btn-sm" id="draftApproveTrialBtn" ${K?"disabled":""}>✓ 批准试用</button>`:""}
              ${oe?`
                ${z?`
                  <select id="draftTargetLayerSel" class="inline-select" title="晋升目标层" ${K?"disabled":""}>
                    <option value="repo" ${O==="repo"?"selected":""} ${f?"":"disabled"}>晋升至 Repo 层</option>
                    <option value="global" ${O==="global"||!f?"selected":""}>晋升至 Global 层</option>
                  </select>
                `:""}
                <button type="button" class="btn btn-success btn-sm" id="draftPromoteBtn" ${K?"disabled":""}>⬆ 晋升至受信任库</button>
              `:""}
              ${pe?`<button type="button" class="btn btn-danger btn-sm" id="draftRejectBtn" ${K?"disabled":""}>✕ 拒绝</button>`:""}
            </div>
          </div>
        `:""}

        <div class="section">
          <div class="section-head">
            <h3>草稿内容预览与差异</h3>
            <div class="action-bar" style="gap:4px;">
              <div class="view-switch">
                <button type="button" class="view-btn ${J?"active":""}" id="draftViewDiffBtn">差异对比</button>
                <button type="button" class="view-btn ${J?"":"active"}" id="draftViewRawBtn">原文</button>
              </div>
              <button type="button" class="btn btn-xs" id="draftCopyContentBtn">复制内容</button>
            </div>
          </div>
          ${J?ur(X?.yamlContent??null,x.contentText):`<pre class="l4-code-pre mono">${a(x.contentText)}</pre>`}
        </div>
      `}if(c.innerHTML=`
      <div class="l4-filter-bar">
        <select id="draftKindSel" class="inline-select">
          <option value="">全部草稿类型</option>
          <option value="Brick" ${B==="Brick"?"selected":""}>Draft Brick</option>
          <option value="CheckPresetProposal" ${B==="CheckPresetProposal"?"selected":""}>CheckPresetProposal</option>
        </select>
        <select id="draftStatusSel" class="inline-select">
          <option value="">全部状态</option>
          <option value="Pending" ${C==="Pending"?"selected":""}>待审批 (Pending)</option>
          <option value="TrialApproved" ${C==="TrialApproved"?"selected":""}>已准试用 (TrialApproved)</option>
          <option value="Promoted" ${C==="Promoted"?"selected":""}>已晋升 (Promoted)</option>
          <option value="Rejected" ${C==="Rejected"?"selected":""}>已拒绝 (Rejected)</option>
        </select>
        <span class="text-faint" style="font-size:11.5px;margin-left:auto;">共 ${M.length} 条草稿</span>
      </div>
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${se}</div>
        </div>
        <div class="wf-lib-inspector">${j}</div>
      </div>
    `,c.querySelector("#draftKindSel")?.addEventListener("change",Y=>{B=Y.target.value,p()}),c.querySelector("#draftStatusSel")?.addEventListener("change",Y=>{C=Y.target.value,p()}),c.querySelectorAll("[data-draft-id]").forEach(Y=>{Y.onclick=()=>{h=Y.dataset.draftId||null,p()}}),!x)return;c.querySelector("#draftCopyShaBtn")?.addEventListener("click",()=>{Oe(x.contentSha256,"已复制草稿 SHA-256 指纹")}),c.querySelector("#draftCopyContentBtn")?.addEventListener("click",()=>{Oe(x.contentText,"已复制草稿内容")}),c.querySelector("#draftViewDiffBtn")?.addEventListener("click",()=>{W="diff",p()}),c.querySelector("#draftViewRawBtn")?.addEventListener("click",()=>{W="raw",p()}),c.querySelector("#draftOpenTaskBtn")?.addEventListener("click",()=>{x.sourceTaskId&&(y(),t.onOpenTaskDetail?.(x.sourceTaskId))}),c.querySelector("#draftOpenPromotedBtn")?.addEventListener("click",()=>{x.promotedTargetRef&&(y(),t.onOpenWorkflowStudio?.(x.promotedTargetRef))}),c.querySelector("#draftTargetLayerSel")?.addEventListener("change",Y=>{O=Y.target.value==="global"?"global":"repo"});let te=async(Y,oe)=>{if(!K){K=!0,p();try{await oe(),Wt(),D.clear(),A(Y),await V(),await t.onLibraryChanged?.()}catch(pe){A(`操作失败：${pe.message}`,{isError:!0})}finally{K=!1,n.classList.contains("hidden")||U()}}};c.querySelector("#draftApproveTrialBtn")?.addEventListener("click",()=>{te(`已批准试用草稿 ${x.bareId}`,()=>e.approveDraftForTrial(x.draftId,{expectedContentSha256:x.contentSha256}))}),c.querySelector("#draftPromoteBtn")?.addEventListener("click",()=>{let Y=x.assetKind==="Brick"?f?O:"global":"repo";te(`已晋升 ${x.bareId} 至受信任库`,()=>e.promoteDraft(x.draftId,{expectedContentSha256:x.contentSha256,targetLayer:Y}))}),c.querySelector("#draftRejectBtn")?.addEventListener("click",()=>{te(`已拒绝草稿 ${x.bareId}`,()=>e.rejectDraft(x.draftId))})},w=()=>{if(E){c.innerHTML=`<div class="banner banner-err">读取 Splice 沉淀建议失败：${a(E)}</div>`;return}if(S.length===0){c.innerHTML=`
        <div class="empty-col" style="padding:28px;">
          <div style="font-weight:600;margin-bottom:4px;">暂无 Splice 沉淀建议（SplicePromotionCandidates）</div>
          <div class="text-faint" style="font-size:12px;">
            当某块 Brick 在运行期热插桩（wf splice）中高频出现且插桩后完成率较高时，系统会自动聚合推荐将其沉淀为固化模板或 Recipe（不污染文本经验表）。
          </div>
        </div>
      `;return}c.innerHTML=`
      <div class="l4-promo-list">
        ${S.map(M=>`
          <div class="l4-promo-card">
            <div class="l4-promo-head">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag tag-wf mono">⚡ ${a(M.operation)}</span>
                <strong class="mono">${a(M.brickRef)}</strong>
                <span class="tag">锚点: <code>${a(M.anchorStepId)}${M.anchorExit?`:${a(M.anchorExit)}`:""}</code></span>
              </div>
              <div class="action-bar" style="gap:5px;">
                <span class="tag tag-ok">插桩后完成率 ${Cs(M.postSpliceCompletionRate)} (${M.postSpliceCompletedRunCount}/${M.distinctRunCount})</span>
                <span class="tag">${M.spliceCount} 次 / ${M.distinctTaskCount} 工单</span>
              </div>
            </div>
            <div class="l4-promo-rec">${a(M.recommendation)}</div>
            ${M.workflowIds.length>0?`
              <div class="l4-chip-wrap" style="margin-top:6px;">
                <span class="text-faint" style="font-size:11px;">关联模板：</span>
                ${M.workflowIds.map(x=>`<button type="button" class="btn btn-xs mono" data-promo-wf="${a(x)}">${a(x)}</button>`).join("")}
              </div>
            `:""}
            ${M.sampleReasons.length>0?`
              <div class="l4-promo-reasons">
                <span class="text-faint" style="font-size:11px;">典型插桩原因：</span>
                ${M.sampleReasons.map(x=>`<span class="tag">${a(x)}</span>`).join("")}
              </div>
            `:""}
          </div>
        `).join("")}
      </div>
    `,c.querySelectorAll("[data-promo-wf]").forEach(M=>{M.onclick=()=>{let x=M.dataset.promoWf;x&&(y(),t.onOpenWorkflowStudio?.(x))}})},U=()=>{b(),m==="bricks"?d():m==="drafts"?p():w()},V=async()=>{let M=++k,[x,_,X]=await Promise.allSettled([e.listBricks({includeShadowed:P,includeDisabled:L}),e.listDrafts({limit:100}),e.getWorkflowAnalytics({carrier:"all",limit:100})]);if(M===k){if(x.status==="fulfilled"&&(g=Array.isArray(x.value?.bricks)?x.value.bricks:[],f=!!x.value?.hasRepoLibrary,f||(O="global")),_.status==="fulfilled")I=Array.isArray(_.value?.drafts)?_.value.drafts:[],Q=null;else{I=[];let se=_.reason?.message||String(_.reason||"");Q=se.includes("仓库")?"请先选择或关联一个仓库以管理仓外草稿审批。":se}X.status==="fulfilled"?(S=Array.isArray(X.value?.splicePromotionCandidates)?X.value.splicePromotionCandidates:[],E=null):(S=[],E=X.reason?.message||String(X.reason||"")),U()}},y=()=>{Te("brickDraftModal")};return We({id:"brickDraftModal",onClose:y}),s.onclick=y,r.onclick=()=>{D.clear(),V()},i.onclick=()=>{m="bricks",U()},o.onclick=()=>{m="drafts",U()},l.onclick=()=>{m="promotions",U()},{async open(M){M&&(m=M),Re("brickDraftModal"),c.innerHTML='<div class="empty-col" style="padding:24px;">正在加载 Brick 目录、待审草稿与沉淀建议…</div>';try{await V()}catch(x){A(`打开 Brick 与草稿面板失败：${x.message}`)}},async refreshBadge(){let M=++H;try{let x=await e.listDrafts({status:"Pending",limit:50});if(M!==H)return;let _=Array.isArray(x?.drafts)?x.drafts.length:0;t.onPendingCountChanged?.(_)}catch{if(M!==H)return;t.onPendingCountChanged?.(0)}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(K)return;let M=document.activeElement;if(M&&M.id==="brickSearchInput"){await this.refreshBadge();return}await V()}},resetCaches(){k++,H++,g=[],I=[],S=[],D.clear(),$=null,h=null,Q=null,E=null},close:y}}function Da(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let i=s.startsWith("/")?s.slice(1).split("/"):[...r,...s.split("/")],o=[];for(let l of i)if(!(!l||l===".")){if(l===".."){if(o.length===0)return null;o.pop();continue}o.push(l)}return o.length>0?o.join("/"):null}function Ha(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function sn(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(i,o)=>{let l=n.length;return n.push(`<code>${a(o)}</code>`),`\0CODE${l}\0`}),r=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,l,v)=>{let u=r.length,c=Da(t,l),m=a(o||""),f=v?` title="${a(v)}"`:"";return c?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(c)}" alt="${m}"${f} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):Ha(l)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${a(l)}" alt="${m}"${f} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[图片: ${m||a(l)}]</span>`),`\0MEDIA${u}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,l,v)=>{let u=r.length,c=a(o),m=v?` title="${a(v)}"`:"",f=Da(t,l);return f?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(f)}"${m}>${c}</a>`):Ha(l)?r.push(`<a href="${a(l)}" target="_blank" rel="noopener noreferrer"${m}>${c}</a>`):l.startsWith("#")?r.push(`<a href="${a(l)}"${m}>${c}</a>`):r.push(`<span class="md-file-ref"${m}>${c} <span class="text-faint mono">(${a(l)})</span></span>`),`\0MEDIA${u}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(i,o)=>r[Number(o)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(i,o)=>n[Number(o)]||""),s}function Ls(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Wa(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=Ls(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Kt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],i=0;for(;i<s.length;){let o=s[i];if(!o.trim()){i++;continue}let l=o.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let c=l[1],m=l[2]||"",f=[];for(i++;i<s.length&&!new RegExp(`^\\s*${c[0]}{${c.length},}\\s*$`).test(s[i]);)f.push(s[i]),i++;i<s.length&&i++;let g=m?`<div class="md-code-head"><span>${a(m)}</span></div>`:"";r.push(`<div class="md-code-block">${g}<pre><code>${a(f.join(`
`))}</code></pre></div>`);continue}let v=o.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(v){let c=v[1].length;r.push(`<h${c}>${sn(v[2],n)}</h${c}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(o)){r.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(o)){let c=[];for(;i<s.length&&/^\s*>\s?/.test(s[i]);)c.push(s[i].replace(/^\s*>\s?/,"")),i++;let m=c[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(m){let f=m[1].toUpperCase(),g={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},R=[m[2],...c.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${f.toLowerCase()}"><div class="md-alert-title">${g[f]||f}</div><div class="md-alert-body">${Kt(R,t)}</div></div>`)}else r.push(`<blockquote>${Kt(c.join(`
`),t)}</blockquote>`);continue}if(o.includes("|")&&i+1<s.length&&Wa(s[i+1])){let c=Ls(o);i+=2;let m=[];for(;i<s.length&&s[i].trim()&&s[i].includes("|");)m.push(Ls(s[i])),i++;let f=c.map(R=>`<th>${sn(R,n)}</th>`).join(""),g=m.map(R=>`<tr>${c.map((F,T)=>`<td>${sn(R[T]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${f}</tr></thead><tbody>${g}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(o)){let c=[];for(;i<s.length&&/^\s*[-*+]\s+/.test(s[i]);){let m=s[i].replace(/^\s*[-*+]\s+/,""),f=m.match(/^\[( |x|X)\]\s+(.*)$/);if(f){let g=f[1].toLowerCase()==="x";c.push(`<li class="md-task-item"><input type="checkbox" disabled ${g?"checked":""} /> <span>${sn(f[2],n)}</span></li>`)}else c.push(`<li>${sn(m,n)}</li>`);i++}r.push(`<ul>${c.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(o)){let c=[];for(;i<s.length&&/^\s*\d+\.\s+/.test(s[i]);){let m=s[i].replace(/^\s*\d+\.\s+/,"");c.push(`<li>${sn(m,n)}</li>`),i++}r.push(`<ol>${c.join("")}</ol>`);continue}let u=[];for(;i<s.length&&s[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[i])&&!/^#{1,6}\s+/.test(s[i])&&!/^\s*>\s?/.test(s[i])&&!/^\s*[-*+]\s+/.test(s[i])&&!/^\s*\d+\.\s+/.test(s[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[i])&&!(s[i].includes("|")&&i+1<s.length&&Wa(s[i+1]));)u.push(s[i]),i++;r.push(`<p>${u.map(c=>sn(c,n)).join("<br/>")}</p>`)}return r.join(`
`)}function an(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function pr(e){let t=new Map,n=[...e].sort((i,o)=>{let l=i.delegationDepth??0,v=o.delegationDepth??0;return l!==v?l-v:new Date(o.createdAtUtc).getTime()-new Date(i.createdAtUtc).getTime()});for(let i of n)t.set(i.runId,{run:i,depth:Math.max(0,i.delegationDepth??0),children:[]});let s=[];for(let i of t.values()){let o=i.run.parentRunId?.trim();o&&o!==i.run.runId&&t.has(o)?t.get(o).children.push(i):s.push(i)}let r=i=>{i.sort((o,l)=>new Date(l.run.createdAtUtc).getTime()-new Date(o.run.createdAtUtc).getTime());for(let o of i)r(o.children)};return r(s),s}function Na(e,t=0){let n=[];for(let s of e)n.push({run:s.run,indent:t,childCount:s.children.length}),s.children.length>0&&n.push(...Na(s.children,t+1));return n}function Fa(e){let t=(e||"").trim();return t?t.includes("degraded")?`<span class="tag tag-warn" title="委派调度已降级">${a(t)}</span>`:`<span class="tag tag-wf">${a(t)}</span>`:'<span class="tag">dispatch:default</span>'}function Oa(e){let t=(e||"").trim();return t?t.includes("best_effort")||t.includes("dirty")?`<span class="tag tag-warn" title="隔离降级为尽力而为">${a(t)}</span>`:`<span class="tag tag-ok">${a(t)}</span>`:'<span class="tag">isolation:default</span>'}function mr(e){let t=Object.entries(e);return t.length===0?"":`
    <div class="l4-brief-kv-grid">
      ${t.map(([n,s])=>{let r="";return typeof s=="string"?r=`<div class="l4-brief-val">${a(s)}</div>`:typeof s=="number"||typeof s=="boolean"?r=`<div class="l4-brief-val mono">${a(String(s))}</div>`:Array.isArray(s)?r=s.length>0?`<ul class="l4-brief-list">${s.slice(0,12).map(i=>`<li>${a(typeof i=="string"?i:JSON.stringify(i))}</li>`).join("")}</ul>`:'<span class="text-faint">[]</span>':s&&typeof s=="object"?r=`<pre class="l4-brief-inline-json mono">${a(JSON.stringify(s,null,2))}</pre>`:r='<span class="text-faint">-</span>',`
          <div class="l4-brief-kv-card">
            <div class="l4-brief-k mono">${a(n)}</div>
            ${r}
          </div>
        `}).join("")}
    </div>
  `}function fr(e,t){if(!e||!e.hasMarkdown&&!e.hasJson)return`
      <div class="section">
        <div class="section-head"><h3>Decision Brief 预览</h3></div>
        <div class="text-faint" style="font-size:11.5px;">该只读委派尚未产出 <code>decision-brief.md</code> 或 <code>decision-brief.json</code>。</div>
      </div>
    `;let n=t==="json"?e.hasJson?"json":"md":e.hasMarkdown?"md":"json",s=n==="md"&&e.markdownTruncated||n==="json"&&e.jsonTruncated?'<span class="tag tag-warn">已按安全上限截断预览</span>':"",r=e.parsedJson&&typeof e.parsedJson=="object"?mr(e.parsedJson):"",i=n==="md"&&e.markdownPreview?`<div class="l4-brief-md">${Kt(e.markdownPreview)}</div>`:`<pre class="l4-code-pre mono">${a(e.jsonPreview||e.markdownPreview||"")}</pre>`;return`
    <div class="section">
      <div class="section-head">
        <h3>Decision Brief 预览</h3>
        <div class="action-bar" style="gap:5px;">
          ${s}
          ${e.hasMarkdown&&e.hasJson?`
            <div class="view-switch">
              <button type="button" class="view-btn ${n==="md"?"active":""}" id="wfdBriefModeMdBtn">Markdown</button>
              <button type="button" class="view-btn ${n==="json"?"active":""}" id="wfdBriefModeJsonBtn">JSON</button>
            </div>
          `:""}
          <button type="button" class="btn btn-xs" id="wfdCopyBriefBtn">复制</button>
        </div>
      </div>
      ${r}
      ${i}
    </div>
  `}function qa(e,t={}){let n=document.getElementById("delegatedWorkflowModal"),s=document.getElementById("closeDelegatedModalBtn"),r=document.getElementById("wfdRefreshBtn"),i=document.getElementById("wfdActiveOnlyCb"),o=document.getElementById("wfdTreeList"),l=document.getElementById("wfdDetailHost"),v=[],u=null,c=null,m="md",f=0,g=0,R=0,F=!1,T=B=>{let C=B.filter(h=>!h.isTerminal).length;t.onCountsChanged?.(C)},P=()=>{let B=i.checked?v.filter(h=>!h.isTerminal):v;if(B.length===0){o.innerHTML=`<div class="empty-col" style="padding:16px;">${i.checked?"暂无活跃的只读委派（wfd_*）。取消勾选“仅看活跃”可查看近期历史。":"暂无只读委派记录（wfd_*）。组长通过 <code>agentboard wf delegate</code> 发起探索与对抗评审后将在此展示。"}</div>`;return}let C=Na(pr(B));o.innerHTML=C.map(({run:h,indent:W,childCount:O})=>{let K=tn(h.status),Q=u===h.runId,S=(h.totalInputTokens||0)+(h.totalOutputTokens||0),E=h.allocatedMaxTokens||0,k=E>0?`${an(S)}/${an(E)}`:an(S),H=Math.min(W,3)*14;return`
        <button type="button" class="wf-lib-item l4-wfd-tree-item ${Q?"is-selected":""}" data-wfd-run="${a(h.runId)}" style="margin-left:${H}px;">
          <div class="wf-lib-item-top">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;">
              ${W>0?'<span class="text-faint mono">└</span>':""}
              <span class="tag tag-wf mono">D${h.delegationDepth??0}</span>
              <strong class="wf-lib-item-name">${a(h.workflowName||yt(h.workflowId))}</strong>
            </span>
            <span class="tag ${K.cls}">${a(K.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(h.runId)}${O>0?` · ${O} 子委派`:""}</div>
          <div class="wf-lib-item-badges">
            ${Fa(h.effectiveDispatchMode)}
            ${Oa(h.isolationGuarantee)}
            <span class="tag ${h.budgetExceededTriggered?"tag-err":""}" title="Token 用量">Tok ${a(k)}</span>
          </div>
        </button>
      `}).join(""),o.querySelectorAll("[data-wfd-run]").forEach(h=>{h.onclick=()=>{let W=h.dataset.wfdRun;W&&$(W)}})},L=()=>{if(!c?.run){l.innerHTML='<div class="empty-col" style="padding:22px;">选择左侧一条只读委派（wfd_*）查看多级树血缘、隔离担保、预算用量与 Decision Brief 预览。</div>';return}let B=c,C=B.run,h=tn(C.status),W=(C.totalInputTokens||0)+(C.totalOutputTokens||0),O=C.totalCachedTokens||0,K=C.allocatedMaxTokens||0,Q=K>0?Math.min(100,Math.round(W/K*100)):0,S=C.totalEstimatedCostUsd||0,E=C.allocatedMaxCostUsd||0,k=Array.isArray(B.executions)?B.executions:[],H=Array.isArray(B.descendants)?B.descendants:[],b=k.slice(-15).reverse().map(d=>{let p=bt(d.status),w=d.endedAtUtc?_e(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"进行中",U=d.error||d.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${p.cls}">${p.icon} ${a(d.stepId)}</span>
          <span class="tag">${a(d.stepKind)}</span>
          ${d.model?`<span class="tag mono">${a(d.model)}</span>`:""}
          ${d.verdict?`<span class="tag tag-plan">结论:${a(d.verdict)}</span>`:""}
          <span class="text-faint wf-exec-dur">${a(w)}</span>
          ${U?`<div class="wf-exec-note">${a(U)}</div>`:""}
        </div>
      `}).join(""),N=H.length>0?`
        <div class="section">
          <div class="section-head"><h3>下级对抗/探索子委派 (${H.length})</h3></div>
          <div class="l4-descendant-list">
            ${H.map(d=>{let p=tn(d.status),w=(d.totalInputTokens||0)+(d.totalOutputTokens||0);return`
                <button type="button" class="l4-descendant-row" data-jump-wfd="${a(d.runId)}">
                  <span class="tag tag-wf mono">D${d.delegationDepth??0}</span>
                  <strong class="mono">${a(d.runId)}</strong>
                  <span class="text-muted">${a(d.workflowName||yt(d.workflowId))}</span>
                  <span class="tag ${p.cls}" style="margin-left:auto;">${a(p.label)}</span>
                  <span class="text-faint mono" style="font-size:10.5px;">${an(w)} tok</span>
                </button>
              `}).join("")}
          </div>
        </div>
      `:"";l.innerHTML=`
      <div class="l4-detail-head">
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="tag tag-wf mono">Depth ${B.delegationDepth??C.delegationDepth??0}</span>
            <strong>${a(C.workflowName||C.workflowId)}</strong>
            <span class="tag ${h.cls}">${a(h.label)}</span>
            <button type="button" class="btn btn-xs mono" id="wfdCopyIdBtn" title="复制 Run ID">${a(C.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:4px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <span>模板: <code>${a(C.workflowId)}</code></span>
            ${B.rootRunId?`<span>Root: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(B.rootRunId)}">${a(B.rootRunId)}</button></span>`:""}
            ${B.parentRunId?`<span>Parent: <button type="button" class="btn btn-ghost btn-xs mono" data-jump-wfd="${a(B.parentRunId)}">${a(B.parentRunId)}</button></span>`:""}
            ${C.adapterName||C.model?`<span>执行器: <code>${a(C.adapterName||"")}${C.model?` / ${a(C.model)}`:""}</code></span>`:""}
          </div>
        </div>
        <div class="action-bar" style="flex-shrink:0;">
          ${t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="wfdOpenTplBtn">查看模板</button>':""}
          ${C.isTerminal?"":`<button type="button" class="btn btn-danger btn-xs" id="wfdCancelRunBtn" ${F?"disabled":""}>✕ 取消委派</button>`}
        </div>
      </div>

      ${B.dirtyWorkspaceWarning?'<div class="banner banner-warn">⚠ 写忙诚实降级（dirtyWorkspaceWarning）：当前只读委派读取了含活跃写工单的 InPlaceBackup 工作区。</div>':""}
      ${C.budgetExceededTriggered?'<div class="banner banner-err">⚠ 已触发预算超支保护（budgetExceededTriggered），已广播级联取消。</div>':""}
      ${C.lastError?`<div class="banner banner-err">${a(C.lastError)}</div>`:""}
      ${C.outcomeSummary?`<div class="banner banner-info">${a(C.outcomeSummary)}</div>`:""}

      <div class="l4-kpi-grid">
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">调度模式 (dispatchMode)</span>
          <div>${Fa(B.effectiveDispatchMode??C.effectiveDispatchMode)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">隔离担保 (isolationGuarantee)</span>
          <div>${Oa(B.isolationGuarantee??C.isolationGuarantee)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">Token 预算用量</span>
          <strong class="l4-kpi-val mono">${an(W)}${K>0?` / ${an(K)} (${Q}%)`:""}</strong>
          ${K>0?`<div class="l4-budget-bar"><div class="l4-budget-fill ${Q>=90?"is-danger":""}" style="width:${Q}%;"></div></div>`:""}
          ${O>0?`<span class="text-faint" style="font-size:10px;">含缓存 ${an(O)}</span>`:""}
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">估算费用 / 步数</span>
          <strong class="l4-kpi-val mono">$${S.toFixed(4)}${E>0?` / $${E.toFixed(2)}`:""} · ${C.totalStepsExecuted}/${B.maxTotalSteps} 步</strong>
          <span class="text-faint" style="font-size:10px;">更新于 ${a(De(C.updatedAtUtc))}</span>
        </div>
      </div>

      <div class="l4-path-meta">
        ${B.workspacePath?`<div><span class="text-faint">只读工作区:</span> <code class="mono">${a(B.workspacePath)}</code></div>`:""}
        ${B.artifactsDirectory?`<div><span class="text-faint">产物目录:</span> <code class="mono">${a(B.artifactsDirectory)}</code></div>`:""}
      </div>

      ${fr(B.decisionBrief,m)}
      ${N}

      <div class="section">
        <div class="section-head"><h3>执行历史 (${k.length})</h3></div>
        <div class="wf-exec-list">${b||'<div class="text-faint" style="font-size:11.5px;">暂无步骤执行记录</div>'}</div>
      </div>
    `,l.querySelector("#wfdCopyIdBtn")?.addEventListener("click",()=>{Oe(C.runId,"已复制 wfd_* Run ID")}),l.querySelector("#wfdOpenTplBtn")?.addEventListener("click",()=>{I(),t.onOpenWorkflowStudio?.(C.workflowId)}),l.querySelectorAll("[data-jump-wfd]").forEach(d=>{d.onclick=()=>{let p=d.dataset.jumpWfd;p&&p!==u&&$(p)}}),l.querySelector("#wfdBriefModeMdBtn")?.addEventListener("click",()=>{m="md",L()}),l.querySelector("#wfdBriefModeJsonBtn")?.addEventListener("click",()=>{m="json",L()}),l.querySelector("#wfdCopyBriefBtn")?.addEventListener("click",()=>{let d=m==="json"?B.decisionBrief?.jsonPreview||B.decisionBrief?.markdownPreview||"":B.decisionBrief?.markdownPreview||B.decisionBrief?.jsonPreview||"";d&&Oe(d,"已复制 Decision Brief 预览内容")}),l.querySelector("#wfdCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消只读委派 ${C.runId} 吗？取消将级联中止其全部活跃下级子委派。`,"取消只读委派","确认取消",!0)){F=!0,L();try{let p=await e.cancelDelegation(C.runId,"用户在只读委派观测抽屉取消");A(`已取消委派 ${C.runId}（共中止 ${p.cancelledCount||1} 条运行）`),await D(C.runId)}catch(p){A(`取消委派失败：${p.message}`,{isError:!0})}finally{F=!1,n.classList.contains("hidden")||L()}}})()})},$=async B=>{u=B;let C=f,h=++g;P();try{let W=await e.getDelegation(B);if(C!==f||h!==g||u!==B)return;c=W,L()}catch(W){C===f&&h===g&&u===B&&(l.innerHTML=`<div class="banner banner-err">加载只读委派详情失败：${a(W.message)}</div>`)}},D=async B=>{let C=++f;try{let h=await e.listDelegations({limit:100});if(C!==f)return;v=Array.isArray(h?.runs)?h.runs:[],T(v),P();let W=B||(u&&v.some(O=>O.runId===u)?u:null)||v.find(O=>!O.isTerminal)?.runId||v[0]?.runId||null;W?await $(W):(u=null,c=null,L())}catch(h){if(C!==f)return;o.innerHTML=`<div class="banner banner-err">${a(h.message)}</div>`}},I=()=>{Te("delegatedWorkflowModal")};return We({id:"delegatedWorkflowModal",onClose:I}),s.onclick=I,r.onclick=()=>{D()},i.onchange=P,{async open(B){Re("delegatedWorkflowModal"),await D(B)},async refreshBadge(){let B=++R;try{let C=await e.listDelegations({activeOnly:!0,limit:50});if(B!==R)return;T(Array.isArray(C?.runs)?C.runs:[])}catch{}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(F)return;await D()}},resetCaches(){f++,g++,R++,v=[],u=null,c=null},close:I}}function gr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function hr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function ht(e,t){if(!gr(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let s=n.length>0?`（${n.join(" → ")}）`:"",r=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${s}。${r}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Fe(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),A("已刷新至最新工单修订状态")),!0}async function Ua(e,t){if(!hr(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],s=n.slice(0,12),r=s.length>0?`

检测到分叉文件（${n.length} 个）：
${s.map(v=>`• ${v}`).join(`
`)}${n.length>s.length?`
… 以及其余 ${n.length-s.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",o=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${r}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Fe(o,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}function ja(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function Va(e,t){if(e.length<=1)return{nodes:e.map(C=>({task:C,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(C.dependencyIds||[]).filter(h=>h!==C.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(C=>C.id)),s=new Map(e.map(C=>[C.id,C])),r=new Map,i=new Map,o=new Map,l=new Map,v=new Map;for(let C of e)r.set(C.id,[]),i.set(C.id,[]),o.set(C.id,[]),l.set(C.id,0),v.set(C.id,[]);let u=new Map,c=(C,h)=>{let W=u.get(C);if(W)return W;if(h.has(C))return new Set;h.add(C);let O=new Set,K=t?.get(C);if(K)for(let Q of K.dependencyIds||[])if(n.has(Q))O.add(Q);else for(let S of c(Q,h))O.add(S);return h.delete(C),u.set(C,O),O},m=!1;for(let C of e){let h=new Set,W=r.get(C.id),O=i.get(C.id),K=o.get(C.id);for(let Q of C.dependencyIds||[])if(Q!==C.id){if(n.has(Q))W.includes(Q)||W.push(Q),h.add(Q);else if(K.includes(Q)||K.push(Q),t){let S=c(Q,new Set);for(let E of S)E!==C.id&&!W.includes(E)&&!O.includes(E)&&(O.push(E),h.add(E))}}for(let Q of h)m=!0,v.get(Q).push(C.id),l.set(C.id,(l.get(C.id)||0)+1)}let f=new Map,g=[];for(let C of e)f.set(C.id,0),(l.get(C.id)||0)===0&&g.push(C);let R=()=>{g.sort((C,h)=>(f.get(C.id)||0)-(f.get(h.id)||0)||ja(C,h))};R();let F=[];for(;g.length>0;){let C=g.shift();F.push(C.id);let h=f.get(C.id)||0,W=!1;for(let O of v.get(C.id)||[]){let K=Math.max(f.get(O)||0,h+1);f.set(O,K);let Q=(l.get(O)||0)-1;l.set(O,Q),Q===0&&(g.push(s.get(O)),W=!0)}W&&R()}let T=new Set(F),P=F.reduce((C,h)=>Math.max(C,f.get(h)||0),0),L=e.filter(C=>!T.has(C.id)),$=L.length>0;$&&L.sort((C,h)=>(l.get(C.id)||0)-(l.get(h.id)||0)||ja(C,h));let D=[];for(let C of F)D.push({task:s.get(C),waveIndex:f.get(C)||0,inSiblingDeps:r.get(C)||[],indirectSiblingDeps:i.get(C)||[],externalDeps:o.get(C)||[],inCycle:!1});let I=F.length>0?P+1:0;for(let C of L)D.push({task:C,waveIndex:I,inSiblingDeps:r.get(C.id)||[],indirectSiblingDeps:i.get(C.id)||[],externalDeps:o.get(C.id)||[],inCycle:!0});let B=D.length>0?Math.max(...D.map(C=>C.waveIndex))+1:0;return{nodes:D,waveCount:B,hasInternalDeps:m,hasCycle:$}}var vr=25*1024*1024;function Hn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Ka(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function _a(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=yr(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${s}${r}`,{type:e.type||"application/octet-stream"})}function yr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function yn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let r=s.getAsFile();r&&r.size>0&&t.push(_a(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(_a(s))}return t}function br(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Wn(e,t,n){let s=[],r=n?.maxCount??50,i=n?.currentCount??0;for(let o of e){if(i>=r){A(`最多可附带 ${r} 个附件，已忽略超出部分`,{isError:!0});break}if(o.size<=0){A(`已跳过空文件：${o.name}`,{isError:!0});continue}if(o.size>vr){A(`文件 ${o.name} 超过 25 MB 上限`,{isError:!0});continue}let l=await t.uploadAttachment(o,{taskId:n?.taskId});s.push(l),i++}return s}function As(e,t,n){if(!e||e.length===0)return"";let s=e.filter(u=>u.isImage),r=e.filter(u=>!u.isImage),i=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${o}">
        ${s.map(u=>{let c=t.getCachedAttachmentPreviewUrl(u),m=c?`src="${a(c)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(u.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(u.id)}" title="点击放大预览 ${a(u.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(u.id)}" ${m} alt="${a(u.fileName)}" loading="lazy" />
                ${c?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(u.fileName)} (${Hn(u.sizeBytes)})">${a(u.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a(u.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a(u.id)}" title="下载原图">⬇</button>
                  ${i?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a(u.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",v=r.length>0?`
      <div class="att-file-list">
        ${r.map(u=>`
          <div class="att-file-row" data-att-id="${a(u.id)}">
            <span class="att-file-icon">${Ka(u)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(u.fileName)}">${a(u.fileName)}</span>
              <span class="att-size">${Hn(u.sizeBytes)} · ${a(u.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(u.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(u.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(u.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${v}</div>`}function as(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${Ka(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${Hn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${r}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${Hn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function wr(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let i=r.dataset.attImgId;if(!i)return;let o=s.get(i);if(!o||!o.isImage)return;let l=n.getCachedAttachmentPreviewUrl(o);if(l){r.getAttribute("src")!==l&&(r.src=l),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(v=>{r.src=v,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let v=r.parentElement?.querySelector(".att-img-loading");v&&(v.textContent="预览失败")}))})}function bn(e,t,n,s){let r=new Map(t.map(i=>[i.id,i]));wr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attPreview||"");l&&(l.isImage?Gt(l,n):n.downloadAttachment(l).catch(v=>A(`下载失败：${v.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attCopyPath||"");l&&Oe(l.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(v=>A(`下载失败：${v.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(v=>A(`删除失败：${v.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(v=>A(`移除失败：${v.message}`))}})}var za=!1;function Gt(e,t,n){let s=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),v=document.getElementById("lightboxDownloadBtn"),u=document.getElementById("closeLightboxBtn");if(!s||!r||!i||!o)return;i.textContent=`${e.fileName} (${Hn(e.sizeBytes)})`,o.textContent=e.storagePath,r.alt=e.fileName;let c=n||t.getCachedAttachmentPreviewUrl(e);c?r.src=c:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(f=>{r.src=f}).catch(f=>{A(`加载图片预览失败：${f.message}`)}));let m=()=>{Te("imageLightbox")};za||(za=!0,We({id:"imageLightbox",onClose:m})),u&&(u.onclick=m),l&&(l.onclick=()=>Oe(e.storagePath,"已复制图片本地路径")),v&&(v.onclick=()=>{t.downloadAttachment(e).catch(f=>A(`下载失败：${f.message}`))}),Re("imageLightbox")}function Jt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let r=br(s.dataTransfer);r.length>0&&t(r)}}var Z={mountedTaskId:null,commitInspectCache:new Map,archivedSubtasksExpandedByParent:new Set,pendingMsgAttachmentsByTask:new Map,msgUploadingCount:0,workflowRunCache:new Map,workflowRunLastFetchAt:new Map,workflowAnalyticsCache:new Map,workflowAnalyticsError:new Map,workflowAnalyticsLastFetchAt:new Map,workflowPreviewCache:new Map,workflowApprovalCache:new Map,workflowApprovalError:new Map,workflowFetchInFlight:new Set,workflowApprovalDraftByRun:new Map,workflowRetryModeByTask:new Map,manualCompleteSummaryDraftByTask:new Map,manualCommitHashDraftByTask:new Map,manualAssistInstructionDraftByTask:new Map,manualAssistAdapterByTask:new Map,manualAssistExpandedByTask:new Set,governanceDetailCache:new Map,governanceFetchInFlight:new Set,checkpointsCache:new Map,checkpointsFetchInFlight:new Set,checkpointsOpenByTask:new Set,steeringCache:new Map,steeringFetchInFlight:new Set,steeringLastFetchAt:new Map,currentTaskRevisionById:new Map,lastRenderedHumanSlotKey:"",detailRuntimeCanvas:null,detailWfViewMode:"graph",foldOpenByKey:new Map};function wt(e,t,n=!1){let s=`${e}:${t}`;return Z.foldOpenByKey.has(s)?!!Z.foldOpenByKey.get(s):n}function vt(e,t,n){Z.foldOpenByKey.set(`${e}:${t}`,n)}function Rs(e){Z.checkpointsOpenByTask.add(e),Z.checkpointsCache.delete(e)}function wn(){Z.detailRuntimeCanvas&&(Z.detailRuntimeCanvas.destroy(),Z.detailRuntimeCanvas=null)}function Qt(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function kn(e){let t=`${e}:`;for(let s of[...Z.workflowApprovalCache.keys()])(s===e||s.startsWith(t))&&Z.workflowApprovalCache.delete(s);for(let s of[...Z.workflowApprovalError.keys()])(s===e||s.startsWith(t))&&Z.workflowApprovalError.delete(s);let n=Z.workflowRunCache.get(e);n&&n.pendingApproval&&Z.workflowRunCache.set(e,{...n,pendingApproval:null})}function Ds(){Z.mountedTaskId=null,Z.msgUploadingCount=0,Z.lastRenderedHumanSlotKey="",wn()}function Hs(){Z.commitInspectCache.clear(),Z.archivedSubtasksExpandedByParent.clear(),Z.pendingMsgAttachmentsByTask.clear(),Z.workflowRunCache.clear(),Z.workflowRunLastFetchAt.clear(),Z.steeringCache.clear(),Z.steeringFetchInFlight.clear(),Z.steeringLastFetchAt.clear(),Z.workflowAnalyticsCache.clear(),Z.workflowAnalyticsError.clear(),Z.workflowAnalyticsLastFetchAt.clear(),Z.workflowPreviewCache.clear(),Z.workflowApprovalCache.clear(),Z.workflowApprovalError.clear(),Z.workflowApprovalDraftByRun.clear(),Z.workflowRetryModeByTask.clear(),Z.manualCompleteSummaryDraftByTask.clear(),Z.manualCommitHashDraftByTask.clear(),Z.manualAssistInstructionDraftByTask.clear(),Z.manualAssistAdapterByTask.clear(),Z.manualAssistExpandedByTask.clear(),Z.governanceDetailCache.clear(),Z.governanceFetchInFlight.clear(),Z.checkpointsCache.clear(),Z.checkpointsFetchInFlight.clear(),Z.checkpointsOpenByTask.clear(),Z.currentTaskRevisionById.clear(),Z.lastRenderedHumanSlotKey="",Z.foldOpenByKey.clear()}function Ws(){if(Z.mountedTaskId===null)return!1;if(Z.msgUploadingCount>0)return!0;let e=Z.pendingMsgAttachmentsByTask.get(Z.mountedTaskId);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Yt(e,t,n){let s=document.getElementById("detailSlotCheckpoints");if(!s)return;let r=e.detail.task,i=Z.checkpointsOpenByTask.has(r.id),o=Z.checkpointsCache.get(r.id);i&&!o&&!Z.checkpointsFetchInFlight.has(r.id)&&(Z.checkpointsFetchInFlight.add(r.id),t.listCheckpoints(r.id).then(u=>{Z.checkpointsCache.set(r.id,Array.isArray(u?.checkpoints)?u.checkpoints:[]),Z.mountedTaskId===r.id&&Yt(e,t,n)}).catch(()=>{Z.checkpointsCache.set(r.id,[]),Z.mountedTaskId===r.id&&Yt(e,t,n)}).finally(()=>{Z.checkpointsFetchInFlight.delete(r.id)}));let l=o||[],v=r.executionMode==="PlanOnly";s.innerHTML=`
    <div class="section">
      <div class="section-head">
        <h3>📍 检查点（Checkpoints${o?` · ${l.length}`:""}）</h3>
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
        ${v?'<div class="banner banner-warn" style="margin-bottom:6px;font-size:11.5px;">🔒 PlanOnly 只读方案模式下禁止执行检查点回滚。</div>':""}
        ${o?l.length===0?'<div class="text-muted" style="font-size:12px;">暂无检查点记录。</div>':`<div class="stack-sm">
                ${l.map(u=>`
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${a(u.checkpointId)}</strong>
                      ${u.label?` · ${a(u.label)}`:""}
                      <div class="text-muted" style="font-size:11px;">${u.changedFileCount} 文件 · ${a(De(u.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${a(u.checkpointId)}" ${v?"disabled":""}>↺ 回滚到此检查点</button>
                  </div>
                `).join("")}
              </div>`:'<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'}
      `:'<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `,s.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{Z.checkpointsOpenByTask.has(r.id)?Z.checkpointsOpenByTask.delete(r.id):Z.checkpointsOpenByTask.add(r.id),Yt(e,t,n)}),s.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{Z.checkpointsCache.delete(r.id),Yt(e,t,n)}),s.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let c=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(r.id,c),Z.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已保存检查点`),Yt(e,t,n)}catch(m){A(`保存检查点失败：${m.message}`)}})()}),s.querySelectorAll("[data-rollback-cp]").forEach(u=>{u.addEventListener("click",()=>{let c=u.dataset.rollbackCp||"";c&&(u.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(r.id,c,!1),Z.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已回滚至检查点 ${c}`),await n.onRefresh()}catch(m){await Ua(m,{checkpointId:c,onForceRollback:async()=>{await t.rollbackCheckpoint(r.id,c,!0),Z.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已强制回滚至检查点 ${c}`),await n.onRefresh()}})||await ht(m,{actionLabel:`回滚工单 #${r.id} 检查点 ${c}`,onRefresh:()=>n.onRefresh()})||A(`回滚检查点失败：${m.message}`),u.disabled=!1}})())})})}function Ga(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${a(t)} 模型档位配置，档位修改时未开始工单会自动同步">${a(t)} 档位</span>`}return""}function Fs(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let r=s.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${nt[s.status]||s.status}] ${s.title}`)}">${o} #${s.id}</span>`}function Ja(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let l=new Date(o.startedAtUtc).getTime(),v=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(v-l)/1e3)}}),s=n.reduce((o,l)=>o+l.sec,0)||1,r=n.map(({span:o,sec:l})=>{let v=l/s*100,u=fn[o.status]||"#64748b",c=`${nt[o.status]||o.status}（第${o.attempt}次）：${_e(l)}`;return`<div style="width:${v.toFixed(2)}%;background:${u};height:100%;" title="${a(c)}"></div>`}).join(""),i=n.map(({span:o,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${fn[o.status]||"#64748b"};margin-right:5px;"></i>${a(nt[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${De(o.startedAtUtc)} → ${o.endedAtUtc?De(o.endedAtUtc):"进行中"}</span>
      <strong class="mono">${_e(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${_e(s)}）</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Os(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],s=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${a(t.join(`
`))}</pre></div>`:'<div style="color:var(--ok);margin-top:4px;">工作区干净（无未提交文件）</div>',r=n.length>0?n.map(i=>`
        <div class="commit-row">
          <span class="tag tag-hash">${a(i.shortHash)}</span>
          <span>${a(i.subject)}</span>
          <span class="text-muted">${a(i.author)} · ${De(i.committedAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted">暂无相对主分支的新提交</div>';return`
    <div class="kv" style="margin-bottom:6px;">
      <div class="kv-k">分支 / 基线</div><div class="mono">${a(e.branchName||"-")} vs ${a(e.baseRef||"-")}（领先 ${e.aheadCount} / 落后 ${e.behindCount}）</div>
      <div class="kv-k">目录存在</div><div>${e.worktreeExists?"是":"否"} ${e.note?`· ${a(e.note)}`:""}</div>
    </div>
    ${s}
    <div style="margin-top:6px;">${r}</div>
    ${e.diffStat?`<pre class="event-detail" style="margin-top:6px;">${a(e.diffStat)}</pre>`:""}
  `}function Qa(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Ya(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=An(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` · ${De(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
    <div class="schedule-precheck-box ${s.boxClass}" style="margin-top:5px;">
      <div class="schedule-precheck-head">
        <span>
          <span class="tag ${s.tagClass}">${a(s.label)}</span>
          <span class="tag">健康跳过 ${e.healthySkipCount||0} 次</span>
        </span>
        <span class="text-muted">最近检查${a(r||"：-")}</span>
      </div>
      ${i}
    </div>
  `}function Fn(e,t,n){let s=document.getElementById("detailSlotPendingGov"),r=document.getElementById("detailSlotGovernance");if(!r)return;let i=e.detail.task,o=e.detail.governance,l=o?.pendingExpandCount??0;if(!!!(o&&(l>0||(o.scopeRevision??0)>0||(o.excludedScopeCount??0)>0||["Done","Cancelled","Failed"].includes(i.status)))){Z.governanceDetailCache.delete(i.id),s&&(s.innerHTML=""),r.innerHTML="";return}let u=Z.governanceDetailCache.get(i.id);!u&&!Z.governanceFetchInFlight.has(i.id)&&(Z.governanceFetchInFlight.add(i.id),t.getTaskGovernance(i.id).then(D=>{Z.governanceDetailCache.set(i.id,D),Z.mountedTaskId===i.id&&Fn(e,t,n)}).catch(()=>{}).finally(()=>{Z.governanceFetchInFlight.delete(i.id)}));let c=u?.scopeRevisions||[],m=u?u.pendingScopeRevisions&&u.pendingScopeRevisions.length>0?u.pendingScopeRevisions:c.filter(D=>D.status==="Pending"):[],f=c.filter(D=>D.status!=="Pending");if(l<=0&&m.length===0&&f.length===0){s&&(s.innerHTML=""),r.innerHTML="";return}let g=D=>{let I=wa[D]||D;return`<span class="tag ${D==="Approved"?"tag-hash":D==="Pending"?"tag-warn":D==="Rejected"?"tag-err":""}">${a(I)}</span>`},R=l>0||m.length>0?`
      <div class="section" style="border-color:color-mix(in srgb, var(--warn) 60%, var(--border));">
        <div class="section-head">
          <h3>⚠ 待审批扩范围申请（${Math.max(l,m.length)} · r${i.revision??1}）</h3>
          <button type="button" class="btn btn-xs" id="actRefreshGovScope">刷新申请</button>
        </div>
        ${l>0&&m.length===0?'<div class="text-muted" style="font-size:12px;">正在加载待审批扩范围明细…</div>':m.map(D=>`
              <div class="checkpoint-row" style="margin-top:4px;flex-direction:column;align-items:stretch;gap:6px;">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <div style="min-width:0;flex:1;">
                    <div>
                      <strong>申请 #${D.id}</strong> ${g(D.status)}
                      ${D.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                      · <span class="mono">${a((D.addedPaths||[]).join(", "))}</span>
                    </div>
                    ${D.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">理由：${a(D.reason)}</div>`:""}
                  </div>
                  <button type="button" class="btn btn-success btn-xs" data-approve-scope-id="${D.id}">✓ 批准扩范围</button>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11.5px;">
                  <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
                    <input type="checkbox" data-override-scope-id="${D.id}" ${D.isExcludedOverride?"checked":""} />
                    <span>允许黑名单精确豁免 (allowExcludedOverride)</span>
                  </label>
                  <input type="text" data-approval-text-id="${D.id}" placeholder="审批意见/豁免依据（豁免时必填）" style="flex:1;min-width:160px;font-size:11.5px;padding:2px 6px;" />
                </div>
              </div>
            `).join("")}
      </div>
    `:"",F=wt(i.id,"gov_history",!1),T=f.length>0?`
      <details class="section detail-fold" id="detailGovHistoryFold" ${F?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🛡 范围变更与豁免记录</span>
          <span class="detail-fold-meta">${f.length} 条 · r${i.revision??1}</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
            <button type="button" class="btn btn-xs" id="actRefreshGovHistory">刷新记录</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            ${f.slice().reverse().map(D=>`
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${D.id}${D.revision>0?` · Rev.${D.revision}`:""}</strong>
                    ${g(D.status)}
                    ${D.isExcludedOverride?' <span class="tag tag-warn">黑名单精确豁免</span>':""}
                    · <span class="mono">${a((D.addedPaths||[]).join(", "))}</span>
                  </div>
                  ${D.approvalText||D.reason?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(D.approvalText||D.reason||"")}</div>`:""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </details>
    `:"";s?(s.innerHTML=R,r.innerHTML=T):r.innerHTML=R+T;let P=document.getElementById("detailGovHistoryFold");P&&P.addEventListener("toggle",()=>vt(i.id,"gov_history",P.open));let L=D=>{document.getElementById(D)?.addEventListener("click",()=>{Z.governanceDetailCache.delete(i.id),Fn(e,t,n)})};L("actRefreshGovScope"),L("actRefreshGovHistory");let $=s||r;$.querySelectorAll("[data-approve-scope-id]").forEach(D=>{D.addEventListener("click",()=>{let I=Number(D.dataset.approveScopeId),B=$.querySelector(`[data-override-scope-id="${I}"]`),C=$.querySelector(`[data-approval-text-id="${I}"]`),h=!!B?.checked,O=C?.value.trim()||""||(h?"人工在看板 UI 批准黑名单精确豁免":void 0);D.disabled=!0,(async()=>{try{await t.approveExpandScope(i.id,{pendingRevisionId:I,allowExcludedOverride:h,...O?{approvalText:O}:{},expectedRevision:i.revision}),Z.governanceDetailCache.delete(i.id),A(`工单 #${i.id} 扩范围申请 #${I} 已批准${h?"（含黑名单精确豁免）":""}`),await n.onRefresh()}catch(K){await ht(K,{actionLabel:`批准工单 #${i.id} 扩范围申请 #${I}`,onRefresh:async()=>{Z.governanceDetailCache.delete(i.id),await n.onRefresh()}})||A(`批准扩范围失败：${K.message}`),D.disabled=!1}})()})})}function os(e,t,n,s,r){let i=document.getElementById("detailSlotHuman");if(!i)return;let o=e.detail.task;if(o.executionMode!=="Manual"){i.innerHTML="",Z.lastRenderedHumanSlotKey="";return}let l=i.querySelector("#humanCompleteSummary");l&&Z.manualCompleteSummaryDraftByTask.set(o.id,l.value);let v=i.querySelector("#humanCompleteCommit");v&&Z.manualCommitHashDraftByTask.set(o.id,v.value);let u=i.querySelector("#humanAssistInstruction");u&&Z.manualAssistInstructionDraftByTask.set(o.id,u.value);let c=i.querySelector("#humanAssistAdapter");c&&Z.manualAssistAdapterByTask.set(o.id,c.value);let f=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(w=>w.status!=="Done"&&w.status!=="Cancelled"),g=o.status==="Done"||o.status==="Cancelled",R=o.status==="Waiting"&&o.waitKind==="HumanAction",F=!g&&(R||o.status==="Failed"),T=Z.manualAssistExpandedByTask.has(o.id),P=s.adapters||[],L=JSON.stringify({id:o.id,status:o.status,waitKind:o.waitKind,desc:o.description,sessionId:o.sessionId||"",sessionTitle:o.sessionTitle||"",openHint:r||"",unmetIds:f.map(w=>w.taskId),assistExpanded:T,adapters:P.map(w=>`${w.name}:${w.isAvailable?1:0}`)});if(L===Z.lastRenderedHumanSlotKey&&i.children.length>0)return;Z.lastRenderedHumanSlotKey=L;let $=o.description?.trim()?Kt(o.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',D=Z.manualCompleteSummaryDraftByTask.get(o.id)??"",I=Z.manualCommitHashDraftByTask.get(o.id)??"",B=Z.manualAssistInstructionDraftByTask.get(o.id)??"",C=Z.manualAssistAdapterByTask.get(o.id)??"",h=[`<option value=""${C?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...P.map(w=>{let U=w.displayName||w.name;return`<option value="${a(w.name)}"${C===w.name?" selected":""}>${a(U)}（${w.isAvailable?"就绪":"未连"}）</option>`})].join(""),W=R?"👤 已就绪 · 等待您人工处理并确认完成":o.status==="Blocked"?`⏳ 等待前置完成（${f.map(w=>`#${w.taskId}`).join("、")||"前置未就绪"}）`:o.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":o.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",O=o.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${a(o.sessionTitle||o.sessionId)}</strong></span>
        ${r?`<code style="font-size:11px;">${a(r)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",K=g?"":`
      <div class="human-workbench-card ${o.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${a(W)}</div>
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
        ${O}
        ${F?`
          <div class="human-workbench-form">
            <label class="field">
              <span>处理备注 / 操作结果（可选，确认完成后会自动带入下游 AI 工单上下文）</span>
              <textarea id="humanCompleteSummary" rows="2" placeholder="例如：已审核通过并完成受保护分支推送 / 已在生产控制台完成密钥配置...">${a(D)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>相关提交哈希（可选，如手动推送 Git 受保护分支后的 commit）</span>
                <input id="humanCompleteCommit" type="text" class="mono" value="${a(I)}" placeholder="留空表示无代码提交" />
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
              <textarea id="humanAssistInstruction" rows="3" placeholder="例如：审核发现前置接口字段命名不规范，请帮我调整下游工单 #12 的描述并新增一个修复子单...">${a(B)}</textarea>
            </label>
            <div class="field-row" style="align-items:flex-end;">
              <label class="field" style="flex:1;">
                <span>执行环境（Harness）</span>
                <select id="humanAssistAdapter">${h}</select>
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
    ${K}
  `;let Q=i.querySelector("#humanGuideMarkdownBody");Q&&Q.querySelectorAll("a.md-rel-link").forEach(w=>{w.onclick=U=>{U.preventDefault();let V=w.dataset.mdRelLink;V&&n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:V,readOnly:g||!!o.isArchived})}});let S=i.querySelector("#humanCompleteSummary");S&&(S.oninput=()=>Z.manualCompleteSummaryDraftByTask.set(o.id,S.value));let E=i.querySelector("#humanCompleteCommit");E&&(E.oninput=()=>Z.manualCommitHashDraftByTask.set(o.id,E.value));let k=i.querySelector("#humanAssistInstruction");k&&(k.oninput=()=>Z.manualAssistInstructionDraftByTask.set(o.id,k.value));let H=i.querySelector("#humanAssistAdapter");H&&(H.onchange=()=>Z.manualAssistAdapterByTask.set(o.id,H.value));let b=i.querySelector("#humanCopyAssistSessionBtn");b&&r&&(b.onclick=()=>Oe(r,"已复制协助会话标识"));let N=i.querySelector("#humanAssistToggleBtn");N&&(N.onclick=()=>{Z.manualAssistExpandedByTask.has(o.id)?Z.manualAssistExpandedByTask.delete(o.id):Z.manualAssistExpandedByTask.add(o.id),os(e,t,n,s,r)});let d=i.querySelector("#humanCompleteBtn");d&&(d.onclick=()=>{(async()=>{let w=(S?.value||"").trim()||"人工确认完成",U=(E?.value||"").trim()||void 0;d.disabled=!0,d.textContent="提交中...";try{await t.completeTask(o.id,w,U),Z.manualCompleteSummaryDraftByTask.delete(o.id),Z.manualCommitHashDraftByTask.delete(o.id),Z.manualAssistExpandedByTask.delete(o.id),Z.lastRenderedHumanSlotKey="",A(`人工参与工单 #${o.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(V){A(`确认完成失败：${V.message}`),d.disabled=!1,d.textContent="✓ 确认完成并解锁下游"}})()});let p=i.querySelector("#humanAssistLaunchBtn");p&&(p.onclick=()=>{(async()=>{let w=(k?.value||"").trim()||void 0,U=(H?.value||"").trim()||void 0;p.disabled=!0,p.textContent="正在拉起会话...";try{let V=await t.launchAssistSession(o.id,{instruction:w,adapterName:U});Z.manualAssistInstructionDraftByTask.delete(o.id),Z.lastRenderedHumanSlotKey="",A(`已拉起 AI 协助会话：${V.sessionTitle||V.sessionId}（${V.adapterName}）`),await n.onRefresh()}catch(V){A(`拉起 AI 协助会话失败：${V.message}`),p.disabled=!1,p.textContent="🚀 立即拉起 AI 协助会话"}})()})}function kr(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${a(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function Xa(e,t,n){let s=document.getElementById("steerTaskForm");s&&(s.onsubmit=r=>{r.preventDefault(),(async()=>{let i=document.getElementById("steerContent"),o=document.getElementById("steerLiveCheck"),l=i?.value.trim()||"";if(!l){A("请输入补充指令内容");return}try{let v=!!o?.checked,u=Z.currentTaskRevisionById.get(e),c=await t.steerTask(e,{content:l,live:v,deliveryMode:v?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:u});i&&(i.value=""),Z.steeringCache.delete(e),Z.steeringLastFetchAt.delete(e),c.liveDelivered?A(`补充指令 #${c.note.id} 已即时追发至活跃会话`):c.degradedToQueue?A(`即时追发已安全降级排队：${c.degradationReason||"将在下一步骤边界注入"}`):A(`补充指令 #${c.note.id} 已排队（r${c.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(v){if(await ht(v,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;A(`发送补充指令失败：${v.message}`)}})()})}function Ns(e,t){let n=document.getElementById("detailSteeringSection"),s=document.getElementById("detailSteeringHeading"),r=document.getElementById("detailSteeringMeta"),i=document.getElementById("detailSteeringCapHint"),o=document.getElementById("detailSteeringList"),l=document.getElementById("steerTaskForm");if(!n||!s||!r||!i||!o)return;let v=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,u=Z.steeringCache.get(e.id),c=Date.now(),m=Z.steeringLastFetchAt.get(e.id)??0;!Z.steeringFetchInFlight.has(e.id)&&(!u||c-m>=5e3)&&(Z.steeringFetchInFlight.add(e.id),Z.steeringLastFetchAt.set(e.id,c),t.listSteeringNotes(e.id).then(R=>{Z.steeringCache.set(e.id,R),Z.mountedTaskId===e.id&&Ns(e,t)}).catch(()=>{}).finally(()=>{Z.steeringFetchInFlight.delete(e.id)}));let f=u?.notes??[],g=u?.pendingCount??f.filter(R=>!R.consumedAtUtc).length;if(v&&f.length===0){n.classList.add("hidden");return}if(n.classList.remove("hidden"),n instanceof HTMLDetailsElement){let R=wt(e.id,"steering",g>0);n.open!==R&&(n.open=R),n.dataset.foldBound||(n.dataset.foldBound="1",n.addEventListener("toggle",()=>{Z.mountedTaskId!==null&&vt(Z.mountedTaskId,"steering",n.open)}))}s.textContent=g>0?`补充指令（下一步生效 · 待消费 ${g}）`:`补充指令（下一步生效 · 共 ${f.length}）`,r.textContent=u?.adapterName?`${u.adapterName}${u.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",u&&u.supportsLiveSteering===!1&&u.steeringDegradationReason?i.textContent=`ℹ ${u.steeringDegradationReason}`:u&&u.supportsLiveSteering?i.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":i.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",l&&l.classList.toggle("hidden",v),o.innerHTML=f.length>0?f.map(R=>`
        <div class="msg-item ${R.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${a(R.author||"human")}</strong> · <span class="tag">#${R.id} · r${R.baseRevision}</span> ${kr(R)}</span>
            <span class="text-muted">${De(R.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${a(R.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}function $t(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function $n(e){return e==="$escalate"||e==="$fail"}function is(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function Za(e,t){let n=e.toLowerCase(),s=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||s==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||s==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function eo(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function to(e,t=[],n={}){let s=Array.isArray(e.steps)?e.steps:[],r=new Set(s.map(L=>L.id)),i=new Set((e.exits||[]).map(L=>L.trim()).filter(Boolean)),o=new Map,l=new Map;for(let L of t){if(!L.stepId)continue;let $=L.stepId.split("/")[0];L.isWarning?l.set($,(l.get($)||0)+1):o.set($,(o.get($)||0)+1)}let v=[],u=[],c=0,m=(L,$,D,I,B,C,h,W=!1)=>{let O=(D||"").trim();if(!O)return;if($n(O)){L.escapeBadges.push({label:I==="onMaxIterations"?`超限→${O}`:`${is(I,B,h)||I}→${O}`,target:O,kind:O==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(O)&&!r.has(O)){L.escapeBadges.push({label:`出口:${O}`,target:O,kind:"max_iter"});return}if(I==="onMaxIterations"){L.escapeBadges.push({label:`超限→${O}`,target:O,kind:"max_iter"});return}if(!r.has(O))return;let{isHappy:K,isFail:Q}=Za(I,C);u.push({id:`e_${c++}_${$}_${O}`,from:$,to:O,kind:I,label:is(I,B,h),branchName:B||null,exitName:h||null,isHappy:K,isFail:Q,isLoopEdge:!1,maxIterations:L.maxIterations,startsNewRound:W})};for(let L of s){let $=$t(L.kind),D=(L.mode||"").trim().toLowerCase(),I=$==="parallel"?(L.parallelBranches||[]).map(C=>({id:C.id,compiledId:`${L.id}/${C.id}`,title:C.title||null,model:C.model||e.defaults?.model||null,adapter:C.adapter||e.defaults?.adapter||null,when:C.when||null})):void 0,B={id:L.id,label:L.title?.trim()||L.id,kind:$,isEntry:L.id===e.entry,isTerminal:$==="deliver",model:L.model||e.defaults?.model||null,workspace:L.workspace||e.defaults?.workspace||null,session:L.session||e.defaults?.session||null,skills:(L.skills&&L.skills.length>0?L.skills:e.defaults?.skills)||[],exitCheckCount:eo(L),verifyMode:$==="verify"?L.verifyMode||D||"test_queue":null,deliverMode:$==="deliver"?L.deliverMode||D||"auto":null,publishMode:$==="publish"?L.publishMode||D||"push_branch":null,targetBranch:L.targetBranch||null,when:L.when||null,uses:L.uses||null,joinMode:$==="parallel"?L.joinMode||"all":null,parallelBranches:I,parallelBranchIds:I?.map(C=>C.compiledId),checkpoint:L.checkpoint&&L.checkpoint.toLowerCase()!=="none"?L.checkpoint:null,includeDiff:L.includeDiff&&L.includeDiff.toLowerCase()!=="none"?L.includeDiff:null,resourceLock:L.resourceLock?.trim()||null,maxIterations:L.maxIterations??null,onMaxIterations:L.onMaxIterations||null,escapeBadges:[],danglingEdges:n[L.id]||[],errorCount:o.get(L.id)||0,warningCount:l.get(L.id)||0};if(L.onMaxIterations&&m(B,L.id,L.onMaxIterations,"onMaxIterations"),$==="agent"||$==="parallel")m(B,L.id,L.next,"next");else if($==="approval")m(B,L.id,L.onApprove,"onApprove"),m(B,L.id,L.onReject,"onReject");else if($==="verify"||$==="publish")m(B,L.id,L.onPass,"onPass"),m(B,L.id,L.onFail,"onFail");else if($==="decision")for(let C of L.branches||[])m(B,L.id,C.target,"decisionBranch",C.name,C.role,null,!!C.startsNewRound);else if($==="deliver")m(B,L.id,L.onMergeFail,"onMergeFail");else if($==="subflow"){for(let[C,h]of Object.entries(L.exits||{}))m(B,L.id,h,"subflowExit",null,C==="fail"?"fail":"pass",C);L.next&&Object.keys(L.exits||{}).length===0&&m(B,L.id,L.next,"next")}v.push(B)}let f=new Map;for(let L of u){let $=f.get(L.from)||[];$.push(L),f.set(L.from,$)}for(let L of f.values())L.sort(($,D)=>$.isHappy===D.isHappy?0:$.isHappy?-1:1);let g=new Set,R=new Set,F=[],T=new Map,P=L=>{g.add(L),R.add(L),F.push(L);for(let $ of f.get(L)||[])if(R.has($.to)){$.isLoopEdge=!0,$.isBoundedLoopEdge=!!$.maxIterations;let D=F.indexOf($.to);if(D>=0){let I=new Set(F.slice(D));for(let B of I){let C=T.get(B)||new Set;for(let h of I)C.add(h);T.set(B,C)}}}else g.has($.to)||P($.to);F.pop(),R.delete(L)};e.entry&&r.has(e.entry)&&P(e.entry);for(let L of v)g.has(L.id)||P(L.id);return{entryId:e.entry||v[0]?.id||"",nodes:v,edges:u,subflowDomains:[],loopCycleMap:T}}function on(e,t,n=[]){let s=new Map;for(let f of t?.steps||[])s.set(f.id,f);let r=new Map;for(let f of e.subflowDomains||[])r.set(f.domainId,f);let i=new Map,o=new Map;for(let f of n)f.stepId&&(f.isWarning?o.set(f.stepId,(o.get(f.stepId)||0)+1):i.set(f.stepId,(i.get(f.stepId)||0)+1));let l=new Map,v=[];for(let f of e.nodes||[]){let g=s.get(f.id)||(f.localStepId?s.get(f.localStepId):void 0),R=$t(f.kind),F=f.subflowDomainId?r.get(f.subflowDomainId):void 0,T=new Map((g?.parallelBranches||[]).map(D=>[D.id,D])),P=f.parallelBranchIds&&f.parallelBranchIds.length>0?f.parallelBranchIds:(g?.parallelBranches||[]).map(D=>`${f.id}/${D.id}`),L=R==="parallel"?P.map(D=>{let I=D.includes("/")?D.slice(D.lastIndexOf("/")+1):D,B=T.get(I);return{id:I,compiledId:D,title:B?.title||null,model:B?.model||t?.defaults?.model||null,adapter:B?.adapter||t?.defaults?.adapter||null,when:B?.when||null}}):void 0,$={id:f.id,label:f.title||f.label||f.localStepId||f.id,kind:R,isEntry:f.isEntry||f.id===e.entryStepId,isTerminal:f.isTerminal||R==="deliver",model:g?.model||t?.defaults?.model||null,workspace:f.workspace||g?.workspace||null,session:f.session||g?.session||null,skills:g?.skills||[],exitCheckCount:eo(g),verifyMode:f.verifyMode||null,deliverMode:f.deliverMode||null,publishMode:f.publishMode||null,targetBranch:g?.targetBranch||null,when:f.when||g?.when||null,joinMode:R==="parallel"?f.joinMode||g?.joinMode||"all":null,parallelBranches:L,parallelBranchIds:R==="parallel"?P:void 0,checkpoint:f.checkpoint||(g?.checkpoint&&g.checkpoint.toLowerCase()!=="none"?g.checkpoint:null),includeDiff:f.includeDiff||(g?.includeDiff&&g.includeDiff.toLowerCase()!=="none"?g.includeDiff:null),resourceLock:f.resourceLock||g?.resourceLock||null,maxIterations:f.maxIterations??null,onMaxIterations:f.onMaxIterations||null,subflowDomainId:f.subflowDomainId||null,subflowRef:F?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(f.id)||0,warningCount:o.get(f.id)||0};v.push($),l.set($.id,$)}let u=[],c=0;for(let f of e.edges||[]){let g=l.get(f.fromStepId);if(!g)continue;let R=(f.kind||"").toLowerCase();if(R==="onmaxiterations"||R==="onbudgetexceeded"||$n(f.toStepId)){let P=f.toStepId,L=R==="onmaxiterations"?`超限→${P}`:R==="onbudgetexceeded"?`超预算→${P}`:`${is(f.kind,f.branchName,f.sourceSubflowExit)||f.kind}→${P}`;g.escapeBadges.some($=>$.label===L)||g.escapeBadges.push({label:L,target:P,kind:P==="$escalate"?"escalate":P==="$fail"?"fail":"max_iter"});continue}if(!l.has(f.toStepId))continue;let{isHappy:F,isFail:T}=Za(f.kind,f.decisionRole);u.push({id:`pe_${c++}_${f.fromStepId}_${f.toStepId}`,from:f.fromStepId,to:f.toStepId,kind:f.kind,label:is(f.kind,f.branchName,f.sourceSubflowExit),branchName:f.branchName||null,exitName:f.sourceSubflowExit||null,isHappy:F,isFail:T,isLoopEdge:!!f.isLoopEdge,isBoundedLoopEdge:!!f.isBoundedLoopEdge,maxIterations:f.maxIterations??g.maxIterations,startsNewRound:!!f.startsNewRound})}let m=new Map;for(let f of e.loopBoundaries||[]){let g=new Set(f.cycleStepIds||[f.stepId]);for(let R of g){let F=m.get(R)||new Set;for(let T of g)F.add(T);m.set(R,F)}}return{entryId:e.entryStepId||v[0]?.id||"",nodes:v,edges:u,subflowDomains:e.subflowDomains||[],loopCycleMap:m}}function $r(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let s=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);s>0&&(t+=s*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function no(e,t="TD"){let n=t==="TD"?224:210,s=t==="TD"?56:72,r=t==="TD"?42:34,i=36,o=36,l=e.nodes;if(l.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let v=e.edges.filter(x=>!x.isLoopEdge&&x.from!==x.to),u=e.edges.filter(x=>x.isLoopEdge||x.from===x.to),c=new Map,m=new Map;for(let x of l)c.set(x.id,[]),m.set(x.id,[]);for(let x of v)c.get(x.from)?.push(x),m.get(x.to)?.push(x);let f=new Map;for(let x of l)f.set(x.id,(m.get(x.id)||[]).length);let g=new Map,R=[];e.entryId&&f.get(e.entryId)===0&&(R.push(e.entryId),g.set(e.entryId,0));for(let x of l)x.id!==e.entryId&&(f.get(x.id)||0)===0&&(R.push(x.id),g.set(x.id,0));if(R.length===0){let x=e.entryId||l[0].id;R.push(x),g.set(x,0)}let F=new Set,T=0;for(;T<R.length;){let x=R[T++];if(F.has(x))continue;F.add(x);let _=g.get(x)??0;for(let X of c.get(x)||[]){let se=g.get(X.to)??-1;_+1>se&&g.set(X.to,_+1);let j=(f.get(X.to)||1)-1;f.set(X.to,j),j<=0&&!F.has(X.to)&&R.push(X.to)}}for(let x of l)if(!g.has(x.id)){let _=(m.get(x.id)||[]).map(X=>g.get(X.from)).filter(X=>X!==void 0);g.set(x.id,_.length>0?Math.max(..._)+1:0)}let P=new Set,L=e.entryId||l[0].id;for(;L&&!P.has(L);){P.add(L);let x=c.get(L)||[];L=(x.find(X=>X.isHappy)||x[0])?.to}let $=Math.max(0,...g.values()),D=Array.from({length:$+1},()=>[]);for(let x of l)D[g.get(x.id)??0].push(x);let I=new Map;for(let x=0;x<=$;x++){let _=D[x];_.sort((X,se)=>{let j=P.has(X.id)?0:1,te=P.has(se.id)?0:1;if(j!==te)return j-te;let Y=pe=>{let z=(m.get(pe)||[]).map(J=>I.get(J.from)).filter(J=>J!==void 0);return z.length?z.reduce((J,ae)=>J+ae,0)/z.length:99},oe=Y(X.id)-Y(se.id);return Math.abs(oe)>.01?oe:X.id.localeCompare(se.id)}),_.forEach((X,se)=>I.set(X.id,se))}let B=new Map;for(let x of l)B.set(x.id,$r(x));let C=D.map(x=>x.reduce((_,X)=>Math.max(_,t==="TD"?B.get(X.id)||88:n),88)),h=[],W=t==="TD"?o:i;for(let x=0;x<=$;x++)h.push(W),W+=C[x]+s;let O=Math.max(1,...D.map(x=>x.length)),K=Array.from({length:O},()=>t==="TD"?n:96);if(t==="LR")for(let x of l){let _=I.get(x.id)||0;K[_]=Math.max(K[_],B.get(x.id)||92)}let Q=[],S=t==="TD"?i:o;for(let x=0;x<O;x++)Q.push(S),S+=K[x]+r;let E=[],k=new Map;for(let x of l){let _=g.get(x.id)??0,X=I.get(x.id)??0,se=B.get(x.id)||88,j=t==="TD"?Q[X]:h[_],te=t==="TD"?h[_]:Q[X],Y={...x,x:j,y:te,w:n,h:se,layer:_,lane:X};E.push(Y),k.set(Y.id,Y)}let H=[];for(let x of e.subflowDomains){let _=x.stepIds.map(Y=>k.get(Y)).filter(Y=>!!Y);if(_.length===0)continue;let X=Math.min(..._.map(Y=>Y.x))-14,se=Math.min(..._.map(Y=>Y.y))-26,j=Math.max(..._.map(Y=>Y.x+Y.w))+14,te=Math.max(..._.map(Y=>Y.y+Y.h))+14;H.push({domainId:x.domainId,subflowRef:x.subflowRef,x:X,y:se,w:j-X,h:te-se})}let b=[],N=new Map;for(let x of v){let _=N.get(x.from)||[];_.push(x),N.set(x.from,_)}for(let x of v){let _=k.get(x.from),X=k.get(x.to);if(!_||!X)continue;let se=N.get(x.from)||[x],j=se.indexOf(x),te=se.length>1?(j-(se.length-1)/2)*20:0;if(t==="TD"){let Y=_.x+_.w/2+te,oe=_.y+_.h,pe=X.x+X.w/2,z=X.y,J=Math.max(28,Math.abs(z-oe)*.48),ae=`M ${Y} ${oe} C ${Y} ${oe+J}, ${pe} ${z-J}, ${pe} ${z}`;b.push({...x,path:ae,labelX:(Y+pe)/2+(Math.abs(Y-pe)<12?0:pe>Y?8:-8),labelY:(oe+z)/2})}else{let Y=_.x+_.w,oe=_.y+_.h/2+te*.7,pe=X.x,z=X.y+X.h/2,J=Math.max(28,Math.abs(pe-Y)*.48),ae=`M ${Y} ${oe} C ${Y+J} ${oe}, ${pe-J} ${z}, ${pe} ${z}`;b.push({...x,path:ae,labelX:(Y+pe)/2,labelY:(oe+z)/2-8})}}let d=Math.max(...E.map(x=>x.x+x.w)),p=Math.max(...E.map(x=>x.y+x.h)),w=[],U=[...u].sort((x,_)=>{let X=k.get(x.from),se=k.get(x.to),j=k.get(_.from),te=k.get(_.to),Y=X&&se?Math.abs(X.layer-se.layer):0,oe=j&&te?Math.abs(j.layer-te.layer):0;return Y-oe}),V=t==="TD"?d:p;for(let x of U){let _=k.get(x.from),X=k.get(x.to);if(!_||!X)continue;let se=Math.min(_.layer,X.layer),j=Math.max(_.layer,X.layer),te=0;for(;te<w.length&&w[te].some(([oe,pe])=>!(j<oe||se>pe));)te++;if(w[te]||(w[te]=[]),w[te].push([se,j]),t==="TD"){let Y=d+36+te*34;V=Math.max(V,Y+34);let oe=_.x+_.w,pe=_.y+_.h*.62,z=X.x+X.w,J=X.y+X.h*.36,ae=J<pe?-1:1,G=Math.min(12,Math.abs(J-pe)/2),ie=pe===J?`M ${oe} ${pe} C ${Y} ${pe-28}, ${Y} ${J+28}, ${z} ${J}`:`M ${oe} ${pe} L ${Y-G} ${pe} Q ${Y} ${pe} ${Y} ${pe+ae*G} L ${Y} ${J-ae*G} Q ${Y} ${J} ${Y-G} ${J} L ${z} ${J}`;b.push({...x,path:ie,labelX:Y,labelY:(pe+J)/2,loopTrack:te})}else{let Y=p+34+te*30;V=Math.max(V,Y+26);let oe=_.x+_.w*.62,pe=_.y+_.h,z=X.x+X.w*.36,J=X.y+X.h,ae=z<oe?-1:1,G=Math.min(12,Math.abs(z-oe)/2),ie=oe===z?`M ${oe} ${pe} C ${oe-28} ${Y}, ${z+28} ${Y}, ${z} ${J}`:`M ${oe} ${pe} L ${oe} ${Y-G} Q ${oe} ${Y} ${oe+ae*G} ${Y} L ${z-ae*G} ${Y} Q ${z} ${Y} ${z} ${Y-G} L ${z} ${J}`;b.push({...x,path:ie,labelX:(oe+z)/2,labelY:Y-4,loopTrack:te})}}let y=Math.max(360,(t==="TD"?V:d)+i+20),M=Math.max(240,(t==="TD"?p:V)+o+20);return{direction:t,width:y,height:M,nodes:E,edges:b,subflowBoxes:H,nodeMap:k,loopCycleMap:e.loopCycleMap}}var rs={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Sr(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function xr(e){if(!e)return"";let t=nn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${a(e)}">${a(n)}</span>`}function ao(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function so(e){let t=new Map,n=new Map;if(!Array.isArray(e))return{byStepId:t,byDomainId:n};for(let s of e)if(s&&(s.insertedDomainId&&n.set(s.insertedDomainId,s),s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let r of s.insertedStepIds)r&&t.set(r,s);return{byStepId:t,byDomainId:n}}function Tr(e,t){let n=t.executions.filter($=>$.stepId===e.id),s=e.kind==="parallel"?t.executions.filter($=>$.stepId.startsWith(`${e.id}/`)):[],r=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),l=r?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?l="WaitingApproval":o&&i?.status==="WaitingVerify"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingVerify")&&(l="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingMerge")&&(l="WaitingMerge"):o&&i?.status==="Running"&&(!r||r.status==="Pending"||r.status==="Running")&&(l="Running");let v="rt-pending",u="○",c="待执行";l==="Completed"||l==="Done"?(v="rt-done",u="✓",c="已完成"):l==="Running"?(v="rt-running",u="●",c="执行中"):l==="WaitingVerify"?(v="rt-running",u="🧪",c="验证中"):l==="WaitingMerge"?(v="rt-running",u="🔀",c="合入中"):l==="WaitingApproval"?(v="rt-approval",u="⏳",c="待审批"):l==="Skipped"?(v="rt-skipped",u="↷",c="已跳过"):l==="Failed"||l==="Escalated"?(v="rt-failed",u="✕",c=l==="Escalated"?"已升级":"失败"):l==="Cancelled"&&(v="rt-cancelled",u="⊘",c="已中止");let m,f;if(e.kind==="parallel"){let $=new Map((i?.activeParallelBranches||[]).map(B=>[B.compiledBranchId,B])),D=new Map;for(let B of s)D.set(B.stepId,B);let I=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...s.map(B=>B.stepId),...(i?.activeParallelBranches||[]).filter(B=>B.compiledBranchId.startsWith(`${e.id}/`)).map(B=>B.compiledBranchId)])].map(B=>({id:B.includes("/")?B.slice(B.lastIndexOf("/")+1):B,compiledId:B,title:null,model:null,adapter:null}));if(I.length>0){f=I.map(h=>{let W=$.get(h.compiledId),O=D.get(h.compiledId),K=W?.status||O?.status||"Pending",Q=bt(K);return{branchId:h.id,compiledId:h.compiledId,title:h.title,status:K,icon:Q.icon,cls:Q.cls,model:W?.model||O?.model||h.model||null,adapter:W?.adapterName||O?.adapterName||h.adapter||null,sessionId:W?.sessionId||null,verdict:W?.verdict||O?.verdict||null}});let B=f.filter(h=>h.status==="Completed"||h.status==="Done"||h.status==="Skipped").length,C=f.filter(h=>h.status==="Running").length;m=C>0?`⑂ ${B}/${f.length} (运行:${C})`:`⑂ ${B}/${f.length}`}}let g=0;if(i?.loopDomainIterations)for(let[$,D]of Object.entries(i.loopDomainIterations))($===e.id||$.endsWith(`::${e.id}`))&&(g=Math.max(g,D));let R=i?.stepGlobalAttempts?.[e.id]||n.length,F="";e.maxIterations&&(g>0||R>1)?F=`↺ ${Math.max(g,R)}/${e.maxIterations}`:R>1&&(F=`↺ ×${R}`);let T=[];if(r?.startedAtUtc){let $=new Date(r.startedAtUtc).getTime(),D=r.endedAtUtc?new Date(r.endedAtUtc).getTime():Date.now(),I=Math.max(0,(D-$)/1e3);Number.isFinite(I)&&T.push(_e(I))}let L=[...n,...s].reduce(($,D)=>$+(D.inputTokens||0)+(D.outputTokens||0),0);return L>0&&T.push(`${ao(L)} tok`),{statusCls:v,statusIcon:u,statusLabel:c,loopText:F,telemetryText:T.join(" · "),isCurrent:o,parallelSummary:m,parallelBranches:f}}function Sn(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,s=t.direction||"TD",r=!!t.readOnly,i="pan",o=null,l=new Set,v=null,u=null,c=!!t.initialViewport,m=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let f=e.querySelector(".wf-dag-stage"),g=e.querySelector(".wf-canvas-world"),R=e.querySelector(".wf-svg-layer"),F=e.querySelector(".wf-html-layer"),T=e.querySelector(".wf-marquee-box"),P=e.querySelector(".wf-edge-floating-bar"),L=e.querySelector(".wf-runtime-step-detail"),$=null,D={x:0,y:0},I={tx:0,ty:0},B=null,C=null,h=!1,W=()=>{g.style.transform=`translate3d(${m.tx.toFixed(1)}px, ${m.ty.toFixed(1)}px, 0) scale(${m.scale.toFixed(3)})`,t.onViewportChange?.({...m})},O=(y,M)=>{let x=f.getBoundingClientRect();return{x:(y-x.left-m.tx)/m.scale,y:(M-x.top-m.ty)/m.scale}},K=()=>{if(!o||o.nodes.length===0)return;let y=f.getBoundingClientRect(),M=Math.max(240,y.width||f.clientWidth||640),x=Math.max(180,y.height||f.clientHeight||360),_=24,X=(M-_*2)/Math.max(1,o.width),se=(x-_*2)/Math.max(1,o.height),j=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(X,se)));m={scale:j,tx:Math.max(_,(M-o.width*j)/2),ty:Math.max(_,(x-o.height*j)/2)},c=!0,W()},Q=(y,M)=>{let x=f.getBoundingClientRect(),_=M?M.x-x.left:x.width/2,X=M?M.y-x.top:x.height/2,se=m.scale,j=Math.max(.25,Math.min(2.2,se*y)),te=j/se;m={scale:j,tx:_-(_-m.tx)*te,ty:X-(X-m.ty)*te},W()},S=y=>{if(!o||y.length===0)return;let M=y.map(oe=>o.nodeMap.get(oe)).filter(oe=>!!oe);if(M.length===0)return;let x=Math.min(...M.map(oe=>oe.x)),_=Math.min(...M.map(oe=>oe.y)),X=Math.max(...M.map(oe=>oe.x+oe.w)),se=Math.max(...M.map(oe=>oe.y+oe.h)),j=(x+X)/2,te=(_+se)/2,Y=f.getBoundingClientRect();m.tx=Y.width/2-j*m.scale,m.ty=Y.height/2-te*m.scale,W()},E=()=>{let y=v&&o&&o.edges.find(M=>M.id===v)||null;k(y),t.onSelectionChange?.([...l],y),t.mode==="runtime"&&N()},k=y=>{if(!y||t.mode!=="studio"||r||!t.onDeleteEdge){P.classList.add("hidden"),P.innerHTML="";return}P.classList.remove("hidden"),P.innerHTML=`
      <span class="mono" style="font-size:11px;">${a(y.from)} → ${a(y.to)} (${a(y.label||y.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,P.querySelector(`#${n}_delEdge`)?.addEventListener("click",M=>{M.stopPropagation(),t.onDeleteEdge?.(y)})},H=()=>{if(!o)return;let y=F.querySelectorAll(".wf-node-card"),M=R.querySelectorAll("g[data-edge-id]");if(!C){y.forEach(se=>{se.classList.remove("is-related","is-dimmed","is-loop-member")}),M.forEach(se=>{se.classList.remove("is-related","is-dimmed")});return}let x=new Set([C]),_=o.loopCycleMap.get(C)||new Set;for(let se of _)x.add(se);let X=new Set;for(let se of o.edges)(se.from===C||se.to===C||_.has(se.from)&&_.has(se.to))&&(X.add(se.id),x.add(se.from),x.add(se.to));y.forEach(se=>{let j=se.dataset.stepId||"";se.classList.toggle("is-related",x.has(j)),se.classList.toggle("is-loop-member",_.has(j)&&j!==C),se.classList.toggle("is-dimmed",!x.has(j))}),M.forEach(se=>{let j=se.dataset.edgeId||"";se.classList.toggle("is-related",X.has(j)),se.classList.toggle("is-dimmed",!X.has(j))})},b=()=>{F.querySelectorAll(".wf-node-card").forEach(y=>{y.classList.toggle("is-selected",l.has(y.dataset.stepId||""))}),R.querySelectorAll("g[data-edge-id]").forEach(y=>{y.classList.toggle("is-selected",y.dataset.edgeId===v)})},N=()=>{if(!L||t.mode!=="runtime")return;let y=[...l][0];if(!y||!o||!u){L.classList.add("hidden"),L.innerHTML="";return}let M=o.nodeMap.get(y);if(!M){L.classList.add("hidden");return}let x=u.executions.filter(z=>z.stepId===y||M.kind==="parallel"&&z.stepId.startsWith(`${y}/`)).slice().reverse(),_=new Map((u.run?.activeParallelBranches||[]).map(z=>[z.executionId,z])),X=u.currentPrompt?.stepId===y&&!u.run?.isTerminal,se=rs[M.kind]||rs.agent,j=so(u.run?.spliceHistory),te=j.byStepId.get(y)||(M.subflowDomainId?j.byDomainId.get(M.subflowDomainId):void 0),Y=te?`
        <div class="wf-rt-splice-origin">
          <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">
            <span class="tag tag-splice">⚡ 运行期热插桩 v${te.graphVersionBefore}→v${te.graphVersionAfter}</span>
            <span class="tag mono">${a(te.operation)}</span>
            <span class="tag mono">锚点: ${a(te.anchorStepId)}${te.anchorExit?`:${a(te.anchorExit)}`:""}${te.anchorBranch?`@${a(te.anchorBranch)}`:""}</span>
            <span class="tag mono">${a(te.brickRef)}</span>
            ${te.draftId?`<span class="tag tag-warn mono">draft:${a(te.draftId)}</span>`:""}
          </div>
          ${te.reason?`<div class="wf-rt-note" style="margin-top:3px;">原因: ${a(te.reason)}</div>`:""}
          <div class="text-faint" style="font-size:10.5px;margin-top:2px;">
            ${te.actor?`操作者: ${a(te.actor)} · `:""}${a(De(te.createdAtUtc))}
          </div>
        </div>
      `:"",oe=x.length>0?x.map(z=>{let J=z.startedAtUtc?_e(Math.max(0,((z.endedAtUtc?new Date(z.endedAtUtc).getTime():Date.now())-new Date(z.startedAtUtc).getTime())/1e3)):"-",ae=(z.inputTokens||0)+(z.outputTokens||0),ie=z.stepId!==y&&z.stepId.startsWith(`${y}/`)?z.stepId.slice(y.length+1):z.parallelBranchId||"",ee=_.get(z.executionId),ue=bt(z.status);return`
            <div class="wf-rt-attempt">
              <div class="wf-rt-attempt-head">
                ${ie?`<span class="tag tag-wf mono">⑂ ${a(ie)}</span>`:""}
                <span class="tag">#${z.globalAttempt}${z.loopIteration>0?` / 环#${z.loopIteration}`:""}</span>
                <span class="tag ${ue.cls}">${ue.icon} ${a(ue.label)}</span>
                ${z.adapterName?`<span class="tag">${a(z.adapterName)}</span>`:""}
                ${z.model?`<span class="tag mono">${a(z.model)}</span>`:""}
                ${ee?.sessionId?`<span class="tag mono" title="会话 ID: ${a(ee.sessionId)}">sess:${a(ee.sessionId.slice(0,8))}</span>`:""}
                ${z.verdict?`<span class="tag tag-plan">结论: ${a(z.verdict)}</span>`:""}
                ${z.nextStepId?`<span class="tag">→ ${a(z.nextStepId)}</span>`:""}
                <span class="text-faint" style="margin-left:auto;">${a(J)}${ae>0?` · ${ao(ae)} tok`:""} · ${a(De(z.startedAtUtc))}</span>
              </div>
              ${z.artifactPath?`
                <div class="wf-rt-artifact">
                  <span>产物:</span>
                  <button type="button" class="btn btn-ghost btn-xs mono" data-open-artifact="${a(z.artifactPath)}">${a(z.artifactPath)}</button>
                </div>
              `:""}
              ${z.summary?`<div class="wf-rt-note">${a(z.summary)}</div>`:""}
              ${z.error?`<div class="wf-rt-note is-err">${a(z.error)}</div>`:""}
            </div>
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',pe=X&&(u.currentPrompt?.fullPrompt||u.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${a(u.currentPrompt.fullPrompt||u.currentPrompt.prompt||"")}</pre>
        </details>
      `:"";L.classList.remove("hidden"),L.innerHTML=`
      <div class="wf-rt-detail-head">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span>${se.icon}</span>
          <strong>${a(M.label)}</strong>
          <code class="text-muted">${a(M.id)}</code>
          <span class="tag">${a(se.label)}</span>
          ${te?`<span class="tag tag-splice">⚡ Splice v${te.graphVersionAfter}</span>`:""}
        </div>
        <button type="button" class="btn btn-ghost btn-xs" id="${n}_closeRtDetail">收起</button>
      </div>
      ${Y}
      <div class="wf-rt-attempts">${oe}</div>
      ${pe}
    `,L.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{l.clear(),b(),L.classList.add("hidden")}),L.querySelectorAll("[data-open-artifact]").forEach(z=>{z.onclick=()=>{let J=z.dataset.openArtifact||"";J&&(u?.onOpenArtifact?u.onOpenArtifact(J):Oe(J,"已复制产物路径"))}})},d=y=>{o=no(y,s),R.setAttribute("width",String(o.width)),R.setAttribute("height",String(o.height)),R.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),g.style.width=`${o.width}px`,g.style.height=`${o.height}px`;let M=u?.run&&!u.run.isTerminal?u.run.currentStepId:null,x=u?.executions[u.executions.length-1],_=so(u?.run?.spliceHistory),X=o.subflowBoxes.map(j=>{let te=_.byDomainId.get(j.domainId),Y=te?" is-spliced-subflow":"",oe=te?`⚡[v${te.graphVersionAfter} Splice] `:"";return`
      <g class="wf-subflow-group${Y}">
        <rect class="wf-subflow-box" x="${j.x}" y="${j.y}" width="${j.w}" height="${j.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${j.x+10}" y="${j.y+16}">${oe}⧉ ${a(j.domainId)} (${a(j.subflowRef)})</text>
      </g>
    `}).join(""),se=o.edges.map(j=>{let te=j.id===v,Y=!!(M&&(j.to===M&&x?.stepId===j.from||j.from===M)),oe=j.isLoopEdge?`${n}_arr_loop`:j.isFail?`${n}_arr_fail`:j.isHappy?`${n}_arr_happy`:`${n}_arr_def`,pe=["wf-edge-group",j.isLoopEdge?"is-loop":"",j.isFail?"is-fail":"",j.isHappy?"is-happy":"",te?"is-selected":"",Y?"is-runtime-active":""].filter(Boolean).join(" "),z=j.isLoopEdge&&j.maxIterations?`${j.label||"回环"} ≤${j.maxIterations}`:j.label,J=j.startsNewRound?`${z?`${z} · `:""}↻新轮`:z,ae=J?Math.max(32,J.length*10+14):0,G=J?`<g class="wf-edge-label-g" transform="translate(${j.labelX.toFixed(1)}, ${j.labelY.toFixed(1)})">
             <rect class="wf-edge-label-bg" x="${(-ae/2).toFixed(1)}" y="-9" width="${ae}" height="18" rx="9"></rect>
             <text class="wf-edge-label-txt" text-anchor="middle" dominant-baseline="central">${a(J)}</text>
           </g>`:"";return`
        <g class="${pe}" data-edge-id="${a(j.id)}">
          <path class="wf-edge-path" d="${j.path}" marker-end="url(#${oe})"></path>
          <path class="wf-edge-hit" d="${j.path}"></path>
          ${G}
        </g>
      `}).join("");R.innerHTML=`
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
    `,F.innerHTML=o.nodes.map(j=>{let te=rs[j.kind]||rs.agent,Y=l.has(j.id),oe=u?Tr(j,u):null,pe=_.byStepId.get(j.id)||(j.subflowDomainId?_.byDomainId.get(j.subflowDomainId):void 0),z=[];if(pe){let ee=`运行期热插桩 v${pe.graphVersionBefore}→v${pe.graphVersionAfter} · ${pe.operation} @ ${pe.anchorStepId}${pe.reason?` · ${pe.reason}`:""}`;z.push(`<span class="wf-chip wf-chip-splice" title="${a(ee)}">⚡ Splice v${pe.graphVersionAfter}</span>`)}if(j.kind==="agent"&&j.model&&z.push(xr(j.model)),j.skills&&j.skills.length>0){let ee=j.skills.slice(0,2).map(ue=>ue.replace(/^(repo|global|user|builtin):/i,""));for(let ue of ee)z.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${a(ue)}">${a(ue)}</span>`);j.skills.length>2&&z.push(`<span class="wf-chip wf-chip-skill">+${j.skills.length-2}</span>`)}j.exitCheckCount&&j.exitCheckCount>0&&z.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${j.exitCheckCount}</span>`),j.verifyMode&&z.push(`<span class="wf-chip">${a(j.verifyMode)}</span>`),j.publishMode&&z.push(`<span class="wf-chip wf-chip-branch">${a(j.publishMode)}</span>`),j.deliverMode&&z.push(`<span class="wf-chip wf-chip-branch">${a(j.deliverMode)}</span>`),j.kind==="parallel"&&j.joinMode&&z.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${a(j.joinMode)}</span>`),oe?.parallelSummary&&z.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${a(oe.parallelSummary)}</span>`),j.checkpoint&&z.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${a(j.checkpoint)}">📌 ${a(j.checkpoint)}</span>`),j.includeDiff&&z.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${a(j.includeDiff)}">Δ ${a(j.includeDiff)}</span>`),j.resourceLock&&z.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${a(j.resourceLock)}">🔒 ${a(j.resourceLock)}</span>`),j.targetBranch&&z.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${a(j.targetBranch)}</span>`),j.uses&&z.push(`<span class="wf-chip wf-chip-subflow" title="${a(j.uses)}">uses:${a(j.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),j.when&&z.push(`<span class="wf-chip" title="when: ${a(j.when)}">when</span>`),j.maxIterations&&!oe?.loopText&&z.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${j.maxIterations}</span>`),oe?.loopText&&z.push(`<span class="wf-chip wf-chip-loop">${a(oe.loopText)}</span>`),oe?.telemetryText&&z.push(`<span class="wf-chip wf-chip-tel">${a(oe.telemetryText)}</span>`);let J="";j.kind==="parallel"&&(oe?.parallelBranches&&oe.parallelBranches.length>0?J=`<div class="wf-parallel-branches">${oe.parallelBranches.map(ee=>`
            <div class="wf-parallel-branch-row ${ee.cls}" title="${a(`${ee.compiledId}${ee.sessionId?` · 会话 ${ee.sessionId}`:""}${ee.verdict?` · 结论 ${ee.verdict}`:""}`)}">
              <span class="wf-parallel-branch-dot">${ee.icon}</span>
              <span class="wf-parallel-branch-name mono">${a(ee.branchId)}</span>
              ${ee.verdict?`<span class="wf-parallel-branch-meta">${a(ee.verdict)}</span>`:ee.model?`<span class="wf-parallel-branch-meta">${a(ee.model.length>10?`${ee.model.slice(0,9)}…`:ee.model)}</span>`:""}
            </div>
          `).join("")}</div>`:j.parallelBranches&&j.parallelBranches.length>0&&(J=`<div class="wf-parallel-branches">${j.parallelBranches.map(ee=>`
            <div class="wf-parallel-branch-row" title="${a(`${ee.id}${ee.title?` (${ee.title})`:""}${ee.model?` · ${ee.model}`:""}`)}">
              <span class="wf-parallel-branch-dot">⑂</span>
              <span class="wf-parallel-branch-name mono">${a(ee.id)}</span>
              ${ee.model?`<span class="wf-parallel-branch-meta">${a(ee.model.length>10?`${ee.model.slice(0,9)}…`:ee.model)}</span>`:""}
            </div>
          `).join("")}</div>`));let ae=[];for(let ee of j.escapeBadges)ae.push(`<span class="wf-esc-badge is-${ee.kind}" title="${a(ee.label)}">⚡ ${a(ee.label)}</span>`);for(let ee of j.danglingEdges)ae.push(`<span class="wf-esc-badge is-dangling" title="外部悬空边，请在右侧检查器重新连接">⚠ 待连线 (原→${a(ee.originalTarget)})</span>`);let G=t.mode==="studio"&&!r?`<div class="wf-node-ports">
             ${Sr(j.kind).map(ee=>`<button type="button" class="wf-port ${ee.cls}" data-port-from="${a(j.id)}" data-port-kind="${a(ee.portKind)}" title="拖拽连线：${a(ee.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",te.cls,Y?"is-selected":"",j.isEntry?"is-entry":"",j.errorCount>0?"has-error":"",pe?"is-spliced-node":"",oe?oe.statusCls:"",oe?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${a(j.id)}" style="left:${j.x}px;top:${j.y}px;width:${j.w}px;min-height:${j.h}px;">
          <div class="wf-node-head">
            <span class="wf-node-icon">${oe?oe.statusIcon:te.icon}</span>
            <span class="wf-node-title" title="${a(j.label)}">${a(j.label)}</span>
            ${j.isEntry?'<span class="wf-node-entry-dot" title="入口步骤">IN</span>':""}
            ${j.errorCount>0?`<span class="wf-node-err-dot" title="${j.errorCount} 个校验错误">!${j.errorCount}</span>`:""}
          </div>
          <div class="wf-node-id mono">${a(j.id)} <span class="wf-node-kind-lbl">· ${a(te.label)}</span></div>
          ${z.length>0?`<div class="wf-node-chips">${z.join("")}</div>`:""}
          ${J}
          ${ae.length>0?`<div class="wf-node-alerts">${ae.join("")}</div>`:""}
          ${G}
        </div>
      `}).join(""),F.querySelectorAll(".wf-node-card").forEach(j=>{let te=j.dataset.stepId||"";j.addEventListener("mouseenter",()=>{C=te,H()}),j.addEventListener("mouseleave",()=>{C===te&&(C=null,H())}),j.addEventListener("click",Y=>{Y.stopPropagation(),v=null,t.mode==="studio"&&(Y.shiftKey||Y.ctrlKey||Y.metaKey)?l.has(te)?l.delete(te):l.add(te):l=new Set([te]),b(),E()}),j.addEventListener("dblclick",Y=>{Y.stopPropagation(),t.onNodeDoubleClick?.(te)})}),F.querySelectorAll(".wf-port").forEach(j=>{j.addEventListener("pointerdown",te=>{te.stopPropagation(),te.preventDefault();let Y=j.dataset.portFrom||"",oe=j.dataset.portKind||"next",pe=O(te.clientX,te.clientY);$="connect",B={stepId:Y,portKind:oe,x:pe.x,y:pe.y},f.classList.add("is-connecting")})}),R.querySelectorAll("g[data-edge-id]").forEach(j=>{j.addEventListener("click",te=>{te.stopPropagation();let Y=j.dataset.edgeId||null;l.clear(),v=v===Y?null:Y,b(),E()})}),W(),t.mode==="runtime"&&N()},p=y=>{y.preventDefault();let M=y.deltaY<0?1.12:1/1.12;Q(M,{x:y.clientX,y:y.clientY})},w=y=>{if(y.button!==0&&y.button!==1)return;let M=y.target;if(!(M?.closest(".wf-node-card")||M?.closest(".wf-runtime-mini-controls")||M?.closest(".wf-edge-floating-bar")))if(D={x:y.clientX,y:y.clientY},t.mode==="studio"&&(y.shiftKey||i==="select")&&y.button===0){$="marquee",T.classList.remove("hidden");let x=f.getBoundingClientRect();T.style.left=`${y.clientX-x.left}px`,T.style.top=`${y.clientY-x.top}px`,T.style.width="0px",T.style.height="0px"}else $="pan",I={tx:m.tx,ty:m.ty},f.classList.add("is-panning")},U=y=>{if(!(!$||h)){if($==="pan")m.tx=I.tx+(y.clientX-D.x),m.ty=I.ty+(y.clientY-D.y),W();else if($==="marquee"){let M=f.getBoundingClientRect(),x=Math.min(D.x,y.clientX)-M.left,_=Math.min(D.y,y.clientY)-M.top,X=Math.abs(y.clientX-D.x),se=Math.abs(y.clientY-D.y);T.style.left=`${x}px`,T.style.top=`${_}px`,T.style.width=`${X}px`,T.style.height=`${se}px`}else if($==="connect"&&B){let M=O(y.clientX,y.clientY),x=R.querySelector(`#${n}_draftPath`);if(x){x.classList.remove("hidden");let _=B.x,X=B.y,se=(M.x-_)*.45,j=(M.y-X)*.45,te=s==="TD"?`M ${_} ${X} C ${_} ${X+j}, ${M.x} ${M.y-j}, ${M.x} ${M.y}`:`M ${_} ${X} C ${_+se} ${X}, ${M.x-se} ${M.y}, ${M.x} ${M.y}`;x.setAttribute("d",te)}}}},V=y=>{if(!$||h)return;let M=$;if($=null,f.classList.remove("is-panning","is-connecting"),M==="pan")Math.hypot(y.clientX-D.x,y.clientY-D.y)<5&&(l.size>0||v)&&(l.clear(),v=null,b(),E());else if(M==="marquee"){if(T.classList.add("hidden"),o){let x=O(Math.min(D.x,y.clientX),Math.min(D.y,y.clientY)),_=O(Math.max(D.x,y.clientX),Math.max(D.y,y.clientY)),X=y.shiftKey?new Set(l):new Set;for(let se of o.nodes)se.x<_.x&&se.x+se.w>x.x&&se.y<_.y&&se.y+se.h>x.y&&X.add(se.id);l=X,v=null,b(),E()}}else if(M==="connect"&&B){let x=R.querySelector(`#${n}_draftPath`);x&&x.classList.add("hidden");let X=document.elementFromPoint(y.clientX,y.clientY)?.closest(".wf-node-card")?.dataset.stepId;X&&X!==B.stepId&&t.onConnectPort?.(B.stepId,B.portKind,X),B=null}};return f.addEventListener("wheel",p,{passive:!1}),f.addEventListener("pointerdown",w),window.addEventListener("pointermove",U),window.addEventListener("pointerup",V),e.querySelectorAll("[data-rt-act]").forEach(y=>{y.onclick=M=>{M.stopPropagation();let x=y.dataset.rtAct;x==="fit"?K():x==="zoomIn"?Q(1.18):x==="zoomOut"&&Q(1/1.18)}}),{render(y,M={}){M.direction&&(s=M.direction),M.readOnly!==void 0&&(r=M.readOnly),M.selectedStepIds!==void 0&&(l=new Set(M.selectedStepIds)),M.selectedEdgeId!==void 0&&(v=M.selectedEdgeId),M.runtimeOverlay!==void 0&&(u=M.runtimeOverlay),d(y),M.fitIfFirst&&!c&&window.requestAnimationFrame(()=>{h||K()})},setInteractionTool(y){i=y,f.classList.toggle("is-select-tool",y==="select")},fitToView:K,zoomBy(y){Q(y)},centerOnNodes:S,getViewport(){return{...m}},setViewport(y){m={...y},c=!0,W()},getLayout(){return o},destroy(){h=!0,f.removeEventListener("wheel",p),f.removeEventListener("pointerdown",w),window.removeEventListener("pointermove",U),window.removeEventListener("pointerup",V)}}}var oo=/\.(png|jpe?g|webp|gif|bmp|svg)$/i,qs=/\.(md|markdown|txt|json|ya?ml|log|csv|xml|html?|cs|ts|tsx|js|py|sh|ps1)$/i;function At(e){return e.trim().replace(/\\/g,"/").replace(/^\.\/+/,"")}function ro(e){let t=At(e),n=t.lastIndexOf("/");return n>=0?t.slice(n+1):t}function io(e,t){let n=At(e).toLowerCase();if(!n)return;let s=t.find(o=>At(o.relativePath).toLowerCase()===n||At(o.storagePath).toLowerCase()===n);if(s)return s;let r=t.find(o=>n.endsWith(`/${At(o.relativePath).toLowerCase()}`)||At(o.storagePath).toLowerCase().endsWith(`/${n}`));if(r)return r;let i=ro(n);if(i)return t.find(o=>o.fileName.toLowerCase()===i)}function Mr(e){if(!e)return[];let t=[],n=new Set,s=/(?:[A-Za-z]:[\\/][^\s"'`<>()[\]]+|(?:[\w.-]+[\\/])*[\w.-]+\.(?:png|jpe?g|webp|gif|md|markdown|txt|json|ya?ml|log|pdf|html?))/gi,r;for(;(r=s.exec(e))!==null;){let i=r[0].replace(/[.,;:!?)\]]+$/,"");if(i.length<4)continue;let o=At(i).toLowerCase();n.has(o)||(n.add(o),t.push(i))}return t}function Ir(e,t,n){let s=Array.isArray(e.detail.workspaceFiles)?e.detail.workspaceFiles:[],r=Array.isArray(e.detail.attachments)?e.detail.attachments:[],i=[],o=new Set,l=(m,f)=>{let g=`ws:${At(m.relativePath).toLowerCase()}`;o.has(g)||(o.add(g),i.push({key:g,label:m.relativePath,relativePath:m.relativePath,rawPath:m.storagePath,isImage:m.isImage||oo.test(m.fileName),isText:m.isText||m.isMarkdown||qs.test(m.fileName),sizeBytes:m.sizeBytes,mimeType:m.mimeType,sourceTag:f,fileInfo:m}))},v=(m,f)=>{let g=m?.trim();if(!g)return;let R=io(g,s);if(R){l(R,f);return}let F=At(g),T=`raw:${F.toLowerCase()}`;if(o.has(T))return;o.add(T);let P=ro(F)||g,L=/^[A-Za-z]:\//.test(F)||F.startsWith("/");i.push({key:T,label:L?P:F,relativePath:L?void 0:F,rawPath:g,isImage:oo.test(P),isText:qs.test(P),sourceTag:f})};if(Array.isArray(t?.artifactPaths))for(let m of t.artifactPaths)v(m,"送审产物");for(let m=n.length-1;m>=0;m--){let f=n[m]?.artifactPath;f&&v(f,n[m].stepId||"步骤产物")}let u=`${t?.prompt||""}
${e.detail.task.waitReason||""}`;for(let m of Mr(u)){let f=io(m,s);f?l(f,"审批提及"):(/^[A-Za-z]:[\\/]/.test(m)||m.startsWith("/"))&&v(m,"外部路径")}let c=[...s].sort((m,f)=>{let g=F=>{let T=F.relativePath.toLowerCase();return F.isImage&&(T.includes("compare")||T.includes("board"))?0:F.isImage?1:T.includes("report")||T.includes("brief")||F.role==="walkthrough"||F.role==="plan"?2:F.isMarkdown||F.isText?3:4},R=g(m)-g(f);return R!==0?R:f.updatedAtUtc.localeCompare(m.updatedAtUtc)});for(let m of c)l(m,m.role==="walkthrough"?"Walkthrough":m.role==="plan"?"方案":void 0);for(let m of r){if(m.relativePath&&o.has(`ws:${At(m.relativePath).toLowerCase()}`))continue;let f=`att:${m.id}`;o.has(f)||(o.add(f),i.push({key:f,label:m.fileName,relativePath:m.relativePath||void 0,rawPath:m.storagePath,isImage:m.isImage,isText:qs.test(m.fileName),sizeBytes:m.sizeBytes,mimeType:m.mimeType,sourceTag:"附件",attachment:m}))}return i}function Br(e,t){let n=e.filter(o=>o.isImage&&(o.fileInfo||o.attachment)),s=e.filter(o=>!(o.isImage&&(o.fileInfo||o.attachment))),r=n.length>0?`
      <div class="wf-approval-img-grid">
        ${n.slice(0,6).map((o,l)=>`
          <div class="wf-approval-img-card" data-approval-mat-idx="${e.indexOf(o)}">
            <button type="button" class="wf-approval-thumb-btn" data-approval-open-img="${e.indexOf(o)}" title="点击放大查看：${a(o.label)}">
              <img class="wf-approval-thumb" data-approval-lazy-img="${e.indexOf(o)}" alt="${a(o.label)}" />
              <span class="wf-approval-thumb-zoom">🔍 放大</span>
            </button>
            <div class="wf-approval-img-meta">
              <a href="javascript:void(0)" class="wf-material-link mono" data-approval-open-img="${e.indexOf(o)}" title="${a(o.rawPath||o.label)}">${a(o.label)}</a>
              ${o.sourceTag&&l<3?`<span class="tag">${a(o.sourceTag)}</span>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",i=s.length>0?`
      <div class="wf-approval-file-list">
        ${s.slice(0,12).map(o=>{let l=e.indexOf(o),v=typeof o.sizeBytes=="number"?o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`:"",u=!!(o.relativePath&&o.isText),c=!!(o.fileInfo||o.attachment),m=o.isImage?"🖼":u?"📄":"📎";return`
            <div class="wf-approval-file-row">
              <a href="javascript:void(0)" class="wf-material-link mono" data-approval-open-mat="${l}" title="${a(o.rawPath||o.label)}">
                <span>${m}</span>
                <span class="wf-material-link-text">${a(o.label)}</span>
              </a>
              <span class="wf-approval-file-actions">
                ${o.sourceTag?`<span class="tag">${a(o.sourceTag)}</span>`:""}
                ${v?`<span class="text-faint mono" style="font-size:10.5px;">${a(v)}</span>`:""}
                ${u?`<button type="button" class="btn btn-xs" data-approval-open-mat="${l}">📖 预览</button>`:""}
                ${c?`<button type="button" class="btn btn-xs" data-approval-dl-mat="${l}" title="下载">⬇</button>`:""}
                ${o.rawPath?`<button type="button" class="btn btn-xs" data-approval-copy-mat="${l}" title="复制路径">📋</button>`:""}
              </span>
            </div>
          `}).join("")}
      </div>
    `:"";return`
    <div class="wf-approval-materials">
      <div class="wf-approval-materials-head">
        <span>📎 送审材料（${e.length} 项）</span>
        <div class="action-bar" style="gap:4px;">
          ${t?'<button type="button" class="btn btn-xs" id="actWfApprovalOpenFolder" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>':""}
          ${t?'<button type="button" class="btn btn-xs" id="actWfApprovalCopyFolder" title="复制文件空间路径">📋 复制目录</button>':""}
        </div>
      </div>
      ${e.length>0?`${r}${i}`:'<div class="text-muted" style="font-size:11.5px;">当前工单存储空间暂无关联文件，可点击右侧「打开文件空间」或查看下方需求与信箱。</div>'}
    </div>
  `}function Er(e){let t=new Map,n=e?.run?.spliceHistory;if(!Array.isArray(n))return t;for(let s of n)if(s&&(s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let r of s.insertedStepIds)r&&t.set(r,s);return t}function Pr(e){let t=e?.run;if(!t)return"";let n=Array.isArray(t.spliceHistory)?t.spliceHistory:[],s=Math.max(1,t.graphVersion??1);if(n.length===0&&s<=1)return"";let r=n.slice().reverse().map(i=>{let o=`${i.anchorStepId}${i.anchorExit?`:${i.anchorExit}`:""}${i.anchorBranch?`@${i.anchorBranch}`:""}`,l=(i.insertedStepIds||[]).map(v=>`<button type="button" class="btn btn-ghost btn-xs mono" data-focus-splice-step="${a(v)}" title="在拓扑图中定位此热插桩节点">${a(v)}</button>`).join("");return`
      <div class="wf-splice-row">
        <div class="wf-splice-row-head">
          <span class="tag tag-splice mono">⚡ v${i.graphVersionBefore}→v${i.graphVersionAfter}</span>
          <span class="tag tag-wf mono">${a(i.operation)}</span>
          <span class="tag mono" title="插桩锚点">锚点: ${a(o)}</span>
          <span class="tag mono" title="插入的 Brick">${a(i.brickRef)}</span>
          ${i.draftId?`<span class="tag tag-warn mono">draft:${a(i.draftId)}</span>`:""}
          <span class="text-faint" style="margin-left:auto;font-size:10.5px;">${i.actor?`${a(i.actor)} · `:""}${a(De(i.createdAtUtc))}</span>
        </div>
        ${i.reason?`<div class="wf-splice-reason">${a(i.reason)}</div>`:""}
        ${l?`<div class="wf-splice-steps"><span class="text-faint" style="font-size:10.5px;">插入节点:</span>${l}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-splice-box">
      <div class="wf-loop-head">
        <strong>⚡ 运行期热插桩历史（GraphVersion v${s} · ${n.length} 次）</strong>
        <span class="text-faint" style="font-size:11px;">高亮节点为运行期单调热插桩注入，点击节点 ID 可定位</span>
      </div>
      <div class="wf-splice-list">${r||'<div class="text-faint" style="font-size:11px;">暂无插桩明细</div>'}</div>
    </div>
  `}function Cr(e,t,n){let s=Array.isArray(t?.executions)?t.executions:[],r=Er(t),i=new Map;for(let c of s)i.set(c.stepId,c);let o=[];if(n?.nodes?.length)for(let c of n.nodes)o.push({id:c.id,label:c.label||c.id,kind:c.kind||"step",parallelBranchIds:c.parallelBranchIds});else{let c=new Set;for(let m of s)m.stepId.includes("/")&&c.has(m.stepId.split("/")[0])||c.has(m.stepId)||(c.add(m.stepId),o.push({id:m.stepId,label:m.stepId,kind:m.stepKind}));t?.run?.currentStepId&&!c.has(t.run.currentStepId)&&o.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(o.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let l=t?.run?.currentStepId||"",v=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${o.map((c,m)=>{let f=i.get(c.id),g=l===c.id,R=f?.status||"Pending";g&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?R="WaitingApproval":g&&v==="WaitingVerify"?(!f||f.status==="Pending"||f.status==="Running"||f.status==="WaitingVerify")&&(R="WaitingVerify"):g&&v==="WaitingMerge"?(!f||f.status==="Pending"||f.status==="Running"||f.status==="WaitingMerge")&&(R="WaitingMerge"):g&&(v==="Running"||e.status==="Running")&&(!f||f.status==="Pending"||f.status==="Running")&&(R="Running");let F=bt(R),T=f&&(f.globalAttempt>1||f.loopIteration>0)?`<span class="wf-step-iter">#${f.globalAttempt}${f.loopIteration>0?`/L${f.loopIteration}`:""}</span>`:"",P="";if(c.kind.toLowerCase()==="parallel"){let D=c.parallelBranchIds?.length?c.parallelBranchIds:[...new Set(s.filter(I=>I.stepId.startsWith(`${c.id}/`)).map(I=>I.stepId))];D.length>0&&(P=`<span class="wf-step-iter">⑂${D.filter(B=>{let C=i.get(B);return C&&(C.status==="Completed"||C.status==="Done"||C.status==="Skipped")}).length}/${D.length}</span>`)}let L=r.get(c.id),$=L?`<span class="wf-step-iter wf-step-splice-badge" title="${a(`运行期热插桩 v${L.graphVersionAfter} · ${L.operation}`)}">⚡v${L.graphVersionAfter}</span>`:"";return`
      ${m>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${F.cls}${g?" is-current":""}${L?" is-spliced-step":""}" title="${a(`${c.id} (${c.kind}) · ${F.label}${L?` · Splice v${L.graphVersionAfter}`:""}`)}">
        <span class="wf-step-icon">${F.icon}</span>
        <span class="wf-step-name">${a(c.label)}</span>
        <span class="wf-step-kind">${a(c.kind)}</span>
        ${$}
        ${P}
        ${T}
      </div>
    `}).join("")}</div>`}function Lr(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",s=Array.isArray(e.executions)?e.executions:[],r=n?s.filter(o=>o.stepId.startsWith(`${n}/`)):[];return t.length===0&&r.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(o=>{let l=bt(o.status);return`<span class="tag ${l.cls}" title="${a(`${o.compiledBranchId}${o.sessionId?` · 会话 ${o.sessionId}`:""}${o.error?` · ${o.error}`:""}`)}">${l.icon} ⑂ ${a(o.branchId)}${o.model?` (${a(o.model)})`:""}${o.sessionId?` · ${a(o.sessionId.slice(0,6))}`:""}</span>`}):r.map(o=>{let l=bt(o.status),v=o.stepId.slice(n.length+1);return`<span class="tag ${l.cls}" title="${a(`${o.stepId} · ${l.label}`)}">${l.icon} ⑂ ${a(v)}${o.model?` (${a(o.model)})`:""}${o.verdict?` · ${a(o.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function Ar(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),s=Array.isArray(t?.loopBoundaries)?t.loopBoundaries:[],r=Array.isArray(e.executions)?e.executions:[],i=n.map(([l,v])=>{let u=s.find(m=>m.loopKey===l||m.subflowDomainId===l||m.stepId===l),c=u?` / ${u.maxIterations} (超限→${u.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${a(l)}">🔁 ${a(l)}: ${v}${a(c)}</span>`});if(i.length===0&&r.length===0)return"";let o=r.slice(-12).reverse().map(l=>{let v=bt(l.status),u=l.transitionEdgeKind?`边:${l.transitionEdgeKind}`:"",c=l.verdict?`结论:${l.verdict}`:"",m=l.nextStepId?`→ ${l.nextStepId}`:"",f=l.loopIteration>0?`循环#${l.loopIteration}`:`第${l.globalAttempt}次`,g=l.error||l.summary||"",R=l.endedAtUtc?_e(Math.max(0,(new Date(l.endedAtUtc).getTime()-new Date(l.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${v.cls}">${v.icon} ${a(l.stepId)}</span>
        <span class="tag">${a(l.stepKind)}</span>
        <span class="tag">${a(f)}</span>
        ${u?`<span class="tag tag-plan">${a(u)}</span>`:""}
        ${c?`<span class="tag">${a(c)}</span>`:""}
        ${m?`<span class="tag">${a(m)}</span>`:""}
        <span class="text-faint wf-exec-dur">${a(R)}</span>
        ${g?`<div class="wf-exec-note">${a(g)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${i.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${o?`<div class="wf-exec-list">${o}</div>`:""}
    </div>
  `}function Ft(e,t,n,s,r){let i=document.getElementById("detailSlotWorkflowApproval"),o=document.getElementById("detailSlotWorkflow");if(!o)return;let l=e.detail.task;if(!(l.executionMode==="Workflow"||!!(l.workflowId||l.workflowRunId))){wn(),i&&(i.innerHTML=""),o.innerHTML="",delete o.dataset.wfSig;return}let u=l.workflowRunId||"",c=u?Z.workflowRunCache.get(u):void 0,m=u?Z.workflowAnalyticsCache.get(u):void 0,f=u?Z.workflowAnalyticsError.get(u):void 0,g=Array.isArray(c?.executions)?c.executions:[],R=l.workflowId?Z.workflowPreviewCache.get(l.workflowId):void 0,F=c?.graphPreview||R?.preview||null,T=l.status==="Waiting"&&l.waitKind==="WorkflowApproval",P=u?Qt(u,c):"",$=(P?Z.workflowApprovalCache.get(P):void 0)||c?.pendingApproval||null,D=P?Z.workflowApprovalError.get(P):void 0,I=c?.maxTotalSteps||F?.maxTotalSteps||50,B=Math.max(1,c?.run?.graphVersion??1),C=c?.run?.spliceCount??c?.run?.spliceHistory?.length??0,h=Array.isArray(e.detail.workspaceFiles)?e.detail.workspaceFiles:[],W=Array.isArray(e.detail.attachments)?e.detail.attachments:[],O=wt(l.id,"workflow",!1),K=JSON.stringify({taskId:l.id,status:l.status,waitKind:l.waitKind,waitReason:l.waitReason,workflowId:l.workflowId,runId:u,runStatus:c?.run?.status,currentStepId:c?.run?.currentStepId,currentExecutionId:c?.run?.currentExecutionId,currentRound:c?.run?.currentRound,graphVersion:B,spliceCount:C,budgetExceeded:c?.run?.budgetExceededTriggered,activeBranches:c?.run?.activeParallelBranches?.map(M=>`${M.branchId}:${M.status}:${M.sessionId||""}`),totalSteps:c?.run?.totalStepsExecuted,maxSteps:I,execLen:g.length,lastExec:g[g.length-1]?.status,lastExecUpdated:g[g.length-1]?.endedAtUtc,previewNodeCount:F?.nodes?.length??0,hasLivePreview:!!c?.graphPreview?.nodes?.length,approvalStep:$?.stepId,approvalNonce:$?.approvalNonce||"",approvalArtifacts:$?.artifactPaths||[],requireNoteOnReject:!!$?.requireNoteOnReject,approvalErr:D,wsFileSig:h.map(M=>`${M.relativePath}:${M.updatedAtUtc}`).join("|"),attCount:W.length,analyticsRounds:m?.rounds?.length??-1,analyticsTokens:m?`${m.totalInputTokens}:${m.totalOutputTokens}:${m.totalCachedTokens}:${m.totalEstimatedCostUsd}`:"",analyticsErr:f||"",viewMode:Z.detailWfViewMode,wfFoldOpen:O});if(o.dataset.wfSig===K)return;let Q=document.getElementById("wfApprovalNote");Q&&u&&Z.workflowApprovalDraftByRun.set(u,Q.value),wn(),o.dataset.wfSig=K;let S="",E=[],k=$?.storageDirPath||e.detail.storageDirPath||null;if(T&&u){let M=$?.approvalNonce||"",x=$?.prompt||l.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",_=Z.workflowApprovalDraftByRun.get(u)||"";E=Ir(e,$,g);let X=Br(E,k);S=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${a($?.stepId||c?.run?.currentStepId||"approval")}</span>
            ${$?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${a(x)}</div>
        ${X}
        <textarea id="wfApprovalNote" rows="2" placeholder="${$?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${a(_)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <span class="text-faint" style="font-size:11px;">
            ${M?"审批凭证已就绪，点击批准或驳回将立即驱动工作流推进。":D?`获取审批凭证失败：${a(D)}`:"正在通过安全通道获取审批凭证 (approvalNonce)…"}
          </span>
          <div class="action-bar">
            ${M?"":'<button type="button" class="btn btn-sm" id="actWfRefreshApproval">刷新审批凭证</button>'}
            <button type="button" class="btn btn-danger btn-sm" id="actWfReject" ${M?"":"disabled"}>✕ 驳回</button>
            <button type="button" class="btn btn-success btn-sm" id="actWfApprove" ${M?"":"disabled"}>✓ 批准并继续</button>
          </div>
        </div>
      </div>
    `}let H=c?.run?.totalStepsExecuted??0,b=c?.run?.status||(l.workflowRunId?"加载中…":"待启动"),N=c?.run?.currentRound??(m?.rounds?.length||0),d=!!F?.nodes?.length,p=d&&Z.detailWfViewMode==="graph",w=c?.run?C>0?`<span class="tag tag-splice mono" title="运行期已发生 ${C} 次热插桩">⚡ v${B} · ${C} Splice</span>`:`<span class="tag mono" title="编译图版本">v${B}</span>`:"",U=u?ss(m,{loading:!m&&!f,error:f,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:c?.run?.budgetExceededTriggered}):"";i&&(i.innerHTML=S),o.innerHTML=`
    ${i?"":S}
    <details class="section detail-fold wf-panel-section" id="detailWfFold" ${O?"open":""}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">⚙️ 工作流执行进度与拓扑</span>
        <span class="detail-fold-meta">
          <code>${a(l.workflowId||"Workflow")}</code>
          ${w}
          · 状态 <strong>${a(b)}</strong>
          · 步数 ${H}/${I}
          ${N>0?` · R${N}`:""}
          ${c?.run?.currentStepId?` · 当前 <code>${a(c.run.currentStepId)}</code>`:""}
        </span>
      </summary>
      <div class="detail-fold-body">
        ${d?`<div class="action-bar" style="justify-content:flex-end;margin-bottom:6px;"><button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${p?"切换精简条":"切换图视图"}</button></div>`:""}
        ${p?'<div id="detailWfGraphHost"></div>':Cr(l,c,F)}
        ${Lr(c)}
        ${Pr(c)}
        ${Ar(c,F)}
        ${U}
      </div>
    </details>
  `;let V=()=>{if(!p||!F)return;let M=document.getElementById("detailWfFold");if(M&&!M.open)return;let x=document.getElementById("detailWfGraphHost");!x||Z.detailRuntimeCanvas||(Z.detailRuntimeCanvas=Sn(x,{mode:"runtime",direction:"LR",readOnly:!0}),Z.detailRuntimeCanvas.render(on(F),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:c?.run,executions:g,currentPrompt:c?.currentPrompt,isApprovalWait:T,onOpenArtifact:_=>{n.onOpenDocument({taskId:l.id,taskTitle:l.title,relativePath:_,mode:"preview"})}}}))},y=document.getElementById("detailWfFold");if(y&&y.addEventListener("toggle",()=>{vt(l.id,"workflow",y.open),y.open&&V()}),document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{Z.detailWfViewMode=Z.detailWfViewMode==="graph"?"strip":"graph",delete o.dataset.wfSig,Ft(e,t,n,s,r)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{u&&(Z.workflowAnalyticsLastFetchAt.delete(u),Z.workflowAnalyticsError.delete(u),t.getWorkflowAnalytics({runId:u,includeRounds:!0}).then(M=>{Z.workflowAnalyticsCache.set(u,M),Z.workflowAnalyticsLastFetchAt.set(u,Date.now()),Z.mountedTaskId===l.id&&(delete o.dataset.wfSig,Ft(e,t,n,s,r))}).catch(M=>{Z.workflowAnalyticsError.set(u,M.message),Z.mountedTaskId===l.id&&(delete o.dataset.wfSig,Ft(e,t,n,s,r))}))}),V(),o.querySelectorAll("[data-focus-splice-step]").forEach(M=>{M.onclick=()=>{let x=M.dataset.focusSpliceStep;x&&(y&&!y.open&&(y.open=!0,vt(l.id,"workflow",!0)),Z.detailWfViewMode!=="graph"&&d&&(Z.detailWfViewMode="graph",delete o.dataset.wfSig,Ft(e,t,n,s,r)),V(),Z.detailRuntimeCanvas?.centerOnNodes([x]))}}),T&&u){let M=i||o,x=z=>{if(z.attachment){Gt(z.attachment,t);return}if(z.fileInfo){let J=z.fileInfo;t.getTaskFileUrl(l.id,J.relativePath,J.mimeType).then(ae=>{let G={id:J.attachmentId||`file:${l.id}:${J.relativePath}`,taskId:l.id,ownerKind:"Task",fileName:J.fileName,mimeType:J.mimeType,sizeBytes:J.sizeBytes,isImage:!0,storagePath:J.storagePath,relativePath:J.relativePath,createdAtUtc:J.updatedAtUtc,downloadUrl:ae};Gt(G,t,ae)}).catch(ae=>A(`打开图片预览失败：${ae.message}`))}};M.querySelectorAll("img[data-approval-lazy-img]").forEach(z=>{let J=Number(z.dataset.approvalLazyImg),ae=E[J];if(ae)if(ae.attachment){let G=t.getCachedAttachmentPreviewUrl(ae.attachment);G?z.src=G:t.getAttachmentPreviewUrl(ae.attachment).then(ie=>{z.src=ie}).catch(()=>{})}else ae.fileInfo&&t.getTaskFileUrl(l.id,ae.fileInfo.relativePath,ae.fileInfo.mimeType).then(G=>{z.src=G}).catch(()=>{})}),M.querySelectorAll("[data-approval-open-img]").forEach(z=>{z.onclick=J=>{J.preventDefault();let ae=Number(z.dataset.approvalOpenImg),G=E[ae];G&&x(G)}}),M.querySelectorAll("[data-approval-open-mat]").forEach(z=>{z.onclick=J=>{J.preventDefault();let ae=Number(z.dataset.approvalOpenMat),G=E[ae];if(G){if(G.isImage&&(G.fileInfo||G.attachment)){x(G);return}if(G.relativePath&&G.isText){n.onOpenDocument({taskId:l.id,taskTitle:l.title,relativePath:G.relativePath,mode:"preview",readOnly:!0});return}if(G.fileInfo){t.downloadTaskFile(l.id,G.fileInfo.relativePath,G.fileInfo.fileName).catch(ie=>A(`下载失败：${ie.message}`));return}if(G.attachment){t.downloadAttachment(G.attachment).catch(ie=>A(`下载失败：${ie.message}`));return}G.rawPath&&Oe(G.rawPath,"已复制材料路径")}}}),M.querySelectorAll("[data-approval-dl-mat]").forEach(z=>{z.onclick=()=>{let J=Number(z.dataset.approvalDlMat),ae=E[J];ae&&(ae.fileInfo?t.downloadTaskFile(l.id,ae.fileInfo.relativePath,ae.fileInfo.fileName).catch(G=>A(`下载失败：${G.message}`)):ae.attachment&&t.downloadAttachment(ae.attachment).catch(G=>A(`下载失败：${G.message}`)))}}),M.querySelectorAll("[data-approval-copy-mat]").forEach(z=>{z.onclick=()=>{let J=Number(z.dataset.approvalCopyMat),ae=E[J];ae?.rawPath&&Oe(ae.rawPath,"已复制送审材料路径")}});let _=M.querySelector("#actWfApprovalOpenFolder");_&&(_.onclick=()=>{t.openTaskStorageFolder(l.id).then(z=>A(z.message||`已打开工单 #${l.id} 文件空间`)).catch(z=>A(`打开文件空间失败：${z.message}`))});let X=M.querySelector("#actWfApprovalCopyFolder");X&&k&&(X.onclick=()=>Oe(k,"已复制文件空间路径"));let se=document.getElementById("wfApprovalNote");se&&(se.oninput=()=>{Z.workflowApprovalDraftByRun.set(u,se.value)});let j=()=>{kn(u);let z=Qt(u,Z.workflowRunCache.get(u));t.getWorkflowApproval(u).then(J=>{Z.workflowApprovalCache.set(z,J),Z.workflowApprovalError.delete(z);try{Ft(e,t,n,s,r)}catch(ae){A(`刷新工作流视图失败：${ae.message}`)}}).catch(J=>{Z.workflowApprovalError.set(z,J.message);try{Ft(e,t,n,s,r)}catch{}})},te=document.getElementById("actWfRefreshApproval");te&&(te.onclick=j);let Y=async z=>{let J=document.getElementById("actWfApprove"),ae=document.getElementById("actWfReject");try{let G=Z.workflowRunCache.get(u),ie=Qt(u,G),ee=Z.workflowApprovalCache.get(ie)||G?.pendingApproval,ue=ee?.approvalNonce;if(!ue){A("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let re=document.getElementById("wfApprovalNote"),de=re?.value.trim()||void 0;if(!z&&ee?.requireNoteOnReject&&!de){A("该审批步骤要求驳回时必须填写原因说明"),re?.focus();return}J&&(J.disabled=!0),ae&&(ae.disabled=!0),await t.resolveWorkflowApproval(u,{approved:z,approvalNonce:ue,note:de,expectedTaskRevision:l.revision}),Z.workflowApprovalDraftByRun.delete(u),kn(u),Z.workflowRunLastFetchAt.delete(u),A(z?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(G){await ht(G,{actionLabel:`工作流审批（工单 #${l.id}）`,onRefresh:()=>n.onRefresh()})||A(`工作流审批操作失败：${G.message}`),kn(u),Z.workflowRunLastFetchAt.delete(u),j(),J&&(J.disabled=!1),ae&&(ae.disabled=!1)}},oe=document.getElementById("actWfApprove");oe&&(oe.onclick=()=>{Y(!0)});let pe=document.getElementById("actWfReject");pe&&(pe.onclick=()=>{Y(!1)})}}async function lo(e,t,n){let s=e.detail.task;if(!(s.executionMode==="Workflow"||!!(s.workflowId||s.workflowRunId)))return;let i=[];if(s.workflowId&&!Z.workflowPreviewCache.has(s.workflowId)){let l=`preview:${s.workflowId}`;Z.workflowFetchInFlight.has(l)||(Z.workflowFetchInFlight.add(l),i.push(t.validateWorkflow(s.workflowId).then(v=>(Z.workflowPreviewCache.set(s.workflowId,v),!0)).catch(()=>!1).finally(()=>{Z.workflowFetchInFlight.delete(l)})))}let o=!1;if(s.workflowRunId){let l=s.workflowRunId,v=Z.workflowRunCache.get(l),u=Z.workflowRunLastFetchAt.get(l)||0,c=["Done","Cancelled"].includes(s.status);if(!v||!c&&Date.now()-u>3e3){let T=`run:${l}`;Z.workflowFetchInFlight.has(T)||(Z.workflowFetchInFlight.add(T),Z.workflowRunLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowRun(l).then(P=>{if(!P?.run)return!1;if(Z.workflowRunCache.set(l,P),P.run.status!=="WaitingApproval"&&!P.run.waitingApproval)kn(l);else if(P.pendingApproval?.approvalNonce){let L=Qt(l,P);Z.workflowApprovalCache.set(L,P.pendingApproval),Z.workflowApprovalError.delete(L)}return o=!0,!0}).catch(()=>!1).finally(()=>{Z.workflowFetchInFlight.delete(T)})))}let f=Z.workflowAnalyticsCache.get(l),g=Z.workflowAnalyticsLastFetchAt.get(l)||0;if(!f||!c&&Date.now()-g>5e3){let T=`analytics:${l}`;Z.workflowFetchInFlight.has(T)||(Z.workflowFetchInFlight.add(T),Z.workflowAnalyticsLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowAnalytics({runId:l,includeRounds:!0}).then(P=>(Z.workflowAnalyticsCache.set(l,P),Z.workflowAnalyticsError.delete(l),!0)).catch(P=>(Z.workflowAnalyticsError.set(l,P.message),!0)).finally(()=>{Z.workflowFetchInFlight.delete(T)})))}if(s.status==="Waiting"&&s.waitKind==="WorkflowApproval"){let T=Z.workflowRunCache.get(l),P=Qt(l,T),L=!!(T?.pendingApproval?.approvalNonce||Z.workflowApprovalCache.get(P)?.approvalNonce),$=`approval:${P}`;!L&&!Z.workflowFetchInFlight.has($)&&(Z.workflowFetchInFlight.add($),i.push(t.getWorkflowApproval(l).then(D=>{let I=Qt(l,Z.workflowRunCache.get(l));return Z.workflowApprovalCache.set(I,D),Z.workflowApprovalError.delete(I),!0}).catch(D=>{let I=Qt(l,Z.workflowRunCache.get(l));return Z.workflowApprovalError.set(I,D.message),!0}).finally(()=>{Z.workflowFetchInFlight.delete($)})))}else kn(l)}if(i.length!==0)try{let l=await Promise.all(i);if(Z.mountedTaskId!==s.id)return;l.some(Boolean)&&n(o)}catch(l){A(`同步工作流详情失败：${l.message}`)}}function ls(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,r=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:r++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:r,failedCount:s,completionPercent:o}}function ds(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=s?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&o.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&o.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&o.push(`已撤销 ${e.cancelledCount}`);let l=o.join(" · "),v=r?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",u=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${a(l)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(u)} (${n}%)</span>
        ${v}
      </span>
    `;if(t==="detail"){let c=[`已完成 <strong>${e.completedCount}</strong> / 有效 <strong>${e.effectiveTotalCount}</strong>`];return e.activeCount>0&&c.push(`进行中/待办 ${e.activeCount}`),e.failedCount>0&&c.push(`<span class="subtask-progress-fail">需介入 ${e.failedCount}</span>`),e.cancelledCount>0&&c.push(`已撤销 ${e.cancelledCount}`),`
      <div class="subtask-progress-box subtask-progress-detail" title="${a(l)}">
        <div class="subtask-progress-head">
          <span>${c.join(" · ")}</span>
          <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${i}" style="width:${n}%;"></div>
        </div>
      </div>
    `}return`
    <div class="subtask-progress-box" title="${a(l)}">
      <div class="subtask-progress-head">
        <span>子单 ${a(u)} ${v}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function co(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function uo(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function po(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function mo(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=s/n*100,i=1/n*100,l=t.find(u=>u.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let u=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),c=Math.min(.95,Math.max(.08,u/l));return{pct:Math.min(97,Math.max(5,Math.round(r+i*c))),basePct:r,spanPct:i,currentStepEstMs:l}}let v=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(v/n*100))),basePct:r,spanPct:i,currentStepEstMs:l}}function On(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return _e(Math.max(0,(s-n)/1e3))}function Rr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",r=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${ze(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${ze(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(r)}${a(i)}</span>`}).join("")}
    </div>
  `}function cs(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),r=Math.min(s,Math.max(1,e.stageIndex||1)),i=Array.from({length:s},(c,m)=>`<span class="merge-stage-seg ${m+1<r?"is-done":m+1===r?"is-active":""}"></span>`).join(""),o=On(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ze(e.estimatedRemainingMs)}`:"",v=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${a(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",u=n&&n.status==="Running"?Nn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${a(e.stageLabel)}</strong> (${r}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(l)}">${a(o)}${a(l)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${v}
      </div>
      ${u}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${ze(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function Nn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=po(e);if(e.status==="Running"){let i=mo(e),o=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),v=o>0?`${l}/${o}`:"执行中",c=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,m=e.startedAtUtc||"",f=e.estimatedTotalMs||0,g=On(m),R=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ze(e.estimatedRemainingMs)}`:"",F=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${r} ${v}
当前命令：${e.currentStepCommand||c}`)}">
        <div class="test-progress-head">
          <span>${a(r)} · <strong>${a(c)}</strong> (${a(v)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(m)}"
            data-live-est-ms="${f>0?f:""}">${a(g)}${a(R)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${F}"
            style="width:${i.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||m)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Rr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${ze(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
      <div class="test-progress-box is-queued" title="${a(`${r}排队 ${i}`)}">
        <div class="test-progress-head">
          <span>⏳ ${a(r)}排队 <strong>${a(i)}</strong></span>
          <span class="test-progress-meta">${a(o)}</span>
        </div>
      </div>
    `}if(e.status==="Succeeded"){let i=e.reusableForMerge?" · 合并可复用":"",o=On(e.startedAtUtc,e.completedAtUtc);return`
      <div class="test-progress-box is-pass" title="${a(e.summary||"托管测试已通过")}">
        <div class="test-progress-head">
          <span>✓ ${a(r)}通过${a(i)}</span>
          <span class="test-progress-meta">${o?a(o):""}</span>
        </div>
      </div>
    `}return e.status==="Failed"?`
      <div class="test-progress-box is-fail" title="${a(e.errorMessage||e.summary||"托管测试失败")}">
        <div class="test-progress-head">
          <span>✕ ${a(r)}失败</span>
          <span class="test-progress-meta">${a(e.verifyPreset)}</span>
        </div>
        ${e.errorMessage?`<div class="test-progress-cmd">${a(e.errorMessage)}</div>`:""}
      </div>
    `:""}function fo(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(l,v)=>`<span class="merge-stage-seg ${v+1<s?"is-done":v+1===s?"is-active":""}"></span>`).join(""),i=On(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${ze(e.estimatedRemainingMs)}`:"";return`
      <div class="section">
        <div class="section-head">
          <h3>🔀 实时合并进度（阶段 ${s}/${n}）</h3>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(o)}">${a(i)}${a(o)}</span>
        </div>
        <div class="test-progress-box test-progress-detail is-merge-active">
          <div class="test-progress-head">
            <strong>${a(e.stageLabel)}</strong>
            ${e.reusedVerifiedRunId?`<span style="color:var(--ok);">⚡ 复用测试 ${a(e.reusedVerifiedRunId)}</span>`:""}
          </div>
          <div class="merge-stage-segs">${r}</div>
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
  `}function go(e){if(!e)return"";let t=po(e),n=mo(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=On(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",v=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,u=v?`
      <div class="test-step-list">
        ${v.map(m=>{let f=m.status==="Succeeded"?"is-pass":m.status==="Running"?"is-run":m.status==="Failed"?"is-fail":"is-pending",g=m.status==="Succeeded"?"✓":m.status==="Running"?"⟳":m.status==="Failed"?"✕":"○",R="";if(m.actualDurationMs)R=`${(m.actualDurationMs/1e3).toFixed(1)}s${m.exitCode!==null&&m.exitCode!==void 0&&m.exitCode!==0?` · exit=${m.exitCode}`:""}`;else if(m.status==="Running"){let F=m.estimatedDurationMs?` / 预计 ~${ze(m.estimatedDurationMs)}`:"";R=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(F)}">进行中${a(F)}</span>`}else m.estimatedDurationMs?R=`预计 ~${ze(m.estimatedDurationMs)}`:R=m.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${f}" title="${a(m.command)}">
              <span>${g} [${m.index}] <strong>${a(m.shortLabel)}</strong> <span class="text-faint mono">${a(m.command)}</span></span>
              <span class="test-progress-meta">${R}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((m,f)=>`
            <div class="test-step-item ${m.succeeded?"is-pass":"is-fail"}">
              <span>${m.succeeded?"✓":"✕"} [${f+1}] ${a(m.command)}</span>
              <span class="test-progress-meta">exit=${m.exitCode} · ${(m.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",c=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${ze(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${ze(e.estimatedRemainingMs)}`:"";return`
    <div class="section">
      <div class="section-head">
        <h3>${a(t)}进度（${a(o)}）</h3>
        <span class="test-progress-meta" ${e.status==="Running"&&e.startedAtUtc?`data-live-since="${a(e.startedAtUtc)}" data-live-est-ms="${e.estimatedTotalMs||""}"`:""}>${a(e.runId)}${i?` · ${a(i)}`:""}${a(c)}</span>
      </div>
      <div class="test-progress-box test-progress-detail">
        <div class="test-progress-head">
          <span>预设：<strong>${a(e.verifyPreset)}</strong>${e.filter?` · Filter：<code>${a(e.filter)}</code>`:""}${s>0?` · 步骤 ${r}/${s}`:""}</span>
          <strong class="test-progress-meta">${n.pct}%</strong>
        </div>
        <div class="subtask-progress-track subtask-progress-track-lg">
          <div class="${l}" style="width:${n.pct}%;"></div>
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
  `}function ho(e,t,n,s){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:r,sessionOpenHint:i}=e,o=r.task,l=document.getElementById("detailBody"),v=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",u=o.status==="Waiting"&&o.waitKind==="HumanAction",c=o.status==="Waiting"&&o.waitKind==="UserPaused",m=document.getElementById("detailId");m.textContent=`#${o.id}`,m.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"||v||u?"task-key-warn":""}`,m.onclick=()=>Oe(`#${o.id}`,"已复制工单编号");let f=document.getElementById("detailRevision");if(f){let $=o.revision??1;f.textContent=`r${$}`,f.title=`工单乐观并发修订号 r${$}`}let g=document.getElementById("detailStatus");g.textContent=Zn(o.status,o.waitKind),g.className=`status-badge st-${c?"UserPaused":u?"HumanAction":o.status}`,document.getElementById("detailTitle").textContent=o.title;let R=Z.mountedTaskId===o.id&&!!l.querySelector("#detailSlotTop");if(!R){wn(),Z.lastRenderedHumanSlotKey="",Z.mountedTaskId=o.id,l.innerHTML=`
      <div id="detailSlotTop" class="stack-sm"></div>
      <div id="detailSlotHuman" class="stack-sm"></div>
      <div id="detailSlotWorkflowApproval" class="stack-sm"></div>
      <div id="detailSlotPendingGov" class="stack-sm"></div>
      <div id="detailSlotInfo" class="stack-sm"></div>
      <div id="detailSlotSubtasks" class="stack-sm"></div>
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
      <div class="detail-tech-divider">工程详情与诊断信息（按需展开）</div>
      <div id="detailSlotWorkflow" class="stack-sm"></div>
      <details id="detailSteeringSection" class="section detail-fold">
        <summary class="detail-fold-summary">
          <span class="detail-fold-title" id="detailSteeringHeading">🧭 补充指令（下一步生效）</span>
          <span id="detailSteeringMeta" class="detail-fold-meta"></span>
        </summary>
        <div class="detail-fold-body">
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
      </details>
      <div id="detailSlotGovernance" class="stack-sm"></div>
      <div id="detailSlotTechMeta" class="stack-sm"></div>
      <div id="detailSlotCheckpoints" class="stack-sm"></div>
      <details id="detailCommitsFold" class="section detail-fold">
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🔍 Git 提交与改动检查</span>
          <span class="detail-fold-meta">点击展开按需读取分支提交与 DiffStat</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:6px;">
            <button type="button" class="btn btn-sm" id="actInspectCommits">🔍 检查提交情况</button>
          </div>
          <div id="commitInspectArea" class="text-muted">点击按钮读取分支提交记录、领先/落后主干数、未提交改动与文件统计。</div>
        </div>
      </details>
      <div id="detailSlotRelations" class="stack-sm"></div>
      <div id="detailSlotEvents"></div>
      <div id="detailSlotCancel"></div>
    `;let $=Z.commitInspectCache.get(o.id);if($){let I=document.getElementById("commitInspectArea");if(I)try{I.innerHTML=Os($)}catch{Z.commitInspectCache.delete(o.id)}}let D=document.getElementById("detailCommitsFold");D&&(D.open=wt(o.id,"commits",!!$),D.addEventListener("toggle",()=>{Z.mountedTaskId!==null&&vt(Z.mountedTaskId,"commits",D.open)}));try{Dr(o.id,t,n)}catch(I){throw Z.mountedTaskId=null,I}}let F=l.scrollTop,T=document.getElementById("detailMsgList"),P=T.scrollTop;try{Us(e,t,n,s,i)}catch($){throw R||(Z.mountedTaskId=null),$}l.scrollTop=F,T.scrollTop=P,document.getElementById("detailDrawer").classList.contains("hidden")&&Re("detailDrawer")}function Us(e,t,n,s,r){let{detail:i,liveSessionState:o,waiterConnected:l,collabWaiterConnected:v,mergeWaiterConnected:u,pendingMergeRetry:c,isStaleSession:m,sessionActivity:f}=e,g=i.task,R=Array.isArray(i.subtasks)?i.subtasks:[],F=Array.isArray(i.prerequisites)?i.prerequisites:[],T=Array.isArray(i.dependents)?i.dependents:[],P=Array.isArray(i.events)?i.events:[],L=Array.isArray(i.messages)?i.messages:[],$=Array.isArray(i.tags)?i.tags:[],D=Array.isArray(i.stageSpans)?i.stageSpans:[],I=Array.isArray(i.attachments)?i.attachments:[],B=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],C=Array.isArray(s.schedules)?s.schedules:[],h=g.executionMode==="Manual",W=g.status==="Waiting"&&g.waitKind==="HumanAction",O=g.executionMode==="Workflow"||!!(g.workflowId||g.workflowRunId),K=g.status==="Waiting"&&g.waitKind==="WorkflowApproval",Q=g.status==="Waiting"&&g.waitKind==="UserPaused",S=g.workflowRunId?Z.workflowRunCache.get(g.workflowRunId):void 0,E=Array.isArray(S?.executions)?S.executions:[],H=(E.find(le=>le.stepId===S?.run?.currentStepId)||E[E.length-1])?.stepKind,b=O&&(S?.run?.status==="WaitingVerify"||f?.kind==="WaitingTest"||H==="Verify"),N=O&&(K||b||S?.run?.status==="WaitingApproval"||H==="Deliver"||H==="Approval"||g.status==="Running"&&!g.sessionId),d=N||Q?void 0:o,p=N||Q||h?!1:m,w=(N||Q||h)&&f&&(f.kind==="SuspectedStale"||f.kind==="SessionNotFound")?void 0:f,U=[];if(["Done","Cancelled"].includes(g.status)||U.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),g.status==="Draft"&&U.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),g.status==="Queued"&&!h){let le=F.filter(Ht=>Ht.status!=="Done"&&Ht.status!=="Cancelled"),Ye=le.length>0,Ut=!!s.hibernateActive,St=Ut?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":Ye?`前置依赖 ${le.map(Ht=>`#${Ht.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";U.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Ye||Ut?"disabled":""} title="${a(St)}">▶ 立即开始执行</button>`)}g.status==="Waiting"&&!K&&!Q&&!W&&U.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!O&&!h&&g.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(g.status)&&U.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!O&&!h&&g.status==="PlanReady"&&U.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!O&&!h&&g.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(g.status)&&U.push(`<button type="button" class="btn btn-sm" id="actMerge">${g.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!O&&!h&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(g.status)&&U.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let V=!N&&!h&&g.executionMode!=="ExternalSession"&&["Running","Planning"].includes(g.status)&&!g.sessionId,y=d==="NotFound";if(!N&&!h&&g.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(g.status)&&(p||V||y)&&U.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),g.status==="Failed"||g.status==="Cancelled")if(O&&g.workflowRunId){let le=Z.workflowRetryModeByTask.get(g.id)||"ResumeFailedStep";U.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${le==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${le==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else U.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');O&&!["Done","Cancelled"].includes(g.status)&&U.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),U.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),U.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let x=R.length>0;g.isArchived?(U.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),x&&U.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${R.length})</button>`)):(U.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),x&&U.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${R.length})</button>`));let _=[];g.isArchived&&_.push(`<div class="banner banner-warn">📦 该工单已于 ${De(g.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);let X=g.status==="Failed"||g.lastError?Xn(g.lastError,P):null;g.status==="Failed"&&X?.isTransientNetwork?_.push(`<div class="banner banner-warn">🌐 <strong>${a(X.label)}（区别于代码冲突/验证失败）</strong>：${a(X.hint)}</div>`):g.lastError&&_.push(`<div class="banner banner-err">⚠ <strong>${X?a(X.label):"最近异常"}</strong>：${a(g.lastError)}</div>`),c&&_.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let se=C.filter(le=>le.hasOverlapWarning&&le.lastTaskId===g.id);for(let le of se)_.push(`<div class="banner banner-err">⚠ ${a(le.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${le.name}」创建新工单。`)}</div>`);V?_.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):y?_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):p&&_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),i.unreadMessageCount>0&&!v&&_.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let j=s.activeMerge&&s.activeMerge.taskId===g.id?s.activeMerge:null,te=g.status==="MergeQueued"||j?fo(j,s.mergeQueueEntry):"",Y=go(e.latestTestRun);document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${U.join("")}</div>
    ${_.join("")}
    ${te}
    ${Y}
  `,os(e,t,n,s,r),Ft(e,t,n,s,r),Fn(e,t,n),Yt(e,t,n);let oe=$.length?$.map(le=>`<span class="tag tag-custom" style="border-color:${a(le.color)};color:${a(le.color)};">${a(le.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',pe=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${a(nt[i.parentTask.status]||i.parentTask.status)}] ${a(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',z=g.status==="Waiting"?Q?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${a(g.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:K?`
            <div class="kv-k">审批等待</div>
            <div>
              <strong>工作流人工审批关卡</strong>（<code>${a(g.waitReason||"WorkflowApproval")}</code>）
            </div>
          `:W?`
              <div class="kv-k">人工参与</div>
              <div>
                <strong>👤 等待人工处理并确认完成</strong>（不占 AI 并发槽，AI 禁止自动完单）
              </div>
            `:`
            <div class="kv-k">协作等待</div>
            <div>
              目标：${g.waitingForTaskIds?.length?g.waitingForTaskIds.map(le=>`#${le}`).join(", "):"等待信箱消息"}（${a(g.waitMode||"All")}）<br/>
              倒计时：<strong>${a(ns(g.waitTimeoutAtUtc))}</strong>（监听：${v?"在线":"离线"}）
              ${g.waitReason?`<br/>原因：${a(g.waitReason)}`:""}
            </div>
          `:"",J=g.scheduledTaskId?C.find(le=>le.id===g.scheduledTaskId):null,ae=g.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${a(J?`${J.name} (#${J.id})`:`定时任务 #${g.scheduledTaskId}`)}</span>
        ${g.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${a(g.scheduledIssueKey)}</span>`:""}
        ${Ya(J)}
      </div>
    `:"",G=g.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${u?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",ie=Array.from(new Set([...g.sessionIds||[],...g.sessionId?[g.sessionId]:[]].filter(Boolean))),ee=ie.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${ie.length} 个会话（归档时将一并归档）：${ie.map(le=>`<code>${a(le)}</code>`).join("、")}</div>`:"",ue=Ja(D),re=i.storageDirPath||"",de=["Done","Cancelled"].includes(g.status),ke=!de&&!g.isArchived,we=g.walkthroughDocPath?B.find(le=>le.relativePath.toLowerCase()===g.walkthroughDocPath.toLowerCase()):B.find(le=>le.role==="walkthrough"),he=g.planDocPath?B.find(le=>le.relativePath.toLowerCase()===g.planDocPath.toLowerCase()):B.find(le=>le.role==="plan"),xe=i.governance,Ie=R.some(le=>le.status!=="Cancelled"),He=xe?.parentAuditRoundCount??0,Ke=xe?.latestParentAuditVerdict==="Passed"&&!xe?.parentAuditStale,Pe=xe?.latestParentAuditReportPath||null,$e=Ie&&!!(xe?.requireParentAuditRound||He>0)?`
      <div class="section">
        <div class="wt-banner-card ${Ke?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ke?`✅ 父单独立审计已达成共识（第 ${He} 轮）`:He>0?xe?.parentAuditStale?`⚠️ 第 ${He} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${He} 轮独立审计未达成共识（${a(xe?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${xe?.latestParentAuditorId?`最新审查：${a(xe.latestParentAuditorId)}${Pe?` · ${a(Pe)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${Pe?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!de&&!g.isArchived&&!Ke?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Ae=g.requireWalkthrough||we?`
      <div class="section">
        <div class="wt-banner-card ${we?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${we?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${we?`${a(we.relativePath)} · ${(we.sizeBytes/1024).toFixed(1)} KB · 更新于 ${a(De(we.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${we?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${ke?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${we?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",q=B.filter(le=>!le.isImage),ne=q.length>0?`
      <div class="ws-file-list">
        ${q.map(le=>{let Ye=le.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':le.role==="plan"?'<span class="tag tag-warn">方案</span>':le.isMarkdown?'<span class="tag">MD</span>':le.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Ut=le.sizeBytes<1024?`${le.sizeBytes} B`:`${(le.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(le.relativePath)}" data-ws-istext="${le.isText?"1":"0"}" title="${a(le.storagePath)}">
                ${Ye}
                <span class="ws-file-path">${a(le.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Ut}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${le.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(le.relativePath)}">📖 阅读</button>`:""}
                ${le.isText&&ke?`<button type="button" class="btn btn-xs" data-ws-edit="${a(le.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(le.relativePath)}" title="下载">⬇</button>
                ${ke?`<button type="button" class="btn btn-xs" data-ws-delete="${a(le.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",ve=I.filter(le=>le.isImage),ge=B.filter(le=>le.isImage&&!ve.some(Ye=>Ye.id===le.attachmentId)),Le=I.filter(le=>!le.isImage&&!B.some(Ye=>Ye.attachmentId===le.id)),je=[...ve,...Le],at=je.length>0?As(je,t,{canDelete:ke}):"",en=ge.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${ge.map(le=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(le.relativePath)}" title="${a(le.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${a(le.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(le.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(le.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(le.relativePath)}">⬇</button>
              ${ke?`<button type="button" class="btn btn-xs" data-ws-delete="${a(le.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",pt=Math.max(B.length,I.length),Gn=pt===0?`<div class="text-muted" style="font-size:12px;">${ke?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",ye=g.contextRefs||[],me=g.excludedScopes||[],Se=g.changedFiles||[],Me=i.parentContext,Be=!!Me?.sharedContextDocRelativePath||ye.length>0||me.length>0,Qe=wt(g.id,"context_pack",!1),qe=[];Me?.sharedContextDocRelativePath&&qe.push(`父单 #${Me.parentTaskId} 底稿`),ye.length>0&&qe.push(`锚点 ${ye.length}`),me.length>0&&qe.push(`排除 ${me.length}`);let be=Be?`
      <details class="section detail-fold" id="detailContextFold" ${Qe?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🧩 上下文复用包</span>
          <span class="detail-fold-meta">${a(qe.join(" · "))}</span>
        </summary>
        <div class="detail-fold-body">
          ${Me?.sharedContextDocRelativePath?`<div style="margin-bottom:6px;"><button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 阅读父单底稿（#${Me.parentTaskId}/${a(Me.sharedContextDocRelativePath)}）</button></div>`:""}
          <div class="kv">
            ${Me?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${Me.parentTaskId} / ${a(Me.sharedContextDocRelativePath)}${Me.sharedContextTotalBytes?` <span class="text-muted">（${(Me.sharedContextTotalBytes/1024).toFixed(1)} KB${Me.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
            ${ye.length>0?`<div class="kv-k">代码锚点（${ye.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${ye.map(le=>a(le)).join(`
`)}</div>`:""}
            ${me.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${me.map(le=>`<span class="tag">${a(le)}</span>`).join("")}</div>`:""}
          </div>
        </div>
      </details>
    `:"",Ee=Se.length>0?`<div class="kv-k">实际改动文件（${Se.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${Se.map(le=>a(le)).join(`
`)}</div>`:"",it=[i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ 父单 #${i.parentTask.id} ${a(i.parentTask.title)}</button>`:"",...$.map(le=>`<span class="tag tag-custom" style="border-color:${a(le.color)};color:${a(le.color)};">${a(le.name)}</span>`),g.mergedCommitHash?`<span class="tag tag-hash mono">已合入 ${a(ct(g.mergedCommitHash))}</span>`:g.deliveredBranchHash?`<span class="tag tag-branch mono">分支 ${a(ct(g.deliveredBranchHash))}</span>`:"",`<span class="tag">P${g.priority}</span>`,`<span class="tag">${a(g.adapterName)} / ${a(g.model)}</span>`].filter(Boolean).join(" "),Ve=g.completionSummary||g.planSummary?`
      <div class="section">
        ${g.completionSummary?`
          <div style="margin-bottom:${g.planSummary?"8px":"0"};">
            <h3>✅ 交付摘要</h3>
            <div class="desc-box">${a(g.completionSummary)}</div>
          </div>
        `:""}
        ${g.planSummary?`
          <div>
            <h3>📝 方案摘要</h3>
            <div class="desc-box">${a(g.planSummary)}${g.planDocPath?`
${a(g.planDocPath)}`:""}</div>
          </div>
        `:""}
      </div>
    `:"";document.getElementById("detailSlotInfo").innerHTML=`
    <div class="detail-quick-meta-bar">${it}</div>
    ${Ae}
    ${$e}
    ${Ve}
    ${h?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${a(g.description||"（无详细描述）")}</div>
      </div>
    `}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${pt}）</h3>
        <div class="action-bar">
          ${he?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${ke?`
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
      ${ne}
      <div id="detailTaskAttGallery">${at}</div>
      ${en}
      ${Gn}
    </div>
  `;let Ge=wt(g.id,"exec_meta",!1),Dt=[`${g.adapterName}/${g.model}`,g.branchName?g.branchName:"",Se.length>0?`${Se.length} 文件改动`:"",D.length>0?`${D.length} 阶段`:""].filter(Boolean).join(" · "),un=document.getElementById("detailSlotTechMeta");if(un){un.innerHTML=`
      ${be}
      <details class="section detail-fold" id="detailExecMetaFold" ${Ge?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🛠 执行、会话与 Git 元数据</span>
          <span class="detail-fold-meta mono">${a(Dt)}</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:6px;">
            <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
          </div>
          <div class="kv">
            <div class="kv-k">类型标签</div><div>${oe}</div>
            <div class="kv-k">所属父单</div><div>${pe}</div>
            ${ae}
            <div class="kv-k">模式 / 交付</div><div>${g.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${g.executionMode==="PlanOnly"?"仅制定方案":g.executionMode==="ExternalSession"?"绑定现有会话":g.executionMode==="Workflow"?`工作流编排（${a(yt(g.workflowId)||g.workflowId||"默认")}）`:"自动开发"} · ${g.autoMerge?"验证合入主干":"仅分支交付"}`} · P${g.priority}${h?"":` · ${g.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
            <div class="kv-k">${h?"协助环境":"环境 / 模型"}</div><div>${h?g.sessionId?`${a(g.adapterName)} / <strong>${a(g.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${a(g.adapterName)} / <strong>${a(g.model)}</strong>${Ga(g.modelSource)} · 验证：${a(g.verifyPreset)}`}</div>
            <div class="kv-k">派发方式</div><div>${g.dispatchMode==="WakeBoundSession"?`唤醒原会话（${l?"在线":"离线"}）`:"新开会话"}</div>
            ${G}
            ${z}
            <div class="kv-k">关联会话</div>
            <div class="mono">
              ${a(g.sessionTitle||"-")}${d?` [${a(d)}]`:""}${Qa(w)}<br/>
              ${w?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${a(De(w.lastUpdateTimeUtc))}</span><br/>`:""}
              ${r?`${a(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
              ${ee}
            </div>
            <div class="kv-k">分支 / 目录</div><div class="mono">${a(g.branchName||"-")}<br/>${a(g.worktreePath||"-")}</div>
            <div class="kv-k">合入 / 交付</div>
            <div class="mono">
              ${g.mergedCommitHash?`主干：${a(g.mergedCommitHash)}`:g.deliveredBranchHash?`分支：${a(g.deliveredBranchHash)}`:"-"}
            </div>
            ${g.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(g.walkthroughDocPath)}</div>`:""}
            ${Ee}
            ${g.lastError?`<div class="kv-k">${X?.isTransientNetwork?"网络故障说明":"最近异常"}</div><div style="color:${X?.isTransientNetwork?"var(--warn)":"var(--err)"};white-space:pre-wrap;">${X?`<span class="tag ${X.isTransientNetwork?"tag-warn":"tag-err"}">${a(X.label)}</span> `:""}${a(g.lastError)}</div>`:""}
          </div>
          ${ue?`<div style="margin-top:8px;">${ue}</div>`:""}
        </div>
      </details>
    `;let le=document.getElementById("detailContextFold");le&&le.addEventListener("toggle",()=>vt(g.id,"context_pack",le.open));let Ye=document.getElementById("detailExecMetaFold");Ye&&Ye.addEventListener("toggle",()=>vt(g.id,"exec_meta",Ye.open))}Z.currentTaskRevisionById.set(g.id,g.revision??1),Ns(g,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${L.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=L.some(le=>!le.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let da=document.getElementById("detailMsgList"),ws=[];da.innerHTML=L.length>0?L.map(le=>{let Ye=le.senderRole==="User"?"用户":le.fromTaskId?`工单 #${le.fromTaskId}`:le.senderRole,Ut=le.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':le.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',St=le.attachments||[];St.length>0&&ws.push(...St);let Ht=St.length>0?`<div class="msg-attachments">${As(St,t,{canDelete:!1,compact:!0})}</div>`:"",pn=le.content?`<div class="msg-body">${a(le.content)}</div>`:St.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${le.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(Ye)}</strong> · <span class="tag">${a(ka[le.kind]||le.kind)}</span> ${Ut}</span>
              <span class="text-muted">${De(le.createdAtUtc)}</span>
            </div>
            ${pn}
            ${Ht}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',ws.length>0&&bn(da,ws,t);let Jn=new Map(s.allTasksById);for(let le of R)Jn.set(le.id,le);let ca=R.filter(le=>!le.isArchived),Bn=R.filter(le=>le.isArchived),Fi=i.subtaskProgress||ls(R),Oi=ds(Fi,"detail"),ua=le=>{if(le.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let Ye=Va(le,Jn),Ut=Ye.hasInternalDeps&&Ye.waveCount>1,St=new Map;for(let xt of Ye.nodes)St.set(xt.waveIndex,(St.get(xt.waveIndex)||0)+1);let Ht=-1,pn=[];Ye.hasCycle&&pn.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let xt of Ye.nodes){if(Ut&&xt.waveIndex!==Ht){Ht=xt.waveIndex;let mn=St.get(xt.waveIndex)||1,Gi=xt.inCycle?"依赖环兜底":`第 ${xt.waveIndex+1} 批${mn>1?` · 可并行 ×${mn}`:""}`;pn.push(`<div class="wave-group-head"><span class="wave-pill">${a(Gi)}</span></div>`)}let Tt=xt.task,Ki=[...xt.inSiblingDeps.map(mn=>Fs(mn,Jn,!1)),...xt.externalDeps.map(mn=>Fs(mn,Jn,!0))].join("");pn.push(`
        <div class="subtask-row" data-jump-task="${Tt.id}">
          <span class="task-key task-key-sm">#${Tt.id}</span>
          <span class="status-badge st-${a(Tt.status)}">${a(nt[Tt.status]||Tt.status)}</span>
          <span style="flex:1;min-width:120px;">${a(Tt.title)}</span>
          ${Ki}
          ${Tt.mergedCommitHash?`<span class="tag tag-hash">${a(ct(Tt.mergedCommitHash))}</span>`:""}
          ${!Tt.mergedCommitHash&&Tt.deliveredBranchHash?`<span class="tag tag-branch">分支@${a(ct(Tt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return pn.join("")},pa=Z.archivedSubtasksExpandedByParent.has(g.id),Ni=Bn.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${Bn.length})</span>
        <span>${pa?"▾":"▸"}</span>
      </button>
      ${pa?`<div class="stack-sm">${ua(Bn)}</div>`:""}
    `:"",qi=F.length?F.map(le=>`
        <div class="subtask-row" data-jump-task="${le.taskId}">
          <span class="task-key task-key-sm">#${le.taskId}</span>
          <span class="status-badge st-${a(le.status)}">${a(nt[le.status]||le.status)}</span>
          <span>${a(le.title)}</span>
          ${le.mergedCommitHash?`<span class="tag tag-hash">${a(ct(le.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',Ui=T.length?T.map(le=>`<button type="button" class="link-chip" data-jump-task="${le.id}">#${le.id} ${a(le.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>',ma=document.getElementById("detailSlotSubtasks");ma&&(ma.innerHTML=R.length>0?`
        <div class="section">
          <div class="section-head">
            <h3>子工单（活跃 ${ca.length}${Bn.length>0?` · 已归档 ${Bn.length}`:""}）</h3>
            <span class="text-faint">按前置依赖拓扑排序</span>
          </div>
          ${Oi}
          <div class="stack-sm">${ua(ca)}</div>
          ${Ni}
        </div>
      `:"");let ji=F.length>0||T.length>0,Vi=wt(g.id,"relations",!1);document.getElementById("detailSlotRelations").innerHTML=ji?`
      <details class="section detail-fold" id="detailRelationsFold" ${Vi?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🔗 前置与下游依赖</span>
          <span class="detail-fold-meta">前置 ${F.length} · 下游 ${T.length}</span>
        </summary>
        <div class="detail-fold-body">
          <h3>前置依赖</h3>
          <div class="stack-sm">${qi}</div>
          <h3 style="margin-top:11px;">下游依赖</h3>
          <div class="action-bar">${Ui}</div>
        </div>
      </details>
    `:"";let ks=document.getElementById("detailRelationsFold");ks&&ks.addEventListener("toggle",()=>vt(g.id,"relations",ks.open));let _i=wt(g.id,"events",!1),zi=P.slice().reverse().map(le=>`
    <div class="event-item">
      <div class="event-time">${De(le.createdAtUtc)} · ${a(le.kind)}</div>
      <div>${a(le.message)}</div>
      ${le.detail?`<pre class="event-detail">${a(le.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <details class="section detail-fold" id="detailEventsFold" ${_i?"open":""}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">📜 事件记录</span>
        <span class="detail-fold-meta">共 ${P.length} 条</span>
      </summary>
      <div class="detail-fold-body">
        <div>${zi||'<div class="text-muted">暂无事件记录</div>'}</div>
      </div>
    </details>
  `;let $s=document.getElementById("detailEventsFold");$s&&$s.addEventListener("toggle",()=>vt(g.id,"events",$s.open));let fa=g.status!=="Done"&&g.status!=="Cancelled",Ss=document.getElementById("detailSlotCancel");if(fa&&!Ss.querySelector("#actCancel")){let le=wt(g.id,"cancel",!1);Ss.innerHTML=`
      <details class="section detail-fold detail-fold-danger" id="detailCancelFold" ${le?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">⚠️ 撤销任务</span>
          <span class="detail-fold-meta">危险操作 · 展开确认</span>
        </summary>
        <div class="detail-fold-body">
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
      </details>
    `;let Ye=document.getElementById("detailCancelFold");Ye&&Ye.addEventListener("toggle",()=>vt(g.id,"cancel",Ye.open))}else fa||(Ss.innerHTML="");Hr(g,r,t,n,e,s),lo(e,t,le=>{le?Us(e,t,n,s,r):(os(e,t,n,s,r),Ft(e,t,n,s,r),Fn(e,t,n),Yt(e,t,n))})}function Dr(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let F=document.getElementById("commitInspectArea");F.textContent="正在读取 Git 提交信息...";try{let T=await t.inspectCommits(e),P=Os(T);Z.commitInspectCache.set(e,T),F.innerHTML=P}catch(T){F.innerHTML=`<div class="banner banner-err">${a(T.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),v=document.getElementById("msgAddImgBtn"),u=document.getElementById("msgAddFileBtn"),c=document.getElementById("msgAttImageInput"),m=document.getElementById("msgAttFileInput"),f=()=>Z.pendingMsgAttachmentsByTask.get(e)||[],g=()=>{if(!o)return;let F=f();o.classList.toggle("hidden",F.length===0&&Z.msgUploadingCount===0);let T=Z.msgUploadingCount>0?`<span class="tag tag-wait">⏳ 正在上传 ${Z.msgUploadingCount} 个附件...</span>`:"";o.innerHTML=as(F,t)+T,bn(o,F,t,{onRemovePending:async P=>{let L=f().filter($=>$.id!==P.id);Z.pendingMsgAttachmentsByTask.set(e,L),g(),await t.deleteAttachment(P.id).catch(()=>{})}})},R=async F=>{if(F.length!==0){Z.msgUploadingCount+=F.length,g();try{let T=f(),P=await Wn(F,t,{maxCount:10,currentCount:T.length});P.length>0&&(Z.pendingMsgAttachmentsByTask.set(e,[...T,...P]),A(`已附加 ${P.length} 个文件，点击发送即可发出`))}catch(T){A(`附件上传失败：${T.message}`)}finally{Z.msgUploadingCount=Math.max(0,Z.msgUploadingCount-F.length),g()}}};g(),v&&c&&(v.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let F=c.files?Array.from(c.files):[];F.length>0&&R(F)}),u&&m&&(u.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let F=m.files?Array.from(m.files):[];F.length>0&&R(F)}),i&&Jt(i,F=>{R(F)}),l&&l.addEventListener("paste",F=>{let T=yn(F.clipboardData);T.length>0&&(F.preventDefault(),R(T))}),Xa(e,t,n),r&&(r.onsubmit=F=>{F.preventDefault(),(async()=>{try{if(Z.msgUploadingCount>0){A("请等待附件上传完成后再发送");return}let T=document.getElementById("msgKind").value,P=document.getElementById("msgContent"),L=P.value.trim(),$=f();if(!L&&$.length===0){A("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,L,T,$.map(D=>D.id)),P.value="",Z.pendingMsgAttachmentsByTask.delete(e),g(),A($.length>0?`已发送消息（含 ${$.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(T){A(`发送失败：${T.message}`)}})()})}function Hr(e,t,n,s,r,i){let o=(H,b)=>{let N=document.getElementById(H);N&&(N.onclick=()=>{b().catch(d=>A(d.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,r.detail.attachments||[]));let v=document.getElementById("detailTaskAttSection"),u=document.getElementById("detailTaskAttGallery"),c=r.detail.attachments||[];u&&c.length>0&&bn(u,c,n,{onDelete:async H=>{await n.deleteAttachment(H.id),A(`已移除附件：${H.fileName}`),await s.onRefresh()}});let f=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,g=r.detail.workspaceFiles||[],R=e.walkthroughDocPath?g.find(H=>H.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):g.find(H=>H.role==="walkthrough"),F=e.planDocPath?g.find(H=>H.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):g.find(H=>H.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(H=>{H.onclick=()=>{let b=H.dataset.openTestLog;b&&s.onOpenTestLogFile(b)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>s.onOpenTaskLogs(e.id));let P=async()=>{let H=await n.openTaskStorageFolder(e.id);A(H.message||`已打开工单 #${e.id} 文件空间`)};o("actOpenStorageDir",P),o("detailOpenStorageDirBtn",P);let L=document.getElementById("detailCopyStorageDirBtn");L&&r.detail.storageDirPath&&(L.onclick=()=>Oe(r.detail.storageDirPath,"已复制工单存储空间目录"));let $=document.getElementById("detailReadWalkthroughBtn");$&&R&&($.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!f,onSaved:s.onRefresh}));let D=document.getElementById("detailEditWalkthroughBtn");D&&(D.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let I=r.detail.governance?.latestParentAuditReportPath||null,B=document.getElementById("detailReadParentAuditBtn");B&&I&&(B.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I,mode:"preview",readOnly:!0}));let C=document.getElementById("detailApproveParentAuditBtn");C&&(C.onclick=()=>{(async()=>{if(await Fe(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){C.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),A(`已记录父单 #${e.id} 审计通过`),await s.onRefresh()}catch(b){A(`记录父单审计失败：${b.message}`),C.disabled=!1}}})()});let h=document.getElementById("detailReadPlanBtn");h&&F&&(h.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:F.relativePath,mode:"preview",readOnly:!f,onSaved:s.onRefresh}));let W=document.getElementById("detailReadParentContextBtn"),O=r.detail.parentContext;W&&O?.sharedContextDocRelativePath&&(W.onclick=()=>s.onOpenDocument({taskId:O.parentTaskId,taskTitle:O.parentTitle,relativePath:O.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let K=document.getElementById("detailNewDocBtn");if(K&&(K.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),v&&(v.querySelectorAll("[data-ws-open]").forEach(H=>{H.onclick=()=>{let b=H.dataset.wsOpen||"",N=H.dataset.wsIstext==="1";b&&(N?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:b,mode:"preview",readOnly:!f,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,b).catch(d=>A(`下载失败：${d.message}`)))}}),v.querySelectorAll("[data-ws-preview]").forEach(H=>{H.onclick=()=>{let b=H.dataset.wsPreview||"";b&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:b,mode:"preview",readOnly:!f,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-edit]").forEach(H=>{H.onclick=()=>{let b=H.dataset.wsEdit||"";b&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:b,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-open-img]").forEach(H=>{H.onclick=()=>{let b=H.dataset.wsOpenImg||"",N=g.find(d=>d.relativePath===b);!b||!N||n.getTaskFileUrl(e.id,b,N.mimeType).then(d=>{let p={id:N.attachmentId||`file:${e.id}:${b}`,taskId:e.id,ownerKind:"Task",fileName:N.fileName,mimeType:N.mimeType,sizeBytes:N.sizeBytes,isImage:!0,storagePath:N.storagePath,relativePath:N.relativePath,createdAtUtc:N.updatedAtUtc,downloadUrl:d};Gt(p,n,d)}).catch(d=>A(`预览图片失败：${d.message}`))}}),v.querySelectorAll("[data-ws-download]").forEach(H=>{H.onclick=()=>{let b=H.dataset.wsDownload||"";b&&n.downloadTaskFile(e.id,b).catch(N=>A(`下载失败：${N.message}`))}}),v.querySelectorAll("[data-ws-delete]").forEach(H=>{H.onclick=()=>{let b=H.dataset.wsDelete||"";b&&n.deleteTaskFile(e.id,b).then(()=>(A(`已删除文件：${b}`),s.onRefresh())).catch(N=>A(`删除失败：${N.message}`))}})),f&&v){let H=async w=>{if(w.length!==0)try{let U=await Wn(w,n,{taskId:e.id,maxCount:50,currentCount:c.length});U.length>0&&(A(`已为工单 #${e.id} 添加 ${U.length} 个附件`),await s.onRefresh())}catch(U){A(`上传附件失败：${U.message}`)}};Jt(v,w=>{H(w)});let b=document.getElementById("detailAddImgBtn"),N=document.getElementById("detailAddFileBtn"),d=document.getElementById("detailAttImgInput"),p=document.getElementById("detailAttFileInput");b&&d&&(b.onclick=()=>{d.value="",d.click()},d.onchange=()=>{let w=d.files?Array.from(d.files):[];w.length>0&&H(w)}),N&&p&&(N.onclick=()=>{p.value="",p.click()},p.onchange=()=>{let w=p.files?Array.from(p.files):[];w.length>0&&H(w)})}let Q=document.getElementById("actCreateSub");Q&&(Q.onclick=()=>s.onCreateSubtask(e.id));let S=document.getElementById("copySessionBtn");S&&(S.onclick=()=>Oe(t,"已复制会话标识"));let E=document.getElementById("toggleArchivedSubsBtn");E&&(E.onclick=()=>{Z.archivedSubtasksExpandedByParent.has(e.id)?Z.archivedSubtasksExpandedByParent.delete(e.id):Z.archivedSubtasksExpandedByParent.add(e.id),Us(r,n,s,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(H=>{H.onclick=()=>s.onSelectTask(Number(H.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(H=>{H.onclick=b=>{b.stopPropagation(),s.onSelectTask(Number(H.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),A(`工单 #${e.id} 已发布`),await s.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),A(`工单 #${e.id} 已手动开始执行`),await s.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),A(`工单 #${e.id} 已强制唤醒`),await s.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),A(`工单 #${e.id} 已改由新会话启动`),await s.onRefresh()}),o("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),A(`工单 #${e.id} 已批准并开工`),await s.onRefresh()}catch(H){if(!await ht(H,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>s.onRefresh()}))throw H}}),o("actMerge",async()=>{let H=await n.submitForMerge(e.id,"人工手动触发交付",!0);H?.blockedByMissingTestVerification||H?.blockedByUnreadMessages?A(String(H.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):A(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await s.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),A(`工单 #${e.id} 已标记完成`),await s.onRefresh()});let k=document.getElementById("wfRetryMode");k&&(k.onchange=()=>{Z.workflowRetryModeByTask.set(e.id,k.value)}),o("actRetry",async()=>{let H=k?.value||Z.workflowRetryModeByTask.get(e.id);await n.retryTask(e.id,H),A(`工单 #${e.id} 已重新激活${H?` (${H})`:""}`),await s.onRefresh()}),o("actWorkflowAbort",async()=>{await Fe(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),A(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await s.onRefresh())}),o("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),A(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await s.onRefresh()}),o("actArchive",async()=>{let H=await n.archiveTask(e.id,!0,!1);A(H.message||`工单 #${e.id} 已归档`),s.onCloseDrawer(),await s.onRefresh()}),o("actArchiveTree",async()=>{let H=await n.archiveTask(e.id,!0,!0);A(H.message||`工单 #${e.id} 及子单已归档`),s.onCloseDrawer(),await s.onRefresh()}),o("actUnarchive",async()=>{let H=await n.archiveTask(e.id,!1,!1);A(H.message||`工单 #${e.id} 已取消归档`),await s.onRefresh()}),o("actUnarchiveTree",async()=>{let H=await n.archiveTask(e.id,!1,!0);A(H.message||`工单 #${e.id} 及子单已取消归档`),await s.onRefresh()}),o("actCancel",async()=>{let H=document.getElementById("cancelPolicy").value,b=document.getElementById("cancelCleanWt").checked,N=await n.cancelTask(e.id,H,b),d=Array.isArray(N?.cancelled)?N.cancelled.length:Array.isArray(N?.cancelledIds)?N.cancelledIds.length:1;A(d>1?`工单 #${e.id} 及关联的 ${d-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await s.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),A("已全部标为已确认"),await s.onRefresh()})}var us=`# 改动总结（Walkthrough）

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
`,vo=`# 实现方案（Plan）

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
`;function yo(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),o=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),v=document.getElementById("docInsertWtTplBtn"),u=document.getElementById("docInsertImgBtn"),c=document.getElementById("docInsertImgInput"),m=document.getElementById("docMarkPlanCb"),f=document.getElementById("docMarkWtCb"),g=document.getElementById("docRoleFlagsWrap"),R=document.getElementById("docPreviewPane"),F=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),P=document.getElementById("docSaveBtn"),L=document.getElementById("docCopyPathBtn"),$=document.getElementById("docDownloadBtn"),D=document.getElementById("closeDocViewerBtn"),I=0,B="",C=null,h="preview",W=!1,O=!1,K="",Q="",S,E=()=>t.classList.contains("hidden")||W||h!=="edit"?!1:T.value!==Q||r.value.trim()!==K,k=async(y,M)=>{if(i)try{let _=((await e.listTaskFiles(y)).files||[]).filter(X=>X.isText||X.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',..._.map(X=>`<option value="${a(X.relativePath)}">${a(X.relativePath)}</option>`)].join(""),M&&_.some(X=>X.relativePath.toLowerCase()===M.toLowerCase())){let X=_.find(se=>se.relativePath.toLowerCase()===M.toLowerCase());i.value=X?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},H=(y,M)=>{y.querySelectorAll("img[data-md-rel-img]").forEach(x=>{let _=x.dataset.mdRelImg||"";_&&e.getTaskFileUrl(M,_).then(X=>{x.src=X,x.style.cursor="zoom-in",x.onclick=()=>{let se={id:`file:${M}:${_}`,ownerKind:"Task",fileName:_.split("/").pop()||_,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:_,createdAtUtc:"",downloadUrl:X};Gt(se,e,X)}}).catch(()=>{x.alt=`[图片未找到: ${_}]`})}),y.querySelectorAll("a[data-md-rel-link]").forEach(x=>{x.onclick=_=>{_.preventDefault();let X=x.dataset.mdRelLink||"";if(!X)return;let se=X.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(se)?U({taskId:M,taskTitle:B,relativePath:X,mode:"preview",readOnly:W,onSaved:S}):e.downloadTaskFile(M,X).catch(te=>A(`下载失败：${te.message}`))}})},b=()=>{let y=(r.value||C?.relativePath||"").trim(),M=T.value;!y||/\.(md|markdown)$/i.test(y)?(R.innerHTML=M.trim()?`<article class="md-body">${Kt(M,{currentRelativePath:y})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',H(R,I)):R.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(y)}</span></div><pre><code>${a(M)}</code></pre></div>`},N=()=>{let y=!W;l.classList.toggle("hidden",!y),P.classList.toggle("hidden",!y||h!=="edit"),v.classList.toggle("hidden",!y||h!=="edit"),u.classList.toggle("hidden",!y||h!=="edit"),g.classList.toggle("hidden",!y||h!=="edit"),o.classList.toggle("active",h==="preview"),l.classList.toggle("active",h==="edit"),r.readOnly=!y||!O&&h==="preview",h==="preview"?(R.classList.remove("hidden"),F.classList.add("hidden"),b()):(R.classList.add("hidden"),F.classList.remove("hidden"),T.focus())},d=y=>{let M=T.selectionStart??T.value.length,x=T.selectionEnd??T.value.length,_=T.value.slice(0,M),X=T.value.slice(x);T.value=`${_}${y}${X}`;let se=M+y.length;T.selectionStart=se,T.selectionEnd=se,T.focus()},p=async y=>{if(!I||W||y.length===0)return;let M=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let x of y)try{let _=(x.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),X=M?`${M}/assets/${_}`:`assets/${_}`,se=await e.uploadAttachment(x,{taskId:I,relativePath:X,overwrite:!0}),j=se.relativePath||X,te=M&&j.startsWith(`${M}/`)?`./${j.slice(M.length+1)}`:`./${j}`,Y=se.isImage?`
![${se.fileName}](${te})
`:`
[${se.fileName}](${te})
`;d(Y),A(`已写入工单空间并插入相对路径：${j}`)}catch(_){A(`上传资源失败：${_.message}`)}},w=async()=>{let y=r.value.trim();if(!y){A("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),r.focus();return}P.disabled=!0;try{let M=await e.writeTaskTextFile(I,y,{content:T.value,markAsPlan:m.checked,markAsWalkthrough:f.checked});C=M.file,O=!1,r.value=M.file.relativePath,K=M.file.relativePath,Q=T.value,s.textContent=M.file.storagePath,A(`已保存 ${M.file.relativePath}`),k(I,M.file.relativePath),S&&await S(),h="preview",N()}catch(M){A(`保存文档失败：${M.message}`)}finally{P.disabled=!1}},U=async y=>{try{if(I=y.taskId,B=y.taskTitle,W=!!y.readOnly,S=y.onSaved,C=null,n.textContent=`工单 #${y.taskId} 文档工作台 · ${y.taskTitle}`,m.checked=!!y.defaultMarkAsPlan,f.checked=!!y.defaultMarkAsWalkthrough,k(y.taskId,y.relativePath),y.relativePath){r.value=y.relativePath,s.textContent="加载中...",R.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Re("docViewerModal");try{let M=await e.readTaskTextFile(y.taskId,y.relativePath);if(!M?.file)throw new Error("文档元数据缺失");C=M.file,O=!1,r.value=M.file.relativePath,s.textContent=M.file.storagePath,T.value=M.content??"",K=M.file.relativePath,Q=M.content??"",m.checked=y.defaultMarkAsPlan||M.file.role==="plan",f.checked=y.defaultMarkAsWalkthrough||M.file.role==="walkthrough",h=W?"preview":y.mode||"preview"}catch(M){!W&&y.mode==="edit"?(O=!0,T.value=y.initialTemplate==="walkthrough"?us:y.initialTemplate==="plan"?vo:"",K=r.value.trim(),Q=T.value,s.textContent="新建工单文档（保存后自动写入工单专属存储空间）",h="edit"):(R.innerHTML=`<div class="banner banner-err">读取文档失败：${a(M.message)}</div>`,h="preview")}}else O=!0,r.value=y.initialTemplate==="walkthrough"?"walkthrough.md":y.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=y.initialTemplate==="walkthrough"?us:y.initialTemplate==="plan"?vo:`# 文档标题

`,K=r.value.trim(),Q=T.value,s.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",h=W?"preview":"edit",Re("docViewerModal");N()}catch(M){A(`打开文档失败：${M.message}`)}},V=()=>{Te("docViewerModal")};return We({id:"docViewerModal",onClose:V,hasUnsavedChanges:E,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let y=i.value;if(!(!y||!I)){if(E()){A("当前文档有未保存修改，请先保存后再切换文件"),i.value=C?.relativePath||"";return}U({taskId:I,taskTitle:B,relativePath:y,mode:"preview",readOnly:W,onSaved:S})}}),o.onclick=()=>{h="preview",N()},l.onclick=()=>{W||(h="edit",N())},v.onclick=()=>{T.value.trim()&&!T.value.includes("## 一、核心结论")?d(`

${us}`):T.value.trim()||(T.value=us),f.checked=!0,r.value.trim()||(r.value="walkthrough.md")},u.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let y=c.files?Array.from(c.files):[];y.length>0&&p(y)},Jt(T,y=>{p(y)}),T.addEventListener("paste",y=>{let M=yn(y.clipboardData);M.length>0&&(y.preventDefault(),p(M))}),T.addEventListener("keydown",y=>{(y.ctrlKey||y.metaKey)&&y.key.toLowerCase()==="s"&&(y.preventDefault(),!W&&h==="edit"&&w())}),P.onclick=()=>{w()},L.onclick=()=>{let y=C?.storagePath||r.value.trim();y&&Oe(y,"已复制文档路径")},$.onclick=()=>{let y=C?.relativePath||r.value.trim();!y||!I||e.downloadTaskFile(I,y).catch(M=>A(`下载失败：${M.message}`))},D.onclick=V,{openDocument:U,close:V}}function wo(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,s]of Object.entries(e.properties))s.default!==void 0?t[n]=structuredClone(s.default):s.type==="object"?t[n]=wo(s):s.type==="boolean"?t[n]=!1:s.type==="array"&&(t[n]=[]);return t}function Wr(e,t){let n=e;for(let s of t){if(!n||typeof n!="object")return;n=n[s]}return n}function qn(e,t,n){let s=e;for(let i=0;i<t.length-1;i++){let o=t[i];(!s[o]||typeof s[o]!="object"||Array.isArray(s[o]))&&(s[o]={}),s=s[o]}let r=t[t.length-1];n===void 0?delete s[r]:s[r]=n}function bo(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),s=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),r=Date.now().toString(36);return`ui_${n}_${s}_${r}`}function ko(e,t,n=[]){let s=e.properties||{},r=new Set(e.required||[]),i=Object.entries(s);return i.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':i.map(([o,l])=>{let v=[...n,o],u=v.join("."),c=r.has(o),m=l.title||o,f=c?' <span style="color:var(--danger);">*</span>':"",g=Wr(t,v),R=l.description?`<span class="text-faint" style="font-size:11px;">${a(l.description)}</span>`:"";if(l.type==="object"&&l.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${a(m)}${f}</legend>
          ${R}
          ${ko(l,t,v)}
        </fieldset>`;if(l.type==="boolean"){let T=!!(g??l.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${a(u)}" data-ext-type="boolean" ${T?"checked":""} />
          <span><strong>${a(m)}</strong>${f}${l.description?` — <span class="text-muted">${a(l.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(l.enum)&&l.enum.length>0){let T=g!==void 0?String(g):l.default!==void 0?String(l.default):"",P=l.enum.map(L=>{let $=String(L);return`<option value="${a($)}" ${$===T?"selected":""}>${a($)}</option>`}).join("");return`
        <label class="field">
          <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">(${a(l.type)})</code></span>
          <select data-ext-field="${a(u)}" data-ext-type="${a(l.type)}">
            ${!c&&l.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${P}
          </select>
          ${R}
        </label>`}if(l.type==="integer"||l.type==="number"){let T=g!=null?String(g):"",P=[];l.minimum!==void 0&&P.push(`min=${l.minimum}`),l.maximum!==void 0&&P.push(`max=${l.maximum}`);let L=P.length>0?` [${P.join(", ")}]`:"";return`
        <label class="field">
          <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">${a(l.type)}${a(L)}</code></span>
          <input
            type="number"
            data-ext-field="${a(u)}"
            data-ext-type="${a(l.type)}"
            value="${a(T)}"
            ${l.minimum!==void 0?`min="${l.minimum}"`:""}
            ${l.maximum!==void 0?`max="${l.maximum}"`:""}
            step="${l.type==="integer"?"1":"any"}"
            placeholder="${l.default!==void 0?`默认 ${a(String(l.default))}`:""}"
          />
          ${R}
        </label>`}if(l.type==="array"){let T=Array.isArray(g)?g.map(String).join(`
`):"",P=l.items?.type||"string";return`
        <label class="field">
          <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">array&lt;${a(P)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${a(u)}" data-ext-type="array" data-ext-item-type="${a(P)}" placeholder="每行输入一项">${a(T)}</textarea>
          ${R}
        </label>`}let F=g!=null?String(g):"";return`
      <label class="field">
        <span>${a(m)}${f} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${a(u)}"
          data-ext-type="string"
          value="${a(F)}"
          ${l.minLength!==void 0?`minlength="${l.minLength}"`:""}
          ${l.maxLength!==void 0?`maxlength="${l.maxLength}"`:""}
          placeholder="${l.default!==void 0?`默认 ${a(String(l.default))}`:""}"
        />
        ${R}
      </label>`}).join("")}function $o(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),s=document.getElementById("extTabJobsBtn"),r=document.getElementById("extRefreshBtn"),i=document.getElementById("closeExtensionModalBtn"),o="run",l=null,v=null,u=[],c="",m="",f={},g="",R="",F="",T=null,P=null,L=null,$=null,D=null,I=()=>v?.extensions.find(S=>S.ref===c)??v?.extensions[0]??null,B=S=>S?.commands.find(E=>E.name===m)??S?.commands[0]??null,C=S=>{let E=I();if(!E){c="",m="";return}c=E.ref;let k=B(E);if(!k){m="";return}m=k.name,S&&(f=wo(k.inputSchema),T=null,P=null,L=null,F=bo(E.id,k.name))},h=async()=>{$="正在发现已启用扩展...",D=null,W();try{let[S,E]=await Promise.all([e.listExtensions(!1),l?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);v=S,u=E.jobs||[];let k=!!(c&&v.extensions.some(H=>H.ref===c));C(!k)}catch(S){D=S.message||"加载扩展清单失败"}finally{$=null,W()}},W=()=>{if(n.classList.toggle("active",o==="run"),s.classList.toggle("active",o==="jobs"),$&&!v){t.innerHTML=`<div class="empty-col" style="padding:28px;">${a($)}</div>`;return}if(o==="jobs"){Q();return}O()},O=()=>{let S=v?.extensions??[],E=I(),k=B(E),H=l?.snapshot?.tasks??[],b=v?.issues&&v.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${v.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${v.issues.map(w=>`<div><code>[${a(w.code)}]</code> ${a(w.message)}</div>`).join("")}
        </div>`:"",N=D?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(D)}</div>`:"",d=S.map(w=>`
      <button type="button" class="wf-lib-item ${w.ref===E?.ref?"active":""}" data-select-ext="${a(w.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${a(w.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${a(w.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${a(w.ref)} · v${a(w.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${a(w.kind)}</div>
      </button>
    `).join(""),p='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(E&&k){let w=E.permissions.map(_=>`<span class="tag-pill" style="font-size:11px;">${a(_)}</span>`).join(" "),U=E.commands.map(_=>`<option value="${a(_.name)}" ${_.name===k.name?"selected":""}>${a(_.title||_.name)} (${a(_.name)})</option>`).join(""),V=H.slice(0,80).map(_=>`<option value="${_.id}" data-rev="${_.revision??1}" ${String(_.id)===g?"selected":""}>#${_.id} [r${_.revision??1}] ${a(_.title)}</option>`).join(""),y=T?`<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="font-size:12.5px;">Step 1 预检计划已签发（15 分钟有效）</strong>
              <button type="button" class="btn btn-xs" id="extCopyPlanIdBtn">复制 planId</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${a(T.previewSummary)}</div>
            <div class="mono text-faint" style="font-size:11px;word-break:break-all;">planId: ${a(T.planId)}</div>
            <div class="text-faint" style="font-size:11px;">过期时间：${a(new Date(T.expiresAtUtc).toLocaleString())}</div>
            <div class="field-row" style="align-items:flex-end;margin-top:4px;">
              <label class="field" style="flex:1;">
                <span>幂等执行键 (key)</span>
                <input id="extRunKeyInput" type="text" value="${a(F)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${$?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",M=P?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${a(P.status)}</code> ${P.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${$?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
            </div>
            <div class="text-muted" style="font-size:12px;">${a(P.summary)}</div>
            <div class="text-faint mono" style="font-size:11px;">状态轨迹：${a((P.statusHistory||[]).join(" → "))}</div>
            ${P.artifacts.length>0?`
              <div style="font-size:11.5px;">
                <strong>产物清单（${P.artifacts.length}）：</strong>
                ${P.artifacts.map(_=>`
                  <div class="mono text-faint" style="font-size:10.5px;margin-top:2px;word-break:break-all;">
                    • ${a(_.relativePath||_.path)} (${_.size} B | sha256:${a(_.sha256.slice(0,16))}...)
                  </div>
                `).join("")}
              </div>`:""}
          </div>`:"",x=L?`<div class="banner ${L.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${L.verified?"true ✓":"false ✕"}（${a(L.status)}）</strong>
            <div>${a(L.summary)}</div>
            ${L.artifacts.map(_=>`
              <div class="mono" style="font-size:10.5px;">
                ${_.verified?"✓":"✕"} ${a(_.relativePath||_.path)} | size=${_.actualSize??"missing"}/${_.expectedSize} | sha256=${a((_.actualSha256||"missing").slice(0,12))}...${_.mismatchReason?` [${a(_.mismatchReason)}]`:""}
              </div>
            `).join("")}
          </div>`:"";p=`
        <div class="stack-sm">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0;font-size:14px;">${a(E.name)} <span class="text-faint mono" style="font-size:11px;">v${a(E.version)}</span></h3>
              <div class="text-muted" style="font-size:12px;margin-top:2px;">${a(E.description||"")}</div>
            </div>
            <span class="tag-pill mono" style="font-size:10.5px;" title="Manifest SHA-256">sha256:${a(E.manifestSha256.slice(0,12))}</span>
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
              <span>绑定工单${k.requiresTask?" *":"（可选）"}</span>
              <select id="extTaskSelect">
                <option value="">— 不绑定工单 —</option>
                ${V}
              </select>
            </label>
            <label class="field" style="flex:0.7;">
              <span>ifRevision</span>
              <input id="extIfRevisionInput" type="number" min="1" value="${a(R)}" placeholder="自动" />
            </label>
          </div>

          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:8px;">
            <div style="font-size:12px;font-weight:600;">封闭 Schema 自动表单（additionalProperties: false）</div>
            <div id="extSchemaFormHost" class="stack-sm">
              ${ko(k.inputSchema,f)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${$?"disabled":""}>
                ${$?a($):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${y}
          ${M}
          ${x}
        </div>`}t.innerHTML=`
      ${b}
      ${N}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${d||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${p}</div>
      </div>`,K(E,k)},K=(S,E)=>{t.querySelectorAll("[data-select-ext]").forEach(y=>{y.onclick=()=>{c=y.dataset.selectExt||"",m="",D=null,C(!0),W()}});let k=document.getElementById("extCommandSelect");k&&(k.onchange=()=>{m=k.value,D=null,C(!0),W()});let H=()=>{if(!T)return;T=null;let y=document.getElementById("extPlanPreviewCard");y&&y.remove();let M=document.getElementById("extExecuteRunBtn");M&&(M.disabled=!0)},b=document.getElementById("extTaskSelect"),N=document.getElementById("extIfRevisionInput");b&&(b.onchange=()=>{g=b.value;let y=b.selectedOptions[0];g&&y?.dataset.rev?(R=y.dataset.rev,N&&(N.value=R)):(R="",N&&(N.value="")),H()}),N&&(N.oninput=()=>{R=N.value.trim(),H()}),t.querySelectorAll("[data-ext-field]").forEach(y=>{let M=(y.dataset.extField||"").split(".").filter(Boolean),x=y.dataset.extType||"string",_=y.dataset.extItemType||"string",X=()=>{if(x==="boolean")qn(f,M,y.checked);else if(x==="integer"){let se=y.value.trim();qn(f,M,se===""?void 0:parseInt(se,10))}else if(x==="number"){let se=y.value.trim();qn(f,M,se===""?void 0:Number(se))}else if(x==="array"){let j=y.value.split(/\r?\n/).map(te=>te.trim()).filter(Boolean).map(te=>_==="integer"?parseInt(te,10):_==="number"?Number(te):_==="boolean"?te==="true":te);qn(f,M,j)}else{let se=y.value;qn(f,M,se===""?void 0:se)}H()};y.onchange=X,(y.tagName==="INPUT"||y.tagName==="TEXTAREA")&&(y.oninput=X)});let d=document.getElementById("extGeneratePlanBtn");d&&S&&E&&(d.onclick=()=>{(async()=>{$="正在预检并签发计划...",D=null,W();try{let y=g?parseInt(g,10):void 0,M=R?parseInt(R,10):void 0;T=await e.planExtension({extensionRef:S.ref,command:E.name,input:f,taskId:Number.isFinite(y)?y:void 0,ifRevision:Number.isFinite(M)?M:void 0}),P=null,L=null,F=bo(S.id,E.name),A("扩展执行计划预检通过")}catch(y){D=y.message||"预检计划失败"}finally{$=null,W()}})()});let p=document.getElementById("extCopyPlanIdBtn");p&&T&&(p.onclick=()=>{Oe(T.planId,"planId")});let w=document.getElementById("extRunKeyInput");w&&(w.oninput=()=>{F=w.value.trim()});let U=document.getElementById("extExecuteRunBtn");U&&T&&(U.onclick=()=>{let y=T;if(!y){D="输入参数已变更，请先重新执行 Step 1 预检生成计划。",W();return}(async()=>{let M=F.trim();if(!M){D="请提供合法的幂等执行键 (key)。",W();return}$="正在执行扩展计划...",D=null,W();try{P=await e.runExtension({planId:y.planId,key:M}),L=null;let x=await e.listExtensionJobs({limit:30}).catch(()=>null);x&&(u=x.jobs||[]),A(`扩展作业已完成（${P.status}）`)}catch(x){D=x.message||"执行扩展计划失败"}finally{$=null,W()}})()});let V=document.getElementById("extVerifyJobBtn");V&&P&&(V.onclick=()=>{(async()=>{$="正在独立回读核验产物...",D=null,W();try{L=await e.verifyExtension({jobId:P.jobId}),A(L.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(y){D=y.message||"产物核验失败"}finally{$=null,W()}})()})},Q=()=>{let S=D?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(D)}</div>`:"";if(u.length===0){t.innerHTML=`${S}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
      ${S}
      <div class="stack-sm">
        ${u.map(E=>`
          <div style="border:1px solid var(--border);border-radius:8px;padding:10px;display:flex;flex-direction:column;gap:4px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${a(E.extensionRef)} / ${a(E.command)}</strong>
                <span class="tag-pill" style="margin-left:6px;font-size:10.5px;">${a(E.status)}</span>
                <span class="text-faint mono" style="margin-left:6px;font-size:10.5px;">verified=${String(E.verified)}</span>
              </div>
              <button type="button" class="btn btn-xs" data-verify-job="${a(E.jobId)}">重新核验</button>
            </div>
            <div class="text-muted" style="font-size:11.5px;">${a(E.summary)}</div>
            <div class="text-faint mono" style="font-size:10.5px;">jobId=${a(E.jobId)} | key=${a(E.idempotencyKey)} | artifacts=${E.artifacts.length}</div>
          </div>
        `).join("")}
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(E=>{E.onclick=()=>{let k=E.dataset.verifyJob||"";(async()=>{try{let H=await e.verifyExtension({jobId:k});L=H,A(`${k}: ${H.verified?"核验通过 ✓":"核验失败 ✕"}`),await h()}catch(H){A(`核验失败：${H.message}`)}})()}})};return n.onclick=()=>{o="run",W()},s.onclick=()=>{o="jobs",W()},r.onclick=()=>{h()},i.onclick=()=>Te("extensionModal"),We({id:"extensionModal"}),{async open(S){l=S,o="run",Re("extensionModal"),await h()},reset(){v=null,u=[],c="",m="",f={},T=null,P=null,L=null,D=null},close(){Te("extensionModal")}}}var Mo="agentboard.followAgent.enabled",Fr=2400,Or=9e3,Nr=12,qr=new Set(["agent","cli","workflow"]),Ur=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function jr(){try{return window.localStorage.getItem(Mo)==="1"}catch{return!1}}function So(e){try{window.localStorage.setItem(Mo,e?"1":"0")}catch{}}function js(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function xo(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function Vr(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function To(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function Io(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),s=document.getElementById("followAgentText"),r=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),o=jr(),l=!1,v="",u="Connecting",c="",m=0,f=0,g=null,R=[],F,T,P=null,L=()=>u==="Connecting"?"Connecting":u==="Reconnecting"?"Reconnecting":u==="Disconnected"?"Disconnected":o?l?"Paused":g?"Following":"Waiting":"Connected",$=()=>{if(!t||!n||!s)return;let k=L(),{label:H,dotClass:b}=To(k);t.dataset.followState=k,t.classList.toggle("is-follow-active",k==="Following"||k==="Waiting"),t.classList.toggle("is-follow-paused",k==="Paused"),n.className=`live-dot follow-dot ${b}`,s.textContent=H,t.title=`跟随智能体 (${k}) · 仓库修订 r${m} · SSE #${f}`},D=()=>{T!==void 0&&(window.clearTimeout(T),T=void 0)},I=()=>{D(),P=null,i&&(i.classList.add("hidden"),i.innerHTML="")},B=(k,H=!1)=>{if(!i)return;P=k,D();let b=k.taskId?`#${k.taskId}`:"看板",N=k.revision?` · r${k.revision}`:"",d=xo(k.actorKind),p=Vr(k.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${a(d)} · ${a(p)}</span>
          <strong class="mono">${a(b)}${a(N)}</strong>
          <span class="text-faint">${a(es(k.atUtc))}</span>
          ${H?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${a(k.summary||k.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${H?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${k.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${fe("eye",12)}<span>定位</span></button>`:""}
        ${k.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${k.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",w=>{w.stopPropagation(),O()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",w=>{w.stopPropagation(),k.taskId&&(e.onLocateTask(k.taskId,k.targetType),C(k.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",w=>{w.stopPropagation(),k.taskId&&e.onOpenTaskDetail(k.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",w=>{w.stopPropagation(),k.taskId&&e.onRollbackCheckpoint(k.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",w=>{w.stopPropagation(),I()}),T=window.setTimeout(()=>{I()},Or)},C=k=>{F!==void 0&&(window.clearTimeout(F),F=void 0),document.querySelectorAll("[data-agent-flash]").forEach(b=>{delete b.dataset.agentFlash});let H=()=>{let b=document.querySelector(`.task-row-card[data-task-id="${k}"]`);b&&(b.dataset.agentFlash="true");let N=document.getElementById("detailId"),d=document.getElementById("detailDrawer");if(d&&!d.classList.contains("hidden")&&N?.textContent===`#${k}`){let p=d.querySelector(".modal-detail-card");p&&(p.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{H(),window.setTimeout(H,160)}),F=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach(b=>{delete b.dataset.agentFlash}),F=void 0},Fr)},h=()=>{if(!r)return;let k=L(),{label:H,dotClass:b}=To(k),N=g?es(g.atUtc):"暂无",d=g?`${g.taskId?`#${g.taskId} `:""}${g.summary||g.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",p=R.length>0?R.slice(0,6).map(w=>`
          <button type="button" class="follow-event-row" data-follow-jump="${w.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${a(xo(w.actorKind))}</span>
              <span class="mono">${w.taskId?`#${w.taskId}`:"全局"}${w.revision?` · r${w.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${a(es(w.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${a(w.summary||w.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';r.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${b}"></i>
          <strong>Follow Agent · ${a(H)}</strong>
          <span class="tag mono">${a(k)}</span>
        </div>
        <button type="button" class="btn btn-xs ${o?"btn-primary":""}" id="followPopToggleBtn" data-follow-control="1">
          ${o?"关闭跟随":"开启跟随"}
        </button>
      </div>
      ${l&&o?`
        <div class="banner banner-warn" style="margin:6px 0;padding:7px 9px;font-size:11.5px;" data-follow-control="1">
          <div>检测到人工操作${v?`（${a(v)}）`:""}，已自动暂停镜头跟随（后台仍实时同步）。</div>
          <div style="margin-top:6px;">
            <button type="button" class="btn btn-primary btn-xs" id="followPopResumeBtn" data-follow-control="1">▶ 继续跟随</button>
          </div>
        </div>
      `:""}
      <div class="follow-pop-meta" data-follow-control="1">
        <div class="kv-k">当前仓库</div><div class="mono">${a(c||"-")} · 修订合计 r${m}</div>
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${f}</div>
        <div class="kv-k">最近提交</div><div>${a(N)} · <span class="text-muted">${a(d)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${fe("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${p}
      </div>
    `,r.querySelector("#followPopToggleBtn")?.addEventListener("click",w=>{w.stopPropagation(),K(!o)}),r.querySelector("#followPopResumeBtn")?.addEventListener("click",w=>{w.stopPropagation(),O()}),r.querySelector("#followPopReconnectBtn")?.addEventListener("click",w=>{w.stopPropagation(),e.onReconnect(),A("正在重新连接实时事件流...")}),r.querySelectorAll("[data-follow-jump]").forEach(w=>{w.addEventListener("click",U=>{U.stopPropagation();let V=Number(w.dataset.followJump);Number.isFinite(V)&&V>0&&(e.onLocateTask(V),C(V),e.onOpenTaskDetail(V))})})},W=(k="")=>{!o||l||(l=!0,v=k,$(),r&&!r.classList.contains("hidden")&&h(),P&&i&&!i.classList.contains("hidden")&&B(P,!0))},O=()=>{o=!0,l=!1,v="",So(!0),$(),r&&!r.classList.contains("hidden")&&h(),g?.taskId?(e.onLocateTask(g.taskId,g.targetType),C(g.taskId),B(g,!1)):A("已恢复 Follow Agent 实时跟随")},K=k=>{o=k,l=!1,v="",So(o),o||I(),$(),r&&!r.classList.contains("hidden")&&h(),A(o?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},Q=k=>{!o||l||js(k.target)||W("指针交互")},S=k=>{!o||l||js(k.target)||W("滚轮浏览")},E=k=>{!o||l||Ur.has(k.key)||js(k.target)||W("键盘输入")};return window.addEventListener("pointerdown",Q,{capture:!0,passive:!0}),window.addEventListener("wheel",S,{capture:!0,passive:!0}),window.addEventListener("keydown",E,{capture:!0,passive:!0}),$(),{getState:L,isEnabled:()=>o,setEnabled:K,resume:O,pause:W,setConnectionState(k){u=k,$(),r&&!r.classList.contains("hidden")&&h()},setRepoMeta(k){k.repoName!==void 0&&(c=k.repoName),typeof k.boardRevision=="number"&&(m=k.boardRevision),typeof k.latestSeq=="number"&&k.latestSeq>f&&(f=k.latestSeq),$(),r&&!r.classList.contains("hidden")&&h()},handleActivity(k){typeof k.seq=="number"&&k.seq>f&&(f=k.seq),R=[k,...R.filter(b=>b.seq!==k.seq)].slice(0,Nr);let H=qr.has((k.actorKind||"").toLowerCase());H&&(g=k),$(),r&&!r.classList.contains("hidden")&&h(),!(!o||!H)&&(l||(k.taskId&&(e.onLocateTask(k.taskId,k.targetType),C(k.taskId)),B(k,!1)))},handleResyncRequired(k){typeof k.latestSeq=="number"&&k.latestSeq>f&&(f=k.latestSeq),$(),r&&!r.classList.contains("hidden")&&h()},renderPopover:h,destroy(){window.removeEventListener("pointerdown",Q,{capture:!0}),window.removeEventListener("wheel",S,{capture:!0}),window.removeEventListener("keydown",E,{capture:!0}),D(),F!==void 0&&window.clearTimeout(F)}}}var Po="agentboard.theme",Vs=new Set,Xt=_r(),Bo=null,Eo=!1;function _r(){try{let e=window.localStorage.getItem(Po);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function zr(e){try{window.localStorage.setItem(Po,e)}catch{}}function Co(){return Xt}function zs(){return Xt==="light"||Xt==="dark"?Xt:Bo||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function _s(){let e=zs(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Xt,t.style.colorScheme=e;for(let n of Vs)n(e,Xt);return e}function Lo(){if(!Eo&&(Eo=!0,_s(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Xt==="system"&&_s()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Ao(e){return Xt=e,zr(e),_s()}function Ro(e){return Vs.add(e),()=>Vs.delete(e)}function Ks(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}function Do(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,o)=>{let l=i.name===t?1:0,v=o.name===t?1:0;if(l!==v)return v-l;let u=i.isAvailable?1:0,c=o.isAvailable?1:0;return u!==c?c-u:i.name.localeCompare(o.name)}).map(i=>{let o=i.displayName?.trim()||i.name,l=!!(t&&i.name===t),v=!!i.capabilities?.supportsLiveProbe,u=!!i.capabilities?.supportsDynamicModelSync,c=!!i.capabilities?.supportsConnectionConfig,m=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${a(i.transportKind)}</span>`:"",f=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",g=v||u||c?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${v?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(i.name)}" title="探活检查 ${a(o)} 连接状态">探活</button>`:""}
           ${u?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(i.name)}" title="刷新并同步 ${a(o)} 可用模型列表">刷新模型</button>`:""}
           ${c?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${a(o)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${i.isAvailable?"tag-hash":"tag-warn"}" title="${a(i.statusSummary)}">
              ${a(o)}: ${i.isAvailable?"就绪":"未连"}
            </span>
            ${f}
            ${m}
          </div>
          ${g}
        </div>
        ${i.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(i.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Ho(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function Kr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function Gr(e){return`pwsh -File "${e}"`}function Jr(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function Wo(e,t,n="auto"){let s=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,o=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,v=e.offsetHeight||0,c=n==="left"||n==="auto"&&s.left+s.width/2<r/2?s.left:s.right-l,m=Math.max(o,r-l-o),f=Math.max(o,Math.min(c,m));e.style.left=`${Math.round(f)}px`,e.style.right="auto";let g=s.bottom+6,R=g;if(v>0&&g+v>i-o&&s.top-v-6>=o)R=s.top-v-6;else{let F=v>0?Math.min(v,i-o*2):Math.min(200,i-o*2),T=Math.max(o,i-F-o);R=Math.max(o,Math.min(g,T))}e.style.top=`${Math.round(R)}px`}function Gs(e,t,n){let s=t.mergeQueue,r=t.testQueue,i=s?.active,o=s?.queued||[],l=r?.running||[],v=r?.queued||[],u=r?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,c=!!(t.snapshot?.queuesPaused||s?.queuesPaused||r?.queuesPaused),m=!!t.snapshot?.hibernateActive,f=i?l.find(h=>h.taskId===i.taskId&&h.kind==="MergeVerify"):void 0,g=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${a(i.taskTitle)}</strong></span>
         </div>
         ${cs(i,void 0,f)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',R=o.length>0?o.map(h=>`
        <div class="queue-entry" data-pop-task="${h.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${h.queuePosition}</strong> <span class="task-key task-key-sm">#${h.taskId}</span> ${a(h.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${h.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${h.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${h.estimatedWaitMs?`<span class="text-muted">预计等 ~${ze(h.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${h.priority}</span>
          </div>
        </div>
      `).join(""):"",F=l.length>0?l.map(h=>`
        <div class="queue-entry" data-pop-task="${h.taskId}">
          <div class="queue-entry-head">
            <span><span class="task-key task-key-sm">#${h.taskId}</span> <strong>${a(h.taskTitle)}</strong></span>
          </div>
          ${Nn(h,"Running",!1)}
        </div>
      `).join(""):'<div class="empty-col" style="padding:10px;">当前无运行中的托管测试</div>',T=v.length>0?v.map(h=>`
        <div class="queue-entry" data-pop-task="${h.taskId}">
          <div class="queue-entry-head">
            <span><strong>第 ${h.queuePosition} 位</strong> <span class="task-key task-key-sm">#${h.taskId}</span> ${a(h.taskTitle)}</span>
            <span class="test-progress-meta">${h.estimatedRemainingMs?`约等 ~${ze(h.estimatedRemainingMs)}`:a(h.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",P=c&&!m?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",L=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${s.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",$=(r?.diagnostics||[]).filter(h=>h.severity==="Warning"||h.severity==="Error"),D=$.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${$.length} 项测试效能告警：${a($[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${l.length}/${u}</span>
        <button type="button" class="btn btn-xs ${c?"btn-primary":""}" id="popToggleQueuesPausedBtn" ${m?"disabled":""}>${c?"▶ 恢复队列":"⏸ 暂停队列"}</button>
        ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popOpenProfilerBtn">🧪 测试画像</button>':""}
      </div>
    </div>
    ${P}
    ${L}
    ${D}
    <div class="queue-grid">
      <div class="queue-col">
        <div class="queue-col-head">
          <span>串行合并流水线</span>
          <span class="column-count">${(i?1:0)+o.length}</span>
        </div>
        ${g}
        ${R?`<div class="text-muted" style="margin-top:4px;">等待顺位（${o.length}）</div>${R}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${l.length}/${u} · 队 ${v.length}</span>
        </div>
        ${F}
        ${T?`<div class="text-muted" style="margin-top:4px;">排队名单（${v.length}）</div>${T}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(h=>{h.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(h.dataset.popTask))}});let I=e.querySelector("#popToggleQueuesPausedBtn");I&&!m&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!c)});let B=e.querySelector("#popResumeQueuesBtn");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let C=e.querySelector("#popUnlockMergeBtn");if(C&&s?.mergeLockTaskId){let h=s.mergeLockTaskId;C.onclick=()=>{(async()=>await Fe(`确定手动解除工单 #${h} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let h of["popOpenProfilerBtn","popBannerProfilerBtn"]){let W=e.querySelector(`#${h}`);W&&n.onOpenTestProfilerModal&&(W.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ps(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:i,testQueue:o}=t,l=t.hasActiveRepository!==!1&&!!r,v=r?.maxConcurrency??8,u=o?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,c=Math.max(1,r?.totalLogicalProcessors??16),m=r?.testMaxCpuCores??0,f=m>0&&m<c?`${m}/${c}`:`不限(${c})`,g=(i||[]).find(b=>b.name==="antigravity"),R=e.dataset.antigravityConnectOpen==="1",F=Kr(t),T=Gr(F),P=Jr(F),L=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",$=Do(i,L,R),D=l&&r?`
      <div class="resource-row">
        <div>
          <div style="font-size:12px;font-weight:600;">AI 会话运行槽上限</div>
          <div class="text-muted">当前占槽 ${r.activeSlotCount} 个</div>
        </div>
        <div class="stepper">
          <button type="button" class="btn btn-sm" id="resDecConc">-</button>
          <span class="stepper-val">${v}</span>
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
          <span class="stepper-val">${f}</span>
          <button type="button" class="btn btn-sm" id="resIncCores">+</button>
        </div>
      </div>
    `:'<div class="text-muted" style="font-size:11.5px;padding:4px 0 8px;">当前未选择 Git 仓库，添加或新建仓库后可调节该仓库的运行槽与验证并发。</div>';e.innerHTML=`
    <div class="section-head" style="margin-bottom:8px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">⚙ 并发与运行环境</h3>
      <span class="text-muted">${l&&r?`${a(r.repositoryName)} (${a(r.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${D}
    ${Qr(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${L?`<span class="text-muted" style="font-size:11px;">默认：${a(L)}</span>`:""}
      </div>
      ${$}
      ${g?`
      <div id="resAntigravityForm" class="${R?"":"hidden"}" style="margin-top:8px;padding:8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
          <span style="font-size:11px;font-weight:600;">Antigravity 连接配置（可选）</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="btn btn-xs" id="resCopyChatPromptBtn" title="${a(P)}">复制对话指令</button>
            <button type="button" class="btn btn-xs" id="resCopySyncCmdBtn" title="${a(T)}">复制脚本命令</button>
          </div>
        </div>
        <div class="text-muted" style="font-size:11px;margin-bottom:6px;line-height:1.45;">
          仅当使用 Antigravity 时需要配置：可复制对话指令到 Antigravity 对话中同步，或手动填入地址与令牌：
        </div>
        <div style="font-size:10px;padding:4px 6px;margin-bottom:6px;border-radius:4px;background:var(--surface-inset);border:1px solid var(--border-subtle);word-break:break-all;user-select:all;font-family:var(--font-mono, monospace);" title="同步脚本绝对路径">
          ${a(F)}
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
  `;let I=e.querySelector("#resDecConc");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,v-1))});let B=e.querySelector("#resIncConc");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,v+1))});let C=e.querySelector("#resDecTest");C&&(C.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,u-1))});let h=e.querySelector("#resIncTest");h&&(h.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,u+1))});let W=e.querySelector("#resDecCores");W&&(W.onclick=()=>{if(c<=1)return;let b=m<=0||m>=c?c-1:Math.max(1,m-1);n.onUpdateRuntime(void 0,void 0,void 0,b)});let O=e.querySelector("#resIncCores");O&&(O.onclick=()=>{if(m<=0||m>=c)return;let b=m+1>=c?0:m+1;n.onUpdateRuntime(void 0,void 0,void 0,b)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach(b=>{b.onclick=()=>{let N=b.dataset.presetId||"";!N||!n.onApplyPerformancePreset||(b.disabled=!0,n.onApplyPerformancePreset(N).finally(()=>{b.disabled=!1}))}});let K=e.querySelector("#resProbeAntigravityBtn");K&&(K.onclick=()=>{n.onProbeAntigravity&&(K.disabled=!0,K.textContent="检测中...",n.onProbeAntigravity().finally(()=>{K.disabled=!1,K.textContent="重连检测"}))});let Q=e.querySelector("#resToggleConnectBtn"),S=e.querySelector("#resAntigravityForm");Q&&S&&(Q.onclick=()=>{let b=S.classList.contains("hidden");e.dataset.antigravityConnectOpen=b?"1":"0",S.classList.toggle("hidden",!b),Q.textContent=b?"收起配置":"连接配置"});let E=e.querySelector("#resCopyChatPromptBtn");E&&(E.onclick=()=>{navigator.clipboard?.writeText(P).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${P}`)})});let k=e.querySelector("#resCopySyncCmdBtn");k&&(k.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${T}`)})});let H=e.querySelector("#resAgSubmitBtn");H&&(H.onclick=()=>{if(!n.onConnectAntigravity)return;let b=e.querySelector("#resAgAddress")?.value.trim()??"",N=e.querySelector("#resAgToken")?.value.trim()??"",d=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!b||!N){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}H.disabled=!0,H.textContent="连接中...",n.onConnectAntigravity({lsAddress:b,csrfToken:N,projectId:d||void 0}).then(p=>{p?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{H.disabled=!1,H.textContent="连接"})}),Ho(e,n)}function Qr(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",s=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",r=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(i.id)}" title="${a(i.description||i.name)}">${a(i.name)}</button>`).join("");return`
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">
        <div>
          <div style="font-size:12px;font-weight:600;">性能计划 · 最大 CPU ${a(n)}</div>
          <div class="text-muted" style="font-size:11px;">${a(s)}</div>
        </div>
        <button type="button" class="btn btn-sm" id="resOpenPerfPlanBtn">⚙ 管理计划</button>
      </div>
      ${r?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${r}</div>`:""}
    </div>
  `}var Fo=!1,Ce=null;function Un(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function ms(e){if(!Ce)return;let t=Ce.resolve;Ce=null,Te("pathPickerModal"),t(e)}async function Bt(e){if(!Ce)return;let t=Un();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Ce.transport.browseFileSystem({path:e,mode:Ce.mode,includeHidden:Ce.includeHidden});if(!Ce)return;Ce.lastResult=n,Ce.currentPath=n.currentPath||"",Ce.mode==="directory"&&(Ce.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Qs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${a(n.message)}</div>`}}function Qs(){if(!Ce||!Ce.lastResult)return;let e=Un(),t=Ce.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Ce.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let o=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${a(i.fullPath)}" title="${a(i.fullPath)}">${fe(o,12)}<span>${a(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{Bt(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${fe("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,o,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${o===l.length-1?"is-active":""}" data-pp-crumb="${a(i.fullPath)}" title="${a(i.fullPath)}">${a(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let o=i.dataset.ppCrumb||"";Bt(o==="__roots__"?"__roots__":o)}});let s=Ce.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(i=>!s||i.name.toLowerCase().includes(s));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=r.map(i=>{let o=!!(Ce?.selectedPath&&Ce.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),l=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",v=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",u=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",c=i.isDirectory||Ce?.mode==="all"?`<button type="button" class="btn btn-xs ${o?"btn-primary":""}" data-pp-select="${a(i.fullPath)}">选中</button>`:"",m=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${o?"is-selected":""}" data-pp-row="${a(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${fe(l,15)}</span>
              <span class="path-entry-name" title="${a(i.fullPath)}">${a(i.name)}</span>
              ${v}
            </div>
            <div class="path-entry-actions">
              ${u}
              ${m}
              ${c}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let o=i.dataset.ppRow||"",l=i.dataset.ppDir==="1";i.onclick=()=>{Ce&&(l?Bt(o):(Ce.selectedPath=o,Js(),Qs()))},i.ondblclick=()=>{Ce&&(!l||Ce.mode==="directory")&&ms(o)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=o=>{o.stopPropagation(),Ce&&(Ce.selectedPath=i.dataset.ppSelect||"",Js(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let v=(l.dataset.ppRow||"").toLowerCase()===Ce?.selectedPath.toLowerCase();l.classList.toggle("is-selected",v)}))}})),Js()}function Js(){if(!Ce)return;let e=Un(),t=Ce.selectedPath||Ce.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function Yr(){if(Fo)return;Fo=!0;let e=Un();We({id:"pathPickerModal",onClose:()=>{if(Ce){let n=Ce.resolve;Ce=null,n(null)}}}),e.closeBtn.onclick=()=>ms(null),e.cancelBtn.onclick=()=>ms(null),e.confirmBtn.onclick=()=>{let n=Ce?.selectedPath||Ce?.currentPath||"";n&&ms(n)},e.goBtn.onclick=()=>{Bt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Bt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Ce?.lastResult&&Bt(Ce.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Bt("__roots__")},e.refreshBtn.onclick=()=>{Ce&&Bt(Ce.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Ce&&(Ce.includeHidden=e.hiddenCb.checked,Bt(Ce.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Ce&&(Ce.filterText=e.filterInput.value,Qs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Ce||!Ce.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){A("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await Ce.transport.createDirectory(Ce.currentPath,n);e.newFolderWrap.classList.add("hidden"),A(`已创建目录：${s.name}`),await Bt(s.fullPath)}catch(s){A(`创建目录失败：${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function Xr(e,t={}){Yr(),Ce&&(Ce.resolve(null),Ce=null);let n=Un();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{Ce={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Re("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Bt(t.initialPath?.trim()||void 0)})}function jn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(s,e),s.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${fe("folder",13)}<span>选择路径</span>`,i.onclick=()=>{Xr(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(o=>{o&&(e.value=o,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(i)}function Zr(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function Oo(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function No(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${a(t)}">原地备份</span>`}return""}function fs(e,t,n){let s=t.repositories||[],r=t.activeRepositoryId||null,i=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':s.map(o=>{let l=!!(r&&o.id===r),v=o.exists?o.loadError?'<span class="tag tag-warn">加载异常</span>':o.runningTaskCount>0||o.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${o.runningTaskCount}${o.mergeQueuedCount>0?` · 合并 ${o.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${o.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${a(o.id)}" title="${a(o.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"✓ ":""}${a(o.name)} <span class="text-muted" style="font-weight:400;">· ${a(o.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${Oo(o.vcsKind)}
              ${No(o)}
              ${(o.defaultAllowedScopes?.length??0)>0?`<span class="tag" title="默认允许范围：${a(o.defaultAllowedScopes.join(", "))}">限范围</span>`:""}
              ${o.requireWalkthroughByDefault?'<span class="tag tag-warn" title="该仓库已开启强制 Walkthrough">需WT</span>':""}
              ${o.requireParentAuditRound===!1?'<span class="tag" title="该仓库已关闭父单独立审计轮次">免审计</span>':""}
              ${v}
            </div>
          </div>
          <div class="repo-switcher-path mono">${a(o.path)}</div>
        </button>
      `}).join("");e.innerHTML=`
    <div class="section-head" style="margin-bottom:6px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);display:flex;align-items:center;gap:6px;">${fe("folder",14)}<span>切换 Git 仓库</span></h3>
      <span class="text-muted">${s.length} 个已登记</span>
    </div>
    <div class="repo-switcher-list">${i}</div>
    <div class="repo-switcher-footer">
      <button type="button" class="btn btn-primary btn-sm" id="popAddRepoBtn">${fe("plus",13)}<span>添加 / 新建仓库</span></button>
      <button type="button" class="btn btn-sm" id="popOpenUserConfigBtn">${fe("sliders",13)}<span>用户配置</span></button>
    </div>
  `,e.querySelectorAll("[data-switch-repo]").forEach(o=>{o.onclick=()=>{let l=o.dataset.switchRepo||"";if(!l||l===r){e.classList.add("hidden");return}o.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function qo(e,t,n,s){let r=t.adapters||[],i=t.userConfig,o=i?.defaultAdapter||"auto",l=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",v=[`<option value="auto"${o==="auto"?" selected":""}>自动选择可用运行环境${l?`（当前：${a(l)}）`:""}</option>`,...r.map(T=>{let P=T.displayName||T.name,L=T.isAvailable?"就绪":"未连";return`<option value="${a(T.name)}"${o===T.name?" selected":""}>${a(P)} (${L})</option>`})].join(""),u=r.map(T=>`
    <span class="tag ${T.isAvailable?"tag-hash":""}" title="${a(T.statusSummary)}">
      ${a(T.displayName||T.name)}: ${T.isAvailable?"就绪":"未连"}
    </span>
  `).join("");e.className="tree-page",e.innerHTML=`
    <div class="empty-workspace-wrap">
      <div class="empty-workspace-hero">
        <h2>欢迎使用 AgentBoard 多仓库编排看板</h2>
        <p class="text-muted">当前以无仓库模式启动。每个 Git 仓库拥有独立隔离的工单数据库、附件与工作树，你可以随时添加多个仓库并在顶栏一键切换。</p>
        ${i?.configFilePath?`<div class="text-muted mono" style="font-size:11px;margin-top:6px;">用户配置文件：${a(i.configFilePath)}</div>`:""}
      </div>

      <div class="empty-workspace-grid">
        <form id="emptyAddRepoForm" class="empty-workspace-card">
          <h3>${fe("folder",15)}<span>添加已有本地 Git 仓库</span></h3>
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
          <h3>${fe("folder-plus",15)}<span>新建本地 Git 仓库</span></h3>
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
          <h3 style="margin:0;font-size:13px;">${fe("bot",15)}<span>逐用户默认执行环境与模型档位（Harness）</span></h3>
          <div class="card-meta">${u||'<span class="text-muted">暂无适配器</span>'}</div>
        </div>
        <form id="emptyUserPrefForm" class="field-row" style="align-items:flex-end;">
          <label class="field" style="flex:1.2;">
            <span>默认执行环境</span>
            <select id="emptyPrefAdapter">${v}</select>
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
          <h3 style="margin:0;font-size:13px;">${fe("zap",15)}<span>无仓库工作流能力（Global / Builtin &amp; session_local）</span></h3>
          <div class="action-bar">
            <button type="button" id="emptyOpenSessionLocalBtn" class="btn btn-primary btn-sm">⚡ 轻量活跃流程 (session_local)</button>
            <button type="button" id="emptyOpenWorkflowLibBtn" class="btn btn-sm">打开流程库</button>
          </div>
        </div>
        <p class="text-muted" style="font-size:12px;margin:0;">无需关联 Git 仓库即可浏览与编辑全局/内置工作流模板，或启动并审批轻量级 session_local (wfl_*) 运行。</p>
      </div>
    </div>
  `,jn(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),jn(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let c=e.querySelector("#emptyAddRepoForm");c.onsubmit=T=>{T.preventDefault();let P=e.querySelector("#emptyAddRepoBtn"),L=e.querySelector("#emptyAddRepoPath").value.trim(),$=e.querySelector("#emptyAddRepoName").value.trim(),D=e.querySelector("#emptyAddRepoBranch").value.trim(),I=e.querySelector("#emptyAddInitGit").checked;L&&(P.disabled=!0,P.textContent="添加中...",n.addOrCreateRepository({path:L,name:$||void 0,baseBranch:D||void 0,createDirectory:!1,initializeGit:I,createInitialCommit:!0,activate:!0}).then(async B=>{A(`已添加仓库：${B.repository.name}`),await s.onRepositoryChanged()}).catch(B=>{A(`添加仓库失败：${B.message}`)}).finally(()=>{P.disabled=!1,P.textContent="添加并进入看板"}))};let m=e.querySelector("#emptyCreateRepoForm");m.onsubmit=T=>{T.preventDefault();let P=e.querySelector("#emptyCreateRepoBtn"),L=e.querySelector("#emptyCreateRepoPath").value.trim(),$=e.querySelector("#emptyCreateRepoName").value.trim(),D=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",I=e.querySelector("#emptyCreateInitCommit").checked;L&&(P.disabled=!0,P.textContent="创建中...",n.addOrCreateRepository({path:L,name:$||void 0,baseBranch:D,createDirectory:!0,initializeGit:!0,createInitialCommit:I,activate:!0}).then(async B=>{A(`已新建并切换到仓库：${B.repository.name}`),await s.onRepositoryChanged()}).catch(B=>{A(`新建仓库失败：${B.message}`)}).finally(()=>{P.disabled=!1,P.textContent="新建并进入看板"}))};let f=e.querySelector("#emptyUserPrefForm"),g=e.querySelector("#emptyPrefAdapter"),R=e.querySelector("#emptyPrefModelHost"),F=ft(R,{transport:n,boardState:t,adapterName:g.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});g.onchange=()=>{F.setState({adapterName:g.value})},f.onsubmit=T=>{T.preventDefault();let P=g.value,L=F.getValue();n.updateUserConfig({defaultAdapter:P,defaultModel:L}).then(async()=>{A("已保存逐用户默认执行环境配置"),await s.onUserConfigUpdated()}).catch($=>{A(`保存失败：${$.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{s.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{s.onOpenWorkflowLibrary?.()})}function Uo(e,t){let n=document.getElementById("repoManagerBody"),s=document.getElementById("repoMgrTabReposBtn"),r=document.getElementById("repoMgrTabUserBtn"),i="repos",o=null,l=[],v=null,u=null,c=[],m=()=>{for(let P of c)P.destroy();c=[]},f=()=>{m(),Te("repoManagerModal")};We({id:"repoManagerModal",onClose:f}),document.getElementById("closeRepoManagerBtn").onclick=f,s.onclick=()=>{i="repos";try{R()}catch(P){A(`渲染仓库配置面板失败：${P.message}`)}},r.onclick=()=>{i="user";try{R()}catch(P){A(`渲染仓库配置面板失败：${P.message}`)}};async function g(P){o=P;try{let L=await e.listRepositories();l=L.repositories||[],v=L.activeRepositoryId||null,u=L.userConfig||P?.userConfig||null}catch{l=P?.repositories||[],v=P?.activeRepositoryId||null,u=P?.userConfig||null}try{R()}catch(L){A(`渲染仓库配置面板失败：${L.message}`)}}function R(){s.classList.toggle("active",i==="repos"),r.classList.toggle("active",i==="user"),i==="repos"?F():T()}function F(){m();let P=o?.adapters||[],L=l.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':l.map(I=>{let B=!!(v&&I.id===v),C=I.configuredDefaultAdapter||"",h=[`<option value=""${C?"":" selected"}>跟随用户默认${u?.effectiveDefaultAdapter?`（${a(u.effectiveDefaultAdapter)}）`:""}</option>`,...P.map(Q=>{let S=Q.displayName||Q.name;return`<option value="${a(Q.name)}"${C.toLowerCase()===Q.name.toLowerCase()?" selected":""}>${a(S)}（${Q.isAvailable?"就绪":"未连"}）</option>`})].join(""),W=!!(I.configuredDefaultAdapter||I.configuredDefaultModel),O=I.effectiveDefaultAdapter||u?.effectiveDefaultAdapter||"-",K=I.effectiveDefaultModel||u?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${B?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(I.name)}</strong>
                <span class="tag">${a(I.baseBranch||"main")}</span>
                ${Oo(I.vcsKind)}
                ${No(I)}
                ${W?`<span class="tag tag-plan" title="仓库级模型覆写：${a(O)} / ${a(K)}">仓级模型</span>`:""}
                ${B?'<span class="tag tag-hash">当前活跃</span>':""}
                ${I.exists?"":'<span class="tag tag-warn">目录不存在</span>'}
                ${I.loadError?`<span class="tag tag-warn" title="${a(I.loadError)}">异常</span>`:""}
                <span class="text-muted" style="font-size:11px;">活跃 ${I.activeTaskCount} · 运行 ${I.runningTaskCount}</span>
              </div>
              <div class="text-muted mono" style="font-size:11px;margin-top:3px;word-break:break-all;">代码目录：${a(I.path)}</div>
              <div class="text-muted mono" style="font-size:10.5px;margin-top:2px;word-break:break-all;">隔离数据：${a(I.dataDirectory)}</div>
              <div class="field-row" style="margin-top:8px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>仓库默认执行环境</span>
                  <select data-mgr-default-adapter="${a(I.id)}">${h}</select>
                </label>
                <div class="field" style="flex:1.45;min-width:190px;font-size:11.5px;">
                  <span>仓库默认模型（可选，支持 Pro / Flash / Lite）</span>
                  <div data-mgr-default-model-host="${a(I.id)}"></div>
                </div>
                <div class="action-bar" style="flex-shrink:0;padding-bottom:1px;">
                  <button type="button" class="btn btn-sm" data-mgr-save-model="${a(I.id)}" title="保存此仓库默认模型并自动同步未开始工单">保存模型</button>
                  ${W?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${a(I.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${a(O)}</code> / <code>${a(K)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
              <label class="checkbox-inline" style="margin-top:6px;font-size:11.5px;">
                <input type="checkbox" data-mgr-wt-toggle="${a(I.id)}" ${I.requireWalkthroughByDefault?"checked":""} />
                <span>强制要求 Walkthrough（关闭工单前必交总结文档，默认关闭）</span>
              </label>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-audit-toggle="${a(I.id)}" ${I.requireParentAuditRound!==!1?"checked":""} />
                <span>父单收尾前启用独立审计轮次（须派独立子代理循环审查完整改动、清理技术债与程序边界直到共识，默认开启）</span>
              </label>
              <div class="field-row" style="margin-top:6px;gap:8px;align-items:end;flex-wrap:wrap;">
                <label class="field" style="flex:1;min-width:140px;font-size:11.5px;">
                  <span>最低审阅策略（ReviewPolicy）</span>
                  <select data-mgr-review-policy="${a(I.id)}">
                    <option value="Agent"${(I.reviewPolicy||"Agent")==="Agent"?" selected":""}>Agent（仅需 AI 审阅 · 默认）</option>
                    <option value="None"${I.reviewPolicy==="None"?" selected":""}>None（无需审阅）</option>
                    <option value="RequiredHuman"${I.reviewPolicy==="RequiredHuman"?" selected":""}>RequiredHuman（必须人工审阅）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:150px;font-size:11.5px;">
                  <span>范围校验模式</span>
                  <select data-mgr-scope-mode="${a(I.id)}">
                    <option value="EnforceWhenDeclared"${(I.scopeEnforcement||"EnforceWhenDeclared")==="EnforceWhenDeclared"?" selected":""}>EnforceWhenDeclared（声明即强制 · 默认）</option>
                    <option value="RequireScope"${I.scopeEnforcement==="RequireScope"?" selected":""}>RequireScope（全员必须声明范围）</option>
                    <option value="WarnOnly"${I.scopeEnforcement==="WarnOnly"?" selected":""}>WarnOnly（仅警告不阻断）</option>
                    <option value="Off"${I.scopeEnforcement==="Off"?" selected":""}>Off（关闭范围校验）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:155px;font-size:11.5px;">
                  <span>工作区隔离策略</span>
                  <select data-mgr-isolation-mode="${a(I.id)}">
                    <option value="Auto"${(I.workspaceIsolationMode||"Auto")==="Auto"?" selected":""}>Auto（按体积自动选择 · 默认）</option>
                    <option value="Isolated"${I.workspaceIsolationMode==="Isolated"?" selected":""}>Isolated（强制完整隔离）</option>
                    <option value="InPlaceBackup"${I.workspaceIsolationMode==="InPlaceBackup"?" selected":""}>InPlaceBackup（原地备份 · 串行）</option>
                  </select>
                </label>
                <label class="field" style="flex:1;min-width:170px;font-size:11.5px;">
                  <span>工作流草稿审批策略</span>
                  <select data-mgr-draft-approval-policy="${a(I.id)}">
                    <option value="AutoPromote"${(I.workflowDraftApprovalPolicy||"AutoPromote")==="AutoPromote"?" selected":""}>AutoPromote（默认自动批准并晋升）</option>
                    <option value="AutoApproveTrial"${I.workflowDraftApprovalPolicy==="AutoApproveTrial"?" selected":""}>AutoApproveTrial（自动放行试用 · 人工晋升）</option>
                    <option value="RequireManualApproval"${I.workflowDraftApprovalPolicy==="RequireManualApproval"?" selected":""}>RequireManualApproval（严格人工审批）</option>
                  </select>
                </label>
              </div>
              <label class="checkbox-inline" style="margin-top:4px;font-size:11.5px;">
                <input type="checkbox" data-mgr-self-expand="${a(I.id)}" ${I.allowAgentSelfExpandScope?"checked":""} />
                <span>允许子代理/MCP 自批扩范围（AllowAgentSelfExpandScope，默认关闭）</span>
              </label>
              <div style="display:flex;gap:6px;align-items:end;margin-top:6px;">
                <label class="field" style="flex:1;font-size:11.5px;">
                  <span>默认允许修改范围（defaultAllowedScopes，留空即不限制；目录请带 /** 或末尾 /）</span>
                  <input type="text" class="mono" data-mgr-scopes-input="${a(I.id)}" value="${a((I.defaultAllowedScopes||[]).join(", "))}" placeholder="留空不设限制；例如 Src/**, Docs/, docs/*.md（逗号分隔）" />
                </label>
                <button type="button" class="btn btn-sm" data-mgr-save-scopes="${a(I.id)}">保存范围</button>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
              ${B?"":`<button type="button" class="btn btn-sm btn-primary" data-mgr-switch="${a(I.id)}">切换</button>`}
              <button type="button" class="btn btn-sm btn-danger" data-mgr-remove="${a(I.id)}" data-mgr-name="${a(I.name)}">移除</button>
            </div>
          </div>
        `}).join("");n.innerHTML=`
      <div class="stack-sm">
        <div class="section-head">
          <h3 style="margin:0;font-size:13px;">已登记仓库列表（各仓库数据库、附件与 Worktree 严格隔离）</h3>
          <span class="text-muted">${l.length} 个仓库</span>
        </div>
        <div class="repo-mgr-list">${L}</div>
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
    `;for(let I of l){let B=n.querySelector(`[data-mgr-default-adapter="${CSS.escape(I.id)}"]`),C=n.querySelector(`[data-mgr-default-model-host="${CSS.escape(I.id)}"]`),h=n.querySelector(`[data-mgr-save-model="${CSS.escape(I.id)}"]`),W=n.querySelector(`[data-mgr-reset-model="${CSS.escape(I.id)}"]`);if(!B||!C||!h)continue;let O=ft(C,{transport:e,boardState:o,adapterName:B.value||"auto",value:I.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});c.push(O),B.onchange=()=>{O.setState({adapterName:B.value||"auto"})},h.onclick=()=>{h.disabled=!0,h.textContent="保存中...",e.updateRepositorySettings(I.id,{defaultAdapter:B.value,defaultModel:O.getValue()}).then(async K=>{l=K.repositories||l;let Q=K.syncedTaskCount??0,S=Q>0?`（已同步更新 ${Q} 个未开始工单）`:"";A(`已保存「${K.repository.name}」默认模型配置${S}`),await t.onUserConfigUpdated(),F()}).catch(K=>{A(`保存仓库模型配置失败：${K.message}`)}).finally(()=>{h.disabled=!1,h.textContent="保存模型"})},W&&(W.onclick=()=>{W.disabled=!0,e.updateRepositorySettings(I.id,{defaultAdapter:"",defaultModel:""}).then(async K=>{l=K.repositories||l;let Q=K.syncedTaskCount??0,S=Q>0?`（已同步更新 ${Q} 个未开始工单）`:"";A(`已恢复「${K.repository.name}」跟随用户默认模型${S}`),await t.onUserConfigUpdated(),F()}).catch(K=>{A(`恢复默认失败：${K.message}`)}).finally(()=>{W.disabled=!1})})}n.querySelectorAll("[data-mgr-wt-toggle]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrWtToggle||"";if(!B)return;let C=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{requireWalkthrough:C}).then(async h=>{l=h.repositories||l,A(`已为仓库「${h.repository.name}」${C?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!C,A(`更新仓库 Walkthrough 开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-audit-toggle]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrAuditToggle||"";if(!B)return;let C=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{requireParentAuditRound:C}).then(async h=>{l=h.repositories||l,A(`已为仓库「${h.repository.name}」${C?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!C,A(`更新父单独立审计开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-review-policy]").forEach(I=>{let B=I.dataset.mgrReviewPolicy||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,W=I.dataset.prev||"Agent";I.disabled=!0,e.updateRepositorySettings(B,{reviewPolicy:h}).then(async O=>{l=O.repositories||l,I.dataset.prev=h,A(`已将「${O.repository.name}」最低审阅策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(O=>{I.value=W,A(`更新审阅策略失败：${O.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-scope-mode]").forEach(I=>{let B=I.dataset.mgrScopeMode||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,W=I.dataset.prev||"EnforceWhenDeclared";I.disabled=!0,e.updateRepositorySettings(B,{scopeEnforcement:h}).then(async O=>{l=O.repositories||l,I.dataset.prev=h,A(`已将「${O.repository.name}」范围校验模式设为 ${h}`),await t.onUserConfigUpdated()}).catch(O=>{I.value=W,A(`更新范围校验模式失败：${O.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-isolation-mode]").forEach(I=>{let B=I.dataset.mgrIsolationMode||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,W=I.dataset.prev||"Auto";I.disabled=!0,e.updateRepositorySettings(B,{workspaceIsolationMode:h}).then(async O=>{l=O.repositories||l,I.dataset.prev=h,A(`已将「${O.repository.name}」隔离策略设为 ${h}`),await t.onUserConfigUpdated(),await g(o)}).catch(O=>{I.value=W,A(`更新隔离策略失败：${O.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-draft-approval-policy]").forEach(I=>{let B=I.dataset.mgrDraftApprovalPolicy||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,W=I.dataset.prev||"AutoPromote";I.disabled=!0,e.updateRepositorySettings(B,{workflowDraftApprovalPolicy:h}).then(async O=>{l=O.repositories||l,I.dataset.prev=h,A(`已将「${O.repository.name}」工作流草稿审批策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(O=>{I.value=W,A(`更新工作流草稿审批策略失败：${O.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-self-expand]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrSelfExpand||"";if(!B)return;let C=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{allowAgentSelfExpandScope:C}).then(async h=>{l=h.repositories||l,A(`已为「${h.repository.name}」${C?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!C,A(`更新自批扩范围开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-save-scopes]").forEach(I=>{let B=I.dataset.mgrSaveScopes||"",C=n.querySelector(`[data-mgr-scopes-input="${CSS.escape(B)}"]`),h=()=>{if(!B||!C)return;let W=Zr(C.value);I.disabled=!0,I.textContent="保存中...",e.updateRepositorySettings(B,{defaultAllowedScopes:W}).then(async O=>{l=O.repositories||l;let K=O.repository.defaultAllowedScopes||[];C.value=K.join(", "),A(K.length>0?`已保存「${O.repository.name}」默认允许范围（${K.length} 条）`:`已清空「${O.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(O=>{A(`保存默认范围失败：${O.message}`)}).finally(()=>{I.disabled=!1,I.textContent="保存范围"})};I.onclick=h,C&&(C.onkeydown=W=>{W.key==="Enter"&&(W.preventDefault(),h())})}),n.querySelectorAll("[data-mgr-switch]").forEach(I=>{I.onclick=()=>{let B=I.dataset.mgrSwitch||"";B&&(I.disabled=!0,e.switchRepository(B).then(async C=>{A(`已切换仓库：${C.repository.name}`),f(),await t.onRepositoryChanged()}).catch(C=>{A(`切换失败：${C.message}`),I.disabled=!1}))}}),n.querySelectorAll("[data-mgr-remove]").forEach(I=>{I.onclick=()=>{let B=I.dataset.mgrRemove||"",C=I.dataset.mgrName||B;B&&(async()=>{if(await Fe(`确定将仓库「${C}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(B,!1),A(`已移除仓库登记：${C}`),await t.onRepositoryChanged(),await g(o)}catch(W){let O=W.message;if(O.includes("force=true"))try{if(!await Fe(`${O}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(B,!0),A(`已强制移除仓库登记：${C}`),await t.onRepositoryChanged(),await g(o)}catch(K){A(`强制移除失败：${K.message}`)}else A(`移除失败：${O}`)}})()}});let $=n.querySelector("#mgrRepoPath");jn($,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let D=n.querySelector("#mgrAddRepoForm");D.onsubmit=I=>{I.preventDefault();let B=n.querySelector("#mgrAddRepoSubmitBtn"),C=n.querySelector("#mgrRepoPath").value.trim(),h=n.querySelector("#mgrRepoName").value.trim(),W=n.querySelector("#mgrRepoBranch").value.trim(),O=n.querySelector("#mgrVcsKind")?.value||"Auto",K=n.querySelector("#mgrIsolationMode")?.value||"Auto",Q=n.querySelector("#mgrCreateDir").checked,S=n.querySelector("#mgrInitGit").checked||Q&&(O==="Auto"||O==="Git"),E=n.querySelector("#mgrInitCommit").checked;C&&(B.disabled=!0,B.textContent="处理中...",e.addOrCreateRepository({path:C,name:h||void 0,baseBranch:W||void 0,vcsKind:O,workspaceIsolationMode:K,createDirectory:Q,initializeGit:S,createInitialCommit:E,activate:!0}).then(async k=>{A(`已登记并切换到仓库：${k.repository.name}`),f(),await t.onRepositoryChanged()}).catch(k=>{A(`登记仓库失败：${k.message}`)}).finally(()=>{B.disabled=!1,B.textContent="+ 登记并切换"}))}}function T(){m();let P=u,L=o?.adapters||[],$=P?.defaultAdapter||"auto",D=P?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"",I=[`<option value="auto"${$==="auto"?" selected":""}>自动选择可用运行环境${D?`（当前生效：${a(D)}）`:""}</option>`,...L.map(S=>{let E=S.displayName||S.name;return`<option value="${a(S.name)}"${$===S.name?" selected":""}>${a(E)}（${S.isAvailable?"就绪":"未连"}）</option>`})].join(""),B=S=>[`<option value=""${!S||S==="auto"?" selected":""}>跟随默认执行环境${D?`（${a(D)}）`:""}</option>`,...L.map(E=>{let k=E.displayName||E.name;return`<option value="${a(E.name)}"${S.toLowerCase()===E.name.toLowerCase()?" selected":""}>${a(k)}（${E.isAvailable?"就绪":"未连"}）</option>`})].join(""),C=vn.map(S=>{let k=P?.modelTiers?.[S.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${S.badgeClass}">${a(S.label.toUpperCase())}</span>
              <strong>${a(S.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${a(S.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${S.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${S.key}">${B(k)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${S.key}"></div>
            </div>
          </div>
        </div>
      `}).join("");n.innerHTML=`
      <form id="userConfigForm" class="stack-sm">
        <div class="info-callout" style="font-size:12px;">
          <div><strong>逐用户本地配置（不进入 Git 仓库）</strong></div>
          <div class="text-muted mono" style="font-size:11px;margin-top:4px;word-break:break-all;">配置目录：${a(P?.userHomeDirectory||"~/.agentboard")}</div>
          <div class="text-muted mono" style="font-size:11px;word-break:break-all;">配置文件：${a(P?.configFilePath||"~/.agentboard/user-config.json")}</div>
        </div>

        <div class="tier-config-section">
          <div class="section-head" style="margin-bottom:6px;">
            <h3 style="margin:0;font-size:13px;">${fe("bot",14)}<span>用户级模型档位映射（Pro / Flash / Lite）</span></h3>
          </div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为 Pro / Flash / Lite 分别绑定实际的运行环境（Harness）与模型。工单、标签、定时任务或 Agent 拆单使用对应档位时会自动路由至此配置。
          </div>
          <div class="stack-sm">${C}</div>
        </div>

        <div class="field-row">
          <label class="field" style="flex:1;">
            <span>默认执行环境（Harness）</span>
            <select id="ucDefaultAdapter">${I}</select>
          </label>
          <div class="field" style="flex:1.45;">
            <span>默认模型（可选，支持选 Pro / Flash / Lite）</span>
            <div id="ucDefaultModelHost"></div>
          </div>
        </div>
        <span class="text-muted" style="font-size:11px;margin-top:-4px;">仅对未在项目 .agentboard.json 中写死 defaultAdapter 的仓库生效；选「自动」会优先选用本机已连接/可用的 Harness。</span>

        <label class="field">
          <span>默认 Worktree 根目录（可选）</span>
          <input id="ucDefaultWorktreeRoot" type="text" value="${a(P?.defaultWorktreeRoot||"")}" placeholder="留空按项目默认 ../.agentboard-worktrees" />
        </label>
        <div class="field-row">
          <label class="field">
            <span>默认监听主机（重启服务生效）</span>
            <input id="ucServerHost" type="text" value="${a(P?.serverHost||"127.0.0.1")}" />
          </label>
          <label class="field">
            <span>默认监听端口（重启服务生效）</span>
            <input id="ucServerPort" type="number" min="1024" max="65535" value="${P?.serverPort||18490}" />
          </label>
        </div>
        <label class="field">
          <span>自定义更新源 URL（可选，预编译包模式生效）</span>
          <input id="ucUpdateFeedUrl" type="text" class="mono" value="${a(P?.updateFeedUrl||"")}" placeholder="留空默认使用 GitHub Releases，可填自定义 manifest.json 或镜像前缀" />
          <span class="text-muted mono" style="font-size:11px;word-break:break-all;">当前实际生效地址：${a(P?.effectiveUpdateFeedUrl||"默认 GitHub Releases")}</span>
        </label>
        <div class="field" style="margin-top:4px;">
          <span>桌面系统通知（本机偏好）</span>
          <label class="checkbox-inline" style="margin-top:4px;font-size:12px;color:var(--text);">
            <input id="ucNotifyHumanAction" type="checkbox" ${P?.notifyOnHumanActionReady!==!1?"checked":""} />
            <span>当【人工参与】工单前置完成、进入待人工处理状态时发送系统桌面通知（默认开启）</span>
          </label>
        </div>
        <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
          <button type="submit" id="ucSaveBtn" class="btn btn-primary btn-sm">保存用户配置</button>
        </div>
      </form>
    `;let h=n.querySelector("#ucDefaultAdapter"),W=ft(n.querySelector("#ucDefaultModelHost"),{transport:e,boardState:o,adapterName:h.value,value:P?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});c.push(W);let O={};for(let S of vn){let E=n.querySelector(`#ucTierAdapter_${S.key}`),k=n.querySelector(`#ucTierModelHost_${S.key}`),H=P?.modelTiers?.[S.key],b=E.value||h.value||"auto",N=ft(k,{transport:e,boardState:o,adapterName:b,value:H?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${S.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});c.push(N),O[S.key]={adapterSelect:E,modelSelector:N},E.onchange=()=>{let p=E.value||h.value||"auto",w=p==="auto"?P?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"":p,U=o?.modelsByAdapter?.[w]||[],V=N.getValue(),y=!V||U.some(M=>M.modelId.toLowerCase()===V.toLowerCase());N.setState({adapterName:p,value:y?V:U[0]?.modelId||""})};let d=n.querySelector(`[data-clear-tier="${S.key}"]`);d&&(d.onclick=()=>{E.value="",N.setState({adapterName:h.value||"auto",value:""})})}h.onchange=()=>{W.setState({adapterName:h.value});for(let S of vn){let E=O[S.key];E.adapterSelect.value||E.modelSelector.setState({adapterName:h.value||"auto"})}};let K=n.querySelector("#ucDefaultWorktreeRoot");jn(K,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let Q=n.querySelector("#userConfigForm");Q.onsubmit=S=>{S.preventDefault();let E=n.querySelector("#ucSaveBtn"),k=h.value,H=W.getValue(),b=n.querySelector("#ucDefaultWorktreeRoot").value.trim(),N=n.querySelector("#ucServerHost").value.trim(),d=Number(n.querySelector("#ucServerPort").value)||18490,p=n.querySelector("#ucUpdateFeedUrl").value,w=n.querySelector("#ucNotifyHumanAction").checked,U={pro:{adapterName:O.pro.adapterSelect.value,model:O.pro.modelSelector.getValue()},flash:{adapterName:O.flash.adapterSelect.value,model:O.flash.modelSelector.getValue()},lite:{adapterName:O.lite.adapterSelect.value,model:O.lite.modelSelector.getValue()}};E.disabled=!0,e.updateUserConfig({defaultAdapter:k,defaultModel:H,modelTiers:U,defaultWorktreeRoot:b,serverHost:N,serverPort:d,updateFeedUrl:p.trim(),notifyOnHumanActionReady:w}).then(async V=>{u=V,o&&(o.userConfig=V);let y=V.syncedTaskCount??0,M=y>0?`（已同步更新 ${y} 个未开始工单）`:"";A(`逐用户配置与模型档位已保存${M}`),await t.onUserConfigUpdated(),T()}).catch(V=>{A(`保存失败：${V.message}`)}).finally(()=>{E.disabled=!1})}}return{open(P,L="repos"){i=L,Re("repoManagerModal"),g(P)},close:f}}function jo(e){let t=null,n=!1,s,r=document.getElementById("systemAlertBar"),i=document.getElementById("repoPopover"),o=document.getElementById("followAgentPopover"),l=document.getElementById("queuePopover"),v=document.getElementById("resourcePopover"),u=document.getElementById("toolsMenuPopover"),c=document.getElementById("filterPopover"),m=document.getElementById("repoBadge"),f=document.getElementById("followAgentBtn"),g=document.querySelector(".view-switch"),R=document.getElementById("queuePillBtn"),F=document.getElementById("resourcePillBtn"),T=document.getElementById("toolsMenuBtn"),P=document.getElementById("moreFilterBtn"),L=document.getElementById("refreshBtn"),$=document.getElementById("createBtn"),D=document.querySelector(".filterbar"),I=document.getElementById("filterTimePreset"),B=document.getElementById("customTimeWrap"),C=document.getElementById("filterCustomFrom"),h=document.getElementById("filterCustomTo"),W=document.getElementById("filterTerminalOnly"),O=document.getElementById("filterTagSelect"),K=document.getElementById("filterIncludeChildTags"),Q=document.getElementById("filterSearch"),S=document.getElementById("filterCountBadge"),E=document.getElementById("clearFilterBtn"),k=document.getElementById("activeFilterCount"),H=document.getElementById("archiveBoxBtn"),b=()=>{L.innerHTML=`${fe("refresh",13)}<span>刷新</span>`,$.innerHTML=`${fe("plus",13)}<span>新建</span>`,u.querySelectorAll("[data-menu-icon]").forEach(M=>{let x=M.dataset.menuIcon;if(x){let _=M.textContent||"";M.innerHTML=`${fe(x,14)}<span>${a(_)}</span>`}});let y={system:"monitor",light:"sun",dark:"moon"};u.querySelectorAll("[data-theme-pref]").forEach(M=>{let x=M.dataset.themePref,_=M.textContent||"";M.innerHTML=`${fe(y[x],12)}<span>${a(_)}</span>`})},N=()=>{let y=Co(),M=zs();u.querySelectorAll("[data-theme-pref]").forEach(x=>{x.classList.toggle("active",x.dataset.themePref===y)}),T.title=`外观主题（${Ks(y,M)}）、调度管理、仓库与维护`};b(),N(),Ro(()=>{N(),e.onTimelineThemeChanged()}),u.querySelectorAll("[data-theme-pref]").forEach(y=>{y.onclick=()=>{let M=y.dataset.themePref,x=Ao(M);A(`已切换主题：${Ks(M,x)}`)}});let d=y=>{for(let M of[i,o,l,v,u,c])M!==y&&M.classList.add("hidden")},p=(y,M,x,_="auto")=>{let X=y.classList.contains("hidden");if(d(y),!X){y.classList.add("hidden");return}x&&x(),y.classList.remove("hidden"),Wo(y,M,_)};m.onclick=y=>{y.stopPropagation(),p(i,m,()=>{let M=e.getBoardState();M&&fs(i,M,e.repoSwitcherCallbacks)},"left")},f.onclick=y=>{y.stopPropagation(),p(o,f,()=>{e.onRenderFollowAgentPopover()},"right")},R.onclick=y=>{y.stopPropagation();let M=e.getBoardState();if(!Xe(M)){e.onOpenRepoManager(M,"repos");return}p(l,R,()=>{let x=e.getBoardState();x&&Gs(l,x,e.popoverCallbacks)},"right")},F.onclick=y=>{y.stopPropagation(),p(v,F,()=>{let M=e.getBoardState();M&&ps(v,M,e.popoverCallbacks)},"right")},T.onclick=y=>{y.stopPropagation(),p(u,T,void 0,"right")},P.onclick=y=>{y.stopPropagation(),p(c,P,void 0,"left")},window.addEventListener("resize",()=>d()),document.addEventListener("click",y=>{let M=y.target;!i.contains(M)&&!o.contains(M)&&!l.contains(M)&&!v.contains(M)&&!u.contains(M)&&!c.contains(M)&&d()});let{filterState:w}=e;I.onchange=()=>{w.timePreset=I.value,B.classList.toggle("hidden",w.timePreset!=="custom"),e.onRefreshAll(!1,!0)},C.onchange=()=>{w.customFrom=C.value,e.onRefreshAll(!1,!0)},h.onchange=()=>{w.customTo=h.value,e.onRefreshAll(!1,!0)},W.onchange=()=>{w.filterTerminalOnly=W.checked,e.onRefreshAll(!1,!0)},O.onchange=()=>{w.selectedTagId=O.value?Number(O.value):null,e.onRefreshAll(!1,!0)},K.onchange=()=>{w.includeChildTags=K.checked,e.onRefreshAll(!1,!0)},Q.oninput=()=>{w.search=Q.value,window.clearTimeout(s),s=window.setTimeout(()=>{e.onRefreshAll(!0,!0)},250)},E.onclick=()=>{w.timePreset="all",w.customFrom="",w.customTo="",w.filterTerminalOnly=!0,w.search="",w.selectedTagId=null,w.includeChildTags=!0,I.value="all",B.classList.add("hidden"),C.value="",h.value="",W.checked=!0,O.value="",K.checked=!0,Q.value="",e.onRefreshAll(!1,!0)};function U(y){if(e.isUpdateReconnecting()){r.classList.add("is-reconnecting"),r.classList.remove("hidden"),r.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${fe("refresh",12)}<span>${a(e.getUpdateReconnectMessage()||"新版服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenUpdateModalBtn">查看更新进度</button>
      `;let oe=r.querySelector("#alertOpenUpdateModalBtn");oe&&(oe.onclick=()=>e.onOpenUpdateModal());return}let M=e.getSystemLifecycleMode();if(M==="restarting"){r.classList.add("is-reconnecting"),r.classList.remove("hidden"),r.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-info" style="cursor:default;">
            ${fe("refresh",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 服务正在重启，预计 2~10 秒自动重连...")}</span>
          </span>
        </div>
        <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">查看系统状态</button>
      `;let oe=r.querySelector("#alertOpenSystemModalBtn");oe&&(oe.onclick=()=>e.onOpenSystemModal());return}if(M==="stopped"){r.classList.remove("is-reconnecting"),r.classList.remove("hidden"),r.innerHTML=`
        <div class="alert-strip-items">
          <span class="alert-chip alert-chip-warn" style="cursor:default;">
            ${fe("power",12)}<span>${a(e.getSystemLifecycleMessage()||"AgentBoard 后台服务已关闭，自动同步已暂停。")}</span>
          </span>
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-xs" id="alertOpenSystemModalBtn">系统控制</button>
          <button type="button" class="btn btn-primary btn-xs" id="alertReconnectSystemBtn">重新连接</button>
        </div>
      `;let oe=r.querySelector("#alertOpenSystemModalBtn");oe&&(oe.onclick=()=>e.onOpenSystemModal());let pe=r.querySelector("#alertReconnectSystemBtn");pe&&(pe.onclick=()=>{e.onReconnectSystem()});return}r.classList.remove("is-reconnecting");let x=e.getBoardState();if(!x||!Xe(x)){r.classList.add("hidden"),r.innerHTML="";return}let{snapshot:_}=x,X=[];!!(_.queuesPaused||x.mergeQueue?.queuesPaused||x.testQueue?.queuesPaused)&&!_.hibernateActive&&X.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${fe("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),_.mergeLockTaskId&&X.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${_.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${fe("lock",12)}<span>合并独占中 #${_.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let oe of y)X.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${oe.lastTaskId||0}" title="${a(oe.overlapWarningMessage||"")}">
          ${fe("alert",12)}<span>定时「${a(oe.name)}」阻塞（跳 ${oe.skippedCount} 次）</span>
        </button>
      `);let j=_.staleSessionTaskIds||[];if(j.length>0&&X.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${j[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${fe("alert",12)}<span>${j.length} 个会话空闲疑卡住（#${j.slice(0,3).join(", #")}${j.length>3?"…":""}）</span>
        </button>
      `),X.length===0){r.classList.add("hidden"),r.innerHTML="";return}r.classList.remove("hidden"),r.innerHTML=`
      <div class="alert-strip-items">${X.join("")}</div>
      ${y.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let te=r.querySelector("#alertResumeQueuesBtn");te&&(te.onclick=()=>{e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),r.querySelectorAll("[data-alert-unlock-lock]").forEach(oe=>{oe.onclick=()=>{let pe=Number(oe.dataset.alertUnlockLock);(async()=>await Fe(`确定手动解除工单 #${pe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),r.querySelectorAll("[data-alert-schedule-task]").forEach(oe=>{oe.onclick=()=>{let pe=Number(oe.dataset.alertScheduleTask);if(pe>0)e.onOpenDetail(pe);else{let z=e.getBoardState();z&&e.onOpenScheduleModal(z)}}}),r.querySelectorAll("[data-alert-jump-task]").forEach(oe=>{oe.onclick=()=>{e.onOpenDetail(Number(oe.dataset.alertJumpTask))}});let Y=r.querySelector("#alertOpenScheduleBtn");Y&&(Y.onclick=()=>{let oe=e.getBoardState();oe&&e.onOpenScheduleModal(oe)})}function V(){let y=e.getBoardState();if(!y)return;let M=e.getActiveView(),x=y.repositories||[],_=document.getElementById("menuRepoMgrMeta");_&&(_.textContent=x.length>0?`${x.length} 仓库`:"未添加");let X=document.getElementById("menuPerfPlanMeta");if(X){let ge=y.performancePlan;ge?ge.enabled?ge.nextTrigger?X.textContent=`下次 ${ge.nextTrigger.displayText}`:X.textContent=(ge.presets||[]).length>0?`${ge.presets.length} 预设`:"":X.textContent="已停用":X.textContent=""}if(!Xe(y)){m.textContent=x.length>0?`选择仓库 (${x.length}) ▾`:"+ 添加 / 新建仓库 ▾",g.classList.remove("hidden"),D.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",M==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",M==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",M==="workflows"),e.isUpdateReconnecting()||e.getSystemLifecycleMode()!=="normal"?U([]):r.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ge=(y.adapters||[]).filter(Le=>Le.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${ge}/${(y.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",R.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),H.textContent="已归档 (0)",H.classList.add("hidden"),e.onRenderHibernateControlsAndBanner(),v.classList.contains("hidden")||ps(v,y,e.popoverCallbacks),i.classList.contains("hidden")||fs(i,y,e.repoSwitcherCallbacks);return}g.classList.remove("hidden"),D.classList.toggle("hidden",M==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:se,testQueue:j,mergeQueue:te}=y;m.textContent=`${se.repositoryName} · ${se.baseBranch} ▾`;let Y=Math.max(1,se.totalLogicalProcessors??16),oe=se.testMaxCpuCores??0,pe=oe>0&&oe<Y?`${oe}核`:"满核",z=document.getElementById("slotLiveDot");z.className=se.dispatchPaused?"live-dot is-warn":se.activeSlotCount>0?"live-dot is-run":"live-dot";let J=y.performancePlan?.currentMaxCpuPerformancePercent,ae=J!=null&&J<100?` · CPU ${J}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${se.activeSlotCount}/${se.maxConcurrency} · ${pe}${ae}`;let G=y.performancePlan?.recentEvents?.[0];n?G&&G.eventId!==t&&(t=G.eventId,G.triggerSource==="schedule"&&A(`性能计划已自动触发「${G.presetName}」：${G.summary}`)):(n=!0,t=G?.eventId||null);let ie=te?.active,ee=te?.queued?.length??0,ue=j?.running||[],re=j?.queued?.length??0,de=document.getElementById("queueLiveDot"),ke=document.getElementById("queuePillText");R.classList.remove("is-active","is-test-running","is-warn");let we=!!(se.queuesPaused||te?.queuesPaused||j?.queuesPaused);if(ie){R.classList.add("is-active"),de.className="live-dot is-merge";let ge=ee+re;ke.textContent=`合入 #${ie.taskId} ${ie.stageLabel}${ge>0?` (+${ge})`:""}`}else if(ue.length>0){R.classList.add("is-test-running"),de.className="live-dot is-test";let ge=ue[0],Le=(ge.totalStepCount||0)>0?` ${Math.min(ge.currentStepIndex||(ge.completedStepCount||0)+1,ge.totalStepCount)}/${ge.totalStepCount}`:"",je=ge.estimatedRemainingMs?` ~${ze(ge.estimatedRemainingMs)}`:"",at=Math.max(0,ue.length-1)+re+ee;ke.textContent=`测试 #${ge.taskId}${Le}${je}${at>0?` (+${at})`:""}`}else if(we&&!se.hibernateActive){R.classList.add("is-warn"),de.className="live-dot is-warn";let ge=ee+re;ke.textContent=ge>0?`队列已暂停 (${ge})`:"队列已暂停"}else ee>0||re>0?(R.classList.add("is-warn"),de.className="live-dot is-warn",ke.textContent=`队列等待 ${ee+re}`):(de.className="live-dot",ke.textContent="验证空闲");e.onRenderHibernateControlsAndBanner();let he=se.scheduledTasks||[],xe=he.filter(ge=>ge.hasOverlapWarning),Ie=he.filter(ge=>ge.enabled).length;document.getElementById("menuScheduleMeta").textContent=xe.length>0?`⚠ ${xe.length} 告警`:Ie>0?`${Ie} 启用`:"";let He=document.getElementById("toolsAlertBadge");xe.length>0?(He.textContent=String(xe.length),He.classList.remove("hidden")):He.classList.add("hidden");let Ke=se.archivedTaskCount??0;H.textContent=`已归档 (${Ke})`,H.classList.toggle("hidden",M!=="board");let Pe=It(se.tags||[]),mt=w.selectedTagId!==null?String(w.selectedTagId):"";O.innerHTML=['<option value="">全部标签</option>',...Pe.map(ge=>`<option value="${ge.tag.id}">${"　".repeat(ge.depth)}${a(ge.tag.name)}</option>`)].join(""),O.value=mt;let $e=0;w.timePreset!=="all"&&$e++,w.filterTerminalOnly||$e++,w.includeChildTags||$e++,k.textContent=String($e),k.classList.toggle("hidden",$e===0);let Ae=$e>0||!!w.search.trim()||w.selectedTagId!==null;E.classList.toggle("hidden",!Ae);let q=Array.isArray(se.tasks)?se.tasks:[],ne=se.activeTotalTaskCount??q.filter(ge=>!ge.isArchived).length,ve=q.filter(ge=>!ge.isArchived).length;S.textContent=ve===ne?`活跃 ${ne} 条`:`显示 ${ve} / ${ne} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",M==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",M==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",M==="workflows"),U(xe),e.onRenderBatchActionBar(),l.classList.contains("hidden")||Gs(l,y,e.popoverCallbacks),v.classList.contains("hidden")||ps(v,y,e.popoverCallbacks),i.classList.contains("hidden")||fs(i,y,e.repoSwitcherCallbacks)}return{closeAllPopovers:d,renderHeaderAndPopovers:V,renderSystemAlertBar:U,resetFilterInputs(){O.value="",Q.value=""},hideCustomTimeWrap(){I.value="all",B.classList.add("hidden")},focusSearch(){Q.focus(),Q.select()}}}function Vo(e,t){let n=null,s=null,r=null,i=!1,o=document.getElementById("hibernateBanner"),l=document.getElementById("hibernateBtn"),v=document.getElementById("pauseDispatchBtn"),u=document.getElementById("hibernateReportBody"),c=document.getElementById("closeHibernateReportBtn");function m(){return s||n?.lastSuspendReport||null}function f(){let $=t.getBoardState(),D=Xe($)?$.snapshot:null,I=!!D?.hibernateActive,B=D?.userPausedTaskCount??0,C=!!n?.hibernateActive,h=n?.userPausedTaskCount??0,W=I||C,O=Math.max(B,h),K=W?m():null,Q=W?n?.manualStopRequired!==void 0?n.manualStopRequired:K?.manualStopRequired||[]:[],S=W?n?.pendingMerges!==void 0?n.pendingMerges:K?.pendingMerges||[]:[],E=W&&K?K.errors||[]:[],k=n?n.activeMergeCount:D?.activeMergeTaskId?1:0,H=n?n.activeTestCount:$?.testQueue?.running?.length??0,b=n?n.runningTaskCount:(D?.tasks||[]).filter(p=>!p.isArchived&&p.executionMode!=="ExternalSession"&&(p.status==="Running"||p.status==="Planning")).length,N=[];Q.length>0&&N.push(`${Q.length} 个会话需人工停止`),(S.length>0||k>0)&&N.push(`${Math.max(S.length,k)} 个原子合并进行中`),H>0&&N.push(`${H} 个测试仍在运行`),W&&b>0&&N.push(`${b} 个运行中工单未挂起`);let d=W&&N.length===0&&(n?n.safeToShutdown:!0);return{activeRepo:D,isHibernated:W,userPausedCount:O,report:K,manualStops:Q,pendingMerges:S,errors:E,activeMerges:k,activeTests:H,runningTasks:b,unsafeReasons:N,safeToShutdown:d,hibernatedRepoCount:n?.hibernatedRepoCount??(I?1:0),totalRepoCount:n?.totalRepoCount??($?.repositories?.length||(D?1:0))}}function g(){let $=f(),I=$.totalRepoCount>0||!!$.activeRepo||$.isHibernated||$.userPausedCount>0;if(l.classList.toggle("hidden",!I),l.disabled=r!==null,r==="suspend"?(l.innerHTML=`${fe("moon",12)}<span>休眠中…</span>`,l.className="btn btn-hibernate-active btn-sm"):r==="resume"?(l.innerHTML=`${fe("play",12)}<span>恢复中…</span>`,l.className="btn btn-hibernate-active btn-sm"):$.isHibernated||$.userPausedCount>0?(l.innerHTML=`${fe("play",12)}<span>恢复全部</span>`,l.className="btn btn-hibernate-active btn-sm",l.title=`一键恢复全部已休眠仓库与 ${$.userPausedCount} 个已挂起会话`):(l.innerHTML=`${fe("moon",12)}<span>休眠</span>`,l.className="btn btn-sm",l.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!$.activeRepo||$.activeRepo.hibernateActive?v.classList.add("hidden"):(v.classList.remove("hidden"),v.disabled=r!==null,v.innerHTML=$.activeRepo.dispatchPaused?`${fe("play",12)}<span>恢复派发</span>`:`${fe("pause",12)}<span>仅停派发</span>`,v.className=$.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",v.title=$.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!($.isHibernated||$.userPausedCount>0||$.manualStops.length>0||$.pendingMerges.length>0)){o.classList.add("hidden"),o.innerHTML="";return}let C=$.manualStops.length+$.pendingMerges.length+$.errors.length;o.classList.remove("hidden"),o.classList.toggle("is-unsafe",$.isHibernated&&!$.safeToShutdown);let h=$.totalRepoCount>1?`（${$.hibernatedRepoCount}/${$.totalRepoCount} 仓库已冻结）`:"",W=$.isHibernated?$.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${a($.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',O=$.isHibernated?`💤 全局休眠中${h}`:"💤 存在待续跑的休眠会话";o.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${a(O)}</span>
        <span>已挂起 <strong>${$.userPausedCount}</strong> 个会话</span>
        ${W}
      </div>
      <div class="hibernate-banner-actions">
        ${C>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${C})</button>`:$.report||n?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${r!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let K=o.querySelector("#hibernateBannerDetailBtn");K&&(K.onclick=()=>F());let Q=o.querySelector("#hibernateBannerRefreshBtn");Q&&(Q.onclick=()=>{T(!1)});let S=o.querySelector("#hibernateBannerResumeBtn");S&&(S.onclick=()=>{L()})}function R(){let $=f(),D=$.report,I=n,B=document.getElementById("hibernateReportSub");B&&(B.textContent=$.isHibernated?$.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let C=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${I?`${I.hibernatedRepoCount}/${I.totalRepoCount}`:D?.pausedRepoCount??$.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${$.userPausedCount}</span>
          ${D?`<span class="tag">已中止测试：${D.cancelledTestRunCount}</span>`:""}
          ${D?`<span class="tag">已排空合并：${D.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${$.safeToShutdown?"is-safe":"is-unsafe"}">
          ${$.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,h=$.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${$.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${$.manualStops.map(b=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${b.taskId} ${a(b.title)}</strong> <span class="tag">${a(b.adapterName)}</span> <span class="tag">${a(b.repoName)}</span></div>
                <div class="mono text-muted" style="font-size:11px;margin-top:3px;word-break:break-all;">会话 ID：${a(b.sessionId)}</div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(b.reason)}</div>
              </div>
              <button type="button" class="btn btn-xs hib-copy-sid-btn" data-sid="${a(b.sessionId)}">复制会话 ID</button>
            </div>
          `).join("")}
        </div>
      `:"",W=$.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${$.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${$.pendingMerges.map(b=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${b.taskId} ${a(b.title||"合并中工单")}</strong> <span class="tag">${a(b.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(b.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",O=$.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${$.errors.length}）</div>
          ${$.errors.map(b=>`<div style="font-size:12px;margin-bottom:4px;">• ${a(b)}</div>`).join("")}
        </div>
      `:"",K=D?.suspendedTasks||[],Q=K.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${K.length}）</div>
          ${K.map(b=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div>
                  <strong>#${b.taskId} ${a(b.title)}</strong>
                  <span class="tag">${a(b.adapterName)}</span>
                  <span class="tag">${a(b.vcsKind)}</span>
                  ${b.manualStopRequired?'<span class="tag tag-warn">待人工停止</span>':b.sessionInterrupted?'<span class="tag tag-ok">已中断推理</span>':'<span class="tag tag-paused">已休眠</span>'}
                </div>
                ${b.note?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a(b.note)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      `:"",S=!h&&!W&&!O&&!Q?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";u.innerHTML=`
      ${C}
      ${h}
      ${W}
      ${O}
      ${Q}
      ${S}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${$.isHibernated||$.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${r!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,u.querySelectorAll(".hib-copy-sid-btn").forEach(b=>{b.onclick=()=>{let N=b.dataset.sid||"";N&&Oe(N,"已复制会话 ID")}});let E=u.querySelector("#hibModalRefreshBtn");E&&(E.onclick=()=>{T(!1).then(()=>R())});let k=u.querySelector("#hibModalResumeBtn");k&&(k.onclick=()=>{Te("hibernateReportModal"),L()});let H=u.querySelector("#hibModalCloseBtn");H&&(H.onclick=()=>Te("hibernateReportModal"))}function F(){R(),Re("hibernateReportModal")}We({id:"hibernateReportModal",onClose:()=>Te("hibernateReportModal")}),c.onclick=()=>Te("hibernateReportModal");async function T($=!0){if(i)return n;i=!0;try{let D=await e.getHibernateStatus({scope:"all"});if(n=D,s=D.hibernateActive?D.lastSuspendReport??null:null,g(),!$){let I=f();A(D.hibernateActive?I.safeToShutdown?`休眠状态已刷新：已挂起 ${D.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${I.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return D}catch(D){return $||A(`查询休眠状态失败：${D.message}`,{isError:!0}),null}finally{i=!1}}async function P(){if(!(r||!await Fe("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){r="suspend",g();try{let D=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(s=D,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]),(D.manualStopRequired?.length??0)>0||(D.pendingMerges?.length??0)>0||(D.errors?.length??0)>0||!D.safeToShutdown)A(`已休眠 ${D.suspendedTaskCount} 个会话，存在 ${(D.manualStopRequired?.length??0)+(D.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),F();else{let B=D.cancelledTestRunCount>0?`、中止 ${D.cancelledTestRunCount} 个测试`:"",C=D.drainedMergeCount>0?`、排空 ${D.drainedMergeCount} 个合并`:"";A(`💤 已全局休眠：挂起 ${D.suspendedTaskCount} 个会话${B}${C}，当前可安全关机`,{durationMs:5e3})}}catch(D){A(`全局休眠失败：${D.message}`,{isError:!0})}finally{r=null,g()}}}async function L(){if(!r){r="resume",g();try{let $=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});s=null,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]);let D=[];$.resumedInPlaceCount>0&&D.push(`原地续跑 ${$.resumedInPlaceCount}`),$.resumedFreshSessionCount>0&&D.push(`新会话续跑 ${$.resumedFreshSessionCount}`),$.deferredByConcurrencyCount>0&&D.push(`并发延后 ${$.deferredByConcurrencyCount}`);let I=D.length>0?`（${D.join("、")}）`:"";$.errors?.length>0?A(`已恢复 ${$.resumedRepoCount} 个仓库${I}，但有 ${$.errors.length} 项错误：${$.errors[0]}`,{isError:!0,durationMs:6e3}):A(`▶ 已恢复 ${$.resumedRepoCount} 个仓库${I}`,{durationMs:4500})}catch($){A(`恢复休眠失败：${$.message}`,{isError:!0})}finally{r=null,g()}}}return l.onclick=()=>{let $=f();$.isHibernated||$.userPausedCount>0?L():P()},v.onclick=()=>{let $=t.getBoardState();if(!Xe($))return;let D=!$.snapshot.dispatchPaused;t.onToggleDispatchPaused(D).then(()=>{A(D?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(I=>{A(`更新派发状态失败：${I.message}`)})},{renderControlsAndBanner:g,syncStatus:T,isTrackingActive:()=>!!n?.hibernateActive||(n?.userPausedTaskCount??0)>0}}var _o=null;function zo(){_o===null&&(_o=window.setInterval(rn,1e3))}function rn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let r=Math.max(0,(e-s)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let v=l/1e3,u=Math.max(0,v-r);r>v*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${_e(r)} · 高于平时(~${_e(v)})${o}`):u>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${_e(r)} · 约剩 ${_e(u)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${_e(r)} · 即将完成${o}`)}else t.textContent=`${i}${_e(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let l=Math.min(.95,Math.max(.08,(e-o)/s)),v=Math.min(97,Math.max(4,Math.round(r+i*l)));t.style.width=`${v}%`})}function Ko(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),o=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),v=document.getElementById("logSearchInput"),u=document.getElementById("logAutoRefreshCb"),c=document.getElementById("logRefreshLiveBtn"),m=document.getElementById("logLiveMeta"),f=document.getElementById("logLiveList"),g=document.getElementById("logFileKindSelect"),R=document.getElementById("logFileSelect"),F=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),P=document.getElementById("logCopyPathBtn"),L=document.getElementById("logFileMeta"),$=document.getElementById("logFileContent"),D=document.getElementById("closeLogViewerBtn"),I="live",B=null,C=[],h="",W=()=>{B!==null&&(window.clearInterval(B),B=null)},O=()=>{W(),!t.classList.contains("hidden")&&I==="live"&&u.checked&&(B=window.setInterval(()=>{S()},3e3))},K=d=>{I=d,n.classList.toggle("active",d==="live"),s.classList.toggle("active",d==="files"),r.classList.toggle("hidden",d!=="live"),i.classList.toggle("hidden",d!=="files"),O()},Q=d=>{if(d.length===0){f.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let p=[...d].reverse();f.innerHTML=p.map(w=>{let U=(w.level||"Information").toLowerCase(),V=U==="error"||U==="critical"?"log-lvl-err":U==="warning"?"log-lvl-warn":U==="debug"||U==="trace"?"log-lvl-dbg":"log-lvl-inf",y=(w.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${V}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(De(w.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(w.level)}</span>
            <span class="mono text-muted" title="${a(w.category)}">${a(y)}</span>
            ${w.taskId?`<span class="tag tag-parent">#${w.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(w.message)}</div>
          ${w.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${a(w.exception)}</pre></details>`:""}
        </div>
      `}).join("")},S=async()=>{try{let d=l.value.trim().replace(/^#/,""),p=d&&/^\d+$/.test(d)?Number(d):void 0,w=await e.queryLogs({level:o.value||void 0,search:v.value.trim()||void 0,taskId:p,limit:300});m.textContent=`共 ${w.count} 条 · 服务端日志目录：${w.logsDirectory}`,Q(w.entries||[])}catch(d){m.textContent=`读取日志失败：${d.message}`}},E=async(d,p)=>{try{let w=g.value||"all",U=await e.listLogFiles(w);if(C=U.files||[],C.length===0){R.innerHTML='<option value="">（暂无日志文件）</option>',L.textContent=`服务端目录：${U.logsDirectory} · 测试日志目录：${U.testLogsDirectory}`,$.textContent="暂无可查看的日志文件。";return}if(R.innerHTML=C.map(V=>{let y=(V.sizeBytes/1024).toFixed(1),M=V.kind==="test"?"[测试]":"[服务]",x=`${V.kind}::${V.fileName}`;return`<option value="${a(x)}">${a(M)} ${a(V.fileName)} (${y} KB)</option>`}).join(""),d&&p){let V=`${d}::${p}`,y=C.find(M=>`${M.kind}::${M.fileName}`.toLowerCase()===V.toLowerCase());y&&(R.value=`${y.kind}::${y.fileName}`)}await k()}catch(w){L.textContent=`加载日志文件列表失败：${w.message}`}},k=async()=>{let d=R.value;if(!d||!d.includes("::"))return;let[p,w]=d.split("::"),U=Number(F.value)||400;$.textContent="正在读取日志...";try{let V=await e.readLogFileTail(p==="test"?"test":"server",w,U);h=V.file.fullPath,L.textContent=`${V.file.fullPath} · 共 ${V.totalLines} 行${V.truncated?`（仅展示最后 ${U} 行）`:""}`,$.textContent=V.content||"（日志文件为空）",$.scrollTop=$.scrollHeight}catch(V){$.textContent=`读取日志文件失败：${V.message}`}},H=async d=>{l.value=d?String(d):"",Re("logViewerModal"),K("live"),await S()},b=async(d,p)=>{g.value=d,Re("logViewerModal"),K("files"),await E(d,p)},N=()=>{W(),Te("logViewerModal")};return We({id:"logViewerModal",onClose:N}),n.onclick=()=>{K("live"),S()},s.onclick=()=>{K("files"),E()},o.onchange=()=>{S()},c.onclick=()=>{S()},u.onchange=O,v.addEventListener("keydown",d=>{d.key==="Enter"&&S()}),l.addEventListener("keydown",d=>{d.key==="Enter"&&S()}),g.onchange=()=>{E()},R.onchange=()=>{k()},F.onchange=()=>{k()},T.onclick=()=>{k()},P.onclick=()=>{h?Oe(h,"已复制日志路径"):A("当前没有选中的日志文件")},D.onclick=N,{openLiveLogs:H,openLogFile:b,close:N}}function Go(e,t,n){let s=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),o=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),v=document.getElementById("maintModelForm"),u=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),m=document.getElementById("maintModelDesc"),f=document.getElementById("maintWorktreeList"),g=document.getElementById("scanWorktreesBtn"),R=document.getElementById("cleanAllWorktreesBtn"),F=document.getElementById("cleanDeleteBranches"),T=null,P=[],L=()=>{if(!T)return;let I=r.value||tt(T),B=T.adapters?.find(h=>h.name===I);if(i){let h=!!B?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!h)}let C=T.modelsByAdapter?.[I]||[];l.innerHTML=C.length>0?C.map(h=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(h.displayName)}</strong>
              <span class="tag mono">${a(h.modelId)}</span>
              <span class="tag">${a(h.source)}</span>
              ${h.description?`<span class="task-id">${a(h.description)}</span>`:""}
            </div>
            ${h.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(h.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',l.querySelectorAll("[data-del-model]").forEach(h=>{h.onclick=()=>{let W=h.dataset.delModel;(async()=>{try{await e.deleteModel(I,W),A(`已移除自定义模型 ${W}`),await t()}catch(O){A(`删除失败：${O.message}`)}})()}})},$=()=>{if(P.length===0){f.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}f.innerHTML=P.map((I,B)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(I.worktreePath)}</div>
          <div class="task-id">${a(I.branchName||"(无分支)")} · ${a(I.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${B}">清理</button>
      </div>
    `).join(""),f.querySelectorAll("[data-clean-idx]").forEach(I=>{I.onclick=()=>{let B=P[Number(I.dataset.cleanIdx)];B&&(async()=>{try{let C=await e.cleanupOrphanWorktrees([B.worktreePath],F.checked);A(`已清理 ${C.cleaned} 个工作树`),await D()}catch(C){A(`清理失败：${C.message}`)}})()}})},D=async()=>{f.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let I=await e.listOrphanWorktrees();P=Array.isArray(I)?I:[],$()}catch(I){f.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${a(I.message)}</div>`}};return We({id:"maintModal",onClose:()=>Te("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>Te("maintModal"),r.onchange=L,i&&(i.onclick=()=>{let I=r.value||tt(T);I&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let B=await e.refreshAdapterModels(I);A(`已刷新 ${I} 模型列表（${(B.models||[]).length} 个）`),await t()}catch(B){A(`刷新模型失败：${B.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),o&&n&&(o.onclick=()=>{Te("maintModal"),n()}),g.onclick=()=>{D()},R.onclick=()=>{(async()=>{try{let I=await e.cleanupOrphanWorktrees([],F.checked);A(`共清理 ${I.cleaned} 个残留工作树`),await D()}catch(I){A(`批量清理失败：${I.message}`)}})()},v.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let B=r.value||tt(T);await e.saveModel(B,u.value.trim(),c.value.trim(),m.value.trim()),v.reset(),A("模型选项已保存"),await t()}catch(B){A(`保存失败：${B.message}`)}})()}),{open(I){T=I;let B=tt(I);r.innerHTML=(I.adapters||[]).map(C=>`<option value="${a(C.name)}" ${C.name===B?"selected":""}>${a(C.displayName||C.name)}</option>`).join(""),L(),Re("maintModal"),D()},refresh(I){T=I,s.classList.contains("hidden")||L()}}}var el=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Ot=null,xn=!1,Nt=null,Tn=!1;function tl(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((o,l)=>o-l),s=n.join(",");if(s==="0,1,2,3,4,5,6")return"每天";if(s==="1,2,3,4,5")return"工作日 (周一至周五)";if(s==="0,6")return"周末 (周六、周日)";let r=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return r.filter(o=>n.includes(o)).map(o=>i[o]).join("、")}function nl(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function ut(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";s&&(s.textContent=`当前最大 CPU 性能：${r} · ${i}`);let o=Array.isArray(e?.presets)?e.presets:[],l=Array.isArray(e?.rules)?e.rules:[],v=Array.isArray(e?.recentEvents)?e.recentEvents:[],u=Ot&&o.find(S=>S.id===Ot)||null,c=Nt&&l.find(S=>S.id===Nt)||null,m=o.length>0?o.map(S=>{let E=e.activePresetId===S.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${E?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(S.name)}</strong>
                ${E?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${S.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(S.description)}</div>`:""}
              <div class="card-meta">${nl(S)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(S.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(S.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(S.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',f=new Map(o.map(S=>[S.id,S])),g=l.length>0?l.map(S=>{let E=f.get(S.presetId),k=S.timeOfDay==="00:00"?"00:00 (午夜/24:00)":S.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${S.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(k)}</span>
                <span class="tag">${a(tl(S.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${a(E?E.name:S.presetId)}</strong>
                ${S.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(S.name||"")}${S.lastTriggeredAtUtc?` · 上次触发：${De(S.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a(S.id)}" data-next-enabled="${S.enabled?"0":"1"}">${S.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a(S.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a(S.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',R=v.length>0?v.slice(0,10).map(S=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${S.triggerSource==="schedule"?"tag-branch":""}">${S.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${a(S.presetName)}</strong>
            <span class="text-muted"> · ${a(S.summary)}</span>
            ${S.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${a(S.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${De(S.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',F=u?.dispatchPaused===!0?"pause":u?.dispatchPaused===!1?"resume":"keep",T=u?.suspendActiveSessions===!0?"suspend":u?.suspendActiveSessions===!1?"resume":"keep",P=xn?`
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
            <option value="keep" ${F==="keep"?"selected":""}>保持当前状态不变</option>
            <option value="pause" ${F==="pause"?"selected":""}>⏸ 停止自动派发工单</option>
            <option value="resume" ${F==="resume"?"selected":""}>▶ 恢复自动派发工单</option>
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
        <input id="perfPresetDesc" type="text" value="${a(u?.description||"")}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  `:"",L=c?.daysOfWeek||[1,2,3,4,5],$=Tn?`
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
            ${o.map(S=>`<option value="${a(S.id)}" ${c?.presetId===S.id?"selected":""}>${a(S.name)}</option>`).join("")}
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
          ${el.map(S=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${S.value}" ${L.includes(S.value)?"checked":""} />
              <span>${S.label}</span>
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
        <span class="tag">当前最大 CPU：${a(r)}</span>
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
      ${m}
      ${P}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>定时计划规则（按本地时间自动触发）</h3>
        <button type="button" id="perfAddRuleBtn" class="btn btn-primary btn-sm" ${o.length===0?'disabled title="请先创建至少一个性能预设"':""}>+ 新增定时规则</button>
      </div>
      ${g}
      ${$}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${R}
    </div>
  `;let D=n.querySelector("#perfPlanGlobalEnabled");D&&(D.onchange=()=>{t.onSetEnabled(D.checked).then(S=>{t.onShowToast(S.enabled?"已启用自动性能计划":"已暂停自动性能计划"),ut(S,t)}).catch(S=>t.onShowToast(`切换失败：${S.message}`))});let I=n.querySelector("#perfApplyTemplateBtn");I&&(I.onclick=async()=>{try{let S=o.length>0||l.length>0,E=!1;if(S){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;E=!1}let k=await t.onApplyTemplate(E);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),ut(k,t)}catch(S){t.onShowToast(`载入模板失败：${S.message}`)}});let B=n.querySelector("#perfAddPresetBtn");B&&(B.onclick=()=>{Ot=null,xn=!0,ut(e,t)});let C=n.querySelector("#perfCancelPresetFormBtn");C&&(C.onclick=()=>{Ot=null,xn=!1,ut(e,t)});let h=n.querySelector("#perfPresetForm");h&&(h.onsubmit=async S=>{S.preventDefault();let E=(n.querySelector("#perfPresetName")?.value||"").trim(),k=(n.querySelector("#perfPresetDesc")?.value||"").trim(),H=n.querySelector("#perfPresetDispatch")?.value||"keep",b=n.querySelector("#perfPresetSessions")?.value||"keep",N=(n.querySelector("#perfPresetCpu")?.value||"").trim(),d=(n.querySelector("#perfPresetCores")?.value||"").trim(),p=(n.querySelector("#perfPresetConc")?.value||"").trim(),w=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),U={id:Ot||"",name:E,description:k,dispatchPaused:H==="pause"?!0:H==="resume"?!1:null,suspendActiveSessions:b==="suspend"?!0:b==="resume"?!1:null,maxCpuPerformancePercent:N!==""?Number(N):null,testMaxCpuCores:d!==""?Number(d):null,maxConcurrency:p!==""?Number(p):null,maxConcurrentTestRuns:w!==""?Number(w):null};try{let V=await t.onSavePreset(U);Ot=null,xn=!1,t.onShowToast(`已保存性能预设「${E}」`),ut(V,t)}catch(V){t.onShowToast(`保存预设失败：${V.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(S=>{S.onclick=async()=>{let E=S.dataset.presetId||"";S.disabled=!0;try{let k=await t.onApplyPreset(E,!1);t.onShowToast(k.record.succeeded?`已应用预设「${k.record.presetName}」：${k.record.summary}`:`预设「${k.record.presetName}」部分失败：${k.record.errorMessage||k.record.summary}`),ut(k.snapshot,t)}catch(k){t.onShowToast(`应用预设失败：${k.message}`)}finally{S.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(S=>{S.onclick=()=>{Ot=S.dataset.presetId||null,xn=!0,ut(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(S=>{S.onclick=async()=>{try{let E=S.dataset.presetId||"",k=o.find(N=>N.id===E);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${k?.name||E}」吗？`,"删除",!0))return;let b=await t.onDeletePreset(E);Ot===E&&(Ot=null,xn=!1),t.onShowToast("已删除性能预设"),ut(b,t)}catch(E){t.onShowToast(`删除失败：${E.message}`)}}});let W=n.querySelector("#perfAddRuleBtn");W&&(W.onclick=()=>{Nt=null,Tn=!0,ut(e,t)});let O=n.querySelector("#perfCancelRuleFormBtn");O&&(O.onclick=()=>{Nt=null,Tn=!1,ut(e,t)});let K=S=>{n.querySelectorAll(".perf-rule-day-cb").forEach(E=>{E.checked=S.includes(Number(E.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>K([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>K([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>K([0,6]));let Q=n.querySelector("#perfRuleForm");Q&&(Q.onsubmit=async S=>{S.preventDefault();let E=(n.querySelector("#perfRuleTime")?.value||"").trim(),k=n.querySelector("#perfRulePreset")?.value||"",H=(n.querySelector("#perfRuleName")?.value||"").trim(),b=n.querySelector("#perfRuleNotify")?.checked??!0,N=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(d=>d.checked).map(d=>Number(d.value));try{let d=await t.onSaveRule({id:Nt||"",name:H,enabled:c?.enabled??!0,presetId:k,daysOfWeek:N,timeOfDay:E,notifyOnTrigger:b});Nt=null,Tn=!1,t.onShowToast("已保存定时计划规则"),ut(d,t)}catch(d){t.onShowToast(`保存规则失败：${d.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(S=>{S.onclick=async()=>{let E=S.dataset.ruleId||"",k=S.dataset.nextEnabled==="1";try{let H=await t.onToggleRule(E,k);t.onShowToast(k?"已启用定时规则":"已停用定时规则"),ut(H,t)}catch(H){t.onShowToast(`操作失败：${H.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(S=>{S.onclick=()=>{Nt=S.dataset.ruleId||null,Tn=!0,ut(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(S=>{S.onclick=async()=>{let E=S.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let H=await t.onDeleteRule(E);Nt===E&&(Nt=null,Tn=!1),t.onShowToast("已删除定时规则"),ut(H,t)}catch(H){t.onShowToast(`删除失败：${H.message}`)}}})}function Jo(e,t,n,s){let r=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),v=document.getElementById("schName"),u=document.getElementById("schKind"),c=document.getElementById("schIntervalWrap"),m=document.getElementById("schCronWrap"),f=document.getElementById("schIntervalMinutes"),g=document.getElementById("schCronExpr"),R=document.getElementById("schCronPreset"),F=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),P=document.getElementById("schTitleTemplate"),L=document.getElementById("schDesc"),$=document.getElementById("schPriority"),D=document.getElementById("schMode"),I=document.getElementById("schWorkflowWrap"),B=document.getElementById("schWorkflowId"),C=document.getElementById("schWorkflowMeta"),h=document.getElementById("schWorkflowInputsHost"),W=document.getElementById("schAutoMerge"),O=document.getElementById("schTierShortcutHost"),K=document.getElementById("schAdapter"),Q=document.getElementById("schModelSelectorHost"),S=document.getElementById("schPreset"),E=document.getElementById("schTagPicker"),k=document.getElementById("schEnabled"),H=document.getElementById("schPublish"),b=null,N=null,d=new Set,p=null,w=[],U=[],V={},y=0,M=()=>{let J=u.value==="Cron";c.classList.toggle("hidden",J),m.classList.toggle("hidden",!J)},x=async(J,ae=!0)=>{try{let G=D.value==="Workflow";if(I.classList.toggle("hidden",!G),!G){C.textContent="",h.classList.add("hidden"),h.innerHTML="";return}let ie=++y;V=ae?{...V,...gt(h)}:{};let ee=J!==void 0?J||"":B.value;ee&&!Array.from(B.options).some(re=>re.value===ee)&&(B.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(ee)}">${a(ee)}</option>`,B.value=ee);try{w=await Ct(e,b?.activeRepositoryId)}catch{w=[]}if(ie!==y)return;B.innerHTML=Pt(w,ee),B.value=ee;let ue=w.find(re=>re.canonicalRef===ee);if(C.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ee){U=[],h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{U=await Lt(e,ee)}catch{U=[]}if(ie!==y)return;h.innerHTML=Vt(U,V,!1,"sch")}catch{}},_=()=>{zt(O,b,{adapterName:K.value,model:p?.getValue()||""},{onSelectTier:(J,ae)=>{if(K.value==="auto")X("auto",J);else if(ae.isConfigured){let G=(b?.adapters||[]).find(ie=>ie.name.toLowerCase()===ae.adapterName.toLowerCase());G&&(K.value=G.name),X(K.value,ae.model)}else X(K.value,J),A(`${J.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);_()},onOpenTierConfig:s})},X=(J,ae)=>{if(!b)return;let G=J==="auto",ie=G?tt(b):J,ee=b.modelsByAdapter?.[ie]||[],ue=ae??(G?"flash":b.config.defaultModel||ee[0]?.modelId||"pro");p?p.setState({boardState:b,adapterName:J,value:ue,includeTierOptions:G}):p=ft(Q,{transport:e,boardState:b,adapterName:J,value:ue,allowEmpty:!1,includeTierOptions:G,allowCustom:!0,onChange:()=>_()}),_()},se=(J,ae,G)=>{if(!b)return;let ie=tt(b),ee=b.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${a(ie)}）</option>`,...ee.map(we=>`<option value="${a(we.name)}">${a(we.displayName||we.name)} (${we.isAvailable?"就绪":"未连"})</option>`)];J&&J!=="auto"&&!ee.some(we=>we.name===J)&&ue.push(`<option value="${a(J)}">${a(J)}</option>`),K.innerHTML=ue.join("");let re=J||ie;K.value=re,X(re,ae);let de=[...new Set(["default",...b.config?.verifyPresets||[],"skip"])];S.innerHTML=de.map(we=>`<option value="${a(we)}">${we==="default"?"默认验证":we==="skip"?"跳过验证":a(we)}</option>`).join(""),S.value=G||"default";let ke=It(b.snapshot?.tags||[]);if(ke.length===0){E.innerHTML='<div class="empty-col">暂无标签</div>';return}E.innerHTML=ke.map(({tag:we,depth:he})=>`
      <label class="picker-row" style="padding-left:${he*14+4}px;">
        <input type="checkbox" data-sch-tag="${we.id}" ${d.has(we.id)?"checked":""} />
        <span class="color-dot" style="background:${a(we.color)};"></span>
        <span class="picker-text">${a(we.name)}</span>
      </label>
    `).join(""),E.querySelectorAll("[data-sch-tag]").forEach(we=>{we.onchange=()=>{let he=Number(we.dataset.schTag);we.checked?d.add(he):d.delete(he)}})},j=()=>{N=null,d=new Set,l.textContent="新建定时任务",o.reset(),u.value="Interval",f.value="60",g.value="0 9 * * *",R.value="",F.value="",T.value="0",$.value="50",D.value="AutoImplement",B.innerHTML='<option value="">— 请选择工作流模板 —</option>',B.value="",U=[],V={},W.value=b?.config.autoMergeByDefault===!1?"false":"true",k.checked=!0,H.checked=!0,M(),x("",!1),se()},te=J=>{if(N=J.id,d=new Set(J.tagIds||[]),l.textContent=`编辑定时任务 #${J.id}：${J.name}`,v.value=J.name,u.value=J.scheduleKind,f.value=String(J.intervalMinutes||60),g.value=J.cronExpression||"0 9 * * *",R.value="",F.value=J.precheckCommand||"",T.value=String(typeof J.precheckTimeoutSeconds=="number"&&J.precheckTimeoutSeconds>=0?J.precheckTimeoutSeconds:0),P.value=J.taskTitleTemplate,L.value=J.taskDescription||"",$.value=String(J.priority),!Array.from(D.options).some(G=>G.value===J.executionMode)&&J.executionMode){let G=document.createElement("option");G.value=J.executionMode,G.textContent=J.executionMode,G.hidden=!0,D.appendChild(G)}D.value=J.executionMode||"AutoImplement";let ae=J.workflowId||"";B.innerHTML=ae?`<option value="">— 请选择工作流模板 —</option><option value="${a(ae)}">${a(ae)}</option>`:'<option value="">— 请选择工作流模板 —</option>',B.value=ae,W.value=J.autoMerge?"true":"false",k.checked=J.enabled,H.checked=J.publishImmediately,V=J.workflowInputs?{...J.workflowInputs}:{},M(),x(ae,!0),se(J.adapterName,J.model,J.verifyPreset)},Y=J=>{if(J.scheduleKind==="Cron")return`Cron: ${J.cronExpression||"-"}`;let ae=J.intervalMinutes;return ae%1440===0?`每 ${ae/1440} 天`:ae%60===0?`每 ${ae/60} 小时`:`每 ${ae} 分钟`},oe=J=>{let ae=!!(J.precheckCommand&&J.precheckCommand.trim()),G=J.lastPrecheckOutcome&&J.lastPrecheckOutcome!=="None";if(!ae&&!G&&(J.healthySkipCount||0)<=0)return"";let ie=An(J.lastPrecheckOutcome),ee=J.precheckTimeoutSeconds>0?`${J.precheckTimeoutSeconds}s`:"不限时",ue=J.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${a(De(J.lastPrecheckAtUtc))}</span>`:"",re=ae?`<div class="schedule-precheck-cmd" title="${a(J.precheckCommand)}">命令 (${ee})：${a(J.precheckCommand)}</div>`:"",de=J.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(J.lastPrecheckSummary)}">${a(J.lastPrecheckSummary)}</div>`:"";return`
      <div class="schedule-precheck-box ${ie.boxClass}">
        <div class="schedule-precheck-head">
          <span>
            <span class="tag ${ie.tagClass}">${a(ie.label)}</span>
            <span class="tag">健康跳过 ${J.healthySkipCount||0} 次</span>
          </span>
          ${ue}
        </div>
        ${re}
        ${de}
      </div>
    `},pe=()=>{if(!b)return;let J=b.snapshot?.scheduledTasks||[];if(J.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=J.map(G=>{let ie=G.lastTaskStatus?nt[G.lastTaskStatus]||G.lastTaskStatus:"已移除",ee=!!(G.lastTaskId&&G.lastTaskStatus&&!["Done","Cancelled"].includes(G.lastTaskStatus)),ue=!!(G.precheckCommand&&G.precheckCommand.trim()),re=An(G.lastPrecheckOutcome),de=G.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${G.lastTaskId}">上次工单 #${G.lastTaskId} [${a(ie)}]</button>`:'<span class="task-id">尚未触发建单</span>',ke=oe(G),we=G.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${a(G.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${G.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${G.lastTaskId}">查看阻塞工单 #${G.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${G.id}">消除警告</button>
            </div>
          </div>
        `:"",he=ue||G.lastPrecheckOutcome&&G.lastPrecheckOutcome!=="None"?`<span class="tag ${re.tagClass}">${a(re.label)}</span>`:"",xe=ue||(G.healthySkipCount||0)>0?` · 健康跳过 ${G.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${G.hasOverlapWarning||G.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(G.name)}</strong>
              <span class="tag ${G.enabled?"tag-hash":""}">${G.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${a(Y(G))}</span>
              ${G.executionMode==="Workflow"||G.workflowId?`<span class="tag tag-wf">WF:${a(yt(G.workflowId)||"Workflow")}</span>`:""}
              ${he}
              ${!ue&&ee?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${G.id} · 建单 ${G.triggerCount} 次${xe}</span>
          </div>
          <div class="task-id" style="margin-bottom:5px;">
            默认标题：${a(G.taskTitleTemplate)} · ${a(G.model)} · P${G.priority}
          </div>
          <div class="task-id" style="margin-bottom:6px;">
            下次触发：<strong>${G.enabled?a(De(G.nextRunAtUtc)):"已停用"}</strong>
            ${G.lastTriggeredAtUtc?` · 上次建单：${a(De(G.lastTriggeredAtUtc))}`:""}
          </div>
          ${ke}
          <div class="action-bar" style="justify-content:space-between;">
            <div>${de}</div>
            <div class="action-bar">
              <button type="button" class="btn btn-sm" data-toggle-sch="${G.id}" data-next-enabled="${G.enabled?"false":"true"}">${G.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-sm" data-trigger-sch="${G.id}">${ue?"立即体检":"立即触发"}</button>
              <button type="button" class="btn btn-sm" data-edit-sch="${G.id}">编辑</button>
              <button type="button" class="btn btn-danger btn-sm" data-del-sch="${G.id}">删除</button>
            </div>
          </div>
          ${we}
        </div>
      `}).join("");let ae=new Map(J.map(G=>[G.id,G]));i.querySelectorAll("[data-jump-sch-task]").forEach(G=>{G.onclick=()=>{Te("scheduleModal"),n(Number(G.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.toggleSch),ee=G.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(ie,ee),A(ee?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){A(`切换失败：${ue.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.triggerSch),ee=G.textContent||"立即触发";G.disabled=!0,G.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(ie);A(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){A(`触发失败：${ue.message}`)}finally{G.disabled=!1,G.textContent=ee}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(ie),A("警告标识已消除"),await t()}catch(ee){A(`消除失败：${ee.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(G=>{G.onclick=()=>{let ie=ae.get(Number(G.dataset.editSch));ie&&te(ie)}}),i.querySelectorAll("[data-del-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.delSch);(async()=>{try{await e.deleteSchedule(ie),A("定时任务已删除"),N===ie&&j(),await t()}catch(ee){A(`删除失败：${ee.message}`)}})()}})};u.onchange=M,D.onchange=()=>{x(void 0,!0)},B.onchange=()=>{V={},x(B.value,!1)},K.onchange=()=>{let J=K.value,ae=p?.getValue()||"",G=J==="auto"?tt(b):J,ie=b?.modelsByAdapter?.[G]||[],ee=J==="auto"||ie.some(ue=>ue.modelId.toLowerCase()===ae.toLowerCase());X(J,ee?ae:ie[0]?.modelId||ae)},R.onchange=()=>{R.value&&(g.value=R.value)};let z=()=>{p?.destroy(),p=null,Te("scheduleModal")};return We({id:"scheduleModal",onClose:z}),document.getElementById("closeScheduleModalBtn").onclick=z,document.getElementById("resetScheduleFormBtn").onclick=()=>j(),o.addEventListener("submit",J=>{J.preventDefault(),(async()=>{try{if(D.value==="Workflow"&&!B.value){A("选择工作流编排模式时请选择工作流模板");return}let ae;if(D.value==="Workflow"&&B.value){let re={...V,...gt(h)};for(let de of U)if(de.required&&!(re[de.name]??"").trim()){A(`请填写工作流必填参数：${de.name}`);return}ae=_t(re)}let G=F.value.trim(),ie=Number(T.value),ee=Number.isFinite(ie)&&T.value.trim()!==""?Math.max(0,Math.round(ie)):0,ue={name:v.value.trim(),enabled:k.checked,scheduleKind:u.value,intervalMinutes:Number(f.value)||60,cronExpression:u.value==="Cron"?g.value.trim():null,taskTitleTemplate:P.value.trim(),taskDescription:L.value.trim(),priority:Number($.value)||50,executionMode:D.value,workflowId:D.value==="Workflow"?B.value:null,clearWorkflowId:N!==null&&D.value!=="Workflow",...D.value==="Workflow"&&ae?{workflowInputs:ae}:{},clearWorkflowInputs:N!==null&&(D.value!=="Workflow"||!ae),autoMerge:W.value==="true",adapterName:K.value,model:p?.getValue()||"pro",verifyPreset:S.value,tagIds:[...d],publishImmediately:H.checked,precheckCommand:G||null,clearPrecheckCommand:N!==null&&!G,precheckTimeoutSeconds:ee};N!==null?(await e.updateSchedule(N,ue),A("定时任务已更新")):(await e.createSchedule(ue),A("定时任务已创建")),j(),await t()}catch(ae){A(`保存定时任务失败：${ae.message}`)}})()}),{open(J){b=J,j(),pe(),Re("scheduleModal",{focusSelector:"#schName"})},refresh(J){b=J,r.classList.contains("hidden")||(p?.setState({boardState:J}),_(),pe())}}}function sl(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let s=n.defaultValue??"",r=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${a(n.description)}</span>`:"";return`
      <label class="field">
        <span>${a(n.name)}${r} <code class="text-faint">(${a(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${a(n.name)}" value="${a(s)}" placeholder="${a(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function Qo(e,t={}){let n=document.getElementById("sessionLocalModal"),s=document.getElementById("closeSessionLocalModalBtn"),r=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),o=document.getElementById("wfLocalToggleLaunchBtn"),l=document.getElementById("wfLocalLaunchWrap"),v=document.getElementById("wfLocalLaunchForm"),u=document.getElementById("wfLocalLaunchWfId"),c=document.getElementById("wfLocalLaunchMeta"),m=document.getElementById("wfLocalLaunchInputsHost"),f=document.getElementById("wfLocalLaunchSubmitBtn"),g=document.getElementById("wfLocalRunList"),R=document.getElementById("wfLocalDetailHost"),F=[],T=null,P=null,L=new Map,$=new Map,D=new Map,I=new Map,B=new Map,C=new Map,h=[],W=[],O=0,K=null,Q="graph",S=()=>{K&&(K.destroy(),K=null)},E=(V,y)=>`${V}:${y?.run?.currentExecutionId||y?.run?.currentStepId||""}`,k=V=>{let y=`${V}:`;for(let M of[...L.keys()])(M===V||M.startsWith(y))&&L.delete(M);for(let M of[...$.keys()])(M===V||M.startsWith(y))&&$.delete(M)},H=V=>{let y=V.filter(x=>!x.isTerminal).length,M=V.filter(x=>x.waitingApproval||x.status==="WaitingApproval").length;t.onCountsChanged?.(y,M)},b=async V=>{let y=++O,M=V!==void 0?V:u.value;try{h=await Ct(e,null)}catch{h=[]}if(y!==O)return;let x=h.filter(X=>(!X.kind||X.kind==="Workflow")&&!X.hasCommandVerify);u.innerHTML=Pt(x,M,"— 选择可轻量运行的工作流 —"),u.value=M;let _=x.find(X=>X.canonicalRef===M);if(c.textContent=_?.description||"",!M){W=[],m.innerHTML="",m.classList.add("hidden");return}m.classList.remove("hidden"),m.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{W=await Lt(e,M)}catch{W=[]}y===O&&(m.innerHTML=sl(W))},N=()=>{let V=i.checked?F.filter(y=>!y.isTerminal):F;if(V.length===0){g.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}g.innerHTML=V.map(y=>{let M=tn(y.status),x=T===y.runId,_=y.waitingApproval||y.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${x?"is-selected":""}${_?" is-approval-item":""}" data-local-run="${a(y.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(y.workflowName||yt(y.workflowId))}</strong>
            <span class="tag ${M.cls}">${a(M.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(y.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${y.totalStepsExecuted}</span>
            ${y.currentStepId?`<span class="tag tag-plan">当前: ${a(y.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${a(De(y.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),g.querySelectorAll("[data-local-run]").forEach(y=>{y.onclick=()=>{let M=y.dataset.localRun;M&&p(M)}})},d=()=>{let V=document.getElementById("wfLocalApprovalNote");if(V&&T&&D.set(T,V.value),!P?.run){R.dataset.wfLocalSig!=="__empty__"&&(S(),R.dataset.wfLocalSig="__empty__",R.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:y,currentPrompt:M}=P,x=Array.isArray(P.executions)?P.executions:[],_=y.waitingApproval||y.status==="WaitingApproval",X=E(y.runId,P),se=P.pendingApproval||L.get(X)||null,j=$.get(X),te=I.get(y.runId),Y=B.get(y.runId),oe=C.get(y.workflowId),pe=tn(y.status),z=P.maxTotalSteps||oe?.preview?.maxTotalSteps||50,J=JSON.stringify({runId:y.runId,status:y.status,isTerminal:y.isTerminal,waitingApproval:_,currentStepId:y.currentStepId,currentExecutionId:y.currentExecutionId,totalStepsExecuted:y.totalStepsExecuted,maxSteps:z,lastError:y.lastError,outcomeSummary:y.outcomeSummary,execLen:x.length,lastExecStatus:x[x.length-1]?.status,lastExecEnded:x[x.length-1]?.endedAtUtc,loopDomains:y.loopDomainIterations,hasPreview:!!oe?.preview?.nodes?.length,approvalStep:se?.stepId,approvalNonce:se?.approvalNonce||"",requireNoteOnReject:!!se?.requireNoteOnReject,approvalErr:j,analyticsRounds:te?.rounds?.length??-1,analyticsTokens:te?`${te.totalInputTokens}:${te.totalOutputTokens}:${te.totalCachedTokens}:${te.totalEstimatedCostUsd}`:"",analyticsErr:Y||"",promptStep:M?.stepId,promptText:M?.fullPrompt||M?.prompt||"",viewMode:Q});if(R.dataset.wfLocalSig===J)return;S(),R.dataset.wfLocalSig=J;let ae="";if(_){let he=se?.approvalNonce||"",xe=se?.prompt||M?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Ie=D.get(y.runId)||"";ae=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${a(se?.stepId||y.currentStepId||"approval")})</span>
            ${se?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${a(xe)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${se?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${a(Ie)}</textarea>
          <div class="action-bar" style="justify-content:space-between;align-items:center;">
            <span class="text-faint" style="font-size:11px;">
              ${he?"审批凭证 (approvalNonce) 已就绪":j?`获取审批凭证失败：${a(j)}`:"正在安全通道获取审批凭证…"}
            </span>
            <div class="action-bar">
              ${he?"":'<button type="button" class="btn btn-sm" id="wfLocalRefreshNonceBtn">刷新审批凭证</button>'}
              <button type="button" class="btn btn-danger btn-sm" id="wfLocalRejectBtn" ${he?"":"disabled"}>✕ 驳回</button>
              <button type="button" class="btn btn-success btn-sm" id="wfLocalApproveBtn" ${he?"":"disabled"}>✓ 批准并继续</button>
            </div>
          </div>
        </div>
      `}let G=new Map(x.map(he=>[he.stepId,he])),ie=oe?.preview?.nodes?.length?oe.preview.nodes.map(he=>({id:he.id,label:he.label||he.id,kind:he.kind,parallelBranchIds:he.parallelBranchIds})):x.reduce((he,xe)=>(xe.stepId.includes("/")&&he.some(Ie=>Ie.id===xe.stepId.split("/")[0])||he.some(Ie=>Ie.id===xe.stepId)||he.push({id:xe.stepId,label:xe.stepId,kind:xe.stepKind}),he),[]),ee=ie.length>0?`<div class="wf-progress-strip">${ie.map((he,xe)=>{let Ie=G.get(he.id),He=y.currentStepId===he.id,Ke=Ie?.status||"Pending";He&&_?Ke="WaitingApproval":He&&y.status==="WaitingVerify"&&(!Ie||Ie.status==="Pending"||Ie.status==="Running")?Ke="WaitingVerify":He&&y.status==="WaitingMerge"&&(!Ie||Ie.status==="Pending"||Ie.status==="Running")?Ke="WaitingMerge":He&&y.status==="Running"&&(!Ie||Ie.status==="Pending")&&(Ke="Running");let Pe=bt(Ke),mt=Ie&&(Ie.globalAttempt>1||Ie.loopIteration>0)?`<span class="wf-step-iter">#${Ie.globalAttempt}${Ie.loopIteration>0?`/L${Ie.loopIteration}`:""}</span>`:"",$e="";if(he.kind.toLowerCase()==="parallel"){let Ae=he.parallelBranchIds?.length?he.parallelBranchIds:[...new Set(x.filter(q=>q.stepId.startsWith(`${he.id}/`)).map(q=>q.stepId))];Ae.length>0&&($e=`<span class="wf-step-iter">⑂${Ae.filter(ne=>{let ve=G.get(ne);return ve&&(ve.status==="Completed"||ve.status==="Done"||ve.status==="Skipped")}).length}/${Ae.length}</span>`)}return`
            ${xe>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Pe.cls}${He?" is-current":""}">
              <span>${Pe.icon}</span>
              <span class="wf-step-name">${a(he.label)}</span>
              <span class="wf-step-kind">${a(he.kind)}</span>
              ${$e}
              ${mt}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',re=Object.entries(y.loopDomainIterations||{}).map(([he,xe])=>`<span class="tag tag-wf">🔁 ${a(he)}: ${xe}</span>`).join(" "),de=x.slice(-15).reverse().map(he=>{let xe=bt(he.status),Ie=he.error||he.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${xe.cls}">${xe.icon} ${a(he.stepId)}</span>
          <span class="tag">${a(he.stepKind)}</span>
          <span class="tag">${he.loopIteration>0?`循环#${he.loopIteration}`:`第${he.globalAttempt}次`}</span>
          ${he.verdict?`<span class="tag">结论:${a(he.verdict)}</span>`:""}
          ${he.nextStepId?`<span class="tag">→ ${a(he.nextStepId)}</span>`:""}
          ${Ie?`<div class="wf-exec-note">${a(Ie)}</div>`:""}
        </div>
      `}).join(""),ke=!!oe?.preview?.nodes?.length,we=ke&&Q==="graph";if(R.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${a(y.workflowName||y.workflowId)}</strong>
            <span class="tag ${pe.cls}">${a(pe.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${a(y.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${a(y.workflowId)}</code> · 步数 ${y.totalStepsExecuted}/${z}
            ${y.storageDirPath?` · 存储: <code class="mono">${a(y.storageDirPath)}</code>`:""}
          </div>
        </div>
        <div class="action-bar">
          ${t.onOpenLibrary?'<button type="button" class="btn btn-xs" id="wfLocalViewTplBtn">在工作流视图打开</button>':""}
          ${y.isTerminal?"":'<button type="button" class="btn btn-danger btn-xs" id="wfLocalCancelRunBtn">取消运行</button>'}
        </div>
      </div>

      ${y.lastError?`<div class="banner banner-err">${a(y.lastError)}</div>`:""}
      ${y.outcomeSummary?`<div class="banner banner-info">${a(y.outcomeSummary)}</div>`:""}
      ${ae}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${re||'<span class="text-faint">无循环迭代</span>'}</div>
            ${ke?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${we?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${we?'<div id="wfLocalGraphHost"></div>':ee}
      </div>

      ${M&&!y.isTerminal?`
        <div class="section">
          <div class="section-head">
            <h3>当前步骤提示词 (${a(M.stepId||"")})</h3>
            ${M.effectiveSessionMode?`<span class="tag">${a(M.effectiveSessionMode)}</span>`:""}
          </div>
          <pre class="wf-local-prompt-pre">${a(M.fullPrompt||M.prompt||"（当前步骤为服务端自动执行或等待中）")}</pre>
        </div>
      `:""}

      <div class="section">
        <div class="section-head">
          <h3>执行历史 (${x.length})</h3>
        </div>
        <div class="wf-exec-list">${de||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${ss(te,{loading:!te&&!Y,error:Y,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:y.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{Q=Q==="graph"?"strip":"graph",delete R.dataset.wfLocalSig,d()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:y.runId,includeRounds:!0}).then(he=>{I.set(y.runId,he),B.delete(y.runId),T===y.runId&&(delete R.dataset.wfLocalSig,d())}).catch(he=>{B.set(y.runId,he.message),T===y.runId&&(delete R.dataset.wfLocalSig,d())})}),we&&oe?.preview){let he=document.getElementById("wfLocalGraphHost");he&&(K=Sn(he,{mode:"runtime",direction:"LR",readOnly:!0}),K.render(on(oe.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:y,executions:x,currentPrompt:M,isApprovalWait:_}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{Oe(y.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{U(),t.onOpenLibrary?.(y.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消轻量流程 ${y.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(y.runId,"用户在轻量流程面板取消运行"),A(`已取消 ${y.runId}`),await w(y.runId)}catch(xe){A(`取消失败：${xe.message}`)}})()}),_){let he=document.getElementById("wfLocalApprovalNote");he&&(he.oninput=()=>D.set(y.runId,he.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{k(y.runId),delete R.dataset.wfLocalSig,p(y.runId)});let xe=async Ie=>{try{let He=P?.pendingApproval||L.get(E(y.runId,P)),Ke=He?.approvalNonce;if(!Ke){A("尚未获取到审批凭证 (approvalNonce)");return}let Pe=document.getElementById("wfLocalApprovalNote"),mt=Pe?.value.trim()||void 0;if(!Ie&&He?.requireNoteOnReject&&!mt){A("该审批步骤要求驳回时必须填写原因说明"),Pe?.focus();return}await e.resolveWorkflowApproval(y.runId,{approved:Ie,approvalNonce:Ke,note:mt}),D.delete(y.runId),k(y.runId),delete R.dataset.wfLocalSig,A(Ie?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await w(y.runId)}catch(He){A(`审批失败：${He.message}`),k(y.runId),delete R.dataset.wfLocalSig,await p(y.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{xe(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{xe(!1)})}},p=async V=>{try{T=V,N();let y=await e.getWorkflowRun(V);if(T!==V)return;if(!y?.run)throw new Error("工作流运行详情数据不完整");P=y;let M=y.run.waitingApproval||y.run.status==="WaitingApproval",x=E(V,y);if(!M)k(V);else if(y.pendingApproval?.approvalNonce)L.set(x,y.pendingApproval),$.delete(x);else if(!L.get(x)?.approvalNonce)try{let _=await e.getWorkflowApproval(V);T===V&&(L.set(x,_),$.delete(x))}catch(_){$.set(x,_.message)}if(y.run.workflowId&&!C.has(y.run.workflowId))try{let _=await e.validateWorkflow(y.run.workflowId);C.set(y.run.workflowId,_)}catch{}try{let _=await e.getWorkflowAnalytics({runId:V,includeRounds:!0});T===V&&(I.set(V,_),B.delete(V))}catch(_){T===V&&B.set(V,_.message)}T===V&&d()}catch(y){S(),delete R.dataset.wfLocalSig,R.innerHTML=`<div class="banner banner-err">读取运行详情失败：${a(y.message)}</div>`}},w=async V=>{try{F=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],H(F),N();let M=V||(T&&F.some(x=>x.runId===T)?T:null)||F.find(x=>!x.isTerminal)?.runId||F[0]?.runId||null;M?await p(M):(T=null,P=null,d())}catch(y){g.innerHTML=`<div class="banner banner-err">${a(y.message)}</div>`}},U=()=>{S(),Te("sessionLocalModal")};return We({id:"sessionLocalModal",onClose:U}),s.onclick=U,r.onclick=()=>{w()},i.onchange=N,o.onclick=()=>{let V=l.classList.contains("hidden");l.classList.toggle("hidden",!V),V&&b()},u.onchange=()=>{b(u.value)},v.addEventListener("submit",V=>{V.preventDefault(),(async()=>{let y=u.value;if(!y){A("请选择要启动的工作流模板");return}let M=gt(m);for(let x of W)if(x.required&&!(M[x.name]??"").trim()){A(`请填写必填参数：${x.name}`);return}f.disabled=!0,f.textContent="启动中…";try{let _=(await e.startSessionLocalWorkflow({workflowId:y,inputs:Object.keys(M).length>0?M:void 0})).run?.runId;l.classList.add("hidden"),A(_?`已启动轻量流程 ${_}`:"已启动轻量流程"),await w(_)}catch(x){A(`启动失败：${x.message}`)}finally{f.disabled=!1,f.textContent="启动 wfl_* 运行"}})()}),{async open(V){Re("sessionLocalModal");try{V?(l.classList.remove("hidden"),await b(V)):l.classList.add("hidden"),await w()}catch(y){A(`打开轻量流程面板失败：${y.message}`)}},async refreshBadge(){try{let V=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});H(Array.isArray(V?.runs)?V.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await w()}catch{}},resetCaches(){S(),C.clear(),L.clear(),$.clear(),D.clear(),I.clear(),B.clear(),T=null,P=null,F=[],delete R.dataset.wfLocalSig},close:U}}var al=600,ol=18e4,ln=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),il=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function st(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function gs(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function rl(e){return e==null||!Number.isFinite(e)||e<=0?"":`${gs(e)}/s`}function ll(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=gs(e.downloadedBytes),r=e.totalBytes?` / ${gs(e.totalBytes)}`:"",i=rl(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${s}${r}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Yo(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),r=null,i=!1,o=!1,l=!1,v=!1,u=!1,c=null,m=!1,f=null,g=null,R=!1,F=null,T=null,P,L=!1,$=!1,D=(d,p)=>{if(!d)return!1;if(p!==null&&d.finishedAtUtc){let w=Date.parse(d.finishedAtUtc);if(Number.isFinite(w)&&w<p-5e3)return!1}return!0},I=()=>{Te("updateModal")};We({id:"updateModal",onClose:I}),s.onclick=I;let B=(d,p)=>{R===d&&!p||(R=d,d&&F===null?F=Date.now():d||(F=null),t.onReconnectingChange(d,p))},C=()=>{P!==void 0&&(window.clearTimeout(P),P=void 0)},h=()=>{C(),P=window.setTimeout(()=>{K()},al)},W=d=>{r=d,c=null,t.onStatusLoaded?.(d)},O=d=>{let p=g,w=D(d.lastResult,p)?d.lastResult:null,U=w?d:{...d,lastResult:null};if(C(),m=!1,f=null,g=null,T=null,B(!1),W(U),N(),w&&(w.rolledBack||!w.succeeded)){let y=w.message||(w.rolledBack?`更新失败并已自动回滚至 ${st(w.fromVersion)}`:`更新未成功（${st(w.fromVersion)} → ${st(w.toVersion)}）`);A(y,{isError:!0,durationMs:12e3});return}let V=st(w?.toVersion||U.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),A(`已热更新至 ${V}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(U),A(`已更新至 ${V}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function K(){if(!L){L=!0;try{let d=await e.getUpdateStatus();if(m&&f&&d.bootId&&d.bootId!==f){O(d);return}if(W(d),d.state==="Switching"){m=!0,f||(f=d.bootId),g===null&&(g=Date.now()),B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),N(),h();return}if(ln.has(d.state)){N(),h();return}C();let p=m;m=!1,f=null,g=null,B(!1),N(),p&&d.state==="Failed"&&d.errorMessage&&A(`更新失败：${d.errorMessage}`,{isError:!0})}catch{if(m||R||r?.state==="Switching"){if(R||B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(F?Date.now()-F:0)>=ol){C(),m=!1,B(!1),T="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",N(),A(T,{isError:!0});return}N(),h()}else C()}finally{L=!1}}}function Q(){C(),h()}async function S(){i=!0,c=null,Mt("updateModal")&&N();try{let d=await e.getUpdateStatus();return W(d),ln.has(d.state)&&(d.state!=="Checking"&&(m=!0,f||(f=d.bootId),g===null&&(g=Date.now())),d.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Q()),d}catch(d){return c=d.message||"读取更新状态失败",null}finally{i=!1,Mt("updateModal")&&N()}}async function E(){if(!(o||m||R)){o=!0,T=null,c=null,N();try{let d=await e.checkForUpdates();W(d),d.state==="Failed"&&d.errorMessage?A(`检查更新失败：${d.errorMessage}`,{isError:!0}):d.lastCheck&&(d.lastCheck.hasUpdate?A(`发现新版本 ${st(d.lastCheck.latestVersion)}`):A("当前已是最新版本"))}catch(d){let p=d.message||"检查更新失败";c=p,A(`检查更新失败：${p}`,{isError:!0})}finally{o=!1,N()}}}async function k(){if(!r||!r.lastCheck?.canApply||m||R)return;let d=r.activeMergeCount>0||r.activeTestCount>0;if(!(u&&d&&!await Fe(`当前仍有 ${r.activeMergeCount} 个在途合并与 ${r.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){f=r.bootId,m=!0,g=Date.now(),T=null,c=null,N();try{let p=await e.applyUpdate(u);if(W(p),p.bootId&&f&&p.bootId!==f){O(p);return}p.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),ln.has(p.state)?(N(),Q()):(m=!1,f=null,g=null,N(),p.state==="Failed"&&p.errorMessage&&A(`启动热更新失败：${p.errorMessage}`,{isError:!0}))}catch(p){let w=p.message||"触发更新失败";m=!1,f=null,g=null,c=w,N(),A(`触发更新失败：${w}`,{isError:!0})}}}async function H(){if(!l){l=!0,N();try{let d=await e.cancelUpdate();W(d),ln.has(d.state)||(C(),m=!1,f=null,g=null,B(!1)),A("已请求取消更新")}catch(d){A(`取消更新失败：${d.message}`,{isError:!0})}finally{l=!1,N()}}}async function b(){if(!v){v=!0,N();try{let d=await e.dismissUpdateResult();W(d)}catch(d){A(`关闭更新结果提示失败：${d.message}`,{isError:!0})}finally{v=!1,N()}}}function N(){if(!Mt("updateModal"))return;if(i&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${a(c||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let re=n.querySelector("#updateRetryLoadBtn");re&&(re.onclick=()=>{S()});return}let d=r,p=d.installMode==="ReleaseBundle",w=p?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',U=ct(d.currentCommit),V=o||R||ln.has(d.state),y=R||ln.has(d.state),M=!R&&il.has(d.state),x=p?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${a(d.effectiveFeedUrl||d.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${V?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${a(d.gitBranch||"未知分支")}${d.gitUpstream?` → ${a(d.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,_="";if(d.lastResult){let re=d.lastResult,ke=re.rolledBack||!re.succeeded?"banner-err":"banner-ok",we=re.rolledBack?`上次更新失败，已自动回滚至 ${st(re.fromVersion)}`:re.succeeded?`已成功更新：${st(re.fromVersion)} → ${st(re.toVersion)}`:`上次更新未成功（${st(re.fromVersion)} → ${st(re.toVersion)}）`;_=`
        <div class="banner ${ke} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${a(we)}</strong></div>
            ${re.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${a(re.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${a(De(re.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${v?"disabled":""}>知道了</button>
        </div>
      `}let X=T||c||(d.state==="Failed"?d.errorMessage:null),se=X?`<div class="banner banner-err">${a(X)}</div>`:"",j="";if(y){let re=ll(d,R),de=re.percent!==null?`${Math.max(2,Math.min(100,re.percent))}%`:"100%",ke=R||d.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",we=R||d.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=R||d.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${d.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";j=`
        <div class="${we}">
          <div class="test-progress-head">
            <span><strong>${a(re.title)}</strong></span>
            <span class="test-progress-meta">${a(re.meta)}</span>
          </div>
          <div class="subtask-progress-track subtask-progress-track-lg">
            <span class="${ke}" style="width:${de};"></span>
          </div>
          ${he}
          ${M?`
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="updateCancelBtn" class="btn btn-xs" ${l?"disabled":""}>${l?"取消中...":"取消更新"}</button>
            </div>
          `:""}
        </div>
      `}let te="",Y=d.lastCheck;if(Y&&!R&&d.state!=="Switching")if(!Y.hasUpdate)te=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${a(st(Y.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${a(De(Y.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let re=[];Y.assetSizeBytes&&re.push(`<span class="tag">包体积 ${a(gs(Y.assetSizeBytes))}</span>`),Y.latestCommit&&re.push(`<span class="tag mono">${a(ct(Y.latestCommit))}</span>`),!p&&Y.behindCount>0&&re.push(`<span class="tag tag-hash">落后 ${Y.behindCount} 提交</span>`),!p&&Y.aheadCount>0&&re.push(`<span class="tag tag-warn">领先 ${Y.aheadCount} 提交</span>`),!p&&Y.dirtyFileCount>0&&re.push(`<span class="tag tag-warn">未提交改动 ${Y.dirtyFileCount} 项</span>`),Y.publishedAtUtc&&re.push(`<span class="text-muted" style="font-size:11px;">发布于 ${a(De(Y.publishedAtUtc))}</span>`);let de=d.activeMergeCount>0||d.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${d.activeMergeCount}</strong> 个在途合并、<strong>${d.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",ke=Y.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${a(Y.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,we=Y.canApply&&!y?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${u?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";te=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${a(De(Y.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${a(st(Y.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${a(st(Y.latestVersion))}</strong>
              ${re.join("")}
            </div>
            ${Y.releaseNotes?`<pre class="update-notes-pre">${a(Y.releaseNotes)}</pre>`:""}
            ${de}
            ${ke}
            ${we}
          </div>
        `}else!Y&&!y&&(te=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let oe=!!(Y?.hasUpdate&&Y?.canApply&&!V),pe=!!Y?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${a(st(d.currentVersion))}</span>
            ${U?`<span class="tag mono" title="${a(d.currentCommit)}">${a(U)}</span>`:""}
            ${w}
          </div>
          ${d.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${a(De(d.builtAtUtc))}</span>`:""}
        </div>
        ${d.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${a(d.installDirectory)}</div>`:""}
        ${x}
      </div>

      ${_}
      ${se}
      ${j}
      ${te}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${V?"disabled":""}>
          ${fe("refresh",13)}<span>${o?"检查中...":"检查更新"}</span>
        </button>
        <div class="action-bar">
          ${pe?`
            <button type="button" id="updateApplyBtn" class="btn btn-primary btn-sm" ${oe?"":"disabled"}>
              ${fe("download",13)}<span>一键下载并热更新</span>
            </button>
          `:""}
          <button type="button" id="updateCloseFootBtn" class="btn btn-sm">关闭</button>
        </div>
      </div>
    `;let z=n.querySelector("#updateEditFeedBtn");z&&(z.onclick=()=>{I(),t.onOpenUpdateFeedSettings()});let J=n.querySelector("#updateDismissResultBtn");J&&(J.onclick=()=>{b()});let ae=n.querySelector("#updateCancelBtn");ae&&(ae.onclick=()=>{H()});let G=n.querySelector("#updateForceDuringMergeCb");G&&(G.onchange=()=>{u=G.checked});let ie=n.querySelector("#updateCheckBtn");ie&&(ie.onclick=()=>{E()});let ee=n.querySelector("#updateApplyBtn");ee&&(ee.onclick=()=>{k()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=I)}return{open(){Re("updateModal"),N(),S()},close:I,async loadInitialStatus(){try{let d=await e.getUpdateStatus();if(W(d),ln.has(d.state)&&(d.state!=="Checking"&&(m=!0,f=d.bootId,g===null&&(g=Date.now())),d.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Q()),!$&&d.lastResult){$=!0;let p=d.lastResult;p.rolledBack?A(`上次更新失败，已自动回滚至 ${st(p.fromVersion)}${p.message?`：${p.message}`:""}`,{isError:!0,durationMs:12e3}):p.succeeded?A(`已成功热更新至 ${st(p.toVersion)}`,{durationMs:6e3}):A(`上次更新未完成：${p.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return d}catch{return null}}}}var dl=600,Xo=6e4;function cl(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let s=Math.floor(n/60);if(s<60)return`${s} 分钟`;let r=Math.floor(s/60),i=s%60;if(r<24)return i>0?`${r} 小时 ${i} 分钟`:`${r} 小时`;let o=Math.floor(r/24),l=r%24;return l>0?`${o} 天 ${l} 小时`:`${o} 天`}function Zo(e,t){let n=document.getElementById("systemModalBody"),s=document.getElementById("closeSystemModalBtn"),r=null,i=!1,o=null,l=null,v="normal",u=null,c=null,m=null,f,g=!1,R=()=>{Te("systemModal")};We({id:"systemModal",onClose:R}),s.onclick=R;let F=()=>{f!==void 0&&(window.clearTimeout(f),f=void 0)},T=(W,O)=>{v=W,t.onLifecycleModeChange(W,O)},P=()=>{F(),f=window.setTimeout(()=>{L()},dl)};async function L(){if(!(g||v!=="restarting")){g=!0;try{let W=await e.getSystemStatus();if(u&&W.bootId&&W.bootId!==u){F(),r=W,o=null,m=null,u=null,c=null,l=null,T("normal"),e.resumeAutoSync(),Mt("systemModal")&&h(),A(`AgentBoard 已重启完成（PID ${W.pid}）`),await t.onRestartCompleted();return}if((c?Date.now()-c:0)>=Xo){F(),m="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",T("normal"),Mt("systemModal")&&h(),A(m,{isError:!0});return}P()}catch{if((c?Date.now()-c:0)>=Xo){F(),m="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",T("normal"),Mt("systemModal")&&h(),A(m,{isError:!0});return}P()}finally{g=!1}}}async function $(){if(v!=="restarting"){i=!0,o=null,Mt("systemModal")&&h();try{r=await e.getSystemStatus(),o=null,m=null,v==="stopped"&&(T("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(W){o=W.message||"无法连接到 AgentBoard 服务"}finally{i=!1,Mt("systemModal")&&h()}}}function D(W){if(!W)return"";let O=[];return W.runningTaskCount>0&&O.push(`${W.runningTaskCount} 个进行中工单`),W.activeMergeCount>0&&O.push(`${W.activeMergeCount} 个在途合并`),W.activeTestCount>0&&O.push(`${W.activeTestCount} 个在途测试`),O.join("、")}async function I(){if(l||v==="restarting")return;let W=D(r),O=W?`当前仍有 ${W}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Fe(O,"重启 AgentBoard","确认重启",!1)){l="restart",o=null,m=null,u=r?.bootId||null,h();try{let Q=await e.restartSystem();!u&&Q.bootId&&(u=Q.bootId),l=null,c=Date.now(),T("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),h(),P()}catch(Q){l=null;let S=Q.message||"发起重启失败";o=S,h(),A(`重启失败：${S}`,{isError:!0})}}}async function B(){if(l||v==="restarting")return;let W=D(r),O=W?`当前仍有 ${W}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Fe(O,"关闭 AgentBoard","确认关闭",!0)){l="shutdown",o=null,m=null,h();try{await e.shutdownSystem(),l=null,F(),e.stopAutoSync(),T("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),h(),A("已发送关闭指令，AgentBoard 服务正在停止")}catch(Q){l=null;let S=Q.message||"发起关闭失败";o=S,h(),A(`关闭失败：${S}`,{isError:!0})}}}async function C(){if(!i){i=!0,o=null,h();try{let W=await e.getSystemStatus();r=W,T("normal"),e.resumeAutoSync(),A(`已重新连接到 AgentBoard（PID ${W.pid}）`),await t.onRestartCompleted()}catch(W){o=W.message||"服务尚未启动，暂时无法连接",A("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,Mt("systemModal")&&h()}}}function h(){let W=r,O=v==="restarting",K=v==="stopped",Q=!!W?.isUpdating,S=O||K||Q||l!==null,E=W?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${a(st(W.version))}</span>
              <span class="tag">${W.isDaemon?"后台守护进程":"前台运行"}</span>
              <span class="tag">${W.installMode==="ReleaseBundle"?"自包含发行包":"源码模式"}</span>
            </div>
            <span class="text-muted mono" style="font-size:11px;">PID ${W.pid}</span>
          </div>
          <div class="system-meta-grid">
            <div class="system-meta-item">
              <span class="text-faint">监听地址</span>
              <span class="mono">${a(W.serverUrl)}</span>
            </div>
            <div class="system-meta-item">
              <span class="text-faint">已运行时长</span>
              <span title="启动于 ${a(De(W.startedAtUtc))}">${a(cl(W.startedAtUtc))}</span>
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
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",k="";if(O)k=`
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
      `;else if(K)k=`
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
      `;else if(Q)k=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let U=D(W);U&&(k=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${a(U)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let H=m||o,b=H?`<div class="banner banner-err">${a(H)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${E}
        ${k}
        ${b}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${fe("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${S?"disabled":""}>
              ${fe("refresh",13)}<span>${l==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${fe("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${S?"disabled":""}>
              ${fe("power",13)}<span>${l==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${K?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||O?"disabled":""}>
              ${fe("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let N=n.querySelector("#systemRestartBtn");N&&(N.onclick=()=>{I()});let d=n.querySelector("#systemShutdownBtn");d&&(d.onclick=()=>{B()});let p=n.querySelector("#systemRefreshBtn");p&&(p.onclick=()=>{$()});let w=n.querySelector("#systemReconnectBtn");w&&(w.onclick=()=>{C()})}return{open(){Re("systemModal"),h(),v!=="restarting"&&v!=="stopped"&&$()},reconnect(){return C()},getMode(){return v}}}var dn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function ei(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],r=n[2],i=n[3];return`#${s}${s}${r}${r}${i}${i}`.toLowerCase()}return t}function ti(e,t={}){let n=ei(t.initialColor||dn[0]);e.innerHTML=`
    <div class="color-picker-widget">
      <div class="color-picker-top">
        <label class="color-swatch-trigger" title="打开系统取色盘">
          <span class="color-swatch-preview" style="background:${a(n)};"></span>
          <input type="color" class="color-native-input" value="${a(n)}" aria-label="系统取色器" />
          <span class="color-trigger-icon">${fe("palette",13)}</span>
        </label>
        <input type="text" class="color-hex-input mono" value="${a(n)}" maxlength="7" spellcheck="false" aria-label="十六进制颜色值" placeholder="#b83232" />
      </div>
      <div class="color-preset-grid" role="group" aria-label="预设色板">
        ${dn.map(v=>`
          <button type="button" class="color-preset-dot ${v.toLowerCase()===n?"is-active":""}" data-preset-color="${v}" style="background:${v};" title="${v}" aria-label="选择颜色 ${v}"></button>
        `).join("")}
      </div>
    </div>
  `;let s=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),o=Array.from(e.querySelectorAll("[data-preset-color]")),l=(v,u)=>{n=ei(v,n),s.value=n,i.value=n,r.style.background=n;for(let c of o)c.classList.toggle("is-active",(c.dataset.presetColor||"").toLowerCase()===n);u&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),i.addEventListener("input",()=>{let v=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(v)&&l(v,!0)}),i.addEventListener("blur",()=>{l(i.value,!0)});for(let v of o)v.onclick=()=>{l(v.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:v=>l(v,!1)}}function ni(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),l=document.getElementById("tagParent"),v=document.getElementById("tagColorPickerHost"),u=document.getElementById("tagDesc"),c=document.getElementById("tagDefaultModelHost"),m=document.getElementById("tagDefaultPreset"),f=document.getElementById("tagDefaultWalkthrough"),g=document.getElementById("tagDefaultWorkflowId"),R=document.getElementById("tagWorkflowMeta"),F=document.getElementById("tagWorkflowInputsHost"),T=document.getElementById("tagPromptHint"),P=document.getElementById("tagSortOrder"),L=document.getElementById("tagDeletePolicy"),$=ti(v,{initialColor:dn[0]}),D=null,I=null,B=null,C=[],h=[],W={},O=0,K=async(b=!0,N)=>{try{let d=++O;W=b?{...W,...gt(F)}:{};let p=N!==void 0?N||"":g.value;p&&!Array.from(g.options).some(U=>U.value===p)&&(g.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${a(p)}">${a(p)}</option>`,g.value=p);try{C=await Ct(e,D?.activeRepositoryId)}catch{C=[]}if(d!==O)return;g.innerHTML=Pt(C,p,"（不指定 / 继承父级或默认）"),g.value=p;let w=C.find(U=>U.canonicalRef===p);if(R.textContent=w?[w.description,w.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!p){h=[],F.classList.add("hidden"),F.innerHTML="";return}F.classList.remove("hidden"),F.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{h=await Lt(e,p)}catch{h=[]}if(d!==O)return;F.innerHTML=Vt(h,W,!1,"tag")}catch{}},Q=(b,N="")=>{if(!D)return;let d=It(D.snapshot?.tags||[]);l.innerHTML=['<option value="">（根级标签）</option>',...d.filter(U=>U.tag.id!==b).map(U=>`<option value="${U.tag.id}">${"　".repeat(U.depth)}${a(U.tag.name)}</option>`)].join("");let p=tt(D);B?B.setState({boardState:D,adapterName:p,value:N,includeTierOptions:!0}):B=ft(c,{transport:e,boardState:D,adapterName:p,value:N,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let w=[...new Set(["default",...D.config?.verifyPresets||[],"skip"])];m.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...w.map(U=>`<option value="${a(U)}">${U==="default"?"默认验证":U==="skip"?"跳过验证":a(U)}</option>`)].join("")},S=(b=null)=>{I=null,i.textContent=b?`新建子标签（父标签 #${b}）`:"新建标签",r.reset(),$.setValue(dn[0]),P.value="0",f.value="",W={},g.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',g.value="",Q(null,""),l.value=b?String(b):"",K(!1,"")},E=b=>{I=b.id,i.textContent=`编辑标签 #${b.id}：${b.name}`,Q(b.id,b.defaultModel||""),o.value=b.name,l.value=b.parentId?String(b.parentId):"",$.setValue(b.color||dn[0]),u.value=b.description||"",m.value=b.defaultVerifyPreset||"",f.value=b.defaultRequireWalkthrough===!0?"true":b.defaultRequireWalkthrough===!1?"false":"",W=b.defaultWorkflowInputs?{...b.defaultWorkflowInputs}:{},T.value=b.promptHint||"",P.value=String(b.sortOrder||0),K(!0,b.defaultWorkflowId||"")},k=()=>{if(!D)return;let b=D.snapshot?.tags||[],N=It(b);if(N.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}s.innerHTML=N.map(({tag:p,depth:w})=>`
      <div class="tag-tree-row" style="padding-left:${w*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(p.color)};"></span>
          <strong>${a(p.name)}</strong>
          ${p.defaultModel?`<span class="tag">${a(p.defaultModel)}</span>`:""}
          ${p.defaultVerifyPreset?`<span class="tag">${a(p.defaultVerifyPreset)}</span>`:""}
          ${p.defaultWorkflowId?`<span class="tag tag-wf">WF:${a(yt(p.defaultWorkflowId))}</span>`:""}
          ${p.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':p.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${p.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${p.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${p.id}">删</button>
        </div>
      </div>
    `).join("");let d=new Map((D.snapshot?.tags||[]).map(p=>[p.id,p]));s.querySelectorAll("[data-add-child]").forEach(p=>{p.onclick=()=>S(Number(p.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(p=>{p.onclick=()=>{let w=d.get(Number(p.dataset.editTag));w&&E(w)}}),s.querySelectorAll("[data-del-tag]").forEach(p=>{p.onclick=()=>{let w=Number(p.dataset.delTag);(async()=>{try{await e.deleteTag(w,L.value),A("标签已移除"),I===w&&S(),await t()}catch(U){A(`删除失败：${U.message}`)}})()}})},H=()=>{B?.destroy(),B=null,Te("tagModal")};return We({id:"tagModal",onClose:H}),document.getElementById("closeTagModalBtn").onclick=H,document.getElementById("resetTagFormBtn").onclick=()=>S(),g.onchange=()=>{W={},K(!1,g.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let b=await e.seedDefaultTags();A(b.createdCount>0?`已补充导入 ${b.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch(b){A(`导入默认标签失败：${b.message}`)}})()},r.addEventListener("submit",b=>{b.preventDefault(),(async()=>{try{let N=l.value?Number(l.value):null,d={name:o.value.trim(),color:$.getValue()||dn[0],description:u.value.trim(),sortOrder:Number(P.value)||0},p=B?.getValue()||"",w=g.value?_t({...W,...gt(F)}):void 0;I!==null?(N!==null?d.parentId=N:d.clearParentId=!0,p?d.defaultModel=p:d.clearDefaultModel=!0,m.value?d.defaultVerifyPreset=m.value:d.clearDefaultVerifyPreset=!0,f.value==="true"?d.defaultRequireWalkthrough=!0:f.value==="false"?d.defaultRequireWalkthrough=!1:d.clearDefaultRequireWalkthrough=!0,g.value?(d.defaultWorkflowId=g.value,w?d.defaultWorkflowInputs=w:d.clearDefaultWorkflowInputs=!0):(d.clearDefaultWorkflowId=!0,d.clearDefaultWorkflowInputs=!0),T.value.trim()?d.promptHint=T.value.trim():d.clearPromptHint=!0,await e.updateTag(I,d),A("标签已更新")):(N!==null&&(d.parentId=N),p&&(d.defaultModel=p),m.value&&(d.defaultVerifyPreset=m.value),f.value==="true"?d.defaultRequireWalkthrough=!0:f.value==="false"&&(d.defaultRequireWalkthrough=!1),g.value&&(d.defaultWorkflowId=g.value,w&&(d.defaultWorkflowInputs=w)),T.value.trim()&&(d.promptHint=T.value.trim()),await e.createTag(d),A("标签已创建")),S(),await t()}catch(N){A(`保存标签失败：${N.message}`)}})()}),{open(b){D=b,S(),k(),Re("tagModal",{focusSelector:"#tagName"})},refresh(b){D=b,n.classList.contains("hidden")||(B?.setState({boardState:b}),k())}}}function si(e,t,n){let s=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),l=document.getElementById("inDesc"),v=document.getElementById("inPriority"),u=document.getElementById("inMode"),c=document.getElementById("taskAutoMergeWrap"),m=document.getElementById("taskManualNotice"),f=document.getElementById("taskAiConfigWrap"),g=document.getElementById("taskWalkthroughWrap"),R=document.getElementById("taskWorkflowLockNotice"),F=document.getElementById("taskWorkflowWrap"),T=document.getElementById("inWorkflowId"),P=document.getElementById("inWorkflowMeta"),L=document.getElementById("inWorkflowInputsHost"),$=document.getElementById("inAutoMerge"),D=document.getElementById("inParentTask"),I=document.getElementById("taskTierShortcutHost"),B=document.getElementById("inAdapter"),C=document.getElementById("inModelSelectorHost"),h=document.getElementById("inPreset"),W=document.getElementById("inRequireWalkthrough"),O=document.getElementById("publishFieldWrap"),K=document.getElementById("inPublish"),Q=document.getElementById("tagPicker"),S=document.getElementById("depSearchInput"),E=document.getElementById("depShowDone"),k=document.getElementById("depSelectedChips"),H=document.getElementById("depPicker"),b=document.getElementById("submitTaskBtn"),N=document.getElementById("taskAddImgBtn"),d=document.getElementById("taskAddFileBtn"),p=document.getElementById("taskAttImageInput"),w=document.getElementById("taskAttFileInput"),U=document.getElementById("taskAttDropZone"),V=document.getElementById("taskAttEmptyHint"),y=document.getElementById("taskAttList"),M=null,x=null,_=new Set,X=new Set,se=[],j=new Set,te=0,Y=!1,oe=!1,pe=!1,z=!1,J=!1,ae=null,G=!0,ie="",ee=null,ue=[],re=[],de={},ke=0;W.onchange=()=>{pe=!0};let we=()=>!!x?.workflowRunId,he=()=>!!(x&&(x.workflowRunId||!["Draft","Blocked","Queued"].includes(x.status))),xe=l.placeholder||"",Ie=()=>{let ye=u.value==="Manual";m.classList.toggle("hidden",!ye),c.classList.toggle("hidden",ye),f.classList.toggle("hidden",ye),g.classList.toggle("hidden",ye),l.placeholder=ye?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:xe},He=async(ye=!0,me)=>{try{let Se=u.value==="Workflow",Me=we();if(R.classList.toggle("hidden",!Me),u.disabled=he(),T.disabled=Me,Ie(),F.classList.toggle("hidden",!Se),!Se){P.textContent="",L.classList.add("hidden"),L.innerHTML="";return}let Be=++ke;de=ye?{...de,...gt(L)}:{};let qe=me!==void 0?me||"":T.value||x?.workflowId||"";qe&&!Array.from(T.options).some(Ee=>Ee.value===qe)&&(T.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(qe)}">${a(qe)}</option>`,T.value=qe);try{ue=await Ct(e,M?.activeRepositoryId)}catch{ue=[]}if(Be!==ke)return;T.innerHTML=Pt(ue,qe),T.value=qe;let be=ue.find(Ee=>Ee.canonicalRef===qe);if(P.textContent=be?[be.description,be.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):qe?"":"请选择要执行的工作流模板",!qe){re=[],L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{re=await Lt(e,qe)}catch{re=[]}if(Be!==ke)return;L.innerHTML=Vt(re,de,Me,"task")}catch{}},Ke=()=>{zt(I,M,{adapterName:B.value,model:ae||ee?.getValue()||""},{onSelectTier:(me,Se)=>{if(Y=!0,G=!1,ae=me,Se.isConfigured){if(M?.adapters?.some(Me=>Me.name.toLowerCase()===Se.adapterName.toLowerCase())){let Me=M.adapters.find(Be=>Be.name.toLowerCase()===Se.adapterName.toLowerCase()).name;B.value=Me}q(B.value,Se.model)}else q(B.value,me),A(`${me.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);Ke()},onOpenTierConfig:n?()=>{n()}:void 0});let ye=I.querySelector(".tier-shortcut-bar");if(ye&&M){let me=tt(M),Se=M.config?.defaultModel||"pro",Me=document.createElement("button");Me.type="button",Me.className=`btn btn-xs${G?" btn-primary":""}`,Me.title=`跟随当前默认配置（${me} / ${Se}），默认配置变更时未开始工单会自动同步`,Me.textContent=G?"✓ 跟随默认":"跟随默认",Me.onclick=()=>{Y=!0,G=!0,ae=null,B.value=me,q(me,Se)},ye.appendChild(Me)}},Pe=()=>JSON.stringify({title:o.value,desc:l.value,priority:v.value,mode:u.value,workflowId:T.value,workflowInputs:u.value==="Workflow"?{...de,...gt(L)}:{},autoMerge:$.value,parent:D.value,adapter:B.value,model:ee?.getValue()||"",preset:h.value,walkthrough:W.checked,publish:K.checked,deps:[..._].sort((ye,me)=>ye-me),tags:[...X].sort((ye,me)=>ye-me),attIds:se.map(ye=>ye.id)}),mt=()=>s.classList.contains("hidden")?!1:te>0||j.size>0?!0:Pe()!==ie,$e=()=>{V.classList.toggle("hidden",se.length>0||te>0);let ye=te>0?`<span class="tag tag-wait">⏳ 正在上传 ${te} 个附件...</span>`:"";y.innerHTML=as(se,e)+ye,bn(y,se,e,{onRemovePending:async me=>{se=se.filter(Se=>Se.id!==me.id),$e(),j.has(me.id)&&(j.delete(me.id),await e.deleteAttachment(me.id).catch(()=>{}))}})},Ae=async ye=>{if(ye.length!==0){te+=ye.length,$e();try{let me=await Wn(ye,e,{maxCount:50,currentCount:se.length});for(let Se of me)se.push(Se),j.add(Se.id);me.length>0&&A(`已添加 ${me.length} 个附件`)}catch(me){A(`上传附件失败：${me.message}`)}finally{te=Math.max(0,te-ye.length),$e()}}};N.onclick=()=>{p.value="",p.click()},d.onclick=()=>{w.value="",w.click()},p.onchange=()=>{let ye=p.files?Array.from(p.files):[];ye.length>0&&Ae(ye)},w.onchange=()=>{let ye=w.files?Array.from(w.files):[];ye.length>0&&Ae(ye)},Jt(U,ye=>{Ae(ye)}),Jt(l,ye=>{Ae(ye)}),l.addEventListener("paste",ye=>{let me=yn(ye.clipboardData);me.length>0&&(ye.preventDefault(),Ae(me))});let q=(ye,me)=>{if(!M)return;let Se=M.modelsByAdapter?.[ye]||[],Me=me||Se[0]?.modelId||"";ee?ee.setState({boardState:M,adapterName:ye,value:Me}):ee=ft(C,{transport:e,boardState:M,adapterName:ye,value:Me,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{Y=!0,G=!1,ae=null,Ke()}}),Ke()},ne=()=>{if(!M)return;let ye=It(M.snapshot.tags||[]);if(ye.length===0){Q.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}Q.innerHTML=ye.map(({tag:me,depth:Se})=>{let Me=X.has(me.id)?"checked":"",Be=[me.defaultModel?`模型:${me.defaultModel}`:"",me.defaultVerifyPreset?`验证:${me.defaultVerifyPreset}`:"",me.defaultWorkflowId?`工作流:${me.defaultWorkflowId}`:"",me.defaultRequireWalkthrough===!0?"需WT":me.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Se*14+4}px;">
          <input type="checkbox" value="${me.id}" ${Me} />
          <span class="color-dot" style="background:${a(me.color)};"></span>
          <span>${a(me.name)}</span>
          ${Be?`<span class="task-id">(${a(Be)})</span>`:""}
        </label>
      `}).join(""),Q.querySelectorAll('input[type="checkbox"]').forEach(me=>{me.onchange=()=>{let Se=Number(me.value);me.checked?X.add(Se):X.delete(Se),!x&&M&&ve(M.snapshot?.tags||[])}})},ve=ye=>{let me=new Map(ye.map(be=>[be.id,be])),Se=null,Me=null,Be=null,Qe=null,qe=null;for(let be of X){let Ee=be,it=new Set;for(;Ee&&!it.has(Ee);){it.add(Ee);let Ve=me.get(Ee);if(!Ve)break;!Se&&Ve.defaultModel&&(Se=Ve.defaultModel),!Me&&Ve.defaultVerifyPreset&&(Me=Ve.defaultVerifyPreset),!Qe&&Ve.defaultWorkflowId?(Qe=Ve.defaultWorkflowId,Ve.defaultWorkflowInputs&&Object.keys(Ve.defaultWorkflowInputs).length>0&&(qe={...Ve.defaultWorkflowInputs})):!qe&&Ve.defaultWorkflowInputs&&Object.keys(Ve.defaultWorkflowInputs).length>0&&(qe={...Ve.defaultWorkflowInputs}),Be===null&&typeof Ve.defaultRequireWalkthrough=="boolean"&&(Be=Ve.defaultRequireWalkthrough),Ee=Ve.parentId}}if(!Y&&Se){let be=nn(Se);if(be&&M){G=!1,ae=be;let Ee=Dn(M,be);if(Ee.isConfigured){let it=(M.adapters||[]).find(Ve=>Ve.name.toLowerCase()===Ee.adapterName.toLowerCase());it&&(B.value=it.name),q(B.value,Ee.model)}else q(B.value,Se)}else G=!1,ae=null,q(B.value,Se)}else if(!Y&&!Se&&M){G=!0,ae=null;let be=tt(M);B.value=be,q(be,M.config?.defaultModel||"pro")}if(!oe&&Me&&(h.value=Me),!pe){let be=!!D.value;W.checked=be?!1:Be!==null?Be:!!M?.config?.requireWalkthroughByDefault}!z&&!J&&(Qe?(u.value="Workflow",de=qe?{...qe}:{},He(!0,Qe)):u.value==="Workflow"&&(u.value="AutoImplement",T.value="",de={},He(!1,"")))},ge=()=>{if(!M)return;let ye=M.snapshot?.tasks||[],me=new Map((M.snapshot?.tags||[]).map(be=>[be.id,be])),Se=new Map(ye.map(be=>[be.id,be])),Me=S.value.trim().toLowerCase(),Be=E.checked,Qe=x?.id??-1;_.size===0?k.innerHTML='<span class="task-id">未选择前置工单</span>':(k.innerHTML=[..._].map(be=>{let Ee=Se.get(be),it=Ee?`#${Ee.id} ${Ee.title}`:`#${be}`;return`<span class="chip">#${be} ${a(Ee?Ee.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${be}" title="${a(it)}">×</button></span>`}).join(""),k.querySelectorAll("[data-remove-dep]").forEach(be=>{be.onclick=()=>{_.delete(Number(be.dataset.removeDep)),ge()}}));let qe=ye.filter(be=>!be.isArchived&&be.id!==Qe&&be.status!=="Cancelled").filter(be=>Be||be.status!=="Done"||_.has(be.id)).filter(be=>{if(!Me)return!0;let Ee=Me.startsWith("#")?Me.slice(1):Me,it=(be.tagIds||[]).map(Ve=>me.get(Ve)?.name||"").join(" ").toLowerCase();return String(be.id).includes(Ee)||be.title.toLowerCase().includes(Me)||(nt[be.status]||be.status).toLowerCase().includes(Me)||it.includes(Me)}).sort((be,Ee)=>{let it=be.status==="Done"?1:0,Ve=Ee.status==="Done"?1:0;return it!==Ve?it-Ve:Ee.id-be.id});H.innerHTML=qe.length>0?qe.slice(0,80).map(be=>{let Ee=_.has(be.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${be.id}" ${Ee} />
              <span class="status-badge st-${a(be.status)}">${a(nt[be.status]||be.status)}</span>
              <span class="task-key task-key-sm">#${be.id}</span>
              <span class="picker-text">${a(be.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',H.querySelectorAll('input[type="checkbox"]').forEach(be=>{be.onchange=()=>{let Ee=Number(be.value);be.checked?_.add(Ee):_.delete(Ee),ge()}})};B.onchange=()=>{Y=!0,G=!1,ae=null;let ye=B.value,me=ee?.getValue()||"",Se=M?.modelsByAdapter?.[ye]||[],Me=Se.some(Be=>Be.modelId.toLowerCase()===me.toLowerCase());q(ye,Me?me:Se[0]?.modelId||me)},h.onchange=()=>{oe=!0},u.onchange=()=>{z=!0,He(!0)},T.onchange=()=>{J=!0,de={},He(!1,T.value)},D.onchange=()=>{!x&&M&&ve(M.snapshot?.tags||[])},S.oninput=ge,E.onchange=ge;let Le=(ye,me,Se,Me,Be,Qe)=>{M=ye,B.innerHTML=(ye.adapters||[]).map(Ee=>`<option value="${a(Ee.name)}">${a(Ee.displayName||Ee.name)} (${Ee.isAvailable?"就绪":"未连"})</option>`).join(""),B.value=Me;let qe=[...new Set(["default",...ye.config?.verifyPresets||[],"skip"])];h.innerHTML=qe.map(Ee=>`<option value="${a(Ee)}">${Ee==="default"?"默认验证":Ee==="skip"?"跳过验证":a(Ee)}</option>`).join(""),h.value=qe.includes(Qe)?Qe:"default";let be=(ye.snapshot?.tasks||[]).filter(Ee=>!Ee.isArchived&&Ee.id!==me&&Ee.status!=="Cancelled");D.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...be.map(Ee=>`<option value="${Ee.id}">#${Ee.id} [${a(nt[Ee.status]||Ee.status)}] ${a(Ee.title)}</option>`)].join(""),D.value=Se?String(Se):"",q(Me,Be),S.value="",E.checked=!1,ne(),ge()},je=(ye,me=null,Se)=>{x=null,Y=!1,oe=!1,pe=!1,z=!1,J=!1,G=!0,ae=null,_=new Set,X=new Set,se=[],j=new Set,te=0,re=[],de={},r.textContent=me?`派发子工单（父工单 #${me}）`:"新建工单",b.textContent="创建工单",O.classList.remove("hidden"),i.reset(),v.value="50",u.value="AutoImplement",u.disabled=!1,T.disabled=!1,T.innerHTML='<option value="">— 请选择工作流模板 —</option>',T.value="",$.value=ye.config.autoMergeByDefault?"true":"false",W.checked=me?!1:!!ye.config.requireWalkthroughByDefault,K.checked=!0,Le(ye,null,me,tt(ye),ye.config.defaultModel||"pro","default"),He(!1,""),$e(),Se?.title&&(o.value=Se.title),Se?.description&&(l.value=Se.description),ie=Pe(),Re("taskModal",{focusSelector:"#inTitle"})},at=(ye,me,Se)=>{if(x=me,Y=!1,oe=!0,pe=!0,z=!0,J=!!me.workflowId,re=[],de=me.workflowInputs?{...me.workflowInputs}:{},G=me.modelSource==="default",ae=me.modelSource?.startsWith("tier:")?nn(me.modelSource.slice(5)):null,_=new Set(me.dependencyIds||[]),X=new Set(me.tagIds||[]),se=Se?[...Se]:[],j=new Set,te=0,r.textContent=`编辑工单 #${me.id} · r${me.revision??1}`,b.textContent="保存修改",O.classList.add("hidden"),o.value=me.title,l.value=me.description,v.value=String(me.priority),!Array.from(u.options).some(Qe=>Qe.value===me.executionMode)&&me.executionMode){let Qe=document.createElement("option");Qe.value=me.executionMode,Qe.textContent=me.executionMode,Qe.hidden=!0,u.appendChild(Qe)}u.value=me.executionMode||"AutoImplement";let Be=me.workflowId||"";if(T.innerHTML=Be?`<option value="">— 请选择工作流模板 —</option><option value="${a(Be)}">${a(Be)}</option>`:'<option value="">— 请选择工作流模板 —</option>',T.value=Be,$.value=me.autoMerge?"true":"false",W.checked=!!me.requireWalkthrough,Le(ye,me.id,me.parentTaskId??null,me.adapterName,me.model,me.verifyPreset),He(!0,Be),$e(),ie=Pe(),Re("taskModal",{focusSelector:"#inTitle"}),!Se){let Qe=me.id;e.getTask(Qe).then(qe=>{if(x?.id===Qe&&qe?.detail?.attachments){let be=se.filter(Ee=>j.has(Ee.id));se=[...qe.detail.attachments,...be],$e(),ie=Pe()}}).catch(()=>{})}},en=()=>{let ye=[...j];j.clear();for(let me of ye)e.deleteAttachment(me).catch(()=>{})},pt=()=>{en(),ee?.destroy(),ee=null,Te("taskModal"),x=null,se=[]};return We({id:"taskModal",onClose:pt,hasUnsavedChanges:mt,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=pt,document.getElementById("cancelTaskModalBtn").onclick=pt,i.addEventListener("submit",ye=>{ye.preventDefault(),(async()=>{try{let me=B.value,Se=ee?.getValue()||"",Me=u.value==="Manual",Be=!!ee?.isCustomValue(),Qe=!!ee?.shouldSaveCustom();if(!Me&&!Se){A("请选择或输入有效的模型 ID");return}if(!Me&&Be&&Qe&&await e.saveModel(me,Se,Se,"开单时保存的自定义模型"),te>0){A("请等待附件上传完成后再提交");return}let qe=D.value,be=qe?Number(qe):void 0,Ee=se.map(Dt=>Dt.id),it=we();if(u.value==="Workflow"&&!T.value&&!it){A("选择工作流编排模式时必须指定工作流模板");return}let Ve;if(!it&&u.value==="Workflow"&&T.value){let Dt={...de,...gt(L)};for(let un of re)if(un.required&&!(Dt[un.name]??"").trim()){A(`请填写工作流必填参数：${un.name}`);return}Ve=_t(Dt)}let Ge={title:o.value.trim(),description:l.value.trim(),priority:Number(v.value),executionMode:u.value,autoMerge:$.value==="true",requireWalkthrough:W.checked,verifyPreset:h.value,dependencyIds:[..._],tagIds:[...X],attachmentIds:Ee};if(x)it||he()?delete Ge.executionMode:u.value==="Workflow"&&T.value?(Ge.workflowId=T.value,Ve?Ge.workflowInputs=Ve:x.workflowInputs&&Object.keys(x.workflowInputs).length>0&&(Ge.clearWorkflowInputs=!0)):(x.workflowId&&(Ge.clearWorkflowId=!0),x.workflowInputs&&Object.keys(x.workflowInputs).length>0&&(Ge.clearWorkflowInputs=!0)),Y&&(G?Ge.useDefaultModel=!0:ae?(Ge.adapterName="auto",Ge.model=ae):(Ge.adapterName=me,Ge.model=Se)),be?Ge.parentTaskId=be:Ge.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(x.status)||x.executionMode==="Manual"&&x.status==="Waiting"&&x.waitKind==="HumanAction"||delete Ge.dependencyIds,typeof x.revision=="number"&&x.revision>0&&(Ge.expectedRevision=x.revision),await e.updateTask(x.id,Ge),j.clear(),A(`工单 #${x.id} 已保存修改`);else{G||(ae?(Ge.adapterName="auto",Ge.model=ae):Y&&(Ge.adapterName=me,Ge.model=Se)),be&&(Ge.parentTaskId=be),u.value==="Workflow"&&T.value&&(Ge.workflowId=T.value,Ve&&(Ge.workflowInputs=Ve)),Ge.publishImmediately=K.checked;let Dt=await e.createTask(Ge);j.clear(),A(`已创建工单 #${Dt.id}`)}pt(),await t()}catch(me){await ht(me,{actionLabel:x?`保存工单 #${x.id}`:"保存工单",onRefresh:async()=>{pt(),await t()}})||A(`操作失败：${me.message}`)}})()}),{openCreate:je,openEdit:at,refresh:ye=>{M=ye,s.classList.contains("hidden")||(ee?.setState({boardState:ye}),Ke())},close:pt}}function ai(e,t){let n=document.getElementById("testProfilerBody"),s=document.getElementById("profTabRadarBtn"),r=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),o=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),v="radar",u=null,c=null,m=null,f="",g="",R=!1,F="Tools/Testing/SmartTest.json",T=!1,P=()=>{s.classList.toggle("active",v==="radar"),r.classList.toggle("active",v==="slow"),i.classList.toggle("active",v==="smart")},L=()=>{if(P(),T&&!u&&v!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}v==="radar"?$():v==="slow"?D():I()},$=()=>{if(!u){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let O=u.latestProfile,K=u.activeDiagnostics||[],Q=u.recentRuns||[],S=(u.flakyTests||[]).filter(V=>V.flakyTransitions>0).length,E=O?`${Number(O.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(O.parallelismEfficiencyRatio??0)*100)}%)`:"-",k=O?ze(O.wallDurationMs):"-",H=O?`${O.totalCases} 项（${O.failedCases} 失败）`:"暂无明细",b=K.length>0?K.map(V=>`
            <div class="prof-diag-card ${V.severity==="Error"?"prof-diag-err":V.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${a(V.code)}</span>
                <strong>${a(V.title)}</strong>
              </div>
              <div class="prof-diag-msg">${a(V.message)}</div>
              ${V.suggestion?`<div class="prof-diag-sug">💡 ${a(V.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',N=Array.isArray(O?.stepProfiles)?O.stepProfiles:[],d=O&&N.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${O.taskId} · ${a(O.runId)}）</span></div>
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
              ${N.map(V=>`
                <tr class="${V.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${a(V.stepCommand)}">${V.isSerialBottleneck?"⚠ ":""}${a(V.shortLabel)}</td>
                  <td>${a(ze(V.wallDurationMs))}</td>
                  <td>${V.cumulativeCaseDurationMs>0?a(ze(V.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${V.allocatedCores} 核</td>
                  <td>${(V.effectiveParallelism??0)>0?`${Number(V.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${V.totalCases>0?`${V.totalCases}${V.failedCases>0?` (${V.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",p=Math.max(1,...Q.map(V=>V.wallDurationMs)),w=Q.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${Q.length} 次）</span></div>
        <div class="prof-trend-list">
          ${Q.slice().reverse().map(V=>{let y=Math.max(4,Math.round(V.wallDurationMs/p*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${V.taskId} · ${a(V.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${V.failedCases>0?"is-fail":""}" style="width:${y}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${a(ze(V.wallDurationMs))} · ${Number(V.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${a(k)}</div>
          <div class="prof-kpi-sub">${a(H)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${a(E)}</div>
          <div class="prof-kpi-sub">${O?`配额 ${O.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${K.length}</div>
          <div class="prof-kpi-sub">${u.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${S}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${b}</div>
      ${d}
      ${w}
    `;let U=document.getElementById("profCreateOptTaskBtn");U&&(U.onclick=()=>{let V=[];if(K.length>0){V.push("## 检测到的测试瓶颈告警");for(let y of K)V.push(`- [${y.code}] ${y.title}: ${y.message}${y.suggestion?`（建议：${y.suggestion}）`:""}`);V.push("")}if((u?.slowestSuites||[]).length>0){V.push("## Top 慢测试套件/类");for(let y of(u?.slowestSuites||[]).slice(0,8))V.push(`- ${y.suiteKey}: 中位 ${(y.medianDurationMs/1e3).toFixed(1)}s（占比 ${y.sharePercent}% / ${y.caseCount} 用例）`)}W(),t("优化高耗时测试套件与并行分片效率",V.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},D=()=>{let O=u?.slowestSuites||[],K=u?.latestProfile?.topSlowCases||[],Q=u?.flakyTests||[],S=u?.configHealth||c?.configHealth,E=S?.advisorySlowClassMs??3e4,k=S?.advisorySlowCaseMs??5e3,H=O.length>0?`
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
              ${O.map(d=>{let p=d.deltaVsBaselineMs?`${d.deltaVsBaselineMs>0?"+":""}${ze(d.deltaVsBaselineMs)}`:"-",w=(d.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"",U=d.latestDurationMs>0?d.latestDurationMs:d.medianDurationMs,V=E>0&&U>=E,y=V?`<span class="prof-slow-badge" title="超过慢类告警阈值 ${a(ze(E))}">慢类短板</span>`:"";return`
                  <tr class="${V?"is-bottleneck-row":""}">
                    <td class="mono">${a(d.suiteKey)}${y}</td>
                    <td>${a(ze(d.medianDurationMs))}</td>
                    <td>${a(ze(d.latestDurationMs))}</td>
                    <td ${w}>${a(p)}</td>
                    <td>${d.caseCount}</td>
                    <td>${Number(d.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',b=K.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${K.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${K.map(d=>{let p=k>0&&d.durationMs>=k,w=p?`<span class="prof-slow-badge" title="超过超慢单用例阈值 ${a(ze(k))}">超慢用例</span>`:"";return`
                  <tr class="${p?"is-bottleneck-row":""}">
                    <td class="mono">${a(d.suiteKey)}</td>
                    <td class="mono">${a(d.caseName)}${w}</td>
                    <td>${a(ze(d.durationMs))}</td>
                    <td>${a(d.outcome)}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:"",N=Q.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${Q.map(d=>`
                <tr>
                  <td class="mono">${a(`${d.suiteKey}.${d.caseName}`)}</td>
                  <td><strong style="color:${d.flakyTransitions>0?"var(--warn)":"inherit"};">${d.flakyTransitions}</strong></td>
                  <td>${d.passCount} / ${d.failCount}</td>
                  <td class="text-muted">${a(d.lastErrorSummary||"-")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="text-muted" style="margin-top:10px;font-size:12px;">暂未发现跨次通败翻转的不稳定用例。</div>';n.innerHTML=`
      <div class="prof-section-head"><span>历史最慢测试类 / 套件排行</span></div>
      ${H}
      ${b}
      ${N}
    `},I=()=>{let O=c?.configHealth||u?.configHealth,K=O?`${O.status}${O.hotReloaded?" · 已热重载":""}`:"未检测",Q=c?.previewSteps||[],S=(m?.projectGraph?.length?m.projectGraph:c?.projectGraph)||[],E=m?JSON.stringify(m.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${a(K)}</strong>
          ${O?.preset?`<span class="tag">preset: ${a(O.preset)}</span>`:""}
          ${O?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${a(O?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${a(O?.externalSmartTestPath||"未独立外置")}
        </div>
        ${O?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${O.warnings.map(a).join("；")}</div>`:""}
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
          <input id="profChangedPathsInput" type="text" class="mono" value="${a(g)}" placeholder="例如 Src/Core/Foo.cs, Tools/..." />
        </label>
        <label class="checkbox-inline" style="padding-top:18px;">
          <input id="profForceFullCb" type="checkbox" ${R?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${Q.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${Q.length} 步${c?.detectedPreset?` · 识别生态 ${a(c.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${Q.map(w=>`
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

      ${S.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${S.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${S.slice(0,20).map(w=>{let U=Array.isArray(w.coveredTestIds)?w.coveredTestIds:[];return`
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

      ${m?`
        <div class="prof-section-head" style="margin-top:12px;">
          <span>推荐分片配置草案（${a(m.displayName)}）</span>
          <div class="action-bar" style="gap:6px;">
            <input id="profWritePathInput" type="text" class="mono" value="${a(F)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(m.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(m.notes||[]).map(a).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${a(E)}</pre>
      `:""}
    `;let k=document.getElementById("profPresetSelect");k.value=f,k.onchange=()=>{f=k.value};let H=document.getElementById("profChangedPathsInput");H.onchange=()=>{g=H.value};let b=document.getElementById("profForceFullCb");b.onchange=()=>{R=b.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{C()},document.getElementById("profGenerateDraftBtn").onclick=()=>{h(!1)};let N=document.getElementById("profWritePathInput");N&&(N.onchange=()=>{F=N.value.trim()||"Tools/Testing/SmartTest.json"});let d=document.getElementById("profCopyDraftBtn");d&&E&&(d.onclick=()=>{Oe(E,"已复制推荐 SmartTest JSON")});let p=document.getElementById("profWriteDraftBtn");p&&(p.onclick=()=>{(async()=>{let w=(N?.value||F).trim()||"Tools/Testing/SmartTest.json";await Fe(`确定将自动生成的推荐分片配置写入仓库文件 ${w} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await h(!0,w)})()})},B=async()=>{T=!0;try{L(),u=await e.getTestProfiler(15,15)}catch(O){A(`加载测试性能画像失败：${O.message}`)}finally{T=!1;try{L()}catch(O){A(`渲染测试性能画像失败：${O.message}`)}}},C=async()=>{try{let O=g.split(/[,;\n]/).map(K=>K.trim()).filter(Boolean);c=await e.previewSmartTest({preset:f||void 0,changedPaths:O.length>0?O:void 0,forceFull:R}),L()}catch(O){A(`预览智能分片失败：${O.message}`)}},h=async(O,K)=>{try{m=await e.generateSmartTest({preset:f||void 0,writeFile:O,outputPath:K||F}),O?(A(m.writtenFilePath?`已写入 ${m.writtenFilePath}`:"已写入推荐配置文件"),await C()):L()}catch(Q){A(`生成推荐分片配置失败：${Q.message}`)}},W=()=>{Te("testProfilerModal")};return We({id:"testProfilerModal",onClose:W}),l.onclick=W,o.onclick=()=>{v==="smart"?C():B()},s.onclick=()=>{v="radar",L()},r.onclick=()=>{v="slow",L()},i.onclick=()=>{v="smart",L(),c||C()},{open:async()=>{v="radar",Re("testProfilerModal"),await B()},reset:()=>{u=null,c=null,m=null},close:W}}var ul=new Set(["Draft","Blocked","Queued"]),pl=new Set(["Planning","Running","Waiting","MergeQueued"]),ml=new Set(["Done","Cancelled"]),oi=8,lt=null;function Mn(e){lt&&lt.container===e&&(e.removeEventListener("scroll",lt.onScroll),e.removeEventListener("click",lt.onClick),e.removeEventListener("keydown",lt.onKeyDown),lt.resizeObserver&&lt.resizeObserver.disconnect(),lt.scrollRafId!==null&&window.cancelAnimationFrame(lt.scrollRafId),lt.measureRafId!==null&&window.cancelAnimationFrame(lt.measureRafId),lt=null),delete e.dataset.vboardMounted}function ci(e,t){let n=lt;if(!n||n.container!==e)return;let s=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(s<0)return;let r=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function Xs(e,t){let n=lt;if(!n||n.container!==e)return!1;let s=n.items.findIndex(l=>l.kind==="task-row"&&l.task.id===t);if(s<0)return!1;let r=n.offsets[s]??0,i=e.clientHeight||window.innerHeight||640,o=Math.max(0,r-Math.round(i*.25));return e.scrollTo({top:o,behavior:"smooth"}),Vn(n,!1),!0}function ui(e,t,n,s){let{snapshot:r,mergeQueue:i}=t,o=Array.isArray(r?.tasks)?r.tasks:[],l=Array.isArray(r?.tags)?r.tags:[],v=new Map(l.map(p=>[p.id,p])),u=new Map;for(let p of r?.scheduledTasks||[])if(p.hasOverlapWarning&&p.lastTaskId){let w=u.get(p.lastTaskId)||[];w.push(p),u.set(p.lastTaskId,w)}let c=new Set(r?.staleSessionTaskIds||[]),m=r?.sessionActivities||{},f=r?.unreadMessageCounts||{},g=$l(o,r?.subtaskProgressByTaskId),R=co(t.testQueue),F=uo(i),T=i?.active??null,P=new Map(o.map(p=>[p.id,p])),L=r?.statusEnteredAtUtcByTaskId||{},$={boardState:t,taskById:P,tagById:v,blockingSchedulesByTaskId:u,staleSet:c,sessionActivities:m,unreadCounts:f,subtaskProgressMap:g,testRunByTaskMap:R,mergeEntryByTaskMap:F,activeMerge:T,statusEnteredAtByTask:L,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},D=p=>!p.isArchived&&(p.status==="Failed"||p.status==="PlanReady"||p.status==="Waiting"&&(p.waitKind==="WorkflowApproval"||p.waitKind==="HumanAction")),I=o.filter(D).sort((p,w)=>{let U=ri(p,L),V=ri(w,L);return U-V||p.id-w.id}),B=o.filter(p=>!p.isArchived&&!D(p)),C=li(B),h=di(C),W=B.filter(p=>ul.has(p.status)).length,O=B.filter(p=>pl.has(p.status)).length,K=B.filter(p=>ml.has(p.status)).length,Q=B.filter(p=>p.status==="Done").map(p=>p.id),S=o.filter(p=>!!p.isArchived),E=n.archivedSectionExpanded?S.length:r.archivedTaskCount??S.length,k=n.archivedSectionExpanded?li(S,"desc"):[],H=di(k),b=fl(e,$,s),N=e.clientWidth||window.innerWidth||1024;b.lastContainerWidth>0&&Math.abs(N-b.lastContainerWidth)>12&&b.measuredHeights.clear(),b.lastContainerWidth=N,b.ctx=$,b.callbacks=s,b.mainParentIds=h,b.archivedParentIds=H,b.doneIds=Q,b.sectionTaskIds={attention:I.map(p=>p.id),main:B.map(p=>p.id),archived:n.archivedSectionExpanded?S.map(p=>p.id):[]};let d=gl({attentionTasks:I,mainTasksCount:B.length,mainForest:C,mainParentIds:h,notStartedCount:W,inProgressCount:O,completedCount:K,doneIds:Q,archivedCountDisplay:E,archivedForest:k,archivedParentIds:H,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:b.sectionTaskIds,containerWidth:N});b.orderedVisibleTaskIds=d.filter(p=>p.kind==="task-row").map(p=>p.task.id),b.items=d,Zs(b),Vn(b,!0)}function fl(e,t,n){if(lt&&lt.container===e&&e.dataset.vboardMounted==="1")return lt;Mn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),i={container:e,spacerEl:s,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,Vn(i,!1)}))},onClick:o=>bl(o,i),onKeyDown:o=>wl(o,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let o=e.clientWidth||0;o>0&&Math.abs(o-i.lastContainerWidth)>12?(i.lastContainerWidth=o,i.measuredHeights.clear(),Zs(i),Vn(i,!0)):Vn(i,!1)}),i.resizeObserver.observe(e)),lt=i,i}function gl(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:r,mainParentIds:i,notStartedCount:o,inProgressCount:l,completedCount:v,doneIds:u,archivedCountDisplay:c,archivedForest:m,archivedParentIds:f,archivedExpanded:g,collapsedTaskIds:R,selectedTaskIds:F,sectionTaskIds:T,containerWidth:P}=e,L=B=>{let C=T[B]||[];if(C.length===0)return"";let h=C.filter(K=>F.has(K)).length,W=h>0&&h===C.length,O=h>0&&h<C.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${B}" title="${W?"取消全选本分区工单":`全选本分区全部 ${C.length} 条工单`}">
        <input type="checkbox" class="section-select-check${O?" is-partial":""}" data-section-select="${B}" ${W?"checked":""} />
      </label>
    `},$=n.filter(B=>B.status==="Failed").length,D=n.filter(B=>B.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${L("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${$>0?`<span class="tag tag-err">需介入 ${$}</span>`:""}
          ${D>0?`<span class="tag tag-warn">待审核 ${D}</span>`:""}
        </div>
        <div class="board-section-actions">
          <span class="text-faint">按进入该状态先后排序</span>
        </div>
      </div>
    `}),n.length===0?t.push({kind:"section-empty",key:"empty:attention",section:"attention",estimatedHeight:42,isLastInSection:!0,html:`<div class="section-empty-inline">${fe("check",14)}<span>当前没有需要介入或待审核的工单</span></div>`}):n.forEach((B,C)=>{t.push({kind:"task-row",key:`task:att:${B.id}`,section:"attention",task:B,depth:0,hasChildren:!1,isExpanded:!1,isTreeSection:!1,showEnteredWait:!0,parentInSameSection:!1,isLastInSection:C===n.length-1,estimatedHeight:Ys(B,P)})}),t.push({kind:"section-gap",key:"gap:after-attention",estimatedHeight:14}),t.push({kind:"section-head",key:"head:main",section:"main",estimatedHeight:48,isSolo:!1,hasItems:r.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${L("main")}
          <span class="section-accent-pip is-main"></span>
          <h2 class="board-section-title">未开始 · 进行中 · 已完成</h2>
          <span class="section-count">${s}</span>
          <span class="section-breakdown">
            <span class="tag">未开始 ${o}</span>
            <span class="tag tag-plan">进行中 ${l}</span>
            <span class="tag tag-ok">已完成 ${v}</span>
          </span>
        </div>
        <div class="board-section-actions">
          <span class="text-faint board-order-hint">按父子关系 · 同级按单号排序</span>
          ${i.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllMainTreeBtn" title="全部展开父单">${fe("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllMainTreeBtn" title="全部收起父单">${fe("chevron-right",12)}<span>收起</span></button>
          `:""}
          ${u.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${fe("archive",13)}<span>归档已完成 (${u.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let I=ii(r,R);if(I.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):I.forEach((B,C)=>{t.push({kind:"task-row",key:`task:main:${B.node.task.id}`,section:"main",task:B.node.task,depth:B.depth,hasChildren:B.hasChildren,isExpanded:B.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:B.node.parentInSameSection,isLastInSection:C===I.length-1,estimatedHeight:Ys(B.node.task,P)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:g?48:44,isSolo:!g,hasItems:g&&m.length>0,isCollapsed:!g,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${g?"true":"false"}">
        <div class="board-section-title-group">
          ${g?L("archived"):""}
          <span class="section-collapse-caret">${fe(g?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${c}</span>
          <span class="text-faint">${g?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${g&&f.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${fe("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${fe("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),g){let B=ii(m,R);B.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):B.forEach((C,h)=>{t.push({kind:"task-row",key:`task:arch:${C.node.task.id}`,section:"archived",task:C.node.task,depth:C.depth,hasChildren:C.hasChildren,isExpanded:C.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:C.node.parentInSameSection,isLastInSection:h===B.length-1,estimatedHeight:Ys(C.node.task,P)})})}return t}function Ys(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Zs(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],r=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function hl(e,t,n){if(n<=0)return 0;let s=0,r=n-1;for(;s<r;){let i=s+r+1>>1;e[i]<=t?s=i:r=i-1}return s}function Vn(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=s+r,o=hl(e.offsets,s,n),l=o;for(;l<n-1&&e.offsets[l+1]<i;)l++;let v=Math.max(0,o-oi),u=Math.min(n-1,l+oi);if(!t&&v===e.lastRenderStart&&u===e.lastRenderEnd)return;e.lastRenderStart=v,e.lastRenderEnd=u;let c=[];for(let f=v;f<=u;f++)c.push(yl(e.items[f],e.ctx));let m=e.offsets[v]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(m)}px, 0)`,e.windowEl.innerHTML=c.join(""),rn(),vl(e,v)}function vl(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,r=!1;for(let l=0;l<n.length;l++){let v=n[l],u=v.dataset.vkey;if(!u)continue;let c=v.offsetHeight;if(c>0){let m=e.measuredHeights.get(u);(m===void 0||Math.abs(m-c)>=1)&&(e.measuredHeights.set(u,c),r=!0)}}if(!r)return;Zs(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let o=i-s;e.container.scrollTop>0&&Math.abs(o)>=1&&Math.abs(o)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+o))})}function yl(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${a(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,v=e.isSolo?"is-last-in-section":"",u=e.hasItems?"is-has-items":"is-empty",c=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${u} ${c} ${v}" data-vkey="${a(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,v=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${v}" data-vkey="${a(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let r=kl(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,o=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${o}" data-vkey="${a(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function bl(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-section-select]");if(s){e.stopPropagation();let T=s.dataset.sectionSelect,P=t.sectionTaskIds[T]||[];t.callbacks.onToggleSectionSelection(P,s.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let v=n.closest("[data-toggle-tree]");if(v){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(v.dataset.toggleTree));return}let u=n.closest(".card-force-wake");if(u){e.stopPropagation(),t.callbacks.onForceWake(Number(u.dataset.taskId));return}let c=n.closest(".card-archive-btn");if(c){e.stopPropagation(),t.callbacks.onArchiveTask(Number(c.dataset.taskId),c.dataset.nextArchived==="true");return}let m=n.closest(".card-approve-btn");if(m){e.stopPropagation(),t.callbacks.onApprovePlan(Number(m.dataset.taskId));return}let f=n.closest(".card-complete-manual-btn");if(f){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(f.dataset.taskId));return}let g=n.closest(".card-retry-btn");if(g){e.stopPropagation(),t.callbacks.onRetryTask(Number(g.dataset.taskId));return}let R=n.closest(".card-start-now-btn");if(R){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(R.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let T=[...t.doneIds];if(T.length===0)return;(async()=>await Fe(`确定将当前看板中全部 ${T.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(T))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let F=n.closest(".task-row-card");if(F&&F.dataset.taskId){let T=Number(F.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(T,!t.ctx.selectedTaskIds.has(T),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(T)}}function wl(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function ii(e,t){let n=[],s=(r,i)=>{for(let o of r){let l=o.children.length>0,v=!t.has(o.task.id);n.push({node:o,depth:i,hasChildren:l,isExpanded:v}),l&&v&&s(o.children,i+1)}};return s(e,0),n}function ri(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function li(e,t="asc"){let n=new Map(e.map(c=>[c.id,c])),s=new Map,r=[];for(let c of e)if(c.parentTaskId&&n.has(c.parentTaskId)&&c.parentTaskId!==c.id){let m=s.get(c.parentTaskId)||[];m.push(c),s.set(c.parentTaskId,m)}else r.push(c);let i=t==="desc"?(c,m)=>m.id-c.id:(c,m)=>c.id-m.id;r.sort(i);for(let c of s.values())c.sort((m,f)=>m.id-f.id);let o=new Set,l=(c,m)=>{o.add(c.id);let f=s.get(c.id)||[],g=[];for(let R of f)o.has(R.id)||g.push(l(R,!0));return{task:c,children:g,parentInSameSection:m}},v=r.map(c=>l(c,!1)),u=e.filter(c=>!o.has(c.id)).sort(i);for(let c of u)o.has(c.id)||v.push(l(c,!1));return v}function di(e){let t=[],n=s=>{for(let r of s)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function kl(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],r=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",o=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),l=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",v=e.status==="Waiting"&&e.waitKind==="UserPaused",u=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],m=o&&(u==="WaitingVerify"||c?.kind==="WaitingTest"),f=o&&(u==="WaitingMerge"||c?.kind==="WaitingMerge"),g=o&&(l||m||f||u==="WaitingApproval"||u==="WaitingVerify"||u==="WaitingMerge"||c?.kind==="WaitingTest"||c?.kind==="WaitingMerge"||c?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),R=g||v||r?!1:t.staleSet.has(e.id),F=(g||v||r)&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,T=t.unreadCounts[String(e.id)]||0,P=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,L=t.boardState.snapshot.mergeLockTaskId===e.id,$=t.testRunByTaskMap.get(e.id),D=v?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,I=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||l||i?"task-key-warn":"",B=s.length>0?"card-schedule-warn":"",C=e.isArchived?"card-is-archived":"",h=t.selectedTaskIds.has(e.id),W=h?"card-is-selected":"",O="";n.isTreeSection&&(n.hasChildren?O=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${fe(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:O='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let K="";if(e.status==="Failed"&&e.lastError){let N=Xn(e.lastError);N?.isTransientNetwork?K=`<div class="row-excerpt row-excerpt-warn" title="${a(N.hint)}">🌐 ${a(N.label)}（代码无异常）：${a(e.lastError)}</div>`:K=`<div class="row-excerpt row-excerpt-err" title="${a(e.lastError)}">${N?`[${a(N.label)}] `:""}${a(e.lastError)}</div>`}else if(e.status==="PlanReady"&&e.planSummary)K=`<div class="row-excerpt row-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`;else if(i&&e.description){let N=e.description.split(/\r?\n/).map(d=>d.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);N&&(K=`<div class="row-excerpt row-excerpt-warn" title="${a(N)}">${a(N)}</div>`)}let Q=[];if(n.showEnteredWait){let N=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,d=Math.max(0,(Date.now()-new Date(N).getTime())/1e3);Q.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${fe("clock",12)}
        <span data-live-since="${a(N)}" data-live-prefix="已等待 ">已等待 ${a(_e(d))}</span>
      </span>
    `)}if(e.status==="Waiting")if(v){let N=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";Q.push(`
        <span class="telemetry-pill is-paused" title="${a(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${fe("moon",12)}
          <span>💤 已休眠 · ${a(N)}</span>
        </span>
      `)}else if(l)Q.push(`
        <span class="telemetry-pill is-warn" title="${a(e.waitReason||"工作流挂起等待人工审批")}">
          ${fe("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)Q.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${fe("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let N=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(d=>`#${d}`).join(","):"信箱";Q.push(`
        <span class="telemetry-pill is-wait" title="${a(e.waitReason||"协作挂起等待")}">
          ${fe("clock",12)}
          <span>等 ${a(N)} · ${a(ns(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let S=ds(t.subtaskProgressMap.get(e.id),"row");if(S&&Q.push(S),e.status==="MergeQueued"){let N=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,d=t.mergeEntryByTaskMap.get(e.id),p=cs(N,d,$);p&&Q.push(`<div class="row-progress-slot">${p}</div>`)}else{let N=Nn($,e.status,!0);N&&Q.push(`<div class="row-progress-slot">${N}</div>`)}let E=xl(F,R);E&&Q.push(E);let k=[];e.parentTaskId&&!n.parentInSameSection&&k.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${fe("arrow-up",10)}#${e.parentTaskId}</span>`),T>0&&k.push(`<span class="tag tag-msg">${fe("mail",11)}<span>${T}</span></span>`),P>0&&k.push(`<span class="tag" title="含 ${P} 个附件">${fe("paperclip",11)}<span>${P}</span></span>`),e.requireWalkthrough?k.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${a(e.walkthroughDocPath)}">${fe("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${fe("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&k.push(`<span class="tag" title="Walkthrough：${a(e.walkthroughDocPath)}">${fe("file-text",11)}<span>WT</span></span>`),L&&k.push(`<span class="tag tag-warn">${fe("lock",11)}<span>合并锁</span></span>`);for(let N of s)k.push(`<span class="tag tag-err" title="${a(N.overlapWarningMessage||"")}">${fe("alert",11)}<span>阻塞:${a(N.name)}</span></span>`);if(r&&k.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&k.push('<span class="tag tag-plan">仅Plan</span>'),o){let N=yt(e.workflowId)||"Workflow";k.push(`<span class="tag tag-wf" title="工作流：${a(e.workflowId||"Workflow")}${e.workflowRunId?` (${a(e.workflowRunId)})`:""}">WF:${a(N)}</span>`),m?k.push('<span class="tag tag-plan">Verify步骤</span>'):f?k.push('<span class="tag tag-plan">Merge步骤</span>'):!l&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&k.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&k.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(N=>`#${N}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?k.push(`<span class="tag tag-hash">${a(ct(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&k.push(`<span class="tag tag-branch">分支@${a(ct(e.deliveredBranchHash))}</span>`);let H=(e.tagIds||[]).map(N=>t.tagById.get(N)).filter(N=>!!N);for(let N of H.slice(0,2))k.push(`<span class="tag tag-custom" style="border-color:${a(N.color)};color:${a(N.color)};">${a(N.name)}</span>`);H.length>2&&k.push(`<span class="tag">+${H.length-2}</span>`);let b=[];return b.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${fe("folder",12)}</button>`),!e.isArchived&&Sl(e,t)&&b.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${fe("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&b.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${fe("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&b.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${fe("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&b.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${fe("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&b.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${fe("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&b.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${fe("archive",12)}<span>归档</span></button>`),e.isArchived&&b.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${fe("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${D} ${B} ${C} ${W}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${h?"checked":""} />
        </label>
        ${O}
        <span class="task-key ${I}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${a(v?"UserPaused":i?"HumanAction":e.status)}">${a(Zn(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${a(e.title)}">${a(e.title)}</div>
          ${K}
        </div>
      </div>
      <div class="row-center">
        ${Q.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${k.join("")}</div>
        <span class="row-model-hint" title="${r?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${a(e.model)}`}">P${e.priority} · ${r?"人工参与":a(e.model)}</span>
        ${b.length>0?`<div class="row-actions">${b.join("")}</div>`:""}
      </div>
    </article>
  `}function $l(e,t){let n=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let s=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=s.get(r.parentTaskId)||[];i.push(r),s.set(r.parentTaskId,i)}for(let[r,i]of s.entries()){let o=ls(i);o&&n.set(r,o)}return n}function Sl(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let r=t.taskById.get(s);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function xl(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${fe("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${fe("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${fe("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${fe("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${fe("bot",11)}<span>子代理${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${fe("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${fe("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${fe("alert",11)}<span>疑卡住</span></span>`:""}}var ea=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ta=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],na=80,cn=new Set,kt="full",pi="",mi=0,fi=0,Ze=0,dt=0,sa=0,_n=null;function zn(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Tl(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(r=>`<span class="badge badge-muted" title="输入 ${(r.inputTokens??0).toLocaleString()} / 输出 ${(r.outputTokens??0).toLocaleString()} / 缓存 ${(r.cachedTokens??0).toLocaleString()}">${a(r.key)}: ${zn(r.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(r=>`<span class="badge badge-info">${a(r.key)} (${r.entryCount})</span>`).join(" "),s=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${zn(e.totalTokens)}</strong> <span class="text-faint">(入 ${zn(e.totalInputTokens)} / 出 ${zn(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${zn(e.totalCachedTokens)}`:""})</span></span>
        ${s}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Ml=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Il(e,t,n){let s=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),i=s/r,o=ta[ta.length-1];for(let c of ta)if(c>=i){o=c;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),v=Math.ceil(e/o)*o,u=[];for(let c=v;c<=t;c+=o){let m=(c-e)/s*100;m>=0&&m<=100&&u.push({ms:c,pct:m,label:ts(c,l)})}return(u.length===0||u[0].pct>14)&&u.unshift({ms:e,pct:0,label:ts(e,l)}),u[u.length-1].pct<86&&u.push({ms:t,pct:100,label:ts(t,l)}),u}function gi(e,t,n,s){_n&&(_n.disconnect(),_n=null),e.className="timeline-page";let r=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],o=new Map(r.map(j=>[j.id,j])),l=new Date(t.windowStartUtc).getTime(),v=Math.max(l+6e4,new Date(t.windowEndUtc).getTime()),u=`${s.rangePreset}|${s.includeArchived}`;pi!==u||dt<=Ze||Ze<l-12e4||dt>v+3e5?(pi=u,Ze=l,dt=v):Math.abs(dt-fi)<9e4&&Math.abs(Ze-mi)<9e4?(Ze=l,dt=v):(Ze=Math.max(l,Math.min(Ze,v-6e4)),dt=Math.min(v,Math.max(Ze+6e4,dt))),mi=l,fi=v;let c=t.excludedArchivedTaskCount??0,m=Ml.map(j=>`
    <button type="button" class="view-btn ${s.rangePreset===j.key?"active":""}" data-tl-range="${j.key}">${j.label}</button>
  `).join(""),f=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${c>0?` (${c})`:""}</button>`,g=ea.map(j=>`
      <button type="button" class="legend-item legend-toggle ${cn.has(j.key)?"is-hidden":""}" data-series-toggle="${j.key}" title="点击开关该曲线">
        <i class="${j.swatchClass}" style="border-top-color:${j.color};"></i>
        <span>${a(j.label)}</span>
      </button>
    `).join(""),R=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(j=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${fn[j]};"></i>
      ${a(nt[j])}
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
          ${m}
        </div>
        ${f}
      </div>
    </section>

    ${Tl(s.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${g}
          <span class="legend-item"><i class="legend-dash"></i>上限(${t.maxConcurrency})</span>
        </div>
        <div class="action-bar" style="gap:5px;">
          <div class="view-switch">
            <button type="button" class="view-btn ${kt==="full"?"active":""}" data-chart-mode="full">曲线展开</button>
            <button type="button" class="view-btn ${kt==="mini"?"active":""}" data-chart-mode="mini">迷你</button>
            <button type="button" class="view-btn ${kt==="collapsed"?"active":""}" data-chart-mode="collapsed">收起</button>
          </div>
        </div>
      </div>

      <div class="tl-split-row tl-chart-band ${kt==="mini"?"is-mini":kt==="collapsed"?"is-collapsed":""}" id="tlChartBand">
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
      ${R}
    </div>
  `;let F=e.querySelector("#tlWorkspace"),T=e.querySelector("#tlChartBand"),P=e.querySelector("#tlYAxisCol"),L=e.querySelector("#tlChartWrap"),$=e.querySelector("#tlTopAxisTrack"),D=e.querySelector("#tlTopTicks"),I=e.querySelector("#tlBottomTicks"),B=e.querySelector("#tlScroll"),C=e.querySelector("#tlRowsHost"),h=e.querySelector("#tlCrosshairLine"),W=e.querySelector("#tlCrosshairPill"),O=e.querySelector("#tlChartTooltip"),K=Date.now(),Q=t.concurrencySeries||[],S=Q.map(j=>new Date(j.atUtc).getTime()),E=[],k=()=>$.getBoundingClientRect(),H=()=>window.innerWidth<=640?60:44,b=()=>{let j=Math.max(240,$.clientWidth||640);E=Il(Ze,dt,j);let te=E.map((Y,oe)=>`<span class="tl-tick-label ${oe===0&&Y.pct<4?"is-first":oe===E.length-1&&Y.pct>96?"is-last":""}" style="left:${Y.pct.toFixed(3)}%;">${a(Y.label)}</span>`).join("");D.innerHTML=te,I.innerHTML=te},N=()=>{if(kt==="collapsed")return;let j=Math.max(240,Math.floor(L.clientWidth||$.clientWidth||640)),te=kt==="mini"?64:154,Y=10,pe=Math.max(24,te-Y-8),z=Math.max(1,dt-Ze),J=ea.filter($e=>!cn.has($e.key)),ae=Q.reduce(($e,Ae)=>Math.max($e,Ae.activeExecutionCount,Ae.activeTestCount??0,Ae.queuedTestCount??0,Ae.waitingCount,Ae.mergeQueuedCount,Ae.planReadyCount),0),G=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ae+1,2),ie=$e=>($e-Ze)/z*j,ee=$e=>Y+pe-$e/G*pe;P.innerHTML=`<span>${G}</span>${kt==="full"?`<span>${Math.round(G/2)}</span>`:""}<span>0</span>`;let ue=pe/G,re=Math.min(3.2,Math.max(1.8,ue*.22)),de=Y+2,ke=Y+pe-1.5,we=new Map;for(let $e of J)we.set($e.key,new Array(Q.length));for(let $e=0;$e<Q.length;$e++){let Ae=Q[$e],q=new Map;for(let ne of J){let ve=ne.pick(Ae),ge=q.get(ve)||[];ge.push(ne),q.set(ve,ge)}for(let[ne,ve]of q.entries()){let ge=ee(ne),Le=ve.length;for(let je=0;je<Le;je++){let at=ge;Le>1?at=ne===0?ke-(Le-1-je)*re:ge+(je-(Le-1)/2)*re:ne===0&&(at=ke),we.get(ve[je].key)[$e]=Math.max(de,Math.min(ke,at))}}}let he=$e=>{if(Q.length===0)return"";let Ae=we.get($e.key);if(!Ae||Ae.length===0)return"";let q=`M ${ie(S[0]).toFixed(1)} ${Ae[0].toFixed(1)}`;for(let ne=1;ne<Q.length;ne++){let ve=Ae[ne-1].toFixed(1),ge=ie(S[ne]).toFixed(1),Le=Ae[ne].toFixed(1);q+=` L ${ge} ${ve} L ${ge} ${Le}`}return q},xe=()=>{if(Q.length===0||cn.has("active"))return"";let $e=`M ${ie(S[0]).toFixed(1)} ${ee(Q[0].activeExecutionCount).toFixed(1)}`;for(let ve=1;ve<Q.length;ve++){let ge=ee(Q[ve-1].activeExecutionCount).toFixed(1),Le=ie(S[ve]).toFixed(1),je=ee(Q[ve].activeExecutionCount).toFixed(1);$e+=` L ${Le} ${ge} L ${Le} ${je}`}let Ae=ie(S[Q.length-1]).toFixed(1),q=ie(S[0]).toFixed(1),ne=(Y+pe).toFixed(1);return`${$e} L ${Ae} ${ne} L ${q} ${ne} Z`},Ie=E.map($e=>{let Ae=$e.pct/100*j;return`<line x1="${Ae.toFixed(1)}" y1="${Y}" x2="${Ae.toFixed(1)}" y2="${(Y+pe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),He=[0,Math.round(G/2),G].filter(($e,Ae,q)=>q.indexOf($e)===Ae).map($e=>{let Ae=ee($e);return`<line x1="0" y1="${Ae.toFixed(1)}" x2="${j}" y2="${Ae.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ke=ee(t.maxConcurrency),Pe=xe(),mt=J.map($e=>{let Ae=he($e);if(!Ae)return"";let q=$e.dashArray?` stroke-dasharray="${$e.dashArray}"`:"";return`<path d="${Ae}" fill="none" stroke="${$e.color}" stroke-width="${$e.strokeWidth}"${q} stroke-linejoin="round" stroke-linecap="round" />`}).join("");L.innerHTML=`
      <svg width="${j}" height="${te}" viewBox="0 0 ${j} ${te}" class="concurrency-svg" preserveAspectRatio="none">
        ${He}
        ${Ie}
        <line x1="0" y1="${Ke.toFixed(1)}" x2="${j}" y2="${Ke.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Pe?`<path d="${Pe}" fill="rgba(94,139,255,0.14)" />`:""}
        ${mt}
      </svg>
    `},d=()=>{let j=i.length;if(j===0){C.style.paddingTop="0px",C.style.paddingBottom="0px",C.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let te=H(),Y=Math.max(1,dt-Ze),oe=j>na,pe=0,z=j;if(oe){let G=B.clientHeight||480,ie=Math.ceil(G/te);pe=Math.max(0,Math.floor(B.scrollTop/te)-8),z=Math.min(j,pe+ie+16),C.style.paddingTop=`${pe*te}px`,C.style.paddingBottom=`${Math.max(0,j-z)*te}px`}else C.style.paddingTop="0px",C.style.paddingBottom="0px";let J=E.map(G=>`<span class="gantt-gridline" style="left:${G.pct.toFixed(3)}%;"></span>`).join(""),ae=i.slice(pe,z);C.innerHTML=ae.map(G=>{let ie=(G.tagIds||[]).slice(0,1).map(re=>{let de=o.get(re);return de?`<span class="tag tag-custom" style="border-color:${a(de.color)};color:${a(de.color)};">${a(de.name)}</span>`:""}).join(""),ee=(G.spans||[]).map(re=>{let de=new Date(re.startedAtUtc).getTime(),ke=re.endedAtUtc?new Date(re.endedAtUtc).getTime():K;if(ke<=Ze||de>=dt)return"";let we=Math.max(Ze,de),he=Math.min(dt,ke);if(he<=we)return"";let xe=(we-Ze)/Y*100,Ie=Math.max(.45,(he-we)/Y*100),He=fn[re.status]||"#64748b",Ke=Math.max(0,(ke-de)/1e3),Pe=`${nt[re.status]||re.status}（第 ${re.attempt} 次）
${De(re.startedAtUtc)} ~ ${re.endedAtUtc?De(re.endedAtUtc):"进行中"}
耗时：${_e(Ke)}${re.note?`
说明：${re.note}`:""}`;return`<div class="gantt-seg" style="left:${xe.toFixed(3)}%;width:${Ie.toFixed(3)}%;background:${He};" title="${a(Pe)}"></div>`}).join(""),ue=G.currentStatus==="Failed"?"task-key-err":G.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${G.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${G.taskId}</span>
              <span class="gantt-title" title="${a(G.title)}">${a(G.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(G.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(nt[G.currentStatus]||G.currentStatus)}</span>
              ${ie}
            </div>
          </div>
          <div class="gantt-track">
            ${J}
            <div class="gantt-bar-wrap">${ee}</div>
          </div>
        </div>
      `}).join("")},p=()=>{b(),N(),d()},w=(j,te)=>{let Y=k(),oe=F.getBoundingClientRect();if(Y.width<=0)return;let pe=j-Y.left;if(pe<0||pe>Y.width){U();return}let z=Y.left-oe.left+pe,J=(kt==="collapsed"?$:T).getBoundingClientRect().top-oe.top,ae=B.getBoundingClientRect().bottom-oe.top;h.style.top=`${Math.max(0,Math.round(J))}px`,h.style.height=`${Math.max(0,Math.round(ae-J))}px`,h.style.transform=`translateX(${z.toFixed(1)}px)`,h.classList.remove("hidden");let G=pe/Y.width,ie=Ze+G*(dt-Ze);W.textContent=Ts(ie);let ee=Math.max(58,Math.min(Y.width-58,pe));if(W.style.left=`${ee.toFixed(0)}px`,W.classList.remove("hidden"),te&&Q.length>0&&kt!=="collapsed"){let ue=0;for(let Ie=0;Ie<S.length&&S[Ie]<=ie;Ie++)ue=Ie;let re=Q[ue],de=ea.map(Ie=>`
        <div class="chart-tooltip-row" ${cn.has(Ie.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Ie.color};"></i>${a(Ie.label)}</span>
          <span class="chart-tooltip-val">${Ie.pick(re)}</span>
        </div>
      `).join("");O.innerHTML=`
        <div class="chart-tooltip-time">${a(Ts(ie))}</div>
        ${de}
      `,O.classList.remove("hidden");let ke=O.offsetWidth||180,we=T.getBoundingClientRect().top-oe.top+8,he=z+12,xe=he+ke>oe.width-8?Math.max(8,z-ke-12):he;O.style.top=`${Math.round(we)}px`,O.style.left=`${Math.round(xe)}px`}else O.classList.add("hidden")},U=()=>{h.classList.add("hidden"),W.classList.add("hidden"),O.classList.add("hidden")},V=(j,te=.5)=>{let Y=Math.max(6e4,v-l),oe=dt-Ze,pe=Math.min(Y,6e4),z=Math.max(pe,Math.min(Y,oe*j)),ae=Ze+oe*te-z*te,G=ae+z;ae<l&&(ae=l,G=Math.min(v,ae+z)),G>v&&(G=v,ae=Math.max(l,G-z)),Ze=ae,dt=G,p()},y=()=>{Ze=l,dt=v,p()},M=e.querySelector("#tlToggleArchivedBtn");M&&(M.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(j=>{j.onclick=()=>{let te=j.dataset.tlRange;te&&te!==s.rangePreset&&s.onChangeRangePreset(te)}}),e.querySelectorAll("[data-series-toggle]").forEach(j=>{j.onclick=()=>{let te=j.dataset.seriesToggle;cn.has(te)?(cn.delete(te),j.classList.remove("is-hidden")):(cn.add(te),j.classList.add("is-hidden")),N()}}),e.querySelectorAll("[data-chart-mode]").forEach(j=>{j.onclick=()=>{kt=j.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(te=>te.classList.toggle("active",te===j)),T.classList.toggle("is-mini",kt==="mini"),T.classList.toggle("is-collapsed",kt==="collapsed"),p()}}),e.querySelector("#tlZoomInBtn").onclick=()=>V(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>V(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>y(),$.ondblclick=()=>y();let x=null,_=0,X=0;$.onmousedown=j=>{x=j.clientX,_=Ze,X=dt;let te=oe=>{if(x===null)return;let pe=Math.max(1,$.clientWidth),z=oe.clientX-x,J=X-_,ae=-(z/pe)*J,G=_+ae,ie=X+ae;G<l&&(G=l,ie=l+J),ie>v&&(ie=v,G=Math.max(l,v-J)),Ze=G,dt=ie,p()},Y=()=>{x=null,window.removeEventListener("mousemove",te),window.removeEventListener("mouseup",Y)};window.addEventListener("mousemove",te),window.addEventListener("mouseup",Y)};let se=(j,te)=>{if(te&&!j.ctrlKey&&!j.metaKey)return;j.preventDefault();let Y=k(),oe=Y.width>0?Math.max(0,Math.min(1,(j.clientX-Y.left)/Y.width)):.5;V(j.deltaY>0?1.35:.74,oe)};if($.addEventListener("wheel",j=>se(j,!1),{passive:!1}),F.addEventListener("wheel",j=>se(j,!0),{passive:!1}),L.onmousemove=j=>w(j.clientX,!0),B.onmousemove=j=>w(j.clientX,!1),F.onmouseleave=()=>U(),C.onclick=j=>{let te=j.target.closest(".gantt-row");te&&te.dataset.taskId&&s.onSelectTask(Number(te.dataset.taskId))},B.onscroll=()=>{sa=B.scrollTop,i.length>na&&d()},p(),B.scrollTop=sa,i.length>na&&sa>0&&d(),typeof ResizeObserver<"u"){let j=Math.floor($.clientWidth);_n=new ResizeObserver(()=>{let te=Math.floor($.clientWidth);te>0&&Math.abs(te-j)>=6&&(j=te,p())}),_n.observe($)}}var bi="agentboard.workflow.nodes.v1",hs="agentboard.workflow.clipboard.v1",qt=null,aa=new Set,hi=!1;function Zt(e){return JSON.parse(JSON.stringify(e))}function Bl(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===bi&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function oa(){for(let e of aa)try{e()}catch{}}function wi(e){if(aa.add(e),!hi&&typeof window<"u"){hi=!0;try{window.addEventListener("storage",t=>{t.key===hs&&(qt=ki(),oa())})}catch{}}return()=>{aa.delete(e)}}function ki(){try{let e=window.localStorage.getItem(hs);if(!e)return null;let t=JSON.parse(e);return Bl(t)?t:null}catch{return null}}function Kn(){if(qt)return qt;let e=ki();return e&&(qt=e),qt}function $i(){qt=null;try{window.localStorage.removeItem(hs)}catch{}oa()}function Si(e){qt=Zt(e);try{window.localStorage.setItem(hs,JSON.stringify(qt))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(qt,null,2)).catch(()=>{})}catch{}oa()}function El(e){let t=[],n=(s,r,i,o)=>{let l=(r||"").trim();l&&t.push({edgeKind:s,target:l,branchName:i,exitName:o})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let s of e.branches||[])n("decisionBranch",s.target,s.name);for(let[s,r]of Object.entries(e.exits||{}))n("subflowExit",r,void 0,s);return t}function Pl(e){let t=new Set,n=JSON.stringify(e),s=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,r;for(;(r=s.exec(n))!==null;)t.add(r[1]);let i=o=>{if(!o)return;let l=/\binputs\.([a-zA-Z0-9_-]+)/g,v;for(;(v=l.exec(o))!==null;)t.add(v[1])};for(let o of e){i(o.when);for(let l of o.parallelBranches||[])i(l.when)}return t}function ia(e,t,n){let s=new Set(t),r=(e.steps||[]).filter(P=>s.has(P.id));if(r.length===0)return null;let i=new Map,o=new Map;for(let P of r)i.set(P.id,0),o.set(P.id,[]);let l=[];for(let P of r)for(let L of El(P))s.has(L.target)?L.target!==P.id&&(o.get(P.id).push(L.target),i.set(L.target,(i.get(L.target)||0)+1)):$n(L.target)||l.push({fromStepId:P.id,edgeKind:L.edgeKind,branchName:L.branchName,exitName:L.exitName,originalTarget:L.target});let v=r.filter(P=>(i.get(P.id)||0)===0).map(P=>P.id),u=[],c=[...v],m=new Set(c),f=new Map(i);for(;c.length>0;){let P=c.shift();u.push(P);for(let L of o.get(P)||[]){let $=(f.get(L)||1)-1;f.set(L,$),$<=0&&!m.has(L)&&(m.add(L),c.push(L))}}for(let P of r)m.has(P.id)||u.push(P.id);let g=new Map(r.map(P=>[P.id,P])),R=u.map(P=>Zt(g.get(P))),F=Pl(R),T={};for(let P of F)e.inputs&&e.inputs[P]&&(T[P]=Zt(e.inputs[P]));return{type:bi,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:R,referencedInputs:T,entryStepIds:v.length>0?v:[R[0].id],danglingEdges:l}}function vi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function yi(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let s=e.slice(0,n);if(t[s])return`${t[s]}${e.slice(n)}`}return e}function xi(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,l)=>l.length-o.length);let s=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(vi).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),r=new RegExp(`(\\bsteps\\.)(${n.map(vi).join("|")})(\\.|\\/)`,"g"),i=(o,l)=>{if(typeof o=="string"){let v=o.replace(s,(u,c,m,f)=>`${c}${t[m]||m}${f}`);return l==="expression"&&(v=v.replace(r,(u,c,m,f)=>`${c}${t[m]||m}${f}`)),v}if(Array.isArray(o))return l==="stepIds"?o.map(v=>typeof v=="string"?yi(v,t):i(v)):o.map(v=>i(v));if(o&&typeof o=="object"){let v={};for(let[u,c]of Object.entries(o))u==="againstStepId"&&typeof c=="string"?v[u]=yi(c,t):v[u]=i(c,u);return v}return o};return i(e)}function Cl(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let s=n.replace(/_\d+$/,""),r=2;for(;t.has(`${s}_${r}`);)r++;let i=`${s}_${r}`;return t.add(i),i}function Ti(e,t,n={}){let s=Zt(e);s.steps=s.steps||[],s.inputs=s.inputs||{};let r=new Set(s.steps.map(L=>L.id)),i=new Set(r),o=new Set(t.steps.map(L=>L.id)),l={};for(let L of t.steps)l[L.id]=Cl(L.id,i);let v={},u=(L,$,D,I,B)=>{let C=v[L]||[];C.push({fromStepId:L,edgeKind:$,branchName:I,exitName:B,originalTarget:D,suggestedTarget:r.has(D)?D:void 0}),v[L]=C},c=(L,$,D,I,B)=>{let C=(D||"").trim();if(C){if($n(C))return C;if(o.has(C))return l[C];u(L,$,C,I,B)}},m=[];for(let L of t.steps){let $=xi(Zt(L),l),D=l[L.id];if($.id=D,$.next&&($.next=c(D,"next",$.next)),$.onApprove&&($.onApprove=c(D,"onApprove",$.onApprove)),$.onReject&&($.onReject=c(D,"onReject",$.onReject)),$.onPass&&($.onPass=c(D,"onPass",$.onPass)),$.onFail&&($.onFail=c(D,"onFail",$.onFail)),$.onMergeFail&&($.onMergeFail=c(D,"onMergeFail",$.onMergeFail)),$.onMaxIterations&&($.onMaxIterations=c(D,"onMaxIterations",$.onMaxIterations)),Array.isArray($.branches)&&($.branches=$.branches.map(I=>({...I,target:c(D,"decisionBranch",I.target,I.name)||""}))),$.exits&&typeof $.exits=="object"){let I={};for(let[B,C]of Object.entries($.exits)){let h=c(D,"subflowExit",C,void 0,B);h&&(I[B]=h)}$.exits=I}m.push($)}let f=null,g=t.entryStepIds[0]?l[t.entryStepIds[0]]:m[0]?.id;if(n.anchorStepId&&g){let L=s.steps.find($=>$.id===n.anchorStepId);if(L){let $=$t(L.kind);$==="agent"||$==="parallel"?(L.next=g,f=L.id):$==="approval"?(L.onApprove=g,f=L.id):($==="verify"||$==="publish")&&(L.onPass=g,f=L.id)}}s.steps.push(...m),!s.entry&&g&&(s.entry=g);let R=[];for(let[L,$]of Object.entries(t.referencedInputs||{}))s.inputs[L]||(s.inputs[L]=Zt($),R.push(L));let F=Object.entries(l).filter(([L,$])=>L!==$).length,T=Object.values(v).reduce((L,$)=>L+$.length,0),P=[`已粘贴 ${m.length} 个节点`];return F>0&&P.push(`重命名 ${F} 个冲突 ID`),R.length>0&&P.push(`自动导入 ${R.length} 个 inputs`),f&&P.push(`已接在 ${f} 后`),T>0&&P.push(`${T} 条外部悬空边待连线`),{nextDef:s,pastedStepIds:m.map(L=>L.id),renamedMap:l,importedInputNames:R,danglingByStep:v,anchoredFrom:f,summary:P.join(" · ")}}function Mi(e,t,n,s){let r=ia(e,t,e.id);if(!r||r.steps.length===0)return null;let i=new Set(r.steps.map(u=>u.id)),o=[],l=u=>{let c=u.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return o.includes(c)||o.push(c),c},v=Zt(r.steps).map(u=>{let c=(m,f,g)=>{let R=(f||"").trim();return R?i.has(R)||$n(R)?R:l(g||(m==="onFail"||m==="onReject"?"fail":"done")):void 0};if(u.next&&(u.next=c("next",u.next)),u.onApprove&&(u.onApprove=c("onApprove",u.onApprove)),u.onReject&&(u.onReject=c("onReject",u.onReject)),u.onPass&&(u.onPass=c("onPass",u.onPass)),u.onFail&&(u.onFail=c("onFail",u.onFail)),u.onMergeFail&&(u.onMergeFail=c("onMergeFail",u.onMergeFail)),u.onMaxIterations&&(u.onMaxIterations=c("onMaxIterations",u.onMaxIterations)),u.exits&&typeof u.exits=="object"){let m={};for(let[f,g]of Object.entries(u.exits)){let R=c("subflowExit",g,f);R&&(m[f]=R)}u.exits=m}return Array.isArray(u.branches)&&(u.branches=u.branches.map(m=>{let f={...m,target:c("decisionBranch",m.target,m.name)||l(m.name||"done")};return delete f.startsNewRound,f})),u});return o.length===0&&o.push("done"),{schemaVersion:1,id:n,name:s||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:r.entryStepIds[0]||v[0].id,maxTotalSteps:25,inputs:r.referencedInputs,exits:o,steps:v}}function Ii(e,t,n){let s=n.trim();if(!s||s===t)return e;let r={[t]:s},i=xi(Zt(e),r);i.entry===t&&(i.entry=s),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:s});for(let o of i.steps||[]){if(o.id===t&&(o.id=s),o.next===t&&(o.next=s),o.onApprove===t&&(o.onApprove=s),o.onReject===t&&(o.onReject=s),o.onPass===t&&(o.onPass=s),o.onFail===t&&(o.onFail=s),o.onMergeFail===t&&(o.onMergeFail=s),o.onMaxIterations===t&&(o.onMaxIterations=s),Array.isArray(o.branches))for(let l of o.branches)l.target===t&&(l.target=s);if(o.exits)for(let l of Object.keys(o.exits))o.exits[l]===t&&(o.exits[l]=s)}return i}var Ll=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function ot(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var Ne=(e,t)=>e.map(([n,s])=>`<option value="${a(n)}"${t===n?" selected":""}>${a(s)}</option>`).join(""),Je=(e,t,n,s,r={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${r.type||"text"}"${r.cls?` class="${r.cls}"`:""} value="${a(String(n))}"${r.ph?` placeholder="${a(r.ph)}"`:""}${r.min!==void 0?` min="${r.min}"`:""}${r.max!==void 0?` max="${r.max}"`:""}${s?" disabled":""}/></label>`,Ue=(e,t,n,s,r="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${r?` ${r}`:""}${s?" disabled":""}>${n}</select></label>`;function Rt(e,t,n){let s=(t||"").trim(),r=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let o of e.steps||[])o.id!==n&&(i.add(o.id),r.push([o.id,o.title?`${o.id} (${o.title})`:o.id]));if(e.kind?.toLowerCase()==="subflow")for(let o of e.exits||[])i.add(o),r.push([o,`出口: ${o}`]);return r.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),s&&!i.has(s)&&r.push([s,`${s} (未定义)`]),Ne(r,s)}function Bi(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function Ei(e,t,n,s){let r=e||[],i=r.map(v=>`<span class="wf-skill-tag"><span>${a(v)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${a(v)}" data-skill-prefix="${s}">×</button>`}</span>`).join(""),o=t.filter(v=>!r.includes(v.canonicalRef)&&!r.includes(v.bareId)),l=!n&&r.length<8?`<select class="wf-mini-select" data-add-skill="${s}"><option value="">+ 添加 Skill (${r.length}/8)…</option>${o.map(v=>`<option value="${a(v.canonicalRef)}">[${a(v.layer)}] ${a(v.name||v.bareId)} (${(v.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${s}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${s}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${l}</div>`}function Pi(e,t,n){let s=e||{},r=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${s.enabled?" checked":""}${r}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(s.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+Ue("模式 (mode)",`${n}KnowMode`,Ne([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],ot(s.mode)),t)+Ue("范围 (scope)",`${n}KnowScope`,Ne([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],ot(s.scope)),t)+'</div><div class="wf-insp-row">'+Ue("来源 (sourceKind)",`${n}KnowSource`,Ne(["all","lesson","task","audit","workflow"].map(i=>[i,i]),s.sourceKind||"all"),t)+Je("分类 (category)",`${n}KnowCategory`,s.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+Je("条数",`${n}KnowMaxItems`,s.maxItems??5,t,{type:"number",min:1,max:20})+Je("字节",`${n}KnowMaxBytes`,s.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+Je("查询词 (query)",`${n}KnowQuery`,s.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function ra(e,t,n){let s=t?" disabled":"",r=e.map((i,o)=>{let l=ot(i.kind||"artifact_exists")||"artifact_exists",v="";if(l==="artifact_exists")v=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${a(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${s}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${o}"${s}>${Ne([["","scope: storage"],["workspace","workspace"],["auto","auto"]],ot(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${o}"${i.nonEmpty?" checked":""}${s}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${o}" value="${a(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${s}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${o}" value="${a(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${s}/></div>`;else if(l==="verdict")v=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${a(i.artifactPath||"")}" placeholder="产物路径 (可选)"${s}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${o}" value="${a((i.passValues||[]).join(","))}" placeholder="passValues"${s}/><input type="text" data-ck-field="failValues" data-ck-idx="${o}" value="${a((i.failValues||[]).join(","))}" placeholder="failValues"${s}/></div>`;else if(l==="reviewer_independent"){let u=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";v=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${o}" value="${a(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${s}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${o}" value="${a((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${s}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${o}"${i.requireDistinctReviewers!==!1?" checked":""}${s}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${o}"${s}>${Ne([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],u)}</select></div>`}else l==="test_passed"?v=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${o}" value="${a(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${s}/>`:l==="expression"&&(v=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${o}" value="${a(i.expression||"")}" placeholder="安全布尔表达式"${s}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${o}"${s}>${Ne(Ll,l)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${o}" data-ck-group="${n}">✕</button>`}</div>${v}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${r||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function Ci(e){let t=[],n=()=>{for(let u of t)try{u.destroy()}catch{}t=[]},s=(u,c,m,f,g)=>{let R=u.querySelector(`[data-ck-container="${c}"]`);R&&(R.querySelector(`[data-ck-add="${c}"]`)?.addEventListener("click",()=>{g.onMutate(F=>f(F,[...m(F),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),R.querySelectorAll(`[data-ck-rm][data-ck-group="${c}"]`).forEach(F=>{F.onclick=()=>{let T=Number(F.dataset.ckRm);g.onMutate(P=>f(P,m(P).filter((L,$)=>$!==T)))}}),R.querySelectorAll("[data-ck-field]").forEach(F=>{F.onchange=()=>{let T=Number(F.dataset.ckIdx),P=F.dataset.ckField;g.onMutate(L=>{let $=[...m(L)];if(P==="kind"){let D=F.value.trim()||"artifact_exists";$[T]=D==="artifact_exists"?{kind:D,artifactPath:"",nonEmpty:!0}:{kind:D}}else{let D={...$[T]||{kind:"artifact_exists"}};if(P==="nonEmpty")D.nonEmpty=F.checked;else if(P==="requireDistinctReviewers")D.requireDistinctReviewers=F.checked;else if(P==="minBytes"||P==="maxBytes"){let I=F.value.trim(),B=I===""?void 0:Number(I);D[P]=B!==void 0&&Number.isFinite(B)&&B>=0?Math.floor(B):void 0}else if(P==="passValues"||P==="failValues"||P==="stepIds"){let I=F.value.split(",").map(B=>B.trim()).filter(Boolean);D[P]=I.length>0?I:void 0}else D[P]=F.value.trim()||void 0;$[T]=D}f(L,$)})}}))},r=(u,c,m,f,g,R)=>{if(g.readOnly){c&&(c.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${a(f||"继承默认模型")}</div>`);return}u&&zt(u,g.boardState,{adapterName:m||"auto",model:f||""},{onSelectTier:F=>R(F),onOpenTierConfig:g.onOpenUserTierConfig}),c&&t.push(ft(c,{transport:g.transport,boardState:g.boardState,adapterName:m||g.boardState?.config?.defaultAdapter||"antigravity",value:f||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:F=>R(F||void 0)}))},i=(u,c,m,f)=>{e.querySelector(`#${u}KnowEnabled`)?.addEventListener("change",R=>{let F=R.target.checked;f.onMutate(T=>{m(T,F?{...c(T)||{},enabled:!0}:void 0)})});let g=(R,F)=>{let T=e.querySelector(`#${u}${R}`);T&&(T.onchange=()=>f.onMutate(P=>{let L={...c(P)||{},enabled:!0};F(L,T.value),m(P,L)}))};g("KnowMode",(R,F)=>{R.mode=F||void 0}),g("KnowScope",(R,F)=>{R.scope=F||void 0}),g("KnowSource",(R,F)=>{R.sourceKind=F||void 0}),g("KnowCategory",(R,F)=>{R.category=F.trim()||void 0}),g("KnowMaxItems",(R,F)=>{let T=Number(F);R.maxItems=Number.isFinite(T)&&T>=1?Math.floor(T):5}),g("KnowMaxBytes",(R,F)=>{let T=Number(F);R.maxBytes=Number.isFinite(T)&&T>=256?Math.floor(T):2048}),g("KnowQuery",(R,F)=>{R.query=F.trim()||void 0})},o=u=>{let{def:c,readOnly:m,skills:f,schema:g}=u,R=m?" disabled":"",F=c.defaults||{},T=F.knowledge||{},P=c.contextPrefix||{},L=c.budgets||{},$=(c.kind||"").toLowerCase()==="subflow",D=Object.entries(c.inputs||{}),I=c.exits||[],B=g?.availableAdapters?.length?g.availableAdapters:(u.boardState?.adapters||[]).map(S=>S.name),C=g?.verifyPresets?.length?g.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],h=(c.steps||[]).some(S=>$t(S.kind)==="verify"&&(S.verifyMode==="Command"||(S.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${c.steps?.length||0} 步骤</span></div><div class="action-bar">${m?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(m?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(h?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+Je("名称","wfMetaName",c.name||"",m)+`<div class="wf-insp-row">${Je("流程 ID","wfMetaId",c.id||"",m,{cls:"mono"})}${Ue("类型","wfMetaKind",Ne([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(c.kind||"workflow").toLowerCase()),m)}</div><div class="wf-insp-row">${Ue("入口步骤","wfMetaEntry",Ne((c.steps||[]).map(S=>[S.id,S.id]),c.entry||""),m)}${Je("最大步数","wfMetaMaxSteps",c.maxTotalSteps??50,m,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${R}>${a(c.description||"")}</textarea></label></div>`+($?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${Je("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",L.maxTotalTokens??"",m,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${Je("最大估算成本 USD","wfBudgetCost",L.maxEstimatedCostUsd??"",m,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+Ue("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",Rt(c,L.onBudgetExceeded),m)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${R}>${a((P.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${Je("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",P.maxBytes??"",m,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${P.includeMissingHint?" checked":""}${R}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${Ue("默认 Adapter","wfDefAdapter",Ne([["","自动"],...B.map(S=>[S,S])],F.adapter||""),m)}${Ue("VerifyPreset","wfDefVerifyPreset",Ne([["","默认"],...C.map(S=>[S,S])],F.verifyPreset||""),m)}</div><div class="wf-insp-row">${Ue("Workspace","wfDefWorkspace",Ne([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],ot(F.workspace)),m)}${Ue("Session","wfDefSession",Ne([["","未指定"],["reuse","reuse"],["fresh","fresh"]],ot(F.session)),m)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${Ei(F.skills||[],f,m,"defaults")}</div>`+Pi(T,m,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(D.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':D.map(([S,E])=>`<div class="wf-kv-card" data-input-name="${a(S)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${a(S)}" value="${a(S)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${R}/><select data-in-field="type"${R}>${Ne([["string","string"],["boolean","boolean"],["number","number"]],E.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${E.required?" checked":""}${R}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${a(S)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${a(E.default??"")}" placeholder="默认值"${R}/><input type="text" data-in-field="description" value="${a(E.description||"")}" placeholder="说明"${R}/></div></div>`).join(""))+"</div></div>"+($?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${I.map(S=>`<span class="wf-skill-tag mono">${a(S)}${m?"":`<button type="button" class="wf-tag-x" data-rm-exit="${a(S)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>u.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),r(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),F.adapter||"",F.model||"",u,S=>{u.onMutate(E=>{E.defaults={...E.defaults||{},model:S}})}),m)return;let W=(S,E)=>{let k=e.querySelector(`#${S}`);k&&(k.onchange=()=>u.onMutate(H=>E(H,k.value)))},O=S=>{S.budgets&&S.budgets.maxTotalTokens==null&&S.budgets.maxEstimatedCostUsd==null&&!S.budgets.onBudgetExceeded&&(S.budgets=void 0)},K=S=>{S.contextPrefix&&(!S.contextPrefix.files||S.contextPrefix.files.length===0)&&S.contextPrefix.maxBytes==null&&!S.contextPrefix.includeMissingHint&&(S.contextPrefix=void 0)};W("wfMetaName",(S,E)=>{S.name=E.trim()}),W("wfMetaId",(S,E)=>{E.trim()&&(S.id=E.trim())}),W("wfMetaKind",(S,E)=>{S.kind=E,E==="subflow"&&((!S.exits||S.exits.length===0)&&(S.exits=["done"]),S.budgets=void 0)}),W("wfMetaEntry",(S,E)=>{S.entry=E}),W("wfMetaMaxSteps",(S,E)=>{let k=Number(E);S.maxTotalSteps=Number.isFinite(k)&&k>0?k:50}),W("wfMetaDesc",(S,E)=>{S.description=E.trim()}),W("wfBudgetTokens",(S,E)=>{S.budgets={...S.budgets||{},maxTotalTokens:Bi(E)??null},O(S)}),W("wfBudgetCost",(S,E)=>{S.budgets={...S.budgets||{},maxEstimatedCostUsd:Bi(E)??null},O(S)}),W("wfBudgetExceeded",(S,E)=>{S.budgets={...S.budgets||{},onBudgetExceeded:E.trim()||void 0},O(S)}),W("wfCtxPrefixFiles",(S,E)=>{let k=E.split(/[\n,]/).map(H=>H.trim()).filter(Boolean).slice(0,5);S.contextPrefix={...S.contextPrefix||{},files:k},K(S)}),W("wfCtxPrefixMaxBytes",(S,E)=>{let k=E.trim()===""?void 0:Number(E);S.contextPrefix={...S.contextPrefix||{},maxBytes:k!==void 0&&Number.isFinite(k)?Math.floor(k):void 0},K(S)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",S=>{let E=S.target.checked;u.onMutate(k=>{k.contextPrefix={...k.contextPrefix||{},includeMissingHint:E||void 0},K(k)})}),W("wfDefAdapter",(S,E)=>{S.defaults={...S.defaults||{},adapter:E||void 0}}),W("wfDefVerifyPreset",(S,E)=>{S.defaults={...S.defaults||{},verifyPreset:E||void 0}}),W("wfDefWorkspace",(S,E)=>{S.defaults={...S.defaults||{},workspace:E||void 0}}),W("wfDefSession",(S,E)=>{S.defaults={...S.defaults||{},session:E||void 0}}),i("wfDef",S=>S.defaults?.knowledge,(S,E)=>{S.defaults={...S.defaults||{},knowledge:E}},u);let Q=S=>{let E=S.trim();E&&u.onMutate(k=>{let H=[...k.defaults?.skills||[]];!H.includes(E)&&H.length<8&&H.push(E),k.defaults={...k.defaults||{},skills:H}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",S=>{Q(S.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let S=e.querySelector('[data-add-custom-skill-input="defaults"]');S?.value.trim()&&Q(S.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(S=>{S.onclick=()=>u.onMutate(E=>{E.defaults={...E.defaults||{},skills:(E.defaults?.skills||[]).filter(k=>k!==S.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{u.onMutate(S=>{S.inputs=S.inputs||{};let E=Object.keys(S.inputs).length+1;for(;S.inputs[`param_${E}`];)E++;S.inputs[`param_${E}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(S=>{S.onclick=()=>u.onMutate(E=>{E.inputs&&delete E.inputs[S.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(S=>{let E=S.dataset.inputName,k=S.querySelector("[data-in-rename]");k&&(k.onchange=()=>{let H=k.value.trim();if(!H||H===E){k.value=E;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(H)){A("输入参数名仅支持字母、数字、下划线和短横线"),k.value=E;return}if(c.inputs&&c.inputs[H]!==void 0){A(`输入参数 '${H}' 已存在`),k.value=E;return}u.onMutate(b=>{if(!b.inputs||b.inputs[E]===void 0)return;let N={};for(let[d,p]of Object.entries(b.inputs))N[d===E?H:d]=p;b.inputs=N})}),S.querySelectorAll("[data-in-field]").forEach(H=>{H.onchange=()=>u.onMutate(b=>{b.inputs=b.inputs||{};let N={...b.inputs[E]||{type:"string"}},d=H.dataset.inField;d==="required"?N.required=H.checked:d==="default"?N.default=H.value===""?void 0:H.value:d==="type"?N.type=H.value:d==="description"&&(N.description=H.value.trim()||void 0),b.inputs[E]=N})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{u.onMutate(S=>{S.exits=[...S.exits||[]];let E=S.exits.length+1;for(;S.exits.includes(`exit_${E}`);)E++;S.exits.push(`exit_${E}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(S=>{S.onclick=()=>u.onMutate(E=>{E.exits=(E.exits||[]).filter(k=>k!==S.dataset.rmExit)})})},l=(u,c)=>{let{def:m,readOnly:f,skills:g,schema:R,subflows:F}=u,T=f?" disabled":"",P=$t(c.kind),L=u.danglingByStep[c.id]||[],$=R?.availableAdapters?.length?R.availableAdapters:(u.boardState?.adapters||[]).map(d=>d.name),D=R?.verifyPresets?.length?R.verifyPresets:u.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],I=R?.checkPresets||[],B=ot(c.verifyMode||c.mode||"test_queue")||"test_queue",C=ot(c.deliverMode||c.mode||"auto")||"auto",h=ot(c.publishMode||c.mode||"push_branch")||"push_branch",W=[...Object.keys(m.inputs||{}).map(d=>`{{inputs.${d}}}`),...(m.steps||[]).filter(d=>d.id!==c.id).slice(0,4).map(d=>`{{steps.${d.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],O=L.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${L.length} 条悬空出边</div>${L.map((d,p)=>`<div class="wf-dangling-row"><span><code>${a(d.edgeKind)}</code> 原→<code>${a(d.originalTarget)}</code></span><div class="action-bar">${!f&&d.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${p}">一键连向 ${a(d.suggestedTarget)}</button>`:""}${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${p}">忽略</button>`}</div></div>`).join("")}</div>`:"",K=P==="agent"||P==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${Ue("自动注入 Diff (includeDiff)","wfStepIncludeDiff",Ne([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],ot(c.includeDiff)),f)}${Je("Diff 上限字节","wfStepDiffMaxBytes",c.diffMaxBytes??"",f,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",Q="";if(P==="agent"){let d=c.outputs||[];Q=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${Ue("Adapter","wfStepAdapter",Ne([["","继承"],...$.map(p=>[p,p])],c.adapter||""),f)}${Ue("Workspace","wfStepWorkspace",Ne([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],ot(c.workspace)),f)}${Ue("Session","wfStepSession",Ne([["","继承"],["reuse","reuse"],["fresh","fresh"]],ot(c.session)),f)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${Ei(c.skills||[],g,f,"step")}</div>`+Pi(c.knowledge,f,"wfStep")+K+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(f?"":`<div class="wf-var-chips">${W.map(p=>`<button type="button" class="wf-var-chip mono" data-insert-var="${a(p)}">${a(p)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${T}>${a(c.prompt||"")}</textarea><div class="wf-insp-row">${Ue("证据类型","wfStepEvidence",Ne(["","none","plan","review","code","walkthrough","artifact"].map(p=>[p,p||"默认"]),ot(c.evidenceKind)),f)}${Ue("治理桥接","wfStepBridge",Ne(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(p=>[p,p||"无"]),ot(c.governanceBridge)),f)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(d.map((p,w)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${w}" value="${a(p.path)}" placeholder="plan.md"${T}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${w}"${p.required!==!1?" checked":""}${T}/>必填</label>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${w}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${Ue("匹配模式","wfExitMatch",Ne([["all","all (全部满足)"],["any","any (任一满足)"]],(c.exitConditions?.match||"all").toLowerCase()),f)}${Je("最大拒退","wfExitMaxRej",c.exitConditions?.maxRejections??3,f,{type:"number",min:1,max:10})}</div>${ra(c.exitConditions?.checks||[],f,"exit")}</div>`}else if(P==="parallel"){let d=c.parallelBranches||[],p=ot(c.joinMode||"all")||"all";Q=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${d.length}/6)</span>${!f&&d.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${a(c.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+Ue("汇合策略 (joinMode)","wfParallelJoinMode",Ne([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],p),f)+'<div class="wf-kv-list" style="margin-top:4px;">'+(d.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':d.map((w,U)=>`
              <details class="wf-parallel-branch-editor" ${U===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${a(w.id||`branch_${U+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(w.title||"")}</span>
                  ${w.model?`<span class="tag">${a(w.model)}</span>`:""}
                  ${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${U}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${U}" value="${a(w.id)}"${T}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${U}" value="${a(w.title||"")}" placeholder="独立评审 A"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${U}" value="${a(w.adapter||"")}" placeholder="继承或 {{inputs.*}}"${T}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${U}" value="${a(w.model||"")}" placeholder="pro / flash / {{inputs.*}}"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${U}" value="${a(w.when||"")}" placeholder="可选 inputs.* 表达式"${T}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${U}"${T}>${Ne([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],ot(w.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${U}" value="${a(w.diffMaxBytes!=null?String(w.diffMaxBytes):"")}" placeholder="16384"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${U}"${T}>${Ne(["","none","plan","review","code","walkthrough","artifact"].map(V=>[V,V||"默认"]),ot(w.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${U}"${T}>${Ne(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(V=>[V,V||"无"]),ot(w.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${U}" value="${a((w.skills||[]).join(", "))}" placeholder="可选"${T}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${U}" value="${a((w.outputs||[]).map(V=>V.path).join(", "))}" placeholder="review-a.md"${T}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${U}" placeholder="输入该并行分支的独立审阅/分析指令..."${T}>${a(w.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${ra(w.exitConditions?.checks||[],f,`pb_exit_${U}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(P==="approval")Q=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${T}>${a(c.prompt||"")}</textarea></label>${Je("关联产物路径（逗号分隔）","wfStepArtifacts",(c.artifactPaths||[]).join(", "),f,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${c.requireNoteOnReject?" checked":""}${T}/>驳回时必须填写原因说明</label></div>`;else if(P==="verify"){let d=c.checks?.length?c.checks:c.check?.checks||[],p=[["","— 选择预设 —"],...I.map(w=>[w.name,w.description?`${w.name} · ${w.description}`:w.name])];c.checkPreset&&!I.some(w=>w.name===c.checkPreset)&&p.push([c.checkPreset,c.checkPreset]),Q='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+Ue("验证模式 (mode)","wfVerifyMode",Ne([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],B),f)+(B==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(B==="test_queue"?`<div class="wf-insp-row">${Ue("VerifyPreset","wfStepVerifyPreset",Ne([["","默认"],...D.map(w=>[w,w])],c.verifyPreset||""),f)}${Je("Filter","wfStepFilter",c.filter||"",f,{cls:"mono"})}</div>`:"")+(B==="check_preset"?Ue("CheckPreset","wfStepCheckPreset",Ne(p,c.checkPreset||""),f):"")+(B==="check"?`${Ue("匹配模式","wfVerifyMatch",Ne([["all","all"],["any","any"]],(c.match||c.check?.match||"all").toLowerCase()),f)}${ra(d,f,"verify")}`:"")+(B==="command"?`${Je("命令 (command)","wfStepCommand",c.command||"",f,{cls:"mono"})}<div class="wf-insp-row">${Je("工作目录","wfStepWorkDir",c.workingDirectory||"",f,{cls:"mono"})}${Je("超时(秒)","wfStepTimeout",c.timeoutSeconds??300,f,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(P==="decision"){let d=c.branches||[];Q=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${T}>${a(c.prompt||"")}</textarea></label>`+K+'<div class="wf-kv-list">'+(d.map((p,w)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${w}" value="${a(p.name)}" placeholder="分支名"${T}/><select data-br-field="role" data-br-idx="${w}"${T}>${Ne([["pass","pass"],["fail","fail"],["escalate","escalate"]],(p.role||"pass").toLowerCase())}</select>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${w}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${w}"${T}>${Rt(m,p.target,c.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${w}"${p.countsTowardLoop??p.role?.toLowerCase()==="fail"?" checked":""}${T}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${w}"${p.startsNewRound?" checked":""}${T}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(P==="publish")Q=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${Ue("发布模式","wfPublishMode",Ne([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],h),f)}<div class="wf-insp-row">${Je("目标分支","wfStepTargetBranch",c.targetBranch||"",f,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${Je("远端分支","wfStepRemoteBranch",c.remoteBranch||"",f,{cls:"mono"})}</div></div>`;else if(P==="deliver")Q=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${Ue("交付模式","wfDeliverMode",Ne([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],C),f)}<div class="wf-insp-row">${Je("目标分支","wfStepTargetBranch",c.targetBranch||"",f,{cls:"mono",ph:"默认主干"})}${Je("Walkthrough","wfStepWalkthrough",c.walkthroughPath||"",f,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${c.pushBranch?" checked":""}${T}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${T}>${a(c.summaryTemplate||"")}</textarea></label></div>`;else if(P==="subflow"){let d=[["","— 选择子流程 —"],...F.map(w=>[w.canonicalRef,`${w.name||w.bareId} (${w.canonicalRef})`])];c.uses&&!F.some(w=>w.canonicalRef===c.uses||w.bareId===c.uses)&&d.push([c.uses,c.uses]);let p=Object.entries(c.exits||{});Q=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${Ue("引用子流程 (uses)","wfStepUses",Ne(d,c.uses||""),f)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${f?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${p.map(([w,U])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${a(w)}" value="${a(w)}" style="max-width:96px;"${T}/><select data-sf-exit="${a(w)}"${T}>${Rt(m,U,c.id)}</select>${f?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${a(w)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let S=P!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${Ue("检查点 (checkpoint)","wfStepCheckpoint",Ne([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],ot(c.checkpoint)),f)}${Je("检查点标签","wfStepCheckpointLabel",c.checkpointLabel||"",f,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+Je("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",c.resourceLock||"",f,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",E="";if(P==="agent"||P==="parallel"?E=Ue("下一步 (next)","",Rt(m,c.next,c.id),f,'data-edge-field="next"'):P==="approval"?E=`<div class="wf-insp-row">${Ue("批准 (onApprove)","",Rt(m,c.onApprove,c.id),f,'data-edge-field="onApprove"')}${Ue("驳回 (onReject)","",Rt(m,c.onReject,c.id),f,'data-edge-field="onReject"')}</div>`:P==="verify"||P==="publish"?E=`<div class="wf-insp-row">${Ue("通过 (onPass)","",Rt(m,c.onPass,c.id),f,'data-edge-field="onPass"')}${Ue("失败 (onFail)","",Rt(m,c.onFail,c.id),f,'data-edge-field="onFail"')}</div>`:P==="deliver"&&(E=Ue("合入失败 (onMergeFail)","",Rt(m,c.onMergeFail,c.id),f,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(c.title||c.id)}</strong><span class="tag">${a(P)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${f?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${O}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${Je("步骤 ID（级联重命名）","wfStepId",c.id,f,{cls:"mono"})}${Ue("类型","wfStepKind",Ne(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(d=>[d,d]),P),f)}</div><div class="wf-insp-row">${Je("显示标题","wfStepTitle",c.title||"",f,{ph:"步骤标题"})}${Je("条件跳过 (when)","wfStepWhen",c.when||"",f,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+Q+S+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${E}<div class="wf-insp-row" style="margin-top:4px;">${Je("最大循环","wfStepMaxIter",c.maxIterations??"",f,{type:"number",min:1,max:50,ph:"无限制"})}${Ue("超限逃逸","",Rt(m,c.onMaxIterations,c.id),f,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(d=>{d.onclick=()=>{let p=L[Number(d.dataset.danglingConnect)];p?.suggestedTarget&&u.onResolveDangling(c.id,p,p.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(d=>{d.onclick=()=>u.onDismissDangling(c.id,Number(d.dataset.danglingDismiss))}),P==="agent"&&r(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),c.adapter||m.defaults?.adapter||"",c.model||"",u,d=>{u.onMutate(p=>{let w=p.steps.find(U=>U.id===c.id);w&&(w.model=d)})}),f)return;let k=d=>{u.onMutate(p=>{let w=p.steps.find(U=>U.id===c.id);w&&d(w)})},H=e.querySelector("#wfStepId");H&&(H.onchange=()=>{let d=H.value.trim();if(!(!d||d===c.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(d)){A("步骤 ID 仅支持字母、数字、下划线和短横线"),H.value=c.id;return}if(m.steps.some(p=>p.id===d)){A(`步骤 ID '${d}' 已存在`),H.value=c.id;return}u.onMutate(p=>{let w=Ii(p,c.id,d);p.entry=w.entry,p.budgets=w.budgets,p.steps=w.steps}),u.onSelectSteps([d])}});let b=(d,p)=>{let w=e.querySelector(`#${d}`);w&&(w.onchange=()=>k(U=>p(U,w.value)))};b("wfStepKind",(d,p)=>{d.kind=p,d.mode=void 0,d.verifyMode=void 0,d.deliverMode=void 0,d.publishMode=void 0,p==="verify"?d.mode="test_queue":p==="deliver"?d.mode="auto":p==="publish"?d.mode="push_branch":p==="parallel"&&(d.joinMode=d.joinMode||"all",(!d.parallelBranches||d.parallelBranches.length===0)&&(d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),b("wfStepTitle",(d,p)=>{d.title=p.trim()||void 0}),b("wfStepWhen",(d,p)=>{d.when=p.trim()||void 0}),b("wfStepAdapter",(d,p)=>{d.adapter=p||void 0}),b("wfStepWorkspace",(d,p)=>{d.workspace=p||void 0}),b("wfStepSession",(d,p)=>{d.session=p||void 0}),b("wfStepPrompt",(d,p)=>{d.prompt=p||void 0}),b("wfStepEvidence",(d,p)=>{d.evidenceKind=p||void 0}),b("wfStepBridge",(d,p)=>{d.governanceBridge=p||void 0}),b("wfStepCheckpoint",(d,p)=>{d.checkpoint=p||void 0}),b("wfStepCheckpointLabel",(d,p)=>{d.checkpointLabel=p.trim()||void 0}),b("wfStepIncludeDiff",(d,p)=>{d.includeDiff=p||void 0}),b("wfStepDiffMaxBytes",(d,p)=>{let w=p.trim()===""?void 0:Number(p);d.diffMaxBytes=w!==void 0&&Number.isFinite(w)&&w>=1024?Math.floor(w):void 0}),b("wfStepResourceLock",(d,p)=>{d.resourceLock=p.trim()||void 0}),b("wfParallelJoinMode",(d,p)=>{d.joinMode=p||"all"}),b("wfStepArtifacts",(d,p)=>{d.artifactPaths=p.split(",").map(w=>w.trim()).filter(Boolean)}),b("wfVerifyMode",(d,p)=>{d.mode=p,d.verifyMode=void 0}),b("wfStepVerifyPreset",(d,p)=>{d.verifyPreset=p||void 0}),b("wfStepFilter",(d,p)=>{d.filter=p.trim()||void 0}),b("wfStepCheckPreset",(d,p)=>{d.checkPreset=p||void 0}),b("wfVerifyMatch",(d,p)=>{d.match=p}),b("wfStepCommand",(d,p)=>{d.command=p.trim()||void 0}),b("wfStepWorkDir",(d,p)=>{d.workingDirectory=p.trim()||void 0}),b("wfStepTimeout",(d,p)=>{d.timeoutSeconds=Number(p)||void 0}),b("wfPublishMode",(d,p)=>{d.mode=p,d.publishMode=void 0}),b("wfDeliverMode",(d,p)=>{d.mode=p,d.deliverMode=void 0}),b("wfStepTargetBranch",(d,p)=>{d.targetBranch=p.trim()||void 0}),b("wfStepRemoteBranch",(d,p)=>{d.remoteBranch=p.trim()||void 0}),b("wfStepWalkthrough",(d,p)=>{d.walkthroughPath=p.trim()||void 0}),b("wfStepSummaryTpl",(d,p)=>{d.summaryTemplate=p||void 0}),b("wfStepUses",(d,p)=>{d.uses=p||void 0}),b("wfStepMaxIter",(d,p)=>{let w=Number(p);d.maxIterations=Number.isFinite(w)&&w>=1?w:void 0}),b("wfExitMatch",(d,p)=>{d.exitConditions={...d.exitConditions||{},match:p}}),b("wfExitMaxRej",(d,p)=>{d.exitConditions={...d.exitConditions||{},maxRejections:Number(p)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",d=>k(p=>{p.requireNoteOnReject=d.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",d=>k(p=>{p.pushBranch=d.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(d=>{d.onclick=()=>{let p=e.querySelector("#wfStepPrompt"),w=d.dataset.insertVar||"";if(!p||!w)return;let U=p.selectionStart??p.value.length,V=p.selectionEnd??p.value.length;p.value=p.value.slice(0,U)+w+p.value.slice(V),p.focus(),p.setSelectionRange(U+w.length,U+w.length),k(y=>{y.prompt=p.value})}});let N=d=>{let p=d.trim();p&&k(w=>{let U=[...w.skills||[]];!U.includes(p)&&U.length<8&&U.push(p),w.skills=U})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",d=>{N(d.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let d=e.querySelector('[data-add-custom-skill-input="step"]');d?.value.trim()&&N(d.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(d=>{d.onclick=()=>k(p=>{p.skills=(p.skills||[]).filter(w=>w!==d.dataset.rmSkill)})}),P==="agent"&&i("wfStep",d=>d.steps.find(p=>p.id===c.id)?.knowledge,(d,p)=>{let w=d.steps.find(U=>U.id===c.id);w&&(w.knowledge=p)},u),P==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>k(d=>{let p=[...d.parallelBranches||[]];if(p.length>=6)return;let w=p.length+1;for(;p.some(U=>U.id===`branch_${w}`);)w++;p.push({id:`branch_${w}`,title:`并行分支 ${w}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),d.parallelBranches=p})),e.querySelectorAll("[data-pb-rm]").forEach(d=>{d.onclick=p=>{p.preventDefault(),p.stopPropagation();let w=Number(d.dataset.pbRm);k(U=>{U.parallelBranches=(U.parallelBranches||[]).filter((V,y)=>y!==w)})}}),e.querySelectorAll("[data-pb-field]").forEach(d=>{d.onchange=()=>{let p=Number(d.dataset.pbIdx),w=d.dataset.pbField,U=d.value;k(V=>{let y=[...V.parallelBranches||[]],M=y[p];if(M){if(w==="id"){let x=U.trim();if(!x||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(x)){A("分支 ID 仅支持字母、数字、下划线和短横线"),d.value=M.id;return}if(y.some((_,X)=>X!==p&&_.id===x)){A(`并行分支 ID '${x}' 已存在`),d.value=M.id;return}M.id=x}else if(w==="diffMaxBytes"){let x=U.trim()===""?void 0:Number(U);M.diffMaxBytes=x!==void 0&&Number.isFinite(x)&&x>=1024?Math.floor(x):void 0}else w==="skills"?M.skills=U.split(",").map(x=>x.trim()).filter(Boolean).slice(0,8):w==="outputs"?M.outputs=U.split(",").map(x=>x.trim()).filter(Boolean).map(x=>({path:x,required:!0})):w==="prompt"?M.prompt=U||void 0:M[w]=U.trim()||void 0;V.parallelBranches=y}})}}),(c.parallelBranches||[]).forEach((d,p)=>{s(e,`pb_exit_${p}`,w=>w.steps.find(U=>U.id===c.id)?.parallelBranches?.[p]?.exitConditions?.checks||[],(w,U)=>{let V=w.steps.find(y=>y.id===c.id)?.parallelBranches?.[p];V&&(V.exitConditions=U.length>0?{...V.exitConditions||{},checks:U}:void 0)},u)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>k(d=>{d.outputs=[...d.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(d=>{d.onchange=()=>k(p=>{p.outputs?.[Number(d.dataset.outPath)]&&(p.outputs[Number(d.dataset.outPath)].path=d.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(d=>{d.onchange=()=>k(p=>{p.outputs?.[Number(d.dataset.outReq)]&&(p.outputs[Number(d.dataset.outReq)].required=d.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(d=>{d.onclick=()=>k(p=>{p.outputs=(p.outputs||[]).filter((w,U)=>U!==Number(d.dataset.outRm))})}),s(e,"exit",d=>d.steps.find(p=>p.id===c.id)?.exitConditions?.checks||[],(d,p)=>{let w=d.steps.find(U=>U.id===c.id);w&&(w.exitConditions=p.length>0?{...w.exitConditions||{},checks:p}:void 0)},u),s(e,"verify",d=>{let p=d.steps.find(w=>w.id===c.id);return p?.checks?.length?p.checks:p?.check?.checks||[]},(d,p)=>{let w=d.steps.find(U=>U.id===c.id);w&&(w.checks=p,w.check=void 0)},u),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>k(d=>{d.branches=[...d.branches||[],{name:`branch_${(d.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(d=>{d.onclick=()=>k(p=>{p.branches=(p.branches||[]).filter((w,U)=>U!==Number(d.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(d=>{d.onchange=()=>k(p=>{let w=p.branches?.[Number(d.dataset.brIdx)];if(!w)return;let U=d.dataset.brField;U==="countsTowardLoop"?w.countsTowardLoop=d.checked:U==="startsNewRound"?w.startsNewRound=d.checked||void 0:U==="name"?w.name=d.value.trim():U==="role"?w.role=d.value:U==="target"&&(w.target=d.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>k(d=>{d.exits={...d.exits||{}};let p=Object.keys(d.exits).length+1,w=p===1?"done":`exit_${p}`;for(;d.exits[w]!==void 0;)p++,w=`exit_${p}`;d.exits[w]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(d=>{d.onchange=()=>{let p=d.dataset.sfExitRename,w=d.value.trim();if(!w||w===p){d.value=p;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(w)){A("出口名仅支持字母、数字、下划线和短横线"),d.value=p;return}if(c.exits&&c.exits[w]!==void 0){A(`出口 '${w}' 已存在`),d.value=p;return}k(U=>{if(!U.exits||U.exits[p]===void 0)return;let V={};for(let[y,M]of Object.entries(U.exits))V[y===p?w:y]=M;U.exits=V})}}),e.querySelectorAll("[data-sf-exit]").forEach(d=>{d.onchange=()=>k(p=>{p.exits={...p.exits||{},[d.dataset.sfExit]:d.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(d=>{d.onclick=()=>k(p=>{p.exits&&delete p.exits[d.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(d=>{d.onchange=()=>k(p=>{p[d.dataset.edgeField]=d.value||void 0})})},v=u=>{let{def:c,selectedStepIds:m,readOnly:f,skills:g}=u,R=new Set(m),F=(c.steps||[]).filter(P=>R.has(P.id)),T=F.filter(P=>$t(P.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${F.length} 个节点</strong>${u.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${F.map(P=>`<span class="tag mono">${a(P.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${F.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${f?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!f&&T>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${T} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${g.map(P=>`<option value="${a(P.canonicalRef)}">[${a(P.layer)}] ${a(P.name||P.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>u.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>u.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>u.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>u.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(P=>{P.onclick=()=>{let L=P.dataset.batchTier||void 0;u.onMutate($=>{for(let D of $.steps)R.has(D.id)&&$t(D.kind)==="agent"&&(D.model=L)}),A(`已批量设置 ${T} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",P=>{let L=P.target.value;L&&(u.onMutate($=>{for(let D of $.steps)if(R.has(D.id)&&$t(D.kind)==="agent"){let I=[...D.skills||[]];!I.includes(L)&&I.length<8&&I.push(L),D.skills=I}}),A(`已向 ${T} 个节点追加 Skill`))})};return{render(u){if(n(),u.selectedStepIds.length>1)v(u);else if(u.selectedStepIds.length===1){let c=(u.def.steps||[]).find(m=>m.id===u.selectedStepIds[0]);c?l(u,c):o(u)}else o(u)},destroy(){n()}}}function Li(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Ai(e,t,n={}){let{state:s}=e,r=null,i=null,o=null,l=null,v=null,u=()=>!!(r&&r.querySelector(".wf-studio")),c=()=>{if(!r)return;let h=r.querySelector("#wfStudioList");if(!h)return;let W=s.searchQuery.trim().toLowerCase(),O=s.workflows.filter(K=>!s.includeShadowed&&K.shadowedBy||s.layerFilter&&K.layer!==s.layerFilter||s.kindFilter&&K.kind!==s.kindFilter?!1:W?`${K.canonicalRef} ${K.bareId} ${K.name} ${K.description}`.toLowerCase().includes(W):!0);if(O.length===0){h.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}h.innerHTML=O.map(K=>`
        <button type="button" class="wf-lib-item ${s.selectedRef===K.canonicalRef&&!s.isNewDraft?"is-selected":""}" data-studio-ref="${a(K.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(K.name||K.bareId)}</strong>
            ${Li(K.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${a(K.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${K.kind==="Subflow"?"子流程":"主流程"}</span>
            ${K.isReadOnly?'<span class="tag">只读</span>':""}
            ${K.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${K.shadowedBy?`<span class="tag tag-warn">被 ${a(K.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),h.querySelectorAll("[data-studio-ref]").forEach(K=>{K.onclick=()=>{let Q=K.dataset.studioRef;Q&&e.loadWorkflowByRef(Q)}})},m=()=>{if(!r)return;let h=r.querySelector("#wfClipboardTray");if(!h)return;let W=Kn();if(!W){h.classList.add("hidden"),h.innerHTML="";return}let O=s.selectedStepIds.length===1;h.classList.remove("hidden"),h.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${W.steps.length}</strong> 个节点 <span class="text-muted mono">(${a(W.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${O?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${a(s.selectedStepIds[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,h.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!1)}),h.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!0)}),h.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{$i()})},f=()=>{if(!r)return;let h=r.querySelector("#wfDiskConflictBanner");if(h){if(!s.diskConflictSha){h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML=`
      <span>⚠ 磁盘版本已更新${s.isDirty?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${s.isDirty?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,h.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{s.selectedRef&&e.loadWorkflowByRef(s.selectedRef,!0)}),h.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!0)}),h.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{s.diskConflictIgnoredSha=s.diskConflictSha,s.diskConflictSha=null,f()})}},g=()=>{if(!r)return;let h=r.querySelector("#wfStudioDiagBar");if(!h)return;if(s.diagnostics.length===0){h.classList.add("hidden"),h.innerHTML="";return}let W=s.diagnostics.filter(O=>!O.isWarning).length;h.classList.remove("hidden"),h.innerHTML=`
      <div class="wf-diag-chips">
        ${s.diagnostics.slice(0,6).map(O=>`
          <button type="button" class="wf-diag-chip ${O.isWarning?"is-warn":"is-err"}" data-diag-step="${a(O.stepId||"")}" title="${a(O.message)}">
            ${O.isWarning?"⚠":"✕"} [${a(O.code)}] ${O.stepId?`${a(O.stepId)}: `:""}${a(O.message)}
          </button>
        `).join("")}
        ${s.diagnostics.length>6?`<span class="text-muted" style="font-size:11px;">+${s.diagnostics.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${W>0?`${W} 错误`:"仅警告"}</span>
    `,h.querySelectorAll("[data-diag-step]").forEach(O=>{O.onclick=()=>{let K=O.dataset.diagStep?.split("/")[0];!K||!s.draftDef||s.draftDef.steps.some(Q=>Q.id===K)&&(s.selectedStepIds=[K],s.activePane="canvas",D(!1),i?.centerOnNodes([K]))}})},R=()=>{if(!r)return;let h=r.querySelector("#wfStudioTitle"),W=r.querySelector("#wfStudioMeta");h&&(h.innerHTML=`
        <span>${a(s.draftDef?.name||s.draftDef?.id||"未选择工作流")}</span>
        ${s.isDirty?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${Li(s.loadedLayer)}
        ${s.loadedReadOnly?'<span class="tag">只读</span>':""}
      `),W&&(W.textContent=s.selectedRef||(s.draftDef?`${s.draftScope}:${s.draftDef.id} (草稿)`:""));let O=r.querySelector("#wfUndoBtn"),K=r.querySelector("#wfRedoBtn");O&&(O.disabled=s.loadedReadOnly||s.undoStack.length===0),K&&(K.disabled=s.loadedReadOnly||s.redoStack.length===0);let Q=r.querySelector("#wfSaveBtn"),S=r.querySelector("#wfForkBtn"),E=r.querySelector("#wfDeleteBtn"),k=r.querySelector("#wfRunLocalBtn"),H=r.querySelector("#wfSaveScopeSel");if(Q&&(Q.classList.toggle("hidden",s.loadedReadOnly),Q.disabled=s.hasCommandVerify&&t.mode==="mcp"),S&&S.classList.toggle("hidden",!s.loadedReadOnly),E&&E.classList.toggle("hidden",s.loadedReadOnly||s.isNewDraft||!s.selectedRef),k){let p=!!(s.selectedRef&&!s.isDirty&&s.sessionLocalCompatible&&(s.draftDef?.kind||"workflow").toLowerCase()!=="subflow");k.classList.toggle("hidden",!p)}if(H){H.classList.toggle("hidden",s.loadedReadOnly);let p=H.querySelector('option[value="repo"]');p&&(p.disabled=!s.hasRepoLibrary),H.value=s.draftScope}let b=r.querySelector("#wfTrustBar");if(b){b.classList.toggle("hidden",!s.hasCommandVerify||s.loadedReadOnly);let p=b.querySelector("#wfStudioTrustCommandVerify"),w=b.querySelector("#wfStudioTrustHint");p&&(p.disabled=t.mode==="mcp",p.checked=s.trustCommandVerify),w&&(w.textContent=t.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}r.querySelectorAll("[data-studio-pane]").forEach(p=>{p.classList.toggle("active",p.dataset.studioPane===s.activePane)}),r.querySelectorAll("[data-graph-mode]").forEach(p=>{p.classList.toggle("active",p.dataset.graphMode===s.graphViewMode)});let N=r.querySelector("#wfDirToggleBtn");N&&(N.textContent=s.direction==="TD"?"方向: 纵向":"方向: 横向");let d=r.querySelector("#wfToolToggleBtn");d&&(d.textContent=s.interactionTool==="pan"?"抓手":"框选"),m()},F=()=>{if(!r)return;let h=r.querySelector("#wfStudioYamlEditor");h&&(h.readOnly=s.loadedReadOnly,document.activeElement!==h&&(h.value=s.draftYaml));let W=r.querySelector("#wfStudioMermaidPre");W&&(W.textContent=s.preview?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),g(),R()},T=()=>{if(!r)return;let h=r.querySelector(".wf-studio");h&&(h.classList.toggle("is-lib-open",s.libraryDrawerOpen),h.classList.toggle("is-sheet-open",s.narrowSheetOpen))},P=()=>{if(!o||!s.draftDef)return;let h=s.workflows.filter(W=>W.kind==="Subflow");o.render({transport:t,boardState:s.boardState,def:s.draftDef,selectedStepIds:s.selectedStepIds,readOnly:s.loadedReadOnly,skills:s.skills,schema:s.schema,subflows:h,danglingByStep:s.danglingByStep,onMutate:(W,O)=>{e.mutateDefinition(W,O)},onSelectSteps:W=>{s.selectedStepIds=W,$()},onResolveDangling:(W,O,K)=>e.handleResolveDangling(W,O,K),onDismissDangling:(W,O)=>e.handleDismissDangling(W,O),onCopySelection:()=>e.handleCopySelection(),onDeleteSelection:()=>{e.handleDeleteSelection()},onSaveAsSubflow:()=>{e.handleSaveAsSubflow()},onForkWorkflow:()=>{e.forkCurrentToCustom()},onOpenUserTierConfig:n.onOpenUserTierConfig,onCloseSheet:()=>{s.narrowSheetOpen=!1,T()}})},L=(h=!1)=>{if(r){if(i&&(s.draftDef||s.preview)){let W=s.graphViewMode==="flattened"&&s.preview?on(s.preview,s.draftDef,s.diagnostics):s.draftDef?to(s.draftDef,s.diagnostics,s.danglingByStep):on(s.preview,null,s.diagnostics);i.render(W,{direction:s.direction,readOnly:s.loadedReadOnly||s.graphViewMode==="flattened",selectedStepIds:s.selectedStepIds,selectedEdgeId:s.selectedEdge?.id||null,fitIfFirst:h})}m()}},$=(h=!1)=>{r&&(L(h),P())},D=(h=!1)=>{r&&(r.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",s.activePane!=="canvas"),r.querySelector("#wfPaneYaml")?.classList.toggle("hidden",s.activePane!=="yaml"),r.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",s.activePane!=="mermaid"),c(),R(),f(),F(),$(h),T())},I=()=>`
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
  `,B=h=>{let W=h.querySelector("#wfPaneCanvas"),O=h.querySelector("#wfStudioInspector");i=Sn(W,{mode:"studio",direction:s.direction,readOnly:s.loadedReadOnly,initialViewport:s.savedViewport,onSelectionChange:(b,N)=>{s.selectedStepIds=b,s.selectedEdge=N,b.length>0&&h.clientWidth<720&&(s.narrowSheetOpen=!0,T()),P(),m()},onConnectPort:(b,N,d)=>{e.handleConnectPort(b,N,d)},onDeleteEdge:b=>{s.selectedEdge=b,e.handleDeleteSelection()},onNodeDoubleClick:b=>{s.selectedStepIds=[b],s.narrowSheetOpen=!0,T(),P()},onViewportChange:b=>{s.savedViewport=b}}),i.setInteractionTool(s.interactionTool),o=Ci(O);let K=h.querySelector("#wfStudioSearch");K.oninput=()=>{s.searchQuery=K.value,c()};let Q=h.querySelector("#wfStudioLayerFilter");Q.onchange=()=>{s.layerFilter=Q.value,c()};let S=h.querySelector("#wfStudioKindFilter");S.onchange=()=>{s.kindFilter=S.value,c()};let E=h.querySelector("#wfStudioIncludeShadowed");E.onchange=()=>{s.includeShadowed=E.checked,c()},h.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("workflow")}),h.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("subflow")}),h.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Wt(),e.loadCatalog()}),h.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!s.libraryDrawerOpen,T()}),h.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{s.narrowSheetOpen=!s.narrowSheetOpen,T()}),h.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!1)}),h.querySelector("#wfForkBtn")?.addEventListener("click",()=>{e.forkCurrentToCustom()}),h.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{e.handleDeleteWorkflow()}),h.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{s.selectedRef&&n.onStartSessionLocal?.(s.selectedRef)}),h.querySelector("#wfSaveScopeSel")?.addEventListener("change",b=>{let N=b.target.value;s.draftScope=N==="repo"&&s.hasRepoLibrary?"repo":"global"}),h.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",b=>{s.trustCommandVerify=b.target.checked}),h.querySelectorAll("[data-studio-pane]").forEach(b=>{b.onclick=()=>{let N=b.dataset.studioPane;if(N===s.activePane)return;let d=s.activePane==="yaml";s.activePane=N,D(!1),d&&s.isDirty&&e.syncFromYaml()}}),h.querySelectorAll("[data-graph-mode]").forEach(b=>{b.onclick=()=>{let N=b.dataset.graphMode;N!==s.graphViewMode&&(s.graphViewMode=N,N==="flattened"&&!s.preview&&s.draftDef?e.syncFromDefinition(!0):(R(),$(!1)))}}),h.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{s.direction=s.direction==="TD"?"LR":"TD",R(),$(!1),window.requestAnimationFrame(()=>i?.fitToView())}),h.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{s.interactionTool=s.interactionTool==="pan"?"select":"pan",i?.setInteractionTool(s.interactionTool),R()}),h.querySelector("#wfFitBtn")?.addEventListener("click",()=>i?.fitToView()),h.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>i?.zoomBy(1.18)),h.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>i?.zoomBy(1/1.18)),h.querySelector("#wfUndoBtn")?.addEventListener("click",()=>e.applyUndoRedo("undo")),h.querySelector("#wfRedoBtn")?.addEventListener("click",()=>e.applyUndoRedo("redo"));let k=h.querySelector("#wfAddStepSel");k.onchange=()=>{let b=k.value;k.value="",b&&e.handleAddStep(b)};let H=h.querySelector("#wfStudioYamlEditor");H.oninput=()=>{e.cancelPendingSync(),s.draftYaml=H.value,s.loadedReadOnly||(s.isDirty=!0,s.yamlDirtyFromDef=!1,R())},h.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{e.syncFromYaml().then(b=>{A(b?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),h.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{Oe(s.draftYaml,"已复制工作流 YAML")}),h.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{s.preview?.mermaid&&Oe(s.preview.mermaid,"已复制 Mermaid 源码")}),l=wi(()=>{u()&&m()}),v=b=>{if(!u()||Pn()!==null)return;let N=b.target,d=N?.tagName;if(d==="INPUT"||d==="TEXTAREA"||d==="SELECT"||!!N?.isContentEditable){(b.ctrlKey||b.metaKey)&&b.key.toLowerCase()==="s"&&(b.preventDefault(),e.handleSaveWorkflow(!1));return}let w=b.ctrlKey||b.metaKey,U=b.key.toLowerCase();w&&U==="z"&&!b.shiftKey?(b.preventDefault(),e.applyUndoRedo("undo")):w&&U==="z"&&b.shiftKey||w&&U==="y"?(b.preventDefault(),e.applyUndoRedo("redo")):w&&U==="c"&&s.selectedStepIds.length>0?(b.preventDefault(),e.handleCopySelection()):w&&U==="v"&&Kn()?(b.preventDefault(),e.handleSmartPaste(!1)):w&&U==="s"?(b.preventDefault(),e.handleSaveWorkflow(!1)):w&&U==="a"&&s.activePane==="canvas"&&s.draftDef?(b.preventDefault(),s.selectedStepIds=(s.draftDef.steps||[]).map(V=>V.id),$(!1)):(b.key==="Delete"||b.key==="Backspace")&&s.activePane==="canvas"&&!s.loadedReadOnly&&(s.selectedStepIds.length>0||s.selectedEdge)?(b.preventDefault(),e.handleDeleteSelection()):!w&&b.key==="0"&&s.activePane==="canvas"?(b.preventDefault(),i?.fitToView()):b.key==="Escape"&&(s.narrowSheetOpen?(s.narrowSheetOpen=!1,T()):s.libraryDrawerOpen?(s.libraryDrawerOpen=!1,T()):(s.selectedStepIds.length>0||s.selectedEdge)&&(s.selectedStepIds=[],s.selectedEdge=null,$(!1)))},window.addEventListener("keydown",v)},C=()=>{e.cancelPendingSync(),i&&(s.savedViewport=i.getViewport(),i.destroy(),i=null),o&&(o.destroy(),o=null),l&&(l(),l=null),v&&(window.removeEventListener("keydown",v),v=null),r=null};return{mount(h){C(),r=h,h.className="wf-studio-host",h.innerHTML=I(),B(h)},unmount:C,isMounted:u,renderSidebarList:c,renderClipboardTray:m,renderDiskConflictBanner:f,updateDiagnosticsUi:g,renderToolbarState:R,updateYamlAndMetaUi:F,renderInspectorOnly:P,renderCanvasOnly:L,renderCanvasAndInspector:$,renderAllPanes:D,centerOnNodes(h){i?.centerOnNodes(h)},async flushFocusedInspectorInput(){let h=r?.querySelector("#wfStudioInspector"),W=document.activeElement;h&&W&&h.contains(W)&&(W.blur(),await Promise.resolve())},isInspectorFocused(){let h=r?.querySelector("#wfStudioInspector");return!!(h&&document.activeElement&&h.contains(document.activeElement))},setCatalogError(h){let W=r?.querySelector("#wfStudioList");W&&(W.innerHTML=`<div class="banner banner-err">${a(h)}</div>`)}}}var Al=50;function In(e){return JSON.parse(JSON.stringify(e))}function Rl(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function la(e){return e?JSON.stringify({repoId:e.activeRepositoryId||"",defaultAdapter:e.config?.defaultAdapter||"",defaultModel:e.config?.defaultModel||"",verifyPresets:e.config?.verifyPresets||[],tiers:e.userConfig?.modelTiers||null,adapters:(e.adapters||[]).map(t=>`${t.name}:${t.isAvailable}:${t.statusSummary||""}`)}):""}function Ri(e,t={}){let n={boardState:null,workflows:[],hasRepoLibrary:!1,skills:[],schema:null,skillsLoaded:!1,searchQuery:"",layerFilter:"",kindFilter:"",includeShadowed:!0,selectedRef:null,loadedLayer:"Global",loadedReadOnly:!1,loadedSourceSha256:"",diskConflictSha:null,diskConflictIgnoredSha:null,draftDef:null,draftYaml:"",draftScope:"global",draftHasComments:!1,visualCommentWarned:!1,isDirty:!1,yamlDirtyFromDef:!1,isNewDraft:!1,trustCommandVerify:!1,lastBoardInspectorSig:"",preview:null,diagnostics:[],hasCommandVerify:!1,sessionLocalCompatible:!1,activePane:"canvas",graphViewMode:"author",direction:"TD",interactionTool:"pan",savedViewport:null,selectedStepIds:[],selectedEdge:null,danglingByStep:{},undoStack:[],redoStack:[],libraryDrawerOpen:!1,narrowSheetOpen:!1},s=null,r,i=0,o=()=>!!s?.isMounted(),l=()=>{window.clearTimeout(r),r=void 0,i++},v=()=>{n.draftDef&&(n.undoStack.push({def:In(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:In(n.danglingByStep)}),n.undoStack.length>Al&&n.undoStack.shift(),n.redoStack=[])},u=async(E=!1)=>{if(!n.draftDef)return!1;window.clearTimeout(r),r=void 0;let k=async()=>{if(!n.draftDef)return!1;let H=++i;try{let b=await e.serializeWorkflow({definition:n.draftDef,workflowId:n.draftDef.id||"custom-flow",scope:n.draftScope});return H!==i?!1:(n.draftYaml=b.yamlContent||n.draftYaml,n.yamlDirtyFromDef=!1,n.preview=b.preview||null,n.diagnostics=b.diagnostics||[],n.hasCommandVerify=!!b.hasCommandVerify,n.sessionLocalCompatible=!!b.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasOnly(),!0)}catch(b){return H!==i||(n.diagnostics=[{code:"SERIALIZE_ERROR",message:b.message}],s?.updateDiagnosticsUi()),!1}};return E?await k():(r=window.setTimeout(()=>{k()},220),!0)},c=async()=>{let E=++i;try{let k=await e.parseWorkflow({yamlContent:n.draftYaml,workflowId:n.draftDef?.id||void 0,scope:n.draftScope});return E!==i?!1:(k.definition&&(n.draftDef=k.definition),n.draftHasComments=!!k.hasComments,n.preview=k.preview||null,n.diagnostics=k.diagnostics||[],n.hasCommandVerify=!!k.hasCommandVerify,n.sessionLocalCompatible=!!k.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasAndInspector(),k.valid)}catch(k){return n.diagnostics=[{code:"PARSE_ERROR",message:k.message}],s?.updateDiagnosticsUi(),!1}},m=async(E,k,H={})=>{if(!n.draftDef)return!1;if(n.loadedReadOnly)return A("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(n.draftHasComments&&!n.visualCommentWarned&&!H.skipCommentPrompt){if(!await Fe(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;n.visualCommentWarned=!0}return v(),E(n.draftDef),H.nextSelection&&(n.selectedStepIds=H.nextSelection),H.nextDangling&&(n.danglingByStep=H.nextDangling),n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1),!0},f=E=>{if(!n.draftDef||n.loadedReadOnly)return;let k=E==="undo"?n.undoStack:n.redoStack,H=E==="undo"?n.redoStack:n.undoStack,b=k.pop();b&&(H.push({def:In(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:In(n.danglingByStep)}),n.draftDef=b.def,n.selectedStepIds=b.selectedStepIds,n.danglingByStep=b.danglingByStep,n.selectedEdge=null,n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),u(!1))},g=async()=>{if(!n.skillsLoaded){n.skillsLoaded=!0;try{let[E,k]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);E?.skills&&(n.skills=E.skills),k&&(n.schema=k),o()&&s?.renderInspectorOnly()}catch{}}},R=async(E,k=!1)=>{if(!(!k&&n.isDirty&&!await Fe("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){l();try{let H=await e.getWorkflow(E);n.selectedRef=H.canonicalRef,n.loadedLayer=H.layer,n.loadedReadOnly=!!H.isReadOnly,n.loadedSourceSha256=H.sourceSha256||"",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftYaml=H.yamlContent||"",n.draftDef=H.definition?In(H.definition):null,n.draftHasComments=!!H.hasComments,n.visualCommentWarned=!1,n.draftScope=H.layer==="Repo"&&n.hasRepoLibrary?"repo":"global",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.trustCommandVerify=!1,n.preview=H.preview||null,n.diagnostics=H.diagnostics||[],n.hasCommandVerify=!!H.hasCommandVerify,n.sessionLocalCompatible=typeof H.sessionLocalCompatible=="boolean"?H.sessionLocalCompatible:!!(H.valid&&!H.hasCommandVerify),n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.libraryDrawerOpen=!1,n.narrowSheetOpen=!1,n.draftDef||(n.activePane="yaml"),t.onSelectedRefChange?.(n.selectedRef),o()&&s?.renderAllPanes(!0)}catch(H){A(`加载工作流失败：${H.message}`)}}},F=async E=>{try{let k=await e.listWorkflows({includeShadowed:!0});if(n.workflows=k.workflows||[],n.hasRepoLibrary=!!k.hasRepoLibrary,!n.hasRepoLibrary&&n.draftScope==="repo"&&(n.draftScope="global"),n.selectedRef&&!n.isNewDraft){let b=n.workflows.find(N=>N.canonicalRef===n.selectedRef);b&&n.loadedSourceSha256&&b.sourceSha256&&b.sourceSha256!==n.loadedSourceSha256&&b.sourceSha256!==n.diskConflictIgnoredSha&&(n.diskConflictSha=b.sourceSha256)}o()&&(s?.renderSidebarList(),s?.renderDiskConflictBanner());let H=E||(n.draftDef?null:n.selectedRef||n.workflows[0]?.canonicalRef||null);H&&H!==n.selectedRef?await R(H,!0):H&&!n.draftDef&&await R(H,!0)}catch(k){o()&&s?.setCatalogError(k.message)}},T=async E=>{if(n.isDirty&&!await Fe("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;l();let k=Rl(E);n.selectedRef=null,n.loadedLayer=n.hasRepoLibrary?"Repo":"Global",n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftDef=k,n.draftScope=n.hasRepoLibrary?"repo":"global",n.draftHasComments=!1,n.visualCommentWarned=!1,n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.trustCommandVerify=!1,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.activePane="canvas",n.graphViewMode="author",n.libraryDrawerOpen=!1,t.onSelectedRefChange?.(null),o()&&s?.renderAllPanes(!0),await u(!0)},P=async()=>{if(!n.draftDef)return!1;l();let E=(n.draftDef.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),k=E.endsWith("-custom")?`${E}-2`:`${E}-custom`;return n.draftDef=In(n.draftDef),n.draftDef.id=k,n.draftDef.name=`${n.draftDef.name||E} (自定义副本)`,n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.graphViewMode="author",n.undoStack=[],n.redoStack=[],t.onSelectedRefChange?.(null),o()&&s?.renderAllPanes(!1),await u(!0),A(`已派生自定义副本 ${k}，可自由编辑并保存`),!0};return{state:n,bindDom(E){s=E},cancelPendingSync:l,syncFromDefinition:u,syncFromYaml:c,mutateDefinition:m,applyUndoRedo:f,loadSkillsAndSchema:g,loadCatalog:F,loadWorkflowByRef:R,startNewWorkflow:T,forkCurrentToCustom:P,handleCopySelection:()=>{if(!n.draftDef||n.selectedStepIds.length===0){A("请先在画布中选中至少 1 个节点");return}let E=ia(n.draftDef,n.selectedStepIds,n.selectedRef||n.draftDef.id||"draft");E&&(Si(E),A(`已复制 ${E.steps.length} 个节点（可跨工作流粘贴）`),s?.renderClipboardTray())},handleSmartPaste:async(E=!1)=>{let k=Kn();if(!k){A("剪贴板为空，请先在任意工作流中复制节点");return}if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe(`当前打开的是只读内置模板 (${n.selectedRef||n.draftDef.id})。
是否一键派生自定义副本并将剪贴板中的 ${k.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await P()}let H=E&&n.selectedStepIds.length===1?n.selectedStepIds[0]:null,b=Ti(n.draftDef,k,{anchorStepId:H}),N={...n.danglingByStep};for(let[p,w]of Object.entries(b.danglingByStep))N[p]=[...N[p]||[],...w];await m(p=>{p.entry=b.nextDef.entry,p.inputs=b.nextDef.inputs,p.steps=b.nextDef.steps},"智能粘贴节点",{nextSelection:b.pastedStepIds,nextDangling:N})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes(b.pastedStepIds)),A(b.summary))},handleDeleteSelection:async()=>{if(!n.draftDef||n.loadedReadOnly)return;if(n.selectedEdge){let k=n.selectedEdge;await m(H=>{let b=H.steps.find(N=>N.id===k.from);b&&(k.kind==="next"&&b.next===k.to?b.next=void 0:k.kind==="onApprove"&&b.onApprove===k.to?b.onApprove=void 0:k.kind==="onReject"&&b.onReject===k.to?b.onReject=void 0:k.kind==="onPass"&&b.onPass===k.to?b.onPass=void 0:k.kind==="onFail"&&b.onFail===k.to?b.onFail=void 0:k.kind==="onMergeFail"&&b.onMergeFail===k.to?b.onMergeFail=void 0:k.kind==="decisionBranch"&&b.branches?b.branches=b.branches.filter(N=>!(N.target===k.to&&(!k.branchName||N.name===k.branchName))):k.kind==="subflowExit"&&b.exits&&k.exitName&&delete b.exits[k.exitName])},"删除连线"),n.selectedEdge=null;return}if(n.selectedStepIds.length===0)return;let E=new Set(n.selectedStepIds);await m(k=>{k.steps=k.steps.filter(H=>!E.has(H.id));for(let H of k.steps)if(H.next&&E.has(H.next)&&(H.next=void 0),H.onApprove&&E.has(H.onApprove)&&(H.onApprove=void 0),H.onReject&&E.has(H.onReject)&&(H.onReject=void 0),H.onPass&&E.has(H.onPass)&&(H.onPass=void 0),H.onFail&&E.has(H.onFail)&&(H.onFail=void 0),H.onMergeFail&&E.has(H.onMergeFail)&&(H.onMergeFail=void 0),H.onMaxIterations&&E.has(H.onMaxIterations)&&(H.onMaxIterations=void 0),H.branches&&(H.branches=H.branches.map(b=>E.has(b.target)?{...b,target:""}:b)),H.exits)for(let b of Object.keys(H.exits))E.has(H.exits[b])&&delete H.exits[b];E.has(k.entry)&&(k.entry=k.steps[0]?.id||""),k.budgets?.onBudgetExceeded&&E.has(k.budgets.onBudgetExceeded)&&(k.budgets={...k.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let k of E)delete n.danglingByStep[k]},handleAddStep:async E=>{if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await P()}let k=new Set(n.draftDef.steps.map(U=>U.id)),H=1,b=`${E}_${H}`;for(;k.has(b);)H++,b=`${E}_${H}`;let d={id:b,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[E]||E,kind:E};E==="agent"?(d.workspace="isolated",d.session="fresh",d.prompt="请完成本步骤任务并汇报结果。"):E==="parallel"?(d.joinMode="all",d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):E==="verify"?(d.mode="test_queue",d.verifyPreset="default"):E==="publish"?d.mode="push_branch":E==="deliver"?d.mode="auto":E==="decision"?d.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:E==="subflow"&&(d.uses=n.workflows.find(U=>U.kind==="Subflow")?.canonicalRef||"",d.exits={done:""});let p=n.selectedStepIds.length===1?n.selectedStepIds[0]:null;await m(U=>{if(U.steps.push(d),U.entry||(U.entry=b),p){let V=U.steps.find(y=>y.id===p);if(V){let y=$t(V.kind);(y==="agent"||y==="parallel")&&!V.next?V.next=b:y==="approval"&&!V.onApprove?V.onApprove=b:(y==="verify"||y==="publish")&&!V.onPass&&(V.onPass=b)}}},`添加节点 ${b}`,{nextSelection:[b]})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes([b])))},handleSaveAsSubflow:async()=>{if(!n.draftDef||n.selectedStepIds.length===0)return;let E=`${(n.draftDef.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,k=Mi(n.draftDef,n.selectedStepIds,E,`${n.draftDef.name||"子流程"} · 提取`);k&&(n.isDirty&&!await Fe("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftDef=k,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",l(),n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.selectedStepIds=[],n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.activePane="canvas",n.graphViewMode="author",t.onSelectedRefChange?.(null),s?.renderAllPanes(!0),await u(!0),A(`已从选中节点提取子流程 ${k.id}，请确认 exits 后保存`)))},handleSaveWorkflow:async(E=!1)=>{if(n.activePane==="yaml")await c();else if(n.draftDef&&(await s?.flushFocusedInspectorInput(),(n.yamlDirtyFromDef||!n.draftYaml.trim())&&!await u(!0))){A("工作流 YAML 序列化失败，请检查属性配置后重试");return}let k=(n.draftDef?.id||"").trim();if(!k){A("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(n.draftScope==="repo"&&!n.hasRepoLibrary){A("当前无活跃仓库，请保存至全局库 (Global)"),n.draftScope="global";return}if(n.hasCommandVerify&&e.mode==="mcp"){A("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(n.hasCommandVerify&&!n.trustCommandVerify){A("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let H=!E&&!n.isNewDraft&&n.selectedRef===`${n.draftScope}:${k}`&&n.loadedSourceSha256?n.loadedSourceSha256:void 0;try{let b=await e.saveWorkflow({workflowId:k,yamlContent:n.draftYaml,scope:n.draftScope,trustCommandVerify:e.mode==="web"&&n.hasCommandVerify&&n.trustCommandVerify,expectedSourceSha256:H});Wt(),n.loadedSourceSha256=b.sourceSha256||"",n.selectedRef=b.canonicalRef,n.loadedLayer=b.layer,n.loadedReadOnly=!1,n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.diskConflictSha=null,n.diskConflictIgnoredSha=null,A(`已保存工作流：${b.canonicalRef}`),t.onSelectedRefChange?.(n.selectedRef),await F(b.canonicalRef),await t.onLibraryChanged?.(),s?.renderToolbarState(),s?.renderDiskConflictBanner()}catch(b){let N=b;N.status===409||N.code==="WORKFLOW_CONFLICT"||N.message.includes("WORKFLOW_CONFLICT")?(n.diskConflictSha=N.actualSourceSha256||"updated",s?.renderDiskConflictBanner(),A("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):A(`保存失败：${N.message}`)}},handleDeleteWorkflow:async()=>{if(!n.selectedRef||n.loadedReadOnly||n.isNewDraft)return;let E=n.loadedLayer==="Repo"?"repo":"global";if(await Fe(`确定删除工作流 ${n.selectedRef} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){l();try{await e.deleteWorkflow(n.selectedRef,E),Wt(),A(`已删除工作流：${n.selectedRef}`),n.selectedRef=null,n.draftDef=null,n.isDirty=!1,n.yamlDirtyFromDef=!1,await F(),await t.onLibraryChanged?.()}catch(H){A(`删除失败：${H.message}`)}}},handleConnectPort:(E,k,H)=>{!n.draftDef||n.loadedReadOnly||n.graphViewMode==="flattened"||(m(b=>{let N=b.steps.find(d=>d.id===E);if(N){if(k==="next")N.next=H;else if(k==="onApprove")N.onApprove=H;else if(k==="onReject")N.onReject=H;else if(k==="onPass")N.onPass=H;else if(k==="onFail")N.onFail=H;else if(k==="onMergeFail")N.onMergeFail=H;else if(k==="decisionBranch"){N.branches=[...N.branches||[]];let d=N.branches.find(p=>!p.target);d?d.target=H:N.branches.push({name:`to_${H}`,target:H,role:"pass"})}else if(k==="subflowExit"){let d={...N.exits||{}},p=Object.entries(d).find(([,U])=>!U||!String(U).trim()),w=p?p[0]:"done";d[w]=H,N.exits=d}}},`连接 ${E} → ${H}`),n.danglingByStep[E]&&(n.danglingByStep[E]=n.danglingByStep[E].filter(b=>b.edgeKind!==k),n.danglingByStep[E].length===0&&delete n.danglingByStep[E]))},handleResolveDangling:(E,k,H)=>{m(b=>{let N=b.steps.find(d=>d.id===E);if(N)if(k.edgeKind==="next")N.next=H;else if(k.edgeKind==="onApprove")N.onApprove=H;else if(k.edgeKind==="onReject")N.onReject=H;else if(k.edgeKind==="onPass")N.onPass=H;else if(k.edgeKind==="onFail")N.onFail=H;else if(k.edgeKind==="onMergeFail")N.onMergeFail=H;else if(k.edgeKind==="onMaxIterations")N.onMaxIterations=H;else if(k.edgeKind==="decisionBranch"&&N.branches){let d=N.branches.find(p=>p.name===k.branchName);d&&(d.target=H)}else k.edgeKind==="subflowExit"&&k.exitName&&(N.exits={...N.exits||{},[k.exitName]:H})},"重连悬空边"),n.danglingByStep[E]=(n.danglingByStep[E]||[]).filter(b=>b!==k),n.danglingByStep[E].length===0&&delete n.danglingByStep[E]},handleDismissDangling:(E,k)=>{n.danglingByStep[E]=(n.danglingByStep[E]||[]).filter((H,b)=>b!==k),n.danglingByStep[E].length===0&&delete n.danglingByStep[E],s?.renderCanvasAndInspector()},updateBoardState:E=>{if(n.boardState=E,!o())return;let k=la(E);k!==n.lastBoardInspectorSig&&(n.lastBoardInspectorSig=k,!s?.isInspectorFocused()&&s?.renderInspectorOnly())},resetForRepositoryChange:()=>{l(),n.skillsLoaded=!1,n.skills=[],n.schema=null,n.lastBoardInspectorSig="",n.loadedLayer==="Repo"&&(n.selectedRef=null,n.draftDef=null,n.draftYaml="",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={}),o()&&(g(),F())}}}function Di(e,t={}){let n=Ri(e,t),s=Ai(n,e,t);return n.bindDom(s),{async mount(r,i,o){s.unmount(),n.state.boardState=i,n.state.lastBoardInspectorSig=la(i),s.mount(r),n.loadSkillsAndSchema(),n.state.draftDef&&(!o||o===n.state.selectedRef)?(s.renderAllPanes(!1),n.loadCatalog()):await n.loadCatalog(o||n.state.selectedRef)},unmount:s.unmount,updateBoardState(r){n.updateBoardState(r)},async openRef(r){r&&r!==n.state.selectedRef&&await n.loadWorkflowByRef(r)},async refreshCatalogOnly(){s.isMounted()&&await n.loadCatalog()},resetForRepositoryChange(){n.resetForRepositoryChange()},getSelectedRef(){return n.state.selectedRef},hasUnsavedDraft(){return n.state.isDirty}}}function Hi(e){Lo();let t=null,n=null,s=null,r=null,i=Is(),o=i.view||"board",l=i.ref||null,v=!1,u=!1,c=new Set,m=new Set,f=null,g=!0,R="24h",F=new Map,T=0,P=!1,L="",$="normal",D="",I={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},B=document.getElementById("mainContent"),C=document.getElementById("batchActionBar"),h=document.getElementById("refreshBtn"),W=document.getElementById("createBtn"),O=document.getElementById("archiveBoxBtn"),K=document.getElementById("sessionLocalBtn"),Q=document.getElementById("sessionLocalBadge"),S=document.getElementById("delegatedBtn"),E=document.getElementById("delegatedBadge"),k=document.getElementById("brickDraftBtn"),H=document.getElementById("brickDraftBadge");zo();let b=Io({onLocateTask:q=>{o!=="board"&&(o="board",gn("board"),He()),Xs(B,q)||de.refreshAll(!0,!0).then(()=>{Xs(B,q)})},onOpenTaskDetail:q=>{$e(q,!1)},onRollbackCheckpoint:q=>{Rs(q),$e(q,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),de.refreshAll(!0,!1)}}),N=()=>{p(),Hs(),Wt(),X.reset(),se.reset(),oe.resetCaches(),pe.resetCaches(),z.resetCaches(),u=!1,c.clear(),m.clear(),f=null,F.clear(),I.selectedTagId=null,I.search="",re.resetFilterInputs(),n=null,s=null,de.resetSignatures(),J.resetForRepositoryChange()},d=Uo(e,{onRepositoryChanged:async()=>{N(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)}}),p=()=>{r=null,Ds(),Te("detailDrawer")};We({id:"detailDrawer",onClose:p,hasUnsavedChanges:Ws,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),We({id:"attachModal",onClose:()=>Te("attachModal"),hasUnsavedChanges:()=>{let q=document.getElementById("attachModal");if(!q||q.classList.contains("hidden"))return!1;let ne=document.getElementById("inAttachSessionId").value.trim(),ve=document.getElementById("inAttachTitle").value.trim(),ge=document.getElementById("inAttachDesc").value.trim();return!!(ne||ve||ge)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),We({id:"perfPlanModal",onClose:()=>Te("perfPlanModal")}),We({id:"fastForwardModal",onClose:()=>Te("fastForwardModal")});let w=()=>{d.open(t,"user")},U=si(e,async()=>{await de.refreshAll(!1,!0)},w),V=Ba(e,async q=>{q&&(m.clear(),f=null),await de.refreshAll(!1,!0)},w),y=ni(e,async()=>{await de.refreshAll(!1,!0)}),M=Go(e,async()=>{await de.refreshAll(!1,!0)},w),x=yo(e),_=Ko(e),X=ai(e,(q,ne)=>{Xe(t)&&U.openCreate(t,null,{title:q,description:ne})}),se=$o(e),j=Yo(e,{onOpenUpdateFeedSettings:()=>{d.open(t,"user")},onReconnectingChange:(q,ne)=>{P=q,L=ne||"新版服务正在重启，预计 2~10 秒自动重连...";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);re.renderSystemAlertBar(ve)},onStatusLoaded:q=>{let ne=document.getElementById("menuUpdateMeta");if(ne){let ve=st(q.currentVersion);ne.textContent=q.lastCheck?.hasUpdate?`${ve} · 有新版`:ve}},onUpdateCompleted:async()=>{await de.refreshAll(!1,!0)}}),te=Zo(e,{onLifecycleModeChange:(q,ne)=>{$=q,D=ne||"";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);re.renderSystemAlertBar(ve)},onRestartCompleted:async()=>{await de.refreshAll(!1,!0)}}),Y=Jo(e,async()=>{await de.refreshAll(!1,!0)},q=>{$e(q,!1)},w),oe=Qo(e,{onCountsChanged:(q,ne)=>{let ve=document.getElementById("menuSessionLocalMeta");ve&&(ve.textContent=ne>0?`⚠ ${ne} 待审`:q>0?`${q} 运行`:""),ne>0?(Q.textContent=String(ne),Q.classList.remove("hidden"),K.classList.add("btn-warn")):q>0?(Q.textContent=String(q),Q.classList.remove("hidden"),K.classList.remove("btn-warn")):(Q.classList.add("hidden"),K.classList.remove("btn-warn"))},onOpenLibrary:q=>{ae(q)}}),pe=Ra(e,{onPendingCountChanged:q=>{let ne=document.getElementById("menuBrickDraftMeta");ne&&(ne.textContent=q>0?`⚠ ${q} 待审`:""),q>0?(H.textContent=String(q),H.classList.remove("hidden"),k.classList.add("btn-warn")):(H.classList.add("hidden"),k.classList.remove("btn-warn"))},onOpenWorkflowStudio:q=>{ae(q)},onOpenTaskDetail:q=>{$e(q,!1)},onLibraryChanged:async()=>{await de.refreshAll(!0,!1)}}),z=qa(e,{onCountsChanged:q=>{let ne=document.getElementById("menuDelegationsMeta");ne&&(ne.textContent=q>0?`${q} 活跃`:""),q>0?(E.textContent=String(q),E.classList.remove("hidden")):E.classList.add("hidden")},onOpenWorkflowStudio:q=>{ae(q)}}),J=Di(e,{onLibraryChanged:async()=>{await de.refreshAll(!1,!0)},onStartSessionLocal:q=>{oe.open(q)},onSelectedRefChange:q=>{o==="workflows"&&gn("workflows",q)},onOpenUserTierConfig:w});function ae(q){q&&(l=q),o!=="workflows"?(o="workflows",gn("workflows",q||J.getSelectedRef()),He()):q&&(gn("workflows",q),J.openRef(q))}let G={onSelectTask:q=>{$e(q,!1)},onUpdateRuntime:async(q,ne,ve,ge,Le,je)=>{try{await e.updateRuntime(q,ne,ve,ge,Le,je),Le&&A("已手动解除合并独占锁"),je!==void 0&&A(je?"已暂停合并与测试队列":"已恢复合并与测试队列"),await de.refreshAll(!1,!0)}catch(at){A(`更新运行配置失败：${at.message}`)}},onProbeAntigravity:async()=>{try{let q=await e.probeAntigravity();return A(q.message||(q.connected?"Antigravity 连接正常":"Antigravity 未连接")),await de.refreshAll(!1,!0),q}catch(q){return A(`检测 Antigravity 连接失败：${q.message}`),null}},onConnectAntigravity:async q=>{try{let ne=await e.connectAntigravity(q);return A(ne.message||(ne.connected?"Antigravity 已连接":"Antigravity 连接失败")),ne.connected&&await de.refreshAll(!1,!0),ne}catch(ne){return A(`连接 Antigravity 失败：${ne.message}`),null}},onProbeAdapter:async q=>{try{let ne=await e.probeAdapter(q),ve=ne.connected?`${q} 连接正常`:`${q} 未连接`,ge=typeof ne.syncedModelCount=="number"&&ne.syncedModelCount>0?`（已同步 ${ne.syncedModelCount} 个模型）`:"";return A(`${ne.message||ve}${ge}`),await de.refreshAll(!1,!0),ne}catch(ne){return A(`检测 ${q} 连接失败：${ne.message}`),null}},onRefreshAdapterModels:async q=>{try{let ne=await e.refreshAdapterModels(q),ve=ne.models?.length??0;return A(`已刷新 ${ne.adapterName||q} 模型列表（共 ${ve} 个模型）`),await de.refreshAll(!1,!0),ne}catch(ne){return A(`刷新 ${q} 模型失败：${ne.message}`),null}},onApplyPerformancePreset:async q=>{try{let ne=await e.applyPerformancePreset(q,!1);A(ne.record.succeeded?`已应用性能预设「${ne.record.presetName}」：${ne.record.summary}`:`预设「${ne.record.presetName}」部分失败：${ne.record.errorMessage||ne.record.summary}`),await de.refreshAll(!1,!0),ee.syncStatus(!0)}catch(ne){A(`应用性能预设失败：${ne.message}`)}},onOpenPerformancePlanModal:()=>{re.closeAllPopovers(),we()},onOpenTestProfilerModal:()=>{re.closeAllPopovers(),Xe(t)&&X.open(t)},onShowToast:q=>{A(q)}},ie={onSwitchRepo:async q=>{try{let ne=await e.switchRepository(q);A(`已切换仓库：${ne.repository.name}`),N(),await de.refreshAll(!1,!0)}catch(ne){A(`切换仓库失败：${ne.message}`)}},onOpenManager:q=>{d.open(t,q)}},ee=Vo(e,{getBoardState:()=>t,onRefreshAll:(q,ne)=>de.refreshAll(q,ne),onToggleDispatchPaused:q=>G.onUpdateRuntime(q)}),re=jo({getBoardState:()=>t,getActiveView:()=>o,filterState:I,popoverCallbacks:G,repoSwitcherCallbacks:ie,isUpdateReconnecting:()=>P,getUpdateReconnectMessage:()=>L,getSystemLifecycleMode:()=>$,getSystemLifecycleMessage:()=>D,onRenderHibernateControlsAndBanner:()=>ee.renderControlsAndBanner(),onRenderBatchActionBar:()=>{xa({batchActionBarEl:C,transport:e,getBoardState:()=>t,getActiveView:()=>o,selectedTaskIds:m,clearLastSelectedTaskId:()=>{f=null},getSelectedTaskId:()=>r,onCloseDetailDrawer:p,onOpenBatchEdit:(q,ne)=>V.open(q,ne),onRenderMainView:He,onRefreshAll:(q,ne)=>de.refreshAll(q,ne)})},onRenderFollowAgentPopover:()=>b.renderPopover(),onOpenUpdateModal:()=>j.open(),onOpenSystemModal:()=>te.open(),onReconnectSystem:()=>te.reconnect(),onOpenScheduleModal:q=>Y.open(q),onOpenDetail:q=>{$e(q,!1)},onOpenRepoManager:(q,ne)=>d.open(q,ne),onTimelineThemeChanged:()=>{o==="timeline"&&t&&n&&Xe(t)&&He()},onRefreshAll:(q,ne)=>de.refreshAll(q,ne)}),de=Sa(e,{getBoardState:()=>t,setBoardState:q=>{t=q},getTimelineReport:()=>n,setTimelineReport:q=>{n=q},setLedgerReport:q=>{s=q},getActiveView:()=>o,getFilterState:()=>I,getArchivedSectionExpanded:()=>u,getTimelineIncludeArchived:()=>g,getTimelineRangePreset:()=>R,getSelectedTaskId:()=>r,isWorkflowStudioMounted:()=>v,isUpdateReconnecting:()=>P,getSystemLifecycleMode:()=>$,isHibernateTrackingActive:()=>ee.isTrackingActive(),onFollowAgentRepoMeta:q=>b.setRepoMeta(q),liveEventCallbacks:{onConnectionState:q=>b.setConnectionState(q),onConnectedMeta:q=>{typeof q.latestSeq=="number"&&b.setRepoMeta({latestSeq:q.latestSeq})},onActivity:q=>b.handleActivity(q),onResyncRequired:q=>b.handleResyncRequired(q)},onRenderMainView:()=>He(),onRenderHeaderAndPopovers:()=>re.renderHeaderAndPopovers(),onSyncHibernateStatus:q=>{ee.syncStatus(q)},onOpenDetailSilent:q=>$e(q,!0),onRefreshWorkflowCatalog:()=>{J.refreshCatalogOnly()},onRefreshSessionLocalIfOpen:()=>{oe.refreshIfOpen(),z.refreshIfOpen(),pe.refreshIfOpen()},onRenderErrorState:(q,ne)=>Ie(q,ne),onInitialConnected:()=>{j.loadInitialStatus(),ee.syncStatus(!0)}}),ke={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async q=>{let ne=await e.setPerformancePlanEnabled(q);return await de.refreshAll(!0,!0),ne},onSavePreset:async q=>{let ne=await e.savePerformancePreset(q);return await de.refreshAll(!0,!0),ne.snapshot},onDeletePreset:async q=>{let ne=await e.deletePerformancePreset(q);return await de.refreshAll(!0,!0),ne},onApplyPreset:async(q,ne)=>{let ve=await e.applyPerformancePreset(q,ne);return await de.refreshAll(!0,!0),ee.syncStatus(!0),ve},onSaveRule:async q=>{let ne=await e.savePerformanceRule(q);return await de.refreshAll(!0,!0),ne.snapshot},onDeleteRule:async q=>{let ne=await e.deletePerformanceRule(q);return await de.refreshAll(!0,!0),ne},onToggleRule:async(q,ne)=>{let ve=await e.togglePerformanceRule(q,ne);return await de.refreshAll(!0,!0),ve.snapshot},onApplyTemplate:async q=>{let ne=await e.applyPerformanceTemplate(q);return await de.refreshAll(!0,!0),ne},onConfirm:(q,ne,ve="确定",ge=!1)=>Fe(ne,q,ve,ge),onShowToast:q=>A(q)};async function we(){Re("perfPlanModal");try{t?.performancePlan&&ut(t.performancePlan,ke);let q=await e.getPerformancePlans();ut(q,ke)}catch(q){A(`加载性能计划失败：${q.message}`)}}function he(){if(!t||!t.snapshot){A("请先添加或选择一个 Git 仓库");return}let q=document.getElementById("fastForwardTargetHint");q&&(q.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Re("fastForwardModal")}async function xe(){try{if(!Xe(t)){A("请先添加或选择一个 Git 仓库");return}o!=="board"&&(o="board"),u?He():(u=!0,await de.refreshAll(!1,!0)),window.requestAnimationFrame(()=>{ci(B,"archived")})}catch(q){A(`跳转归档区失败：${q.message}`)}}function Ie(q,ne){if(t){A(`${q}：${ne}`);return}Mn(B),B.className="tree-page",B.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(q)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(ne)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let ve=document.getElementById("retryBootBtn");ve&&(ve.onclick=()=>{de.refreshAll(!1,!0)})}function He(){if(t){if(re.renderHeaderAndPopovers(),o==="workflows"){C.classList.add("hidden"),Mn(B);let q=l;l=null,v?(J.updateBoardState(t),q&&J.openRef(q)):(v=!0,J.mount(B,t,q)),rn();return}if(v&&(J.unmount(),v=!1),!Xe(t)){C.classList.add("hidden"),Mn(B),qo(B,t,e,{onRepositoryChanged:async()=>{N(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)},onOpenWorkflowLibrary:()=>{ae()},onOpenSessionLocal:()=>{oe.open()}});return}o==="board"?ui(B,t,{archivedSectionExpanded:u,collapsedTaskIds:c,selectedTaskIds:m},{onSelectTask:q=>{$e(q,!1)},onToggleTaskSelection:(q,ne,ve,ge)=>{if(ve&&f!==null&&ge.length>0){let Le=ge.indexOf(f),je=ge.indexOf(q);if(Le>=0&&je>=0){let at=Math.min(Le,je),en=Math.max(Le,je);for(let pt=at;pt<=en;pt++)ne?m.add(ge[pt]):m.delete(ge[pt])}else ne?m.add(q):m.delete(q)}else ne?m.add(q):m.delete(q);f=q,He()},onToggleSectionSelection:(q,ne)=>{for(let ve of q)ne?m.add(ve):m.delete(ve);He()},onOpenTaskFolder:q=>{(async()=>{try{let ne=await e.openTaskStorageFolder(q);A(ne.message||`已打开工单 #${q} 文件空间`)}catch(ne){A(`打开文件空间失败：${ne.message}`)}})()},onForceWake:q=>{(async()=>{try{await e.forceWake(q,"用户从看板卡片点击强制唤醒"),A(`工单 #${q} 已强制唤醒`),await de.refreshAll(!1,!0)}catch(ne){A(`强制唤醒失败：${ne.message}`)}})()},onApprovePlan:q=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ve=>ve.id===q);try{await e.approvePlan(q,!0,{expectedRevision:ne?.revision,expectedPlanSha256:ne?.currentPlanSha256??void 0}),A(`工单 #${q} 已批准并开工`),await de.refreshAll(!1,!0)}catch(ve){await ht(ve,{actionLabel:`批准工单 #${q} 方案`,onRefresh:()=>de.refreshAll(!1,!0)})||A(`批准失败：${ve.message}`)}})()},onCompleteManualTask:q=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ge=>ge.id===q);if(await Fe(`确认人工参与工单 #${q}${ne?`《${ne.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(q,"人工确认完成"),A(`人工参与工单 #${q} 已确认完成`),await de.refreshAll(!1,!0)}catch(ge){A(`标记完成失败：${ge.message}`)}})()},onRetryTask:q=>{(async()=>{try{await e.retryTask(q),A(`工单 #${q} 已重新激活`),await de.refreshAll(!1,!0)}catch(ne){A(`重新激活失败：${ne.message}`)}})()},onStartTaskNow:q=>{(async()=>{try{await e.startTaskNow(q),A(`工单 #${q} 已手动开始执行`),await de.refreshAll(!1,!0)}catch(ne){A(`手动开始执行失败：${ne.message}`)}})()},onArchiveTask:(q,ne)=>{(async()=>{try{let ve=await e.archiveTask(q,ne);A(ve.message||(ne?`工单 #${q} 已归档`:`工单 #${q} 已取消归档`)),ne&&r===q&&p(),await de.refreshAll(!1,!0)}catch(ve){A(`归档操作失败：${ve.message}`)}})()},onBulkArchiveDone:q=>{q.length&&(async()=>{A(`正在归档 ${q.length} 条已完成工单...`);try{let ne=await e.archiveTasksBatch(q,!0);r!==null&&q.includes(r)&&p(),A(ne.message||`已归档 ${ne.archivedTaskCount??q.length} 条已完成工单`),await de.refreshAll(!1,!0)}catch(ne){A(`批量归档失败：${ne.message}`)}})()},onToggleTreeNode:q=>{c.has(q)?c.delete(q):c.add(q),He()},onSetTreeCollapsedAll:(q,ne)=>{for(let ve of q)ne?c.add(ve):c.delete(ve);He()},onToggleArchivedSection:()=>{u=!u,de.refreshAll(!1,!0)}}):(Mn(B),n?gi(B,n,t.snapshot.tags||[],{onSelectTask:q=>{$e(q,!1)},includeArchived:g,onToggleIncludeArchived:()=>{g=!g,de.refreshAll(!1,!0)},rangePreset:I.timePreset!=="all"?I.timePreset==="custom"?"custom":I.timePreset:R,onChangeRangePreset:q=>{R=q,I.timePreset!=="all"&&(I.timePreset="all",re.hideCustomTimeWrap()),de.refreshAll(!1,!0)},ledgerReport:s}):(B.className="tree-page",B.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),rn(),U.refresh(t),V.refresh(t),y.refresh(t),M.refresh(t),Y.refresh(t)}}function Ke(q,ne){if(F.delete(q),F.set(q,ne),F.size>40){let ve=F.keys().next().value;ve!==void 0&&F.delete(ve)}}function Pe(q){let ne=t?.snapshot;if(!ne)return null;let ve=ne.tasks||[],ge=ve.find(Be=>Be.id===q);if(!ge)return null;let Le=new Map(ve.map(Be=>[Be.id,Be])),je=new Map((ne.tags||[]).map(Be=>[Be.id,Be])),at=ge.parentTaskId?Le.get(ge.parentTaskId)??null:null,en=ve.filter(Be=>Be.parentTaskId===q),pt=ve.filter(Be=>(Be.dependencyIds||[]).includes(q)),Gn=(ge.dependencyIds||[]).map(Be=>Le.get(Be)).filter(Be=>!!Be).map(Be=>({taskId:Be.id,title:Be.title,status:Be.status,mergedCommitHash:Be.mergedCommitHash??null})),ye=(ge.tagIds||[]).map(Be=>je.get(Be)).filter(Be=>!!Be),me=t?.testQueue,Me=[...me?.running||[],...me?.queued||[],...me?.recentCompleted||[]].find(Be=>Be.taskId===q)??null;return{detail:{task:ge,parentTask:at,subtasks:en,subtaskProgress:ne.subtaskProgressByTaskId?.[String(q)]??null,tags:ye,prerequisites:Gn,dependents:pt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:ne.unreadMessageCounts?.[String(q)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(q),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(q),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(q),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(q),isStaleSession:(ne.staleSessionTaskIds||[]).includes(q),sessionActivity:ne.sessionActivities?.[String(q)]??null,latestTestRun:Me}}function mt(q){if(!q?.detail?.task)throw new Error("工单详情数据不完整");let ne=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),ve=t?.mergeQueue?.active??null,ge=t?.mergeQueue?.queued?.find(Le=>Le.taskId===q.detail.task.id);ho(q,e,{onRefresh:()=>de.refreshAll(!0,!0),onSelectTask:Le=>{$e(Le,!1)},onEditTask:(Le,je)=>{t&&U.openEdit(t,Le,je)},onCreateSubtask:Le=>{t&&U.openCreate(t,Le)},onOpenDocument:Le=>{x.openDocument(Le)},onOpenTaskLogs:Le=>{_.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let je=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;_.openLogFile("test",je)},onCloseDrawer:p},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:ne,activeMerge:ve,mergeQueueEntry:ge,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),rn()}async function $e(q,ne){if(ne){let ge=document.getElementById("detailDrawer");if(!ge||ge.classList.contains("hidden"))return}let ve=++T;if(r=q,!ne){let ge=F.get(q),Le=!1;if(ge)try{mt(ge),Le=!0}catch{F.delete(q)}if(!Le)try{let je=Pe(q);if(je){mt(je);let at=document.getElementById("detailSlotEvents");at&&(at.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ge=await e.getTask(q);if(ve!==T||r!==q)return;if(!ge?.detail?.task)throw new Error("服务端返回的工单详情格式异常");mt(ge),Ke(q,ge)}catch(ge){if(P||$!=="normal")return;!ne&&ve===T&&r===q&&A(`读取详情失败：${ge.message}`)}}h.onclick=()=>{de.refreshAll(!1,!0)},W.onclick=()=>{re.closeAllPopovers(),Xe(t)&&U.openCreate(t,null)},K.onclick=()=>{re.closeAllPopovers(),oe.open()},S.onclick=()=>{re.closeAllPopovers(),z.open()},k.onclick=()=>{re.closeAllPopovers(),pe.open()},O.onclick=()=>{re.closeAllPopovers(),xe()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{re.closeAllPopovers(),ae()},document.getElementById("menuBrickDraftBtn").onclick=()=>{re.closeAllPopovers(),pe.open()},document.getElementById("menuDelegationsBtn").onclick=()=>{re.closeAllPopovers(),z.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{re.closeAllPopovers(),oe.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{re.closeAllPopovers(),d.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{re.closeAllPopovers(),we()},document.getElementById("menuTestProfilerBtn").onclick=()=>{re.closeAllPopovers(),Xe(t)?X.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{re.closeAllPopovers(),se.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{re.closeAllPopovers(),he()},document.getElementById("menuScheduleBtn").onclick=()=>{re.closeAllPopovers(),Xe(t)?Y.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{re.closeAllPopovers(),Xe(t)?y.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{re.closeAllPopovers(),Xe(t)?M.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{re.closeAllPopovers(),_.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{re.closeAllPopovers(),j.open()},document.getElementById("menuSystemBtn").onclick=()=>{re.closeAllPopovers(),te.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(re.closeAllPopovers(),!Xe(t)){A("请先添加或选择一个 Git 仓库");return}Re("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>Te("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>Te("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>Te("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let q=document.getElementById("confirmFastForwardBtn"),ne=document.getElementById("fastForwardCleanUntracked").checked;q.disabled=!0,q.textContent="正在快进...",e.fastForwardMain(ne).then(ve=>(Te("fastForwardModal"),A(ve.message||"本地 main 已快进至远端"),de.refreshAll(!1,!0))).catch(ve=>{A(`快进本地 main 失败：${ve.message}`)}).finally(()=>{q.disabled=!1,q.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Yn("detailDrawer","button")};let Ae=q=>{o!==q&&(o=q,gn(q,q==="workflows"?J.getSelectedRef():null),He(),q==="timeline"&&de.refreshAll(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Ae("board"),document.getElementById("viewTimelineBtn").onclick=()=>Ae("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Ae("workflows"),de.bindHashChange({onOpenWorkflowStudio:q=>ae(q),onSwitchView:q=>Ae(q)}),document.getElementById("attachForm").addEventListener("submit",q=>{q.preventDefault(),(async()=>{try{let ne=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,Te("attachModal"),A(`已绑定现有会话为工单 #${ne.id}`),await de.refreshAll(!1,!0)}catch(ne){A(`绑定失败：${ne.message}`)}})()}),window.addEventListener("keydown",q=>{if(q.key==="Escape"){re.closeAllPopovers(),Pn()===null&&m.size>0&&(m.clear(),f=null,He());return}if(Pn()!==null)return;let ne=q.target?.tagName;ne==="INPUT"||ne==="TEXTAREA"||ne==="SELECT"||q.ctrlKey||q.metaKey||q.altKey||(q.key==="/"?o!=="workflows"&&(q.preventDefault(),re.focusSearch()):q.key==="1"?Ae("board"):q.key==="2"?Ae("timeline"):q.key==="3"&&Ae("workflows"))}),window.addEventListener("error",q=>{Ie("看板脚本运行异常",q.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",q=>{if(P||$!=="normal")return;let ne=q.reason instanceof Error?q.reason.message:String(q.reason??"未知异步错误");Ie("看板异步请求异常",ne)}),de.connectAndStart()}function Wi(e,t,n){let s=new Error(e);if(typeof n=="number"&&(s.status=n),!t)return s;let r=t.details&&typeof t.details=="object"?t.details:void 0;typeof t.code=="string"&&t.code.trim()&&(s.code=t.code.trim()),typeof t.actualSourceSha256=="string"&&t.actualSourceSha256.trim()&&(s.actualSourceSha256=t.actualSourceSha256.trim()),typeof t.taskId=="number"?s.taskId=t.taskId:typeof r?.taskId=="number"&&(s.taskId=r.taskId),typeof t.expectedRevision=="number"?s.expectedRevision=t.expectedRevision:typeof r?.expectedRevision=="number"&&(s.expectedRevision=r.expectedRevision),typeof t.currentRevision=="number"?s.currentRevision=t.currentRevision:typeof r?.currentRevision=="number"&&(s.currentRevision=r.currentRevision),typeof t.lastReason=="string"&&(s.lastReason=t.lastReason),typeof t.retryable=="boolean"?s.retryable=t.retryable:typeof r?.retryable=="boolean"&&(s.retryable=r.retryable),typeof t.checkpointId=="string"?s.checkpointId=t.checkpointId:typeof r?.checkpointId=="string"&&(s.checkpointId=r.checkpointId),typeof t.expectedFingerprint=="string"?s.expectedFingerprint=t.expectedFingerprint:typeof r?.expectedFingerprint=="string"&&(s.expectedFingerprint=r.expectedFingerprint),typeof t.currentFingerprint=="string"?s.currentFingerprint=t.currentFingerprint:typeof r?.currentFingerprint=="string"&&(s.currentFingerprint=r.currentFingerprint);let i=Array.isArray(t.divergedFiles)?t.divergedFiles:Array.isArray(r?.divergedFiles)?r.divergedFiles:void 0;return i&&(s.divergedFiles=i.map(String)),r&&(s.details=r),s}function et(e){let t=new URLSearchParams;for(let[s,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(s,r.join(",")):t.set(s,String(r)));let n=t.toString();return n?`?${n}`:""}var ys="X-AgentBoard-Ui-Token",Et=null,vs=null;function Dl(e){let t=(e||"GET").toUpperCase();return t!=="GET"&&t!=="HEAD"&&t!=="OPTIONS"}async function Hl(){return Et||(vs||(vs=(async()=>{try{let e=await fetch("/api/ui/session",{method:"GET",credentials:"same-origin"}),t=e.headers.get(ys);if(t)return Et=t,Et;if(e.ok){let n=await e.json();if(typeof n.uiToken=="string"&&n.uiToken)return Et=n.uiToken,Et}}catch{}finally{vs=null}return Et})()),vs)}async function ce(e,t={}){Dl(t.method)&&!Et&&await Hl();let n=new Headers(t.headers);n.has("Content-Type")||n.set("Content-Type","application/json"),Et&&!n.has(ys)&&n.set(ys,Et);let s=await fetch(e,{...t,credentials:t.credentials??"same-origin",headers:n}),r=s.headers.get(ys);r&&(Et=r);let i=await s.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw s.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${s.status}）`)}if(!s.ok){let l=typeof o.error=="string"&&o.error||`请求失败（HTTP ${s.status}）`;throw Wi(l,o,s.status)}return o}var bs=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",s=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let r=JSON.parse(s.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>0&&(this.lastEventSeq===null||r.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onConnectedMeta?.(r)}catch{}}),n.addEventListener("board_activity",s=>{if(!this.autoSyncStopped)try{let r=s,i=JSON.parse(r.data||"{}"),o=typeof i.seq=="number"?i.seq:Number(r.lastEventId||0);if(Number.isFinite(o)&&o>0){if(this.lastEventSeq!==null&&o<=this.lastEventSeq)return;this.lastEventSeq=o,i.seq=o}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",s=>{if(!this.autoSyncStopped){try{let r=JSON.parse(s.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>=0&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onResyncRequired?.(r)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ce(`/api/board${et(t)}`)}listArchivedTasks(t){return ce(`/api/tasks/archived${et(t)}`)}getTask(t){return ce(`/api/tasks/${t}`)}createTask(t){return ce("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ce(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ce("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ce("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ce(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ce(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,s){let r={launchNewSession:n};return s?.expectedRevision!==void 0&&(r.expectedRevision=s.expectedRevision),s?.expectedPlanSha256&&(r.expectedPlanSha256=s.expectedPlanSha256),ce(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(r)})}getTaskGovernance(t){return ce(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return ce(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return ce(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return ce(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,s=!1){return ce(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...s?{force:!0}:{}})})}submitForMerge(t,n,s=!1,r){return ce(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:s,...r?.skipTestCheck!==void 0?{skipTestCheck:r.skipTestCheck}:{},...r?.selfReviewSummary!==void 0?{selfReviewSummary:r.selfReviewSummary}:{},...r?.reviewFindings!==void 0?{reviewFindings:r.reviewFindings}:{},...r?.walkthroughDocPath!==void 0?{walkthroughDocPath:r.walkthroughDocPath}:{},...r?.walkthroughContent!==void 0?{walkthroughContent:r.walkthroughContent}:{},...r?.unresolved!==void 0?{unresolved:r.unresolved}:{}})})}completeTask(t,n,s){return ce(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:s?.trim()||void 0})})}launchAssistSession(t,n){return ce(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return ce(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ce(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}startTaskNow(t){return ce(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ce(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return ce(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return ce("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s,r){return ce(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s,...r?{reason:r}:{}})})}listWorkflows(t={}){return ce(`/api/workflows${et(t)}`)}getWorkflow(t){return ce(`/api/workflows/item${et({ref:t})}`)}parseWorkflow(t){return ce("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ce("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ce("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ce("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ce("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ce(`/api/workflows/item${et({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ce(`/api/skills${et(t)}`)}getWorkflowSchema(){return ce("/api/workflows/schema")}getWorkflowAnalytics(t={}){return ce(`/api/workflows/analytics${et({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listBricks(t={}){return ce(`/api/workflows/bricks${et(t)}`)}getBrick(t){return ce(`/api/workflows/bricks/item${et({ref:t})}`)}listDrafts(t={}){return ce(`/api/workflows/drafts${et(t)}`)}getDraft(t){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}`)}approveDraftForTrial(t,n){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}/approve-trial`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}promoteDraft(t,n){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}/promote`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,targetLayer:n.targetLayer??"repo",approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}rejectDraft(t,n){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}/reject`,{method:"POST",body:JSON.stringify({rejectedBy:n?.rejectedBy??"user",approvalSource:"user:http_api"})})}listDelegations(t={}){return ce(`/api/workflows/delegations${et(t)}`)}getDelegation(t){return ce(`/api/workflows/delegations/${encodeURIComponent(t)}`)}cancelDelegation(t,n){return ce(`/api/workflows/delegations/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}listWorkflowRuns(t={}){return ce(`/api/workflows/runs${et({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ce("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ce(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ce(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ce(`/api/analytics/timeline${et(t)}`)}getLedgerAnalytics(t={}){return ce(`/api/analytics/ledger${et(t)}`)}inspectCommits(t){return ce(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,r){return ce(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ce(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return ce(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return ce(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:s}),i=await r.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw r.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${r.status}）`)}if(!r.ok)throw new Error(typeof o.error=="string"&&o.error||`上传附件失败（HTTP ${r.status}）`);return o}deleteAttachment(t){return ce(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return ce(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ce(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ce(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return ce(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return ce(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let r=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${r}?download=1`,i.download=s||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return ce(`/api/logs${et(t)}`)}listLogFiles(t="all"){return ce(`/api/logs/files${et({kind:t})}`)}readLogFileTail(t,n,s=400){return ce(`/api/logs/files/content${et({kind:t,file:n,tailLines:s})}`)}createTag(t){return ce("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ce(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ce(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ce("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,r){return ce("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:r})})}deleteModel(t,n){return ce(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,r,i,o){return ce("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:r,clearMergeLock:i,queuesPaused:o})})}async listOrphanWorktrees(){let t=await ce("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ce("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ce("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ce("/api/performance-plans")}setPerformancePlanEnabled(t){return ce("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ce("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ce(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ce(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ce("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ce(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ce(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ce("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ce("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ce(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ce(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ce(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ce(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ce(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ce("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ce("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ce(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ce(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ce("/api/repos")}addOrCreateRepository(t){return ce("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ce(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ce(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ce(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ce("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ce(`/api/fs/browse${et({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ce("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ce("/api/update/status")}checkForUpdates(){return ce("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ce("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ce("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ce("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ce("/api/system/status")}restartSystem(){return ce("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ce("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return ce(`/api/system/hibernate-status${et({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return ce("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return ce("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return ce(`/api/tests/profiler${et({top:t,recentRuns:n})}`)}previewSmartTest(t){return ce(`/api/tests/smart-config/preview${et({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ce("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return ce(`/api/extensions${et({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return ce(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return ce("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return ce("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return ce("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return ce(`/api/extensions/jobs${et({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};Hi(new bs);})();
