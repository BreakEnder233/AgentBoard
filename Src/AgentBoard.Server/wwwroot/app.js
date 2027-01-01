"use strict";(()=>{var tr={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',monitor:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',"chevron-down":'<path d="m6 9 6 6 6-6"/>',"chevron-right":'<path d="m9 18 6-6-6-6"/>',"chevron-up":'<path d="m18 15-6-6-6 6"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"folder-plus":'<path d="M12 10v6M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',"git-branch":'<line x1="6" x2="6" y1="3" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',"file-text":'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8M16 13H8M16 17H8"/>',file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',play:'<polygon points="6 3 20 12 6 21 6 3"/>',pause:'<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',"rotate-ccw":'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',check:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',plus:'<path d="M5 12h14M12 5v14"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',unlock:'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',"archive-restore":'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h2M20 8v11a2 2 0 0 1-2 2h-2M9 15l3-3 3 3M12 12v9"/>',tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>',clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',sliders:'<line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/>',more:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',terminal:'<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',"arrow-up":'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',home:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',"hard-drive":'<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',bot:'<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>',"git-merge":'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',flask:'<path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',paperclip:'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',power:'<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'};function fe(e,t=14,n=""){let s=tr[e]||"";return`<svg class="ab-icon${n?` ${n}`:""}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s}</svg>`}var nr=1e3,sr=10,Yn=new Map,lt=[],En=new Map,ha=!1;function Ts(e){let t=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(",");return Array.from(e.querySelectorAll(t)).filter(n=>n.offsetParent!==null||n===document.activeElement)}function va(){lt.forEach((e,t)=>{let n=document.getElementById(e.id);n&&(n.style.zIndex=String(nr+t*sr))})}function ar(e){let t=e.querySelector(".modal-card, .lightbox-card, .drawer-panel");t&&(t.classList.remove("modal-unsaved-shake"),t.offsetWidth,t.classList.add("modal-unsaved-shake"),window.setTimeout(()=>t.classList.remove("modal-unsaved-shake"),380))}function ya(){ha||(ha=!0,window.addEventListener("keydown",e=>{if(lt.length===0)return;let t=lt[lt.length-1],n=document.getElementById(t.id);if(!n||n.classList.contains("hidden")){lt.pop();return}if(e.key==="Escape"){if(Yn.get(t.id)?.closeOnEscape===!1)return;e.preventDefault(),e.stopPropagation(),Xn(t.id,"escape");return}if(e.key==="Tab"){let s=Ts(n);if(s.length===0)return;let r=s[0],i=s[s.length-1],o=document.activeElement;!o||!n.contains(o)?(e.preventDefault(),(e.shiftKey?i:r).focus()):e.shiftKey&&o===r?(e.preventDefault(),i.focus()):!e.shiftKey&&o===i&&(e.preventDefault(),r.focus())}},!0))}function We(e){ya(),Yn.set(e.id,e);let t=document.getElementById(e.id);!t||t.dataset.modalManaged==="1"||(t.dataset.modalManaged="1",t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),t.addEventListener("pointerdown",n=>{let s=n.pointerType!=="mouse"||n.button===0;En.set(e.id,s&&n.target===t)}),t.addEventListener("pointercancel",()=>{En.set(e.id,!1)}),t.addEventListener("pointerup",n=>{let s=En.get(e.id)===!0;En.set(e.id,!1),s&&n.target===t&&Xn(e.id,"backdrop")}))}function Re(e,t){ya(),Yn.has(e)||We({id:e});let n=document.getElementById(e);if(!n)return;let s=lt.findIndex(o=>o.id===e),r=null;if(s>=0)r=lt[s].openerEl,lt.splice(s,1);else{let o=document.activeElement;o&&!n.contains(o)&&(r=o)}if(lt.push({id:e,openerEl:r}),va(),n.classList.remove("hidden"),t?.focusSelector){let o=n.querySelector(t.focusSelector);if(o){o.focus();return}}let i=document.activeElement;if(!i||!n.contains(i)){let o=n.querySelector("[autofocus]")||Ts(n)[0];o?o.focus():(n.setAttribute("tabindex","-1"),n.focus())}}function xe(e){let t=document.getElementById(e);t&&t.classList.add("hidden"),En.delete(e);let n=lt.findIndex(r=>r.id===e),s=null;if(n>=0&&(s=lt[n].openerEl,lt.splice(n,1)),va(),s&&s.isConnected&&lt.length===0)s.focus();else if(lt.length>0){let r=document.getElementById(lt[lt.length-1].id);r&&!r.contains(document.activeElement)&&Ts(r)[0]?.focus()}}function Xn(e,t="button"){let n=Yn.get(e),s=document.getElementById(e);return!s||s.classList.contains("hidden")?!0:t==="backdrop"&&n?.closeOnBackdrop===!1?!1:(t==="backdrop"||t==="escape")&&n?.hasUnsavedChanges?.()?(ar(s),A(n.unsavedMessage||"存在未保存的内容，已阻止关闭，请先保存或点击取消按钮。"),!1):(n?.onClose?(n.onClose(t),s.classList.contains("hidden")||xe(e)):xe(e),!0)}function Mt(e){let t=document.getElementById(e);return!!(t&&!t.classList.contains("hidden"))}function Pn(){for(let e=lt.length-1;e>=0;e--){let t=lt[e].id,n=document.getElementById(t);if(n&&!n.classList.contains("hidden"))return t}return null}var ka={Approved:"已批准",Pending:"待审批",Rejected:"已驳回",Superseded:"已失效/终态关闭"},Cn={None:"无",RebaseConflict:"变基冲突",VerifyFailed:"验证失败",PushRejected:"推送被拒",WorkspaceInvalid:"工作区无效",InternalError:"内部异常",DeliveryVerificationFailed:"交付校验失败",TransientNetworkFailed:"纯网络抖动故障"};function Zn(e,t){let n=(e||"").trim(),s=t?.slice().reverse().find(i=>i.kind==="MergeFailed"||i.kind==="DeliveryMismatch"),r=`${n}
${s?.message||""}`;return r.trim()?/TRANSIENT_NETWORK_FAILED|纯网络故障|瞬时网络故障|纯网络抖动|不计入代码修复失败次数|不会拉起\s*LLM\s*修复会话|svn commit 遇瞬时网络故障/i.test(r)?{kind:"TransientNetworkFailed",label:Cn.TransientNetworkFailed,isTransientNetwork:!0,hint:"远端网络瞬时抖动导致推送/提交失败（代码变更与本地验证均无异常，未计入修复失败次数），待网络恢复后直接重试合入即可。"}:/交付校验未通过|DeliveryVerificationFailed|DeliveryMismatch|READ_ONLY_REVIEW_MUTATED_WORKTREE/i.test(r)?{kind:"DeliveryVerificationFailed",label:Cn.DeliveryVerificationFailed,isTransientNetwork:!1,hint:"交付范围或字节校验未通过（区别于网络故障），请核查改动范围与审阅结论。"}:/推送被拒|PUSH_REJECTED/i.test(r)?{kind:"PushRejected",label:Cn.PushRejected,isTransientNetwork:!1,hint:"上游主干已推进导致推送被拒，需同步最新主干后重交卷。"}:/变基冲突|REBASE_CONFLICT/i.test(r)?{kind:"RebaseConflict",label:Cn.RebaseConflict,isTransientNetwork:!1,hint:"合入主干时发生代码变基冲突，需解决冲突后重新验证提交。"}:/验证失败|VerifyFailed|测试失败/i.test(r)?{kind:"VerifyFailed",label:Cn.VerifyFailed,isTransientNetwork:!1,hint:"合入前构建或测试验证未通过，需修复代码或测试后重新提交。"}:null:null}function nt(e){let t=e?.config?.defaultAdapter?.trim();if(t&&t!=="auto")return t;let n=e?.userConfig?.effectiveDefaultAdapter?.trim();if(n)return n;let s=e?.adapters?.find(i=>i.isAvailable)?.name?.trim();if(s)return s;let r=e?.adapters?.[0]?.name?.trim();return r||"paseo"}var st={Draft:"草稿",Blocked:"等待前置",Queued:"排队就绪",Planning:"规划中",PlanReady:"待审核",Running:"开发中",Waiting:"协作等待",MergeQueued:"等待合入",Done:"已完成",Failed:"需介入",Cancelled:"已撤销"},mn={Draft:"var(--text-faint)",Blocked:"var(--text-muted)",Queued:"var(--border-strong)",Planning:"var(--purple)",PlanReady:"var(--warn)",Running:"var(--info)",Waiting:"var(--orange)",MergeQueued:"var(--cyan)",Done:"var(--ok)",Failed:"var(--err)",Cancelled:"var(--text-faint)"},$a={Instruction:"紧急指令",Question:"提问确认",Reply:"回复",Notice:"提醒"};function es(e,t){return e==="Waiting"&&t==="WorkflowApproval"?"待审批":e==="Waiting"&&t==="HumanAction"?"待人工处理":e==="Waiting"&&t==="UserPaused"?"💤 已休眠":st[e]||e}function a(e){return String(e??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replace(/'/g,"&#39;")}function dt(e){return e?e.slice(0,10):""}function De(e){return e?new Date(e).toLocaleString("zh-CN",{hour12:!1}):"-"}function ts(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");return`${n}-${s} ${r}:${i}`}function ns(e,t){let n=new Date(e),s=String(n.getHours()).padStart(2,"0"),r=String(n.getMinutes()).padStart(2,"0");if(!t)return`${s}:${r}`;let i=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${i}-${o} ${s}:${r}`}function Ms(e){let t=new Date(e),n=String(t.getMonth()+1).padStart(2,"0"),s=String(t.getDate()).padStart(2,"0"),r=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0"),o=String(t.getSeconds()).padStart(2,"0");return`${n}-${s} ${r}:${i}:${o}`}function Ke(e){let t=Math.max(0,Math.round(e));if(t<60)return`${t}s`;let n=Math.floor(t/60),s=t%60;if(n<60)return s>0?`${n}m ${s}s`:`${n}m`;let r=Math.floor(n/60),i=n%60;return i>0?`${r}h ${i}m`:`${r}h`}function Qe(e){return e==null||!Number.isFinite(e)?"":Ke(Math.max(0,e)/1e3)}function ss(e){if(!e)return"-";let t=Math.round((new Date(e).getTime()-Date.now())/1e3);return t<=0?"已超时待唤醒":`剩余 ${Ke(t)}`}var ba=4500,or=1e4;function ir(e){return/(失败|错误|异常|无法|拒绝|denied|error|failed)/i.test(e)}function A(e,t){let n=document.getElementById("toast");if(!n)return;let s=t?.isError??ir(e),r=t?.durationMs??(s?or:ba);n._duration=r;let i=()=>{window.clearTimeout(n._t),n._t=void 0},o=()=>{i(),n._t=window.setTimeout(()=>{n._hovered||n.classList.add("hidden")},n._duration??ba)};n._wired||(n._wired=!0,n.addEventListener("mouseenter",()=>{n._hovered=!0,i()}),n.addEventListener("mouseleave",()=>{n._hovered=!1,n.classList.contains("hidden")||o()})),n.classList.toggle("toast-error",s);let l=s?`<span class="toast-icon toast-icon-err">${fe("alert",15)}</span>`:`<span class="toast-icon toast-icon-info">${fe("check",15)}</span>`;n.innerHTML=`${l}<span class="toast-text">${a(e)}</span><button type="button" class="toast-close-btn" title="关闭提示" aria-label="关闭提示">${fe("x",13)}</button>`;let v=n.querySelector(".toast-close-btn");v&&(v.onclick=()=>{i(),n._hovered=!1,n.classList.add("hidden")}),n.classList.remove("hidden"),n._hovered||o()}function Oe(e,t="已复制"){if(!navigator.clipboard){A(e);return}navigator.clipboard.writeText(e).then(()=>A(`${t}：${e}`)).catch(()=>A(e))}function It(e){let t=new Map,n=new Set(e.map(o=>o.id));for(let o of e){let l=o.parentId&&n.has(o.parentId)?o.parentId:null,v=t.get(l)||[];v.push(o),t.set(l,v)}for(let o of t.values())o.sort((l,v)=>l.sortOrder-v.sortOrder||l.id-v.id);let s=[],r=new Set,i=(o,l,v)=>{let p=t.get(o)||[];for(let c of p){if(r.has(c.id))continue;r.add(c.id);let m=v?`${v} / ${c.name}`:c.name;s.push({tag:c,depth:l,fullPath:m}),i(c.id,l+1,m)}};return i(null,0,""),s}function Is(e,t){let n={filterTerminalOnly:e.filterTerminalOnly,includeChildTags:e.includeChildTags,includeArchived:t??!1},s=new Date,r=new Date(Math.ceil(s.getTime()/6e4)*6e4).toISOString();if(e.timePreset==="24h"){let i=Math.ceil(s.getTime()/6e4)*6e4;n.fromUtc=new Date(i-24*36e5).toISOString(),n.toUtc=new Date(i).toISOString()}else if(e.timePreset==="today"){let i=new Date(s.getFullYear(),s.getMonth(),s.getDate());n.fromUtc=i.toISOString(),n.toUtc=r}else if(e.timePreset==="7d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-7*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="30d")n.fromUtc=new Date(Math.ceil(s.getTime()/6e4)*6e4-30*864e5).toISOString(),n.toUtc=r;else if(e.timePreset==="custom"&&(e.customFrom&&(n.fromUtc=new Date(e.customFrom).toISOString()),e.customTo)){let i=new Date(e.customTo);i.setHours(23,59,59,999),n.toUtc=i.toISOString()}return e.search.trim()&&(n.search=e.search.trim()),e.selectedTagId!==null&&(n.tagIds=[e.selectedTagId]),n}var Ln=null,wa=!1;function Fe(e,t="确认操作",n="确定",s=!1){let r=document.getElementById("confirmModal"),i=document.getElementById("confirmModalTitle"),o=document.getElementById("confirmModalMessage"),l=document.getElementById("confirmModalOkBtn"),v=document.getElementById("confirmModalCancelBtn"),p=document.getElementById("confirmModalCloseBtn");return!r||!i||!o||!l||!v||!p?Promise.resolve(!1):(Ln&&Ln(!1),wa||(wa=!0,We({id:"confirmModal",onClose:()=>{Ln?.(!1)}})),i.textContent=t,o.textContent=e,l.textContent=n,l.className=s?"btn btn-danger btn-sm":"btn btn-primary btn-sm",new Promise(c=>{let m=!1,g=f=>{m||(m=!0,Ln=null,l.onclick=null,v.onclick=null,p.onclick=null,xe("confirmModal"),c(f))};Ln=g,l.onclick=()=>g(!0),v.onclick=()=>g(!1),p.onclick=()=>g(!1),Re("confirmModal",{focusSelector:"#confirmModalOkBtn"})}))}function An(e){switch(e){case"Healthy":return{label:"✓ 健康跳过",tagClass:"tag-hash",boxClass:"is-healthy"};case"Triggered":return{label:"⚡ 已触发建单",tagClass:"tag-warn",boxClass:"is-triggered"};case"Failed":return{label:"✕ 检查失败",tagClass:"tag-err",boxClass:"is-failed"};default:return{label:"待首次检查",tagClass:"",boxClass:""}}}function Ze(e){return!!(e&&e.hasActiveRepository!==!1&&e.snapshot)}function Bs(){try{let e=(window.location.hash||"").replace(/^#/,"");if(!e)return{};let t=new URLSearchParams(e),n=t.get("view"),s=t.get("ref")||void 0;if(n==="board"||n==="timeline"||n==="workflows")return{view:n,ref:s}}catch{}return{}}function fn(e,t){try{if(e==="workflows"){let n=t?`#view=workflows&ref=${encodeURIComponent(t)}`:"#view=workflows";window.location.hash!==n&&window.history.replaceState(null,"",n)}else window.location.hash.startsWith("#view=")&&window.history.replaceState(null,"",`#view=${e}`)}catch{}}function Sa(e){let t=e.snapshot?(()=>{let{generatedAtUtc:n,...s}=e.snapshot;return s})():null;return JSON.stringify({hasActiveRepository:e.hasActiveRepository!==!1&&!!e.snapshot,activeRepositoryId:e.activeRepositoryId??null,repositories:e.repositories??[],userConfig:e.userConfig??null,snapshot:t,adapters:e.adapters,modelsByAdapter:e.modelsByAdapter,connectedWaiterTaskIds:e.connectedWaiterTaskIds,connectedCollabWaiterTaskIds:e.connectedCollabWaiterTaskIds,connectedMergeWaiterTaskIds:e.connectedMergeWaiterTaskIds,pendingMergeRetryTaskIds:e.pendingMergeRetryTaskIds,testQueue:e.testQueue,mergeQueue:e.mergeQueue,performancePlan:e.performancePlan})}function xa(e,t){let n=!1,s=!1,r=!0,i=!1,o="",l="",v="",p=m=>{t.onFollowAgentRepoMeta({repoName:m.snapshot?.repositoryName||"",boardRevision:typeof m.boardRevision=="number"?m.boardRevision:(m.snapshot?.tasks||[]).reduce((g,f)=>g+(f.revision??1),0),latestSeq:m.latestActivitySeq})};async function c(m=!1,g=!1){if(!(m&&t.getSystemLifecycleMode()==="stopped")){if(n){s=!0,i=i||g,r=r&&m;return}n=!0;try{let f=t.getFilterState(),R=Is(f,t.getArchivedSectionExpanded()),W=await e.getSnapshot(R),T=Sa(W),P=t.getBoardState(),L=g||!P||T!==o;t.setBoardState(W),o=T,p(W);let k=!1;if(t.getActiveView()==="timeline"&&Ze(W)){let B=f.timePreset==="all"?{...f,timePreset:t.getTimelineRangePreset()}:f,C=Is(B,t.getTimelineIncludeArchived()),[h,H]=await Promise.all([e.getTimeline(C),e.getLedgerAnalytics({fromUtc:C.fromUtc,toUtc:C.toUtc}).catch(()=>null)]),F=JSON.stringify(h),K=JSON.stringify(H);k=g||!t.getTimelineReport()||F!==l||K!==v,t.setTimelineReport(h),t.setLedgerReport(H),l=F,v=K}L||k?t.onRenderMainView():t.onRenderHeaderAndPopovers(),(Ze(W)&&(!!W.snapshot.hibernateActive||(W.snapshot.userPausedTaskCount??0)>0)||t.isHibernateTrackingActive())&&t.onSyncHibernateStatus(!0);let I=t.getSelectedTaskId();I!==null&&Ze(W)&&await t.onOpenDetailSilent(I),t.getActiveView()==="workflows"&&t.isWorkflowStudioMounted()&&t.onRefreshWorkflowCatalog(),t.onRefreshSessionLocalIfOpen()}catch(f){if(t.isUpdateReconnecting()||t.getSystemLifecycleMode()!=="normal")return;let R=f.message||String(f);t.getBoardState()?m||A(`刷新失败：${R}`):t.onRenderErrorState("暂时无法读取 AgentBoard 数据（将自动重试）",R)}finally{if(n=!1,s){let f=r,R=i;s=!1,r=!0,i=!1,f&&t.getSystemLifecycleMode()==="stopped"||c(f,R)}}}}return t.liveEventCallbacks&&e.setLiveEventCallbacks?.({...t.liveEventCallbacks,onResyncRequired:m=>{t.liveEventCallbacks?.onResyncRequired?.(m),c(!0,!0)}}),{refreshAll:c,resetSignatures(){o="",l="",v=""},connectAndStart(){(async()=>{try{await e.connect(m=>{!m||typeof m!="object"||!("snapshot"in m)&&!("hasActiveRepository"in m)||(t.setBoardState(m),o=Sa(m),p(m),t.onRenderMainView())},()=>{c(!0,!1)},m=>{let g=document.getElementById("bootSubText");g&&!t.getBoardState()&&(g.textContent=m)}),t.getBoardState()||await c(!1,!0),t.onInitialConnected?.()}catch(m){t.onRenderErrorState("连接 AgentBoard 失败",m.message||String(m))}})()},bindHashChange(m){window.addEventListener("hashchange",()=>{let g=Bs();g.view&&(g.view==="workflows"?m.onOpenWorkflowStudio(g.ref):m.onSwitchView(g.view))})}}}function Ta(e){let{batchActionBarEl:t,transport:n,selectedTaskIds:s}=e,r=e.getBoardState();if(!r||!Ze(r)||e.getActiveView()!=="board"){t.classList.add("hidden"),t.innerHTML="";return}let i=r.snapshot.tasks||[],o=new Map(i.map(h=>[h.id,h]));for(let h of[...s])o.has(h)||s.delete(h);if(s.size===0){t.classList.add("hidden"),t.innerHTML="";return}let l=[...s].map(h=>o.get(h)).filter(h=>!!h),v=l.filter(h=>h.status!=="Done"&&h.status!=="Cancelled"),p=l.filter(h=>!h.isArchived&&h.status==="Draft"),c=l.filter(h=>!h.isArchived&&(h.status==="Failed"||h.status==="Cancelled")),m=l.filter(h=>!h.isArchived),g=l.filter(h=>!!h.isArchived),f=l.filter(h=>!h.isArchived&&h.status!=="Done"&&h.status!=="Cancelled"),R=i.filter(h=>!h.isArchived&&["Draft","Blocked","Queued"].includes(h.status));t.classList.remove("hidden"),t.innerHTML=`
    <div class="batch-bar-left">
      <span class="batch-count-pill">已选 <strong>${l.length}</strong> 条工单</span>
      ${R.length>0?`<button type="button" class="btn btn-ghost btn-xs" id="batchSelectNotStartedBtn" title="选中当前全部未开始工单（草稿/阻塞/排队）">全选未开始 (${R.length})</button>`:""}
      <button type="button" class="btn btn-ghost btn-xs" id="batchSelectAllVisibleBtn">全选当前 (${i.length})</button>
      <button type="button" class="btn btn-ghost btn-xs" id="batchClearSelectionBtn">取消选择</button>
    </div>
    <div class="batch-bar-actions">
      <button type="button" class="btn btn-primary btn-xs" id="batchOpenEditBtn" ${v.length===0?'disabled title="所选工单均为终态，无法编辑"':'title="批量修改所选工单属性（未改动字段保持各工单原样）"'}>${fe("edit",12)}<span>批量编辑${v.length>0?` (${v.length})`:""}</span></button>
      ${p.length>0?`<button type="button" class="btn btn-xs" id="batchPublishBtn" title="将所选草稿工单批量发布进入调度">${fe("play",12)}<span>发布 (${p.length})</span></button>`:""}
      ${c.length>0?`<button type="button" class="btn btn-xs" id="batchRetryBtn" title="重新激活所选失败或已撤销工单">${fe("rotate-ccw",12)}<span>重激活 (${c.length})</span></button>`:""}
      ${m.length>0?`<button type="button" class="btn btn-xs" id="batchArchiveBtn" title="批量归档所选工单">${fe("archive",12)}<span>归档 (${m.length})</span></button>`:""}
      ${g.length>0?`<button type="button" class="btn btn-xs" id="batchUnarchiveBtn" title="批量取消归档所选工单">${fe("archive-restore",12)}<span>恢复 (${g.length})</span></button>`:""}
      ${f.length>0?`<button type="button" class="btn btn-danger btn-xs" id="batchCancelBtn" title="批量撤销所选未终结工单">${fe("x",12)}<span>撤销 (${f.length})</span></button>`:""}
    </div>
  `;let W=t.querySelector("#batchSelectNotStartedBtn");W&&(W.onclick=()=>{s.clear();for(let h of R)s.add(h.id);e.onRenderMainView()}),t.querySelector("#batchSelectAllVisibleBtn").onclick=()=>{for(let h of i)s.add(h.id);e.onRenderMainView()},t.querySelector("#batchClearSelectionBtn").onclick=()=>{s.clear(),e.clearLastSelectedTaskId(),e.onRenderMainView()};let T=t.querySelector("#batchOpenEditBtn");T&&(T.onclick=()=>{let h=e.getBoardState();h&&l.length>0&&e.onOpenBatchEdit(h,l)});let P=t.querySelector("#batchPublishBtn");P&&(P.onclick=()=>{(async()=>{try{let h=await n.batchUpdateTasks({taskIds:p.map(H=>H.id),publishDrafts:!0});A(h.message||`已批量发布 ${h.updatedCount} 条草稿工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){A(`批量发布失败：${h.message}`)}})()});let L=async(h,H,F)=>{let K=0,Y=[];for(let x of h)try{await F(x),K++}catch(E){let w=E instanceof Error?E.message:String(E);console.warn(`[AgentBoard] 批量${H}工单 #${x.id} 失败:`,E),Y.push(`#${x.id}: ${w}`)}return{okCount:K,failures:Y}},k=(h,H,F)=>{if(F.length===0)return`已批量${h} ${H} 条工单`;let K=F.slice(0,3).join("；"),Y=F.length>3?` 等 ${F.length} 项`:"";return`已${h} ${H} 条工单，${F.length} 条失败（${K}${Y}）`},D=t.querySelector("#batchRetryBtn");D&&(D.onclick=()=>{(async()=>{let{okCount:h,failures:H}=await L(c,"重新激活",F=>n.retryTask(F.id));A(k("重新激活",h,H)),s.clear(),await e.onRefreshAll(!1,!0)})()});let I=t.querySelector("#batchArchiveBtn");I&&(I.onclick=()=>{(async()=>{if(await Fe(`确定批量归档已选的 ${m.length} 条工单吗？`,"批量归档工单","确认归档"))try{let H=m.map(Y=>Y.id),F=await n.archiveTasksBatch(H,!0),K=e.getSelectedTaskId();K!==null&&H.includes(K)&&e.onCloseDetailDrawer(),A(F.message||`已批量归档 ${H.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(H){A(`批量归档失败：${H.message}`)}})()});let B=t.querySelector("#batchUnarchiveBtn");B&&(B.onclick=()=>{(async()=>{try{let h=g.map(F=>F.id),H=await n.archiveTasksBatch(h,!1);A(H.message||`已批量恢复 ${h.length} 条工单`),s.clear(),await e.onRefreshAll(!1,!0)}catch(h){A(`批量恢复失败：${h.message}`)}})()});let C=t.querySelector("#batchCancelBtn");C&&(C.onclick=()=>{(async()=>{if(!await Fe(`确定批量撤销已选的 ${f.length} 条未终结工单吗？（下游依赖将保持阻塞，不自动删除 Worktree）`,"批量撤销工单","确认撤销",!0))return;let{okCount:H,failures:F}=await L(f,"撤销",K=>n.cancelTask(K.id,"KeepDependentsBlocked",!1));A(k("撤销",H,F)),s.clear(),await e.onRefreshAll(!1,!0)})()})}function Rn(e){let t=e.trim();return t.startsWith('"')&&t.endsWith('"')||t.startsWith("'")&&t.endsWith("'")?t.slice(1,-1):t}function rr(e){let t=!1,n=!1;for(let s=0;s<e.length;s++){let r=e[s];if(r==="'"&&!n)t=!t;else if(r==='"'&&!t)n=!n;else if(r==="#"&&!t&&!n&&(s===0||/\s/.test(e[s-1])))return e.slice(0,s).trim()}return e.trim()}function lr(e){if(!e)return[];let t=e.replace(/\r\n/g,`
`).split(`
`),n=[],s=!1,r=-1,i=-1,o=null;for(let l of t){let v=l.trim();if(!v||v.startsWith("#"))continue;let p=l.length-l.trimStart().length;if(!s){p===0&&/^inputs\s*:\s*(#.*)?$/.test(v)&&(s=!0,r=p);continue}if(p<=r)break;let c=rr(v),m=c.indexOf(":");if(m<=0)continue;let g=c.slice(0,m).trim(),f=c.slice(m+1).trim();o===null||p<=i?(o&&n.push(o),i=p,o={name:Rn(g),type:"string",required:!1,defaultValue:f?Rn(f):void 0}):o&&(g==="type"&&f?o.type=Rn(f):g==="required"?o.required=f.toLowerCase()==="true":g==="default"&&f!=="null"&&f!=="~"?o.defaultValue=Rn(f):g==="description"&&f&&(o.description=Rn(f)))}return o&&n.push(o),n}function dr(e){let t=e.layer==="Builtin"?"内置":e.layer==="Repo"?"仓库":"全局",n=e.name&&e.name!==e.bareId?`${e.name} (${e.canonicalRef})`:e.canonicalRef;return`[${t}] ${n}`}function yt(e){return e?e.replace(/^(builtin|global|repo):/i,""):""}function Ct(e,t,n="— 请选择工作流模板 —"){let s=e.filter(l=>!l.kind||l.kind==="Workflow"),r=s.length>0?s:e,i=[`<option value="">${a(n)}</option>`],o=!!(t&&r.some(l=>l.canonicalRef===t));t&&!o&&i.push(`<option value="${a(t)}">${a(t)} (已配置)</option>`);for(let l of r)i.push(`<option value="${a(l.canonicalRef)}">${a(dr(l))}</option>`);return i.join("")}function _t(e,t,n,s){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，将直接使用工单标题、描述与仓库上下文运行。</div>':`<div class="wf-inputs-grid">${e.map(i=>{let o=t[i.name]??i.defaultValue??"",l=i.required?' <span style="color:var(--err);">*</span>':"",v=i.description?`<span class="text-faint" style="font-size:11px;">${a(i.description)}</span>`:"",p=`${s}_wfInput_${i.name.replace(/[^a-zA-Z0-9_-]/g,"_")}`;return`
      <label class="field">
        <span>${a(i.name)}${l} <code class="text-faint">(${a(i.type||"string")})</code></span>
        <input id="${a(p)}" type="text" data-wf-input="${a(i.name)}" value="${a(o)}" placeholder="${a(i.defaultValue??`输入 ${i.name}`)}" ${n?"disabled":""} />
        ${v}
      </label>
    `}).join("")}</div>`}function ht(e){let t={};return e.querySelectorAll("[data-wf-input]").forEach(n=>{let s=n.dataset.wfInput;s&&(t[s]=n.value)}),t}function zt(e){let t={};for(let[n,s]of Object.entries(e)){let r=n.trim();r&&s!==""&&(t[r]=s)}return Object.keys(t).length>0?t:void 0}var Ps=new Map,Cs=new Map;function Ft(){Ps.clear(),Cs.clear()}function tn(e){switch(e){case"Completed":return{cls:"tag-hash",label:"已完成"};case"WaitingApproval":return{cls:"tag-warn",label:"待人工审批"};case"WaitingVerify":return{cls:"tag-wf",label:"等待验证"};case"WaitingMerge":return{cls:"tag-wf",label:"等待合入"};case"Running":return{cls:"tag-wf",label:"运行中"};case"Failed":case"Escalated":return{cls:"tag-err",label:e==="Escalated"?"已升级":"失败"};case"Cancelled":return{cls:"",label:"已取消"};default:return{cls:"",label:e||"未知"}}}function bt(e){switch(e){case"Completed":case"Done":return{cls:"is-done",icon:"✓",label:"已完成"};case"Running":return{cls:"is-running",icon:"●",label:"执行中"};case"WaitingVerify":return{cls:"is-running",icon:"🧪",label:"验证中"};case"WaitingMerge":return{cls:"is-running",icon:"🔀",label:"合入中"};case"WaitingApproval":return{cls:"is-approval",icon:"⏳",label:"待审批"};case"Skipped":return{cls:"is-cancelled",icon:"↷",label:"已跳过"};case"Failed":case"Escalated":return{cls:"is-failed",icon:"✕",label:e==="Escalated"?"升级中断":"失败"};case"Cancelled":return{cls:"is-cancelled",icon:"⊘",label:"已中止"};default:return{cls:"is-pending",icon:"○",label:"待执行"}}}async function Lt(e,t,n=!1){let s=t??"__global__";if(!n){let o=Ps.get(s);if(o)return o}let r=await e.listWorkflows({kind:"workflow"}),i=Array.isArray(r?.workflows)?r.workflows:[];return Ps.set(s,i),i}async function At(e,t,n=!1){if(!t)return[];let s=n?void 0:Cs.get(t);if(s)return s;let r=await e.getWorkflow(t),i;return r.definition&&r.definition.inputs&&typeof r.definition.inputs=="object"?i=Object.entries(r.definition.inputs).map(([o,l])=>({name:o,type:l?.type||"string",required:!!l?.required,defaultValue:l?.default!=null?String(l.default):"",description:l?.description||""})):i=lr(r.yamlContent),Cs.set(t,i),i}function Vt(e){return e==null||!Number.isFinite(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Es(e){return e==null||!Number.isFinite(e)?"—":e===0?"$0.00":e<.01?`$${e.toFixed(4)}`:`$${e.toFixed(3)}`}function Ma(e){return e==null||!Number.isFinite(e)?"—":`${(e*100).toFixed(1)}%`}function Ia(e){if(e==null||!Number.isFinite(e))return"—";let t=Math.abs(e);return t===0?"0":t>=1e3?e.toFixed(1):t>=10?e.toFixed(2):Number(e.toFixed(4)).toString()}function Ba(e){if(e==null||!Number.isFinite(e))return{text:"—",cls:""};let t=e>0?"+":"",n=e>0?"is-pos":e<0?"is-neg":"";return{text:`${t}${Ia(e)}`,cls:n}}function cr(e){let t=Array.from(new Set([...Object.keys(e.metrics||{}),...Object.keys(e.metricDeltas||{})]));return t.length===0?'<span class="text-faint">—</span>':t.map(n=>{let s=e.metrics?.[n],r=e.metricDeltas?.[n],i=r!==void 0?Ba(r):null;return`<span class="wf-kpi-chip">${a(n)}=${a(Ia(s))}${i?` <span class="wf-kpi-delta ${i.cls}">(${a(i.text)})</span>`:""}</span>`}).join("")}function ur(e){let t=Object.entries(e.metricGainPerMillionTokens||{});return t.length===0?'<span class="text-faint">—</span>':t.map(([n,s])=>{if(s==null||!Number.isFinite(s))return`<span class="wf-kpi-chip">${a(n)}: —</span>`;let r=Ba(s);return`<span class="wf-kpi-chip">${a(n)}: <span class="wf-kpi-delta ${r.cls}">${a(r.text)}/1M</span></span>`}).join("")}function as(e,t={}){let n=t.refreshBtnId?`<button type="button" class="btn btn-ghost btn-xs" id="${a(t.refreshBtnId)}" title="刷新分轮 Token/KPI 账本">↻ 刷新账本</button>`:"";if(t.error)return`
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
        总 Token <strong>${a(Vt(i))}</strong>
        <span class="text-faint">(${a(Vt(e.totalInputTokens))} in / ${a(Vt(e.totalOutputTokens))} out)</span>
      </span>
      <span class="wf-analytics-stat" title="缓存命中 Token: ${e.totalCachedTokens}">
        Cache 命中 <strong>${a(Ma(r))}</strong>
        ${e.totalCachedTokens>0?`<span class="text-faint">(${a(Vt(e.totalCachedTokens))})</span>`:""}
      </span>
      <span class="wf-analytics-stat">
        估算成本 <strong>${a(Es(e.totalEstimatedCostUsd))}</strong>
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
            ${s.map(p=>{let c=[p.startCheckpointId?`起:${p.startCheckpointId}`:"",p.endCheckpointId?`止:${p.endCheckpointId}`:""].filter(Boolean).join(" · "),m=p.durationSeconds!=null&&Number.isFinite(p.durationSeconds)?Ke(p.durationSeconds):"—";return`
                <tr>
                  <td class="mono" title="${a(c||`第 ${p.roundIndex} 轮`)}">
                    <strong>R${p.roundIndex}</strong>
                    ${c?'<span class="text-faint" style="font-size:10px;display:block;">📌 CP</span>':""}
                  </td>
                  <td class="mono">${p.stepExecutionCount}</td>
                  <td class="mono">${a(m)}</td>
                  <td class="mono" title="输入 ${p.inputTokens} / 输出 ${p.outputTokens}">${a(Vt(p.inputTokens))} / ${a(Vt(p.outputTokens))}</td>
                  <td class="mono" title="缓存 ${p.cachedTokens} / 总输入 ${p.inputTokens}">${a(Ma(p.cacheHitRate))}${p.cachedTokens>0?` <span class="text-faint">(${a(Vt(p.cachedTokens))})</span>`:""}</td>
                  <td class="mono">${a(Es(p.estimatedCostUsd))}</td>
                  <td>${cr(p)}</td>
                  <td>${ur(p)}</td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    `:'<div class="text-faint" style="font-size:11.5px;">暂无分轮明细（步骤完成并上报 Token 或指标后将自动生成分轮账本）。</div>',v=Array.isArray(e.modelUsage)&&e.modelUsage.length>0?`<div class="wf-analytics-summary" style="margin-top:2px;">
        <span class="text-faint" style="font-size:10.5px;">分模型消耗：</span>
        ${e.modelUsage.map(p=>`<span class="tag mono" title="${a(`${p.adapterName}/${p.model} · ${p.stepExecutionCount} 步 · cache ${p.cachedTokens}`)}">${a(p.model)}: ${a(Vt(p.inputTokens+p.outputTokens))} · ${a(Es(p.estimatedCostUsd))}</span>`).join("")}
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
  `}var hn=[{key:"pro",label:"Pro",shortDesc:"高阶推理 / 架构设计",badgeClass:"tier-badge-pro"},{key:"flash",label:"Flash",shortDesc:"均衡主力 / 常规开发",badgeClass:"tier-badge-flash"},{key:"lite",label:"Lite",shortDesc:"轻量极速 / 文档巡检",badgeClass:"tier-badge-lite"}];function nn(e){if(!e)return null;let t=e.trim().toLowerCase();return t==="pro"?"pro":t==="flash"?"flash":t==="lite"||t==="flash_lite"||t==="flash-lite"?"lite":null}function Dn(e,t){let n=e?.userConfig?.effectiveModelTiers?.[t];if(n)return n;let s=e?.userConfig?.modelTiers?.[t],r=nt(e),i=s?.adapterName&&s.adapterName!=="auto"?s.adapterName:r,o=e?.adapters?.find(c=>c.name.toLowerCase()===i.toLowerCase()),l=s?.model?.trim()||t,p=(e?.modelsByAdapter?.[i]||[]).find(c=>c.modelId.toLowerCase()===l.toLowerCase());return{tier:t,isConfigured:!!(s?.adapterName?.trim()||s?.model?.trim()),configuredAdapterName:s?.adapterName?.trim()||"",configuredModel:s?.model?.trim()||"",adapterName:i,adapterDisplayName:o?.displayName||i,model:l,modelDisplayName:p?.displayName||l}}function Kt(e,t,n,s){let r=(n.adapterName||"").trim().toLowerCase(),i=(n.model||"").trim().toLowerCase(),o=nn(i),l=hn.map(p=>{let c=Dn(t,p.key),m=c.isConfigured&&c.adapterName.toLowerCase()===r&&c.model.toLowerCase()===i,g=o===p.key&&(r==="auto"||r===""||!c.isConfigured),f=m||g,R=c.isConfigured?`${c.adapterDisplayName} · ${c.modelDisplayName}`:"未配置（点配置）",W=c.isConfigured?`${p.label} 档位 → ${c.adapterDisplayName} (${c.adapterName}) / ${c.modelDisplayName} (${c.model})`:`${p.label} 档位尚未自定义，将按当前环境默认解析`;return`
      <button type="button" class="tier-pill ${p.badgeClass}${f?" is-active":""}${c.isConfigured?"":" is-unconfigured"}" data-tier-key="${p.key}" title="${a(W)}">
        <span class="tier-pill-head">
          <span class="tier-pill-badge">${a(p.label)}</span>
          ${f?'<span class="tier-pill-check">✓</span>':""}
        </span>
        <span class="tier-pill-target">${a(R)}</span>
      </button>
    `}).join("");e.innerHTML=`
    <div class="tier-shortcut-bar">
      <div class="tier-shortcut-pills">${l}</div>
      ${s.onOpenTierConfig?`<button type="button" class="btn btn-xs tier-config-link" title="前往用户配置设置 Pro / Flash / Lite 实际 Harness 与模型">${fe("sliders",12)}<span>配置档位</span></button>`:""}
    </div>
  `,e.querySelectorAll("[data-tier-key]").forEach(p=>{p.onclick=()=>{let c=p.dataset.tierKey,m=Dn(t,c);s.onSelectTier(c,m)}});let v=e.querySelector(".tier-config-link");v&&s.onOpenTierConfig&&(v.onclick=()=>s.onOpenTierConfig?.())}var pr={"antigravity-cli":"Antigravity","antigravity-sync":"Antigravity",paseo:"Paseo","remote-bridge":"远程插件","claude-settings":"Claude 配置","codex-config":"Codex 配置","codex-cache":"Codex 缓存",builtin:"内置",config:"项目配置",custom:"自定义",tier:"用户档位"};function mr(e){return e.isCustom||e.source==="custom"?"custom":e.source==="builtin"||e.source==="config"?"builtin":"synced"}function fr(e){return pr[e]||e||"模型"}var gn=null;function ft(e,t){let n=t.boardState,s=t.adapterName||"",r=t.value??"",i=!!t.allowEmpty,o=t.emptyLabel||"（留空 / 跟随默认）",l=!!t.includeTierOptions,v=t.allowCustom!==!1,p=!!t.allowSaveCustom,c=t.placeholder||"选择模型...",m=!1,g=!1,f=!1,R=!1,W="",T=-1,P=null;e.classList.add("ms-host");let L=()=>s&&s!=="auto"&&s!=="tier"?s:nt(n),k=()=>{let d=L();return n?.adapters?.find(u=>u.name.toLowerCase()===d.toLowerCase())||null},D=()=>{let d=L();if(!n?.modelsByAdapter)return[];let u=n.modelsByAdapter[d];if(u)return u;let y=Object.keys(n.modelsByAdapter).find(O=>O.toLowerCase()===d.toLowerCase());return y?n.modelsByAdapter[y]:[]},I=()=>{let d=[],u=new Set;if(l)for(let O of hn){let U=Dn(n,O.key),b=U.isConfigured?`→ ${U.adapterDisplayName} / ${U.modelDisplayName}`:`→ 跟随默认环境 (${U.adapterDisplayName})`;d.push({group:"tier",value:O.key,displayName:`${O.label} 档位`,subtitle:O.key,description:`${O.shortDesc} ${b}`,sourceLabel:"用户档位",tierKey:O.key}),u.add(O.key.toLowerCase())}let y=D();for(let O of y){let U=O.modelId.toLowerCase();l&&u.has(U)||(u.add(U),d.push({group:mr(O),value:O.modelId,displayName:O.displayName||O.modelId,subtitle:O.displayName&&O.displayName!==O.modelId?O.modelId:"",description:O.description||"",sourceLabel:fr(O.source)}))}return d},B=d=>{if(!d)return null;let u=I(),y=u.find(O=>O.value.toLowerCase()===d.toLowerCase());if(y)return y;if(l){let O=nn(d);if(O)return u.find(U=>U.group==="tier"&&U.value===O)||null}return null},C=d=>d?B(d)!==null:i,h=()=>{t.onChange?.(r,{isCustom:m||!!r&&!C(r),saveCustom:g})},H=()=>{R&&(R=!1,W="",T=-1,P&&(P.remove(),P=null),document.removeEventListener("mousedown",F,!0),document.removeEventListener("keydown",K,!0),window.removeEventListener("resize",Y),gn===H&&(gn=null),q())},F=d=>{let u=d.target;u&&(e.contains(u)||P?.contains(u)||H())},K=d=>{R&&d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),H())},Y=()=>{if(!P)return;let d=e.querySelector(".ms-trigger");if(!d)return;let u=d.getBoundingClientRect(),y=Math.max(u.width,280),O=Math.min(y,window.innerWidth-20),U=Math.max(10,Math.min(u.left,window.innerWidth-O-10)),b=window.innerHeight-u.bottom-12,M=u.top-12,S=b<220&&M>b,_=Math.max(160,Math.min(340,S?M:b));P.style.width=`${O}px`,P.style.left=`${U}px`,S?(P.style.top="auto",P.style.bottom=`${window.innerHeight-u.top+4}px`):(P.style.bottom="auto",P.style.top=`${u.bottom+4}px`);let Z=P.querySelector(".ms-list");Z&&(Z.style.maxHeight=`${Math.max(120,_-92)}px`)},x=(d,u=!1)=>{r=d,m=u,u||(g=!1),H(),q(),h(),u&&window.setTimeout(()=>{e.querySelector(".ms-custom-input")?.focus()},0)},E=async()=>{let d=L();if(!(!d||f)){f=!0,q(),R&&V();try{let u=await t.transport.refreshAdapterModels(d);n&&(n.modelsByAdapter={...n.modelsByAdapter||{},[u.adapterName||d]:u.models||[]}),t.onModelsRefreshed?.(u.adapterName||d,u.models||[]),A(`已刷新 ${d} 模型列表（${(u.models||[]).length} 个）`)}catch(u){A(`刷新模型失败：${u.message}`)}finally{f=!1,q(),R&&V()}}},w=()=>{let d=W.trim().toLowerCase(),u=[];i&&(!d||o.toLowerCase().includes(d)||"默认".includes(d)||"留空".includes(d))&&u.push({type:"empty"});for(let y of I())(!d||y.displayName.toLowerCase().includes(d)||y.value.toLowerCase().includes(d)||y.description.toLowerCase().includes(d)||y.sourceLabel.toLowerCase().includes(d))&&u.push({type:"entry",entry:y});return u},V=()=>{if(!P)return;let d=P.querySelector(".ms-list");if(!d)return;let u=w();if(u.length===0){d.innerHTML=`<div class="ms-empty">未找到匹配「${a(W)}」的模型${v?"，可在下方手动输入自定义 ID":""}</div>`;return}let y={tier:"用户模型档位（自动匹配实际 Harness + 模型）",synced:"已同步可用模型",builtin:"内置与预设模型",custom:"自定义已保存模型"},O=[],U=0,b=null;for(let M of u){if(M.type==="empty"){let j=!m&&r==="",te=U===T;O.push(`
          <button type="button" class="ms-option${j?" is-selected":""}${te?" is-highlighted":""}" data-ms-idx="${U}" data-ms-val="">
            <div class="ms-option-main">
              <span class="ms-option-name">${a(o)}</span>
            </div>
            ${j?'<span class="ms-check">✓</span>':""}
          </button>
        `),U++;continue}let{entry:S}=M;S.group!==b&&(b=S.group,O.push(`<div class="ms-group-label">${a(y[S.group])}</div>`));let _=!m&&r.toLowerCase()===S.value.toLowerCase(),Z=U===T,se=S.tierKey?`<span class="ms-tier-tag tier-badge-${S.tierKey}">${a(S.tierKey.toUpperCase())}</span>`:"";O.push(`
        <button type="button" class="ms-option${_?" is-selected":""}${Z?" is-highlighted":""}" data-ms-idx="${U}" data-ms-val="${a(S.value)}">
          <div class="ms-option-body">
            <div class="ms-option-main">
              ${se}
              <span class="ms-option-name">${a(S.displayName)}</span>
              ${S.subtitle?`<span class="ms-option-id mono">${a(S.subtitle)}</span>`:""}
              <span class="ms-option-source">${a(S.sourceLabel)}</span>
            </div>
            ${S.description?`<div class="ms-option-desc">${a(S.description)}</div>`:""}
          </div>
          ${_?'<span class="ms-check">✓</span>':""}
        </button>
      `),U++}d.innerHTML=O.join(""),d.querySelectorAll("[data-ms-val]").forEach(M=>{M.onclick=()=>{x(M.dataset.msVal??"",!1)}})},$=()=>{if(R){H();return}gn&&gn!==H&&gn(),gn=H,R=!0,W="",T=-1;let d=k(),u=!!d?.capabilities?.supportsDynamicModelSync,y=L();P=document.createElement("div"),P.className="ms-dropdown",P.innerHTML=`
      <div class="ms-search-row">
        <input type="text" class="ms-search-input" placeholder="搜索 ${a(d?.displayName||y||"")} 模型名称或 ID..." />
        ${u?`<button type="button" class="btn btn-xs ms-dropdown-refresh" title="从 ${a(d?.displayName||y)} 重新拉取模型列表">${fe("refresh",12)}</button>`:""}
      </div>
      <div class="ms-list"></div>
      ${v?`
        <div class="ms-footer">
          <button type="button" class="ms-custom-trigger">+ 手动输入自定义模型 ID</button>
        </div>
      `:""}
    `,document.body.appendChild(P),V(),Y(),q();let O=P.querySelector(".ms-search-input");O.oninput=()=>{W=O.value,T=0,V()},O.onkeydown=M=>{let S=w();if(M.key==="ArrowDown")M.preventDefault(),S.length>0&&(T=(T+1)%S.length,V(),P?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(M.key==="ArrowUp")M.preventDefault(),S.length>0&&(T=T<=0?S.length-1:T-1,V(),P?.querySelector(`[data-ms-idx="${T}"]`)?.scrollIntoView({block:"nearest"}));else if(M.key==="Enter"){M.preventDefault();let _=S[T>=0?T:0];_?x(_.type==="empty"?"":_.entry.value,!1):v&&W.trim()&&x(W.trim(),!0)}};let U=P.querySelector(".ms-dropdown-refresh");U&&(U.onclick=()=>{E()});let b=P.querySelector(".ms-custom-trigger");b&&(b.onclick=()=>{let M=W.trim()||r;x(M,!0)}),window.setTimeout(()=>O.focus(),0),document.addEventListener("mousedown",F,!0),document.addEventListener("keydown",K,!0),window.addEventListener("resize",Y)},q=()=>{let u=!!k()?.capabilities?.supportsDynamicModelSync,y=B(r),O="";m?O=`<span class="ms-trigger-text"><span class="ms-option-source">自定义</span><span class="ms-trigger-name mono">${a(r||"手动输入中...")}</span></span>`:r?y?O=`
        <span class="ms-trigger-text">
          ${y.tierKey?`<span class="ms-tier-tag tier-badge-${y.tierKey}">${a(y.tierKey.toUpperCase())}</span>`:""}
          <span class="ms-trigger-name">${a(y.displayName)}</span>
          ${y.subtitle?`<span class="ms-trigger-id mono">${a(y.subtitle)}</span>`:""}
        </span>
      `:O=`<span class="ms-trigger-text"><span class="ms-trigger-name mono">${a(r)}</span><span class="ms-option-source">自定义</span></span>`:O=`<span class="ms-trigger-text ms-trigger-placeholder">${a(i?o:c)}</span>`,e.innerHTML=`
      <div class="ms-control-row">
        <button type="button" class="ms-trigger${R?" is-open":""}" aria-expanded="${R?"true":"false"}">
          ${O}
          <span class="ms-chevron">▾</span>
        </button>
        ${u?`<button type="button" class="btn btn-sm ms-refresh-btn${f?" is-spinning":""}" title="刷新当前运行环境可用模型列表" ${f?"disabled":""}>${fe("refresh",13)}</button>`:""}
      </div>
      ${v&&m?`
        <div class="ms-custom-box">
          <input type="text" class="ms-custom-input" value="${a(r)}" placeholder="输入自定义模型 ID（例如：provider/model-id）" />
          <div class="ms-custom-actions">
            ${p?`
              <label class="checkbox-inline" style="font-size:11px;">
                <input type="checkbox" class="ms-save-custom-cb" ${g?"checked":""} />
                <span>保存到模型表</span>
              </label>
            `:"<span></span>"}
            <button type="button" class="btn btn-xs ms-back-picker-btn">返回列表选择</button>
          </div>
        </div>
      `:""}
    `;let U=e.querySelector(".ms-trigger");U.onclick=()=>$();let b=e.querySelector(".ms-refresh-btn");b&&(b.onclick=()=>{E()});let M=e.querySelector(".ms-custom-input");M&&(M.oninput=()=>{r=M.value.trim(),h()});let S=e.querySelector(".ms-save-custom-cb");S&&(S.onchange=()=>{g=S.checked,h()});let _=e.querySelector(".ms-back-picker-btn");_&&(_.onclick=()=>{m=!1,g=!1,q(),$()})};return q(),{getValue:()=>r.trim(),isCustomValue:()=>m||!!r.trim()&&!C(r.trim()),shouldSaveCustom:()=>m&&g,setState(d){d.boardState!==void 0&&(n=d.boardState),d.adapterName!==void 0&&(s=d.adapterName),d.includeTierOptions!==void 0&&(l=d.includeTierOptions),d.allowEmpty!==void 0&&(i=d.allowEmpty),d.value!==void 0&&(r=d.value,m=!1,g=!1),q(),R&&V()},destroy(){H(),e.innerHTML=""}}}var gr={AutoImplement:"自动开发",PlanOnly:"仅制定方案",Workflow:"工作流编排",Manual:"人工参与"};function Ea(e,t,n){let s=document.getElementById("batchEditModal"),r=document.getElementById("batchEditModalTitle"),i=document.getElementById("batchEditModalSub"),o=document.getElementById("batchEditNotice"),l=document.getElementById("batchEditForm"),v=document.getElementById("bePriority"),p=document.getElementById("bePriorityHint"),c=document.getElementById("beMode"),m=document.getElementById("beWorkflowWrap"),g=document.getElementById("beWorkflowId"),f=document.getElementById("beWorkflowMeta"),R=document.getElementById("beClearWorkflow"),W=document.getElementById("beWorkflowInputsHost"),T=document.getElementById("beAutoMerge"),P=document.getElementById("beRequireWalkthrough"),L=document.getElementById("bePreset"),k=document.getElementById("beParentTask"),D=document.getElementById("beModelMode"),I=document.getElementById("beTierShortcutHost"),B=document.getElementById("beModelCustomWrap"),C=document.getElementById("beAdapter"),h=document.getElementById("beModelSelectorHost"),H=document.getElementById("beModelHint"),F=document.getElementById("beTagMode"),K=document.getElementById("beTagPickerWrap"),Y=document.getElementById("beTagPicker"),x=document.getElementById("bePublishDraftsWrap"),E=document.getElementById("bePublishDrafts"),w=document.getElementById("bePublishDraftsLabel"),V=document.getElementById("beChangeSummary"),$=document.getElementById("submitBatchEditBtn"),q=null,d=[],u="keep",y=null,O=new Set,U=null,b=[],M=[],S=0,_=()=>{let ie=se();return ie.length>0&&ie.every(ee=>!!ee.workflowRunId)},Z=async ie=>{try{let ue=se().some(Be=>Be.executionMode==="Workflow"||!!Be.workflowId),re=c.value==="Workflow"||c.value===""&&ue;m.classList.toggle("hidden",!re);let de=_();if(c.disabled=de,g.disabled=de||R.checked,R.disabled=de||c.value==="Workflow",c.value==="Workflow"&&(R.checked=!1),!re){f.textContent="",W.classList.add("hidden"),W.innerHTML="";return}let ke=++S,Se=ie!==void 0?ie||"":g.value;try{b=await Lt(e,q?.activeRepositoryId)}catch{b=[]}if(ke!==S)return;g.innerHTML=Ct(b,Se,"— 保持各工单原样 —"),g.value=Se;let he=b.find(Be=>Be.canonicalRef===Se);if(f.textContent=he?[he.description,he.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!Se||R.checked){M=[],W.classList.add("hidden"),W.innerHTML="";return}W.classList.remove("hidden"),W.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{M=await At(e,Se)}catch{M=[]}if(ke!==S)return;W.innerHTML=_t(M,{},de,"be"),z()}catch{}},se=()=>d.filter(ie=>ie.status!=="Done"&&ie.status!=="Cancelled"),j=(ie,ee)=>{let ue=ie?.closest(".field");ue&&ue.classList.toggle("is-batch-modified",ee)},te=()=>{if(D.value=u,B.classList.toggle("hidden",u!=="custom"),j(D,u!=="keep"),q){let ee=nt(q),ue=q.config?.defaultModel||"pro";u==="keep"?H.textContent="当前未修改：各工单维持各自原有的运行环境与模型。":u==="default"?H.textContent=`将重置为跟随默认配置（当前：${ee} / ${ue}），后续默认模型变更时未开始工单会自动同步。`:u==="tier"&&y?H.textContent=`将绑定至用户级 ${y.toUpperCase()} 档位，后续档位映射变更时未开始工单会自动同步。`:H.textContent="将统一设为下方指定的具体运行环境与模型。"}Kt(I,q,{adapterName:u==="custom"?C.value:"auto",model:u==="tier"?y||"":u==="custom"&&U?.getValue()||""},{onSelectTier:(ee,ue)=>{u="tier",y=ee,ue.isConfigured||A(`${ee.toUpperCase()} 档位尚未自定义，将按当前默认环境解析`),te(),z()},onOpenTierConfig:n?()=>n():void 0});let ie=I.querySelector(".tier-shortcut-bar");if(ie){let ee=document.createElement("button");ee.type="button",ee.className=`btn btn-xs${u==="keep"?" btn-primary":""}`,ee.textContent=u==="keep"?"✓ 保持原样":"保持原样",ee.onclick=()=>{u="keep",y=null,te(),z()},ie.prepend(ee);let ue=document.createElement("button");ue.type="button",ue.className=`btn btn-xs${u==="default"?" btn-primary":""}`,ue.textContent=u==="default"?"✓ 跟随默认":"跟随默认",ue.onclick=()=>{u="default",y=null,te(),z()},ie.appendChild(ue)}},X=(ie,ee)=>{if(!q)return;let ue=q.modelsByAdapter?.[ie]||[],re=ee||ue[0]?.modelId||"";U?U.setState({boardState:q,adapterName:ie,value:re}):U=ft(h,{transport:e,boardState:q,adapterName:ie,value:re,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{z()}})},oe=()=>{let ie=F.value;if(K.classList.toggle("hidden",!ie),j(F,!!ie),!ie||!q)return;let ee=It(q.snapshot?.tags||[]);if(ee.length===0){Y.innerHTML='<span class="task-id">暂无标签（可在“更多 → 标签管理”创建）</span>';return}Y.innerHTML=ee.map(({tag:ue,depth:re})=>{let de=O.has(ue.id)?"checked":"";return`
        <label class="picker-row" style="padding-left:${re*14+4}px;">
          <input type="checkbox" value="${ue.id}" ${de} />
          <span class="color-dot" style="background:${a(ue.color)};"></span>
          <span>${a(ue.name)}</span>
        </label>
      `}).join(""),Y.querySelectorAll('input[type="checkbox"]').forEach(ue=>{ue.onchange=()=>{let re=Number(ue.value);ue.checked?O.add(re):O.delete(re),z()}})},pe=()=>{let ee={taskIds:se().map(ke=>ke.id)},ue=[],re=v.value.trim();if(re!==""&&(ee.priority=Number(re),ue.push(`优先级 → P${re}`)),j(v,re!==""),c.value){ee.executionMode=c.value;let ke=gr[c.value]||c.value;ue.push(`执行模式 → ${ke}`)}if(j(c,!!c.value),R.checked&&!R.disabled)ee.clearWorkflowId=!0,ee.clearWorkflowInputs=!0,ue.push("清空工作流绑定");else if(g.value&&!m.classList.contains("hidden")&&(ee.workflowId=g.value,ue.push(`工作流 → ${g.value}`),!_())){let ke=zt(ht(W));ke&&(ee.workflowInputs=ke,ue.push(`工作流参数 (${Object.keys(ke).length} 项)`))}if(j(g,!!(g.value||R.checked)),T.value&&(ee.autoMerge=T.value==="true",ue.push(`交付方式 → ${ee.autoMerge?"验证合入主干":"仅保留分支"}`)),j(T,!!T.value),P.value&&(ee.requireWalkthrough=P.value==="true",ue.push(`Walkthrough → ${ee.requireWalkthrough?"必须提交":"不强制"}`)),j(P,!!P.value),u==="default")ee.useDefaultModel=!0,ue.push("模型 → 跟随默认");else if(u==="tier"&&y)ee.adapterName="auto",ee.model=y,ue.push(`模型 → ${y.toUpperCase()} 档位`);else if(u==="custom"){let ke=U?.getValue()?.trim()||"";C.value&&ke&&(ee.adapterName=C.value,ee.model=ke,ue.push(`模型 → ${C.value} / ${ke}`))}L.value&&(ee.verifyPreset=L.value,ue.push(`验证预设 → ${L.value}`)),j(L,!!L.value),k.value==="__clear__"?(ee.clearParentTaskId=!0,ue.push("所属父工单 → 设为顶层")):k.value&&(ee.parentTaskId=Number(k.value),ue.push(`所属父工单 → #${k.value}`)),j(k,!!k.value);let de=F.value;return de==="replace"?(ee.tagIds=[...O],ue.push(`标签覆盖 (${O.size} 项)`)):de==="add"&&O.size>0?(ee.addTagIds=[...O],ue.push(`追加标签 (+${O.size})`)):de==="remove"&&O.size>0&&(ee.removeTagIds=[...O],ue.push(`移除标签 (-${O.size})`)),E.checked&&!x.classList.contains("hidden")&&(ee.publishDrafts=!0,ue.push("同时发布草稿工单")),{payload:ee,labels:ue}},z=()=>{let ie=se(),{labels:ee}=pe();if(ie.length===0){V.textContent="所选工单均已处于终态（已完成/已撤销），无法进行属性编辑。",$.disabled=!0;return}if(ee.length===0){V.textContent=`尚未改动任何字段（共 ${ie.length} 条可编辑工单；仅你修改的字段会被更新，其余维持原样）。`,$.disabled=!0;return}V.textContent=`将更新 ${ie.length} 条工单的 ${ee.length} 项改动：${ee.join(" · ")}（其余字段维持各工单原样）。`,$.disabled=!1};v.oninput=z,c.onchange=()=>{Z(),z()},g.onchange=()=>{Z(g.value),z()},R.onchange=()=>{Z(),z()},W.oninput=z,T.onchange=z,P.onchange=z,L.onchange=z,k.onchange=z,E.onchange=z,D.onchange=()=>{let ie=D.value;if(u=ie,ie==="tier"&&!y?y="pro":ie!=="tier"&&(y=null),ie==="custom"&&q){let ee=C.value||nt(q),ue=q.modelsByAdapter?.[ee]||[];X(ee,U?.getValue()||ue[0]?.modelId||q.config?.defaultModel||"pro")}te(),z()},C.onchange=()=>{let ie=C.value,ee=U?.getValue()||"",ue=q?.modelsByAdapter?.[ie]||[],re=ue.some(de=>de.modelId.toLowerCase()===ee.toLowerCase());X(ie,re?ee:ue[0]?.modelId||ee),z()},F.onchange=()=>{oe(),z()};let J=(ie,ee)=>{q=ie,d=[...ee],u="keep",y=null,O=new Set;let ue=se(),re=d.length-ue.length,de=ue.filter(Ce=>Ce.status==="Draft").length,ke=ue.filter(Ce=>!!Ce.workflowRunId).length;r.textContent=`批量编辑工单（已选 ${d.length} 条）`;let Se=d.slice(0,12).map(Ce=>`#${Ce.id}`).join("、");i.textContent=`${Se}${d.length>12?` 等共 ${d.length} 条`:""} · 未改动的字段将在各工单内维持原样`;let he=[];re>0&&he.push(`包含 ${re} 条已终结工单，提交时将自动跳过，仅更新其余 ${ue.length} 条未终结工单。`),ke>0&&he.push(`其中 ${ke} 条工单已启动工作流实例，执行模式与工作流引用不可更改。`),he.length>0?(o.textContent=`提示：${he.join(" ")}`,o.classList.remove("hidden")):o.classList.add("hidden"),l.reset(),v.value="";let Be=[...new Set(ue.map(Ce=>Ce.priority))];Be.length===1?p.textContent=`当前一致：P${Be[0]}（留空保持原样）`:Be.length>1?p.textContent=`当前混合：P${Math.min(...Be)} ~ P${Math.max(...Be)}（留空保持各自原样）`:p.textContent="留空保持各工单原样",c.value="",g.innerHTML='<option value="">— 保持各工单原样 —</option>',g.value="",R.checked=!1,M=[],T.value="",P.value="",C.innerHTML=(ie.adapters||[]).map(Ce=>`<option value="${a(Ce.name)}">${a(Ce.displayName||Ce.name)} (${Ce.isAvailable?"就绪":"未连"})</option>`).join(""),C.value=nt(ie);let Me=[...new Set(["default",...ie.config?.verifyPresets||[],"skip"])];L.innerHTML=['<option value="">— 保持各工单原样 —</option>',...Me.map(Ce=>`<option value="${a(Ce)}">${Ce==="default"?"默认验证":Ce==="skip"?"跳过验证":a(Ce)}</option>`)].join(""),L.value="";let Ae=new Set(d.map(Ce=>Ce.id)),Ue=(ie.snapshot?.tasks||[]).filter(Ce=>!Ce.isArchived&&!Ae.has(Ce.id)&&Ce.status!=="Cancelled");k.innerHTML=['<option value="">— 保持各工单原样 —</option>','<option value="__clear__">设为顶层工单（清空所属父工单）</option>',...Ue.map(Ce=>`<option value="${Ce.id}">#${Ce.id} [${a(st[Ce.status]||Ce.status)}] ${a(Ce.title)}</option>`)].join(""),k.value="",F.value="",K.classList.add("hidden"),de>0?(x.classList.remove("hidden"),E.checked=!1,w.textContent=`同时发布其中 ${de} 条草稿工单进入调度`):(x.classList.add("hidden"),E.checked=!1),te(),Z(""),z(),Re("batchEditModal")},ae=()=>{U?.destroy(),U=null,d=[],xe("batchEditModal")};return We({id:"batchEditModal",onClose:ae}),document.getElementById("closeBatchEditModalBtn").onclick=ae,document.getElementById("cancelBatchEditBtn").onclick=ae,l.addEventListener("submit",ie=>{ie.preventDefault(),(async()=>{try{let{payload:ee,labels:ue}=pe();if(ee.taskIds.length===0){A("没有可编辑的未终结工单");return}if(ue.length===0){A("请至少修改一个字段后再保存");return}if(u==="custom"){let de=!!U?.isCustomValue(),ke=!!U?.shouldSaveCustom();de&&ke&&ee.adapterName&&ee.model&&await e.saveModel(ee.adapterName,ee.model,ee.model,"批量编辑时保存的自定义模型")}$.disabled=!0,$.textContent="正在应用...";let re=await e.batchUpdateTasks(ee);if(re.failedTasks&&re.failedTasks.length>0){let de=re.failedTasks[0];A(`${re.message}（例如 #${de.taskId}：${de.error}）`)}else A(re.message||`已批量更新 ${re.updatedCount} 条工单`);ae(),await t(re.updatedCount>0)}catch(ee){A(`批量修改失败：${ee.message}`)}finally{$.disabled=!1,$.textContent="应用批量修改"}})()}),{open:J,refresh:ie=>{q=ie,s.classList.contains("hidden")||(U?.setState({boardState:ie}),te())},close:ae}}function Pa(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function Ls(e){return e==null||!Number.isFinite(e)?"-":`${Math.round(e*100)}%`}function Ca(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function La(e){let t=(e||"").toLowerCase();return t==="builtin"?'<span class="tag tag-wf">builtin</span>':t==="verified"?'<span class="tag tag-ok">verified</span>':`<span class="tag tag-warn">${a(e||"draft")}</span>`}function Aa(e){switch(e){case"Pending":return'<span class="tag tag-warn">待审批</span>';case"TrialApproved":return'<span class="tag tag-plan">已准试用</span>';case"Promoted":return'<span class="tag tag-ok">已晋升</span>';case"Rejected":return'<span class="tag tag-err">已拒绝</span>';default:return`<span class="tag">${a(e)}</span>`}}function Ra(e){return e==="CheckPresetProposal"?'<span class="tag tag-warn">CheckPreset 提案</span>':'<span class="tag tag-wf">Draft Brick</span>'}function hr(e,t){let n=e.replace(/\r\n/g,`
`).split(`
`),s=t.replace(/\r\n/g,`
`).split(`
`);if(n.length*s.length>16e4)return[...n.slice(0,120).map((c,m)=>({kind:"del",oldNo:m+1,text:c})),...s.slice(0,120).map((c,m)=>({kind:"add",newNo:m+1,text:c}))];let r=n.length,i=s.length,o=Array.from({length:r+1},()=>new Uint16Array(i+1));for(let c=r-1;c>=0;c--)for(let m=i-1;m>=0;m--)o[c][m]=n[c]===s[m]?o[c+1][m+1]+1:Math.max(o[c+1][m],o[c][m+1]);let l=[],v=0,p=0;for(;v<r&&p<i;)n[v]===s[p]?(l.push({kind:"ctx",oldNo:v+1,newNo:p+1,text:n[v]}),v++,p++):o[v+1][p]>=o[v][p+1]?(l.push({kind:"del",oldNo:v+1,text:n[v]}),v++):(l.push({kind:"add",newNo:p+1,text:s[p]}),p++);for(;v<r;)l.push({kind:"del",oldNo:v+1,text:n[v]}),v++;for(;p<i;)l.push({kind:"add",newNo:p+1,text:s[p]}),p++;return l}function vr(e,t){if(e===null)return`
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
    `;let n=hr(e,t),s=n.filter(i=>i.kind==="add").length,r=n.filter(i=>i.kind==="del").length;return`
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
  `}function Da(e,t={}){let n=document.getElementById("brickDraftModal"),s=document.getElementById("closeBrickDraftModalBtn"),r=document.getElementById("brickDraftRefreshBtn"),i=document.getElementById("brickTabCatalogBtn"),o=document.getElementById("brickTabDraftsBtn"),l=document.getElementById("brickTabPromotionsBtn"),v=document.getElementById("brickDraftTabBadge"),p=document.getElementById("brickPromoTabBadge"),c=document.getElementById("brickDraftModalBody"),m="bricks",g=!1,f=[],R="",W="",T="",P=!1,L=!1,k=null,D=new Map,I=[],B="",C="",h=null,H="diff",F="repo",K=!1,Y=null,x=[],E=null,w=0,V=0,$=()=>{i.classList.toggle("active",m==="bricks"),o.classList.toggle("active",m==="drafts"),l.classList.toggle("active",m==="promotions");let M=I.filter(S=>S.approvalStatus==="Pending").length;v.textContent=String(M),v.classList.toggle("hidden",M===0),t.onPendingCountChanged?.(M),p.textContent=String(x.length),p.classList.toggle("hidden",x.length===0)},q=async M=>{if(D.has(M))return D.get(M);let S=w;try{let _=await e.getBrick(M);return S!==w?null:(D.set(M,_),_)}catch{return null}},d=()=>{let M=R.trim().toLowerCase(),S=[...new Set(f.map(z=>z.brick?.phase).filter(z=>!!z))].sort(),_=f.filter(z=>W&&z.layer!==W||T&&(z.brick?.phase||"")!==T?!1:M?[z.canonicalRef,z.bareId,z.name,z.description,z.brick?.phase||"",...z.brick?.tags||[],...z.brick?.capabilities||[]].join(" ").toLowerCase().includes(M):!0);k&&!_.some(z=>z.canonicalRef===k)?k=_[0]?.canonicalRef??null:!k&&_.length>0&&(k=_[0].canonicalRef);let Z=_.find(z=>z.canonicalRef===k)??null,se=Z?D.get(Z.canonicalRef)??null:null,j=_.length>0?_.map(z=>{let J=z.canonicalRef===k,ae=z.analytics,G=ae?ae.totalInputTokens+ae.totalOutputTokens:0;return`
            <button type="button" class="wf-lib-item ${J?"is-selected":""}" data-brick-ref="${a(z.canonicalRef)}">
              <div class="wf-lib-item-top">
                <strong class="wf-lib-item-name">${a(z.name||z.bareId)}</strong>
                <span class="action-bar" style="gap:3px;">${Ca(z.layer)}${La(z.trustLevel)}</span>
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
                <span>通过率 <strong>${ae&&ae.invocationCount>0?Ls(ae.passRate):"-"}</strong></span>
                <span>均耗 <strong>${ae?.averageDurationSeconds?Ke(ae.averageDurationSeconds):"-"}</strong></span>
                <span>Token <strong>${G>0?Pa(G):"-"}</strong></span>
              </div>
            </button>
          `}).join(""):'<div class="empty-col" style="padding:18px;">未匹配到符合条件的 Brick 积木。</div>',te='<div class="empty-col" style="padding:20px;">选择左侧一个 Brick 查看能力声明、契约参数、历史统计与 YAML 源码。</div>';if(Z){let z=se?.analytics??Z.analytics,J=Z.brick,ae=z?z.totalInputTokens+z.totalOutputTokens:0,G=Object.entries(Z.inputs||{});te=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(Z.name||Z.bareId)}</strong>
              ${Ca(Z.layer)}
              ${La(Z.trustLevel)}
              ${J?.phase?`<span class="tag tag-plan">阶段: ${a(J.phase)}</span>`:""}
              ${Z.hasCommandVerify?'<span class="tag tag-warn">含 verify(command)</span>':""}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">${a(Z.canonicalRef)} · sha:${a(dt(Z.sourceSha256))}</div>
            ${Z.description?`<div class="text-muted" style="font-size:12px;margin-top:4px;">${a(Z.description)}</div>`:""}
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
            <strong class="l4-kpi-val">${z&&z.invocationCount>0?Ls(z.passRate):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">平均耗时</span>
            <strong class="l4-kpi-val">${z?.averageDurationSeconds?Ke(z.averageDurationSeconds):"-"}</strong>
          </div>
          <div class="l4-kpi-card">
            <span class="l4-kpi-label">累计 Token / 费用</span>
            <strong class="l4-kpi-val">${ae>0?Pa(ae):"0"}${z&&z.totalEstimatedCostUsd>0?` · $${z.totalEstimatedCostUsd.toFixed(3)}`:""}</strong>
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
              <div class="l4-chip-wrap">${(Z.exits||[]).length>0?Z.exits.map(ie=>`<span class="tag mono">${a(ie)}</span>`).join(""):'<span class="text-faint">无</span>'}</div>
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
      `}let X=c.querySelector("#brickCatalogList"),oe=c.querySelector("#brickCatalogInspector");if(!c.querySelector("#brickCatalogFilterBar")||!X||!oe){c.innerHTML=`
        <div class="l4-filter-bar" id="brickCatalogFilterBar">
          <input type="text" id="brickSearchInput" value="${a(R)}" placeholder="搜索 Brick 名称 / 标签 / 能力 / 阶段..." style="flex:1;min-width:180px;" />
          <select id="brickLayerSel" class="inline-select">
            <option value="">全部层级</option>
            <option value="Builtin" ${W==="Builtin"?"selected":""}>Builtin 内置</option>
            <option value="Global" ${W==="Global"?"selected":""}>Global 用户</option>
            <option value="Repo" ${W==="Repo"?"selected":""}>Repo 仓库</option>
          </select>
          <select id="brickPhaseSel" class="inline-select">
            <option value="">全部阶段</option>
            ${S.map(ee=>`<option value="${a(ee)}" ${T===ee?"selected":""}>${a(ee)}</option>`).join("")}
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
      `;let z=c.querySelector("#brickSearchInput");z&&(z.oninput=()=>{R=z.value,d()});let J=c.querySelector("#brickLayerSel");J&&(J.onchange=()=>{W=J.value,d()});let ae=c.querySelector("#brickPhaseSel");ae&&(ae.onchange=()=>{T=ae.value,d()});let G=c.querySelector("#brickShadowedCb");G&&(G.onchange=()=>{P=G.checked,U()});let ie=c.querySelector("#brickDisabledCb");ie&&(ie.onchange=()=>{L=ie.checked,U()}),X=c.querySelector("#brickCatalogList"),oe=c.querySelector("#brickCatalogInspector")}else{let z=c.querySelector("#brickPhaseSel");if(z){let J=["",...S],ae=Array.from(z.options).map(G=>G.value);(J.length!==ae.length||J.some((G,ie)=>G!==ae[ie]))&&(z.innerHTML=`<option value="">全部阶段</option>${S.map(G=>`<option value="${a(G)}" ${T===G?"selected":""}>${a(G)}</option>`).join("")}`),z.value=T}}if(X.innerHTML=j,oe.innerHTML=te,X.querySelectorAll("[data-brick-ref]").forEach(z=>{z.onclick=()=>{let J=z.dataset.brickRef||"";if(J&&(k=J,d(),!D.has(J))){let ae=w;q(J).then(G=>{G&&ae===w&&m==="bricks"&&k===J&&d()})}}}),Z&&!se){let z=Z.canonicalRef,J=w;q(z).then(ae=>{ae&&J===w&&m==="bricks"&&k===z&&d()})}oe.querySelector("#brickCopyRefBtn")?.addEventListener("click",()=>{Z&&Oe(Z.canonicalRef,"已复制 Brick 引用")}),oe.querySelector("#brickOpenStudioBtn")?.addEventListener("click",()=>{Z&&(b(),t.onOpenWorkflowStudio?.(Z.canonicalRef))}),oe.querySelector("#brickCopyYamlBtn")?.addEventListener("click",()=>{se?.yamlContent&&Oe(se.yamlContent,"已复制 Brick YAML")})},u=()=>{let M=I.filter(X=>!(B&&X.assetKind!==B||C&&X.approvalStatus!==C));h&&!M.some(X=>X.draftId===h)?h=M[0]?.draftId??null:!h&&M.length>0&&(h=M.find(X=>X.approvalStatus==="Pending")?.draftId??M[0].draftId);let S=M.find(X=>X.draftId===h)??null,_=S&&S.assetKind==="Brick"?f.find(X=>X.bareId===S.bareId&&!X.shadowedBy)??f.find(X=>X.bareId===S.bareId)??null:null,Z=_?D.get(_.canonicalRef)??null:null;_&&!Z&&q(_.canonicalRef).then(()=>{m==="drafts"&&h===S?.draftId&&u()});let se=Y?`<div class="banner banner-err">${a(Y)}</div>`:M.length>0?M.map(X=>{let oe=X.draftId===h,pe=X.approvalStatus==="Pending";return`
              <button type="button" class="wf-lib-item ${oe?"is-selected":""}${pe?" is-approval-item":""}" data-draft-id="${a(X.draftId)}">
                <div class="wf-lib-item-top">
                  <strong class="wf-lib-item-name">${a(X.bareId)}</strong>
                  ${Aa(X.approvalStatus)}
                </div>
                <div class="wf-lib-item-ref mono">${a(X.draftId)}</div>
                <div class="wf-lib-item-badges">
                  ${Ra(X.assetKind)}
                  ${X.sourceTaskId?`<span class="tag">#${X.sourceTaskId}</span>`:""}
                  <span class="text-faint mono" style="font-size:10px;">sha:${a(dt(X.contentSha256))}</span>
                </div>
              </button>
            `}).join(""):'<div class="empty-col" style="padding:18px;">暂无待审或历史草稿资产（Draft Brick / CheckPresetProposal）。</div>',j='<div class="empty-col" style="padding:20px;">选择左侧一条草稿资产查看内容 Diff 并进行轻量独立审批。</div>';if(S){let X=S.approvalStatus==="Pending",oe=S.approvalStatus==="Pending"||S.approvalStatus==="TrialApproved",pe=S.approvalStatus==="Pending"||S.approvalStatus==="TrialApproved",z=S.assetKind==="Brick",J=H==="diff";j=`
        <div class="l4-detail-head">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong>${a(S.bareId)}</strong>
              ${Ra(S.assetKind)}
              ${Aa(S.approvalStatus)}
            </div>
            <div class="mono text-faint" style="font-size:11px;margin-top:3px;">
              ${a(S.draftId)} · SHA-256: <button type="button" class="btn btn-ghost btn-xs mono" id="draftCopyShaBtn" title="复制完整 SHA-256">${a(dt(S.contentSha256))}</button>
              · 创建于 ${a(De(S.createdAtUtc))}
            </div>
            <div class="action-bar" style="gap:6px;margin-top:4px;font-size:11px;">
              ${S.sourceTaskId?`<button type="button" class="btn btn-xs" id="draftOpenTaskBtn">来源工单 #${S.sourceTaskId}</button>`:""}
              ${S.sourceRunId?`<span class="tag mono">来源运行: ${a(S.sourceRunId)}</span>`:""}
              ${S.approvedBy?`<span class="text-faint">审批人: ${a(S.approvedBy)} ${S.approvedAtUtc?`(${a(De(S.approvedAtUtc))})`:""}</span>`:""}
            </div>
          </div>
        </div>

        ${S.approvalStatus==="Promoted"&&S.promotedTargetRef?`
          <div class="banner banner-info" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span>✓ 已晋升至受信任库：<code>${a(S.promotedTargetRef)}</code></span>
            ${z&&t.onOpenWorkflowStudio?'<button type="button" class="btn btn-xs" id="draftOpenPromotedBtn">在 Studio 打开</button>':""}
          </div>
        `:""}

        ${X||oe||pe?`
          <div class="l4-approval-strip">
            <div class="l4-approval-strip-info">
              <strong>轻量独立审批</strong>
              <span class="text-faint">校验内容指纹 <code>${a(dt(S.contentSha256))}</code>，点击即生效（无重型弹窗打断）。</span>
            </div>
            <div class="action-bar" style="gap:6px;flex-wrap:wrap;">
              ${X?`<button type="button" class="btn btn-sm" id="draftApproveTrialBtn" ${K?"disabled":""}>✓ 批准试用</button>`:""}
              ${oe?`
                ${z?`
                  <select id="draftTargetLayerSel" class="inline-select" title="晋升目标层" ${K?"disabled":""}>
                    <option value="repo" ${F==="repo"?"selected":""} ${g?"":"disabled"}>晋升至 Repo 层</option>
                    <option value="global" ${F==="global"||!g?"selected":""}>晋升至 Global 层</option>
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
          ${J?vr(Z?.yamlContent??null,S.contentText):`<pre class="l4-code-pre mono">${a(S.contentText)}</pre>`}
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
    `,c.querySelector("#draftKindSel")?.addEventListener("change",X=>{B=X.target.value,u()}),c.querySelector("#draftStatusSel")?.addEventListener("change",X=>{C=X.target.value,u()}),c.querySelectorAll("[data-draft-id]").forEach(X=>{X.onclick=()=>{h=X.dataset.draftId||null,u()}}),!S)return;c.querySelector("#draftCopyShaBtn")?.addEventListener("click",()=>{Oe(S.contentSha256,"已复制草稿 SHA-256 指纹")}),c.querySelector("#draftCopyContentBtn")?.addEventListener("click",()=>{Oe(S.contentText,"已复制草稿内容")}),c.querySelector("#draftViewDiffBtn")?.addEventListener("click",()=>{H="diff",u()}),c.querySelector("#draftViewRawBtn")?.addEventListener("click",()=>{H="raw",u()}),c.querySelector("#draftOpenTaskBtn")?.addEventListener("click",()=>{S.sourceTaskId&&(b(),t.onOpenTaskDetail?.(S.sourceTaskId))}),c.querySelector("#draftOpenPromotedBtn")?.addEventListener("click",()=>{S.promotedTargetRef&&(b(),t.onOpenWorkflowStudio?.(S.promotedTargetRef))}),c.querySelector("#draftTargetLayerSel")?.addEventListener("change",X=>{F=X.target.value==="global"?"global":"repo"});let te=async(X,oe)=>{if(!K){K=!0,u();try{await oe(),Ft(),D.clear(),A(X),await U(),await t.onLibraryChanged?.()}catch(pe){A(`操作失败：${pe.message}`,{isError:!0})}finally{K=!1,n.classList.contains("hidden")||O()}}};c.querySelector("#draftApproveTrialBtn")?.addEventListener("click",()=>{te(`已批准试用草稿 ${S.bareId}`,()=>e.approveDraftForTrial(S.draftId,{expectedContentSha256:S.contentSha256}))}),c.querySelector("#draftPromoteBtn")?.addEventListener("click",()=>{let X=S.assetKind==="Brick"?g?F:"global":"repo";te(`已晋升 ${S.bareId} 至受信任库`,()=>e.promoteDraft(S.draftId,{expectedContentSha256:S.contentSha256,targetLayer:X}))}),c.querySelector("#draftRejectBtn")?.addEventListener("click",()=>{te(`已拒绝草稿 ${S.bareId}`,()=>e.rejectDraft(S.draftId))})},y=()=>{if(E){c.innerHTML=`<div class="banner banner-err">读取 Splice 沉淀建议失败：${a(E)}</div>`;return}if(x.length===0){c.innerHTML=`
        <div class="empty-col" style="padding:28px;">
          <div style="font-weight:600;margin-bottom:4px;">暂无 Splice 沉淀建议（SplicePromotionCandidates）</div>
          <div class="text-faint" style="font-size:12px;">
            当某块 Brick 在运行期热插桩（wf splice）中高频出现且插桩后完成率较高时，系统会自动聚合推荐将其沉淀为固化模板或 Recipe（不污染文本经验表）。
          </div>
        </div>
      `;return}c.innerHTML=`
      <div class="l4-promo-list">
        ${x.map(M=>`
          <div class="l4-promo-card">
            <div class="l4-promo-head">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag tag-wf mono">⚡ ${a(M.operation)}</span>
                <strong class="mono">${a(M.brickRef)}</strong>
                <span class="tag">锚点: <code>${a(M.anchorStepId)}${M.anchorExit?`:${a(M.anchorExit)}`:""}</code></span>
              </div>
              <div class="action-bar" style="gap:5px;">
                <span class="tag tag-ok">插桩后完成率 ${Ls(M.postSpliceCompletionRate)} (${M.postSpliceCompletedRunCount}/${M.distinctRunCount})</span>
                <span class="tag">${M.spliceCount} 次 / ${M.distinctTaskCount} 工单</span>
              </div>
            </div>
            <div class="l4-promo-rec">${a(M.recommendation)}</div>
            ${M.workflowIds.length>0?`
              <div class="l4-chip-wrap" style="margin-top:6px;">
                <span class="text-faint" style="font-size:11px;">关联模板：</span>
                ${M.workflowIds.map(S=>`<button type="button" class="btn btn-xs mono" data-promo-wf="${a(S)}">${a(S)}</button>`).join("")}
              </div>
            `:""}
            ${M.sampleReasons.length>0?`
              <div class="l4-promo-reasons">
                <span class="text-faint" style="font-size:11px;">典型插桩原因：</span>
                ${M.sampleReasons.map(S=>`<span class="tag">${a(S)}</span>`).join("")}
              </div>
            `:""}
          </div>
        `).join("")}
      </div>
    `,c.querySelectorAll("[data-promo-wf]").forEach(M=>{M.onclick=()=>{let S=M.dataset.promoWf;S&&(b(),t.onOpenWorkflowStudio?.(S))}})},O=()=>{$(),m==="bricks"?d():m==="drafts"?u():y()},U=async()=>{let M=++w,[S,_,Z]=await Promise.allSettled([e.listBricks({includeShadowed:P,includeDisabled:L}),e.listDrafts({limit:100}),e.getWorkflowAnalytics({carrier:"all",limit:100})]);if(M===w){if(S.status==="fulfilled"&&(f=Array.isArray(S.value?.bricks)?S.value.bricks:[],g=!!S.value?.hasRepoLibrary,g||(F="global")),_.status==="fulfilled")I=Array.isArray(_.value?.drafts)?_.value.drafts:[],Y=null;else{I=[];let se=_.reason?.message||String(_.reason||"");Y=se.includes("仓库")?"请先选择或关联一个仓库以管理仓外草稿审批。":se}Z.status==="fulfilled"?(x=Array.isArray(Z.value?.splicePromotionCandidates)?Z.value.splicePromotionCandidates:[],E=null):(x=[],E=Z.reason?.message||String(Z.reason||"")),O()}},b=()=>{xe("brickDraftModal")};return We({id:"brickDraftModal",onClose:b}),s.onclick=b,r.onclick=()=>{D.clear(),U()},i.onclick=()=>{m="bricks",O()},o.onclick=()=>{m="drafts",O()},l.onclick=()=>{m="promotions",O()},{async open(M){M&&(m=M),Re("brickDraftModal"),c.innerHTML='<div class="empty-col" style="padding:24px;">正在加载 Brick 目录、待审草稿与沉淀建议…</div>';try{await U()}catch(S){A(`打开 Brick 与草稿面板失败：${S.message}`)}},async refreshBadge(){let M=++V;try{let S=await e.listDrafts({status:"Pending",limit:50});if(M!==V)return;let _=Array.isArray(S?.drafts)?S.drafts.length:0;t.onPendingCountChanged?.(_)}catch{if(M!==V)return;t.onPendingCountChanged?.(0)}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(K)return;let M=document.activeElement;if(M&&M.id==="brickSearchInput"){await this.refreshBadge();return}await U()}},resetCaches(){w++,V++,f=[],I=[],x=[],D.clear(),k=null,h=null,Y=null,E=null},close:b}}function Ha(e,t){let n=(t||"").trim().replace(/^<|>$/g,"");if(!n||n.startsWith("#")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)||n.startsWith("//"))return null;let s=n.split("#")[0].split("?")[0].replace(/\\/g,"/");if(!s)return null;let r=(e||"").replace(/\\/g,"/").split("/").filter(Boolean);r.length>0&&r.pop();let i=s.startsWith("/")?s.slice(1).split("/"):[...r,...s.split("/")],o=[];for(let l of i)if(!(!l||l===".")){if(l===".."){if(o.length===0)return null;o.pop();continue}o.push(l)}return o.length>0?o.join("/"):null}function Wa(e){let t=(e||"").trim();return/^https?:\/\//i.test(t)||/^mailto:/i.test(t)}function sn(e,t){let n=[],s=e.replace(/`([^`\n]+)`/g,(i,o)=>{let l=n.length;return n.push(`<code>${a(o)}</code>`),`\0CODE${l}\0`}),r=[];return s=s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,l,v)=>{let p=r.length,c=Ha(t,l),m=a(o||""),g=v?` title="${a(v)}"`:"";return c?r.push(`<span class="md-img-wrap"><img class="md-img" data-md-rel-img="${a(c)}" alt="${m}"${g} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):Wa(l)?r.push(`<span class="md-img-wrap"><img class="md-img" src="${a(l)}" alt="${m}"${g} loading="lazy" />${m?`<span class="md-img-caption">${m}</span>`:""}</span>`):r.push(`<span class="md-broken-ref">[图片: ${m||a(l)}]</span>`),`\0MEDIA${p}\0`}),s=s.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(i,o,l,v)=>{let p=r.length,c=a(o),m=v?` title="${a(v)}"`:"",g=Ha(t,l);return g?r.push(`<a href="#" class="md-rel-link" data-md-rel-link="${a(g)}"${m}>${c}</a>`):Wa(l)?r.push(`<a href="${a(l)}" target="_blank" rel="noopener noreferrer"${m}>${c}</a>`):l.startsWith("#")?r.push(`<a href="${a(l)}"${m}>${c}</a>`):r.push(`<span class="md-file-ref"${m}>${c} <span class="text-faint mono">(${a(l)})</span></span>`),`\0MEDIA${p}\0`}),s=a(s),s=s.replace(/\*\*([^*\n]+)\*\*/g,"<strong>$1</strong>"),s=s.replace(/__([^_\n]+)__/g,"<strong>$1</strong>"),s=s.replace(/~~([^~\n]+)~~/g,"<del>$1</del>"),s=s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,"$1<em>$2</em>"),s=s.replace(/\u0000MEDIA(\d+)\u0000/g,(i,o)=>r[Number(o)]||""),s=s.replace(/\u0000CODE(\d+)\u0000/g,(i,o)=>n[Number(o)]||""),s}function As(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Fa(e){let t=e.trim();if(!t.includes("|")||!t.includes("-"))return!1;let n=As(t);return n.length>0&&n.every(s=>/^:?-{3,}:?$/.test(s))}function Gt(e,t={}){let n=t.currentRelativePath,s=(e||"").replace(/\r\n/g,`
`).split(`
`),r=[],i=0;for(;i<s.length;){let o=s[i];if(!o.trim()){i++;continue}let l=o.match(/^\s*(`{3,}|~{3,})\s*([^\s`]*)\s*$/);if(l){let c=l[1],m=l[2]||"",g=[];for(i++;i<s.length&&!new RegExp(`^\\s*${c[0]}{${c.length},}\\s*$`).test(s[i]);)g.push(s[i]),i++;i<s.length&&i++;let f=m?`<div class="md-code-head"><span>${a(m)}</span></div>`:"";r.push(`<div class="md-code-block">${f}<pre><code>${a(g.join(`
`))}</code></pre></div>`);continue}let v=o.match(/^(#{1,6})\s+(.+?)\s*#*$/);if(v){let c=v[1].length;r.push(`<h${c}>${sn(v[2],n)}</h${c}>`),i++;continue}if(/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(o)){r.push("<hr />"),i++;continue}if(/^\s*>\s?/.test(o)){let c=[];for(;i<s.length&&/^\s*>\s?/.test(s[i]);)c.push(s[i].replace(/^\s*>\s?/,"")),i++;let m=c[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);if(m){let g=m[1].toUpperCase(),f={NOTE:"说明",TIP:"提示",IMPORTANT:"重要",WARNING:"注意",CAUTION:"警告"},R=[m[2],...c.slice(1)].filter(Boolean).join(`
`);r.push(`<div class="md-alert md-alert-${g.toLowerCase()}"><div class="md-alert-title">${f[g]||g}</div><div class="md-alert-body">${Gt(R,t)}</div></div>`)}else r.push(`<blockquote>${Gt(c.join(`
`),t)}</blockquote>`);continue}if(o.includes("|")&&i+1<s.length&&Fa(s[i+1])){let c=As(o);i+=2;let m=[];for(;i<s.length&&s[i].trim()&&s[i].includes("|");)m.push(As(s[i])),i++;let g=c.map(R=>`<th>${sn(R,n)}</th>`).join(""),f=m.map(R=>`<tr>${c.map((W,T)=>`<td>${sn(R[T]??"",n)}</td>`).join("")}</tr>`).join("");r.push(`<div class="md-table-wrap"><table class="md-table"><thead><tr>${g}</tr></thead><tbody>${f}</tbody></table></div>`);continue}if(/^\s*[-*+]\s+/.test(o)){let c=[];for(;i<s.length&&/^\s*[-*+]\s+/.test(s[i]);){let m=s[i].replace(/^\s*[-*+]\s+/,""),g=m.match(/^\[( |x|X)\]\s+(.*)$/);if(g){let f=g[1].toLowerCase()==="x";c.push(`<li class="md-task-item"><input type="checkbox" disabled ${f?"checked":""} /> <span>${sn(g[2],n)}</span></li>`)}else c.push(`<li>${sn(m,n)}</li>`);i++}r.push(`<ul>${c.join("")}</ul>`);continue}if(/^\s*\d+\.\s+/.test(o)){let c=[];for(;i<s.length&&/^\s*\d+\.\s+/.test(s[i]);){let m=s[i].replace(/^\s*\d+\.\s+/,"");c.push(`<li>${sn(m,n)}</li>`),i++}r.push(`<ol>${c.join("")}</ol>`);continue}let p=[];for(;i<s.length&&s[i].trim()&&!/^\s*(`{3,}|~{3,})/.test(s[i])&&!/^#{1,6}\s+/.test(s[i])&&!/^\s*>\s?/.test(s[i])&&!/^\s*[-*+]\s+/.test(s[i])&&!/^\s*\d+\.\s+/.test(s[i])&&!/^\s*(?:---+|\*\*\*+|___+)\s*$/.test(s[i])&&!(s[i].includes("|")&&i+1<s.length&&Fa(s[i+1]));)p.push(s[i]),i++;r.push(`<p>${p.map(c=>sn(c,n)).join("<br/>")}</p>`)}return r.join(`
`)}function an(e){return!Number.isFinite(e)||e<=0?"0":e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(Math.round(e))}function yr(e){let t=new Map,n=[...e].sort((i,o)=>{let l=i.delegationDepth??0,v=o.delegationDepth??0;return l!==v?l-v:new Date(o.createdAtUtc).getTime()-new Date(i.createdAtUtc).getTime()});for(let i of n)t.set(i.runId,{run:i,depth:Math.max(0,i.delegationDepth??0),children:[]});let s=[];for(let i of t.values()){let o=i.run.parentRunId?.trim();o&&o!==i.run.runId&&t.has(o)?t.get(o).children.push(i):s.push(i)}let r=i=>{i.sort((o,l)=>new Date(l.run.createdAtUtc).getTime()-new Date(o.run.createdAtUtc).getTime());for(let o of i)r(o.children)};return r(s),s}function qa(e,t=0){let n=[];for(let s of e)n.push({run:s.run,indent:t,childCount:s.children.length}),s.children.length>0&&n.push(...qa(s.children,t+1));return n}function Oa(e){let t=(e||"").trim();return t?t.includes("degraded")?`<span class="tag tag-warn" title="委派调度已降级">${a(t)}</span>`:`<span class="tag tag-wf">${a(t)}</span>`:'<span class="tag">dispatch:default</span>'}function Na(e){let t=(e||"").trim();return t?t.includes("best_effort")||t.includes("dirty")?`<span class="tag tag-warn" title="隔离降级为尽力而为">${a(t)}</span>`:`<span class="tag tag-ok">${a(t)}</span>`:'<span class="tag">isolation:default</span>'}function br(e){let t=Object.entries(e);return t.length===0?"":`
    <div class="l4-brief-kv-grid">
      ${t.map(([n,s])=>{let r="";return typeof s=="string"?r=`<div class="l4-brief-val">${a(s)}</div>`:typeof s=="number"||typeof s=="boolean"?r=`<div class="l4-brief-val mono">${a(String(s))}</div>`:Array.isArray(s)?r=s.length>0?`<ul class="l4-brief-list">${s.slice(0,12).map(i=>`<li>${a(typeof i=="string"?i:JSON.stringify(i))}</li>`).join("")}</ul>`:'<span class="text-faint">[]</span>':s&&typeof s=="object"?r=`<pre class="l4-brief-inline-json mono">${a(JSON.stringify(s,null,2))}</pre>`:r='<span class="text-faint">-</span>',`
          <div class="l4-brief-kv-card">
            <div class="l4-brief-k mono">${a(n)}</div>
            ${r}
          </div>
        `}).join("")}
    </div>
  `}function wr(e,t){if(!e||!e.hasMarkdown&&!e.hasJson)return`
      <div class="section">
        <div class="section-head"><h3>Decision Brief 预览</h3></div>
        <div class="text-faint" style="font-size:11.5px;">该只读委派尚未产出 <code>decision-brief.md</code> 或 <code>decision-brief.json</code>。</div>
      </div>
    `;let n=t==="json"?e.hasJson?"json":"md":e.hasMarkdown?"md":"json",s=n==="md"&&e.markdownTruncated||n==="json"&&e.jsonTruncated?'<span class="tag tag-warn">已按安全上限截断预览</span>':"",r=e.parsedJson&&typeof e.parsedJson=="object"?br(e.parsedJson):"",i=n==="md"&&e.markdownPreview?`<div class="l4-brief-md">${Gt(e.markdownPreview)}</div>`:`<pre class="l4-code-pre mono">${a(e.jsonPreview||e.markdownPreview||"")}</pre>`;return`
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
  `}function Ua(e,t={}){let n=document.getElementById("delegatedWorkflowModal"),s=document.getElementById("closeDelegatedModalBtn"),r=document.getElementById("wfdRefreshBtn"),i=document.getElementById("wfdActiveOnlyCb"),o=document.getElementById("wfdTreeList"),l=document.getElementById("wfdDetailHost"),v=[],p=null,c=null,m="md",g=0,f=0,R=0,W=!1,T=B=>{let C=B.filter(h=>!h.isTerminal).length;t.onCountsChanged?.(C)},P=()=>{let B=i.checked?v.filter(h=>!h.isTerminal):v;if(B.length===0){o.innerHTML=`<div class="empty-col" style="padding:16px;">${i.checked?"暂无活跃的只读委派（wfd_*）。取消勾选“仅看活跃”可查看近期历史。":"暂无只读委派记录（wfd_*）。组长通过 <code>agentboard wf delegate</code> 发起探索与对抗评审后将在此展示。"}</div>`;return}let C=qa(yr(B));o.innerHTML=C.map(({run:h,indent:H,childCount:F})=>{let K=tn(h.status),Y=p===h.runId,x=(h.totalInputTokens||0)+(h.totalOutputTokens||0),E=h.allocatedMaxTokens||0,w=E>0?`${an(x)}/${an(E)}`:an(x),V=Math.min(H,3)*14;return`
        <button type="button" class="wf-lib-item l4-wfd-tree-item ${Y?"is-selected":""}" data-wfd-run="${a(h.runId)}" style="margin-left:${V}px;">
          <div class="wf-lib-item-top">
            <span style="display:flex;align-items:center;gap:4px;min-width:0;">
              ${H>0?'<span class="text-faint mono">└</span>':""}
              <span class="tag tag-wf mono">D${h.delegationDepth??0}</span>
              <strong class="wf-lib-item-name">${a(h.workflowName||yt(h.workflowId))}</strong>
            </span>
            <span class="tag ${K.cls}">${a(K.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(h.runId)}${F>0?` · ${F} 子委派`:""}</div>
          <div class="wf-lib-item-badges">
            ${Oa(h.effectiveDispatchMode)}
            ${Na(h.isolationGuarantee)}
            <span class="tag ${h.budgetExceededTriggered?"tag-err":""}" title="Token 用量">Tok ${a(w)}</span>
          </div>
        </button>
      `}).join(""),o.querySelectorAll("[data-wfd-run]").forEach(h=>{h.onclick=()=>{let H=h.dataset.wfdRun;H&&k(H)}})},L=()=>{if(!c?.run){l.innerHTML='<div class="empty-col" style="padding:22px;">选择左侧一条只读委派（wfd_*）查看多级树血缘、隔离担保、预算用量与 Decision Brief 预览。</div>';return}let B=c,C=B.run,h=tn(C.status),H=(C.totalInputTokens||0)+(C.totalOutputTokens||0),F=C.totalCachedTokens||0,K=C.allocatedMaxTokens||0,Y=K>0?Math.min(100,Math.round(H/K*100)):0,x=C.totalEstimatedCostUsd||0,E=C.allocatedMaxCostUsd||0,w=Array.isArray(B.executions)?B.executions:[],V=Array.isArray(B.descendants)?B.descendants:[],$=w.slice(-15).reverse().map(d=>{let u=bt(d.status),y=d.endedAtUtc?Ke(Math.max(0,(new Date(d.endedAtUtc).getTime()-new Date(d.startedAtUtc).getTime())/1e3)):"进行中",O=d.error||d.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${u.cls}">${u.icon} ${a(d.stepId)}</span>
          <span class="tag">${a(d.stepKind)}</span>
          ${d.model?`<span class="tag mono">${a(d.model)}</span>`:""}
          ${d.verdict?`<span class="tag tag-plan">结论:${a(d.verdict)}</span>`:""}
          <span class="text-faint wf-exec-dur">${a(y)}</span>
          ${O?`<div class="wf-exec-note">${a(O)}</div>`:""}
        </div>
      `}).join(""),q=V.length>0?`
        <div class="section">
          <div class="section-head"><h3>下级对抗/探索子委派 (${V.length})</h3></div>
          <div class="l4-descendant-list">
            ${V.map(d=>{let u=tn(d.status),y=(d.totalInputTokens||0)+(d.totalOutputTokens||0);return`
                <button type="button" class="l4-descendant-row" data-jump-wfd="${a(d.runId)}">
                  <span class="tag tag-wf mono">D${d.delegationDepth??0}</span>
                  <strong class="mono">${a(d.runId)}</strong>
                  <span class="text-muted">${a(d.workflowName||yt(d.workflowId))}</span>
                  <span class="tag ${u.cls}" style="margin-left:auto;">${a(u.label)}</span>
                  <span class="text-faint mono" style="font-size:10.5px;">${an(y)} tok</span>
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
          ${C.isTerminal?"":`<button type="button" class="btn btn-danger btn-xs" id="wfdCancelRunBtn" ${W?"disabled":""}>✕ 取消委派</button>`}
        </div>
      </div>

      ${B.dirtyWorkspaceWarning?'<div class="banner banner-warn">⚠ 写忙诚实降级（dirtyWorkspaceWarning）：当前只读委派读取了含活跃写工单的 InPlaceBackup 工作区。</div>':""}
      ${C.budgetExceededTriggered?'<div class="banner banner-err">⚠ 已触发预算超支保护（budgetExceededTriggered），已广播级联取消。</div>':""}
      ${C.lastError?`<div class="banner banner-err">${a(C.lastError)}</div>`:""}
      ${C.outcomeSummary?`<div class="banner banner-info">${a(C.outcomeSummary)}</div>`:""}

      <div class="l4-kpi-grid">
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">调度模式 (dispatchMode)</span>
          <div>${Oa(B.effectiveDispatchMode??C.effectiveDispatchMode)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">隔离担保 (isolationGuarantee)</span>
          <div>${Na(B.isolationGuarantee??C.isolationGuarantee)}</div>
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">Token 预算用量</span>
          <strong class="l4-kpi-val mono">${an(H)}${K>0?` / ${an(K)} (${Y}%)`:""}</strong>
          ${K>0?`<div class="l4-budget-bar"><div class="l4-budget-fill ${Y>=90?"is-danger":""}" style="width:${Y}%;"></div></div>`:""}
          ${F>0?`<span class="text-faint" style="font-size:10px;">含缓存 ${an(F)}</span>`:""}
        </div>
        <div class="l4-kpi-card">
          <span class="l4-kpi-label">估算费用 / 步数</span>
          <strong class="l4-kpi-val mono">$${x.toFixed(4)}${E>0?` / $${E.toFixed(2)}`:""} · ${C.totalStepsExecuted}/${B.maxTotalSteps} 步</strong>
          <span class="text-faint" style="font-size:10px;">更新于 ${a(De(C.updatedAtUtc))}</span>
        </div>
      </div>

      <div class="l4-path-meta">
        ${B.workspacePath?`<div><span class="text-faint">只读工作区:</span> <code class="mono">${a(B.workspacePath)}</code></div>`:""}
        ${B.artifactsDirectory?`<div><span class="text-faint">产物目录:</span> <code class="mono">${a(B.artifactsDirectory)}</code></div>`:""}
      </div>

      ${wr(B.decisionBrief,m)}
      ${q}

      <div class="section">
        <div class="section-head"><h3>执行历史 (${w.length})</h3></div>
        <div class="wf-exec-list">${$||'<div class="text-faint" style="font-size:11.5px;">暂无步骤执行记录</div>'}</div>
      </div>
    `,l.querySelector("#wfdCopyIdBtn")?.addEventListener("click",()=>{Oe(C.runId,"已复制 wfd_* Run ID")}),l.querySelector("#wfdOpenTplBtn")?.addEventListener("click",()=>{I(),t.onOpenWorkflowStudio?.(C.workflowId)}),l.querySelectorAll("[data-jump-wfd]").forEach(d=>{d.onclick=()=>{let u=d.dataset.jumpWfd;u&&u!==p&&k(u)}}),l.querySelector("#wfdBriefModeMdBtn")?.addEventListener("click",()=>{m="md",L()}),l.querySelector("#wfdBriefModeJsonBtn")?.addEventListener("click",()=>{m="json",L()}),l.querySelector("#wfdCopyBriefBtn")?.addEventListener("click",()=>{let d=m==="json"?B.decisionBrief?.jsonPreview||B.decisionBrief?.markdownPreview||"":B.decisionBrief?.markdownPreview||B.decisionBrief?.jsonPreview||"";d&&Oe(d,"已复制 Decision Brief 预览内容")}),l.querySelector("#wfdCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消只读委派 ${C.runId} 吗？取消将级联中止其全部活跃下级子委派。`,"取消只读委派","确认取消",!0)){W=!0,L();try{let u=await e.cancelDelegation(C.runId,"用户在只读委派观测抽屉取消");A(`已取消委派 ${C.runId}（共中止 ${u.cancelledCount||1} 条运行）`),await D(C.runId)}catch(u){A(`取消委派失败：${u.message}`,{isError:!0})}finally{W=!1,n.classList.contains("hidden")||L()}}})()})},k=async B=>{p=B;let C=g,h=++f;P();try{let H=await e.getDelegation(B);if(C!==g||h!==f||p!==B)return;c=H,L()}catch(H){C===g&&h===f&&p===B&&(l.innerHTML=`<div class="banner banner-err">加载只读委派详情失败：${a(H.message)}</div>`)}},D=async B=>{let C=++g;try{let h=await e.listDelegations({limit:100});if(C!==g)return;v=Array.isArray(h?.runs)?h.runs:[],T(v),P();let H=B||(p&&v.some(F=>F.runId===p)?p:null)||v.find(F=>!F.isTerminal)?.runId||v[0]?.runId||null;H?await k(H):(p=null,c=null,L())}catch(h){if(C!==g)return;o.innerHTML=`<div class="banner banner-err">${a(h.message)}</div>`}},I=()=>{xe("delegatedWorkflowModal")};return We({id:"delegatedWorkflowModal",onClose:I}),s.onclick=I,r.onclick=()=>{D()},i.onchange=P,{async open(B){Re("delegatedWorkflowModal"),await D(B)},async refreshBadge(){let B=++R;try{let C=await e.listDelegations({activeOnly:!0,limit:50});if(B!==R)return;T(Array.isArray(C?.runs)?C.runs:[])}catch{}},async refreshIfOpen(){if(n.classList.contains("hidden"))await this.refreshBadge();else{if(W)return;await D()}},resetCaches(){g++,f++,R++,v=[],p=null,c=null},close:I}}function kr(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="STALE_REVISION")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/STALE_REVISION|修订号已过期|expectedRevision/i.test(n)}function $r(e){if(!e||typeof e!="object")return!1;let t=e;if(t.code==="WORKSPACE_DIVERGED")return!0;let n=typeof t.message=="string"?t.message:"";return t.status===409&&/WORKSPACE_DIVERGED|工作区.*分叉|diverged/i.test(n)}async function gt(e,t){if(!kr(e))return!1;let n=[];typeof e.expectedRevision=="number"&&n.push(`页面版本 r${e.expectedRevision}`),typeof e.currentRevision=="number"&&n.push(`当前最新 r${e.currentRevision}`);let s=n.length>0?`（${n.join(" → ")}）`:"",r=e.lastReason?`
最近变更原因：${e.lastReason}`:"",i=`「${t.actionLabel}」已被拦截：工单修订号已过期${s}。${r}

为防止覆盖并发修改或他人审批，系统禁止静默重试。请先刷新查看最新状态后再决定是否继续操作。`;return await Fe(i,"修订号冲突（409 STALE_REVISION）","刷新最新状态",!1)&&(await t.onRefresh(),A("已刷新至最新工单修订状态")),!0}async function ja(e,t){if(!$r(e))return!1;let n=Array.isArray(e.divergedFiles)?e.divergedFiles:[],s=n.slice(0,12),r=s.length>0?`

检测到分叉文件（${n.length} 个）：
${s.map(v=>`• ${v}`).join(`
`)}${n.length>s.length?`
… 以及其余 ${n.length-s.length} 个文件`:""}`:"",i=e.expectedFingerprint&&e.currentFingerprint?`
预期指纹：${e.expectedFingerprint.slice(0,12)} · 当前指纹：${e.currentFingerprint.slice(0,12)}`:"",o=`工作区在检查点 ${t.checkpointId} 之后存在未归属改动或人工修改（409 WORKSPACE_DIVERGED），默认已拒绝自动回滚以防误删。${i}${r}

如确认放弃上述分叉修改并强制回滚至 ${t.checkpointId}，请点击「强制回滚」。`;return await Fe(o,"工作区分叉冲突（409 WORKSPACE_DIVERGED）","强制回滚",!0)&&await t.onForceRollback(),!0}function Va(e,t){return(t.priority??0)-(e.priority??0)||e.id-t.id}function _a(e,t){if(e.length<=1)return{nodes:e.map(C=>({task:C,waveIndex:0,inSiblingDeps:[],indirectSiblingDeps:[],externalDeps:(C.dependencyIds||[]).filter(h=>h!==C.id),inCycle:!1})),waveCount:e.length>0?1:0,hasInternalDeps:!1,hasCycle:!1};let n=new Set(e.map(C=>C.id)),s=new Map(e.map(C=>[C.id,C])),r=new Map,i=new Map,o=new Map,l=new Map,v=new Map;for(let C of e)r.set(C.id,[]),i.set(C.id,[]),o.set(C.id,[]),l.set(C.id,0),v.set(C.id,[]);let p=new Map,c=(C,h)=>{let H=p.get(C);if(H)return H;if(h.has(C))return new Set;h.add(C);let F=new Set,K=t?.get(C);if(K)for(let Y of K.dependencyIds||[])if(n.has(Y))F.add(Y);else for(let x of c(Y,h))F.add(x);return h.delete(C),p.set(C,F),F},m=!1;for(let C of e){let h=new Set,H=r.get(C.id),F=i.get(C.id),K=o.get(C.id);for(let Y of C.dependencyIds||[])if(Y!==C.id){if(n.has(Y))H.includes(Y)||H.push(Y),h.add(Y);else if(K.includes(Y)||K.push(Y),t){let x=c(Y,new Set);for(let E of x)E!==C.id&&!H.includes(E)&&!F.includes(E)&&(F.push(E),h.add(E))}}for(let Y of h)m=!0,v.get(Y).push(C.id),l.set(C.id,(l.get(C.id)||0)+1)}let g=new Map,f=[];for(let C of e)g.set(C.id,0),(l.get(C.id)||0)===0&&f.push(C);let R=()=>{f.sort((C,h)=>(g.get(C.id)||0)-(g.get(h.id)||0)||Va(C,h))};R();let W=[];for(;f.length>0;){let C=f.shift();W.push(C.id);let h=g.get(C.id)||0,H=!1;for(let F of v.get(C.id)||[]){let K=Math.max(g.get(F)||0,h+1);g.set(F,K);let Y=(l.get(F)||0)-1;l.set(F,Y),Y===0&&(f.push(s.get(F)),H=!0)}H&&R()}let T=new Set(W),P=W.reduce((C,h)=>Math.max(C,g.get(h)||0),0),L=e.filter(C=>!T.has(C.id)),k=L.length>0;k&&L.sort((C,h)=>(l.get(C.id)||0)-(l.get(h.id)||0)||Va(C,h));let D=[];for(let C of W)D.push({task:s.get(C),waveIndex:g.get(C)||0,inSiblingDeps:r.get(C)||[],indirectSiblingDeps:i.get(C)||[],externalDeps:o.get(C)||[],inCycle:!1});let I=W.length>0?P+1:0;for(let C of L)D.push({task:C,waveIndex:I,inSiblingDeps:r.get(C.id)||[],indirectSiblingDeps:i.get(C.id)||[],externalDeps:o.get(C.id)||[],inCycle:!0});let B=D.length>0?Math.max(...D.map(C=>C.waveIndex))+1:0;return{nodes:D,waveCount:B,hasInternalDeps:m,hasCycle:k}}var Sr=25*1024*1024;function Hn(e){return!Number.isFinite(e)||e<0?"0 B":e<1024?`${e} B`:e<1024*1024?`${(e/1024).toFixed(1)} KB`:`${(e/(1024*1024)).toFixed(2)} MB`}function Ga(e){if(e.isImage)return"🖼";let t=(e.fileName||"").toLowerCase();return t.endsWith(".pdf")?"📕":/\.(zip|7z|tar|gz|rar)$/.test(t)?"🗜":/\.(json|yaml|yml|xml|csv|md|txt)$/.test(t)?"📄":/\.(cs|ts|js|py|gd|gdshader|html|css)$/.test(t)?"🧾":/\.(mp3|wav|ogg|flac)$/.test(t)?"🎵":/\.(mp4|webm|mov)$/.test(t)?"🎬":"📎"}function za(e){let t=(e.name||"").trim();if(t&&t.toLowerCase()!=="image.png"&&t.toLowerCase()!=="blob")return e;let n=new Date,s=[n.getFullYear(),String(n.getMonth()+1).padStart(2,"0"),String(n.getDate()).padStart(2,"0"),"_",String(n.getHours()).padStart(2,"0"),String(n.getMinutes()).padStart(2,"0"),String(n.getSeconds()).padStart(2,"0")].join(""),r=xr(e.type,t),i=e.type?.startsWith("image/")?"screenshot":"attachment";return new File([e],`${i}_${s}${r}`,{type:e.type||"application/octet-stream"})}function xr(e,t){let n=t.lastIndexOf(".");return n>0&&n<t.length-1?t.slice(n):{"image/png":".png","image/jpeg":".jpg","image/gif":".gif","image/webp":".webp","image/bmp":".bmp","image/svg+xml":".svg","application/pdf":".pdf","text/plain":".txt","application/json":".json"}[(e||"").toLowerCase()]||""}function vn(e){if(!e)return[];let t=[];if(e.items&&e.items.length>0)for(let n=0;n<e.items.length;n++){let s=e.items[n];if(s.kind==="file"){let r=s.getAsFile();r&&r.size>0&&t.push(za(r))}}else if(e.files&&e.files.length>0)for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(za(s))}return t}function Tr(e){if(!e?.files||e.files.length===0)return[];let t=[];for(let n=0;n<e.files.length;n++){let s=e.files[n];s&&s.size>0&&t.push(s)}return t}async function Wn(e,t,n){let s=[],r=n?.maxCount??50,i=n?.currentCount??0;for(let o of e){if(i>=r){A(`最多可附带 ${r} 个附件，已忽略超出部分`,{isError:!0});break}if(o.size<=0){A(`已跳过空文件：${o.name}`,{isError:!0});continue}if(o.size>Sr){A(`文件 ${o.name} 超过 25 MB 上限`,{isError:!0});continue}let l=await t.uploadAttachment(o,{taskId:n?.taskId});s.push(l),i++}return s}function Rs(e,t,n){if(!e||e.length===0)return"";let s=e.filter(p=>p.isImage),r=e.filter(p=>!p.isImage),i=!!n?.canDelete,o=n?.compact?"att-gallery-compact":"",l=s.length>0?`
      <div class="att-image-grid ${o}">
        ${s.map(p=>{let c=t.getCachedAttachmentPreviewUrl(p),m=c?`src="${a(c)}"`:"";return`
            <div class="att-img-card" data-att-id="${a(p.id)}">
              <button type="button" class="att-img-thumb-btn" data-att-preview="${a(p.id)}" title="点击放大预览 ${a(p.fileName)}">
                <img class="att-img-thumb" data-att-img-id="${a(p.id)}" ${m} alt="${a(p.fileName)}" loading="lazy" />
                ${c?"":'<span class="att-img-loading">加载中...</span>'}
              </button>
              <div class="att-img-meta">
                <span class="att-name" title="${a(p.fileName)} (${Hn(p.sizeBytes)})">${a(p.fileName)}</span>
                <span class="att-actions">
                  <button type="button" class="att-icon-btn" data-att-copy-path="${a(p.id)}" title="复制本地绝对路径（供 AI 会话读取）">📋</button>
                  <button type="button" class="att-icon-btn" data-att-download="${a(p.id)}" title="下载原图">⬇</button>
                  ${i?`<button type="button" class="att-icon-btn att-icon-danger" data-att-delete="${a(p.id)}" title="移除附件">✕</button>`:""}
                </span>
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",v=r.length>0?`
      <div class="att-file-list">
        ${r.map(p=>`
          <div class="att-file-row" data-att-id="${a(p.id)}">
            <span class="att-file-icon">${Ga(p)}</span>
            <div class="att-file-info">
              <span class="att-name" title="${a(p.fileName)}">${a(p.fileName)}</span>
              <span class="att-size">${Hn(p.sizeBytes)} · ${a(p.mimeType)}</span>
            </div>
            <span class="att-actions">
              <button type="button" class="btn btn-xs" data-att-copy-path="${a(p.id)}" title="复制本地绝对路径">复制路径</button>
              <button type="button" class="btn btn-xs" data-att-download="${a(p.id)}" title="下载文件">下载</button>
              ${i?`<button type="button" class="btn btn-xs btn-danger" data-att-delete="${a(p.id)}" title="移除附件">✕</button>`:""}
            </span>
          </div>
        `).join("")}
      </div>
    `:"";return`<div class="att-gallery">${l}${v}</div>`}function os(e,t){return!e||e.length===0?"":e.map(n=>{let s=n.isImage?t.getCachedAttachmentPreviewUrl(n):null,r=n.isImage?`<img class="att-pending-thumb" data-att-img-id="${a(n.id)}" ${s?`src="${a(s)}"`:""} alt="${a(n.fileName)}" />`:`<span class="att-pending-icon">${Ga(n)}</span>`;return`
      <div class="att-pending-chip" title="${a(n.fileName)} (${Hn(n.sizeBytes)})">
        <button type="button" class="att-pending-preview-btn" data-att-preview="${a(n.id)}">
          ${r}
          <span class="att-pending-name">${a(n.fileName)}</span>
          <span class="att-pending-size">${Hn(n.sizeBytes)}</span>
        </button>
        <button type="button" class="att-pending-remove" data-att-remove-pending="${a(n.id)}" title="移除">✕</button>
      </div>
    `}).join("")}function Mr(e,t,n){if(!t||t.length===0)return;let s=new Map(t.map(r=>[r.id,r]));e.querySelectorAll("img[data-att-img-id]").forEach(r=>{let i=r.dataset.attImgId;if(!i)return;let o=s.get(i);if(!o||!o.isImage)return;let l=n.getCachedAttachmentPreviewUrl(o);if(l){r.getAttribute("src")!==l&&(r.src=l),r.parentElement?.querySelector(".att-img-loading")?.remove();return}r.dataset.loading!=="1"&&(r.dataset.loading="1",n.getAttachmentPreviewUrl(o).then(v=>{r.src=v,r.parentElement?.querySelector(".att-img-loading")?.remove()}).catch(()=>{let v=r.parentElement?.querySelector(".att-img-loading");v&&(v.textContent="预览失败")}))})}function yn(e,t,n,s){let r=new Map(t.map(i=>[i.id,i]));Mr(e,t,n),e.querySelectorAll("[data-att-preview]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attPreview||"");l&&(l.isImage?Jt(l,n):n.downloadAttachment(l).catch(v=>A(`下载失败：${v.message}`)))}}),e.querySelectorAll("[data-att-copy-path]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attCopyPath||"");l&&Oe(l.storagePath,"已复制附件本地路径")}}),e.querySelectorAll("[data-att-download]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attDownload||"");l&&n.downloadAttachment(l).catch(v=>A(`下载失败：${v.message}`))}}),s?.onDelete&&e.querySelectorAll("[data-att-delete]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attDelete||"");l&&Promise.resolve(s.onDelete(l)).catch(v=>A(`删除失败：${v.message}`))}}),s?.onRemovePending&&e.querySelectorAll("[data-att-remove-pending]").forEach(i=>{i.onclick=o=>{o.stopPropagation();let l=r.get(i.dataset.attRemovePending||"");l&&Promise.resolve(s.onRemovePending(l)).catch(v=>A(`移除失败：${v.message}`))}})}var Ka=!1;function Jt(e,t,n){let s=document.getElementById("imageLightbox"),r=document.getElementById("lightboxImage"),i=document.getElementById("lightboxTitle"),o=document.getElementById("lightboxPath"),l=document.getElementById("lightboxCopyPathBtn"),v=document.getElementById("lightboxDownloadBtn"),p=document.getElementById("closeLightboxBtn");if(!s||!r||!i||!o)return;i.textContent=`${e.fileName} (${Hn(e.sizeBytes)})`,o.textContent=e.storagePath,r.alt=e.fileName;let c=n||t.getCachedAttachmentPreviewUrl(e);c?r.src=c:(r.removeAttribute("src"),t.getAttachmentPreviewUrl(e).then(g=>{r.src=g}).catch(g=>{A(`加载图片预览失败：${g.message}`)}));let m=()=>{xe("imageLightbox")};Ka||(Ka=!0,We({id:"imageLightbox",onClose:m})),p&&(p.onclick=m),l&&(l.onclick=()=>Oe(e.storagePath,"已复制图片本地路径")),v&&(v.onclick=()=>{t.downloadAttachment(e).catch(g=>A(`下载失败：${g.message}`))}),Re("imageLightbox")}function Qt(e,t){let n=0;e.ondragenter=s=>{s.preventDefault(),n++,e.classList.add("is-dragover")},e.ondragover=s=>{s.preventDefault(),s.dataTransfer&&(s.dataTransfer.dropEffect="copy")},e.ondragleave=s=>{s.preventDefault(),n=Math.max(0,n-1),n===0&&e.classList.remove("is-dragover")},e.ondrop=s=>{s.preventDefault(),n=0,e.classList.remove("is-dragover");let r=Tr(s.dataTransfer);r.length>0&&t(r)}}var Q={mountedTaskId:null,commitInspectCache:new Map,archivedSubtasksExpandedByParent:new Set,pendingMsgAttachmentsByTask:new Map,msgUploadingCount:0,workflowRunCache:new Map,workflowRunLastFetchAt:new Map,workflowAnalyticsCache:new Map,workflowAnalyticsError:new Map,workflowAnalyticsLastFetchAt:new Map,workflowPreviewCache:new Map,workflowApprovalCache:new Map,workflowApprovalError:new Map,workflowFetchInFlight:new Set,workflowApprovalDraftByRun:new Map,workflowRetryModeByTask:new Map,manualCompleteSummaryDraftByTask:new Map,manualCommitHashDraftByTask:new Map,manualAssistInstructionDraftByTask:new Map,manualAssistAdapterByTask:new Map,manualAssistExpandedByTask:new Set,governanceDetailCache:new Map,governanceFetchInFlight:new Set,checkpointsCache:new Map,checkpointsFetchInFlight:new Set,checkpointsOpenByTask:new Set,steeringCache:new Map,steeringFetchInFlight:new Set,steeringLastFetchAt:new Map,currentTaskRevisionById:new Map,lastRenderedHumanSlotKey:"",detailRuntimeCanvas:null,detailWfViewMode:"graph",foldOpenByKey:new Map,reopenFormOpenByTask:new Set,reopenReasonDraftByTask:new Map,reopenResumeByTask:new Map};function wt(e,t,n=!1){let s=`${e}:${t}`;return Q.foldOpenByKey.has(s)?!!Q.foldOpenByKey.get(s):n}function vt(e,t,n){Q.foldOpenByKey.set(`${e}:${t}`,n)}function Ds(e){Q.checkpointsOpenByTask.add(e),Q.checkpointsCache.delete(e)}function bn(){Q.detailRuntimeCanvas&&(Q.detailRuntimeCanvas.destroy(),Q.detailRuntimeCanvas=null)}function Yt(e,t){return`${e}:${t?.run?.currentExecutionId||t?.run?.currentStepId||""}`}function wn(e){let t=`${e}:`;for(let s of[...Q.workflowApprovalCache.keys()])(s===e||s.startsWith(t))&&Q.workflowApprovalCache.delete(s);for(let s of[...Q.workflowApprovalError.keys()])(s===e||s.startsWith(t))&&Q.workflowApprovalError.delete(s);let n=Q.workflowRunCache.get(e);n&&n.pendingApproval&&Q.workflowRunCache.set(e,{...n,pendingApproval:null})}function Hs(){Q.mountedTaskId=null,Q.msgUploadingCount=0,Q.lastRenderedHumanSlotKey="",bn()}function Ws(){Q.commitInspectCache.clear(),Q.archivedSubtasksExpandedByParent.clear(),Q.pendingMsgAttachmentsByTask.clear(),Q.workflowRunCache.clear(),Q.workflowRunLastFetchAt.clear(),Q.steeringCache.clear(),Q.steeringFetchInFlight.clear(),Q.steeringLastFetchAt.clear(),Q.workflowAnalyticsCache.clear(),Q.workflowAnalyticsError.clear(),Q.workflowAnalyticsLastFetchAt.clear(),Q.workflowPreviewCache.clear(),Q.workflowApprovalCache.clear(),Q.workflowApprovalError.clear(),Q.workflowApprovalDraftByRun.clear(),Q.workflowRetryModeByTask.clear(),Q.manualCompleteSummaryDraftByTask.clear(),Q.manualCommitHashDraftByTask.clear(),Q.manualAssistInstructionDraftByTask.clear(),Q.manualAssistAdapterByTask.clear(),Q.manualAssistExpandedByTask.clear(),Q.governanceDetailCache.clear(),Q.governanceFetchInFlight.clear(),Q.checkpointsCache.clear(),Q.checkpointsFetchInFlight.clear(),Q.checkpointsOpenByTask.clear(),Q.currentTaskRevisionById.clear(),Q.lastRenderedHumanSlotKey="",Q.foldOpenByKey.clear(),Q.reopenFormOpenByTask.clear(),Q.reopenReasonDraftByTask.clear(),Q.reopenResumeByTask.clear()}function Fs(){if(Q.mountedTaskId===null)return!1;if(Q.msgUploadingCount>0)return!0;let e=Q.pendingMsgAttachmentsByTask.get(Q.mountedTaskId);if(e&&e.length>0)return!0;let t=document.getElementById("msgContent");return!!(t&&t.value.trim().length>0)}function Xt(e,t,n){let s=document.getElementById("detailSlotCheckpoints");if(!s)return;let r=e.detail.task,i=Q.checkpointsOpenByTask.has(r.id),o=Q.checkpointsCache.get(r.id);i&&!o&&!Q.checkpointsFetchInFlight.has(r.id)&&(Q.checkpointsFetchInFlight.add(r.id),t.listCheckpoints(r.id).then(p=>{Q.checkpointsCache.set(r.id,Array.isArray(p?.checkpoints)?p.checkpoints:[]),Q.mountedTaskId===r.id&&Xt(e,t,n)}).catch(()=>{Q.checkpointsCache.set(r.id,[]),Q.mountedTaskId===r.id&&Xt(e,t,n)}).finally(()=>{Q.checkpointsFetchInFlight.delete(r.id)}));let l=o||[],v=r.executionMode==="PlanOnly";s.innerHTML=`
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
                ${l.map(p=>`
                  <div class="checkpoint-row">
                    <div style="min-width:0;flex:1;">
                      <strong class="mono">${a(p.checkpointId)}</strong>
                      ${p.label?` · ${a(p.label)}`:""}
                      <div class="text-muted" style="font-size:11px;">${p.changedFileCount} 文件 · ${a(De(p.createdAtUtc))}</div>
                    </div>
                    <button type="button" class="btn btn-warn btn-xs" data-rollback-cp="${a(p.checkpointId)}" ${v?"disabled":""}>↺ 回滚到此检查点</button>
                  </div>
                `).join("")}
              </div>`:'<div class="text-muted" style="font-size:12px;">正在读取检查点列表…</div>'}
      `:'<div class="text-muted" style="font-size:11.5px;">支持全 VCS 检查点保存与带人工分叉保护（409 WORKSPACE_DIVERGED）的安全回滚。</div>'}
    </div>
  `,s.querySelector("#actToggleCheckpoints")?.addEventListener("click",()=>{Q.checkpointsOpenByTask.has(r.id)?Q.checkpointsOpenByTask.delete(r.id):Q.checkpointsOpenByTask.add(r.id),Xt(e,t,n)}),s.querySelector("#actRefreshCheckpoints")?.addEventListener("click",()=>{Q.checkpointsCache.delete(r.id),Xt(e,t,n)}),s.querySelector("#actSaveCheckpoint")?.addEventListener("click",()=>{let c=document.getElementById("detailCheckpointLabelInput")?.value.trim()||void 0;(async()=>{try{await t.saveCheckpoint(r.id,c),Q.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已保存检查点`),Xt(e,t,n)}catch(m){A(`保存检查点失败：${m.message}`)}})()}),s.querySelectorAll("[data-rollback-cp]").forEach(p=>{p.addEventListener("click",()=>{let c=p.dataset.rollbackCp||"";c&&(p.disabled=!0,(async()=>{try{await t.rollbackCheckpoint(r.id,c,!1),Q.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已回滚至检查点 ${c}`),await n.onRefresh()}catch(m){await ja(m,{checkpointId:c,onForceRollback:async()=>{await t.rollbackCheckpoint(r.id,c,!0),Q.checkpointsCache.delete(r.id),A(`工单 #${r.id} 已强制回滚至检查点 ${c}`),await n.onRefresh()}})||await gt(m,{actionLabel:`回滚工单 #${r.id} 检查点 ${c}`,onRefresh:()=>n.onRefresh()})||A(`回滚检查点失败：${m.message}`),p.disabled=!1}})())})})}function Ja(e){if(!e)return"";if(e==="default")return' <span class="tag" title="跟随当前仓库/用户默认模型配置，默认项修改时未开始工单会自动同步">跟随默认</span>';if(e.startsWith("tier:")){let t=e.slice(5).toUpperCase();return` <span class="tag tag-plan" title="跟随用户 ${a(t)} 模型档位配置，档位修改时未开始工单会自动同步">${a(t)} 档位</span>`}return""}function Os(e,t,n){let s=t.get(e);if(!s)return`<span class="dep-pill ${n?"dep-pill-ext":""}" data-dep-jump="${e}">${n?"↗ ":"← "}#${e}</span>`;let r=s.status==="Done",i=r?"dep-pill-done":n?"dep-pill-ext":"dep-pill-wait",o=r?"✓":n?"↗":"⏳";return`<span class="dep-pill ${i}" data-dep-jump="${s.id}" title="${a(`#${s.id} [${st[s.status]||s.status}] ${s.title}`)}">${o} #${s.id}</span>`}function Qa(e){if(!e||e.length===0)return"";let t=Date.now(),n=e.map(o=>{let l=new Date(o.startedAtUtc).getTime(),v=o.endedAtUtc?new Date(o.endedAtUtc).getTime():t;return{span:o,sec:Math.max(.5,(v-l)/1e3)}}),s=n.reduce((o,l)=>o+l.sec,0)||1,r=n.map(({span:o,sec:l})=>{let v=l/s*100,p=mn[o.status]||"#64748b",c=`${st[o.status]||o.status}（第${o.attempt}次）：${Ke(l)}`;return`<div style="width:${v.toFixed(2)}%;background:${p};height:100%;" title="${a(c)}"></div>`}).join(""),i=n.map(({span:o,sec:l})=>`
    <div class="span-row">
      <span><i class="legend-dot" style="background:${mn[o.status]||"#64748b"};margin-right:5px;"></i>${a(st[o.status]||o.status)} #${o.attempt}</span>
      <span class="text-muted">${De(o.startedAtUtc)} → ${o.endedAtUtc?De(o.endedAtUtc):"进行中"}</span>
      <strong class="mono">${Ke(l)}</strong>
    </div>
  `).join("");return`
    <div class="section">
      <div class="section-head">
        <h3>阶段耗时分布（总计 ${Ke(s)}）</h3>
      </div>
      <div class="mini-stage-bar">${r}</div>
      <div class="span-list">${i}</div>
    </div>
  `}function Ns(e){let t=Array.isArray(e?.dirtyFiles)?e.dirtyFiles:[],n=Array.isArray(e?.commits)?e.commits:[],s=t.length>0?`<div style="color:var(--warn);margin-top:6px;">未提交改动（${t.length}）：<pre class="event-detail">${a(t.join(`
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
  `}function Ya(e){if(!e||e.kind==="None")return"";let t=e.detail?` title="${a(e.detail)}"`:"";switch(e.kind){case"WaitingTest":return` <span class="tag tag-wait"${t}>⏳ 等待测试</span>`;case"WaitingMerge":return` <span class="tag tag-wait"${t}>⏳ 等待合入</span>`;case"WaitingCollab":return` <span class="tag tag-wait"${t}>⏳ 等待协作</span>`;case"WaitingDispatch":return` <span class="tag tag-wait"${t}>⏳ 等待派发</span>`;case"SubagentActive":return` <span class="tag tag-branch"${t}>🤖 子代理活跃${e.runningSubagentCount>0?`(${e.runningSubagentCount})`:""}</span>`;case"SuspectedStale":return` <span class="tag tag-err"${t}>⚠ 会话疑卡住</span>`;case"SessionNotFound":return` <span class="tag tag-err"${t}>⚠ 会话已失联</span>`;case"Active":return` <span class="tag tag-hash"${t}>● 活跃</span>`;default:return""}}function Xa(e){if(!e)return"";let t=!!(e.precheckCommand&&e.precheckCommand.trim()),n=e.lastPrecheckOutcome&&e.lastPrecheckOutcome!=="None";if(!t&&!n&&(e.healthySkipCount||0)<=0)return"";let s=An(e.lastPrecheckOutcome),r=e.lastPrecheckAtUtc?` · ${De(e.lastPrecheckAtUtc)}`:"",i=e.lastPrecheckSummary?`<div class="schedule-precheck-summary" style="margin-top:3px;">${a(e.lastPrecheckSummary)}</div>`:"";return`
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
  `}function Fn(e,t,n){let s=document.getElementById("detailSlotPendingGov"),r=document.getElementById("detailSlotGovernance");if(!r)return;let i=e.detail.task,o=e.detail.governance,l=o?.pendingExpandCount??0;if(!!!(o&&(l>0||(o.scopeRevision??0)>0||(o.excludedScopeCount??0)>0||["Done","Cancelled","Failed"].includes(i.status)))){Q.governanceDetailCache.delete(i.id),s&&(s.innerHTML=""),r.innerHTML="";return}let p=Q.governanceDetailCache.get(i.id);!p&&!Q.governanceFetchInFlight.has(i.id)&&(Q.governanceFetchInFlight.add(i.id),t.getTaskGovernance(i.id).then(D=>{Q.governanceDetailCache.set(i.id,D),Q.mountedTaskId===i.id&&Fn(e,t,n)}).catch(()=>{}).finally(()=>{Q.governanceFetchInFlight.delete(i.id)}));let c=p?.scopeRevisions||[],m=p?p.pendingScopeRevisions&&p.pendingScopeRevisions.length>0?p.pendingScopeRevisions:c.filter(D=>D.status==="Pending"):[],g=c.filter(D=>D.status!=="Pending");if(l<=0&&m.length===0&&g.length===0){s&&(s.innerHTML=""),r.innerHTML="";return}let f=D=>{let I=ka[D]||D;return`<span class="tag ${D==="Approved"?"tag-hash":D==="Pending"?"tag-warn":D==="Rejected"?"tag-err":""}">${a(I)}</span>`},R=l>0||m.length>0?`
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
                      <strong>申请 #${D.id}</strong> ${f(D.status)}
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
    `:"",W=wt(i.id,"gov_history",!1),T=g.length>0?`
      <details class="section detail-fold" id="detailGovHistoryFold" ${W?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🛡 范围变更与豁免记录</span>
          <span class="detail-fold-meta">${g.length} 条 · r${i.revision??1}</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:4px;">
            <button type="button" class="btn btn-xs" id="actRefreshGovHistory">刷新记录</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;">
            ${g.slice().reverse().map(D=>`
              <div class="checkpoint-row" style="margin-top:2px;">
                <div style="min-width:0;flex:1;font-size:12px;">
                  <div>
                    <strong>#${D.id}${D.revision>0?` · Rev.${D.revision}`:""}</strong>
                    ${f(D.status)}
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
    `:"";s?(s.innerHTML=R,r.innerHTML=T):r.innerHTML=R+T;let P=document.getElementById("detailGovHistoryFold");P&&P.addEventListener("toggle",()=>vt(i.id,"gov_history",P.open));let L=D=>{document.getElementById(D)?.addEventListener("click",()=>{Q.governanceDetailCache.delete(i.id),Fn(e,t,n)})};L("actRefreshGovScope"),L("actRefreshGovHistory");let k=s||r;k.querySelectorAll("[data-approve-scope-id]").forEach(D=>{D.addEventListener("click",()=>{let I=Number(D.dataset.approveScopeId),B=k.querySelector(`[data-override-scope-id="${I}"]`),C=k.querySelector(`[data-approval-text-id="${I}"]`),h=!!B?.checked,F=C?.value.trim()||""||(h?"人工在看板 UI 批准黑名单精确豁免":void 0);D.disabled=!0,(async()=>{try{await t.approveExpandScope(i.id,{pendingRevisionId:I,allowExcludedOverride:h,...F?{approvalText:F}:{},expectedRevision:i.revision}),Q.governanceDetailCache.delete(i.id),A(`工单 #${i.id} 扩范围申请 #${I} 已批准${h?"（含黑名单精确豁免）":""}`),await n.onRefresh()}catch(K){await gt(K,{actionLabel:`批准工单 #${i.id} 扩范围申请 #${I}`,onRefresh:async()=>{Q.governanceDetailCache.delete(i.id),await n.onRefresh()}})||A(`批准扩范围失败：${K.message}`),D.disabled=!1}})()})})}function is(e,t,n,s,r){let i=document.getElementById("detailSlotHuman");if(!i)return;let o=e.detail.task;if(o.executionMode!=="Manual"){i.innerHTML="",Q.lastRenderedHumanSlotKey="";return}let l=i.querySelector("#humanCompleteSummary");l&&Q.manualCompleteSummaryDraftByTask.set(o.id,l.value);let v=i.querySelector("#humanCompleteCommit");v&&Q.manualCommitHashDraftByTask.set(o.id,v.value);let p=i.querySelector("#humanAssistInstruction");p&&Q.manualAssistInstructionDraftByTask.set(o.id,p.value);let c=i.querySelector("#humanAssistAdapter");c&&Q.manualAssistAdapterByTask.set(o.id,c.value);let g=(Array.isArray(e.detail.prerequisites)?e.detail.prerequisites:[]).filter(y=>y.status!=="Done"&&y.status!=="Cancelled"),f=o.status==="Done"||o.status==="Cancelled",R=o.status==="Waiting"&&o.waitKind==="HumanAction",W=!f&&(R||o.status==="Failed"),T=Q.manualAssistExpandedByTask.has(o.id),P=s.adapters||[],L=JSON.stringify({id:o.id,status:o.status,waitKind:o.waitKind,desc:o.description,sessionId:o.sessionId||"",sessionTitle:o.sessionTitle||"",openHint:r||"",unmetIds:g.map(y=>y.taskId),assistExpanded:T,adapters:P.map(y=>`${y.name}:${y.isAvailable?1:0}`)});if(L===Q.lastRenderedHumanSlotKey&&i.children.length>0)return;Q.lastRenderedHumanSlotKey=L;let k=o.description?.trim()?Gt(o.description):'<p class="text-muted">（未填写操作说明，可点击上方「编辑工单」补充面向人类的 Markdown 指引）</p>',D=Q.manualCompleteSummaryDraftByTask.get(o.id)??"",I=Q.manualCommitHashDraftByTask.get(o.id)??"",B=Q.manualAssistInstructionDraftByTask.get(o.id)??"",C=Q.manualAssistAdapterByTask.get(o.id)??"",h=[`<option value=""${C?"":" selected"}>跟随当前仓库/用户默认环境</option>`,...P.map(y=>{let O=y.displayName||y.name;return`<option value="${a(y.name)}"${C===y.name?" selected":""}>${a(O)}（${y.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=R?"👤 已就绪 · 等待您人工处理并确认完成":o.status==="Blocked"?`⏳ 等待前置完成（${g.map(y=>`#${y.taskId}`).join("、")||"前置未就绪"}）`:o.status==="Draft"?"📝 草稿状态 · 发布后按前置依赖自动流转":o.status==="Failed"?"⚠️ 当前处于需介入状态 · 可处理后确认完成或重新激活":"",F=o.sessionId?`
      <div class="text-muted" style="font-size:11.5px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span>最近协助会话：<strong>${a(o.sessionTitle||o.sessionId)}</strong></span>
        ${r?`<code style="font-size:11px;">${a(r)}</code><button type="button" class="btn btn-xs" id="humanCopyAssistSessionBtn">复制</button>`:""}
      </div>
    `:"",K=f?"":`
      <div class="human-workbench-card ${o.status==="Blocked"?"is-blocked":""}" id="humanWorkbenchCard">
        <div class="human-workbench-head">
          <div>
            <div style="font-weight:700;font-size:13px;">${a(H)}</div>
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
        ${F}
        ${W?`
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
      <div class="md-body human-guide-body" id="humanGuideMarkdownBody">${k}</div>
    </div>
    ${K}
  `;let Y=i.querySelector("#humanGuideMarkdownBody");Y&&Y.querySelectorAll("a.md-rel-link").forEach(y=>{y.onclick=O=>{O.preventDefault();let U=y.dataset.mdRelLink;U&&n.onOpenDocument({taskId:o.id,taskTitle:o.title,relativePath:U,readOnly:f||!!o.isArchived})}});let x=i.querySelector("#humanCompleteSummary");x&&(x.oninput=()=>Q.manualCompleteSummaryDraftByTask.set(o.id,x.value));let E=i.querySelector("#humanCompleteCommit");E&&(E.oninput=()=>Q.manualCommitHashDraftByTask.set(o.id,E.value));let w=i.querySelector("#humanAssistInstruction");w&&(w.oninput=()=>Q.manualAssistInstructionDraftByTask.set(o.id,w.value));let V=i.querySelector("#humanAssistAdapter");V&&(V.onchange=()=>Q.manualAssistAdapterByTask.set(o.id,V.value));let $=i.querySelector("#humanCopyAssistSessionBtn");$&&r&&($.onclick=()=>Oe(r,"已复制协助会话标识"));let q=i.querySelector("#humanAssistToggleBtn");q&&(q.onclick=()=>{Q.manualAssistExpandedByTask.has(o.id)?Q.manualAssistExpandedByTask.delete(o.id):Q.manualAssistExpandedByTask.add(o.id),is(e,t,n,s,r)});let d=i.querySelector("#humanCompleteBtn");d&&(d.onclick=()=>{(async()=>{let y=(x?.value||"").trim()||"人工确认完成",O=(E?.value||"").trim()||void 0;d.disabled=!0,d.textContent="提交中...";try{await t.completeTask(o.id,y,O),Q.manualCompleteSummaryDraftByTask.delete(o.id),Q.manualCommitHashDraftByTask.delete(o.id),Q.manualAssistExpandedByTask.delete(o.id),Q.lastRenderedHumanSlotKey="",A(`人工参与工单 #${o.id} 已确认完成，已解锁下游工单`),await n.onRefresh()}catch(U){A(`确认完成失败：${U.message}`),d.disabled=!1,d.textContent="✓ 确认完成并解锁下游"}})()});let u=i.querySelector("#humanAssistLaunchBtn");u&&(u.onclick=()=>{(async()=>{let y=(w?.value||"").trim()||void 0,O=(V?.value||"").trim()||void 0;u.disabled=!0,u.textContent="正在拉起会话...";try{let U=await t.launchAssistSession(o.id,{instruction:y,adapterName:O});Q.manualAssistInstructionDraftByTask.delete(o.id),Q.lastRenderedHumanSlotKey="",A(`已拉起 AI 协助会话：${U.sessionTitle||U.sessionId}（${U.adapterName}）`),await n.onRefresh()}catch(U){A(`拉起 AI 协助会话失败：${U.message}`),u.disabled=!1,u.textContent="🚀 立即拉起 AI 协助会话"}})()})}function Ir(e){return e.consumedAtUtc?e.deliveryChannel==="live_delivered"?'<span class="tag tag-hash">已即时投递</span>':`<span class="tag tag-hash">已消费${e.consumedByStepExecutionId?` · ${a(e.consumedByStepExecutionId)}`:""}</span>`:e.deliveryChannel==="degraded_to_step_boundary"?'<span class="tag tag-warn">已降级排队（下一步生效）</span>':'<span class="tag tag-warn">已排队（下一步生效）</span>'}function Za(e,t,n){let s=document.getElementById("steerTaskForm");s&&(s.onsubmit=r=>{r.preventDefault(),(async()=>{let i=document.getElementById("steerContent"),o=document.getElementById("steerLiveCheck"),l=i?.value.trim()||"";if(!l){A("请输入补充指令内容");return}try{let v=!!o?.checked,p=Q.currentTaskRevisionById.get(e),c=await t.steerTask(e,{content:l,live:v,deliveryMode:v?"LiveIfSupported":"NextStepBoundary",author:"human",expectedRevision:p});i&&(i.value=""),Q.steeringCache.delete(e),Q.steeringLastFetchAt.delete(e),c.liveDelivered?A(`补充指令 #${c.note.id} 已即时追发至活跃会话`):c.degradedToQueue?A(`即时追发已安全降级排队：${c.degradationReason||"将在下一步骤边界注入"}`):A(`补充指令 #${c.note.id} 已排队（r${c.revisionAfter}），将在下一步生效`),await n.onRefresh()}catch(v){if(await gt(v,{actionLabel:`向工单 #${e} 追加补充指令`,onRefresh:()=>n.onRefresh()}))return;A(`发送补充指令失败：${v.message}`)}})()})}function qs(e,t){let n=document.getElementById("detailSteeringSection"),s=document.getElementById("detailSteeringHeading"),r=document.getElementById("detailSteeringMeta"),i=document.getElementById("detailSteeringCapHint"),o=document.getElementById("detailSteeringList"),l=document.getElementById("steerTaskForm");if(!n||!s||!r||!i||!o)return;let v=e.status==="Done"||e.status==="Cancelled"||!!e.isArchived,p=Q.steeringCache.get(e.id),c=Date.now(),m=Q.steeringLastFetchAt.get(e.id)??0;!Q.steeringFetchInFlight.has(e.id)&&(!p||c-m>=5e3)&&(Q.steeringFetchInFlight.add(e.id),Q.steeringLastFetchAt.set(e.id,c),t.listSteeringNotes(e.id).then(R=>{Q.steeringCache.set(e.id,R),Q.mountedTaskId===e.id&&qs(e,t)}).catch(()=>{}).finally(()=>{Q.steeringFetchInFlight.delete(e.id)}));let g=p?.notes??[],f=p?.pendingCount??g.filter(R=>!R.consumedAtUtc).length;if(v&&g.length===0){n.classList.add("hidden");return}if(n.classList.remove("hidden"),n instanceof HTMLDetailsElement){let R=wt(e.id,"steering",f>0);n.open!==R&&(n.open=R),n.dataset.foldBound||(n.dataset.foldBound="1",n.addEventListener("toggle",()=>{Q.mountedTaskId!==null&&vt(Q.mountedTaskId,"steering",n.open)}))}s.textContent=f>0?`补充指令（下一步生效 · 待消费 ${f}）`:`补充指令（下一步生效 · 共 ${g.length}）`,r.textContent=p?.adapterName?`${p.adapterName}${p.supportsLiveSteering?" · 支持即时追发":" · 仅步骤边界安全排队"}`:"",p&&p.supportsLiveSteering===!1&&p.steeringDegradationReason?i.textContent=`ℹ ${p.steeringDegradationReason}`:p&&p.supportsLiveSteering?i.textContent="默认在下一步骤边界注入动态尾部（不破坏 Prefix Cache）；勾选即时追发可尝试原地投递活跃会话。":i.textContent="追加的纠偏指令默认在下一步骤边界自动注入动态尾部，无需取消或重启当前步骤。",l&&l.classList.toggle("hidden",v),o.innerHTML=g.length>0?g.map(R=>`
        <div class="msg-item ${R.consumedAtUtc?"":"msg-unread"}">
          <div class="msg-head">
            <span><strong>${a(R.author||"human")}</strong> · <span class="tag">#${R.id} · r${R.baseRevision}</span> ${Ir(R)}</span>
            <span class="text-muted">${De(R.createdAtUtc)}</span>
          </div>
          <div class="msg-body">${a(R.content)}</div>
        </div>
      `).join(""):'<div class="text-muted">暂无运行中补充指令</div>'}function $t(e){let t=(e||"agent").trim().toLowerCase();return t==="approval"||t==="verify"||t==="decision"||t==="deliver"||t==="publish"||t==="subflow"||t==="parallel"?t:"agent"}function kn(e){return e==="$escalate"||e==="$fail"}function rs(e,t,n){if(n)return n;if(t)return t;switch(e){case"onApprove":case"OnApprove":return"批准";case"onReject":case"OnReject":return"驳回";case"onPass":case"OnPass":return"通过";case"onFail":case"OnFail":return"失败";case"onMergeFail":case"OnMergeFail":return"合入失败";case"onMaxIterations":case"OnMaxIterations":return"超限";case"onBudgetExceeded":case"OnBudgetExceeded":return"超预算";case"Skip":case"skip":return"跳过";default:return""}}function eo(e,t){let n=e.toLowerCase(),s=(t||"").toLowerCase();return n==="onreject"||n==="onfail"||n==="onmergefail"||s==="fail"?{isHappy:!1,isFail:!0}:n==="next"||n==="onapprove"||n==="onpass"||s==="pass"||n==="subflowexit"?{isHappy:!0,isFail:!1}:{isHappy:!1,isFail:!1}}function to(e){if(!e)return 0;let t=0;return e.exitConditions?.checks?.length&&(t+=e.exitConditions.checks.length),e.checks?.length&&(t+=e.checks.length),e.check?.checks?.length&&(t+=e.check.checks.length),t}function no(e,t=[],n={}){let s=Array.isArray(e.steps)?e.steps:[],r=new Set(s.map(L=>L.id)),i=new Set((e.exits||[]).map(L=>L.trim()).filter(Boolean)),o=new Map,l=new Map;for(let L of t){if(!L.stepId)continue;let k=L.stepId.split("/")[0];L.isWarning?l.set(k,(l.get(k)||0)+1):o.set(k,(o.get(k)||0)+1)}let v=[],p=[],c=0,m=(L,k,D,I,B,C,h,H=!1)=>{let F=(D||"").trim();if(!F)return;if(kn(F)){L.escapeBadges.push({label:I==="onMaxIterations"?`超限→${F}`:`${rs(I,B,h)||I}→${F}`,target:F,kind:F==="$escalate"?"escalate":"fail"});return}if(e.kind?.toLowerCase()==="subflow"&&i.has(F)&&!r.has(F)){L.escapeBadges.push({label:`出口:${F}`,target:F,kind:"max_iter"});return}if(I==="onMaxIterations"){L.escapeBadges.push({label:`超限→${F}`,target:F,kind:"max_iter"});return}if(!r.has(F))return;let{isHappy:K,isFail:Y}=eo(I,C);p.push({id:`e_${c++}_${k}_${F}`,from:k,to:F,kind:I,label:rs(I,B,h),branchName:B||null,exitName:h||null,isHappy:K,isFail:Y,isLoopEdge:!1,maxIterations:L.maxIterations,startsNewRound:H})};for(let L of s){let k=$t(L.kind),D=(L.mode||"").trim().toLowerCase(),I=k==="parallel"?(L.parallelBranches||[]).map(C=>({id:C.id,compiledId:`${L.id}/${C.id}`,title:C.title||null,model:C.model||e.defaults?.model||null,adapter:C.adapter||e.defaults?.adapter||null,when:C.when||null})):void 0,B={id:L.id,label:L.title?.trim()||L.id,kind:k,isEntry:L.id===e.entry,isTerminal:k==="deliver",model:L.model||e.defaults?.model||null,workspace:L.workspace||e.defaults?.workspace||null,session:L.session||e.defaults?.session||null,skills:(L.skills&&L.skills.length>0?L.skills:e.defaults?.skills)||[],exitCheckCount:to(L),verifyMode:k==="verify"?L.verifyMode||D||"test_queue":null,deliverMode:k==="deliver"?L.deliverMode||D||"auto":null,publishMode:k==="publish"?L.publishMode||D||"push_branch":null,targetBranch:L.targetBranch||null,when:L.when||null,uses:L.uses||null,joinMode:k==="parallel"?L.joinMode||"all":null,parallelBranches:I,parallelBranchIds:I?.map(C=>C.compiledId),checkpoint:L.checkpoint&&L.checkpoint.toLowerCase()!=="none"?L.checkpoint:null,includeDiff:L.includeDiff&&L.includeDiff.toLowerCase()!=="none"?L.includeDiff:null,resourceLock:L.resourceLock?.trim()||null,maxIterations:L.maxIterations??null,onMaxIterations:L.onMaxIterations||null,escapeBadges:[],danglingEdges:n[L.id]||[],errorCount:o.get(L.id)||0,warningCount:l.get(L.id)||0};if(L.onMaxIterations&&m(B,L.id,L.onMaxIterations,"onMaxIterations"),k==="agent"||k==="parallel")m(B,L.id,L.next,"next");else if(k==="approval")m(B,L.id,L.onApprove,"onApprove"),m(B,L.id,L.onReject,"onReject");else if(k==="verify"||k==="publish")m(B,L.id,L.onPass,"onPass"),m(B,L.id,L.onFail,"onFail");else if(k==="decision")for(let C of L.branches||[])m(B,L.id,C.target,"decisionBranch",C.name,C.role,null,!!C.startsNewRound);else if(k==="deliver")m(B,L.id,L.onMergeFail,"onMergeFail");else if(k==="subflow"){for(let[C,h]of Object.entries(L.exits||{}))m(B,L.id,h,"subflowExit",null,C==="fail"?"fail":"pass",C);L.next&&Object.keys(L.exits||{}).length===0&&m(B,L.id,L.next,"next")}v.push(B)}let g=new Map;for(let L of p){let k=g.get(L.from)||[];k.push(L),g.set(L.from,k)}for(let L of g.values())L.sort((k,D)=>k.isHappy===D.isHappy?0:k.isHappy?-1:1);let f=new Set,R=new Set,W=[],T=new Map,P=L=>{f.add(L),R.add(L),W.push(L);for(let k of g.get(L)||[])if(R.has(k.to)){k.isLoopEdge=!0,k.isBoundedLoopEdge=!!k.maxIterations;let D=W.indexOf(k.to);if(D>=0){let I=new Set(W.slice(D));for(let B of I){let C=T.get(B)||new Set;for(let h of I)C.add(h);T.set(B,C)}}}else f.has(k.to)||P(k.to);W.pop(),R.delete(L)};e.entry&&r.has(e.entry)&&P(e.entry);for(let L of v)f.has(L.id)||P(L.id);return{entryId:e.entry||v[0]?.id||"",nodes:v,edges:p,subflowDomains:[],loopCycleMap:T}}function on(e,t,n=[]){let s=new Map;for(let g of t?.steps||[])s.set(g.id,g);let r=new Map;for(let g of e.subflowDomains||[])r.set(g.domainId,g);let i=new Map,o=new Map;for(let g of n)g.stepId&&(g.isWarning?o.set(g.stepId,(o.get(g.stepId)||0)+1):i.set(g.stepId,(i.get(g.stepId)||0)+1));let l=new Map,v=[];for(let g of e.nodes||[]){let f=s.get(g.id)||(g.localStepId?s.get(g.localStepId):void 0),R=$t(g.kind),W=g.subflowDomainId?r.get(g.subflowDomainId):void 0,T=new Map((f?.parallelBranches||[]).map(D=>[D.id,D])),P=g.parallelBranchIds&&g.parallelBranchIds.length>0?g.parallelBranchIds:(f?.parallelBranches||[]).map(D=>`${g.id}/${D.id}`),L=R==="parallel"?P.map(D=>{let I=D.includes("/")?D.slice(D.lastIndexOf("/")+1):D,B=T.get(I);return{id:I,compiledId:D,title:B?.title||null,model:B?.model||t?.defaults?.model||null,adapter:B?.adapter||t?.defaults?.adapter||null,when:B?.when||null}}):void 0,k={id:g.id,label:g.title||g.label||g.localStepId||g.id,kind:R,isEntry:g.isEntry||g.id===e.entryStepId,isTerminal:g.isTerminal||R==="deliver",model:f?.model||t?.defaults?.model||null,workspace:g.workspace||f?.workspace||null,session:g.session||f?.session||null,skills:f?.skills||[],exitCheckCount:to(f),verifyMode:g.verifyMode||null,deliverMode:g.deliverMode||null,publishMode:g.publishMode||null,targetBranch:f?.targetBranch||null,when:g.when||f?.when||null,joinMode:R==="parallel"?g.joinMode||f?.joinMode||"all":null,parallelBranches:L,parallelBranchIds:R==="parallel"?P:void 0,checkpoint:g.checkpoint||(f?.checkpoint&&f.checkpoint.toLowerCase()!=="none"?f.checkpoint:null),includeDiff:g.includeDiff||(f?.includeDiff&&f.includeDiff.toLowerCase()!=="none"?f.includeDiff:null),resourceLock:g.resourceLock||f?.resourceLock||null,maxIterations:g.maxIterations??null,onMaxIterations:g.onMaxIterations||null,subflowDomainId:g.subflowDomainId||null,subflowRef:W?.subflowRef||null,escapeBadges:[],danglingEdges:[],errorCount:i.get(g.id)||0,warningCount:o.get(g.id)||0};v.push(k),l.set(k.id,k)}let p=[],c=0;for(let g of e.edges||[]){let f=l.get(g.fromStepId);if(!f)continue;let R=(g.kind||"").toLowerCase();if(R==="onmaxiterations"||R==="onbudgetexceeded"||kn(g.toStepId)){let P=g.toStepId,L=R==="onmaxiterations"?`超限→${P}`:R==="onbudgetexceeded"?`超预算→${P}`:`${rs(g.kind,g.branchName,g.sourceSubflowExit)||g.kind}→${P}`;f.escapeBadges.some(k=>k.label===L)||f.escapeBadges.push({label:L,target:P,kind:P==="$escalate"?"escalate":P==="$fail"?"fail":"max_iter"});continue}if(!l.has(g.toStepId))continue;let{isHappy:W,isFail:T}=eo(g.kind,g.decisionRole);p.push({id:`pe_${c++}_${g.fromStepId}_${g.toStepId}`,from:g.fromStepId,to:g.toStepId,kind:g.kind,label:rs(g.kind,g.branchName,g.sourceSubflowExit),branchName:g.branchName||null,exitName:g.sourceSubflowExit||null,isHappy:W,isFail:T,isLoopEdge:!!g.isLoopEdge,isBoundedLoopEdge:!!g.isBoundedLoopEdge,maxIterations:g.maxIterations??f.maxIterations,startsNewRound:!!g.startsNewRound})}let m=new Map;for(let g of e.loopBoundaries||[]){let f=new Set(g.cycleStepIds||[g.stepId]);for(let R of f){let W=m.get(R)||new Set;for(let T of f)W.add(T);m.set(R,W)}}return{entryId:e.entryStepId||v[0]?.id||"",nodes:v,edges:p,subflowDomains:e.subflowDomains||[],loopCycleMap:m}}function Br(e){let t=76;if(!!(e.model||e.skills&&e.skills.length>0||e.exitCheckCount&&e.exitCheckCount>0||e.targetBranch||e.verifyMode||e.deliverMode||e.publishMode||e.joinMode||e.checkpoint||e.includeDiff||e.resourceLock||e.uses||e.when)&&(t+=22),e.kind==="parallel"){let s=Math.min(6,e.parallelBranches?.length||e.parallelBranchIds?.length||0);s>0&&(t+=s*20+10)}return(e.escapeBadges.length>0||e.danglingEdges.length>0)&&(t+=20),t}function so(e,t="TD"){let n=t==="TD"?224:210,s=t==="TD"?56:72,r=t==="TD"?42:34,i=36,o=36,l=e.nodes;if(l.length===0)return{direction:t,width:320,height:180,nodes:[],edges:[],subflowBoxes:[],nodeMap:new Map,loopCycleMap:e.loopCycleMap};let v=e.edges.filter(S=>!S.isLoopEdge&&S.from!==S.to),p=e.edges.filter(S=>S.isLoopEdge||S.from===S.to),c=new Map,m=new Map;for(let S of l)c.set(S.id,[]),m.set(S.id,[]);for(let S of v)c.get(S.from)?.push(S),m.get(S.to)?.push(S);let g=new Map;for(let S of l)g.set(S.id,(m.get(S.id)||[]).length);let f=new Map,R=[];e.entryId&&g.get(e.entryId)===0&&(R.push(e.entryId),f.set(e.entryId,0));for(let S of l)S.id!==e.entryId&&(g.get(S.id)||0)===0&&(R.push(S.id),f.set(S.id,0));if(R.length===0){let S=e.entryId||l[0].id;R.push(S),f.set(S,0)}let W=new Set,T=0;for(;T<R.length;){let S=R[T++];if(W.has(S))continue;W.add(S);let _=f.get(S)??0;for(let Z of c.get(S)||[]){let se=f.get(Z.to)??-1;_+1>se&&f.set(Z.to,_+1);let j=(g.get(Z.to)||1)-1;g.set(Z.to,j),j<=0&&!W.has(Z.to)&&R.push(Z.to)}}for(let S of l)if(!f.has(S.id)){let _=(m.get(S.id)||[]).map(Z=>f.get(Z.from)).filter(Z=>Z!==void 0);f.set(S.id,_.length>0?Math.max(..._)+1:0)}let P=new Set,L=e.entryId||l[0].id;for(;L&&!P.has(L);){P.add(L);let S=c.get(L)||[];L=(S.find(Z=>Z.isHappy)||S[0])?.to}let k=Math.max(0,...f.values()),D=Array.from({length:k+1},()=>[]);for(let S of l)D[f.get(S.id)??0].push(S);let I=new Map;for(let S=0;S<=k;S++){let _=D[S];_.sort((Z,se)=>{let j=P.has(Z.id)?0:1,te=P.has(se.id)?0:1;if(j!==te)return j-te;let X=pe=>{let z=(m.get(pe)||[]).map(J=>I.get(J.from)).filter(J=>J!==void 0);return z.length?z.reduce((J,ae)=>J+ae,0)/z.length:99},oe=X(Z.id)-X(se.id);return Math.abs(oe)>.01?oe:Z.id.localeCompare(se.id)}),_.forEach((Z,se)=>I.set(Z.id,se))}let B=new Map;for(let S of l)B.set(S.id,Br(S));let C=D.map(S=>S.reduce((_,Z)=>Math.max(_,t==="TD"?B.get(Z.id)||88:n),88)),h=[],H=t==="TD"?o:i;for(let S=0;S<=k;S++)h.push(H),H+=C[S]+s;let F=Math.max(1,...D.map(S=>S.length)),K=Array.from({length:F},()=>t==="TD"?n:96);if(t==="LR")for(let S of l){let _=I.get(S.id)||0;K[_]=Math.max(K[_],B.get(S.id)||92)}let Y=[],x=t==="TD"?i:o;for(let S=0;S<F;S++)Y.push(x),x+=K[S]+r;let E=[],w=new Map;for(let S of l){let _=f.get(S.id)??0,Z=I.get(S.id)??0,se=B.get(S.id)||88,j=t==="TD"?Y[Z]:h[_],te=t==="TD"?h[_]:Y[Z],X={...S,x:j,y:te,w:n,h:se,layer:_,lane:Z};E.push(X),w.set(X.id,X)}let V=[];for(let S of e.subflowDomains){let _=S.stepIds.map(X=>w.get(X)).filter(X=>!!X);if(_.length===0)continue;let Z=Math.min(..._.map(X=>X.x))-14,se=Math.min(..._.map(X=>X.y))-26,j=Math.max(..._.map(X=>X.x+X.w))+14,te=Math.max(..._.map(X=>X.y+X.h))+14;V.push({domainId:S.domainId,subflowRef:S.subflowRef,x:Z,y:se,w:j-Z,h:te-se})}let $=[],q=new Map;for(let S of v){let _=q.get(S.from)||[];_.push(S),q.set(S.from,_)}for(let S of v){let _=w.get(S.from),Z=w.get(S.to);if(!_||!Z)continue;let se=q.get(S.from)||[S],j=se.indexOf(S),te=se.length>1?(j-(se.length-1)/2)*20:0;if(t==="TD"){let X=_.x+_.w/2+te,oe=_.y+_.h,pe=Z.x+Z.w/2,z=Z.y,J=Math.max(28,Math.abs(z-oe)*.48),ae=`M ${X} ${oe} C ${X} ${oe+J}, ${pe} ${z-J}, ${pe} ${z}`;$.push({...S,path:ae,labelX:(X+pe)/2+(Math.abs(X-pe)<12?0:pe>X?8:-8),labelY:(oe+z)/2})}else{let X=_.x+_.w,oe=_.y+_.h/2+te*.7,pe=Z.x,z=Z.y+Z.h/2,J=Math.max(28,Math.abs(pe-X)*.48),ae=`M ${X} ${oe} C ${X+J} ${oe}, ${pe-J} ${z}, ${pe} ${z}`;$.push({...S,path:ae,labelX:(X+pe)/2,labelY:(oe+z)/2-8})}}let d=Math.max(...E.map(S=>S.x+S.w)),u=Math.max(...E.map(S=>S.y+S.h)),y=[],O=[...p].sort((S,_)=>{let Z=w.get(S.from),se=w.get(S.to),j=w.get(_.from),te=w.get(_.to),X=Z&&se?Math.abs(Z.layer-se.layer):0,oe=j&&te?Math.abs(j.layer-te.layer):0;return X-oe}),U=t==="TD"?d:u;for(let S of O){let _=w.get(S.from),Z=w.get(S.to);if(!_||!Z)continue;let se=Math.min(_.layer,Z.layer),j=Math.max(_.layer,Z.layer),te=0;for(;te<y.length&&y[te].some(([oe,pe])=>!(j<oe||se>pe));)te++;if(y[te]||(y[te]=[]),y[te].push([se,j]),t==="TD"){let X=d+36+te*34;U=Math.max(U,X+34);let oe=_.x+_.w,pe=_.y+_.h*.62,z=Z.x+Z.w,J=Z.y+Z.h*.36,ae=J<pe?-1:1,G=Math.min(12,Math.abs(J-pe)/2),ie=pe===J?`M ${oe} ${pe} C ${X} ${pe-28}, ${X} ${J+28}, ${z} ${J}`:`M ${oe} ${pe} L ${X-G} ${pe} Q ${X} ${pe} ${X} ${pe+ae*G} L ${X} ${J-ae*G} Q ${X} ${J} ${X-G} ${J} L ${z} ${J}`;$.push({...S,path:ie,labelX:X,labelY:(pe+J)/2,loopTrack:te})}else{let X=u+34+te*30;U=Math.max(U,X+26);let oe=_.x+_.w*.62,pe=_.y+_.h,z=Z.x+Z.w*.36,J=Z.y+Z.h,ae=z<oe?-1:1,G=Math.min(12,Math.abs(z-oe)/2),ie=oe===z?`M ${oe} ${pe} C ${oe-28} ${X}, ${z+28} ${X}, ${z} ${J}`:`M ${oe} ${pe} L ${oe} ${X-G} Q ${oe} ${X} ${oe+ae*G} ${X} L ${z-ae*G} ${X} Q ${z} ${X} ${z} ${X-G} L ${z} ${J}`;$.push({...S,path:ie,labelX:(oe+z)/2,labelY:X-4,loopTrack:te})}}let b=Math.max(360,(t==="TD"?U:d)+i+20),M=Math.max(240,(t==="TD"?u:U)+o+20);return{direction:t,width:b,height:M,nodes:E,edges:$,subflowBoxes:V,nodeMap:w,loopCycleMap:e.loopCycleMap}}var ls={agent:{icon:"🤖",label:"Agent",cls:"wf-kind-agent"},parallel:{icon:"⑂",label:"并行",cls:"wf-kind-parallel"},approval:{icon:"🛡",label:"审批",cls:"wf-kind-approval"},verify:{icon:"✓",label:"验证",cls:"wf-kind-verify"},decision:{icon:"❖",label:"决策",cls:"wf-kind-decision"},publish:{icon:"↗",label:"发布",cls:"wf-kind-publish"},deliver:{icon:"🚀",label:"交付",cls:"wf-kind-deliver"},subflow:{icon:"⧉",label:"子流程",cls:"wf-kind-subflow"}};function Er(e){switch(e){case"approval":return[{portKind:"onApprove",label:"批准",cls:"is-happy"},{portKind:"onReject",label:"驳回",cls:"is-fail"}];case"verify":case"publish":return[{portKind:"onPass",label:"通过",cls:"is-happy"},{portKind:"onFail",label:"失败",cls:"is-fail"}];case"decision":return[{portKind:"decisionBranch",label:"+分支",cls:"is-happy"}];case"deliver":return[{portKind:"onMergeFail",label:"合入失败",cls:"is-fail"}];case"subflow":return[{portKind:"subflowExit",label:"出口",cls:"is-happy"}];case"parallel":default:return[{portKind:"next",label:"下一步",cls:"is-happy"}]}}function Pr(e){if(!e)return"";let t=nn(e);if(t==="pro")return'<span class="wf-chip wf-chip-pro">PRO</span>';if(t==="flash")return'<span class="wf-chip wf-chip-flash">FLASH</span>';if(t==="lite")return'<span class="wf-chip wf-chip-lite">LITE</span>';let n=e.length>16?`${e.slice(0,15)}…`:e;return`<span class="wf-chip wf-chip-model" title="${a(e)}">${a(n)}</span>`}function oo(e){return e>=1e6?`${(e/1e6).toFixed(1)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function ao(e){let t=new Map,n=new Map;if(!Array.isArray(e))return{byStepId:t,byDomainId:n};for(let s of e)if(s&&(s.insertedDomainId&&n.set(s.insertedDomainId,s),s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let r of s.insertedStepIds)r&&t.set(r,s);return{byStepId:t,byDomainId:n}}function Cr(e,t){let n=t.executions.filter(k=>k.stepId===e.id),s=e.kind==="parallel"?t.executions.filter(k=>k.stepId.startsWith(`${e.id}/`)):[],r=n[n.length-1],i=t.run,o=!!(i?.currentStepId&&i.currentStepId===e.id&&!i.isTerminal),l=r?.status||"Pending";o&&(t.isApprovalWait||i?.waitingApproval||i?.status==="WaitingApproval")?l="WaitingApproval":o&&i?.status==="WaitingVerify"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingVerify")&&(l="WaitingVerify"):o&&i?.status==="WaitingMerge"?(!r||r.status==="Pending"||r.status==="Running"||r.status==="WaitingMerge")&&(l="WaitingMerge"):o&&i?.status==="Running"&&(!r||r.status==="Pending"||r.status==="Running")&&(l="Running");let v="rt-pending",p="○",c="待执行";l==="Completed"||l==="Done"?(v="rt-done",p="✓",c="已完成"):l==="Running"?(v="rt-running",p="●",c="执行中"):l==="WaitingVerify"?(v="rt-running",p="🧪",c="验证中"):l==="WaitingMerge"?(v="rt-running",p="🔀",c="合入中"):l==="WaitingApproval"?(v="rt-approval",p="⏳",c="待审批"):l==="Skipped"?(v="rt-skipped",p="↷",c="已跳过"):l==="Failed"||l==="Escalated"?(v="rt-failed",p="✕",c=l==="Escalated"?"已升级":"失败"):l==="Cancelled"&&(v="rt-cancelled",p="⊘",c="已中止");let m,g;if(e.kind==="parallel"){let k=new Map((i?.activeParallelBranches||[]).map(B=>[B.compiledBranchId,B])),D=new Map;for(let B of s)D.set(B.stepId,B);let I=e.parallelBranches&&e.parallelBranches.length>0?e.parallelBranches:[...new Set([...e.parallelBranchIds||[],...s.map(B=>B.stepId),...(i?.activeParallelBranches||[]).filter(B=>B.compiledBranchId.startsWith(`${e.id}/`)).map(B=>B.compiledBranchId)])].map(B=>({id:B.includes("/")?B.slice(B.lastIndexOf("/")+1):B,compiledId:B,title:null,model:null,adapter:null}));if(I.length>0){g=I.map(h=>{let H=k.get(h.compiledId),F=D.get(h.compiledId),K=H?.status||F?.status||"Pending",Y=bt(K);return{branchId:h.id,compiledId:h.compiledId,title:h.title,status:K,icon:Y.icon,cls:Y.cls,model:H?.model||F?.model||h.model||null,adapter:H?.adapterName||F?.adapterName||h.adapter||null,sessionId:H?.sessionId||null,verdict:H?.verdict||F?.verdict||null}});let B=g.filter(h=>h.status==="Completed"||h.status==="Done"||h.status==="Skipped").length,C=g.filter(h=>h.status==="Running").length;m=C>0?`⑂ ${B}/${g.length} (运行:${C})`:`⑂ ${B}/${g.length}`}}let f=0;if(i?.loopDomainIterations)for(let[k,D]of Object.entries(i.loopDomainIterations))(k===e.id||k.endsWith(`::${e.id}`))&&(f=Math.max(f,D));let R=i?.stepGlobalAttempts?.[e.id]||n.length,W="";e.maxIterations&&(f>0||R>1)?W=`↺ ${Math.max(f,R)}/${e.maxIterations}`:R>1&&(W=`↺ ×${R}`);let T=[];if(r?.startedAtUtc){let k=new Date(r.startedAtUtc).getTime(),D=r.endedAtUtc?new Date(r.endedAtUtc).getTime():Date.now(),I=Math.max(0,(D-k)/1e3);Number.isFinite(I)&&T.push(Ke(I))}let L=[...n,...s].reduce((k,D)=>k+(D.inputTokens||0)+(D.outputTokens||0),0);return L>0&&T.push(`${oo(L)} tok`),{statusCls:v,statusIcon:p,statusLabel:c,loopText:W,telemetryText:T.join(" · "),isCurrent:o,parallelSummary:m,parallelBranches:g}}function $n(e,t){let n=`wfc_${Math.random().toString(36).slice(2,8)}`,s=t.direction||"TD",r=!!t.readOnly,i="pan",o=null,l=new Set,v=null,p=null,c=!!t.initialViewport,m=t.initialViewport?{...t.initialViewport}:{tx:20,ty:20,scale:1};e.innerHTML=`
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
  `;let g=e.querySelector(".wf-dag-stage"),f=e.querySelector(".wf-canvas-world"),R=e.querySelector(".wf-svg-layer"),W=e.querySelector(".wf-html-layer"),T=e.querySelector(".wf-marquee-box"),P=e.querySelector(".wf-edge-floating-bar"),L=e.querySelector(".wf-runtime-step-detail"),k=null,D={x:0,y:0},I={tx:0,ty:0},B=null,C=null,h=!1,H=()=>{f.style.transform=`translate3d(${m.tx.toFixed(1)}px, ${m.ty.toFixed(1)}px, 0) scale(${m.scale.toFixed(3)})`,t.onViewportChange?.({...m})},F=(b,M)=>{let S=g.getBoundingClientRect();return{x:(b-S.left-m.tx)/m.scale,y:(M-S.top-m.ty)/m.scale}},K=()=>{if(!o||o.nodes.length===0)return;let b=g.getBoundingClientRect(),M=Math.max(240,b.width||g.clientWidth||640),S=Math.max(180,b.height||g.clientHeight||360),_=24,Z=(M-_*2)/Math.max(1,o.width),se=(S-_*2)/Math.max(1,o.height),j=Math.max(.32,Math.min(t.mode==="runtime"?1.05:1.12,Math.min(Z,se)));m={scale:j,tx:Math.max(_,(M-o.width*j)/2),ty:Math.max(_,(S-o.height*j)/2)},c=!0,H()},Y=(b,M)=>{let S=g.getBoundingClientRect(),_=M?M.x-S.left:S.width/2,Z=M?M.y-S.top:S.height/2,se=m.scale,j=Math.max(.25,Math.min(2.2,se*b)),te=j/se;m={scale:j,tx:_-(_-m.tx)*te,ty:Z-(Z-m.ty)*te},H()},x=b=>{if(!o||b.length===0)return;let M=b.map(oe=>o.nodeMap.get(oe)).filter(oe=>!!oe);if(M.length===0)return;let S=Math.min(...M.map(oe=>oe.x)),_=Math.min(...M.map(oe=>oe.y)),Z=Math.max(...M.map(oe=>oe.x+oe.w)),se=Math.max(...M.map(oe=>oe.y+oe.h)),j=(S+Z)/2,te=(_+se)/2,X=g.getBoundingClientRect();m.tx=X.width/2-j*m.scale,m.ty=X.height/2-te*m.scale,H()},E=()=>{let b=v&&o&&o.edges.find(M=>M.id===v)||null;w(b),t.onSelectionChange?.([...l],b),t.mode==="runtime"&&q()},w=b=>{if(!b||t.mode!=="studio"||r||!t.onDeleteEdge){P.classList.add("hidden"),P.innerHTML="";return}P.classList.remove("hidden"),P.innerHTML=`
      <span class="mono" style="font-size:11px;">${a(b.from)} → ${a(b.to)} (${a(b.label||b.kind)})</span>
      <button type="button" class="btn btn-danger btn-xs" id="${n}_delEdge">删除连线</button>
    `,P.querySelector(`#${n}_delEdge`)?.addEventListener("click",M=>{M.stopPropagation(),t.onDeleteEdge?.(b)})},V=()=>{if(!o)return;let b=W.querySelectorAll(".wf-node-card"),M=R.querySelectorAll("g[data-edge-id]");if(!C){b.forEach(se=>{se.classList.remove("is-related","is-dimmed","is-loop-member")}),M.forEach(se=>{se.classList.remove("is-related","is-dimmed")});return}let S=new Set([C]),_=o.loopCycleMap.get(C)||new Set;for(let se of _)S.add(se);let Z=new Set;for(let se of o.edges)(se.from===C||se.to===C||_.has(se.from)&&_.has(se.to))&&(Z.add(se.id),S.add(se.from),S.add(se.to));b.forEach(se=>{let j=se.dataset.stepId||"";se.classList.toggle("is-related",S.has(j)),se.classList.toggle("is-loop-member",_.has(j)&&j!==C),se.classList.toggle("is-dimmed",!S.has(j))}),M.forEach(se=>{let j=se.dataset.edgeId||"";se.classList.toggle("is-related",Z.has(j)),se.classList.toggle("is-dimmed",!Z.has(j))})},$=()=>{W.querySelectorAll(".wf-node-card").forEach(b=>{b.classList.toggle("is-selected",l.has(b.dataset.stepId||""))}),R.querySelectorAll("g[data-edge-id]").forEach(b=>{b.classList.toggle("is-selected",b.dataset.edgeId===v)})},q=()=>{if(!L||t.mode!=="runtime")return;let b=[...l][0];if(!b||!o||!p){L.classList.add("hidden"),L.innerHTML="";return}let M=o.nodeMap.get(b);if(!M){L.classList.add("hidden");return}let S=p.executions.filter(z=>z.stepId===b||M.kind==="parallel"&&z.stepId.startsWith(`${b}/`)).slice().reverse(),_=new Map((p.run?.activeParallelBranches||[]).map(z=>[z.executionId,z])),Z=p.currentPrompt?.stepId===b&&!p.run?.isTerminal,se=ls[M.kind]||ls.agent,j=ao(p.run?.spliceHistory),te=j.byStepId.get(b)||(M.subflowDomainId?j.byDomainId.get(M.subflowDomainId):void 0),X=te?`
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
      `:"",oe=S.length>0?S.map(z=>{let J=z.startedAtUtc?Ke(Math.max(0,((z.endedAtUtc?new Date(z.endedAtUtc).getTime():Date.now())-new Date(z.startedAtUtc).getTime())/1e3)):"-",ae=(z.inputTokens||0)+(z.outputTokens||0),ie=z.stepId!==b&&z.stepId.startsWith(`${b}/`)?z.stepId.slice(b.length+1):z.parallelBranchId||"",ee=_.get(z.executionId),ue=bt(z.status);return`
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
                <span class="text-faint" style="margin-left:auto;">${a(J)}${ae>0?` · ${oo(ae)} tok`:""} · ${a(De(z.startedAtUtc))}</span>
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
          `}).join(""):'<div class="text-faint" style="font-size:11.5px;">该步骤尚未产生执行记录。</div>',pe=Z&&(p.currentPrompt?.fullPrompt||p.currentPrompt?.prompt)?`
        <details class="wf-rt-prompt-box">
          <summary>查看当前步骤 Prompt</summary>
          <pre class="wf-local-prompt-pre">${a(p.currentPrompt.fullPrompt||p.currentPrompt.prompt||"")}</pre>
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
      ${X}
      <div class="wf-rt-attempts">${oe}</div>
      ${pe}
    `,L.querySelector(`#${n}_closeRtDetail`)?.addEventListener("click",()=>{l.clear(),$(),L.classList.add("hidden")}),L.querySelectorAll("[data-open-artifact]").forEach(z=>{z.onclick=()=>{let J=z.dataset.openArtifact||"";J&&(p?.onOpenArtifact?p.onOpenArtifact(J):Oe(J,"已复制产物路径"))}})},d=b=>{o=so(b,s),R.setAttribute("width",String(o.width)),R.setAttribute("height",String(o.height)),R.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`),f.style.width=`${o.width}px`,f.style.height=`${o.height}px`;let M=p?.run&&!p.run.isTerminal?p.run.currentStepId:null,S=p?.executions[p.executions.length-1],_=ao(p?.run?.spliceHistory),Z=o.subflowBoxes.map(j=>{let te=_.byDomainId.get(j.domainId),X=te?" is-spliced-subflow":"",oe=te?`⚡[v${te.graphVersionAfter} Splice] `:"";return`
      <g class="wf-subflow-group${X}">
        <rect class="wf-subflow-box" x="${j.x}" y="${j.y}" width="${j.w}" height="${j.h}" rx="10" ry="10"></rect>
        <text class="wf-subflow-label" x="${j.x+10}" y="${j.y+16}">${oe}⧉ ${a(j.domainId)} (${a(j.subflowRef)})</text>
      </g>
    `}).join(""),se=o.edges.map(j=>{let te=j.id===v,X=!!(M&&(j.to===M&&S?.stepId===j.from||j.from===M)),oe=j.isLoopEdge?`${n}_arr_loop`:j.isFail?`${n}_arr_fail`:j.isHappy?`${n}_arr_happy`:`${n}_arr_def`,pe=["wf-edge-group",j.isLoopEdge?"is-loop":"",j.isFail?"is-fail":"",j.isHappy?"is-happy":"",te?"is-selected":"",X?"is-runtime-active":""].filter(Boolean).join(" "),z=j.isLoopEdge&&j.maxIterations?`${j.label||"回环"} ≤${j.maxIterations}`:j.label,J=j.startsNewRound?`${z?`${z} · `:""}↻新轮`:z,ae=J?Math.max(32,J.length*10+14):0,G=J?`<g class="wf-edge-label-g" transform="translate(${j.labelX.toFixed(1)}, ${j.labelY.toFixed(1)})">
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
      ${Z}
      ${se}
      <path class="wf-edge-draft hidden" id="${n}_draftPath" d=""></path>
    `,W.innerHTML=o.nodes.map(j=>{let te=ls[j.kind]||ls.agent,X=l.has(j.id),oe=p?Cr(j,p):null,pe=_.byStepId.get(j.id)||(j.subflowDomainId?_.byDomainId.get(j.subflowDomainId):void 0),z=[];if(pe){let ee=`运行期热插桩 v${pe.graphVersionBefore}→v${pe.graphVersionAfter} · ${pe.operation} @ ${pe.anchorStepId}${pe.reason?` · ${pe.reason}`:""}`;z.push(`<span class="wf-chip wf-chip-splice" title="${a(ee)}">⚡ Splice v${pe.graphVersionAfter}</span>`)}if(j.kind==="agent"&&j.model&&z.push(Pr(j.model)),j.skills&&j.skills.length>0){let ee=j.skills.slice(0,2).map(ue=>ue.replace(/^(repo|global|user|builtin):/i,""));for(let ue of ee)z.push(`<span class="wf-chip wf-chip-skill" title="Skill: ${a(ue)}">${a(ue)}</span>`);j.skills.length>2&&z.push(`<span class="wf-chip wf-chip-skill">+${j.skills.length-2}</span>`)}j.exitCheckCount&&j.exitCheckCount>0&&z.push(`<span class="wf-chip wf-chip-check" title="确定性门禁检查数">✓${j.exitCheckCount}</span>`),j.verifyMode&&z.push(`<span class="wf-chip">${a(j.verifyMode)}</span>`),j.publishMode&&z.push(`<span class="wf-chip wf-chip-branch">${a(j.publishMode)}</span>`),j.deliverMode&&z.push(`<span class="wf-chip wf-chip-branch">${a(j.deliverMode)}</span>`),j.kind==="parallel"&&j.joinMode&&z.push(`<span class="wf-chip wf-chip-join" title="并行汇合策略">join:${a(j.joinMode)}</span>`),oe?.parallelSummary&&z.push(`<span class="wf-chip wf-chip-tel" title="并行分支进度">${a(oe.parallelSummary)}</span>`),j.checkpoint&&z.push(`<span class="wf-chip wf-chip-cp" title="检查点策略: ${a(j.checkpoint)}">📌 ${a(j.checkpoint)}</span>`),j.includeDiff&&z.push(`<span class="wf-chip wf-chip-diff" title="自动注入 Diff: ${a(j.includeDiff)}">Δ ${a(j.includeDiff)}</span>`),j.resourceLock&&z.push(`<span class="wf-chip wf-chip-lock" title="宿主资源锁: ${a(j.resourceLock)}">🔒 ${a(j.resourceLock)}</span>`),j.targetBranch&&z.push(`<span class="wf-chip wf-chip-branch" title="目标分支">⎇ ${a(j.targetBranch)}</span>`),j.uses&&z.push(`<span class="wf-chip wf-chip-subflow" title="${a(j.uses)}">uses:${a(j.uses.replace(/^(builtin|global|repo):/i,""))}</span>`),j.when&&z.push(`<span class="wf-chip" title="when: ${a(j.when)}">when</span>`),j.maxIterations&&!oe?.loopText&&z.push(`<span class="wf-chip wf-chip-loop" title="最大循环次数">↺≤${j.maxIterations}</span>`),oe?.loopText&&z.push(`<span class="wf-chip wf-chip-loop">${a(oe.loopText)}</span>`),oe?.telemetryText&&z.push(`<span class="wf-chip wf-chip-tel">${a(oe.telemetryText)}</span>`);let J="";j.kind==="parallel"&&(oe?.parallelBranches&&oe.parallelBranches.length>0?J=`<div class="wf-parallel-branches">${oe.parallelBranches.map(ee=>`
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
             ${Er(j.kind).map(ee=>`<button type="button" class="wf-port ${ee.cls}" data-port-from="${a(j.id)}" data-port-kind="${a(ee.portKind)}" title="拖拽连线：${a(ee.label)}">●</button>`).join("")}
           </div>`:"";return`
        <div class="${["wf-node-card",te.cls,X?"is-selected":"",j.isEntry?"is-entry":"",j.errorCount>0?"has-error":"",pe?"is-spliced-node":"",oe?oe.statusCls:"",oe?.isCurrent?"is-current-step":""].filter(Boolean).join(" ")}" data-step-id="${a(j.id)}" style="left:${j.x}px;top:${j.y}px;width:${j.w}px;min-height:${j.h}px;">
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
      `}).join(""),W.querySelectorAll(".wf-node-card").forEach(j=>{let te=j.dataset.stepId||"";j.addEventListener("mouseenter",()=>{C=te,V()}),j.addEventListener("mouseleave",()=>{C===te&&(C=null,V())}),j.addEventListener("click",X=>{X.stopPropagation(),v=null,t.mode==="studio"&&(X.shiftKey||X.ctrlKey||X.metaKey)?l.has(te)?l.delete(te):l.add(te):l=new Set([te]),$(),E()}),j.addEventListener("dblclick",X=>{X.stopPropagation(),t.onNodeDoubleClick?.(te)})}),W.querySelectorAll(".wf-port").forEach(j=>{j.addEventListener("pointerdown",te=>{te.stopPropagation(),te.preventDefault();let X=j.dataset.portFrom||"",oe=j.dataset.portKind||"next",pe=F(te.clientX,te.clientY);k="connect",B={stepId:X,portKind:oe,x:pe.x,y:pe.y},g.classList.add("is-connecting")})}),R.querySelectorAll("g[data-edge-id]").forEach(j=>{j.addEventListener("click",te=>{te.stopPropagation();let X=j.dataset.edgeId||null;l.clear(),v=v===X?null:X,$(),E()})}),H(),t.mode==="runtime"&&q()},u=b=>{b.preventDefault();let M=b.deltaY<0?1.12:1/1.12;Y(M,{x:b.clientX,y:b.clientY})},y=b=>{if(b.button!==0&&b.button!==1)return;let M=b.target;if(!(M?.closest(".wf-node-card")||M?.closest(".wf-runtime-mini-controls")||M?.closest(".wf-edge-floating-bar")))if(D={x:b.clientX,y:b.clientY},t.mode==="studio"&&(b.shiftKey||i==="select")&&b.button===0){k="marquee",T.classList.remove("hidden");let S=g.getBoundingClientRect();T.style.left=`${b.clientX-S.left}px`,T.style.top=`${b.clientY-S.top}px`,T.style.width="0px",T.style.height="0px"}else k="pan",I={tx:m.tx,ty:m.ty},g.classList.add("is-panning")},O=b=>{if(!(!k||h)){if(k==="pan")m.tx=I.tx+(b.clientX-D.x),m.ty=I.ty+(b.clientY-D.y),H();else if(k==="marquee"){let M=g.getBoundingClientRect(),S=Math.min(D.x,b.clientX)-M.left,_=Math.min(D.y,b.clientY)-M.top,Z=Math.abs(b.clientX-D.x),se=Math.abs(b.clientY-D.y);T.style.left=`${S}px`,T.style.top=`${_}px`,T.style.width=`${Z}px`,T.style.height=`${se}px`}else if(k==="connect"&&B){let M=F(b.clientX,b.clientY),S=R.querySelector(`#${n}_draftPath`);if(S){S.classList.remove("hidden");let _=B.x,Z=B.y,se=(M.x-_)*.45,j=(M.y-Z)*.45,te=s==="TD"?`M ${_} ${Z} C ${_} ${Z+j}, ${M.x} ${M.y-j}, ${M.x} ${M.y}`:`M ${_} ${Z} C ${_+se} ${Z}, ${M.x-se} ${M.y}, ${M.x} ${M.y}`;S.setAttribute("d",te)}}}},U=b=>{if(!k||h)return;let M=k;if(k=null,g.classList.remove("is-panning","is-connecting"),M==="pan")Math.hypot(b.clientX-D.x,b.clientY-D.y)<5&&(l.size>0||v)&&(l.clear(),v=null,$(),E());else if(M==="marquee"){if(T.classList.add("hidden"),o){let S=F(Math.min(D.x,b.clientX),Math.min(D.y,b.clientY)),_=F(Math.max(D.x,b.clientX),Math.max(D.y,b.clientY)),Z=b.shiftKey?new Set(l):new Set;for(let se of o.nodes)se.x<_.x&&se.x+se.w>S.x&&se.y<_.y&&se.y+se.h>S.y&&Z.add(se.id);l=Z,v=null,$(),E()}}else if(M==="connect"&&B){let S=R.querySelector(`#${n}_draftPath`);S&&S.classList.add("hidden");let Z=document.elementFromPoint(b.clientX,b.clientY)?.closest(".wf-node-card")?.dataset.stepId;Z&&Z!==B.stepId&&t.onConnectPort?.(B.stepId,B.portKind,Z),B=null}};return g.addEventListener("wheel",u,{passive:!1}),g.addEventListener("pointerdown",y),window.addEventListener("pointermove",O),window.addEventListener("pointerup",U),e.querySelectorAll("[data-rt-act]").forEach(b=>{b.onclick=M=>{M.stopPropagation();let S=b.dataset.rtAct;S==="fit"?K():S==="zoomIn"?Y(1.18):S==="zoomOut"&&Y(1/1.18)}}),{render(b,M={}){M.direction&&(s=M.direction),M.readOnly!==void 0&&(r=M.readOnly),M.selectedStepIds!==void 0&&(l=new Set(M.selectedStepIds)),M.selectedEdgeId!==void 0&&(v=M.selectedEdgeId),M.runtimeOverlay!==void 0&&(p=M.runtimeOverlay),d(b),M.fitIfFirst&&!c&&window.requestAnimationFrame(()=>{h||K()})},setInteractionTool(b){i=b,g.classList.toggle("is-select-tool",b==="select")},fitToView:K,zoomBy(b){Y(b)},centerOnNodes:x,getViewport(){return{...m}},setViewport(b){m={...b},c=!0,H()},getLayout(){return o},destroy(){h=!0,g.removeEventListener("wheel",u),g.removeEventListener("pointerdown",y),window.removeEventListener("pointermove",O),window.removeEventListener("pointerup",U)}}}var io=/\.(png|jpe?g|webp|gif|bmp|svg)$/i,Us=/\.(md|markdown|txt|json|ya?ml|log|csv|xml|html?|cs|ts|tsx|js|py|sh|ps1)$/i;function Rt(e){return e.trim().replace(/\\/g,"/").replace(/^\.\/+/,"")}function lo(e){let t=Rt(e),n=t.lastIndexOf("/");return n>=0?t.slice(n+1):t}function ro(e,t){let n=Rt(e).toLowerCase();if(!n)return;let s=t.find(o=>Rt(o.relativePath).toLowerCase()===n||Rt(o.storagePath).toLowerCase()===n);if(s)return s;let r=t.find(o=>n.endsWith(`/${Rt(o.relativePath).toLowerCase()}`)||Rt(o.storagePath).toLowerCase().endsWith(`/${n}`));if(r)return r;let i=lo(n);if(i)return t.find(o=>o.fileName.toLowerCase()===i)}function Lr(e){if(!e)return[];let t=[],n=new Set,s=/(?:[A-Za-z]:[\\/][^\s"'`<>()[\]]+|(?:[\w.-]+[\\/])*[\w.-]+\.(?:png|jpe?g|webp|gif|md|markdown|txt|json|ya?ml|log|pdf|html?))/gi,r;for(;(r=s.exec(e))!==null;){let i=r[0].replace(/[.,;:!?)\]]+$/,"");if(i.length<4)continue;let o=Rt(i).toLowerCase();n.has(o)||(n.add(o),t.push(i))}return t}function Ar(e,t,n){let s=Array.isArray(e.detail.workspaceFiles)?e.detail.workspaceFiles:[],r=Array.isArray(e.detail.attachments)?e.detail.attachments:[],i=[],o=new Set,l=(m,g)=>{let f=`ws:${Rt(m.relativePath).toLowerCase()}`;o.has(f)||(o.add(f),i.push({key:f,label:m.relativePath,relativePath:m.relativePath,rawPath:m.storagePath,isImage:m.isImage||io.test(m.fileName),isText:m.isText||m.isMarkdown||Us.test(m.fileName),sizeBytes:m.sizeBytes,mimeType:m.mimeType,sourceTag:g,fileInfo:m}))},v=(m,g)=>{let f=m?.trim();if(!f)return;let R=ro(f,s);if(R){l(R,g);return}let W=Rt(f),T=`raw:${W.toLowerCase()}`;if(o.has(T))return;o.add(T);let P=lo(W)||f,L=/^[A-Za-z]:\//.test(W)||W.startsWith("/");i.push({key:T,label:L?P:W,relativePath:L?void 0:W,rawPath:f,isImage:io.test(P),isText:Us.test(P),sourceTag:g})};if(Array.isArray(t?.artifactPaths))for(let m of t.artifactPaths)v(m,"送审产物");for(let m=n.length-1;m>=0;m--){let g=n[m]?.artifactPath;g&&v(g,n[m].stepId||"步骤产物")}let p=`${t?.prompt||""}
${e.detail.task.waitReason||""}`;for(let m of Lr(p)){let g=ro(m,s);g?l(g,"审批提及"):(/^[A-Za-z]:[\\/]/.test(m)||m.startsWith("/"))&&v(m,"外部路径")}let c=[...s].sort((m,g)=>{let f=W=>{let T=W.relativePath.toLowerCase();return W.isImage&&(T.includes("compare")||T.includes("board"))?0:W.isImage?1:T.includes("report")||T.includes("brief")||W.role==="walkthrough"||W.role==="plan"?2:W.isMarkdown||W.isText?3:4},R=f(m)-f(g);return R!==0?R:g.updatedAtUtc.localeCompare(m.updatedAtUtc)});for(let m of c)l(m,m.role==="walkthrough"?"Walkthrough":m.role==="plan"?"方案":void 0);for(let m of r){if(m.relativePath&&o.has(`ws:${Rt(m.relativePath).toLowerCase()}`))continue;let g=`att:${m.id}`;o.has(g)||(o.add(g),i.push({key:g,label:m.fileName,relativePath:m.relativePath||void 0,rawPath:m.storagePath,isImage:m.isImage,isText:Us.test(m.fileName),sizeBytes:m.sizeBytes,mimeType:m.mimeType,sourceTag:"附件",attachment:m}))}return i}function Rr(e,t){let n=e.filter(o=>o.isImage&&(o.fileInfo||o.attachment)),s=e.filter(o=>!(o.isImage&&(o.fileInfo||o.attachment))),r=n.length>0?`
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
        ${s.slice(0,12).map(o=>{let l=e.indexOf(o),v=typeof o.sizeBytes=="number"?o.sizeBytes<1024?`${o.sizeBytes} B`:`${(o.sizeBytes/1024).toFixed(1)} KB`:"",p=!!(o.relativePath&&o.isText),c=!!(o.fileInfo||o.attachment),m=o.isImage?"🖼":p?"📄":"📎";return`
            <div class="wf-approval-file-row">
              <a href="javascript:void(0)" class="wf-material-link mono" data-approval-open-mat="${l}" title="${a(o.rawPath||o.label)}">
                <span>${m}</span>
                <span class="wf-material-link-text">${a(o.label)}</span>
              </a>
              <span class="wf-approval-file-actions">
                ${o.sourceTag?`<span class="tag">${a(o.sourceTag)}</span>`:""}
                ${v?`<span class="text-faint mono" style="font-size:10.5px;">${a(v)}</span>`:""}
                ${p?`<button type="button" class="btn btn-xs" data-approval-open-mat="${l}">📖 预览</button>`:""}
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
  `}function Dr(e){let t=new Map,n=e?.run?.spliceHistory;if(!Array.isArray(n))return t;for(let s of n)if(s&&(s.insertedEntryStepId&&t.set(s.insertedEntryStepId,s),Array.isArray(s.insertedStepIds)))for(let r of s.insertedStepIds)r&&t.set(r,s);return t}function Hr(e){let t=e?.run;if(!t)return"";let n=Array.isArray(t.spliceHistory)?t.spliceHistory:[],s=Math.max(1,t.graphVersion??1);if(n.length===0&&s<=1)return"";let r=n.slice().reverse().map(i=>{let o=`${i.anchorStepId}${i.anchorExit?`:${i.anchorExit}`:""}${i.anchorBranch?`@${i.anchorBranch}`:""}`,l=(i.insertedStepIds||[]).map(v=>`<button type="button" class="btn btn-ghost btn-xs mono" data-focus-splice-step="${a(v)}" title="在拓扑图中定位此热插桩节点">${a(v)}</button>`).join("");return`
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
  `}function Wr(e,t,n){let s=Array.isArray(t?.executions)?t.executions:[],r=Dr(t),i=new Map;for(let c of s)i.set(c.stepId,c);let o=[];if(n?.nodes?.length)for(let c of n.nodes)o.push({id:c.id,label:c.label||c.id,kind:c.kind||"step",parallelBranchIds:c.parallelBranchIds});else{let c=new Set;for(let m of s)m.stepId.includes("/")&&c.has(m.stepId.split("/")[0])||c.has(m.stepId)||(c.add(m.stepId),o.push({id:m.stepId,label:m.stepId,kind:m.stepKind}));t?.run?.currentStepId&&!c.has(t.run.currentStepId)&&o.push({id:t.run.currentStepId,label:t.run.currentStepId,kind:"step"})}if(o.length===0)return`
      <div class="text-muted" style="font-size:12px;">
        ${e.workflowRunId?"正在加载工作流步骤进度…":"工作流已绑定，等待调度器启动工作流实例后展示步骤进度。"}
      </div>
    `;let l=t?.run?.currentStepId||"",v=t?.run?.status||(e.status==="Queued"?"Pending":e.status);return`<div class="wf-progress-strip">${o.map((c,m)=>{let g=i.get(c.id),f=l===c.id,R=g?.status||"Pending";f&&e.status==="Waiting"&&e.waitKind==="WorkflowApproval"?R="WaitingApproval":f&&v==="WaitingVerify"?(!g||g.status==="Pending"||g.status==="Running"||g.status==="WaitingVerify")&&(R="WaitingVerify"):f&&v==="WaitingMerge"?(!g||g.status==="Pending"||g.status==="Running"||g.status==="WaitingMerge")&&(R="WaitingMerge"):f&&(v==="Running"||e.status==="Running")&&(!g||g.status==="Pending"||g.status==="Running")&&(R="Running");let W=bt(R),T=g&&(g.globalAttempt>1||g.loopIteration>0)?`<span class="wf-step-iter">#${g.globalAttempt}${g.loopIteration>0?`/L${g.loopIteration}`:""}</span>`:"",P="";if(c.kind.toLowerCase()==="parallel"){let D=c.parallelBranchIds?.length?c.parallelBranchIds:[...new Set(s.filter(I=>I.stepId.startsWith(`${c.id}/`)).map(I=>I.stepId))];D.length>0&&(P=`<span class="wf-step-iter">⑂${D.filter(B=>{let C=i.get(B);return C&&(C.status==="Completed"||C.status==="Done"||C.status==="Skipped")}).length}/${D.length}</span>`)}let L=r.get(c.id),k=L?`<span class="wf-step-iter wf-step-splice-badge" title="${a(`运行期热插桩 v${L.graphVersionAfter} · ${L.operation}`)}">⚡v${L.graphVersionAfter}</span>`:"";return`
      ${m>0?'<span class="wf-step-arrow" aria-hidden="true">→</span>':""}
      <div class="wf-step-pill ${W.cls}${f?" is-current":""}${L?" is-spliced-step":""}" title="${a(`${c.id} (${c.kind}) · ${W.label}${L?` · Splice v${L.graphVersionAfter}`:""}`)}">
        <span class="wf-step-icon">${W.icon}</span>
        <span class="wf-step-name">${a(c.label)}</span>
        <span class="wf-step-kind">${a(c.kind)}</span>
        ${k}
        ${P}
        ${T}
      </div>
    `}).join("")}</div>`}function Fr(e){if(!e?.run)return"";let t=e.run.activeParallelBranches||[],n=e.run.currentStepId||"",s=Array.isArray(e.executions)?e.executions:[],r=n?s.filter(o=>o.stepId.startsWith(`${n}/`)):[];return t.length===0&&r.length===0?"":`
    <div class="wf-parallel-active-strip">
      <span class="text-muted" style="font-size:11px;font-weight:600;">并行分支状态：</span>
      ${(t.length>0?t.map(o=>{let l=bt(o.status);return`<span class="tag ${l.cls}" title="${a(`${o.compiledBranchId}${o.sessionId?` · 会话 ${o.sessionId}`:""}${o.error?` · ${o.error}`:""}`)}">${l.icon} ⑂ ${a(o.branchId)}${o.model?` (${a(o.model)})`:""}${o.sessionId?` · ${a(o.sessionId.slice(0,6))}`:""}</span>`}):r.map(o=>{let l=bt(o.status),v=o.stepId.slice(n.length+1);return`<span class="tag ${l.cls}" title="${a(`${o.stepId} · ${l.label}`)}">${l.icon} ⑂ ${a(v)}${o.model?` (${a(o.model)})`:""}${o.verdict?` · ${a(o.verdict)}`:""}</span>`})).join("")}
    </div>
  `}function Or(e,t){if(!e?.run)return"";let n=Object.entries(e.run.loopDomainIterations||{}),s=Array.isArray(t?.loopBoundaries)?t.loopBoundaries:[],r=Array.isArray(e.executions)?e.executions:[],i=n.map(([l,v])=>{let p=s.find(m=>m.loopKey===l||m.subflowDomainId===l||m.stepId===l),c=p?` / ${p.maxIterations} (超限→${p.onMaxIterations})`:"";return`<span class="tag tag-wf" title="循环域 ${a(l)}">🔁 ${a(l)}: ${v}${a(c)}</span>`});if(i.length===0&&r.length===0)return"";let o=r.slice(-12).reverse().map(l=>{let v=bt(l.status),p=l.transitionEdgeKind?`边:${l.transitionEdgeKind}`:"",c=l.verdict?`结论:${l.verdict}`:"",m=l.nextStepId?`→ ${l.nextStepId}`:"",g=l.loopIteration>0?`循环#${l.loopIteration}`:`第${l.globalAttempt}次`,f=l.error||l.summary||"",R=l.endedAtUtc?Ke(Math.max(0,(new Date(l.endedAtUtc).getTime()-new Date(l.startedAtUtc).getTime())/1e3)):"进行中";return`
      <div class="wf-exec-row">
        <span class="wf-exec-badge ${v.cls}">${v.icon} ${a(l.stepId)}</span>
        <span class="tag">${a(l.stepKind)}</span>
        <span class="tag">${a(g)}</span>
        ${p?`<span class="tag tag-plan">${a(p)}</span>`:""}
        ${c?`<span class="tag">${a(c)}</span>`:""}
        ${m?`<span class="tag">${a(m)}</span>`:""}
        <span class="text-faint wf-exec-dur">${a(R)}</span>
        ${f?`<div class="wf-exec-note">${a(f)}</div>`:""}
      </div>
    `}).join("");return`
    <div class="wf-loop-box">
      <div class="wf-loop-head">
        <strong>执行与循环轮次记录</strong>
        <div class="wf-loop-domains">${i.join(" ")||'<span class="text-faint">暂无有界循环迭代</span>'}</div>
      </div>
      ${o?`<div class="wf-exec-list">${o}</div>`:""}
    </div>
  `}function Ot(e,t,n,s,r){let i=document.getElementById("detailSlotWorkflowApproval"),o=document.getElementById("detailSlotWorkflow");if(!o)return;let l=e.detail.task;if(!(l.executionMode==="Workflow"||!!(l.workflowId||l.workflowRunId))){bn(),i&&(i.innerHTML=""),o.innerHTML="",delete o.dataset.wfSig;return}let p=l.workflowRunId||"",c=p?Q.workflowRunCache.get(p):void 0,m=p?Q.workflowAnalyticsCache.get(p):void 0,g=p?Q.workflowAnalyticsError.get(p):void 0,f=Array.isArray(c?.executions)?c.executions:[],R=l.workflowId?Q.workflowPreviewCache.get(l.workflowId):void 0,W=c?.graphPreview||R?.preview||null,T=l.status==="Waiting"&&l.waitKind==="WorkflowApproval",P=p?Yt(p,c):"",k=(P?Q.workflowApprovalCache.get(P):void 0)||c?.pendingApproval||null,D=P?Q.workflowApprovalError.get(P):void 0,I=c?.maxTotalSteps||W?.maxTotalSteps||50,B=Math.max(1,c?.run?.graphVersion??1),C=c?.run?.spliceCount??c?.run?.spliceHistory?.length??0,h=Array.isArray(e.detail.workspaceFiles)?e.detail.workspaceFiles:[],H=Array.isArray(e.detail.attachments)?e.detail.attachments:[],F=wt(l.id,"workflow",!1),K=JSON.stringify({taskId:l.id,status:l.status,waitKind:l.waitKind,waitReason:l.waitReason,workflowId:l.workflowId,runId:p,runStatus:c?.run?.status,currentStepId:c?.run?.currentStepId,currentExecutionId:c?.run?.currentExecutionId,currentRound:c?.run?.currentRound,graphVersion:B,spliceCount:C,budgetExceeded:c?.run?.budgetExceededTriggered,activeBranches:c?.run?.activeParallelBranches?.map(M=>`${M.branchId}:${M.status}:${M.sessionId||""}`),totalSteps:c?.run?.totalStepsExecuted,maxSteps:I,execLen:f.length,lastExec:f[f.length-1]?.status,lastExecUpdated:f[f.length-1]?.endedAtUtc,previewNodeCount:W?.nodes?.length??0,hasLivePreview:!!c?.graphPreview?.nodes?.length,approvalStep:k?.stepId,approvalNonce:k?.approvalNonce||"",approvalArtifacts:k?.artifactPaths||[],requireNoteOnReject:!!k?.requireNoteOnReject,approvalErr:D,wsFileSig:h.map(M=>`${M.relativePath}:${M.updatedAtUtc}`).join("|"),attCount:H.length,analyticsRounds:m?.rounds?.length??-1,analyticsTokens:m?`${m.totalInputTokens}:${m.totalOutputTokens}:${m.totalCachedTokens}:${m.totalEstimatedCostUsd}`:"",analyticsErr:g||"",viewMode:Q.detailWfViewMode,wfFoldOpen:F});if(o.dataset.wfSig===K)return;let Y=document.getElementById("wfApprovalNote");Y&&p&&Q.workflowApprovalDraftByRun.set(p,Y.value),bn(),o.dataset.wfSig=K;let x="",E=[],w=k?.storageDirPath||e.detail.storageDirPath||null;if(T&&p){let M=k?.approvalNonce||"",S=k?.prompt||l.waitReason||"工作流执行至人工审批关卡，请审阅当前产物的质量与范围后决定批准继续或驳回修改。",_=Q.workflowApprovalDraftByRun.get(p)||"";E=Ar(e,k,f);let Z=Rr(E,w);x=`
      <div class="wf-approval-card">
        <div class="wf-approval-head">
          <span class="wf-approval-title">⚠ 工作流人工审批关卡</span>
          <span class="action-bar" style="gap:4px;">
            <span class="tag tag-warn">${a(k?.stepId||c?.run?.currentStepId||"approval")}</span>
            ${k?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </span>
        </div>
        <div class="wf-approval-prompt">${a(S)}</div>
        ${Z}
        <textarea id="wfApprovalNote" rows="2" placeholder="${k?.requireNoteOnReject?"填写审批意见（驳回时必须填写原因说明）...":"填写审批意见或驳回修改指导（驳回时建议填写原因）..."}">${a(_)}</textarea>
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
    `}let V=c?.run?.totalStepsExecuted??0,$=c?.run?.status||(l.workflowRunId?"加载中…":"待启动"),q=c?.run?.currentRound??(m?.rounds?.length||0),d=!!W?.nodes?.length,u=d&&Q.detailWfViewMode==="graph",y=c?.run?C>0?`<span class="tag tag-splice mono" title="运行期已发生 ${C} 次热插桩">⚡ v${B} · ${C} Splice</span>`:`<span class="tag mono" title="编译图版本">v${B}</span>`:"",O=p?as(m,{loading:!m&&!g,error:g,refreshBtnId:"actWfRefreshAnalytics",budgetExceededTriggered:c?.run?.budgetExceededTriggered}):"";i&&(i.innerHTML=x),o.innerHTML=`
    ${i?"":x}
    <details class="section detail-fold wf-panel-section" id="detailWfFold" ${F?"open":""}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">⚙️ 工作流执行进度与拓扑</span>
        <span class="detail-fold-meta">
          <code>${a(l.workflowId||"Workflow")}</code>
          ${y}
          · 状态 <strong>${a($)}</strong>
          · 步数 ${V}/${I}
          ${q>0?` · R${q}`:""}
          ${c?.run?.currentStepId?` · 当前 <code>${a(c.run.currentStepId)}</code>`:""}
        </span>
      </summary>
      <div class="detail-fold-body">
        ${d?`<div class="action-bar" style="justify-content:flex-end;margin-bottom:6px;"><button type="button" class="btn btn-xs" id="actWfToggleViewMode" title="切换交互式运行态图与精简步骤条">${u?"切换精简条":"切换图视图"}</button></div>`:""}
        ${u?'<div id="detailWfGraphHost"></div>':Wr(l,c,W)}
        ${Fr(c)}
        ${Hr(c)}
        ${Or(c,W)}
        ${O}
      </div>
    </details>
  `;let U=()=>{if(!u||!W)return;let M=document.getElementById("detailWfFold");if(M&&!M.open)return;let S=document.getElementById("detailWfGraphHost");!S||Q.detailRuntimeCanvas||(Q.detailRuntimeCanvas=$n(S,{mode:"runtime",direction:"LR",readOnly:!0}),Q.detailRuntimeCanvas.render(on(W),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:c?.run,executions:f,currentPrompt:c?.currentPrompt,isApprovalWait:T,onOpenArtifact:_=>{n.onOpenDocument({taskId:l.id,taskTitle:l.title,relativePath:_,mode:"preview"})}}}))},b=document.getElementById("detailWfFold");if(b&&b.addEventListener("toggle",()=>{vt(l.id,"workflow",b.open),b.open&&U()}),document.getElementById("actWfToggleViewMode")?.addEventListener("click",()=>{Q.detailWfViewMode=Q.detailWfViewMode==="graph"?"strip":"graph",delete o.dataset.wfSig,Ot(e,t,n,s,r)}),document.getElementById("actWfRefreshAnalytics")?.addEventListener("click",()=>{p&&(Q.workflowAnalyticsLastFetchAt.delete(p),Q.workflowAnalyticsError.delete(p),t.getWorkflowAnalytics({runId:p,includeRounds:!0}).then(M=>{Q.workflowAnalyticsCache.set(p,M),Q.workflowAnalyticsLastFetchAt.set(p,Date.now()),Q.mountedTaskId===l.id&&(delete o.dataset.wfSig,Ot(e,t,n,s,r))}).catch(M=>{Q.workflowAnalyticsError.set(p,M.message),Q.mountedTaskId===l.id&&(delete o.dataset.wfSig,Ot(e,t,n,s,r))}))}),U(),o.querySelectorAll("[data-focus-splice-step]").forEach(M=>{M.onclick=()=>{let S=M.dataset.focusSpliceStep;S&&(b&&!b.open&&(b.open=!0,vt(l.id,"workflow",!0)),Q.detailWfViewMode!=="graph"&&d&&(Q.detailWfViewMode="graph",delete o.dataset.wfSig,Ot(e,t,n,s,r)),U(),Q.detailRuntimeCanvas?.centerOnNodes([S]))}}),T&&p){let M=i||o,S=z=>{if(z.attachment){Jt(z.attachment,t);return}if(z.fileInfo){let J=z.fileInfo;t.getTaskFileUrl(l.id,J.relativePath,J.mimeType).then(ae=>{let G={id:J.attachmentId||`file:${l.id}:${J.relativePath}`,taskId:l.id,ownerKind:"Task",fileName:J.fileName,mimeType:J.mimeType,sizeBytes:J.sizeBytes,isImage:!0,storagePath:J.storagePath,relativePath:J.relativePath,createdAtUtc:J.updatedAtUtc,downloadUrl:ae};Jt(G,t,ae)}).catch(ae=>A(`打开图片预览失败：${ae.message}`))}};M.querySelectorAll("img[data-approval-lazy-img]").forEach(z=>{let J=Number(z.dataset.approvalLazyImg),ae=E[J];if(ae)if(ae.attachment){let G=t.getCachedAttachmentPreviewUrl(ae.attachment);G?z.src=G:t.getAttachmentPreviewUrl(ae.attachment).then(ie=>{z.src=ie}).catch(()=>{})}else ae.fileInfo&&t.getTaskFileUrl(l.id,ae.fileInfo.relativePath,ae.fileInfo.mimeType).then(G=>{z.src=G}).catch(()=>{})}),M.querySelectorAll("[data-approval-open-img]").forEach(z=>{z.onclick=J=>{J.preventDefault();let ae=Number(z.dataset.approvalOpenImg),G=E[ae];G&&S(G)}}),M.querySelectorAll("[data-approval-open-mat]").forEach(z=>{z.onclick=J=>{J.preventDefault();let ae=Number(z.dataset.approvalOpenMat),G=E[ae];if(G){if(G.isImage&&(G.fileInfo||G.attachment)){S(G);return}if(G.relativePath&&G.isText){n.onOpenDocument({taskId:l.id,taskTitle:l.title,relativePath:G.relativePath,mode:"preview",readOnly:!0});return}if(G.fileInfo){t.downloadTaskFile(l.id,G.fileInfo.relativePath,G.fileInfo.fileName).catch(ie=>A(`下载失败：${ie.message}`));return}if(G.attachment){t.downloadAttachment(G.attachment).catch(ie=>A(`下载失败：${ie.message}`));return}G.rawPath&&Oe(G.rawPath,"已复制材料路径")}}}),M.querySelectorAll("[data-approval-dl-mat]").forEach(z=>{z.onclick=()=>{let J=Number(z.dataset.approvalDlMat),ae=E[J];ae&&(ae.fileInfo?t.downloadTaskFile(l.id,ae.fileInfo.relativePath,ae.fileInfo.fileName).catch(G=>A(`下载失败：${G.message}`)):ae.attachment&&t.downloadAttachment(ae.attachment).catch(G=>A(`下载失败：${G.message}`)))}}),M.querySelectorAll("[data-approval-copy-mat]").forEach(z=>{z.onclick=()=>{let J=Number(z.dataset.approvalCopyMat),ae=E[J];ae?.rawPath&&Oe(ae.rawPath,"已复制送审材料路径")}});let _=M.querySelector("#actWfApprovalOpenFolder");_&&(_.onclick=()=>{t.openTaskStorageFolder(l.id).then(z=>A(z.message||`已打开工单 #${l.id} 文件空间`)).catch(z=>A(`打开文件空间失败：${z.message}`))});let Z=M.querySelector("#actWfApprovalCopyFolder");Z&&w&&(Z.onclick=()=>Oe(w,"已复制文件空间路径"));let se=document.getElementById("wfApprovalNote");se&&(se.oninput=()=>{Q.workflowApprovalDraftByRun.set(p,se.value)});let j=()=>{wn(p);let z=Yt(p,Q.workflowRunCache.get(p));t.getWorkflowApproval(p).then(J=>{Q.workflowApprovalCache.set(z,J),Q.workflowApprovalError.delete(z);try{Ot(e,t,n,s,r)}catch(ae){A(`刷新工作流视图失败：${ae.message}`)}}).catch(J=>{Q.workflowApprovalError.set(z,J.message);try{Ot(e,t,n,s,r)}catch{}})},te=document.getElementById("actWfRefreshApproval");te&&(te.onclick=j);let X=async z=>{let J=document.getElementById("actWfApprove"),ae=document.getElementById("actWfReject");try{let G=Q.workflowRunCache.get(p),ie=Yt(p,G),ee=Q.workflowApprovalCache.get(ie)||G?.pendingApproval,ue=ee?.approvalNonce;if(!ue){A("尚未获取到审批凭证 (approvalNonce)，请稍候或点击刷新审批凭证");return}let re=document.getElementById("wfApprovalNote"),de=re?.value.trim()||void 0;if(!z&&ee?.requireNoteOnReject&&!de){A("该审批步骤要求驳回时必须填写原因说明"),re?.focus();return}J&&(J.disabled=!0),ae&&(ae.disabled=!0),await t.resolveWorkflowApproval(p,{approved:z,approvalNonce:ue,note:de,expectedTaskRevision:l.revision}),Q.workflowApprovalDraftByRun.delete(p),wn(p),Q.workflowRunLastFetchAt.delete(p),A(z?"已批准工作流审批，工作流将继续推进":"已驳回当前工作流步骤"),await n.onRefresh()}catch(G){await gt(G,{actionLabel:`工作流审批（工单 #${l.id}）`,onRefresh:()=>n.onRefresh()})||A(`工作流审批操作失败：${G.message}`),wn(p),Q.workflowRunLastFetchAt.delete(p),j(),J&&(J.disabled=!1),ae&&(ae.disabled=!1)}},oe=document.getElementById("actWfApprove");oe&&(oe.onclick=()=>{X(!0)});let pe=document.getElementById("actWfReject");pe&&(pe.onclick=()=>{X(!1)})}}async function co(e,t,n){let s=e.detail.task;if(!(s.executionMode==="Workflow"||!!(s.workflowId||s.workflowRunId)))return;let i=[];if(s.workflowId&&!Q.workflowPreviewCache.has(s.workflowId)){let l=`preview:${s.workflowId}`;Q.workflowFetchInFlight.has(l)||(Q.workflowFetchInFlight.add(l),i.push(t.validateWorkflow(s.workflowId).then(v=>(Q.workflowPreviewCache.set(s.workflowId,v),!0)).catch(()=>!1).finally(()=>{Q.workflowFetchInFlight.delete(l)})))}let o=!1;if(s.workflowRunId){let l=s.workflowRunId,v=Q.workflowRunCache.get(l),p=Q.workflowRunLastFetchAt.get(l)||0,c=["Done","Cancelled"].includes(s.status);if(!v||!c&&Date.now()-p>3e3){let T=`run:${l}`;Q.workflowFetchInFlight.has(T)||(Q.workflowFetchInFlight.add(T),Q.workflowRunLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowRun(l).then(P=>{if(!P?.run)return!1;if(Q.workflowRunCache.set(l,P),P.run.status!=="WaitingApproval"&&!P.run.waitingApproval)wn(l);else if(P.pendingApproval?.approvalNonce){let L=Yt(l,P);Q.workflowApprovalCache.set(L,P.pendingApproval),Q.workflowApprovalError.delete(L)}return o=!0,!0}).catch(()=>!1).finally(()=>{Q.workflowFetchInFlight.delete(T)})))}let g=Q.workflowAnalyticsCache.get(l),f=Q.workflowAnalyticsLastFetchAt.get(l)||0;if(!g||!c&&Date.now()-f>5e3){let T=`analytics:${l}`;Q.workflowFetchInFlight.has(T)||(Q.workflowFetchInFlight.add(T),Q.workflowAnalyticsLastFetchAt.set(l,Date.now()),i.push(t.getWorkflowAnalytics({runId:l,includeRounds:!0}).then(P=>(Q.workflowAnalyticsCache.set(l,P),Q.workflowAnalyticsError.delete(l),!0)).catch(P=>(Q.workflowAnalyticsError.set(l,P.message),!0)).finally(()=>{Q.workflowFetchInFlight.delete(T)})))}if(s.status==="Waiting"&&s.waitKind==="WorkflowApproval"){let T=Q.workflowRunCache.get(l),P=Yt(l,T),L=!!(T?.pendingApproval?.approvalNonce||Q.workflowApprovalCache.get(P)?.approvalNonce),k=`approval:${P}`;!L&&!Q.workflowFetchInFlight.has(k)&&(Q.workflowFetchInFlight.add(k),i.push(t.getWorkflowApproval(l).then(D=>{let I=Yt(l,Q.workflowRunCache.get(l));return Q.workflowApprovalCache.set(I,D),Q.workflowApprovalError.delete(I),!0}).catch(D=>{let I=Yt(l,Q.workflowRunCache.get(l));return Q.workflowApprovalError.set(I,D.message),!0}).finally(()=>{Q.workflowFetchInFlight.delete(k)})))}else wn(l)}if(i.length!==0)try{let l=await Promise.all(i);if(Q.mountedTaskId!==s.id)return;l.some(Boolean)&&n(o)}catch(l){A(`同步工作流详情失败：${l.message}`)}}function ds(e){if(!e||e.length===0)return null;let t=0,n=0,s=0,r=0;for(let l of e)l.status==="Done"?t++:l.status==="Cancelled"?n++:l.status==="Failed"?s++:r++;let i=e.length-n,o=i>0?Math.round(t*1e3/i)/10:0;return{totalCount:e.length,effectiveTotalCount:i,completedCount:t,cancelledCount:n,activeCount:r,failedCount:s,completionPercent:o}}function cs(e,t){if(!e||e.totalCount<=0)return"";let n=Math.max(0,Math.min(100,Math.round(e.completionPercent))),s=e.effectiveTotalCount>0&&e.completedCount>=e.effectiveTotalCount,r=e.failedCount>0,i=s?"subtask-progress-fill is-done":r?"subtask-progress-fill is-warn":"subtask-progress-fill",o=[`子单完成率 ${e.completedCount}/${e.effectiveTotalCount}（${n}%）`];e.activeCount>0&&o.push(`进行中/待执行 ${e.activeCount}`),e.failedCount>0&&o.push(`需介入 ${e.failedCount}`),e.cancelledCount>0&&o.push(`已撤销 ${e.cancelledCount}`);let l=o.join(" · "),v=r?`<span class="subtask-progress-fail">· ${e.failedCount}失败</span>`:"",p=e.effectiveTotalCount>0?`${e.completedCount}/${e.effectiveTotalCount}`:"0/0";if(t==="tree"||t==="row")return`
      <span class="subtask-progress-inline" title="${a(l)}">
        <span class="subtask-progress-label">子单</span>
        <span class="subtask-progress-track subtask-progress-track-sm">
          <span class="${i}" style="width:${n}%;"></span>
        </span>
        <span class="subtask-progress-text ${s?"is-done":""}">${a(p)} (${n}%)</span>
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
        <span>子单 ${a(p)} ${v}</span>
        <strong class="subtask-progress-pct ${s?"is-done":""}">${n}%</strong>
      </div>
      <div class="subtask-progress-track">
        <div class="${i}" style="width:${n}%;"></div>
      </div>
    </div>
  `}function uo(e){let t=new Map;if(!e)return t;for(let n of e.recentCompleted||[])t.has(n.taskId)||t.set(n.taskId,n);for(let n of e.queued||[])t.set(n.taskId,n);for(let n of e.running||[])t.set(n.taskId,n);return t}function po(e){let t=new Map;if(!e)return t;for(let n of e.queued||[])t.set(n.taskId,n);return t}function mo(e){return e.kind==="MergeVerify"?"🔀 合并验证":e.kind==="Filtered"?"🧪 定向测试":"🧪 托管测试"}function fo(e){if(e.status==="Succeeded")return{pct:100,basePct:100,spanPct:0,currentStepEstMs:0};if(e.status==="Queued")return{pct:0,basePct:0,spanPct:0,currentStepEstMs:0};let t=e.plannedSteps||[],n=e.totalStepCount||t.length||0,s=e.completedStepCount||0;if(n<=0)return{pct:e.status==="Running"?28:0,basePct:15,spanPct:70,currentStepEstMs:0};let r=s/n*100,i=1/n*100,l=t.find(p=>p.status==="Running")?.estimatedDurationMs||0;if(e.status==="Running"&&l>0&&e.currentStepStartedAtUtc){let p=Math.max(0,Date.now()-new Date(e.currentStepStartedAtUtc).getTime()),c=Math.min(.95,Math.max(.08,p/l));return{pct:Math.min(97,Math.max(5,Math.round(r+i*c))),basePct:r,spanPct:i,currentStepEstMs:l}}let v=e.status==="Running"&&s<n?s+.35:s;return{pct:Math.max(6,Math.min(97,Math.round(v/n*100))),basePct:r,spanPct:i,currentStepEstMs:l}}function On(e,t){if(!e)return"";let n=new Date(e).getTime();if(!Number.isFinite(n))return"";let s=t?new Date(t).getTime():Date.now();return Ke(Math.max(0,(s-n)/1e3))}function Nr(e){return!e||e.length===0?"":`
    <div class="step-chips">
      ${e.map(t=>{let n=t.status==="Succeeded"?"is-pass":t.status==="Running"?"is-run":t.status==="Failed"?"is-fail":"",s=t.status==="Succeeded"?"✓":t.status==="Running"?"●":t.status==="Failed"?"✕":"○",r=t.overrideMaxCpuCores&&t.overrideMaxCpuCores>0?` ${t.overrideMaxCpuCores}核`:"",i=t.actualDurationMs?` ${Qe(t.actualDurationMs)}`:t.estimatedDurationMs&&t.status!=="Running"?` ~${Qe(t.estimatedDurationMs)}`:"";return`<span class="step-chip ${n}" title="${a(t.command)}">${s} ${a(t.shortLabel)}${a(r)}${a(i)}</span>`}).join("")}
    </div>
  `}function us(e,t,n){if(e){let s=Math.max(1,e.totalStages||8),r=Math.min(s,Math.max(1,e.stageIndex||1)),i=Array.from({length:s},(c,m)=>`<span class="merge-stage-seg ${m+1<r?"is-done":m+1===r?"is-active":""}"></span>`).join(""),o=On(e.startedAtUtc),l=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Qe(e.estimatedRemainingMs)}`:"",v=e.reusedVerifiedRunId?`<div class="test-progress-cmd" style="color:var(--ok);">⚡ 命中已验证结果 ${a(e.reusedVerifiedRunId)}，跳过重跑</div>`:e.detailNote?`<div class="test-progress-cmd">${a(e.detailNote)}</div>`:"",p=n&&n.status==="Running"?Nn(n,"MergeQueued",!0):"";return`
      <div class="test-progress-box is-merge-active">
        <div class="test-progress-head">
          <span>🔀 <strong>正在合入 · ${a(e.stageLabel)}</strong> (${r}/${s})</span>
          <span class="test-progress-meta" data-live-since="${a(e.startedAtUtc)}" data-live-suffix="${a(l)}">${a(o)}${a(l)}</span>
        </div>
        <div class="merge-stage-segs">${i}</div>
        ${v}
      </div>
      ${p}
    `}if(t){let s=t.likelyReusableVerification?'<span style="color:var(--ok);">⚡ 可复用验证</span>':"",r=t.blockedByMergeLock?'<span style="color:var(--warn);">🔒 等待冲突单解锁</span>':t.estimatedWaitMs!==null&&t.estimatedWaitMs!==void 0?t.estimatedWaitMs<=1e3?"即将轮到":`预计等 ~${Qe(t.estimatedWaitMs)}`:"排队等待合入";return`
      <div class="test-progress-box is-queued">
        <div class="test-progress-head">
          <span>⏳ 合并排队 <strong>第 ${t.queuePosition} 位</strong></span>
          <span class="test-progress-meta">${r}</span>
        </div>
        ${s?`<div class="test-progress-cmd">${s}</div>`:""}
      </div>
    `}return""}function Nn(e,t,n=!1){if(!e||(t==="Done"||t==="Cancelled")&&e.status!=="Running"&&e.status!=="Queued")return"";let r=mo(e);if(e.status==="Running"){let i=fo(e),o=e.totalStepCount||e.plannedSteps?.length||0,l=Math.min(e.currentStepIndex||(e.completedStepCount||0)+1,Math.max(1,o)),v=o>0?`${l}/${o}`:"执行中",c=e.plannedSteps?.find(T=>T.status==="Running")?.shortLabel||e.currentStepCommand||`预设 ${e.verifyPreset}`,m=e.startedAtUtc||"",g=e.estimatedTotalMs||0,f=On(m),R=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Qe(e.estimatedRemainingMs)}`:"",W=e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running";return`
      <div class="test-progress-box is-running" title="${a(`${r} ${v}
当前命令：${e.currentStepCommand||c}`)}">
        <div class="test-progress-head">
          <span>${a(r)} · <strong>${a(c)}</strong> (${a(v)})</span>
          <span class="test-progress-meta"
            data-live-since="${a(m)}"
            data-live-est-ms="${g>0?g:""}">${a(f)}${a(R)}</span>
        </div>
        <div class="subtask-progress-track">
          <div class="${W}"
            style="width:${i.pct}%;"
            data-live-bar-since="${a(e.currentStepStartedAtUtc||m)}"
            data-live-bar-est-ms="${i.currentStepEstMs}"
            data-live-bar-base-pct="${i.basePct.toFixed(1)}"
            data-live-bar-span-pct="${i.spanPct.toFixed(1)}"></div>
        </div>
        ${!n&&e.plannedSteps?.length?Nr(e.plannedSteps):""}
      </div>
    `}if(e.status==="Queued"){let i=e.queuePosition>0?`第 ${e.queuePosition} 位`:"排队中",o=e.estimatedRemainingMs!==null&&e.estimatedRemainingMs!==void 0?e.estimatedRemainingMs<=1e3?"即将开跑":`预计等 ~${Qe(e.estimatedRemainingMs)}`:e.kind==="MergeVerify"?"合并高优插队":`预设 ${e.verifyPreset}`;return`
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
    `:""}function go(e,t){if(!e&&!t)return"";if(e){let n=Math.max(1,e.totalStages||8),s=Math.min(n,Math.max(1,e.stageIndex||1)),r=Array.from({length:n},(l,v)=>`<span class="merge-stage-seg ${v+1<s?"is-done":v+1===s?"is-active":""}"></span>`).join(""),i=On(e.startedAtUtc),o=e.estimatedRemainingMs&&e.estimatedRemainingMs>0?` · 约剩 ${Qe(e.estimatedRemainingMs)}`:"";return`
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
          <span class="test-progress-meta">${t.estimatedWaitMs?`预计等待 ~${Qe(t.estimatedWaitMs)}`:""}</span>
        </div>
        ${t.likelyReusableVerification?'<div class="text-muted" style="color:var(--ok);">⚡ 该工单已有通过的托管测试记录，变基无冲突时可直接跳过重跑验证</div>':""}
      </div>
    </div>
  `}function ho(e){if(!e)return"";let t=mo(e),n=fo(e),s=e.totalStepCount||e.plannedSteps?.length||e.steps?.length||0,r=e.completedStepCount||0,i=On(e.startedAtUtc,e.completedAtUtc),o=e.status==="Running"?"执行中":e.status==="Queued"?`排队第 ${e.queuePosition||1} 位`:e.status==="Yielded"?"已让路重排":e.status==="Succeeded"?"已通过":e.status==="Failed"?"未通过":"已取消",l=e.status==="Succeeded"?"test-progress-fill is-done":e.status==="Failed"?"test-progress-fill is-fail":e.kind==="MergeVerify"?"test-progress-fill is-merge":"test-progress-fill is-running",v=e.plannedSteps&&e.plannedSteps.length>0?e.plannedSteps:null,p=v?`
      <div class="test-step-list">
        ${v.map(m=>{let g=m.status==="Succeeded"?"is-pass":m.status==="Running"?"is-run":m.status==="Failed"?"is-fail":"is-pending",f=m.status==="Succeeded"?"✓":m.status==="Running"?"⟳":m.status==="Failed"?"✕":"○",R="";if(m.actualDurationMs)R=`${(m.actualDurationMs/1e3).toFixed(1)}s${m.exitCode!==null&&m.exitCode!==void 0&&m.exitCode!==0?` · exit=${m.exitCode}`:""}`;else if(m.status==="Running"){let W=m.estimatedDurationMs?` / 预计 ~${Qe(m.estimatedDurationMs)}`:"";R=`<span data-live-since="${a(e.currentStepStartedAtUtc||e.startedAtUtc||"")}" data-live-suffix="${a(W)}">进行中${a(W)}</span>`}else m.estimatedDurationMs?R=`预计 ~${Qe(m.estimatedDurationMs)}`:R=m.status==="Skipped"?"已跳过":"待执行";return`
            <div class="test-step-item ${g}" title="${a(m.command)}">
              <span>${f} [${m.index}] <strong>${a(m.shortLabel)}</strong> <span class="text-faint mono">${a(m.command)}</span></span>
              <span class="test-progress-meta">${R}</span>
            </div>
          `}).join("")}
      </div>
    `:(e.steps||[]).length>0?`
        <div class="test-step-list">
          ${e.steps.map((m,g)=>`
            <div class="test-step-item ${m.succeeded?"is-pass":"is-fail"}">
              <span>${m.succeeded?"✓":"✕"} [${g+1}] ${a(m.command)}</span>
              <span class="test-progress-meta">exit=${m.exitCode} · ${(m.durationMs/1e3).toFixed(1)}s</span>
            </div>
          `).join("")}
        </div>
      `:"",c=e.status==="Running"&&e.estimatedRemainingMs?` · 约剩 ${Qe(e.estimatedRemainingMs)}`:e.status==="Queued"&&e.estimatedRemainingMs?` · 预计等待 ~${Qe(e.estimatedRemainingMs)}`:"";return`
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
        ${p}
      </div>
    </div>
  `}function vo(e,t,n,s){if(!e?.detail?.task)throw new Error("工单详情数据不完整");let{detail:r,sessionOpenHint:i}=e,o=r.task,l=document.getElementById("detailBody"),v=o.status==="Waiting"&&o.waitKind==="WorkflowApproval",p=o.status==="Waiting"&&o.waitKind==="HumanAction",c=o.status==="Waiting"&&o.waitKind==="UserPaused",m=document.getElementById("detailId");m.textContent=`#${o.id}`,m.className=`task-key task-key-lg ${o.status==="Failed"?"task-key-err":o.status==="PlanReady"||v||p?"task-key-warn":""}`,m.onclick=()=>Oe(`#${o.id}`,"已复制工单编号");let g=document.getElementById("detailRevision");if(g){let k=o.revision??1;g.textContent=`r${k}`,g.title=`工单乐观并发修订号 r${k}`}let f=document.getElementById("detailStatus");f.textContent=es(o.status,o.waitKind),f.className=`status-badge st-${c?"UserPaused":p?"HumanAction":o.status}`,document.getElementById("detailTitle").textContent=o.title;let R=Q.mountedTaskId===o.id&&!!l.querySelector("#detailSlotTop");if(!R){bn(),Q.lastRenderedHumanSlotKey="",Q.mountedTaskId=o.id,l.innerHTML=`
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
    `;let k=Q.commitInspectCache.get(o.id);if(k){let I=document.getElementById("commitInspectArea");if(I)try{I.innerHTML=Ns(k)}catch{Q.commitInspectCache.delete(o.id)}}let D=document.getElementById("detailCommitsFold");D&&(D.open=wt(o.id,"commits",!!k),D.addEventListener("toggle",()=>{Q.mountedTaskId!==null&&vt(Q.mountedTaskId,"commits",D.open)}));try{qr(o.id,t,n)}catch(I){throw Q.mountedTaskId=null,I}}let W=l.scrollTop,T=document.getElementById("detailMsgList"),P=T.scrollTop;try{qn(e,t,n,s,i)}catch(k){throw R||(Q.mountedTaskId=null),k}l.scrollTop=W,T.scrollTop=P,document.getElementById("detailDrawer").classList.contains("hidden")&&Re("detailDrawer")}function qn(e,t,n,s,r){let{detail:i,liveSessionState:o,waiterConnected:l,collabWaiterConnected:v,mergeWaiterConnected:p,pendingMergeRetry:c,isStaleSession:m,sessionActivity:g}=e,f=i.task,R=Array.isArray(i.subtasks)?i.subtasks:[],W=Array.isArray(i.prerequisites)?i.prerequisites:[],T=Array.isArray(i.dependents)?i.dependents:[],P=Array.isArray(i.events)?i.events:[],L=Array.isArray(i.messages)?i.messages:[],k=Array.isArray(i.tags)?i.tags:[],D=Array.isArray(i.stageSpans)?i.stageSpans:[],I=Array.isArray(i.attachments)?i.attachments:[],B=Array.isArray(i.workspaceFiles)?i.workspaceFiles:[],C=Array.isArray(s.schedules)?s.schedules:[],h=f.executionMode==="Manual",H=f.status==="Waiting"&&f.waitKind==="HumanAction",F=f.executionMode==="Workflow"||!!(f.workflowId||f.workflowRunId),K=f.status==="Waiting"&&f.waitKind==="WorkflowApproval",Y=f.status==="Waiting"&&f.waitKind==="UserPaused",x=f.workflowRunId?Q.workflowRunCache.get(f.workflowRunId):void 0,E=Array.isArray(x?.executions)?x.executions:[],V=(E.find(le=>le.stepId===x?.run?.currentStepId)||E[E.length-1])?.stepKind,$=F&&(x?.run?.status==="WaitingVerify"||g?.kind==="WaitingTest"||V==="Verify"),q=F&&(K||$||x?.run?.status==="WaitingApproval"||V==="Deliver"||V==="Approval"||f.status==="Running"&&!f.sessionId),d=q||Y?void 0:o,u=q||Y||h?!1:m,y=(q||Y||h)&&g&&(g.kind==="SuspectedStale"||g.kind==="SessionNotFound")?void 0:g,O=[];if(["Done","Cancelled"].includes(f.status)||O.push('<button type="button" class="btn btn-sm" id="actEdit">编辑工单</button>'),f.status==="Draft"&&O.push('<button type="button" class="btn btn-primary btn-sm" id="actPublish">发布工单</button>'),f.status==="Queued"&&!h){let le=W.filter(Wt=>Wt.status!=="Done"&&Wt.status!=="Cancelled"),Xe=le.length>0,Pt=!!s.hibernateActive,St=Pt?"当前仓库处于休眠冻结中，请先在顶栏点击「恢复全部」后再启动工单":Xe?`前置依赖 ${le.map(Wt=>`#${Wt.taskId}`).join("、")} 尚未完成`:"忽略暂停派发开关，在槽位不满时立即开始执行此工单";O.push(`<button type="button" class="btn btn-primary btn-sm" id="actStartNow" ${Xe||Pt?"disabled":""} title="${a(St)}">▶ 立即开始执行</button>`)}f.status==="Waiting"&&!K&&!Y&&!H&&O.push('<button type="button" class="btn btn-warn btn-sm" id="actForceWake">⚡ 强制唤醒会话</button>'),!F&&!h&&f.dispatchMode==="WakeBoundSession"&&["Draft","Blocked","Queued","Failed"].includes(f.status)&&O.push('<button type="button" class="btn btn-sm" id="actSwitchNew">改由新会话启动</button>'),!F&&!h&&f.status==="PlanReady"&&O.push('<button type="button" class="btn btn-success btn-sm" id="actApprove">✓ 批准方案并开干</button>'),!F&&!h&&f.executionMode!=="ExternalSession"&&["Running","Waiting","Failed"].includes(f.status)&&O.push(`<button type="button" class="btn btn-sm" id="actMerge">${f.autoMerge?"手动送入合并队列":"手动标记分支交付"}</button>`),!F&&!h&&["Running","Planning","PlanReady","Waiting","MergeQueued","Failed"].includes(f.status)&&O.push('<button type="button" class="btn btn-success btn-sm" id="actComplete">标记已完成</button>');let U=!q&&!h&&f.executionMode!=="ExternalSession"&&["Running","Planning"].includes(f.status)&&!f.sessionId,b=d==="NotFound";if(!q&&!h&&f.executionMode!=="ExternalSession"&&["Running","Planning","Waiting"].includes(f.status)&&(u||U||b)&&O.push('<button type="button" class="btn btn-warn btn-sm" id="actRequeue">↻ 重置回排队</button>'),f.status==="Failed"||f.status==="Cancelled")if(F&&f.workflowRunId){let le=Q.workflowRetryModeByTask.get(f.id)||"ResumeFailedStep";O.push(`
        <span class="wf-retry-group">
          <select id="wfRetryMode" class="inline-select" title="选择工作流重试模式">
            <option value="ResumeFailedStep" ${le==="ResumeFailedStep"?"selected":""}>断点续跑失败步骤 (ResumeFailedStep)</option>
            <option value="RestartWorkflow" ${le==="RestartWorkflow"?"selected":""}>从头重跑整条工作流 (RestartWorkflow)</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重试工作流</button>
        </span>
      `)}else O.push('<button type="button" class="btn btn-primary btn-sm" id="actRetry">↻ 重新激活</button>');f.status==="Done"&&!f.isArchived&&f.executionMode!=="ExternalSession"&&O.push('<button type="button" class="btn btn-warn btn-sm" id="actReopenToggle" title="基于最新主干原单重开返工，优先热续跑原执行会话">↺ 原单重开返工</button>'),F&&!["Done","Cancelled"].includes(f.status)&&O.push('<button type="button" class="btn btn-danger btn-sm" id="actWorkflowAbort" title="中止工作流运行并撤销该工单（保留现场与日志）">⛔ 强制中止工作流</button>'),O.push('<button type="button" class="btn btn-sm" id="actOpenStorageDir" title="在系统文件管理器中打开此工单的文件空间目录">📂 打开文件空间</button>'),O.push('<button type="button" class="btn btn-sm" id="actCreateSub">+ 派发子单</button>');let S=R.length>0;f.isArchived?(O.push('<button type="button" class="btn btn-sm" id="actUnarchive">📤 取消归档</button>'),S&&O.push(`<button type="button" class="btn btn-sm" id="actUnarchiveTree">📤 恢复含子单(${R.length})</button>`)):(O.push('<button type="button" class="btn btn-sm" id="actArchive">📦 归档</button>'),S&&O.push(`<button type="button" class="btn btn-sm" id="actArchiveTree">📦 归档含子单(${R.length})</button>`));let _=[];f.isArchived&&_.push(`<div class="banner banner-warn">📦 该工单已于 ${De(f.archivedAtUtc)} 归档（已收纳到归档箱，可随时点击上方“取消归档”恢复）。</div>`);let Z=f.status==="Failed"||f.lastError?Zn(f.lastError,P):null;f.status==="Failed"&&Z?.isTransientNetwork?_.push(`<div class="banner banner-warn">🌐 <strong>${a(Z.label)}（区别于代码冲突/验证失败）</strong>：${a(Z.hint)}</div>`):f.lastError&&_.push(`<div class="banner banner-err">⚠ <strong>${Z?a(Z.label):"最近异常"}</strong>：${a(f.lastError)}</div>`),c&&_.push('<div class="banner banner-warn">⏳ 合并/变基验证失败，修复指令已投递回原会话等待接取。</div>');let se=C.filter(le=>le.hasOverlapWarning&&le.lastTaskId===f.id);for(let le of se)_.push(`<div class="banner banner-err">⚠ ${a(le.overlapWarningMessage||`该工单尚未完成，已阻塞定时任务「${le.name}」创建新工单。`)}</div>`);U?_.push('<div class="banner banner-err">⚠ 该工单处于执行中但未绑定有效会话（可能因服务重启或派发中断导致），可点击上方“↻ 重置回排队”或等待自动巡检恢复。</div>'):b?_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话在远端已不存在，可点击上方“↻ 重置回排队”重新拉起会话（原会话记录将保留供归档）。</div>'):u&&_.push('<div class="banner banner-err">⚠ 检测到该工单关联会话已持续空闲，疑似等待人工确认或忘记提交交付，请打开会话查看或点击“↻ 重置回排队”。</div>'),(f.reopenCount??0)>0&&f.reopenReason&&!["Done","Cancelled"].includes(f.status)&&_.push(`<div class="banner banner-warn">🔁 <strong>原单重开返工 #${f.reopenCount}</strong>：${a(f.reopenReason)}</div>`),i.unreadMessageCount>0&&!v&&_.push(`<div class="banner banner-warn">✉ 当前有 ${i.unreadMessageCount} 条未读信箱消息（将在目标会话调用看板工具或交卷前送达）。</div>`);let j=s.activeMerge&&s.activeMerge.taskId===f.id?s.activeMerge:null,te=f.status==="MergeQueued"||j?go(j,s.mergeQueueEntry):"",X=ho(e.latestTestRun),oe=f.status==="Done"&&!f.isArchived&&f.executionMode!=="ExternalSession"&&Q.reopenFormOpenByTask.has(f.id),pe=Q.reopenReasonDraftByTask.get(f.id)||"",z=Q.reopenResumeByTask.get(f.id)??!0,J=oe?`
      <div class="wf-approval-card" id="detailReopenCard">
        <div class="wf-approval-head">
          <span class="wf-approval-title">↺ 原单重开返工（#${f.id}）</span>
          <span class="text-faint" style="font-size:11px;">基于最新主干分配新隔离工作区，父单与未启动下游自动回退阻塞等待重审</span>
        </div>
        <textarea id="reopenReasonInput" rows="2" placeholder="填写打回精修/返工要求（必填）...">${a(pe)}</textarea>
        <div class="action-bar" style="justify-content:space-between;align-items:center;">
          <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
            <input id="reopenResumeCheck" type="checkbox" ${z?"checked":""} />
            <span>优先热续跑原执行会话（保留原设计与上下文缓存）</span>
          </label>
          <div class="action-bar">
            <button type="button" class="btn btn-sm" id="actReopenCancel">取消</button>
            <button type="button" class="btn btn-warn btn-sm" id="actReopenConfirm">↺ 确认重开返工</button>
          </div>
        </div>
      </div>
    `:"",ae=document.getElementById("reopenReasonInput");ae&&oe&&Q.reopenReasonDraftByTask.set(f.id,ae.value),document.getElementById("detailSlotTop").innerHTML=`
    <div class="action-bar">${O.join("")}</div>
    ${J}
    ${_.join("")}
    ${te}
    ${X}
  `,is(e,t,n,s,r),Ot(e,t,n,s,r),Fn(e,t,n),Xt(e,t,n);let G=k.length?k.map(le=>`<span class="tag tag-custom" style="border-color:${a(le.color)};color:${a(le.color)};">${a(le.name)}</span>`).join(" "):'<span class="text-muted">未打标签</span>',ie=i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ #${i.parentTask.id} [${a(st[i.parentTask.status]||i.parentTask.status)}] ${a(i.parentTask.title)}</button>`:'<span class="text-muted">顶层工单</span>',ee=f.status==="Waiting"?Y?`
          <div class="kv-k">休眠挂起</div>
          <div>
            <strong>💤 已休眠（工作区与进度已保留）</strong><br/>
            原因：${a(f.waitReason||"用户或性能计划触发休眠")}<br/>
            <span class="text-muted">点击顶栏「恢复全部」后将按并发上限自动原地续跑或同工作区续跑。</span>
          </div>
        `:K?`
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
              目标：${f.waitingForTaskIds?.length?f.waitingForTaskIds.map(le=>`#${le}`).join(", "):"等待信箱消息"}（${a(f.waitMode||"All")}）<br/>
              倒计时：<strong>${a(ss(f.waitTimeoutAtUtc))}</strong>（监听：${v?"在线":"离线"}）
              ${f.waitReason?`<br/>原因：${a(f.waitReason)}`:""}
            </div>
          `:"",ue=f.scheduledTaskId?C.find(le=>le.id===f.scheduledTaskId):null,re=f.scheduledTaskId?`
      <div class="kv-k">来源定时</div>
      <div>
        <span class="tag tag-schedule">⏱ ${a(ue?`${ue.name} (#${ue.id})`:`定时任务 #${f.scheduledTaskId}`)}</span>
        ${f.scheduledIssueKey?`<span class="tag tag-parent">问题类型：${a(f.scheduledIssueKey)}</span>`:""}
        ${Xa(ue)}
      </div>
    `:"",de=f.status==="MergeQueued"?`<div class="kv-k">合入回告</div><div>${p?'<span class="tag tag-hash">原会话在线等待合入结果</span>':'<span class="text-muted">合并完成后将自动同步原会话状态</span>'}</div>`:"",ke=Array.from(new Set([...f.sessionIds||[],...f.sessionId?[f.sessionId]:[]].filter(Boolean))),Se=ke.length>1?`<div class="text-muted" style="margin-top:4px;">共关联 ${ke.length} 个会话（归档时将一并归档）：${ke.map(le=>`<code>${a(le)}</code>`).join("、")}</div>`:"",he=Qa(D),Be=i.storageDirPath||"",Me=["Done","Cancelled"].includes(f.status),Ae=!Me&&!f.isArchived,Ue=f.walkthroughDocPath?B.find(le=>le.relativePath.toLowerCase()===f.walkthroughDocPath.toLowerCase()):B.find(le=>le.role==="walkthrough"),Ce=f.planDocPath?B.find(le=>le.relativePath.toLowerCase()===f.planDocPath.toLowerCase()):B.find(le=>le.role==="plan"),Ve=i.governance,$e=R.some(le=>le.status!=="Cancelled"),Ee=Ve?.parentAuditRoundCount??0,N=Ve?.latestParentAuditVerdict==="Passed"&&!Ve?.parentAuditStale,ne=Ve?.latestParentAuditReportPath||null,ge=$e&&!!(Ve?.requireParentAuditRound||Ee>0)?`
      <div class="section">
        <div class="wt-banner-card ${N?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${N?`✅ 父单独立审计已达成共识（第 ${Ee} 轮）`:Ee>0?Ve?.parentAuditStale?`⚠️ 第 ${Ee} 轮独立审计已过期（出现新改动，须派新独立子代理重审）`:`🔄 第 ${Ee} 轮独立审计未达成共识（${a(Ve?.latestParentAuditVerdict||"Pending")}，待修正并重审）`:"🛡️ 收尾前需完成独立子代理审计轮次（达成共识前禁止关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Ve?.latestParentAuditorId?`最新审查：${a(Ve.latestParentAuditorId)}${ne?` · ${a(ne)}`:""}`:"须派遣独立子代理审查完整改动并清理技术债与不干净的程序边界。"}
            </div>
          </div>
          <div class="action-bar">
            ${ne?'<button type="button" class="btn btn-xs" id="detailReadParentAuditBtn">📖 阅读审计报告</button>':""}
            ${!Me&&!f.isArchived&&!N?'<button type="button" class="btn btn-primary btn-xs" id="detailApproveParentAuditBtn">👤 人工确认审计通过</button>':""}
          </div>
        </div>
      </div>
    `:"",Le=f.requireWalkthrough||Ue?`
      <div class="section">
        <div class="wt-banner-card ${Ue?"wt-ready":"wt-missing"}">
          <div style="min-width:0;flex:1;">
            <div style="font-weight:600;font-size:13px;">
              ${Ue?"✅ Walkthrough 文档已提交":"📝 本工单要求提交 Walkthrough 文档（未填写不允许关闭）"}
            </div>
            <div class="text-muted mono" style="font-size:11.5px;margin-top:2px;">
              ${Ue?`${a(Ue.relativePath)} · ${(Ue.sizeBytes/1024).toFixed(1)} KB · 更新于 ${a(De(Ue.updatedAtUtc))}`:"尚未写入 walkthrough.md，AI 或人工需将其写入工单专属存储空间后再关闭。"}
            </div>
          </div>
          <div class="action-bar">
            ${Ue?'<button type="button" class="btn btn-primary btn-xs" id="detailReadWalkthroughBtn">📖 阅读 Walkthrough</button>':""}
            ${Ae?`<button type="button" class="btn btn-xs" id="detailEditWalkthroughBtn">${Ue?"✏ 编辑":"✍ 编写 Walkthrough"}</button>`:""}
          </div>
        </div>
      </div>
    `:"",_e=B.filter(le=>!le.isImage),ot=_e.length>0?`
      <div class="ws-file-list">
        ${_e.map(le=>{let Xe=le.role==="walkthrough"?'<span class="tag tag-hash">Walkthrough</span>':le.role==="plan"?'<span class="tag tag-warn">方案</span>':le.isMarkdown?'<span class="tag">MD</span>':le.isText?'<span class="tag">文本</span>':'<span class="tag">文件</span>',Pt=le.sizeBytes<1024?`${le.sizeBytes} B`:`${(le.sizeBytes/1024).toFixed(1)} KB`;return`
            <div class="ws-file-row">
              <div class="ws-file-main" data-ws-open="${a(le.relativePath)}" data-ws-istext="${le.isText?"1":"0"}" title="${a(le.storagePath)}">
                ${Xe}
                <span class="ws-file-path">${a(le.relativePath)}</span>
                <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${Pt}</span>
              </div>
              <div class="action-bar" style="flex-shrink:0;">
                ${le.isText?`<button type="button" class="btn btn-xs" data-ws-preview="${a(le.relativePath)}">📖 阅读</button>`:""}
                ${le.isText&&Ae?`<button type="button" class="btn btn-xs" data-ws-edit="${a(le.relativePath)}">✏</button>`:""}
                <button type="button" class="btn btn-xs" data-ws-download="${a(le.relativePath)}" title="下载">⬇</button>
                ${Ae?`<button type="button" class="btn btn-xs" data-ws-delete="${a(le.relativePath)}" title="删除">🗑</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>
    `:"",jt=I.filter(le=>le.isImage),mt=B.filter(le=>le.isImage&&!jt.some(Xe=>Xe.id===le.attachmentId)),Jn=I.filter(le=>!le.isImage&&!B.some(Xe=>Xe.attachmentId===le.id)),ye=[...jt,...Jn],me=ye.length>0?Rs(ye,t,{canDelete:Ae}):"",Te=mt.length>0?`
      <div class="ws-file-list" style="margin-top:6px;">
        ${mt.map(le=>`
          <div class="ws-file-row">
            <div class="ws-file-main" data-ws-open-img="${a(le.relativePath)}" title="${a(le.storagePath)}">
              <span class="tag">🖼 图片</span>
              <span class="ws-file-path">${a(le.relativePath)}</span>
              <span class="text-faint mono" style="font-size:11px;flex-shrink:0;">${(le.sizeBytes/1024).toFixed(1)} KB</span>
            </div>
            <div class="action-bar" style="flex-shrink:0;">
              <button type="button" class="btn btn-xs" data-ws-open-img="${a(le.relativePath)}">🔍 预览</button>
              <button type="button" class="btn btn-xs" data-ws-download="${a(le.relativePath)}">⬇</button>
              ${Ae?`<button type="button" class="btn btn-xs" data-ws-delete="${a(le.relativePath)}">🗑</button>`:""}
            </div>
          </div>
        `).join("")}
      </div>
    `:"",He=Math.max(B.length,I.length),Ie=He===0?`<div class="text-muted" style="font-size:12px;">${Ae?"暂无文档或附件，可点击右上角“新建文档”或拖拽图片/文件到此处（文档内可用相对路径引用图片，归档后依然可查看）":"该工单存储空间内暂无文档或附件"}</div>`:"",Je=f.contextRefs||[],Ne=f.excludedScopes||[],be=f.changedFiles||[],we=i.parentContext,rt=!!we?.sharedContextDocRelativePath||Je.length>0||Ne.length>0,ze=wt(f.id,"context_pack",!1),Ge=[];we?.sharedContextDocRelativePath&&Ge.push(`父单 #${we.parentTaskId} 底稿`),Je.length>0&&Ge.push(`锚点 ${Je.length}`),Ne.length>0&&Ge.push(`排除 ${Ne.length}`);let Ht=rt?`
      <details class="section detail-fold" id="detailContextFold" ${ze?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🧩 上下文复用包</span>
          <span class="detail-fold-meta">${a(Ge.join(" · "))}</span>
        </summary>
        <div class="detail-fold-body">
          ${we?.sharedContextDocRelativePath?`<div style="margin-bottom:6px;"><button type="button" class="btn btn-xs" id="detailReadParentContextBtn">📖 阅读父单底稿（#${we.parentTaskId}/${a(we.sharedContextDocRelativePath)}）</button></div>`:""}
          <div class="kv">
            ${we?.sharedContextDocRelativePath?`<div class="kv-k">继承父单底稿</div><div class="mono">#${we.parentTaskId} / ${a(we.sharedContextDocRelativePath)}${we.sharedContextTotalBytes?` <span class="text-muted">（${(we.sharedContextTotalBytes/1024).toFixed(1)} KB${we.sharedContextTruncated?"，派发时截取前段":""}）</span>`:""}</div>`:""}
            ${Je.length>0?`<div class="kv-k">代码锚点（${Je.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;">${Je.map(le=>a(le)).join(`
`)}</div>`:""}
            ${Ne.length>0?`<div class="kv-k">已排除区域</div><div class="tag-row">${Ne.map(le=>`<span class="tag">${a(le)}</span>`).join("")}</div>`:""}
          </div>
        </div>
      </details>
    `:"",In=be.length>0?`<div class="kv-k">实际改动文件（${be.length}）</div><div class="mono" style="white-space:pre-wrap;font-size:12px;max-height:140px;overflow:auto;">${be.map(le=>a(le)).join(`
`)}</div>`:"",Oi=Ve?.latestReviewVerdict&&Ve.latestReviewVerdict!=="None"?Ve.latestReviewVerdict==="Passed"?Ve.latestReviewIsIndependent?`<span class="tag tag-hash" title="独立审查人：${a(Ve.latestReviewReviewer||"-")} (${a(Ve.latestReviewReviewerRole||"-")})">🛡️ 独立审查通过</span>`:`<span class="tag tag-warn" title="提交方内联自检声明（reviewer=${a(Ve.latestReviewReviewer||"agent")}），非独立审查">⚠️ 仅内联自检</span>`:`<span class="tag tag-warn">🔍 审查：${a(Ve.latestReviewVerdict)}</span>`:"",Ni=[i.parentTask?`<button type="button" class="link-chip" data-jump-task="${i.parentTask.id}">↑ 父单 #${i.parentTask.id} ${a(i.parentTask.title)}</button>`:"",...k.map(le=>`<span class="tag tag-custom" style="border-color:${a(le.color)};color:${a(le.color)};">${a(le.name)}</span>`),Oi,(f.reopenCount??0)>0?`<span class="tag tag-warn">🔁 返工 #${f.reopenCount}</span>`:"",f.mergedCommitHash?`<span class="tag tag-hash mono">已合入 ${a(dt(f.mergedCommitHash))}</span>`:f.deliveredBranchHash?`<span class="tag tag-branch mono">分支 ${a(dt(f.deliveredBranchHash))}</span>`:"",`<span class="tag">P${f.priority}</span>`,`<span class="tag">${a(f.adapterName)} / ${a(f.model)}</span>`].filter(Boolean).join(" "),qi=f.completionSummary||f.planSummary?`
      <div class="section">
        ${f.completionSummary?`
          <div style="margin-bottom:${f.planSummary?"8px":"0"};">
            <h3>✅ 交付摘要</h3>
            <div class="desc-box">${a(f.completionSummary)}</div>
          </div>
        `:""}
        ${f.planSummary?`
          <div>
            <h3>📝 方案摘要</h3>
            <div class="desc-box">${a(f.planSummary)}${f.planDocPath?`
${a(f.planDocPath)}`:""}</div>
          </div>
        `:""}
      </div>
    `:"";document.getElementById("detailSlotInfo").innerHTML=`
    <div class="detail-quick-meta-bar">${Ni}</div>
    ${Le}
    ${ge}
    ${qi}
    ${h?"":`
      <div class="section">
        <h3>需求描述</h3>
        <div class="desc-box">${a(f.description||"（无详细描述）")}</div>
      </div>
    `}
    <div class="section" id="detailTaskAttSection">
      <div class="section-head">
        <h3>工单存储空间 · 文档与附件（${He}）</h3>
        <div class="action-bar">
          ${Ce?'<button type="button" class="btn btn-xs" id="detailReadPlanBtn">📖 方案文档</button>':""}
          ${Ae?`
            <button type="button" class="btn btn-xs" id="detailNewDocBtn">✍ 新建文档</button>
            <button type="button" class="btn btn-xs" id="detailAddImgBtn">🖼 添加图片</button>
            <button type="button" class="btn btn-xs" id="detailAddFileBtn">📎 添加文件</button>
            <input id="detailAttImgInput" type="file" accept="image/*" multiple class="hidden" />
            <input id="detailAttFileInput" type="file" multiple class="hidden" />
          `:'<span class="tag">归档/终态只读保留</span>'}
        </div>
      </div>
      ${Be?`
        <div class="ws-dir-bar">
          <span class="mono text-muted" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(Be)}">📁 ${a(Be)}</span>
          <div class="action-bar" style="flex-shrink:0;">
            <button type="button" class="btn btn-primary btn-xs" id="detailOpenStorageDirBtn" title="在系统文件管理器中打开工单文件空间">📂 打开文件空间</button>
            <button type="button" class="btn btn-xs" id="detailCopyStorageDirBtn">📋 复制目录</button>
          </div>
        </div>
      `:""}
      ${ot}
      <div id="detailTaskAttGallery">${me}</div>
      ${Te}
      ${Ie}
    </div>
  `;let Ui=wt(f.id,"exec_meta",!1),ji=[`${f.adapterName}/${f.model}`,f.branchName?f.branchName:"",be.length>0?`${be.length} 文件改动`:"",D.length>0?`${D.length} 阶段`:""].filter(Boolean).join(" · "),da=document.getElementById("detailSlotTechMeta");if(da){da.innerHTML=`
      ${Ht}
      <details class="section detail-fold" id="detailExecMetaFold" ${Ui?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🛠 执行、会话与 Git 元数据</span>
          <span class="detail-fold-meta mono">${a(ji)}</span>
        </summary>
        <div class="detail-fold-body">
          <div style="display:flex;justify-content:flex-end;margin-bottom:6px;">
            <button type="button" class="btn btn-xs" id="detailOpenTaskLogsBtn">📋 查运行日志</button>
          </div>
          <div class="kv">
            <div class="kv-k">类型标签</div><div>${G}</div>
            <div class="kv-k">所属父单</div><div>${ie}</div>
            ${re}
            <div class="kv-k">模式 / 交付</div><div>${f.executionMode==="Manual"?"👤 人工参与（不自动调度 AI · 需人工确认完成）":`${f.executionMode==="PlanOnly"?"仅制定方案":f.executionMode==="ExternalSession"?"绑定现有会话":f.executionMode==="Workflow"?`工作流编排（${a(yt(f.workflowId)||f.workflowId||"默认")}）`:"自动开发"} · ${f.autoMerge?"验证合入主干":"仅分支交付"}`} · P${f.priority}${h?"":` · ${f.requireWalkthrough?"要求 Walkthrough":"不要求 Walkthrough"}`}</div>
            <div class="kv-k">${h?"协助环境":"环境 / 模型"}</div><div>${h?f.sessionId?`${a(f.adapterName)} / <strong>${a(f.model)}</strong>`:'<span class="text-muted">按需手动拉起 AI 协助会话</span>':`${a(f.adapterName)} / <strong>${a(f.model)}</strong>${Ja(f.modelSource)} · 验证：${a(f.verifyPreset)}`}</div>
            <div class="kv-k">派发方式</div><div>${f.dispatchMode==="WakeBoundSession"?`唤醒原会话（${l?"在线":"离线"}）`:"新开会话"}</div>
            ${de}
            ${ee}
            <div class="kv-k">关联会话</div>
            <div class="mono">
              ${a(f.sessionTitle||"-")}${d?` [${a(d)}]`:""}${Ya(y)}<br/>
              ${y?.lastUpdateTimeUtc?`<span class="text-muted">最近活跃：${a(De(y.lastUpdateTimeUtc))}</span><br/>`:""}
              ${r?`${a(r)} <button type="button" class="btn btn-xs" id="copySessionBtn">复制</button>`:"-"}
              ${Se}
            </div>
            <div class="kv-k">分支 / 目录</div><div class="mono">${a(f.branchName||"-")}<br/>${a(f.worktreePath||"-")}</div>
            <div class="kv-k">合入 / 交付</div>
            <div class="mono">
              ${f.mergedCommitHash?`主干：${a(f.mergedCommitHash)}`:f.deliveredBranchHash?`分支：${a(f.deliveredBranchHash)}`:"-"}
              ${f.previousMergedCommits&&f.previousMergedCommits.length>0?`<br/><span class="text-muted">历史合入：${f.previousMergedCommits.map(Pt=>a(dt(Pt))).join(" → ")}</span>`:""}
            </div>
            ${f.walkthroughDocPath?`<div class="kv-k">Walkthrough</div><div class="mono">${a(f.walkthroughDocPath)}</div>`:""}
            ${In}
            ${f.lastError?`<div class="kv-k">${Z?.isTransientNetwork?"网络故障说明":"最近异常"}</div><div style="color:${Z?.isTransientNetwork?"var(--warn)":"var(--err)"};white-space:pre-wrap;">${Z?`<span class="tag ${Z.isTransientNetwork?"tag-warn":"tag-err"}">${a(Z.label)}</span> `:""}${a(f.lastError)}</div>`:""}
          </div>
          ${he?`<div style="margin-top:8px;">${he}</div>`:""}
        </div>
      </details>
    `;let le=document.getElementById("detailContextFold");le&&le.addEventListener("toggle",()=>vt(f.id,"context_pack",le.open));let Xe=document.getElementById("detailExecMetaFold");Xe&&Xe.addEventListener("toggle",()=>vt(f.id,"exec_meta",Xe.open))}Q.currentTaskRevisionById.set(f.id,f.revision??1),qs(f,t),document.getElementById("detailMsgHeading").textContent=`工单信箱 / 紧急协调消息（${L.length}）`,document.getElementById("detailMsgAckWrap").innerHTML=L.some(le=>!le.ackedAtUtc)?'<button type="button" class="btn btn-sm" id="actAckMsgs">全部标为已确认</button>':"";let ca=document.getElementById("detailMsgList"),ks=[];ca.innerHTML=L.length>0?L.map(le=>{let Xe=le.senderRole==="User"?"用户":le.fromTaskId?`工单 #${le.fromTaskId}`:le.senderRole,Pt=le.ackedAtUtc?'<span class="tag tag-hash">已确认</span>':le.readAtUtc?'<span class="tag">已送达</span>':'<span class="tag tag-warn">未读</span>',St=le.attachments||[];St.length>0&&ks.push(...St);let Wt=St.length>0?`<div class="msg-attachments">${Rs(St,t,{canDelete:!1,compact:!0})}</div>`:"",un=le.content?`<div class="msg-body">${a(le.content)}</div>`:St.length>0?"":'<div class="msg-body text-muted">（空消息）</div>';return`
          <div class="msg-item ${le.readAtUtc?"":"msg-unread"}">
            <div class="msg-head">
              <span><strong>${a(Xe)}</strong> · <span class="tag">${a($a[le.kind]||le.kind)}</span> ${Pt}</span>
              <span class="text-muted">${De(le.createdAtUtc)}</span>
            </div>
            ${un}
            ${Wt}
          </div>
        `}).join(""):'<div class="text-muted">暂无工单信箱消息</div>',ks.length>0&&yn(ca,ks,t);let Qn=new Map(s.allTasksById);for(let le of R)Qn.set(le.id,le);let ua=R.filter(le=>!le.isArchived),Bn=R.filter(le=>le.isArchived),Vi=i.subtaskProgress||ds(R),_i=cs(Vi,"detail"),pa=le=>{if(le.length===0)return'<span class="text-muted">暂无活跃子工单</span>';let Xe=_a(le,Qn),Pt=Xe.hasInternalDeps&&Xe.waveCount>1,St=new Map;for(let xt of Xe.nodes)St.set(xt.waveIndex,(St.get(xt.waveIndex)||0)+1);let Wt=-1,un=[];Xe.hasCycle&&un.push('<div class="banner banner-err">⚠ 子单存在依赖环，已兜底排到末尾。</div>');for(let xt of Xe.nodes){if(Pt&&xt.waveIndex!==Wt){Wt=xt.waveIndex;let pn=St.get(xt.waveIndex)||1,er=xt.inCycle?"依赖环兜底":`第 ${xt.waveIndex+1} 批${pn>1?` · 可并行 ×${pn}`:""}`;un.push(`<div class="wave-group-head"><span class="wave-pill">${a(er)}</span></div>`)}let Tt=xt.task,Zi=[...xt.inSiblingDeps.map(pn=>Os(pn,Qn,!1)),...xt.externalDeps.map(pn=>Os(pn,Qn,!0))].join("");un.push(`
        <div class="subtask-row" data-jump-task="${Tt.id}">
          <span class="task-key task-key-sm">#${Tt.id}</span>
          <span class="status-badge st-${a(Tt.status)}">${a(st[Tt.status]||Tt.status)}</span>
          <span style="flex:1;min-width:120px;">${a(Tt.title)}</span>
          ${Zi}
          ${Tt.mergedCommitHash?`<span class="tag tag-hash">${a(dt(Tt.mergedCommitHash))}</span>`:""}
          ${!Tt.mergedCommitHash&&Tt.deliveredBranchHash?`<span class="tag tag-branch">分支@${a(dt(Tt.deliveredBranchHash))}</span>`:""}
        </div>
      `)}return un.join("")},ma=Q.archivedSubtasksExpandedByParent.has(f.id),zi=Bn.length>0?`
      <button type="button" class="col-subhead col-subhead-sep col-subhead-toggle" id="toggleArchivedSubsBtn">
        <span>📦 已归档子单 (${Bn.length})</span>
        <span>${ma?"▾":"▸"}</span>
      </button>
      ${ma?`<div class="stack-sm">${pa(Bn)}</div>`:""}
    `:"",Ki=W.length?W.map(le=>`
        <div class="subtask-row" data-jump-task="${le.taskId}">
          <span class="task-key task-key-sm">#${le.taskId}</span>
          <span class="status-badge st-${a(le.status)}">${a(st[le.status]||le.status)}</span>
          <span>${a(le.title)}</span>
          ${le.mergedCommitHash?`<span class="tag tag-hash">${a(dt(le.mergedCommitHash))}</span>`:""}
        </div>
      `).join(""):'<span class="text-muted">无前置任务</span>',Gi=T.length?T.map(le=>`<button type="button" class="link-chip" data-jump-task="${le.id}">#${le.id} ${a(le.title)}</button>`).join(" "):'<span class="text-muted">无下游任务</span>',fa=document.getElementById("detailSlotSubtasks");fa&&(fa.innerHTML=R.length>0?`
        <div class="section">
          <div class="section-head">
            <h3>子工单（活跃 ${ua.length}${Bn.length>0?` · 已归档 ${Bn.length}`:""}）</h3>
            <span class="text-faint">按前置依赖拓扑排序</span>
          </div>
          ${_i}
          <div class="stack-sm">${pa(ua)}</div>
          ${zi}
        </div>
      `:"");let Ji=W.length>0||T.length>0,Qi=wt(f.id,"relations",!1);document.getElementById("detailSlotRelations").innerHTML=Ji?`
      <details class="section detail-fold" id="detailRelationsFold" ${Qi?"open":""}>
        <summary class="detail-fold-summary">
          <span class="detail-fold-title">🔗 前置与下游依赖</span>
          <span class="detail-fold-meta">前置 ${W.length} · 下游 ${T.length}</span>
        </summary>
        <div class="detail-fold-body">
          <h3>前置依赖</h3>
          <div class="stack-sm">${Ki}</div>
          <h3 style="margin-top:11px;">下游依赖</h3>
          <div class="action-bar">${Gi}</div>
        </div>
      </details>
    `:"";let $s=document.getElementById("detailRelationsFold");$s&&$s.addEventListener("toggle",()=>vt(f.id,"relations",$s.open));let Yi=wt(f.id,"events",!1),Xi=P.slice().reverse().map(le=>`
    <div class="event-item">
      <div class="event-time">${De(le.createdAtUtc)} · ${a(le.kind)}</div>
      <div>${a(le.message)}</div>
      ${le.detail?`<pre class="event-detail">${a(le.detail)}</pre>`:""}
    </div>
  `).join("");document.getElementById("detailSlotEvents").innerHTML=`
    <details class="section detail-fold" id="detailEventsFold" ${Yi?"open":""}>
      <summary class="detail-fold-summary">
        <span class="detail-fold-title">📜 事件记录</span>
        <span class="detail-fold-meta">共 ${P.length} 条</span>
      </summary>
      <div class="detail-fold-body">
        <div>${Xi||'<div class="text-muted">暂无事件记录</div>'}</div>
      </div>
    </details>
  `;let Ss=document.getElementById("detailEventsFold");Ss&&Ss.addEventListener("toggle",()=>vt(f.id,"events",Ss.open));let ga=f.status!=="Done"&&f.status!=="Cancelled",xs=document.getElementById("detailSlotCancel");if(ga&&!xs.querySelector("#actCancel")){let le=wt(f.id,"cancel",!1);xs.innerHTML=`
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
    `;let Xe=document.getElementById("detailCancelFold");Xe&&Xe.addEventListener("toggle",()=>vt(f.id,"cancel",Xe.open))}else ga||(xs.innerHTML="");Ur(f,r,t,n,e,s),co(e,t,le=>{le?qn(e,t,n,s,r):(is(e,t,n,s,r),Ot(e,t,n,s,r),Fn(e,t,n),Xt(e,t,n))})}function qr(e,t,n){let s=document.getElementById("actInspectCommits");s&&(s.onclick=()=>{(async()=>{let W=document.getElementById("commitInspectArea");W.textContent="正在读取 Git 提交信息...";try{let T=await t.inspectCommits(e),P=Ns(T);Q.commitInspectCache.set(e,T),W.innerHTML=P}catch(T){W.innerHTML=`<div class="banner banner-err">${a(T.message)}</div>`}})()});let r=document.getElementById("sendMsgForm"),i=document.getElementById("msgComposerWrap"),o=document.getElementById("msgPendingAtts"),l=document.getElementById("msgContent"),v=document.getElementById("msgAddImgBtn"),p=document.getElementById("msgAddFileBtn"),c=document.getElementById("msgAttImageInput"),m=document.getElementById("msgAttFileInput"),g=()=>Q.pendingMsgAttachmentsByTask.get(e)||[],f=()=>{if(!o)return;let W=g();o.classList.toggle("hidden",W.length===0&&Q.msgUploadingCount===0);let T=Q.msgUploadingCount>0?`<span class="tag tag-wait">⏳ 正在上传 ${Q.msgUploadingCount} 个附件...</span>`:"";o.innerHTML=os(W,t)+T,yn(o,W,t,{onRemovePending:async P=>{let L=g().filter(k=>k.id!==P.id);Q.pendingMsgAttachmentsByTask.set(e,L),f(),await t.deleteAttachment(P.id).catch(()=>{})}})},R=async W=>{if(W.length!==0){Q.msgUploadingCount+=W.length,f();try{let T=g(),P=await Wn(W,t,{maxCount:10,currentCount:T.length});P.length>0&&(Q.pendingMsgAttachmentsByTask.set(e,[...T,...P]),A(`已附加 ${P.length} 个文件，点击发送即可发出`))}catch(T){A(`附件上传失败：${T.message}`)}finally{Q.msgUploadingCount=Math.max(0,Q.msgUploadingCount-W.length),f()}}};f(),v&&c&&(v.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let W=c.files?Array.from(c.files):[];W.length>0&&R(W)}),p&&m&&(p.onclick=()=>{m.value="",m.click()},m.onchange=()=>{let W=m.files?Array.from(m.files):[];W.length>0&&R(W)}),i&&Qt(i,W=>{R(W)}),l&&l.addEventListener("paste",W=>{let T=vn(W.clipboardData);T.length>0&&(W.preventDefault(),R(T))}),Za(e,t,n),r&&(r.onsubmit=W=>{W.preventDefault(),(async()=>{try{if(Q.msgUploadingCount>0){A("请等待附件上传完成后再发送");return}let T=document.getElementById("msgKind").value,P=document.getElementById("msgContent"),L=P.value.trim(),k=g();if(!L&&k.length===0){A("请输入消息内容或添加图片/文件附件");return}await t.sendMessage(e,L,T,k.map(D=>D.id)),P.value="",Q.pendingMsgAttachmentsByTask.delete(e),f(),A(k.length>0?`已发送消息（含 ${k.length} 个附件）`:"已写入工单信箱"),await n.onRefresh()}catch(T){A(`发送失败：${T.message}`)}})()})}function Ur(e,t,n,s,r,i){let o=(u,y)=>{let O=document.getElementById(u);O&&(O.onclick=()=>{y().catch(U=>A(U.message))})},l=document.getElementById("actEdit");l&&(l.onclick=()=>s.onEditTask(e,r.detail.attachments||[]));let v=document.getElementById("detailTaskAttSection"),p=document.getElementById("detailTaskAttGallery"),c=r.detail.attachments||[];p&&c.length>0&&yn(p,c,n,{onDelete:async u=>{await n.deleteAttachment(u.id),A(`已移除附件：${u.fileName}`),await s.onRefresh()}});let g=!["Done","Cancelled"].includes(e.status)&&!e.isArchived,f=r.detail.workspaceFiles||[],R=e.walkthroughDocPath?f.find(u=>u.relativePath.toLowerCase()===e.walkthroughDocPath.toLowerCase()):f.find(u=>u.role==="walkthrough"),W=e.planDocPath?f.find(u=>u.relativePath.toLowerCase()===e.planDocPath.toLowerCase()):f.find(u=>u.role==="plan");document.querySelectorAll("#detailSlotTop [data-open-test-log]").forEach(u=>{u.onclick=()=>{let y=u.dataset.openTestLog;y&&s.onOpenTestLogFile(y)}});let T=document.getElementById("detailOpenTaskLogsBtn");T&&(T.onclick=()=>s.onOpenTaskLogs(e.id));let P=async()=>{let u=await n.openTaskStorageFolder(e.id);A(u.message||`已打开工单 #${e.id} 文件空间`)};o("actOpenStorageDir",P),o("detailOpenStorageDirBtn",P);let L=document.getElementById("detailCopyStorageDirBtn");L&&r.detail.storageDirPath&&(L.onclick=()=>Oe(r.detail.storageDirPath,"已复制工单存储空间目录"));let k=document.getElementById("detailReadWalkthroughBtn");k&&R&&(k.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R.relativePath,mode:"preview",readOnly:!g,onSaved:s.onRefresh}));let D=document.getElementById("detailEditWalkthroughBtn");D&&(D.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:R?.relativePath||e.walkthroughDocPath||"walkthrough.md",mode:"edit",readOnly:!1,defaultMarkAsWalkthrough:!0,initialTemplate:"walkthrough",onSaved:s.onRefresh}));let I=r.detail.governance?.latestParentAuditReportPath||null,B=document.getElementById("detailReadParentAuditBtn");B&&I&&(B.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:I,mode:"preview",readOnly:!0}));let C=document.getElementById("detailApproveParentAuditBtn");C&&(C.onclick=()=>{(async()=>{if(await Fe(`确认由人工签发父单 #${e.id} 的独立审计通过结论吗？（确认后将允许执行收尾关闭）`,"确认父单审计通过","确认通过")){C.disabled=!0;try{await n.recordParentAudit(e.id,{verdict:"Passed",auditorId:`user:ui-${Date.now()}`,summary:"人工在看板确认父单独立审计通过"}),A(`已记录父单 #${e.id} 审计通过`),await s.onRefresh()}catch(y){A(`记录父单审计失败：${y.message}`),C.disabled=!1}}})()});let h=document.getElementById("detailReadPlanBtn");h&&W&&(h.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:W.relativePath,mode:"preview",readOnly:!g,onSaved:s.onRefresh}));let H=document.getElementById("detailReadParentContextBtn"),F=r.detail.parentContext;H&&F?.sharedContextDocRelativePath&&(H.onclick=()=>s.onOpenDocument({taskId:F.parentTaskId,taskTitle:F.parentTitle,relativePath:F.sharedContextDocRelativePath,mode:"preview",readOnly:!0}));let K=document.getElementById("detailNewDocBtn");if(K&&(K.onclick=()=>s.onOpenDocument({taskId:e.id,taskTitle:e.title,mode:"edit",readOnly:!1,initialTemplate:"plan",onSaved:s.onRefresh})),v&&(v.querySelectorAll("[data-ws-open]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsOpen||"",O=u.dataset.wsIstext==="1";y&&(O?s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!g,onSaved:s.onRefresh}):n.downloadTaskFile(e.id,y).catch(U=>A(`下载失败：${U.message}`)))}}),v.querySelectorAll("[data-ws-preview]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsPreview||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"preview",readOnly:!g,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-edit]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsEdit||"";y&&s.onOpenDocument({taskId:e.id,taskTitle:e.title,relativePath:y,mode:"edit",readOnly:!1,onSaved:s.onRefresh})}}),v.querySelectorAll("[data-ws-open-img]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsOpenImg||"",O=f.find(U=>U.relativePath===y);!y||!O||n.getTaskFileUrl(e.id,y,O.mimeType).then(U=>{let b={id:O.attachmentId||`file:${e.id}:${y}`,taskId:e.id,ownerKind:"Task",fileName:O.fileName,mimeType:O.mimeType,sizeBytes:O.sizeBytes,isImage:!0,storagePath:O.storagePath,relativePath:O.relativePath,createdAtUtc:O.updatedAtUtc,downloadUrl:U};Jt(b,n,U)}).catch(U=>A(`预览图片失败：${U.message}`))}}),v.querySelectorAll("[data-ws-download]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsDownload||"";y&&n.downloadTaskFile(e.id,y).catch(O=>A(`下载失败：${O.message}`))}}),v.querySelectorAll("[data-ws-delete]").forEach(u=>{u.onclick=()=>{let y=u.dataset.wsDelete||"";y&&n.deleteTaskFile(e.id,y).then(()=>(A(`已删除文件：${y}`),s.onRefresh())).catch(O=>A(`删除失败：${O.message}`))}})),g&&v){let u=async M=>{if(M.length!==0)try{let S=await Wn(M,n,{taskId:e.id,maxCount:50,currentCount:c.length});S.length>0&&(A(`已为工单 #${e.id} 添加 ${S.length} 个附件`),await s.onRefresh())}catch(S){A(`上传附件失败：${S.message}`)}};Qt(v,M=>{u(M)});let y=document.getElementById("detailAddImgBtn"),O=document.getElementById("detailAddFileBtn"),U=document.getElementById("detailAttImgInput"),b=document.getElementById("detailAttFileInput");y&&U&&(y.onclick=()=>{U.value="",U.click()},U.onchange=()=>{let M=U.files?Array.from(U.files):[];M.length>0&&u(M)}),O&&b&&(O.onclick=()=>{b.value="",b.click()},b.onchange=()=>{let M=b.files?Array.from(b.files):[];M.length>0&&u(M)})}let Y=document.getElementById("actCreateSub");Y&&(Y.onclick=()=>s.onCreateSubtask(e.id));let x=document.getElementById("copySessionBtn");x&&(x.onclick=()=>Oe(t,"已复制会话标识"));let E=document.getElementById("toggleArchivedSubsBtn");E&&(E.onclick=()=>{Q.archivedSubtasksExpandedByParent.has(e.id)?Q.archivedSubtasksExpandedByParent.delete(e.id):Q.archivedSubtasksExpandedByParent.add(e.id),qn(r,n,s,i,t)}),document.getElementById("detailBody").querySelectorAll("[data-jump-task]").forEach(u=>{u.onclick=()=>s.onSelectTask(Number(u.dataset.jumpTask))}),document.getElementById("detailBody").querySelectorAll("[data-dep-jump]").forEach(u=>{u.onclick=y=>{y.stopPropagation(),s.onSelectTask(Number(u.dataset.depJump))}}),o("actPublish",async()=>{await n.publishTask(e.id),A(`工单 #${e.id} 已发布`),await s.onRefresh()}),o("actStartNow",async()=>{await n.startTaskNow(e.id),A(`工单 #${e.id} 已手动开始执行`),await s.onRefresh()}),o("actForceWake",async()=>{await n.forceWake(e.id,"用户从详情抽屉点击强制唤醒"),A(`工单 #${e.id} 已强制唤醒`),await s.onRefresh()}),o("actSwitchNew",async()=>{await n.switchToNewSession(e.id),A(`工单 #${e.id} 已改由新会话启动`),await s.onRefresh()}),o("actApprove",async()=>{try{await n.approvePlan(e.id,!0,{expectedRevision:e.revision,expectedPlanSha256:e.currentPlanSha256??void 0}),A(`工单 #${e.id} 已批准并开工`),await s.onRefresh()}catch(u){if(!await gt(u,{actionLabel:`批准工单 #${e.id} 方案`,onRefresh:()=>s.onRefresh()}))throw u}}),o("actMerge",async()=>{let u=await n.submitForMerge(e.id,"人工手动触发交付",!0);u?.blockedByMissingTestVerification||u?.blockedByUnreadMessages?A(String(u.message||"提交被门禁拦截，请先完成未读消息确认或托管测试验证"),{isError:!0}):A(e.autoMerge?`工单 #${e.id} 已进入合并队列`:`工单 #${e.id} 已标记分支交付完成`),await s.onRefresh()}),o("actComplete",async()=>{await n.completeTask(e.id,"人工确认完成"),A(`工单 #${e.id} 已标记完成`),await s.onRefresh()});let w=document.getElementById("wfRetryMode");w&&(w.onchange=()=>{Q.workflowRetryModeByTask.set(e.id,w.value)});let V=document.getElementById("actReopenToggle");V&&(V.onclick=()=>{Q.reopenFormOpenByTask.has(e.id)?Q.reopenFormOpenByTask.delete(e.id):Q.reopenFormOpenByTask.add(e.id),qn(r,n,s,i,t),document.getElementById("reopenReasonInput")?.focus()});let $=document.getElementById("reopenReasonInput");$&&($.oninput=()=>{Q.reopenReasonDraftByTask.set(e.id,$.value)});let q=document.getElementById("reopenResumeCheck");q&&(q.onchange=()=>{Q.reopenResumeByTask.set(e.id,q.checked)});let d=document.getElementById("actReopenCancel");d&&(d.onclick=()=>{Q.reopenFormOpenByTask.delete(e.id),qn(r,n,s,i,t)}),o("actReopenConfirm",async()=>{let u=document.getElementById("reopenReasonInput"),y=document.getElementById("reopenResumeCheck"),O=(u?.value||Q.reopenReasonDraftByTask.get(e.id)||"").trim();if(!O){A("请填写原单重开返工原因",{isError:!0}),u?.focus();return}let U=y?y.checked:Q.reopenResumeByTask.get(e.id)??!0;try{await n.reopenTask(e.id,{reason:O,resumePreviousSession:U,expectedRevision:e.revision}),Q.reopenFormOpenByTask.delete(e.id),Q.reopenReasonDraftByTask.delete(e.id),A(`工单 #${e.id} 已原单重开返工（${U?"将优先热续跑原会话":"将冷启新会话"}）`),await s.onRefresh()}catch(b){if(!await gt(b,{actionLabel:`原单重开工单 #${e.id}`,onRefresh:()=>s.onRefresh()}))throw b}}),o("actRetry",async()=>{let u=w?.value||Q.workflowRetryModeByTask.get(e.id);await n.retryTask(e.id,u),A(`工单 #${e.id} 已重新激活${u?` (${u})`:""}`),await s.onRefresh()}),o("actWorkflowAbort",async()=>{await Fe(`确定强制中止工单 #${e.id} 的工作流运行并撤销当前工单吗？仅中止当前工单及其运行实例，下游依赖工单将保持阻塞（不会连带取消），并保留工作树与日志供排查。`,"强制中止工作流","确认中止",!0)&&(await n.cancelTask(e.id,"KeepDependentsBlocked",!1,"用户在详情抽屉强制中止工作流"),A(`工单 #${e.id} 工作流已中止并撤销（下游依赖保持阻塞）`),await s.onRefresh())}),o("actRequeue",async()=>{await n.requeueTask(e.id,"用户在详情抽屉点击重置回排队"),A(`工单 #${e.id} 已重置回排队，等待调度器重新派发`),await s.onRefresh()}),o("actArchive",async()=>{let u=await n.archiveTask(e.id,!0,!1);A(u.message||`工单 #${e.id} 已归档`),s.onCloseDrawer(),await s.onRefresh()}),o("actArchiveTree",async()=>{let u=await n.archiveTask(e.id,!0,!0);A(u.message||`工单 #${e.id} 及子单已归档`),s.onCloseDrawer(),await s.onRefresh()}),o("actUnarchive",async()=>{let u=await n.archiveTask(e.id,!1,!1);A(u.message||`工单 #${e.id} 已取消归档`),await s.onRefresh()}),o("actUnarchiveTree",async()=>{let u=await n.archiveTask(e.id,!1,!0);A(u.message||`工单 #${e.id} 及子单已取消归档`),await s.onRefresh()}),o("actCancel",async()=>{let u=document.getElementById("cancelPolicy").value,y=document.getElementById("cancelCleanWt").checked,O=await n.cancelTask(e.id,u,y),U=Array.isArray(O?.cancelled)?O.cancelled.length:Array.isArray(O?.cancelledIds)?O.cancelledIds.length:1;A(U>1?`工单 #${e.id} 及关联的 ${U-1} 条工单已撤销`:`工单 #${e.id} 已撤销`),await s.onRefresh()}),o("actAckMsgs",async()=>{await n.ackMessages(e.id),A("已全部标为已确认"),await s.onRefresh()})}var ps=`# 改动总结（Walkthrough）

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
`;function bo(e){let t=document.getElementById("docViewerModal"),n=document.getElementById("docViewerTitle"),s=document.getElementById("docViewerSub"),r=document.getElementById("docViewerPathInput"),i=document.getElementById("docViewerFileSelect"),o=document.getElementById("docModePreviewBtn"),l=document.getElementById("docModeEditBtn"),v=document.getElementById("docInsertWtTplBtn"),p=document.getElementById("docInsertImgBtn"),c=document.getElementById("docInsertImgInput"),m=document.getElementById("docMarkPlanCb"),g=document.getElementById("docMarkWtCb"),f=document.getElementById("docRoleFlagsWrap"),R=document.getElementById("docPreviewPane"),W=document.getElementById("docEditorPane"),T=document.getElementById("docEditorTextarea"),P=document.getElementById("docSaveBtn"),L=document.getElementById("docCopyPathBtn"),k=document.getElementById("docDownloadBtn"),D=document.getElementById("closeDocViewerBtn"),I=0,B="",C=null,h="preview",H=!1,F=!1,K="",Y="",x,E=()=>t.classList.contains("hidden")||H||h!=="edit"?!1:T.value!==Y||r.value.trim()!==K,w=async(b,M)=>{if(i)try{let _=((await e.listTaskFiles(b)).files||[]).filter(Z=>Z.isText||Z.isMarkdown);if(i.innerHTML=['<option value="">已有文档快选...</option>',..._.map(Z=>`<option value="${a(Z.relativePath)}">${a(Z.relativePath)}</option>`)].join(""),M&&_.some(Z=>Z.relativePath.toLowerCase()===M.toLowerCase())){let Z=_.find(se=>se.relativePath.toLowerCase()===M.toLowerCase());i.value=Z?.relativePath||""}else i.value=""}catch{i.innerHTML='<option value="">已有文档快选...</option>'}},V=(b,M)=>{b.querySelectorAll("img[data-md-rel-img]").forEach(S=>{let _=S.dataset.mdRelImg||"";_&&e.getTaskFileUrl(M,_).then(Z=>{S.src=Z,S.style.cursor="zoom-in",S.onclick=()=>{let se={id:`file:${M}:${_}`,ownerKind:"Task",fileName:_.split("/").pop()||_,mimeType:"image/png",sizeBytes:0,isImage:!0,storagePath:_,createdAtUtc:"",downloadUrl:Z};Jt(se,e,Z)}}).catch(()=>{S.alt=`[图片未找到: ${_}]`})}),b.querySelectorAll("a[data-md-rel-link]").forEach(S=>{S.onclick=_=>{_.preventDefault();let Z=S.dataset.mdRelLink||"";if(!Z)return;let se=Z.toLowerCase();/\.(md|markdown|txt|json|yaml|yml|xml|csv|cs|ts|js|css|log|sh|ps1)$/i.test(se)?O({taskId:M,taskTitle:B,relativePath:Z,mode:"preview",readOnly:H,onSaved:x}):e.downloadTaskFile(M,Z).catch(te=>A(`下载失败：${te.message}`))}})},$=()=>{let b=(r.value||C?.relativePath||"").trim(),M=T.value;!b||/\.(md|markdown)$/i.test(b)?(R.innerHTML=M.trim()?`<article class="md-body">${Gt(M,{currentRelativePath:b})}</article>`:'<div class="text-muted" style="padding:20px;text-align:center;">文档内容为空，可切换到“编辑”模式编写内容。</div>',V(R,I)):R.innerHTML=`<div class="md-code-block"><div class="md-code-head"><span>${a(b)}</span></div><pre><code>${a(M)}</code></pre></div>`},q=()=>{let b=!H;l.classList.toggle("hidden",!b),P.classList.toggle("hidden",!b||h!=="edit"),v.classList.toggle("hidden",!b||h!=="edit"),p.classList.toggle("hidden",!b||h!=="edit"),f.classList.toggle("hidden",!b||h!=="edit"),o.classList.toggle("active",h==="preview"),l.classList.toggle("active",h==="edit"),r.readOnly=!b||!F&&h==="preview",h==="preview"?(R.classList.remove("hidden"),W.classList.add("hidden"),$()):(R.classList.add("hidden"),W.classList.remove("hidden"),T.focus())},d=b=>{let M=T.selectionStart??T.value.length,S=T.selectionEnd??T.value.length,_=T.value.slice(0,M),Z=T.value.slice(S);T.value=`${_}${b}${Z}`;let se=M+b.length;T.selectionStart=se,T.selectionEnd=se,T.focus()},u=async b=>{if(!I||H||b.length===0)return;let M=(r.value||"").replace(/\\/g,"/").split("/").slice(0,-1).join("/");for(let S of b)try{let _=(S.name||`image_${Date.now()}.png`).replace(/[^\w.\-\u4e00-\u9fa5]/g,"_"),Z=M?`${M}/assets/${_}`:`assets/${_}`,se=await e.uploadAttachment(S,{taskId:I,relativePath:Z,overwrite:!0}),j=se.relativePath||Z,te=M&&j.startsWith(`${M}/`)?`./${j.slice(M.length+1)}`:`./${j}`,X=se.isImage?`
![${se.fileName}](${te})
`:`
[${se.fileName}](${te})
`;d(X),A(`已写入工单空间并插入相对路径：${j}`)}catch(_){A(`上传资源失败：${_.message}`)}},y=async()=>{let b=r.value.trim();if(!b){A("请输入工单相对路径（例如 plan.md 或 walkthrough.md）"),r.focus();return}P.disabled=!0;try{let M=await e.writeTaskTextFile(I,b,{content:T.value,markAsPlan:m.checked,markAsWalkthrough:g.checked});C=M.file,F=!1,r.value=M.file.relativePath,K=M.file.relativePath,Y=T.value,s.textContent=M.file.storagePath,A(`已保存 ${M.file.relativePath}`),w(I,M.file.relativePath),x&&await x(),h="preview",q()}catch(M){A(`保存文档失败：${M.message}`)}finally{P.disabled=!1}},O=async b=>{try{if(I=b.taskId,B=b.taskTitle,H=!!b.readOnly,x=b.onSaved,C=null,n.textContent=`工单 #${b.taskId} 文档工作台 · ${b.taskTitle}`,m.checked=!!b.defaultMarkAsPlan,g.checked=!!b.defaultMarkAsWalkthrough,w(b.taskId,b.relativePath),b.relativePath){r.value=b.relativePath,s.textContent="加载中...",R.innerHTML='<div class="text-muted" style="padding:24px;text-align:center;">正在读取文档...</div>',Re("docViewerModal");try{let M=await e.readTaskTextFile(b.taskId,b.relativePath);if(!M?.file)throw new Error("文档元数据缺失");C=M.file,F=!1,r.value=M.file.relativePath,s.textContent=M.file.storagePath,T.value=M.content??"",K=M.file.relativePath,Y=M.content??"",m.checked=b.defaultMarkAsPlan||M.file.role==="plan",g.checked=b.defaultMarkAsWalkthrough||M.file.role==="walkthrough",h=H?"preview":b.mode||"preview"}catch(M){!H&&b.mode==="edit"?(F=!0,T.value=b.initialTemplate==="walkthrough"?ps:b.initialTemplate==="plan"?yo:"",K=r.value.trim(),Y=T.value,s.textContent="新建工单文档（保存后自动写入工单专属存储空间）",h="edit"):(R.innerHTML=`<div class="banner banner-err">读取文档失败：${a(M.message)}</div>`,h="preview")}}else F=!0,r.value=b.initialTemplate==="walkthrough"?"walkthrough.md":b.initialTemplate==="plan"?"plan.md":"docs/notes.md",T.value=b.initialTemplate==="walkthrough"?ps:b.initialTemplate==="plan"?yo:`# 文档标题

`,K=r.value.trim(),Y=T.value,s.textContent="新建工单文档（支持相对路径子目录，如 docs/spec.md）",h=H?"preview":"edit",Re("docViewerModal");q()}catch(M){A(`打开文档失败：${M.message}`)}},U=()=>{xe("docViewerModal")};return We({id:"docViewerModal",onClose:U,hasUnsavedChanges:E,unsavedMessage:"文档存在未保存的编辑内容，已阻止误触关闭（Ctrl+S 可保存）"}),i&&(i.onchange=()=>{let b=i.value;if(!(!b||!I)){if(E()){A("当前文档有未保存修改，请先保存后再切换文件"),i.value=C?.relativePath||"";return}O({taskId:I,taskTitle:B,relativePath:b,mode:"preview",readOnly:H,onSaved:x})}}),o.onclick=()=>{h="preview",q()},l.onclick=()=>{H||(h="edit",q())},v.onclick=()=>{T.value.trim()&&!T.value.includes("## 一、核心结论")?d(`

${ps}`):T.value.trim()||(T.value=ps),g.checked=!0,r.value.trim()||(r.value="walkthrough.md")},p.onclick=()=>{c.value="",c.click()},c.onchange=()=>{let b=c.files?Array.from(c.files):[];b.length>0&&u(b)},Qt(T,b=>{u(b)}),T.addEventListener("paste",b=>{let M=vn(b.clipboardData);M.length>0&&(b.preventDefault(),u(M))}),T.addEventListener("keydown",b=>{(b.ctrlKey||b.metaKey)&&b.key.toLowerCase()==="s"&&(b.preventDefault(),!H&&h==="edit"&&y())}),P.onclick=()=>{y()},L.onclick=()=>{let b=C?.storagePath||r.value.trim();b&&Oe(b,"已复制文档路径")},k.onclick=()=>{let b=C?.relativePath||r.value.trim();!b||!I||e.downloadTaskFile(I,b).catch(M=>A(`下载失败：${M.message}`))},D.onclick=U,{openDocument:O,close:U}}function ko(e){if(!e||e.type!=="object"||!e.properties)return{};let t={};for(let[n,s]of Object.entries(e.properties))s.default!==void 0?t[n]=structuredClone(s.default):s.type==="object"?t[n]=ko(s):s.type==="boolean"?t[n]=!1:s.type==="array"&&(t[n]=[]);return t}function jr(e,t){let n=e;for(let s of t){if(!n||typeof n!="object")return;n=n[s]}return n}function Un(e,t,n){let s=e;for(let i=0;i<t.length-1;i++){let o=t[i];(!s[o]||typeof s[o]!="object"||Array.isArray(s[o]))&&(s[o]={}),s=s[o]}let r=t[t.length-1];n===void 0?delete s[r]:s[r]=n}function wo(e,t){let n=e.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,24),s=t.replace(/[^A-Za-z0-9._-]/g,"_").slice(0,16),r=Date.now().toString(36);return`ui_${n}_${s}_${r}`}function $o(e,t,n=[]){let s=e.properties||{},r=new Set(e.required||[]),i=Object.entries(s);return i.length===0?'<div class="text-muted" style="font-size:12px;">该命令无需额外参数。</div>':i.map(([o,l])=>{let v=[...n,o],p=v.join("."),c=r.has(o),m=l.title||o,g=c?' <span style="color:var(--danger);">*</span>':"",f=jr(t,v),R=l.description?`<span class="text-faint" style="font-size:11px;">${a(l.description)}</span>`:"";if(l.type==="object"&&l.properties)return`
        <fieldset style="border:1px solid var(--border);border-radius:8px;padding:10px;margin:0;display:flex;flex-direction:column;gap:8px;">
          <legend style="font-size:12px;font-weight:600;padding:0 6px;">${a(m)}${g}</legend>
          ${R}
          ${$o(l,t,v)}
        </fieldset>`;if(l.type==="boolean"){let T=!!(f??l.default??!1);return`
        <label class="checkbox-inline" style="font-size:12.5px;align-items:flex-start;">
          <input type="checkbox" data-ext-field="${a(p)}" data-ext-type="boolean" ${T?"checked":""} />
          <span><strong>${a(m)}</strong>${g}${l.description?` — <span class="text-muted">${a(l.description)}</span>`:""}</span>
        </label>`}if(Array.isArray(l.enum)&&l.enum.length>0){let T=f!==void 0?String(f):l.default!==void 0?String(l.default):"",P=l.enum.map(L=>{let k=String(L);return`<option value="${a(k)}" ${k===T?"selected":""}>${a(k)}</option>`}).join("");return`
        <label class="field">
          <span>${a(m)}${g} <code class="text-faint" style="font-size:10.5px;">(${a(l.type)})</code></span>
          <select data-ext-field="${a(p)}" data-ext-type="${a(l.type)}">
            ${!c&&l.default===void 0?'<option value="">— 未指定 —</option>':""}
            ${P}
          </select>
          ${R}
        </label>`}if(l.type==="integer"||l.type==="number"){let T=f!=null?String(f):"",P=[];l.minimum!==void 0&&P.push(`min=${l.minimum}`),l.maximum!==void 0&&P.push(`max=${l.maximum}`);let L=P.length>0?` [${P.join(", ")}]`:"";return`
        <label class="field">
          <span>${a(m)}${g} <code class="text-faint" style="font-size:10.5px;">${a(l.type)}${a(L)}</code></span>
          <input
            type="number"
            data-ext-field="${a(p)}"
            data-ext-type="${a(l.type)}"
            value="${a(T)}"
            ${l.minimum!==void 0?`min="${l.minimum}"`:""}
            ${l.maximum!==void 0?`max="${l.maximum}"`:""}
            step="${l.type==="integer"?"1":"any"}"
            placeholder="${l.default!==void 0?`默认 ${a(String(l.default))}`:""}"
          />
          ${R}
        </label>`}if(l.type==="array"){let T=Array.isArray(f)?f.map(String).join(`
`):"",P=l.items?.type||"string";return`
        <label class="field">
          <span>${a(m)}${g} <code class="text-faint" style="font-size:10.5px;">array&lt;${a(P)}&gt; (每行一项)</code></span>
          <textarea rows="3" data-ext-field="${a(p)}" data-ext-type="array" data-ext-item-type="${a(P)}" placeholder="每行输入一项">${a(T)}</textarea>
          ${R}
        </label>`}let W=f!=null?String(f):"";return`
      <label class="field">
        <span>${a(m)}${g} <code class="text-faint" style="font-size:10.5px;">string</code></span>
        <input
          type="text"
          data-ext-field="${a(p)}"
          data-ext-type="string"
          value="${a(W)}"
          ${l.minLength!==void 0?`minlength="${l.minLength}"`:""}
          ${l.maxLength!==void 0?`maxlength="${l.maxLength}"`:""}
          placeholder="${l.default!==void 0?`默认 ${a(String(l.default))}`:""}"
        />
        ${R}
      </label>`}).join("")}function So(e){let t=document.getElementById("extensionPanelBody"),n=document.getElementById("extTabRunBtn"),s=document.getElementById("extTabJobsBtn"),r=document.getElementById("extRefreshBtn"),i=document.getElementById("closeExtensionModalBtn"),o="run",l=null,v=null,p=[],c="",m="",g={},f="",R="",W="",T=null,P=null,L=null,k=null,D=null,I=()=>v?.extensions.find(x=>x.ref===c)??v?.extensions[0]??null,B=x=>x?.commands.find(E=>E.name===m)??x?.commands[0]??null,C=x=>{let E=I();if(!E){c="",m="";return}c=E.ref;let w=B(E);if(!w){m="";return}m=w.name,x&&(g=ko(w.inputSchema),T=null,P=null,L=null,W=wo(E.id,w.name))},h=async()=>{k="正在发现已启用扩展...",D=null,H();try{let[x,E]=await Promise.all([e.listExtensions(!1),l?.activeRepositoryId?e.listExtensionJobs({limit:30}).catch(()=>({protocol:"agentboard.extensions/1",count:0,jobs:[]})):Promise.resolve({protocol:"agentboard.extensions/1",count:0,jobs:[]})]);v=x,p=E.jobs||[];let w=!!(c&&v.extensions.some(V=>V.ref===c));C(!w)}catch(x){D=x.message||"加载扩展清单失败"}finally{k=null,H()}},H=()=>{if(n.classList.toggle("active",o==="run"),s.classList.toggle("active",o==="jobs"),k&&!v){t.innerHTML=`<div class="empty-col" style="padding:28px;">${a(k)}</div>`;return}if(o==="jobs"){Y();return}F()},F=()=>{let x=v?.extensions??[],E=I(),w=B(E),V=l?.snapshot?.tasks??[],$=v?.issues&&v.issues.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;font-size:12px;">
          <strong>发现 ${v.issues.length} 个被拒绝/无效扩展清单：</strong>
          ${v.issues.map(y=>`<div><code>[${a(y.code)}]</code> ${a(y.message)}</div>`).join("")}
        </div>`:"",q=D?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(D)}</div>`:"",d=x.map(y=>`
      <button type="button" class="wf-lib-item ${y.ref===E?.ref?"active":""}" data-select-ext="${a(y.ref)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <strong style="font-size:12.5px;">${a(y.name)}</strong>
          <span class="tag-pill" style="font-size:10px;">${a(y.layer)}</span>
        </div>
        <div class="text-faint mono" style="font-size:10.5px;">${a(y.ref)} · v${a(y.version)}</div>
        <div class="text-muted" style="font-size:11px;margin-top:2px;">${a(y.kind)}</div>
      </button>
    `).join(""),u='<div class="empty-col" style="padding:24px;">未发现可用扩展。</div>';if(E&&w){let y=E.permissions.map(_=>`<span class="tag-pill" style="font-size:11px;">${a(_)}</span>`).join(" "),O=E.commands.map(_=>`<option value="${a(_.name)}" ${_.name===w.name?"selected":""}>${a(_.title||_.name)} (${a(_.name)})</option>`).join(""),U=V.slice(0,80).map(_=>`<option value="${_.id}" data-rev="${_.revision??1}" ${String(_.id)===f?"selected":""}>#${_.id} [r${_.revision??1}] ${a(_.title)}</option>`).join(""),b=T?`<div id="extPlanPreviewCard" style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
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
                <input id="extRunKeyInput" type="text" value="${a(W)}" placeholder="例如 ui_audit_1" />
              </label>
              <button type="button" id="extExecuteRunBtn" class="btn btn-primary btn-sm" ${k?"disabled":""}>Step 2 执行计划 (Run)</button>
            </div>
          </div>`:"",M=P?`<div style="border:1px solid var(--border);border-radius:8px;padding:10px;background:var(--surface-1);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="font-size:12.5px;">执行结果：<code>${a(P.status)}</code> ${P.replayed?"(Replayed)":""}</strong>
              <button type="button" id="extVerifyJobBtn" class="btn btn-sm" ${k?"disabled":""}>Step 3 独立回读核验 (Verify)</button>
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
          </div>`:"",S=L?`<div class="banner ${L.verified?"banner-ok":"banner-danger"}" style="font-size:12px;display:flex;flex-direction:column;gap:4px;">
            <strong>核验结果：verified = ${L.verified?"true ✓":"false ✕"}（${a(L.status)}）</strong>
            <div>${a(L.summary)}</div>
            ${L.artifacts.map(_=>`
              <div class="mono" style="font-size:10.5px;">
                ${_.verified?"✓":"✕"} ${a(_.relativePath||_.path)} | size=${_.actualSize??"missing"}/${_.expectedSize} | sha256=${a((_.actualSha256||"missing").slice(0,12))}...${_.mismatchReason?` [${a(_.mismatchReason)}]`:""}
              </div>
            `).join("")}
          </div>`:"";u=`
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
            ${y}
          </div>

          <div class="field-row">
            <label class="field" style="flex:1.4;">
              <span>选择扩展命令</span>
              <select id="extCommandSelect">${O}</select>
            </label>
            <label class="field" style="flex:1.4;">
              <span>绑定工单${w.requiresTask?" *":"（可选）"}</span>
              <select id="extTaskSelect">
                <option value="">— 不绑定工单 —</option>
                ${U}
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
              ${$o(w.inputSchema,g)}
            </div>
            <div class="action-bar" style="justify-content:flex-end;margin-top:4px;">
              <button type="button" id="extGeneratePlanBtn" class="btn btn-primary btn-sm" ${k?"disabled":""}>
                ${k?a(k):"Step 1 预检生成计划 (Plan)"}
              </button>
            </div>
          </div>

          ${b}
          ${M}
          ${S}
        </div>`}t.innerHTML=`
      ${$}
      ${q}
      <div class="wf-lib-split">
        <div class="wf-lib-sidebar">
          <div class="wf-lib-list">${d||'<div class="empty-col">暂无扩展</div>'}</div>
        </div>
        <div class="wf-lib-inspector">${u}</div>
      </div>`,K(E,w)},K=(x,E)=>{t.querySelectorAll("[data-select-ext]").forEach(b=>{b.onclick=()=>{c=b.dataset.selectExt||"",m="",D=null,C(!0),H()}});let w=document.getElementById("extCommandSelect");w&&(w.onchange=()=>{m=w.value,D=null,C(!0),H()});let V=()=>{if(!T)return;T=null;let b=document.getElementById("extPlanPreviewCard");b&&b.remove();let M=document.getElementById("extExecuteRunBtn");M&&(M.disabled=!0)},$=document.getElementById("extTaskSelect"),q=document.getElementById("extIfRevisionInput");$&&($.onchange=()=>{f=$.value;let b=$.selectedOptions[0];f&&b?.dataset.rev?(R=b.dataset.rev,q&&(q.value=R)):(R="",q&&(q.value="")),V()}),q&&(q.oninput=()=>{R=q.value.trim(),V()}),t.querySelectorAll("[data-ext-field]").forEach(b=>{let M=(b.dataset.extField||"").split(".").filter(Boolean),S=b.dataset.extType||"string",_=b.dataset.extItemType||"string",Z=()=>{if(S==="boolean")Un(g,M,b.checked);else if(S==="integer"){let se=b.value.trim();Un(g,M,se===""?void 0:parseInt(se,10))}else if(S==="number"){let se=b.value.trim();Un(g,M,se===""?void 0:Number(se))}else if(S==="array"){let j=b.value.split(/\r?\n/).map(te=>te.trim()).filter(Boolean).map(te=>_==="integer"?parseInt(te,10):_==="number"?Number(te):_==="boolean"?te==="true":te);Un(g,M,j)}else{let se=b.value;Un(g,M,se===""?void 0:se)}V()};b.onchange=Z,(b.tagName==="INPUT"||b.tagName==="TEXTAREA")&&(b.oninput=Z)});let d=document.getElementById("extGeneratePlanBtn");d&&x&&E&&(d.onclick=()=>{(async()=>{k="正在预检并签发计划...",D=null,H();try{let b=f?parseInt(f,10):void 0,M=R?parseInt(R,10):void 0;T=await e.planExtension({extensionRef:x.ref,command:E.name,input:g,taskId:Number.isFinite(b)?b:void 0,ifRevision:Number.isFinite(M)?M:void 0}),P=null,L=null,W=wo(x.id,E.name),A("扩展执行计划预检通过")}catch(b){D=b.message||"预检计划失败"}finally{k=null,H()}})()});let u=document.getElementById("extCopyPlanIdBtn");u&&T&&(u.onclick=()=>{Oe(T.planId,"planId")});let y=document.getElementById("extRunKeyInput");y&&(y.oninput=()=>{W=y.value.trim()});let O=document.getElementById("extExecuteRunBtn");O&&T&&(O.onclick=()=>{let b=T;if(!b){D="输入参数已变更，请先重新执行 Step 1 预检生成计划。",H();return}(async()=>{let M=W.trim();if(!M){D="请提供合法的幂等执行键 (key)。",H();return}k="正在执行扩展计划...",D=null,H();try{P=await e.runExtension({planId:b.planId,key:M}),L=null;let S=await e.listExtensionJobs({limit:30}).catch(()=>null);S&&(p=S.jobs||[]),A(`扩展作业已完成（${P.status}）`)}catch(S){D=S.message||"执行扩展计划失败"}finally{k=null,H()}})()});let U=document.getElementById("extVerifyJobBtn");U&&P&&(U.onclick=()=>{(async()=>{k="正在独立回读核验产物...",D=null,H();try{L=await e.verifyExtension({jobId:P.jobId}),A(L.verified?"产物独立回读核验通过":"产物核验失败：发现内容篡改或缺失")}catch(b){D=b.message||"产物核验失败"}finally{k=null,H()}})()})},Y=()=>{let x=D?`<div class="banner banner-danger" style="margin-bottom:10px;font-size:12px;">${a(D)}</div>`:"";if(p.length===0){t.innerHTML=`${x}<div class="empty-col" style="padding:24px;">暂无扩展作业历史记录。</div>`;return}t.innerHTML=`
      ${x}
      <div class="stack-sm">
        ${p.map(E=>`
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
      </div>`,t.querySelectorAll("[data-verify-job]").forEach(E=>{E.onclick=()=>{let w=E.dataset.verifyJob||"";(async()=>{try{let V=await e.verifyExtension({jobId:w});L=V,A(`${w}: ${V.verified?"核验通过 ✓":"核验失败 ✕"}`),await h()}catch(V){A(`核验失败：${V.message}`)}})()}})};return n.onclick=()=>{o="run",H()},s.onclick=()=>{o="jobs",H()},r.onclick=()=>{h()},i.onclick=()=>xe("extensionModal"),We({id:"extensionModal"}),{async open(x){l=x,o="run",Re("extensionModal"),await h()},reset(){v=null,p=[],c="",m="",g={},T=null,P=null,L=null,D=null},close(){xe("extensionModal")}}}var Io="agentboard.followAgent.enabled",Vr=2400,_r=9e3,zr=12,Kr=new Set(["agent","cli","workflow"]),Gr=new Set(["Shift","Control","Alt","Meta","CapsLock","NumLock","ScrollLock","AltGraph"]);function Jr(){try{return window.localStorage.getItem(Io)==="1"}catch{return!1}}function xo(e){try{window.localStorage.setItem(Io,e?"1":"0")}catch{}}function js(e){return e instanceof Element?!!(e.closest("[data-follow-control]")||e.closest("#followAgentBtn")||e.closest("#followAgentPopover")||e.closest("#followAgentBanner")):!1}function To(e){switch(e){case"agent":return"Agent";case"cli":return"CLI";case"workflow":return"Workflow";case"human":return"人工";default:return"系统"}}function Qr(e){switch(e){case"plan":return"方案";case"scope":return"范围";case"review":return"评审";case"test":return"测试";case"workflow_step":return"工作流";case"file":return"文件";case"checkpoint":return"检查点";default:return"工单"}}function Mo(e){switch(e){case"Following":return{label:"跟随中",dotClass:"is-following"};case"Waiting":return{label:"待命跟随",dotClass:"is-following"};case"Paused":return{label:"已暂停",dotClass:"is-paused"};case"Connected":return{label:"跟随关",dotClass:"is-connected"};case"Connecting":return{label:"连接中",dotClass:"is-connecting"};case"Reconnecting":return{label:"重连中",dotClass:"is-reconnecting"};case"Disconnected":default:return{label:"已断开",dotClass:"is-disconnected"}}}function Bo(e){let t=document.getElementById("followAgentBtn"),n=document.getElementById("followAgentDot"),s=document.getElementById("followAgentText"),r=document.getElementById("followAgentPopover"),i=document.getElementById("followAgentBanner"),o=Jr(),l=!1,v="",p="Connecting",c="",m=0,g=0,f=null,R=[],W,T,P=null,L=()=>p==="Connecting"?"Connecting":p==="Reconnecting"?"Reconnecting":p==="Disconnected"?"Disconnected":o?l?"Paused":f?"Following":"Waiting":"Connected",k=()=>{if(!t||!n||!s)return;let w=L(),{label:V,dotClass:$}=Mo(w);t.dataset.followState=w,t.classList.toggle("is-follow-active",w==="Following"||w==="Waiting"),t.classList.toggle("is-follow-paused",w==="Paused"),n.className=`live-dot follow-dot ${$}`,s.textContent=V,t.title=`跟随智能体 (${w}) · 仓库修订 r${m} · SSE #${g}`},D=()=>{T!==void 0&&(window.clearTimeout(T),T=void 0)},I=()=>{D(),P=null,i&&(i.classList.add("hidden"),i.innerHTML="")},B=(w,V=!1)=>{if(!i)return;P=w,D();let $=w.taskId?`#${w.taskId}`:"看板",q=w.revision?` · r${w.revision}`:"",d=To(w.actorKind),u=Qr(w.targetType);i.innerHTML=`
      <div class="follow-banner-main">
        <div class="follow-banner-head">
          <span class="tag tag-branch">${a(d)} · ${a(u)}</span>
          <strong class="mono">${a($)}${a(q)}</strong>
          <span class="text-faint">${a(ts(w.atUtc))}</span>
          ${V?'<span class="tag tag-warn">已暂停跟随（人工操作中）</span>':""}
        </div>
        <div class="follow-banner-summary">${a(w.summary||w.eventKind)}</div>
      </div>
      <div class="follow-banner-actions">
        ${V?'<button type="button" class="btn btn-primary btn-xs" id="followBannerResumeBtn" data-follow-control="1">继续跟随</button>':""}
        ${w.taskId?`<button type="button" class="btn btn-xs" id="followBannerLocateBtn" data-follow-control="1">${fe("eye",12)}<span>定位</span></button>`:""}
        ${w.taskId?'<button type="button" class="btn btn-xs" id="followBannerDetailBtn" data-follow-control="1">查看详情</button>':""}
        ${w.taskId?'<button type="button" class="btn btn-warn btn-xs" id="followBannerRollbackBtn" data-follow-control="1">回滚检查点</button>':""}
        <button type="button" class="btn btn-ghost btn-xs" id="followBannerCloseBtn" data-follow-control="1" title="关闭提示">✕</button>
      </div>
    `,i.classList.remove("hidden"),i.querySelector("#followBannerResumeBtn")?.addEventListener("click",y=>{y.stopPropagation(),F()}),i.querySelector("#followBannerLocateBtn")?.addEventListener("click",y=>{y.stopPropagation(),w.taskId&&(e.onLocateTask(w.taskId,w.targetType),C(w.taskId))}),i.querySelector("#followBannerDetailBtn")?.addEventListener("click",y=>{y.stopPropagation(),w.taskId&&e.onOpenTaskDetail(w.taskId)}),i.querySelector("#followBannerRollbackBtn")?.addEventListener("click",y=>{y.stopPropagation(),w.taskId&&e.onRollbackCheckpoint(w.taskId)}),i.querySelector("#followBannerCloseBtn")?.addEventListener("click",y=>{y.stopPropagation(),I()}),T=window.setTimeout(()=>{I()},_r)},C=w=>{W!==void 0&&(window.clearTimeout(W),W=void 0),document.querySelectorAll("[data-agent-flash]").forEach($=>{delete $.dataset.agentFlash});let V=()=>{let $=document.querySelector(`.task-row-card[data-task-id="${w}"]`);$&&($.dataset.agentFlash="true");let q=document.getElementById("detailId"),d=document.getElementById("detailDrawer");if(d&&!d.classList.contains("hidden")&&q?.textContent===`#${w}`){let u=d.querySelector(".modal-detail-card");u&&(u.dataset.agentFlash="true")}};window.requestAnimationFrame(()=>{V(),window.setTimeout(V,160)}),W=window.setTimeout(()=>{document.querySelectorAll("[data-agent-flash]").forEach($=>{delete $.dataset.agentFlash}),W=void 0},Vr)},h=()=>{if(!r)return;let w=L(),{label:V,dotClass:$}=Mo(w),q=f?ts(f.atUtc):"暂无",d=f?`${f.taskId?`#${f.taskId} `:""}${f.summary||f.eventKind}`:"等待 Agent / CLI / Workflow 活动事件…",u=R.length>0?R.slice(0,6).map(y=>`
          <button type="button" class="follow-event-row" data-follow-jump="${y.taskId??""}" data-follow-control="1">
            <div class="follow-event-top">
              <span class="tag">${a(To(y.actorKind))}</span>
              <span class="mono">${y.taskId?`#${y.taskId}`:"全局"}${y.revision?` · r${y.revision}`:""}</span>
              <span class="text-faint" style="margin-left:auto;">${a(ts(y.atUtc))}</span>
            </div>
            <div class="follow-event-summary">${a(y.summary||y.eventKind)}</div>
          </button>
        `).join(""):'<div class="text-muted" style="font-size:11.5px;padding:6px 2px;">尚无结构化活动记录</div>';r.innerHTML=`
      <div class="follow-pop-head" data-follow-control="1">
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="live-dot follow-dot ${$}"></i>
          <strong>Follow Agent · ${a(V)}</strong>
          <span class="tag mono">${a(w)}</span>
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
        <div class="kv-k">事件游标</div><div class="mono">SSE seq #${g}</div>
        <div class="kv-k">最近提交</div><div>${a(q)} · <span class="text-muted">${a(d)}</span></div>
      </div>
      <div class="action-bar" style="justify-content:space-between;margin:8px 0 6px;" data-follow-control="1">
        <span class="text-faint" style="font-size:11px;">人工点击/滚轮/按键即自动暂停，绝不抢焦点</span>
        <button type="button" class="btn btn-xs" id="followPopReconnectBtn" data-follow-control="1">${fe("refresh",11)}<span>重连</span></button>
      </div>
      <div class="follow-event-list" data-follow-control="1">
        ${u}
      </div>
    `,r.querySelector("#followPopToggleBtn")?.addEventListener("click",y=>{y.stopPropagation(),K(!o)}),r.querySelector("#followPopResumeBtn")?.addEventListener("click",y=>{y.stopPropagation(),F()}),r.querySelector("#followPopReconnectBtn")?.addEventListener("click",y=>{y.stopPropagation(),e.onReconnect(),A("正在重新连接实时事件流...")}),r.querySelectorAll("[data-follow-jump]").forEach(y=>{y.addEventListener("click",O=>{O.stopPropagation();let U=Number(y.dataset.followJump);Number.isFinite(U)&&U>0&&(e.onLocateTask(U),C(U),e.onOpenTaskDetail(U))})})},H=(w="")=>{!o||l||(l=!0,v=w,k(),r&&!r.classList.contains("hidden")&&h(),P&&i&&!i.classList.contains("hidden")&&B(P,!0))},F=()=>{o=!0,l=!1,v="",xo(!0),k(),r&&!r.classList.contains("hidden")&&h(),f?.taskId?(e.onLocateTask(f.taskId,f.targetType),C(f.taskId),B(f,!1)):A("已恢复 Follow Agent 实时跟随")},K=w=>{o=w,l=!1,v="",xo(o),o||I(),k(),r&&!r.classList.contains("hidden")&&h(),A(o?"已开启「跟随智能体」模式（人工操作自动暂停）":"已关闭「跟随智能体」模式")},Y=w=>{!o||l||js(w.target)||H("指针交互")},x=w=>{!o||l||js(w.target)||H("滚轮浏览")},E=w=>{!o||l||Gr.has(w.key)||js(w.target)||H("键盘输入")};return window.addEventListener("pointerdown",Y,{capture:!0,passive:!0}),window.addEventListener("wheel",x,{capture:!0,passive:!0}),window.addEventListener("keydown",E,{capture:!0,passive:!0}),k(),{getState:L,isEnabled:()=>o,setEnabled:K,resume:F,pause:H,setConnectionState(w){p=w,k(),r&&!r.classList.contains("hidden")&&h()},setRepoMeta(w){w.repoName!==void 0&&(c=w.repoName),typeof w.boardRevision=="number"&&(m=w.boardRevision),typeof w.latestSeq=="number"&&w.latestSeq>g&&(g=w.latestSeq),k(),r&&!r.classList.contains("hidden")&&h()},handleActivity(w){typeof w.seq=="number"&&w.seq>g&&(g=w.seq),R=[w,...R.filter($=>$.seq!==w.seq)].slice(0,zr);let V=Kr.has((w.actorKind||"").toLowerCase());V&&(f=w),k(),r&&!r.classList.contains("hidden")&&h(),!(!o||!V)&&(l||(w.taskId&&(e.onLocateTask(w.taskId,w.targetType),C(w.taskId)),B(w,!1)))},handleResyncRequired(w){typeof w.latestSeq=="number"&&w.latestSeq>g&&(g=w.latestSeq),k(),r&&!r.classList.contains("hidden")&&h()},renderPopover:h,destroy(){window.removeEventListener("pointerdown",Y,{capture:!0}),window.removeEventListener("wheel",x,{capture:!0}),window.removeEventListener("keydown",E,{capture:!0}),D(),W!==void 0&&window.clearTimeout(W)}}}var Co="agentboard.theme",Vs=new Set,Zt=Yr(),Eo=null,Po=!1;function Yr(){try{let e=window.localStorage.getItem(Co);if(e==="light"||e==="dark"||e==="system")return e}catch{}return"system"}function Xr(e){try{window.localStorage.setItem(Co,e)}catch{}}function Lo(){return Zt}function zs(){return Zt==="light"||Zt==="dark"?Zt:Eo||(typeof window<"u"&&typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":"dark")}function _s(){let e=zs(),t=document.documentElement;t.dataset.theme=e,t.dataset.themePref=Zt,t.style.colorScheme=e;for(let n of Vs)n(e,Zt);return e}function Ao(){if(!Po&&(Po=!0,_s(),typeof window<"u"&&typeof window.matchMedia=="function")){let e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{Zt==="system"&&_s()};typeof e.addEventListener=="function"?e.addEventListener("change",t):typeof e.addListener=="function"&&e.addListener(t)}}function Ro(e){return Zt=e,Xr(e),_s()}function Do(e){return Vs.add(e),()=>Vs.delete(e)}function Ks(e,t){return e==="system"?`跟随系统（当前：${t==="light"?"米色茶韵":"工业深灰"}）`:e==="light"?"明亮 · 米色茶韵":"暗色 · 工业灰"}function Ho(e,t,n=!1){return!e||e.length===0?'<div class="text-muted" style="font-size:11px;">暂未检测到已注册运行环境。</div>':`<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">${[...e].sort((i,o)=>{let l=i.name===t?1:0,v=o.name===t?1:0;if(l!==v)return v-l;let p=i.isAvailable?1:0,c=o.isAvailable?1:0;return p!==c?c-p:i.name.localeCompare(o.name)}).map(i=>{let o=i.displayName?.trim()||i.name,l=!!(t&&i.name===t),v=!!i.capabilities?.supportsLiveProbe,p=!!i.capabilities?.supportsDynamicModelSync,c=!!i.capabilities?.supportsConnectionConfig,m=i.transportKind?`<span class="tag" style="font-size:10px;" title="传输方式">${a(i.transportKind)}</span>`:"",g=l?'<span class="tag" style="font-size:10px;border-color:var(--accent);color:var(--accent);">默认</span>':"",f=v||p||c?`<div style="display:flex;gap:4px;flex-shrink:0;flex-wrap:wrap;justify-content:flex-end;">
           ${v?`<button type="button" class="btn btn-xs res-adapter-probe-btn" data-adapter-probe="${a(i.name)}" title="探活检查 ${a(o)} 连接状态">探活</button>`:""}
           ${p?`<button type="button" class="btn btn-xs res-adapter-refresh-models-btn" data-adapter-refresh-models="${a(i.name)}" title="刷新并同步 ${a(o)} 可用模型列表">刷新模型</button>`:""}
           ${c?`<button type="button" class="btn btn-xs" id="resToggleConnectBtn" title="配置 ${a(o)} 连接">${n?"收起配置":"连接配置"}</button>`:""}
         </div>`:"";return`
      <div style="padding:6px 8px;border:1px solid var(--border-subtle);border-radius:6px;background:var(--surface-2);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;min-width:0;flex-wrap:wrap;">
            <span class="tag ${i.isAvailable?"tag-hash":"tag-warn"}" title="${a(i.statusSummary)}">
              ${a(o)}: ${i.isAvailable?"就绪":"未连"}
            </span>
            ${g}
            ${m}
          </div>
          ${f}
        </div>
        ${i.statusSummary?`<div class="text-muted" style="font-size:10.5px;line-height:1.35;margin-top:4px;word-break:break-word;">${a(i.statusSummary)}</div>`:""}
      </div>
    `}).join("")}</div>`}function Wo(e,t){e.querySelectorAll(".res-adapter-probe-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterProbe||"";!s||!t.onProbeAdapter||(n.disabled=!0,n.textContent="探活中...",t.onProbeAdapter(s).finally(()=>{n.disabled=!1,n.textContent="探活"}))}}),e.querySelectorAll(".res-adapter-refresh-models-btn").forEach(n=>{n.onclick=()=>{let s=n.dataset.adapterRefreshModels||"";!s||!t.onRefreshAdapterModels||(n.disabled=!0,n.textContent="刷新中...",t.onRefreshAdapterModels(s).finally(()=>{n.disabled=!1,n.textContent="刷新模型"}))}})}function Zr(e){let t=e.config?.antigravitySyncScriptPath?.trim();if(t)return t;let n=e.snapshot?.repositoryRoot?.trim()??"";if(!n)return"SyncAntigravity.ps1";let s=n.includes("\\")?"\\":"/";return`${n.replace(/[\\/]+$/,"")}${s}Tools${s}AgentBoard${s}SyncAntigravity.ps1`}function el(e){return`pwsh -File "${e}"`}function tl(e){return`请帮我重新连接 AgentBoard：在当前 Antigravity 会话终端中执行同步脚本 "${e}"（例如 pwsh -File "${e}"，若本机未安装 pwsh 可改用 powershell -File "${e}"），完成后探活确认连接成功。`}function Fo(e,t,n="auto"){let s=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,o=10;e.style.left="0px",e.style.right="auto";let l=e.offsetWidth||320,v=e.offsetHeight||0,c=n==="left"||n==="auto"&&s.left+s.width/2<r/2?s.left:s.right-l,m=Math.max(o,r-l-o),g=Math.max(o,Math.min(c,m));e.style.left=`${Math.round(g)}px`,e.style.right="auto";let f=s.bottom+6,R=f;if(v>0&&f+v>i-o&&s.top-v-6>=o)R=s.top-v-6;else{let W=v>0?Math.min(v,i-o*2):Math.min(200,i-o*2),T=Math.max(o,i-W-o);R=Math.max(o,Math.min(f,T))}e.style.top=`${Math.round(R)}px`}function Gs(e,t,n){let s=t.mergeQueue,r=t.testQueue,i=s?.active,o=s?.queued||[],l=r?.running||[],v=r?.queued||[],p=r?.maxConcurrentTestRuns??t.snapshot?.maxConcurrentTestRuns??1,c=!!(t.snapshot?.queuesPaused||s?.queuesPaused||r?.queuesPaused),m=!!t.snapshot?.hibernateActive,g=i?l.find(h=>h.taskId===i.taskId&&h.kind==="MergeVerify"):void 0,f=i?`<div class="queue-entry" data-pop-task="${i.taskId}">
         <div class="queue-entry-head">
           <span><span class="task-key task-key-sm">#${i.taskId}</span> <strong>${a(i.taskTitle)}</strong></span>
         </div>
         ${us(i,void 0,g)}
       </div>`:'<div class="empty-col" style="padding:10px;">当前没有正在合入的工单</div>',R=o.length>0?o.map(h=>`
        <div class="queue-entry" data-pop-task="${h.taskId}">
          <div class="queue-entry-head">
            <span><strong>#${h.queuePosition}</strong> <span class="task-key task-key-sm">#${h.taskId}</span> ${a(h.taskTitle)}</span>
          </div>
          <div class="card-meta">
            ${h.blockedByMergeLock?'<span class="tag tag-warn">🔒 等冲突单解锁</span>':""}
            ${h.likelyReusableVerification?'<span class="tag tag-hash">⚡ 可复用验证</span>':""}
            ${h.estimatedWaitMs?`<span class="text-muted">预计等 ~${Qe(h.estimatedWaitMs)}</span>`:""}
            <span class="tag tag-prio">P${h.priority}</span>
          </div>
        </div>
      `).join(""):"",W=l.length>0?l.map(h=>`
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
            <span class="test-progress-meta">${h.estimatedRemainingMs?`约等 ~${Qe(h.estimatedRemainingMs)}`:a(h.verifyPreset)}</span>
          </div>
        </div>
      `).join(""):"",P=c&&!m?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⏸ 合并与测试队列已暂停，排队中的合并与托管测试暂不拉取执行</span>
         <button type="button" class="btn btn-sm btn-primary" id="popResumeQueuesBtn">▶ 恢复队列</button>
       </div>`:"",L=s?.mergeLockTaskId?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>🔒 工单 <strong>#${s.mergeLockTaskId}</strong> 正在修复合并冲突，已暂停拉取其他工单合入</span>
         <button type="button" class="btn btn-sm" id="popUnlockMergeBtn">手动解锁</button>
       </div>`:"",k=(r?.diagnostics||[]).filter(h=>h.severity==="Warning"||h.severity==="Error"),D=k.length>0?`<div class="banner banner-warn" style="margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
         <span>⚠ 检测到 ${k.length} 项测试效能告警：${a(k[0].title)}</span>
         ${n.onOpenTestProfilerModal?'<button type="button" class="btn btn-xs" id="popBannerProfilerBtn">查看画像</button>':""}
       </div>`:"";e.innerHTML=`
    <div class="section-head" style="margin-bottom:10px;">
      <h3 style="margin:0;font-size:13px;color:var(--text);">🔀 合并与测试队列实况</h3>
      <div class="action-bar" style="gap:6px;">
        <span class="text-muted">共享并发上限 ${l.length}/${p}</span>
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
        ${f}
        ${R?`<div class="text-muted" style="margin-top:4px;">等待顺位（${o.length}）</div>${R}`:""}
      </div>
      <div class="queue-col">
        <div class="queue-col-head">
          <span>托管测试并发槽</span>
          <span class="column-count">${l.length}/${p} · 队 ${v.length}</span>
        </div>
        ${W}
        ${T?`<div class="text-muted" style="margin-top:4px;">排队名单（${v.length}）</div>${T}`:""}
      </div>
    </div>
  `,e.querySelectorAll("[data-pop-task]").forEach(h=>{h.onclick=()=>{e.classList.add("hidden"),n.onSelectTask(Number(h.dataset.popTask))}});let I=e.querySelector("#popToggleQueuesPausedBtn");I&&!m&&(I.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!c)});let B=e.querySelector("#popResumeQueuesBtn");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)});let C=e.querySelector("#popUnlockMergeBtn");if(C&&s?.mergeLockTaskId){let h=s.mergeLockTaskId;C.onclick=()=>{(async()=>await Fe(`确定手动解除工单 #${h} 的合并独占锁吗？`,"解除合并独占锁","确认解除")&&n.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}for(let h of["popOpenProfilerBtn","popBannerProfilerBtn"]){let H=e.querySelector(`#${h}`);H&&n.onOpenTestProfilerModal&&(H.onclick=()=>{e.classList.add("hidden"),n.onOpenTestProfilerModal?.()})}}function ms(e,t,n){let s=document.activeElement;if(s&&e.contains(s)&&s.closest("#resAntigravityForm"))return;let{snapshot:r,adapters:i,testQueue:o}=t,l=t.hasActiveRepository!==!1&&!!r,v=r?.maxConcurrency??8,p=o?.maxConcurrentTestRuns??r?.maxConcurrentTestRuns??1,c=Math.max(1,r?.totalLogicalProcessors??16),m=r?.testMaxCpuCores??0,g=m>0&&m<c?`${m}/${c}`:`不限(${c})`,f=(i||[]).find($=>$.name==="antigravity"),R=e.dataset.antigravityConnectOpen==="1",W=Zr(t),T=el(W),P=tl(W),L=t.userConfig?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",k=Ho(i,L,R),D=l&&r?`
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
          <span class="stepper-val">${p}</span>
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
      <span class="text-muted">${l&&r?`${a(r.repositoryName)} (${a(r.baseBranch)})`:"无仓库模式"}</span>
    </div>
    ${D}
    ${nl(t)}
    <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;">
        <span class="text-muted">执行环境（Harness）</span>
        ${L?`<span class="text-muted" style="font-size:11px;">默认：${a(L)}</span>`:""}
      </div>
      ${k}
      ${f?`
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
          ${a(W)}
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
  `;let I=e.querySelector("#resDecConc");I&&(I.onclick=()=>{n.onUpdateRuntime(void 0,Math.max(1,v-1))});let B=e.querySelector("#resIncConc");B&&(B.onclick=()=>{n.onUpdateRuntime(void 0,Math.min(32,v+1))});let C=e.querySelector("#resDecTest");C&&(C.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.max(1,p-1))});let h=e.querySelector("#resIncTest");h&&(h.onclick=()=>{n.onUpdateRuntime(void 0,void 0,Math.min(16,p+1))});let H=e.querySelector("#resDecCores");H&&(H.onclick=()=>{if(c<=1)return;let $=m<=0||m>=c?c-1:Math.max(1,m-1);n.onUpdateRuntime(void 0,void 0,void 0,$)});let F=e.querySelector("#resIncCores");F&&(F.onclick=()=>{if(m<=0||m>=c)return;let $=m+1>=c?0:m+1;n.onUpdateRuntime(void 0,void 0,void 0,$)}),e.querySelector("#resOpenPerfPlanBtn")?.addEventListener("click",()=>{n.onOpenPerformancePlanModal?.()}),e.querySelectorAll(".res-quick-preset-btn").forEach($=>{$.onclick=()=>{let q=$.dataset.presetId||"";!q||!n.onApplyPerformancePreset||($.disabled=!0,n.onApplyPerformancePreset(q).finally(()=>{$.disabled=!1}))}});let K=e.querySelector("#resProbeAntigravityBtn");K&&(K.onclick=()=>{n.onProbeAntigravity&&(K.disabled=!0,K.textContent="检测中...",n.onProbeAntigravity().finally(()=>{K.disabled=!1,K.textContent="重连检测"}))});let Y=e.querySelector("#resToggleConnectBtn"),x=e.querySelector("#resAntigravityForm");Y&&x&&(Y.onclick=()=>{let $=x.classList.contains("hidden");e.dataset.antigravityConnectOpen=$?"1":"0",x.classList.toggle("hidden",!$),Y.textContent=$?"收起配置":"连接配置"});let E=e.querySelector("#resCopyChatPromptBtn");E&&(E.onclick=()=>{navigator.clipboard?.writeText(P).then(()=>{n.onShowToast?.("已复制对话指令（含绝对路径），请粘贴发送到任意 Antigravity 对话执行")}).catch(()=>{n.onShowToast?.(`请复制发送到 Antigravity 对话：${P}`)})});let w=e.querySelector("#resCopySyncCmdBtn");w&&(w.onclick=()=>{navigator.clipboard?.writeText(T).then(()=>{n.onShowToast?.("已复制脚本命令（含绝对路径），需在具备 Antigravity 环境变量的会话终端执行")}).catch(()=>{n.onShowToast?.(`请手动执行：${T}`)})});let V=e.querySelector("#resAgSubmitBtn");V&&(V.onclick=()=>{if(!n.onConnectAntigravity)return;let $=e.querySelector("#resAgAddress")?.value.trim()??"",q=e.querySelector("#resAgToken")?.value.trim()??"",d=e.querySelector("#resAgProjectId")?.value.trim()??"";if(!$||!q){n.onShowToast?.("请填写服务地址和 CSRF 令牌");return}V.disabled=!0,V.textContent="连接中...",n.onConnectAntigravity({lsAddress:$,csrfToken:q,projectId:d||void 0}).then(u=>{u?.connected&&(e.dataset.antigravityConnectOpen="0")}).finally(()=>{V.disabled=!1,V.textContent="连接"})}),Wo(e,n)}function nl(e){let t=e.performancePlan;if(!t)return"";let n=t.currentMaxCpuPerformancePercent!==null&&t.currentMaxCpuPerformancePercent!==void 0?`${t.currentMaxCpuPerformancePercent}%`:t.cpuControlSupported?"未知":"不支持",s=t.nextTrigger?`下次：${t.nextTrigger.displayText} → ${t.nextTrigger.presetName}`:t.enabled?"暂无待触发规则":"自动计划已停用",r=(t.presets||[]).slice(0,6).map(i=>`<button type="button" class="btn btn-xs ${t.activePresetId===i.id?"btn-primary":""} res-quick-preset-btn" data-preset-id="${a(i.id)}" title="${a(i.description||i.name)}">${a(i.name)}</button>`).join("");return`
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
  `}var Oo=!1,Pe=null;function jn(){return{modal:document.getElementById("pathPickerModal"),titleEl:document.getElementById("pathPickerTitle"),quickBarEl:document.getElementById("pathPickerQuickBar"),breadcrumbsEl:document.getElementById("pathPickerBreadcrumbs"),addressInput:document.getElementById("pathPickerAddressInput"),goBtn:document.getElementById("pathPickerGoBtn"),upBtn:document.getElementById("pathPickerUpBtn"),rootsBtn:document.getElementById("pathPickerRootsBtn"),refreshBtn:document.getElementById("pathPickerRefreshBtn"),hiddenCb:document.getElementById("pathPickerHiddenCb"),filterInput:document.getElementById("pathPickerFilterInput"),newFolderToggleBtn:document.getElementById("pathPickerNewFolderToggleBtn"),newFolderWrap:document.getElementById("pathPickerNewFolderWrap"),newFolderInput:document.getElementById("pathPickerNewFolderInput"),newFolderCreateBtn:document.getElementById("pathPickerNewFolderCreateBtn"),newFolderCancelBtn:document.getElementById("pathPickerNewFolderCancelBtn"),listEl:document.getElementById("pathPickerList"),noticeEl:document.getElementById("pathPickerNotice"),selectedPreviewEl:document.getElementById("pathPickerSelectedPreview"),confirmBtn:document.getElementById("pathPickerConfirmBtn"),cancelBtn:document.getElementById("pathPickerCancelBtn"),closeBtn:document.getElementById("closePathPickerBtn")}}function fs(e){if(!Pe)return;let t=Pe.resolve;Pe=null,xe("pathPickerModal"),t(e)}async function Bt(e){if(!Pe)return;let t=jn();t.listEl.innerHTML='<div class="empty-col" style="padding:24px;">正在读取目录...</div>',t.noticeEl.classList.add("hidden");try{let n=await Pe.transport.browseFileSystem({path:e,mode:Pe.mode,includeHidden:Pe.includeHidden});if(!Pe)return;Pe.lastResult=n,Pe.currentPath=n.currentPath||"",Pe.mode==="directory"&&(Pe.selectedPath=n.currentPath||""),n.requestedPathMissing&&(t.noticeEl.textContent=n.currentPath?`原路径不存在，已自动定位到最近上级目录：${n.currentPath}`:"原路径不存在，已切换至磁盘根目录列表。",t.noticeEl.classList.remove("hidden")),Qs()}catch(n){t.listEl.innerHTML=`<div class="banner banner-err">读取目录失败：${a(n.message)}</div>`}}function Qs(){if(!Pe||!Pe.lastResult)return;let e=jn(),t=Pe.lastResult;e.addressInput.value=t.currentPath||"",e.upBtn.disabled=t.isRootList&&!t.parentPath,e.newFolderToggleBtn.classList.toggle("hidden",!Pe.allowCreateFolder||!t.currentPath),t.currentPath||e.newFolderWrap.classList.add("hidden"),e.quickBarEl.innerHTML=(t.quickAccess||[]).map(i=>{let o=i.kind==="home"?"home":i.kind==="drive"?"hard-drive":i.kind==="repo"?"git-branch":"folder";return`<button type="button" class="path-quick-chip ${t.currentPath&&t.currentPath.toLowerCase()===i.fullPath.toLowerCase()?"is-active":""}" data-pp-jump="${a(i.fullPath)}" title="${a(i.fullPath)}">${fe(o,12)}<span>${a(i.label)}</span></button>`}).join(""),e.quickBarEl.querySelectorAll("[data-pp-jump]").forEach(i=>{i.onclick=()=>{Bt(i.dataset.ppJump||"")}});let n=[`<button type="button" class="path-crumb-btn ${t.isRootList?"is-active":""}" data-pp-crumb="__roots__" title="磁盘与根目录">${fe("hard-drive",12)}<span>根目录</span></button>`,...(t.breadcrumbs||[]).map((i,o,l)=>`<span class="path-crumb-sep">/</span><button type="button" class="path-crumb-btn ${o===l.length-1?"is-active":""}" data-pp-crumb="${a(i.fullPath)}" title="${a(i.fullPath)}">${a(i.label)}</button>`)].join("");e.breadcrumbsEl.innerHTML=n,e.breadcrumbsEl.querySelectorAll("[data-pp-crumb]").forEach(i=>{i.onclick=()=>{let o=i.dataset.ppCrumb||"";Bt(o==="__roots__"?"__roots__":o)}});let s=Pe.filterText.trim().toLowerCase(),r=(t.entries||[]).filter(i=>!s||i.name.toLowerCase().includes(s));r.length===0?e.listEl.innerHTML=`<div class="empty-col" style="padding:20px;">${s?"当前筛选无匹配目录或文件":"该目录下没有子文件夹"}</div>`:(e.listEl.innerHTML=r.map(i=>{let o=!!(Pe?.selectedPath&&Pe.selectedPath.toLowerCase()===i.fullPath.toLowerCase()),l=i.isDirectory?i.isGitRepository?"git-branch":"folder":"file-text",v=i.isGitRepository?'<span class="tag tag-hash">Git 仓库</span>':"",p=!i.isDirectory&&typeof i.sizeBytes=="number"?`<span class="text-faint mono">${i.sizeBytes<1024?`${i.sizeBytes} B`:`${(i.sizeBytes/1024).toFixed(1)} KB`}</span>`:"",c=i.isDirectory||Pe?.mode==="all"?`<button type="button" class="btn btn-xs ${o?"btn-primary":""}" data-pp-select="${a(i.fullPath)}">选中</button>`:"",m=i.isDirectory?'<span class="text-faint" style="font-size:10.5px;">进入</span>':"";return`
          <div class="path-entry-row ${o?"is-selected":""}" data-pp-row="${a(i.fullPath)}" data-pp-dir="${i.isDirectory?"1":"0"}">
            <div class="path-entry-main">
              <span class="path-entry-icon ${i.isGitRepository?"is-git":""}">${fe(l,15)}</span>
              <span class="path-entry-name" title="${a(i.fullPath)}">${a(i.name)}</span>
              ${v}
            </div>
            <div class="path-entry-actions">
              ${p}
              ${m}
              ${c}
            </div>
          </div>
        `}).join(""),t.truncated&&e.listEl.insertAdjacentHTML("beforeend",'<div class="text-faint" style="padding:6px 10px;">目录内容超过 500 项，可使用上方过滤框快速定位。</div>'),e.listEl.querySelectorAll("[data-pp-row]").forEach(i=>{let o=i.dataset.ppRow||"",l=i.dataset.ppDir==="1";i.onclick=()=>{Pe&&(l?Bt(o):(Pe.selectedPath=o,Js(),Qs()))},i.ondblclick=()=>{Pe&&(!l||Pe.mode==="directory")&&fs(o)}}),e.listEl.querySelectorAll("[data-pp-select]").forEach(i=>{i.onclick=o=>{o.stopPropagation(),Pe&&(Pe.selectedPath=i.dataset.ppSelect||"",Js(),e.listEl.querySelectorAll("[data-pp-row]").forEach(l=>{let v=(l.dataset.ppRow||"").toLowerCase()===Pe?.selectedPath.toLowerCase();l.classList.toggle("is-selected",v)}))}})),Js()}function Js(){if(!Pe)return;let e=jn(),t=Pe.selectedPath||Pe.currentPath||"";e.selectedPreviewEl.textContent=t||"请进入或选择一个目录",e.confirmBtn.disabled=!t}function sl(){if(Oo)return;Oo=!0;let e=jn();We({id:"pathPickerModal",onClose:()=>{if(Pe){let n=Pe.resolve;Pe=null,n(null)}}}),e.closeBtn.onclick=()=>fs(null),e.cancelBtn.onclick=()=>fs(null),e.confirmBtn.onclick=()=>{let n=Pe?.selectedPath||Pe?.currentPath||"";n&&fs(n)},e.goBtn.onclick=()=>{Bt(e.addressInput.value.trim()||"__roots__")},e.addressInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),Bt(e.addressInput.value.trim()||"__roots__"))}),e.upBtn.onclick=()=>{Pe?.lastResult&&Bt(Pe.lastResult.parentPath||"__roots__")},e.rootsBtn.onclick=()=>{Bt("__roots__")},e.refreshBtn.onclick=()=>{Pe&&Bt(Pe.currentPath||"__roots__")},e.hiddenCb.onchange=()=>{Pe&&(Pe.includeHidden=e.hiddenCb.checked,Bt(Pe.currentPath||"__roots__"))},e.filterInput.oninput=()=>{Pe&&(Pe.filterText=e.filterInput.value,Qs())},e.newFolderToggleBtn.onclick=()=>{let n=e.newFolderWrap.classList.contains("hidden");e.newFolderWrap.classList.toggle("hidden",!n),n&&(e.newFolderInput.value="",e.newFolderInput.focus())},e.newFolderCancelBtn.onclick=()=>{e.newFolderWrap.classList.add("hidden")};let t=async()=>{if(!Pe||!Pe.currentPath)return;let n=e.newFolderInput.value.trim();if(!n){A("请输入新文件夹名称"),e.newFolderInput.focus();return}e.newFolderCreateBtn.disabled=!0;try{let s=await Pe.transport.createDirectory(Pe.currentPath,n);e.newFolderWrap.classList.add("hidden"),A(`已创建目录：${s.name}`),await Bt(s.fullPath)}catch(s){A(`创建目录失败：${s.message}`)}finally{e.newFolderCreateBtn.disabled=!1}};e.newFolderCreateBtn.onclick=()=>{t()},e.newFolderInput.addEventListener("keydown",n=>{n.key==="Enter"&&(n.preventDefault(),t())})}function al(e,t={}){sl(),Pe&&(Pe.resolve(null),Pe=null);let n=jn();return n.titleEl.textContent=t.title||"选择本地目录路径",n.filterInput.value="",n.hiddenCb.checked=!1,n.newFolderWrap.classList.add("hidden"),new Promise(s=>{Pe={transport:e,mode:t.mode||"directory",allowCreateFolder:!!t.allowCreateFolder,currentPath:t.initialPath?.trim()||"",selectedPath:t.initialPath?.trim()||"",includeHidden:!1,filterText:"",lastResult:null,resolve:s},Re("pathPickerModal",{focusSelector:"#pathPickerAddressInput"}),Bt(t.initialPath?.trim()||void 0)})}function Vn(e,t,n={}){if(!e||e.dataset.pathPickerWired==="1")return;e.dataset.pathPickerWired="1";let s=document.createElement("div");s.className="path-input-group";let r=e.parentElement;r&&(r.insertBefore(s,e),s.appendChild(e));let i=document.createElement("button");i.type="button",i.className="btn btn-sm path-browse-btn",i.title=n.title||"浏览并选择路径",i.innerHTML=`${fe("folder",13)}<span>选择路径</span>`,i.onclick=()=>{al(t,{...n,initialPath:e.value.trim()||n.initialPath}).then(o=>{o&&(e.value=o,e.dispatchEvent(new Event("input",{bubbles:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))})},s.appendChild(i)}function ol(e){return e.split(/[\r\n,，]+/).map(t=>t.trim()).filter(Boolean)}function No(e){return e==="Svn"?'<span class="tag">SVN</span>':e==="Directory"?'<span class="tag">目录</span>':""}function qo(e){if(e.effectiveIsolationMode==="InPlaceBackup"){let t=e.isolationModeReason||"仓库体量较大，已切换为原地受影响文件备份模式（串行执行与测试）";return`<span class="tag tag-warn" title="${a(t)}">原地备份</span>`}return""}function gs(e,t,n){let s=t.repositories||[],r=t.activeRepositoryId||null,i=s.length===0?'<div class="text-muted" style="padding:10px 4px;font-size:12px;">尚未登记任何 Git 仓库。可点击下方按钮添加已有仓库或新建一个仓库。</div>':s.map(o=>{let l=!!(r&&o.id===r),v=o.exists?o.loadError?'<span class="tag tag-warn">加载异常</span>':o.runningTaskCount>0||o.mergeQueuedCount>0?`<span class="tag tag-hash">运行 ${o.runningTaskCount}${o.mergeQueuedCount>0?` · 合并 ${o.mergeQueuedCount}`:""}</span>`:`<span class="tag">活跃 ${o.activeTaskCount}</span>`:'<span class="tag tag-warn">目录缺失</span>';return`
        <button type="button" class="repo-switcher-item ${l?"is-active":""}" data-switch-repo="${a(o.id)}" title="${a(o.path)}">
          <div class="repo-switcher-item-top">
            <span class="repo-switcher-name">${l?"✓ ":""}${a(o.name)} <span class="text-muted" style="font-weight:400;">· ${a(o.baseBranch||"main")}</span></span>
            <div style="display:flex;gap:4px;align-items:center;flex-shrink:0;">
              ${No(o.vcsKind)}
              ${qo(o)}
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
  `,e.querySelectorAll("[data-switch-repo]").forEach(o=>{o.onclick=()=>{let l=o.dataset.switchRepo||"";if(!l||l===r){e.classList.add("hidden");return}o.disabled=!0,n.onSwitchRepo(l).finally(()=>{e.classList.add("hidden")})}}),e.querySelector("#popAddRepoBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("repos")},e.querySelector("#popOpenUserConfigBtn").onclick=()=>{e.classList.add("hidden"),n.onOpenManager("user")}}function Uo(e,t,n,s){let r=t.adapters||[],i=t.userConfig,o=i?.defaultAdapter||"auto",l=i?.effectiveDefaultAdapter||t.config?.defaultAdapter||"",v=[`<option value="auto"${o==="auto"?" selected":""}>自动选择可用运行环境${l?`（当前：${a(l)}）`:""}</option>`,...r.map(T=>{let P=T.displayName||T.name,L=T.isAvailable?"就绪":"未连";return`<option value="${a(T.name)}"${o===T.name?" selected":""}>${a(P)} (${L})</option>`})].join(""),p=r.map(T=>`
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
          <div class="card-meta">${p||'<span class="text-muted">暂无适配器</span>'}</div>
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
  `,Vn(e.querySelector("#emptyAddRepoPath"),n,{title:"选择本地 Git 仓库目录",mode:"directory",allowCreateFolder:!1}),Vn(e.querySelector("#emptyCreateRepoPath"),n,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let c=e.querySelector("#emptyAddRepoForm");c.onsubmit=T=>{T.preventDefault();let P=e.querySelector("#emptyAddRepoBtn"),L=e.querySelector("#emptyAddRepoPath").value.trim(),k=e.querySelector("#emptyAddRepoName").value.trim(),D=e.querySelector("#emptyAddRepoBranch").value.trim(),I=e.querySelector("#emptyAddInitGit").checked;L&&(P.disabled=!0,P.textContent="添加中...",n.addOrCreateRepository({path:L,name:k||void 0,baseBranch:D||void 0,createDirectory:!1,initializeGit:I,createInitialCommit:!0,activate:!0}).then(async B=>{A(`已添加仓库：${B.repository.name}`),await s.onRepositoryChanged()}).catch(B=>{A(`添加仓库失败：${B.message}`)}).finally(()=>{P.disabled=!1,P.textContent="添加并进入看板"}))};let m=e.querySelector("#emptyCreateRepoForm");m.onsubmit=T=>{T.preventDefault();let P=e.querySelector("#emptyCreateRepoBtn"),L=e.querySelector("#emptyCreateRepoPath").value.trim(),k=e.querySelector("#emptyCreateRepoName").value.trim(),D=e.querySelector("#emptyCreateRepoBranch").value.trim()||"main",I=e.querySelector("#emptyCreateInitCommit").checked;L&&(P.disabled=!0,P.textContent="创建中...",n.addOrCreateRepository({path:L,name:k||void 0,baseBranch:D,createDirectory:!0,initializeGit:!0,createInitialCommit:I,activate:!0}).then(async B=>{A(`已新建并切换到仓库：${B.repository.name}`),await s.onRepositoryChanged()}).catch(B=>{A(`新建仓库失败：${B.message}`)}).finally(()=>{P.disabled=!1,P.textContent="新建并进入看板"}))};let g=e.querySelector("#emptyUserPrefForm"),f=e.querySelector("#emptyPrefAdapter"),R=e.querySelector("#emptyPrefModelHost"),W=ft(R,{transport:n,boardState:t,adapterName:f.value,value:i?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 按环境默认模型）",includeTierOptions:!0,allowCustom:!0});f.onchange=()=>{W.setState({adapterName:f.value})},g.onsubmit=T=>{T.preventDefault();let P=f.value,L=W.getValue();n.updateUserConfig({defaultAdapter:P,defaultModel:L}).then(async()=>{A("已保存逐用户默认执行环境配置"),await s.onUserConfigUpdated()}).catch(k=>{A(`保存失败：${k.message}`)})},e.querySelector("#emptyOpenSessionLocalBtn")?.addEventListener("click",()=>{s.onOpenSessionLocal?.()}),e.querySelector("#emptyOpenWorkflowLibBtn")?.addEventListener("click",()=>{s.onOpenWorkflowLibrary?.()})}function jo(e,t){let n=document.getElementById("repoManagerBody"),s=document.getElementById("repoMgrTabReposBtn"),r=document.getElementById("repoMgrTabUserBtn"),i="repos",o=null,l=[],v=null,p=null,c=[],m=()=>{for(let P of c)P.destroy();c=[]},g=()=>{m(),xe("repoManagerModal")};We({id:"repoManagerModal",onClose:g}),document.getElementById("closeRepoManagerBtn").onclick=g,s.onclick=()=>{i="repos";try{R()}catch(P){A(`渲染仓库配置面板失败：${P.message}`)}},r.onclick=()=>{i="user";try{R()}catch(P){A(`渲染仓库配置面板失败：${P.message}`)}};async function f(P){o=P;try{let L=await e.listRepositories();l=L.repositories||[],v=L.activeRepositoryId||null,p=L.userConfig||P?.userConfig||null}catch{l=P?.repositories||[],v=P?.activeRepositoryId||null,p=P?.userConfig||null}try{R()}catch(L){A(`渲染仓库配置面板失败：${L.message}`)}}function R(){s.classList.toggle("active",i==="repos"),r.classList.toggle("active",i==="user"),i==="repos"?W():T()}function W(){m();let P=o?.adapters||[],L=l.length===0?'<div class="text-muted" style="padding:12px 0;">当前尚未登记任何 Git 仓库，请在下方添加已有目录或新建仓库。</div>':l.map(I=>{let B=!!(v&&I.id===v),C=I.configuredDefaultAdapter||"",h=[`<option value=""${C?"":" selected"}>跟随用户默认${p?.effectiveDefaultAdapter?`（${a(p.effectiveDefaultAdapter)}）`:""}</option>`,...P.map(Y=>{let x=Y.displayName||Y.name;return`<option value="${a(Y.name)}"${C.toLowerCase()===Y.name.toLowerCase()?" selected":""}>${a(x)}（${Y.isAvailable?"就绪":"未连"}）</option>`})].join(""),H=!!(I.configuredDefaultAdapter||I.configuredDefaultModel),F=I.effectiveDefaultAdapter||p?.effectiveDefaultAdapter||"-",K=I.effectiveDefaultModel||p?.effectiveDefaultModel||"-";return`
          <div class="repo-mgr-row ${B?"is-active":""}">
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <strong>${a(I.name)}</strong>
                <span class="tag">${a(I.baseBranch||"main")}</span>
                ${No(I.vcsKind)}
                ${qo(I)}
                ${H?`<span class="tag tag-plan" title="仓库级模型覆写：${a(F)} / ${a(K)}">仓级模型</span>`:""}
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
                  ${H?`<button type="button" class="btn btn-ghost btn-sm" data-mgr-reset-model="${a(I.id)}" title="清除仓库级模型覆写，恢复跟随用户默认">恢复默认</button>`:""}
                </div>
              </div>
              <div class="text-muted" style="font-size:10.5px;margin-top:2px;">当前生效默认：<code>${a(F)}</code> / <code>${a(K)}</code>（修改后将自动同步本仓使用默认项的未开始工单）</div>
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
    `;for(let I of l){let B=n.querySelector(`[data-mgr-default-adapter="${CSS.escape(I.id)}"]`),C=n.querySelector(`[data-mgr-default-model-host="${CSS.escape(I.id)}"]`),h=n.querySelector(`[data-mgr-save-model="${CSS.escape(I.id)}"]`),H=n.querySelector(`[data-mgr-reset-model="${CSS.escape(I.id)}"]`);if(!B||!C||!h)continue;let F=ft(C,{transport:e,boardState:o,adapterName:B.value||"auto",value:I.configuredDefaultModel||"",allowEmpty:!0,emptyLabel:"（跟随用户默认）",includeTierOptions:!0,allowCustom:!0});c.push(F),B.onchange=()=>{F.setState({adapterName:B.value||"auto"})},h.onclick=()=>{h.disabled=!0,h.textContent="保存中...",e.updateRepositorySettings(I.id,{defaultAdapter:B.value,defaultModel:F.getValue()}).then(async K=>{l=K.repositories||l;let Y=K.syncedTaskCount??0,x=Y>0?`（已同步更新 ${Y} 个未开始工单）`:"";A(`已保存「${K.repository.name}」默认模型配置${x}`),await t.onUserConfigUpdated(),W()}).catch(K=>{A(`保存仓库模型配置失败：${K.message}`)}).finally(()=>{h.disabled=!1,h.textContent="保存模型"})},H&&(H.onclick=()=>{H.disabled=!0,e.updateRepositorySettings(I.id,{defaultAdapter:"",defaultModel:""}).then(async K=>{l=K.repositories||l;let Y=K.syncedTaskCount??0,x=Y>0?`（已同步更新 ${Y} 个未开始工单）`:"";A(`已恢复「${K.repository.name}」跟随用户默认模型${x}`),await t.onUserConfigUpdated(),W()}).catch(K=>{A(`恢复默认失败：${K.message}`)}).finally(()=>{H.disabled=!1})})}n.querySelectorAll("[data-mgr-wt-toggle]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrWtToggle||"";if(!B)return;let C=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{requireWalkthrough:C}).then(async h=>{l=h.repositories||l,A(`已为仓库「${h.repository.name}」${C?"开启":"关闭"}默认 Walkthrough 要求`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!C,A(`更新仓库 Walkthrough 开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-audit-toggle]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrAuditToggle||"";if(!B)return;let C=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{requireParentAuditRound:C}).then(async h=>{l=h.repositories||l,A(`已为仓库「${h.repository.name}」${C?"开启":"关闭"}父单收尾前独立审计轮次`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!C,A(`更新父单独立审计开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-review-policy]").forEach(I=>{let B=I.dataset.mgrReviewPolicy||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"Agent";I.disabled=!0,e.updateRepositorySettings(B,{reviewPolicy:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」最低审阅策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,A(`更新审阅策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-scope-mode]").forEach(I=>{let B=I.dataset.mgrScopeMode||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"EnforceWhenDeclared";I.disabled=!0,e.updateRepositorySettings(B,{scopeEnforcement:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」范围校验模式设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,A(`更新范围校验模式失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-isolation-mode]").forEach(I=>{let B=I.dataset.mgrIsolationMode||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"Auto";I.disabled=!0,e.updateRepositorySettings(B,{workspaceIsolationMode:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」隔离策略设为 ${h}`),await t.onUserConfigUpdated(),await f(o)}).catch(F=>{I.value=H,A(`更新隔离策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-draft-approval-policy]").forEach(I=>{let B=I.dataset.mgrDraftApprovalPolicy||"",C=I.value;I.dataset.prev=C,I.onchange=()=>{if(!B)return;let h=I.value,H=I.dataset.prev||"AutoPromote";I.disabled=!0,e.updateRepositorySettings(B,{workflowDraftApprovalPolicy:h}).then(async F=>{l=F.repositories||l,I.dataset.prev=h,A(`已将「${F.repository.name}」工作流草稿审批策略设为 ${h}`),await t.onUserConfigUpdated()}).catch(F=>{I.value=H,A(`更新工作流草稿审批策略失败：${F.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-self-expand]").forEach(I=>{I.onchange=()=>{let B=I.dataset.mgrSelfExpand||"";if(!B)return;let C=I.checked;I.disabled=!0,e.updateRepositorySettings(B,{allowAgentSelfExpandScope:C}).then(async h=>{l=h.repositories||l,A(`已为「${h.repository.name}」${C?"允许":"禁止"}代理自批扩范围`),await t.onUserConfigUpdated()}).catch(h=>{I.checked=!C,A(`更新自批扩范围开关失败：${h.message}`)}).finally(()=>{I.disabled=!1})}}),n.querySelectorAll("[data-mgr-save-scopes]").forEach(I=>{let B=I.dataset.mgrSaveScopes||"",C=n.querySelector(`[data-mgr-scopes-input="${CSS.escape(B)}"]`),h=()=>{if(!B||!C)return;let H=ol(C.value);I.disabled=!0,I.textContent="保存中...",e.updateRepositorySettings(B,{defaultAllowedScopes:H}).then(async F=>{l=F.repositories||l;let K=F.repository.defaultAllowedScopes||[];C.value=K.join(", "),A(K.length>0?`已保存「${F.repository.name}」默认允许范围（${K.length} 条）`:`已清空「${F.repository.name}」默认修改范围限制`),await t.onUserConfigUpdated()}).catch(F=>{A(`保存默认范围失败：${F.message}`)}).finally(()=>{I.disabled=!1,I.textContent="保存范围"})};I.onclick=h,C&&(C.onkeydown=H=>{H.key==="Enter"&&(H.preventDefault(),h())})}),n.querySelectorAll("[data-mgr-switch]").forEach(I=>{I.onclick=()=>{let B=I.dataset.mgrSwitch||"";B&&(I.disabled=!0,e.switchRepository(B).then(async C=>{A(`已切换仓库：${C.repository.name}`),g(),await t.onRepositoryChanged()}).catch(C=>{A(`切换失败：${C.message}`),I.disabled=!1}))}}),n.querySelectorAll("[data-mgr-remove]").forEach(I=>{I.onclick=()=>{let B=I.dataset.mgrRemove||"",C=I.dataset.mgrName||B;B&&(async()=>{if(await Fe(`确定将仓库「${C}」从 AgentBoard 看板列表中移除吗？（不会删除磁盘上的代码目录和历史数据库，后续可随时重新添加）`,"移除仓库登记","确认移除",!0))try{await e.removeRepository(B,!1),A(`已移除仓库登记：${C}`),await t.onRepositoryChanged(),await f(o)}catch(H){let F=H.message;if(F.includes("force=true"))try{if(!await Fe(`${F}

是否强制从看板列表移除？`,"强制移除仓库","强制移除",!0))return;await e.removeRepository(B,!0),A(`已强制移除仓库登记：${C}`),await t.onRepositoryChanged(),await f(o)}catch(K){A(`强制移除失败：${K.message}`)}else A(`移除失败：${F}`)}})()}});let k=n.querySelector("#mgrRepoPath");Vn(k,e,{title:"选择或新建仓库目录",mode:"directory",allowCreateFolder:!0});let D=n.querySelector("#mgrAddRepoForm");D.onsubmit=I=>{I.preventDefault();let B=n.querySelector("#mgrAddRepoSubmitBtn"),C=n.querySelector("#mgrRepoPath").value.trim(),h=n.querySelector("#mgrRepoName").value.trim(),H=n.querySelector("#mgrRepoBranch").value.trim(),F=n.querySelector("#mgrVcsKind")?.value||"Auto",K=n.querySelector("#mgrIsolationMode")?.value||"Auto",Y=n.querySelector("#mgrCreateDir").checked,x=n.querySelector("#mgrInitGit").checked||Y&&(F==="Auto"||F==="Git"),E=n.querySelector("#mgrInitCommit").checked;C&&(B.disabled=!0,B.textContent="处理中...",e.addOrCreateRepository({path:C,name:h||void 0,baseBranch:H||void 0,vcsKind:F,workspaceIsolationMode:K,createDirectory:Y,initializeGit:x,createInitialCommit:E,activate:!0}).then(async w=>{A(`已登记并切换到仓库：${w.repository.name}`),g(),await t.onRepositoryChanged()}).catch(w=>{A(`登记仓库失败：${w.message}`)}).finally(()=>{B.disabled=!1,B.textContent="+ 登记并切换"}))}}function T(){m();let P=p,L=o?.adapters||[],k=P?.defaultAdapter||"auto",D=P?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"",I=[`<option value="auto"${k==="auto"?" selected":""}>自动选择可用运行环境${D?`（当前生效：${a(D)}）`:""}</option>`,...L.map(x=>{let E=x.displayName||x.name;return`<option value="${a(x.name)}"${k===x.name?" selected":""}>${a(E)}（${x.isAvailable?"就绪":"未连"}）</option>`})].join(""),B=x=>[`<option value=""${!x||x==="auto"?" selected":""}>跟随默认执行环境${D?`（${a(D)}）`:""}</option>`,...L.map(E=>{let w=E.displayName||E.name;return`<option value="${a(E.name)}"${x.toLowerCase()===E.name.toLowerCase()?" selected":""}>${a(w)}（${E.isAvailable?"就绪":"未连"}）</option>`})].join(""),C=hn.map(x=>{let w=P?.modelTiers?.[x.key]?.adapterName||"";return`
        <div class="tier-config-card">
          <div class="tier-config-head">
            <div class="tier-config-title">
              <span class="ms-tier-tag ${x.badgeClass}">${a(x.label.toUpperCase())}</span>
              <strong>${a(x.label)} 档位</strong>
              <span class="text-muted" style="font-size:11px;">${a(x.shortDesc)}</span>
            </div>
            <button type="button" class="btn btn-xs" data-clear-tier="${x.key}" title="清空该档位自定义配置">重置</button>
          </div>
          <div class="field-row" style="margin-top:6px;">
            <label class="field" style="flex:1;">
              <span>实际运行环境（Harness）</span>
              <select id="ucTierAdapter_${x.key}">${B(w)}</select>
            </label>
            <div class="field" style="flex:1.45;">
              <span>实际模型</span>
              <div id="ucTierModelHost_${x.key}"></div>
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
    `;let h=n.querySelector("#ucDefaultAdapter"),H=ft(n.querySelector("#ucDefaultModelHost"),{transport:e,boardState:o,adapterName:h.value,value:P?.defaultModel||"",allowEmpty:!0,emptyLabel:"（留空 / 使用各环境默认模型）",includeTierOptions:!0,allowCustom:!0});c.push(H);let F={};for(let x of hn){let E=n.querySelector(`#ucTierAdapter_${x.key}`),w=n.querySelector(`#ucTierModelHost_${x.key}`),V=P?.modelTiers?.[x.key],$=E.value||h.value||"auto",q=ft(w,{transport:e,boardState:o,adapterName:$,value:V?.model||"",allowEmpty:!0,emptyLabel:`（留空 / 跟随 ${x.label} 环境默认）`,includeTierOptions:!1,allowCustom:!0});c.push(q),F[x.key]={adapterSelect:E,modelSelector:q},E.onchange=()=>{let u=E.value||h.value||"auto",y=u==="auto"?P?.effectiveDefaultAdapter||o?.config?.defaultAdapter||"":u,O=o?.modelsByAdapter?.[y]||[],U=q.getValue(),b=!U||O.some(M=>M.modelId.toLowerCase()===U.toLowerCase());q.setState({adapterName:u,value:b?U:O[0]?.modelId||""})};let d=n.querySelector(`[data-clear-tier="${x.key}"]`);d&&(d.onclick=()=>{E.value="",q.setState({adapterName:h.value||"auto",value:""})})}h.onchange=()=>{H.setState({adapterName:h.value});for(let x of hn){let E=F[x.key];E.adapterSelect.value||E.modelSelector.setState({adapterName:h.value||"auto"})}};let K=n.querySelector("#ucDefaultWorktreeRoot");Vn(K,e,{title:"选择默认 Worktree 根目录",mode:"directory",allowCreateFolder:!0});let Y=n.querySelector("#userConfigForm");Y.onsubmit=x=>{x.preventDefault();let E=n.querySelector("#ucSaveBtn"),w=h.value,V=H.getValue(),$=n.querySelector("#ucDefaultWorktreeRoot").value.trim(),q=n.querySelector("#ucServerHost").value.trim(),d=Number(n.querySelector("#ucServerPort").value)||18490,u=n.querySelector("#ucUpdateFeedUrl").value,y=n.querySelector("#ucNotifyHumanAction").checked,O={pro:{adapterName:F.pro.adapterSelect.value,model:F.pro.modelSelector.getValue()},flash:{adapterName:F.flash.adapterSelect.value,model:F.flash.modelSelector.getValue()},lite:{adapterName:F.lite.adapterSelect.value,model:F.lite.modelSelector.getValue()}};E.disabled=!0,e.updateUserConfig({defaultAdapter:w,defaultModel:V,modelTiers:O,defaultWorktreeRoot:$,serverHost:q,serverPort:d,updateFeedUrl:u.trim(),notifyOnHumanActionReady:y}).then(async U=>{p=U,o&&(o.userConfig=U);let b=U.syncedTaskCount??0,M=b>0?`（已同步更新 ${b} 个未开始工单）`:"";A(`逐用户配置与模型档位已保存${M}`),await t.onUserConfigUpdated(),T()}).catch(U=>{A(`保存失败：${U.message}`)}).finally(()=>{E.disabled=!1})}}return{open(P,L="repos"){i=L,Re("repoManagerModal"),f(P)},close:g}}function Vo(e){let t=null,n=!1,s,r=document.getElementById("systemAlertBar"),i=document.getElementById("repoPopover"),o=document.getElementById("followAgentPopover"),l=document.getElementById("queuePopover"),v=document.getElementById("resourcePopover"),p=document.getElementById("toolsMenuPopover"),c=document.getElementById("filterPopover"),m=document.getElementById("repoBadge"),g=document.getElementById("followAgentBtn"),f=document.querySelector(".view-switch"),R=document.getElementById("queuePillBtn"),W=document.getElementById("resourcePillBtn"),T=document.getElementById("toolsMenuBtn"),P=document.getElementById("moreFilterBtn"),L=document.getElementById("refreshBtn"),k=document.getElementById("createBtn"),D=document.querySelector(".filterbar"),I=document.getElementById("filterTimePreset"),B=document.getElementById("customTimeWrap"),C=document.getElementById("filterCustomFrom"),h=document.getElementById("filterCustomTo"),H=document.getElementById("filterTerminalOnly"),F=document.getElementById("filterTagSelect"),K=document.getElementById("filterIncludeChildTags"),Y=document.getElementById("filterSearch"),x=document.getElementById("filterCountBadge"),E=document.getElementById("clearFilterBtn"),w=document.getElementById("activeFilterCount"),V=document.getElementById("archiveBoxBtn"),$=()=>{L.innerHTML=`${fe("refresh",13)}<span>刷新</span>`,k.innerHTML=`${fe("plus",13)}<span>新建</span>`,p.querySelectorAll("[data-menu-icon]").forEach(M=>{let S=M.dataset.menuIcon;if(S){let _=M.textContent||"";M.innerHTML=`${fe(S,14)}<span>${a(_)}</span>`}});let b={system:"monitor",light:"sun",dark:"moon"};p.querySelectorAll("[data-theme-pref]").forEach(M=>{let S=M.dataset.themePref,_=M.textContent||"";M.innerHTML=`${fe(b[S],12)}<span>${a(_)}</span>`})},q=()=>{let b=Lo(),M=zs();p.querySelectorAll("[data-theme-pref]").forEach(S=>{S.classList.toggle("active",S.dataset.themePref===b)}),T.title=`外观主题（${Ks(b,M)}）、调度管理、仓库与维护`};$(),q(),Do(()=>{q(),e.onTimelineThemeChanged()}),p.querySelectorAll("[data-theme-pref]").forEach(b=>{b.onclick=()=>{let M=b.dataset.themePref,S=Ro(M);A(`已切换主题：${Ks(M,S)}`)}});let d=b=>{for(let M of[i,o,l,v,p,c])M!==b&&M.classList.add("hidden")},u=(b,M,S,_="auto")=>{let Z=b.classList.contains("hidden");if(d(b),!Z){b.classList.add("hidden");return}S&&S(),b.classList.remove("hidden"),Fo(b,M,_)};m.onclick=b=>{b.stopPropagation(),u(i,m,()=>{let M=e.getBoardState();M&&gs(i,M,e.repoSwitcherCallbacks)},"left")},g.onclick=b=>{b.stopPropagation(),u(o,g,()=>{e.onRenderFollowAgentPopover()},"right")},R.onclick=b=>{b.stopPropagation();let M=e.getBoardState();if(!Ze(M)){e.onOpenRepoManager(M,"repos");return}u(l,R,()=>{let S=e.getBoardState();S&&Gs(l,S,e.popoverCallbacks)},"right")},W.onclick=b=>{b.stopPropagation(),u(v,W,()=>{let M=e.getBoardState();M&&ms(v,M,e.popoverCallbacks)},"right")},T.onclick=b=>{b.stopPropagation(),u(p,T,void 0,"right")},P.onclick=b=>{b.stopPropagation(),u(c,P,void 0,"left")},window.addEventListener("resize",()=>d()),document.addEventListener("click",b=>{let M=b.target;!i.contains(M)&&!o.contains(M)&&!l.contains(M)&&!v.contains(M)&&!p.contains(M)&&!c.contains(M)&&d()});let{filterState:y}=e;I.onchange=()=>{y.timePreset=I.value,B.classList.toggle("hidden",y.timePreset!=="custom"),e.onRefreshAll(!1,!0)},C.onchange=()=>{y.customFrom=C.value,e.onRefreshAll(!1,!0)},h.onchange=()=>{y.customTo=h.value,e.onRefreshAll(!1,!0)},H.onchange=()=>{y.filterTerminalOnly=H.checked,e.onRefreshAll(!1,!0)},F.onchange=()=>{y.selectedTagId=F.value?Number(F.value):null,e.onRefreshAll(!1,!0)},K.onchange=()=>{y.includeChildTags=K.checked,e.onRefreshAll(!1,!0)},Y.oninput=()=>{y.search=Y.value,window.clearTimeout(s),s=window.setTimeout(()=>{e.onRefreshAll(!0,!0)},250)},E.onclick=()=>{y.timePreset="all",y.customFrom="",y.customTo="",y.filterTerminalOnly=!0,y.search="",y.selectedTagId=null,y.includeChildTags=!0,I.value="all",B.classList.add("hidden"),C.value="",h.value="",H.checked=!0,F.value="",K.checked=!0,Y.value="",e.onRefreshAll(!1,!0)};function O(b){if(e.isUpdateReconnecting()){r.classList.add("is-reconnecting"),r.classList.remove("hidden"),r.innerHTML=`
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
      `;let oe=r.querySelector("#alertOpenSystemModalBtn");oe&&(oe.onclick=()=>e.onOpenSystemModal());let pe=r.querySelector("#alertReconnectSystemBtn");pe&&(pe.onclick=()=>{e.onReconnectSystem()});return}r.classList.remove("is-reconnecting");let S=e.getBoardState();if(!S||!Ze(S)){r.classList.add("hidden"),r.innerHTML="";return}let{snapshot:_}=S,Z=[];!!(_.queuesPaused||S.mergeQueue?.queuesPaused||S.testQueue?.queuesPaused)&&!_.hibernateActive&&Z.push(`
        <button type="button" class="alert-chip alert-chip-warn" id="alertResumeQueuesBtn" title="点击立即恢复当前仓库的合并与测试队列">
          ${fe("pause",12)}<span>合并与测试队列已暂停（点击恢复）</span>
        </button>
      `),_.mergeLockTaskId&&Z.push(`
        <button type="button" class="alert-chip alert-chip-warn" data-alert-unlock-lock="${_.mergeLockTaskId}" title="点击查看或手动解除合并独占锁">
          ${fe("lock",12)}<span>合并独占中 #${_.mergeLockTaskId}（点击解锁）</span>
        </button>
      `);for(let oe of b)Z.push(`
        <button type="button" class="alert-chip" data-alert-schedule-task="${oe.lastTaskId||0}" title="${a(oe.overlapWarningMessage||"")}">
          ${fe("alert",12)}<span>定时「${a(oe.name)}」阻塞（跳 ${oe.skippedCount} 次）</span>
        </button>
      `);let j=_.staleSessionTaskIds||[];if(j.length>0&&Z.push(`
        <button type="button" class="alert-chip" data-alert-jump-task="${j[0]}" title="关联会话持续空闲，疑似等待人工确认">
          ${fe("alert",12)}<span>${j.length} 个会话空闲疑卡住（#${j.slice(0,3).join(", #")}${j.length>3?"…":""}）</span>
        </button>
      `),Z.length===0){r.classList.add("hidden"),r.innerHTML="";return}r.classList.remove("hidden"),r.innerHTML=`
      <div class="alert-strip-items">${Z.join("")}</div>
      ${b.length>0?'<button type="button" class="btn btn-xs" id="alertOpenScheduleBtn">管理定时任务</button>':""}
    `;let te=r.querySelector("#alertResumeQueuesBtn");te&&(te.onclick=()=>{e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,void 0,!1)}),r.querySelectorAll("[data-alert-unlock-lock]").forEach(oe=>{oe.onclick=()=>{let pe=Number(oe.dataset.alertUnlockLock);(async()=>await Fe(`确定手动解除工单 #${pe} 的合并独占锁，放行其他排队工单合入吗？`,"解除合并独占锁","确认解除")&&e.popoverCallbacks.onUpdateRuntime(void 0,void 0,void 0,void 0,!0))()}}),r.querySelectorAll("[data-alert-schedule-task]").forEach(oe=>{oe.onclick=()=>{let pe=Number(oe.dataset.alertScheduleTask);if(pe>0)e.onOpenDetail(pe);else{let z=e.getBoardState();z&&e.onOpenScheduleModal(z)}}}),r.querySelectorAll("[data-alert-jump-task]").forEach(oe=>{oe.onclick=()=>{e.onOpenDetail(Number(oe.dataset.alertJumpTask))}});let X=r.querySelector("#alertOpenScheduleBtn");X&&(X.onclick=()=>{let oe=e.getBoardState();oe&&e.onOpenScheduleModal(oe)})}function U(){let b=e.getBoardState();if(!b)return;let M=e.getActiveView(),S=b.repositories||[],_=document.getElementById("menuRepoMgrMeta");_&&(_.textContent=S.length>0?`${S.length} 仓库`:"未添加");let Z=document.getElementById("menuPerfPlanMeta");if(Z){let ge=b.performancePlan;ge?ge.enabled?ge.nextTrigger?Z.textContent=`下次 ${ge.nextTrigger.displayText}`:Z.textContent=(ge.presets||[]).length>0?`${ge.presets.length} 预设`:"":Z.textContent="已停用":Z.textContent=""}if(!Ze(b)){m.textContent=S.length>0?`选择仓库 (${S.length}) ▾`:"+ 添加 / 新建仓库 ▾",f.classList.remove("hidden"),D.classList.add("hidden"),document.getElementById("viewBoardBtn").classList.toggle("active",M==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",M==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",M==="workflows"),e.isUpdateReconnecting()||e.getSystemLifecycleMode()!=="normal"?O([]):r.classList.add("hidden"),document.getElementById("slotLiveDot").className="live-dot";let ge=(b.adapters||[]).filter(Le=>Le.isAvailable).length;document.getElementById("resourcePillText").textContent=`运行环境 ${ge}/${(b.adapters||[]).length}`,document.getElementById("queueLiveDot").className="live-dot",document.getElementById("queuePillText").textContent="无仓库",R.classList.remove("is-active","is-test-running","is-warn"),document.getElementById("pauseDispatchBtn").classList.add("hidden"),document.getElementById("createBtn").classList.add("hidden"),document.getElementById("menuScheduleMeta").textContent="",document.getElementById("toolsAlertBadge").classList.add("hidden"),V.textContent="已归档 (0)",V.classList.add("hidden"),e.onRenderHibernateControlsAndBanner(),v.classList.contains("hidden")||ms(v,b,e.popoverCallbacks),i.classList.contains("hidden")||gs(i,b,e.repoSwitcherCallbacks);return}f.classList.remove("hidden"),D.classList.toggle("hidden",M==="workflows"),document.getElementById("createBtn").classList.remove("hidden");let{snapshot:se,testQueue:j,mergeQueue:te}=b;m.textContent=`${se.repositoryName} · ${se.baseBranch} ▾`;let X=Math.max(1,se.totalLogicalProcessors??16),oe=se.testMaxCpuCores??0,pe=oe>0&&oe<X?`${oe}核`:"满核",z=document.getElementById("slotLiveDot");z.className=se.dispatchPaused?"live-dot is-warn":se.activeSlotCount>0?"live-dot is-run":"live-dot";let J=b.performancePlan?.currentMaxCpuPerformancePercent,ae=J!=null&&J<100?` · CPU ${J}%`:"";document.getElementById("resourcePillText").textContent=`槽位 ${se.activeSlotCount}/${se.maxConcurrency} · ${pe}${ae}`;let G=b.performancePlan?.recentEvents?.[0];n?G&&G.eventId!==t&&(t=G.eventId,G.triggerSource==="schedule"&&A(`性能计划已自动触发「${G.presetName}」：${G.summary}`)):(n=!0,t=G?.eventId||null);let ie=te?.active,ee=te?.queued?.length??0,ue=j?.running||[],re=j?.queued?.length??0,de=document.getElementById("queueLiveDot"),ke=document.getElementById("queuePillText");R.classList.remove("is-active","is-test-running","is-warn");let Se=!!(se.queuesPaused||te?.queuesPaused||j?.queuesPaused);if(ie){R.classList.add("is-active"),de.className="live-dot is-merge";let ge=ee+re;ke.textContent=`合入 #${ie.taskId} ${ie.stageLabel}${ge>0?` (+${ge})`:""}`}else if(ue.length>0){R.classList.add("is-test-running"),de.className="live-dot is-test";let ge=ue[0],Le=(ge.totalStepCount||0)>0?` ${Math.min(ge.currentStepIndex||(ge.completedStepCount||0)+1,ge.totalStepCount)}/${ge.totalStepCount}`:"",_e=ge.estimatedRemainingMs?` ~${Qe(ge.estimatedRemainingMs)}`:"",ot=Math.max(0,ue.length-1)+re+ee;ke.textContent=`测试 #${ge.taskId}${Le}${_e}${ot>0?` (+${ot})`:""}`}else if(Se&&!se.hibernateActive){R.classList.add("is-warn"),de.className="live-dot is-warn";let ge=ee+re;ke.textContent=ge>0?`队列已暂停 (${ge})`:"队列已暂停"}else ee>0||re>0?(R.classList.add("is-warn"),de.className="live-dot is-warn",ke.textContent=`队列等待 ${ee+re}`):(de.className="live-dot",ke.textContent="验证空闲");e.onRenderHibernateControlsAndBanner();let he=se.scheduledTasks||[],Be=he.filter(ge=>ge.hasOverlapWarning),Me=he.filter(ge=>ge.enabled).length;document.getElementById("menuScheduleMeta").textContent=Be.length>0?`⚠ ${Be.length} 告警`:Me>0?`${Me} 启用`:"";let Ae=document.getElementById("toolsAlertBadge");Be.length>0?(Ae.textContent=String(Be.length),Ae.classList.remove("hidden")):Ae.classList.add("hidden");let Ue=se.archivedTaskCount??0;V.textContent=`已归档 (${Ue})`,V.classList.toggle("hidden",M!=="board");let Ce=It(se.tags||[]),Ve=y.selectedTagId!==null?String(y.selectedTagId):"";F.innerHTML=['<option value="">全部标签</option>',...Ce.map(ge=>`<option value="${ge.tag.id}">${"　".repeat(ge.depth)}${a(ge.tag.name)}</option>`)].join(""),F.value=Ve;let $e=0;y.timePreset!=="all"&&$e++,y.filterTerminalOnly||$e++,y.includeChildTags||$e++,w.textContent=String($e),w.classList.toggle("hidden",$e===0);let Ee=$e>0||!!y.search.trim()||y.selectedTagId!==null;E.classList.toggle("hidden",!Ee);let N=Array.isArray(se.tasks)?se.tasks:[],ne=se.activeTotalTaskCount??N.filter(ge=>!ge.isArchived).length,ve=N.filter(ge=>!ge.isArchived).length;x.textContent=ve===ne?`活跃 ${ne} 条`:`显示 ${ve} / ${ne} 条`,document.getElementById("viewBoardBtn").classList.toggle("active",M==="board"),document.getElementById("viewTimelineBtn").classList.toggle("active",M==="timeline"),document.getElementById("viewWorkflowsBtn").classList.toggle("active",M==="workflows"),O(Be),e.onRenderBatchActionBar(),l.classList.contains("hidden")||Gs(l,b,e.popoverCallbacks),v.classList.contains("hidden")||ms(v,b,e.popoverCallbacks),i.classList.contains("hidden")||gs(i,b,e.repoSwitcherCallbacks)}return{closeAllPopovers:d,renderHeaderAndPopovers:U,renderSystemAlertBar:O,resetFilterInputs(){F.value="",Y.value=""},hideCustomTimeWrap(){I.value="all",B.classList.add("hidden")},focusSearch(){Y.focus(),Y.select()}}}function _o(e,t){let n=null,s=null,r=null,i=!1,o=document.getElementById("hibernateBanner"),l=document.getElementById("hibernateBtn"),v=document.getElementById("pauseDispatchBtn"),p=document.getElementById("hibernateReportBody"),c=document.getElementById("closeHibernateReportBtn");function m(){return s||n?.lastSuspendReport||null}function g(){let k=t.getBoardState(),D=Ze(k)?k.snapshot:null,I=!!D?.hibernateActive,B=D?.userPausedTaskCount??0,C=!!n?.hibernateActive,h=n?.userPausedTaskCount??0,H=I||C,F=Math.max(B,h),K=H?m():null,Y=H?n?.manualStopRequired!==void 0?n.manualStopRequired:K?.manualStopRequired||[]:[],x=H?n?.pendingMerges!==void 0?n.pendingMerges:K?.pendingMerges||[]:[],E=H&&K?K.errors||[]:[],w=n?n.activeMergeCount:D?.activeMergeTaskId?1:0,V=n?n.activeTestCount:k?.testQueue?.running?.length??0,$=n?n.runningTaskCount:(D?.tasks||[]).filter(u=>!u.isArchived&&u.executionMode!=="ExternalSession"&&(u.status==="Running"||u.status==="Planning")).length,q=[];Y.length>0&&q.push(`${Y.length} 个会话需人工停止`),(x.length>0||w>0)&&q.push(`${Math.max(x.length,w)} 个原子合并进行中`),V>0&&q.push(`${V} 个测试仍在运行`),H&&$>0&&q.push(`${$} 个运行中工单未挂起`);let d=H&&q.length===0&&(n?n.safeToShutdown:!0);return{activeRepo:D,isHibernated:H,userPausedCount:F,report:K,manualStops:Y,pendingMerges:x,errors:E,activeMerges:w,activeTests:V,runningTasks:$,unsafeReasons:q,safeToShutdown:d,hibernatedRepoCount:n?.hibernatedRepoCount??(I?1:0),totalRepoCount:n?.totalRepoCount??(k?.repositories?.length||(D?1:0))}}function f(){let k=g(),I=k.totalRepoCount>0||!!k.activeRepo||k.isHibernated||k.userPausedCount>0;if(l.classList.toggle("hidden",!I),l.disabled=r!==null,r==="suspend"?(l.innerHTML=`${fe("moon",12)}<span>休眠中…</span>`,l.className="btn btn-hibernate-active btn-sm"):r==="resume"?(l.innerHTML=`${fe("play",12)}<span>恢复中…</span>`,l.className="btn btn-hibernate-active btn-sm"):k.isHibernated||k.userPausedCount>0?(l.innerHTML=`${fe("play",12)}<span>恢复全部</span>`,l.className="btn btn-hibernate-active btn-sm",l.title=`一键恢复全部已休眠仓库与 ${k.userPausedCount} 个已挂起会话`):(l.innerHTML=`${fe("moon",12)}<span>休眠</span>`,l.className="btn btn-sm",l.title="一键休眠全部仓库与运行中 AI 会话（保留工作区，支持关机续跑）"),!k.activeRepo||k.activeRepo.hibernateActive?v.classList.add("hidden"):(v.classList.remove("hidden"),v.disabled=r!==null,v.innerHTML=k.activeRepo.dispatchPaused?`${fe("play",12)}<span>恢复派发</span>`:`${fe("pause",12)}<span>仅停派发</span>`,v.className=k.activeRepo.dispatchPaused?"btn btn-warn btn-sm":"btn btn-ghost btn-sm",v.title=k.activeRepo.dispatchPaused?"恢复当前仓库自动派发新任务":"仅暂停当前仓库自动派发新任务（不中断正在运行的会话）"),!(k.isHibernated||k.userPausedCount>0||k.manualStops.length>0||k.pendingMerges.length>0)){o.classList.add("hidden"),o.innerHTML="";return}let C=k.manualStops.length+k.pendingMerges.length+k.errors.length;o.classList.remove("hidden"),o.classList.toggle("is-unsafe",k.isHibernated&&!k.safeToShutdown);let h=k.totalRepoCount>1?`（${k.hibernatedRepoCount}/${k.totalRepoCount} 仓库已冻结）`:"",H=k.isHibernated?k.safeToShutdown?'<span class="hibernate-safe-pill is-safe">✓ 可安全关机（工作区与进度已完整保留）</span>':`<span class="hibernate-safe-pill is-unsafe">⚠ 暂不可关机：${a(k.unsafeReasons.join("；")||"请刷新确认")}</span>`:'<span class="hibernate-safe-pill is-safe">将按并发槽上限自动续跑</span>',F=k.isHibernated?`💤 全局休眠中${h}`:"💤 存在待续跑的休眠会话";o.innerHTML=`
      <div class="hibernate-banner-info">
        <span class="hibernate-banner-title">${a(F)}</span>
        <span>已挂起 <strong>${k.userPausedCount}</strong> 个会话</span>
        ${H}
      </div>
      <div class="hibernate-banner-actions">
        ${C>0?`<button type="button" id="hibernateBannerDetailBtn" class="btn btn-warn btn-xs">查看待处理清单 (${C})</button>`:k.report||n?'<button type="button" id="hibernateBannerDetailBtn" class="btn btn-xs">休眠详情</button>':""}
        <button type="button" id="hibernateBannerRefreshBtn" class="btn btn-ghost btn-xs" title="重新检测休眠与关机安全状态">刷新状态</button>
        <button type="button" id="hibernateBannerResumeBtn" class="btn btn-primary btn-xs" ${r!==null?"disabled":""}>▶ 一键恢复全部</button>
      </div>
    `;let K=o.querySelector("#hibernateBannerDetailBtn");K&&(K.onclick=()=>W());let Y=o.querySelector("#hibernateBannerRefreshBtn");Y&&(Y.onclick=()=>{T(!1)});let x=o.querySelector("#hibernateBannerResumeBtn");x&&(x.onclick=()=>{L()})}function R(){let k=g(),D=k.report,I=n,B=document.getElementById("hibernateReportSub");B&&(B.textContent=k.isHibernated?k.safeToShutdown?"全部仓库与运行中会话已安全挂起，工作区/分支/备份已完整保留，可安全关机":"存在需人工确认或正在排空的事项，处理完毕后再关机":"休眠状态总览与最近一次休眠报告");let C=`
      <div class="hibernate-report-section" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <span class="tag">冻结仓库：${I?`${I.hibernatedRepoCount}/${I.totalRepoCount}`:D?.pausedRepoCount??k.hibernatedRepoCount}</span>
          <span class="tag tag-paused">已挂起会话：${k.userPausedCount}</span>
          ${D?`<span class="tag">已中止测试：${D.cancelledTestRunCount}</span>`:""}
          ${D?`<span class="tag">已排空合并：${D.drainedMergeCount}</span>`:""}
        </div>
        <span class="hibernate-safe-pill ${k.safeToShutdown?"is-safe":"is-unsafe"}">
          ${k.safeToShutdown?"✓ 可安全关机":"⚠ 暂不可关机"}
        </span>
      </div>
    `,h=k.manualStops.length>0?`
        <div class="hibernate-report-section is-warn">
          <div style="font-weight:700;color:var(--warn);margin-bottom:6px;">⚠ 需人工手动停止的会话（${k.manualStops.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            以下运行环境不支持远程无归档中断推理。为避免误归档，AgentBoard 已切入休眠并锁定队列，请在对应客户端中手动停止生成后再关机：
          </div>
          ${k.manualStops.map($=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${$.taskId} ${a($.title)}</strong> <span class="tag">${a($.adapterName)}</span> <span class="tag">${a($.repoName)}</span></div>
                <div class="mono text-muted" style="font-size:11px;margin-top:3px;word-break:break-all;">会话 ID：${a($.sessionId)}</div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a($.reason)}</div>
              </div>
              <button type="button" class="btn btn-xs hib-copy-sid-btn" data-sid="${a($.sessionId)}">复制会话 ID</button>
            </div>
          `).join("")}
        </div>
      `:"",H=k.pendingMerges.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⛔ 仍在执行中的原子合并（${k.pendingMerges.length}）</div>
          <div class="text-muted" style="font-size:11.5px;margin-bottom:8px;">
            为防止破坏主分支或主目录完整性，未强行终止以下合并操作。请等待其完成后点击「重新检测状态」：
          </div>
          ${k.pendingMerges.map($=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div><strong>#${$.taskId} ${a($.title||"合并中工单")}</strong> <span class="tag">${a($.repoName)}</span></div>
                <div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a($.message)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      `:"",F=k.errors.length>0?`
        <div class="hibernate-report-section is-err">
          <div style="font-weight:700;color:var(--err);margin-bottom:6px;">⚠ 休眠过程异常（${k.errors.length}）</div>
          ${k.errors.map($=>`<div style="font-size:12px;margin-bottom:4px;">• ${a($)}</div>`).join("")}
        </div>
      `:"",K=D?.suspendedTasks||[],Y=K.length>0?`
        <div class="hibernate-report-section">
          <div style="font-weight:600;margin-bottom:6px;">已挂起工单明细（${K.length}）</div>
          ${K.map($=>`
            <div class="hibernate-report-item">
              <div style="min-width:0;flex:1;">
                <div>
                  <strong>#${$.taskId} ${a($.title)}</strong>
                  <span class="tag">${a($.adapterName)}</span>
                  <span class="tag">${a($.vcsKind)}</span>
                  ${$.manualStopRequired?'<span class="tag tag-warn">待人工停止</span>':$.sessionInterrupted?'<span class="tag tag-ok">已中断推理</span>':'<span class="tag tag-paused">已休眠</span>'}
                </div>
                ${$.note?`<div class="text-muted" style="font-size:11.5px;margin-top:2px;">${a($.note)}</div>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      `:"",x=!h&&!H&&!F&&!Y?'<div class="hibernate-report-section"><div class="text-muted" style="font-size:12px;">当前无待处理的异常或人工停止项。工作区、分支与备份已完整保留。</div></div>':"";p.innerHTML=`
      ${C}
      ${h}
      ${H}
      ${F}
      ${Y}
      ${x}
      <div class="action-bar" style="justify-content:flex-end;margin-top:12px;">
        <button type="button" id="hibModalRefreshBtn" class="btn btn-sm">刷新检测状态</button>
        ${k.isHibernated||k.userPausedCount>0?`<button type="button" id="hibModalResumeBtn" class="btn btn-primary btn-sm" ${r!==null?"disabled":""}>▶ 一键恢复全部</button>`:""}
        <button type="button" id="hibModalCloseBtn" class="btn btn-sm">关闭</button>
      </div>
    `,p.querySelectorAll(".hib-copy-sid-btn").forEach($=>{$.onclick=()=>{let q=$.dataset.sid||"";q&&Oe(q,"已复制会话 ID")}});let E=p.querySelector("#hibModalRefreshBtn");E&&(E.onclick=()=>{T(!1).then(()=>R())});let w=p.querySelector("#hibModalResumeBtn");w&&(w.onclick=()=>{xe("hibernateReportModal"),L()});let V=p.querySelector("#hibModalCloseBtn");V&&(V.onclick=()=>xe("hibernateReportModal"))}function W(){R(),Re("hibernateReportModal")}We({id:"hibernateReportModal",onClose:()=>xe("hibernateReportModal")}),c.onclick=()=>xe("hibernateReportModal");async function T(k=!0){if(i)return n;i=!0;try{let D=await e.getHibernateStatus({scope:"all"});if(n=D,s=D.hibernateActive?D.lastSuspendReport??null:null,f(),!k){let I=g();A(D.hibernateActive?I.safeToShutdown?`休眠状态已刷新：已挂起 ${D.userPausedTaskCount} 个会话，当前可安全关机`:`休眠状态已刷新：暂不可关机（${I.unsafeReasons.join("；")||"仍有待处理事项"}）`:"休眠状态已刷新：当前处于正常运行状态")}return D}catch(D){return k||A(`查询休眠状态失败：${D.message}`,{isError:!0}),null}finally{i=!1}}async function P(){if(!(r||!await Fe("将冻结全部仓库派发与队列、等待在途原子合并安全落盘、中止运行中托管测试并挂起所有运行中的托管 AI 会话（工作区、分支与备份完整保留，支持电脑关机后恢复续跑）。确定立即一键休眠吗？","💤 全局一键休眠","确认休眠全部",!1))){r="suspend",f();try{let D=await e.hibernateAll({scope:"all",reason:"用户点击顶栏一键休眠"});if(s=D,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]),(D.manualStopRequired?.length??0)>0||(D.pendingMerges?.length??0)>0||(D.errors?.length??0)>0||!D.safeToShutdown)A(`已休眠 ${D.suspendedTaskCount} 个会话，存在 ${(D.manualStopRequired?.length??0)+(D.pendingMerges?.length??0)} 项待处理提醒`,{isError:!1,durationMs:5e3}),W();else{let B=D.cancelledTestRunCount>0?`、中止 ${D.cancelledTestRunCount} 个测试`:"",C=D.drainedMergeCount>0?`、排空 ${D.drainedMergeCount} 个合并`:"";A(`💤 已全局休眠：挂起 ${D.suspendedTaskCount} 个会话${B}${C}，当前可安全关机`,{durationMs:5e3})}}catch(D){A(`全局休眠失败：${D.message}`,{isError:!0})}finally{r=null,f()}}}async function L(){if(!r){r="resume",f();try{let k=await e.resumeAll({scope:"all",reason:"用户点击顶栏一键恢复"});s=null,await Promise.all([T(!0),t.onRefreshAll(!1,!0)]);let D=[];k.resumedInPlaceCount>0&&D.push(`原地续跑 ${k.resumedInPlaceCount}`),k.resumedFreshSessionCount>0&&D.push(`新会话续跑 ${k.resumedFreshSessionCount}`),k.deferredByConcurrencyCount>0&&D.push(`并发延后 ${k.deferredByConcurrencyCount}`);let I=D.length>0?`（${D.join("、")}）`:"";k.errors?.length>0?A(`已恢复 ${k.resumedRepoCount} 个仓库${I}，但有 ${k.errors.length} 项错误：${k.errors[0]}`,{isError:!0,durationMs:6e3}):A(`▶ 已恢复 ${k.resumedRepoCount} 个仓库${I}`,{durationMs:4500})}catch(k){A(`恢复休眠失败：${k.message}`,{isError:!0})}finally{r=null,f()}}}return l.onclick=()=>{let k=g();k.isHibernated||k.userPausedCount>0?L():P()},v.onclick=()=>{let k=t.getBoardState();if(!Ze(k))return;let D=!k.snapshot.dispatchPaused;t.onToggleDispatchPaused(D).then(()=>{A(D?"已暂停自动派发新任务（不中断现有会话）":"已恢复自动派发")}).catch(I=>{A(`更新派发状态失败：${I.message}`)})},{renderControlsAndBanner:f,syncStatus:T,isTrackingActive:()=>!!n?.hibernateActive||(n?.userPausedTaskCount??0)>0}}var zo=null;function Ko(){zo===null&&(zo=window.setInterval(rn,1e3))}function rn(){let e=Date.now();document.querySelectorAll("[data-live-since]").forEach(t=>{let n=t.dataset.liveSince;if(!n)return;let s=new Date(n).getTime();if(!Number.isFinite(s))return;let r=Math.max(0,(e-s)/1e3),i=t.dataset.livePrefix||"",o=t.dataset.liveSuffix||"",l=Number(t.dataset.liveEstMs||0);if(l>0){let v=l/1e3,p=Math.max(0,v-r);r>v*1.5?(t.classList.add("is-overtime"),t.textContent=`${i}${Ke(r)} · 高于平时(~${Ke(v)})${o}`):p>=2?(t.classList.remove("is-overtime"),t.textContent=`${i}${Ke(r)} · 约剩 ${Ke(p)}${o}`):(t.classList.remove("is-overtime"),t.textContent=`${i}${Ke(r)} · 即将完成${o}`)}else t.textContent=`${i}${Ke(r)}${o}`}),document.querySelectorAll("[data-live-bar-since]").forEach(t=>{let n=t.dataset.liveBarSince,s=Number(t.dataset.liveBarEstMs||0),r=Number(t.dataset.liveBarBasePct||0),i=Number(t.dataset.liveBarSpanPct||0);if(!n||s<=0||i<=0)return;let o=new Date(n).getTime();if(!Number.isFinite(o))return;let l=Math.min(.95,Math.max(.08,(e-o)/s)),v=Math.min(97,Math.max(4,Math.round(r+i*l)));t.style.width=`${v}%`})}function Go(e){let t=document.getElementById("logViewerModal"),n=document.getElementById("logTabLiveBtn"),s=document.getElementById("logTabFilesBtn"),r=document.getElementById("logLivePanel"),i=document.getElementById("logFilesPanel"),o=document.getElementById("logLevelSelect"),l=document.getElementById("logTaskIdInput"),v=document.getElementById("logSearchInput"),p=document.getElementById("logAutoRefreshCb"),c=document.getElementById("logRefreshLiveBtn"),m=document.getElementById("logLiveMeta"),g=document.getElementById("logLiveList"),f=document.getElementById("logFileKindSelect"),R=document.getElementById("logFileSelect"),W=document.getElementById("logTailLinesSelect"),T=document.getElementById("logRefreshFileBtn"),P=document.getElementById("logCopyPathBtn"),L=document.getElementById("logFileMeta"),k=document.getElementById("logFileContent"),D=document.getElementById("closeLogViewerBtn"),I="live",B=null,C=[],h="",H=()=>{B!==null&&(window.clearInterval(B),B=null)},F=()=>{H(),!t.classList.contains("hidden")&&I==="live"&&p.checked&&(B=window.setInterval(()=>{x()},3e3))},K=d=>{I=d,n.classList.toggle("active",d==="live"),s.classList.toggle("active",d==="files"),r.classList.toggle("hidden",d!=="live"),i.classList.toggle("hidden",d!=="files"),F()},Y=d=>{if(d.length===0){g.innerHTML='<div class="text-muted" style="padding:18px;text-align:center;">当前筛选条件下暂无运行日志</div>';return}let u=[...d].reverse();g.innerHTML=u.map(y=>{let O=(y.level||"Information").toLowerCase(),U=O==="error"||O==="critical"?"log-lvl-err":O==="warning"?"log-lvl-warn":O==="debug"||O==="trace"?"log-lvl-dbg":"log-lvl-inf",b=(y.category||"").split(".").slice(-2).join(".");return`
        <div class="log-entry-row ${U}">
          <div class="log-entry-head">
            <span class="mono text-faint">${a(De(y.timestampUtc))}</span>
            <span class="log-lvl-pill">${a(y.level)}</span>
            <span class="mono text-muted" title="${a(y.category)}">${a(b)}</span>
            ${y.taskId?`<span class="tag tag-parent">#${y.taskId}</span>`:""}
          </div>
          <div class="log-entry-msg">${a(y.message)}</div>
          ${y.exception?`<details class="log-exc-details"><summary>异常堆栈</summary><pre class="log-exc-pre">${a(y.exception)}</pre></details>`:""}
        </div>
      `}).join("")},x=async()=>{try{let d=l.value.trim().replace(/^#/,""),u=d&&/^\d+$/.test(d)?Number(d):void 0,y=await e.queryLogs({level:o.value||void 0,search:v.value.trim()||void 0,taskId:u,limit:300});m.textContent=`共 ${y.count} 条 · 服务端日志目录：${y.logsDirectory}`,Y(y.entries||[])}catch(d){m.textContent=`读取日志失败：${d.message}`}},E=async(d,u)=>{try{let y=f.value||"all",O=await e.listLogFiles(y);if(C=O.files||[],C.length===0){R.innerHTML='<option value="">（暂无日志文件）</option>',L.textContent=`服务端目录：${O.logsDirectory} · 测试日志目录：${O.testLogsDirectory}`,k.textContent="暂无可查看的日志文件。";return}if(R.innerHTML=C.map(U=>{let b=(U.sizeBytes/1024).toFixed(1),M=U.kind==="test"?"[测试]":"[服务]",S=`${U.kind}::${U.fileName}`;return`<option value="${a(S)}">${a(M)} ${a(U.fileName)} (${b} KB)</option>`}).join(""),d&&u){let U=`${d}::${u}`,b=C.find(M=>`${M.kind}::${M.fileName}`.toLowerCase()===U.toLowerCase());b&&(R.value=`${b.kind}::${b.fileName}`)}await w()}catch(y){L.textContent=`加载日志文件列表失败：${y.message}`}},w=async()=>{let d=R.value;if(!d||!d.includes("::"))return;let[u,y]=d.split("::"),O=Number(W.value)||400;k.textContent="正在读取日志...";try{let U=await e.readLogFileTail(u==="test"?"test":"server",y,O);h=U.file.fullPath,L.textContent=`${U.file.fullPath} · 共 ${U.totalLines} 行${U.truncated?`（仅展示最后 ${O} 行）`:""}`,k.textContent=U.content||"（日志文件为空）",k.scrollTop=k.scrollHeight}catch(U){k.textContent=`读取日志文件失败：${U.message}`}},V=async d=>{l.value=d?String(d):"",Re("logViewerModal"),K("live"),await x()},$=async(d,u)=>{f.value=d,Re("logViewerModal"),K("files"),await E(d,u)},q=()=>{H(),xe("logViewerModal")};return We({id:"logViewerModal",onClose:q}),n.onclick=()=>{K("live"),x()},s.onclick=()=>{K("files"),E()},o.onchange=()=>{x()},c.onclick=()=>{x()},p.onchange=F,v.addEventListener("keydown",d=>{d.key==="Enter"&&x()}),l.addEventListener("keydown",d=>{d.key==="Enter"&&x()}),f.onchange=()=>{E()},R.onchange=()=>{w()},W.onchange=()=>{w()},T.onclick=()=>{w()},P.onclick=()=>{h?Oe(h,"已复制日志路径"):A("当前没有选中的日志文件")},D.onclick=q,{openLiveLogs:V,openLogFile:$,close:q}}function Jo(e,t,n){let s=document.getElementById("maintModal"),r=document.getElementById("maintModelAdapter"),i=document.getElementById("maintRefreshModelsBtn"),o=document.getElementById("maintOpenTierConfigBtn"),l=document.getElementById("maintModelList"),v=document.getElementById("maintModelForm"),p=document.getElementById("maintModelId"),c=document.getElementById("maintModelName"),m=document.getElementById("maintModelDesc"),g=document.getElementById("maintWorktreeList"),f=document.getElementById("scanWorktreesBtn"),R=document.getElementById("cleanAllWorktreesBtn"),W=document.getElementById("cleanDeleteBranches"),T=null,P=[],L=()=>{if(!T)return;let I=r.value||nt(T),B=T.adapters?.find(h=>h.name===I);if(i){let h=!!B?.capabilities?.supportsDynamicModelSync;i.classList.toggle("hidden",!h)}let C=T.modelsByAdapter?.[I]||[];l.innerHTML=C.length>0?C.map(h=>`
          <div class="tag-tree-row">
            <div class="tag-tree-info">
              <strong>${a(h.displayName)}</strong>
              <span class="tag mono">${a(h.modelId)}</span>
              <span class="tag">${a(h.source)}</span>
              ${h.description?`<span class="task-id">${a(h.description)}</span>`:""}
            </div>
            ${h.isCustom?`<button type="button" class="btn btn-danger btn-sm" data-del-model="${a(h.modelId)}">删除</button>`:'<span class="task-id">内置/配置</span>'}
          </div>
        `).join(""):'<div class="task-id">暂无模型项</div>',l.querySelectorAll("[data-del-model]").forEach(h=>{h.onclick=()=>{let H=h.dataset.delModel;(async()=>{try{await e.deleteModel(I,H),A(`已移除自定义模型 ${H}`),await t()}catch(F){A(`删除失败：${F.message}`)}})()}})},k=()=>{if(P.length===0){g.innerHTML='<div class="task-id" style="padding:6px;">未发现残留的已终结或无主 Worktree。</div>';return}g.innerHTML=P.map((I,B)=>`
      <div class="tag-tree-row">
        <div>
          <div class="mono" style="font-size:11px;">${a(I.worktreePath)}</div>
          <div class="task-id">${a(I.branchName||"(无分支)")} · ${a(I.reason)}</div>
        </div>
        <button type="button" class="btn btn-danger btn-sm" data-clean-idx="${B}">清理</button>
      </div>
    `).join(""),g.querySelectorAll("[data-clean-idx]").forEach(I=>{I.onclick=()=>{let B=P[Number(I.dataset.cleanIdx)];B&&(async()=>{try{let C=await e.cleanupOrphanWorktrees([B.worktreePath],W.checked);A(`已清理 ${C.cleaned} 个工作树`),await D()}catch(C){A(`清理失败：${C.message}`)}})()}})},D=async()=>{g.innerHTML='<div class="task-id" style="padding:6px;">正在扫描工作树目录...</div>';try{let I=await e.listOrphanWorktrees();P=Array.isArray(I)?I:[],k()}catch(I){g.innerHTML=`<div style="color:var(--err);padding:6px;">扫描失败：${a(I.message)}</div>`}};return We({id:"maintModal",onClose:()=>xe("maintModal")}),document.getElementById("closeMaintModalBtn").onclick=()=>xe("maintModal"),r.onchange=L,i&&(i.onclick=()=>{let I=r.value||nt(T);I&&(i.disabled=!0,i.textContent="刷新中...",(async()=>{try{let B=await e.refreshAdapterModels(I);A(`已刷新 ${I} 模型列表（${(B.models||[]).length} 个）`),await t()}catch(B){A(`刷新模型失败：${B.message}`)}finally{i.disabled=!1,i.textContent="刷新模型"}})())}),o&&n&&(o.onclick=()=>{xe("maintModal"),n()}),f.onclick=()=>{D()},R.onclick=()=>{(async()=>{try{let I=await e.cleanupOrphanWorktrees([],W.checked);A(`共清理 ${I.cleaned} 个残留工作树`),await D()}catch(I){A(`批量清理失败：${I.message}`)}})()},v.addEventListener("submit",I=>{I.preventDefault(),(async()=>{try{let B=r.value||nt(T);await e.saveModel(B,p.value.trim(),c.value.trim(),m.value.trim()),v.reset(),A("模型选项已保存"),await t()}catch(B){A(`保存失败：${B.message}`)}})()}),{open(I){T=I;let B=nt(I);r.innerHTML=(I.adapters||[]).map(C=>`<option value="${a(C.name)}" ${C.name===B?"selected":""}>${a(C.displayName||C.name)}</option>`).join(""),L(),Re("maintModal"),D()},refresh(I){T=I,s.classList.contains("hidden")||L()}}}var il=[{value:1,label:"周一"},{value:2,label:"周二"},{value:3,label:"周三"},{value:4,label:"周四"},{value:5,label:"周五"},{value:6,label:"周六"},{value:0,label:"周日"}],Nt=null,Sn=!1,qt=null,xn=!1;function rl(e){let t=Array.isArray(e)?e:[],n=[...new Set(t)].sort((o,l)=>o-l),s=n.join(",");if(s==="0,1,2,3,4,5,6")return"每天";if(s==="1,2,3,4,5")return"工作日 (周一至周五)";if(s==="0,6")return"周末 (周六、周日)";let r=[1,2,3,4,5,6,0],i={0:"周日",1:"周一",2:"周二",3:"周三",4:"周四",5:"周五",6:"周六"};return r.filter(o=>n.includes(o)).map(o=>i[o]).join("、")}function ll(e){let t=[];return e.dispatchPaused===!0?t.push('<span class="tag tag-warn">⏸ 停止派发</span>'):e.dispatchPaused===!1&&t.push('<span class="tag tag-ok">▶ 恢复派发</span>'),e.suspendActiveSessions===!0?t.push('<span class="tag tag-paused">💤 连带休眠会话</span>'):e.suspendActiveSessions===!1&&t.push('<span class="tag tag-ok">▶ 恢复休眠会话</span>'),e.maxCpuPerformancePercent!==null&&e.maxCpuPerformancePercent!==void 0&&t.push(`<span class="tag">CPU ${e.maxCpuPerformancePercent}%</span>`),e.testMaxCpuCores!==null&&e.testMaxCpuCores!==void 0&&t.push(`<span class="tag">测试 ${e.testMaxCpuCores===0?"满核":`${e.testMaxCpuCores} 核`}</span>`),e.maxConcurrency!==null&&e.maxConcurrency!==void 0&&t.push(`<span class="tag">AI 槽位 ${e.maxConcurrency}</span>`),e.maxConcurrentTestRuns!==null&&e.maxConcurrentTestRuns!==void 0&&t.push(`<span class="tag">测试并发 ${e.maxConcurrentTestRuns}</span>`),t.join("")}function pt(e,t){let n=document.getElementById("perfPlanModalBody"),s=document.getElementById("perfPlanHeaderSub");if(!n)return;let r=e.currentMaxCpuPerformancePercent!==null&&e.currentMaxCpuPerformancePercent!==void 0?`${e.currentMaxCpuPerformancePercent}%`:e.cpuControlSupported?"未知":"当前系统不支持",i=e.nextTrigger?`下次自动触发：${e.nextTrigger.displayText} → ${e.nextTrigger.presetName}`:e.enabled?"暂无已启用的定时规则":"性能计划总开关已暂停";s&&(s.textContent=`当前最大 CPU 性能：${r} · ${i}`);let o=Array.isArray(e?.presets)?e.presets:[],l=Array.isArray(e?.rules)?e.rules:[],v=Array.isArray(e?.recentEvents)?e.recentEvents:[],p=Nt&&o.find(x=>x.id===Nt)||null,c=qt&&l.find(x=>x.id===qt)||null,m=o.length>0?o.map(x=>{let E=e.activePresetId===x.id;return`
          <div class="maint-row" style="align-items:flex-start;padding:10px;border:1px solid ${E?"var(--accent)":"var(--border-subtle)"};border-radius:8px;margin-bottom:8px;background:var(--surface-2);">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                <strong style="font-size:13px;">${a(x.name)}</strong>
                ${E?'<span class="tag tag-ok">当前生效</span>':""}
              </div>
              ${x.description?`<div class="text-muted" style="font-size:12px;margin-bottom:6px;">${a(x.description)}</div>`:""}
              <div class="card-meta">${ll(x)}</div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-primary btn-xs perf-apply-preset-btn" data-preset-id="${a(x.id)}">▶ 立即应用</button>
              <button type="button" class="btn btn-xs perf-edit-preset-btn" data-preset-id="${a(x.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-preset-btn" data-preset-id="${a(x.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未创建性能预设。可点击右上角「载入推荐作息模板」快速体验，或点击「+ 新增预设」。</div>',g=new Map(o.map(x=>[x.id,x])),f=l.length>0?l.map(x=>{let E=g.get(x.presetId),w=x.timeOfDay==="00:00"?"00:00 (午夜/24:00)":x.timeOfDay;return`
          <div class="maint-row" style="align-items:center;padding:8px 10px;border:1px solid var(--border-subtle);border-radius:8px;margin-bottom:6px;opacity:${x.enabled?"1":"0.6"};">
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span class="mono" style="font-weight:700;font-size:13px;color:var(--accent);">${a(w)}</span>
                <span class="tag">${a(rl(x.daysOfWeek))}</span>
                <strong style="font-size:12px;">→ ${a(E?E.name:x.presetId)}</strong>
                ${x.notifyOnTrigger?'<span class="tag" title="自动触发时弹出系统通知">🔔 系统通知</span>':""}
              </div>
              <div class="text-muted" style="font-size:11px;margin-top:3px;">
                ${a(x.name||"")}${x.lastTriggeredAtUtc?` · 上次触发：${De(x.lastTriggeredAtUtc)}`:""}
              </div>
            </div>
            <div class="action-bar" style="flex-shrink:0;gap:4px;">
              <button type="button" class="btn btn-xs perf-toggle-rule-btn" data-rule-id="${a(x.id)}" data-next-enabled="${x.enabled?"0":"1"}">${x.enabled?"停用":"启用"}</button>
              <button type="button" class="btn btn-xs perf-edit-rule-btn" data-rule-id="${a(x.id)}">编辑</button>
              <button type="button" class="btn btn-danger btn-xs perf-del-rule-btn" data-rule-id="${a(x.id)}">删除</button>
            </div>
          </div>
        `}).join(""):'<div class="empty-col" style="padding:14px;">尚未配置定时计划规则。</div>',R=v.length>0?v.slice(0,10).map(x=>`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-subtle);font-size:12px;">
          <div style="min-width:0;">
            <span class="tag ${x.triggerSource==="schedule"?"tag-branch":""}">${x.triggerSource==="schedule"?"定时触发":"手动应用"}</span>
            <strong>${a(x.presetName)}</strong>
            <span class="text-muted"> · ${a(x.summary)}</span>
            ${x.errorMessage?`<div style="color:var(--err);font-size:11px;margin-top:2px;">⚠ ${a(x.errorMessage)}</div>`:""}
          </div>
          <span class="text-muted mono" style="flex-shrink:0;font-size:11px;">${De(x.triggeredAtUtc)}</span>
        </div>
      `).join(""):'<div class="text-muted" style="font-size:12px;padding:6px 0;">暂无执行记录。</div>',W=p?.dispatchPaused===!0?"pause":p?.dispatchPaused===!1?"resume":"keep",T=p?.suspendActiveSessions===!0?"suspend":p?.suspendActiveSessions===!1?"resume":"keep",P=Sn?`
    <form id="perfPresetForm" style="margin-top:10px;padding:12px;border:1px solid var(--accent);border-radius:8px;background:var(--surface-2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong>${p?`编辑预设：${a(p.name)}`:"新增性能预设"}</strong>
        <button type="button" id="perfCancelPresetFormBtn" class="btn btn-ghost btn-xs">取消</button>
      </div>
      <div class="field-row">
        <label class="field">
          <span>预设名称 *</span>
          <input id="perfPresetName" type="text" value="${a(p?.name||"")}" placeholder="如：夜间静音 75% / 白天满负荷" required />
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
            <option value="keep" ${T==="keep"?"selected":""}>保持不变（不操作现有会话）</option>
            <option value="suspend" ${T==="suspend"?"selected":""}>💤 连带休眠全部运行中会话</option>
            <option value="resume" ${T==="resume"?"selected":""}>▶ 自动恢复休眠中的会话</option>
          </select>
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>最大 CPU 性能 %（5~100，留空=不变）</span>
          <input id="perfPresetCpu" type="number" min="5" max="100" value="${p?.maxCpuPerformancePercent??""}" placeholder="如 75 或 100" />
        </label>
        <label class="field">
          <span>测试 CPU 核心数（0=满核，留空=不变）</span>
          <input id="perfPresetCores" type="number" min="0" max="63" value="${p?.testMaxCpuCores??""}" placeholder="如 8 或 12" />
        </label>
      </div>
      <div class="field-row">
        <label class="field">
          <span>AI 会话并发槽（1~32，可选）</span>
          <input id="perfPresetConc" type="number" min="1" max="32" value="${p?.maxConcurrency??""}" placeholder="留空保持不变" />
        </label>
        <label class="field">
          <span>测试并发数（1~16，可选）</span>
          <input id="perfPresetTestConc" type="number" min="1" max="16" value="${p?.maxConcurrentTestRuns??""}" placeholder="留空保持不变" />
        </label>
      </div>
      <label class="field">
        <span>说明备注（可选）</span>
        <input id="perfPresetDesc" type="text" value="${a(p?.description||"")}" placeholder="简述适用场景" />
      </label>
      <div class="action-bar" style="justify-content:flex-end;margin-top:8px;">
        <button type="submit" class="btn btn-primary btn-sm">保存预设</button>
      </div>
    </form>
  `:"",L=c?.daysOfWeek||[1,2,3,4,5],k=xn?`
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
            ${o.map(x=>`<option value="${a(x.id)}" ${c?.presetId===x.id?"selected":""}>${a(x.name)}</option>`).join("")}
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
          ${il.map(x=>`
            <label class="checkbox-inline">
              <input type="checkbox" class="perf-rule-day-cb" value="${x.value}" ${L.includes(x.value)?"checked":""} />
              <span>${x.label}</span>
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
      ${f}
      ${k}
    </div>

    <div class="section">
      <div class="section-head">
        <h3>最近执行记录</h3>
      </div>
      ${R}
    </div>
  `;let D=n.querySelector("#perfPlanGlobalEnabled");D&&(D.onchange=()=>{t.onSetEnabled(D.checked).then(x=>{t.onShowToast(x.enabled?"已启用自动性能计划":"已暂停自动性能计划"),pt(x,t)}).catch(x=>t.onShowToast(`切换失败：${x.message}`))});let I=n.querySelector("#perfApplyTemplateBtn");I&&(I.onclick=async()=>{try{let x=o.length>0||l.length>0,E=!1;if(x){if(!await t.onConfirm("载入推荐作息模板","将补充（不删除已有项）以下典型规则：工作日 20:00 暂停派发、每天 00:00 恢复派发并设 CPU 75% / 测试 8 核、工作日 09:00 满负荷 CPU 100% / 测试 12 核、周末 09:00 暂停派发。是否继续？","载入模板",!1))return;E=!1}let w=await t.onApplyTemplate(E);t.onShowToast("已载入推荐作息预设与定时规则，可按需微调"),pt(w,t)}catch(x){t.onShowToast(`载入模板失败：${x.message}`)}});let B=n.querySelector("#perfAddPresetBtn");B&&(B.onclick=()=>{Nt=null,Sn=!0,pt(e,t)});let C=n.querySelector("#perfCancelPresetFormBtn");C&&(C.onclick=()=>{Nt=null,Sn=!1,pt(e,t)});let h=n.querySelector("#perfPresetForm");h&&(h.onsubmit=async x=>{x.preventDefault();let E=(n.querySelector("#perfPresetName")?.value||"").trim(),w=(n.querySelector("#perfPresetDesc")?.value||"").trim(),V=n.querySelector("#perfPresetDispatch")?.value||"keep",$=n.querySelector("#perfPresetSessions")?.value||"keep",q=(n.querySelector("#perfPresetCpu")?.value||"").trim(),d=(n.querySelector("#perfPresetCores")?.value||"").trim(),u=(n.querySelector("#perfPresetConc")?.value||"").trim(),y=(n.querySelector("#perfPresetTestConc")?.value||"").trim(),O={id:Nt||"",name:E,description:w,dispatchPaused:V==="pause"?!0:V==="resume"?!1:null,suspendActiveSessions:$==="suspend"?!0:$==="resume"?!1:null,maxCpuPerformancePercent:q!==""?Number(q):null,testMaxCpuCores:d!==""?Number(d):null,maxConcurrency:u!==""?Number(u):null,maxConcurrentTestRuns:y!==""?Number(y):null};try{let U=await t.onSavePreset(O);Nt=null,Sn=!1,t.onShowToast(`已保存性能预设「${E}」`),pt(U,t)}catch(U){t.onShowToast(`保存预设失败：${U.message}`)}}),n.querySelectorAll(".perf-apply-preset-btn").forEach(x=>{x.onclick=async()=>{let E=x.dataset.presetId||"";x.disabled=!0;try{let w=await t.onApplyPreset(E,!1);t.onShowToast(w.record.succeeded?`已应用预设「${w.record.presetName}」：${w.record.summary}`:`预设「${w.record.presetName}」部分失败：${w.record.errorMessage||w.record.summary}`),pt(w.snapshot,t)}catch(w){t.onShowToast(`应用预设失败：${w.message}`)}finally{x.disabled=!1}}}),n.querySelectorAll(".perf-edit-preset-btn").forEach(x=>{x.onclick=()=>{Nt=x.dataset.presetId||null,Sn=!0,pt(e,t)}}),n.querySelectorAll(".perf-del-preset-btn").forEach(x=>{x.onclick=async()=>{try{let E=x.dataset.presetId||"",w=o.find(q=>q.id===E);if(!await t.onConfirm("删除性能预设",`确定要删除预设「${w?.name||E}」吗？`,"删除",!0))return;let $=await t.onDeletePreset(E);Nt===E&&(Nt=null,Sn=!1),t.onShowToast("已删除性能预设"),pt($,t)}catch(E){t.onShowToast(`删除失败：${E.message}`)}}});let H=n.querySelector("#perfAddRuleBtn");H&&(H.onclick=()=>{qt=null,xn=!0,pt(e,t)});let F=n.querySelector("#perfCancelRuleFormBtn");F&&(F.onclick=()=>{qt=null,xn=!1,pt(e,t)});let K=x=>{n.querySelectorAll(".perf-rule-day-cb").forEach(E=>{E.checked=x.includes(Number(E.value))})};n.querySelector("#perfDaysDailyBtn")?.addEventListener("click",()=>K([0,1,2,3,4,5,6])),n.querySelector("#perfDaysWorkdayBtn")?.addEventListener("click",()=>K([1,2,3,4,5])),n.querySelector("#perfDaysWeekendBtn")?.addEventListener("click",()=>K([0,6]));let Y=n.querySelector("#perfRuleForm");Y&&(Y.onsubmit=async x=>{x.preventDefault();let E=(n.querySelector("#perfRuleTime")?.value||"").trim(),w=n.querySelector("#perfRulePreset")?.value||"",V=(n.querySelector("#perfRuleName")?.value||"").trim(),$=n.querySelector("#perfRuleNotify")?.checked??!0,q=Array.from(n.querySelectorAll(".perf-rule-day-cb")).filter(d=>d.checked).map(d=>Number(d.value));try{let d=await t.onSaveRule({id:qt||"",name:V,enabled:c?.enabled??!0,presetId:w,daysOfWeek:q,timeOfDay:E,notifyOnTrigger:$});qt=null,xn=!1,t.onShowToast("已保存定时计划规则"),pt(d,t)}catch(d){t.onShowToast(`保存规则失败：${d.message}`)}}),n.querySelectorAll(".perf-toggle-rule-btn").forEach(x=>{x.onclick=async()=>{let E=x.dataset.ruleId||"",w=x.dataset.nextEnabled==="1";try{let V=await t.onToggleRule(E,w);t.onShowToast(w?"已启用定时规则":"已停用定时规则"),pt(V,t)}catch(V){t.onShowToast(`操作失败：${V.message}`)}}}),n.querySelectorAll(".perf-edit-rule-btn").forEach(x=>{x.onclick=()=>{qt=x.dataset.ruleId||null,xn=!0,pt(e,t)}}),n.querySelectorAll(".perf-del-rule-btn").forEach(x=>{x.onclick=async()=>{let E=x.dataset.ruleId||"";if(await t.onConfirm("删除定时规则","确定要删除这条定时性能计划规则吗？","删除",!0))try{let V=await t.onDeleteRule(E);qt===E&&(qt=null,xn=!1),t.onShowToast("已删除定时规则"),pt(V,t)}catch(V){t.onShowToast(`删除失败：${V.message}`)}}})}function Qo(e,t,n,s){let r=document.getElementById("scheduleModal"),i=document.getElementById("scheduleList"),o=document.getElementById("scheduleForm"),l=document.getElementById("scheduleFormTitle"),v=document.getElementById("schName"),p=document.getElementById("schKind"),c=document.getElementById("schIntervalWrap"),m=document.getElementById("schCronWrap"),g=document.getElementById("schIntervalMinutes"),f=document.getElementById("schCronExpr"),R=document.getElementById("schCronPreset"),W=document.getElementById("schPrecheckCommand"),T=document.getElementById("schPrecheckTimeout"),P=document.getElementById("schTitleTemplate"),L=document.getElementById("schDesc"),k=document.getElementById("schPriority"),D=document.getElementById("schMode"),I=document.getElementById("schWorkflowWrap"),B=document.getElementById("schWorkflowId"),C=document.getElementById("schWorkflowMeta"),h=document.getElementById("schWorkflowInputsHost"),H=document.getElementById("schAutoMerge"),F=document.getElementById("schTierShortcutHost"),K=document.getElementById("schAdapter"),Y=document.getElementById("schModelSelectorHost"),x=document.getElementById("schPreset"),E=document.getElementById("schTagPicker"),w=document.getElementById("schEnabled"),V=document.getElementById("schPublish"),$=null,q=null,d=new Set,u=null,y=[],O=[],U={},b=0,M=()=>{let J=p.value==="Cron";c.classList.toggle("hidden",J),m.classList.toggle("hidden",!J)},S=async(J,ae=!0)=>{try{let G=D.value==="Workflow";if(I.classList.toggle("hidden",!G),!G){C.textContent="",h.classList.add("hidden"),h.innerHTML="";return}let ie=++b;U=ae?{...U,...ht(h)}:{};let ee=J!==void 0?J||"":B.value;ee&&!Array.from(B.options).some(re=>re.value===ee)&&(B.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(ee)}">${a(ee)}</option>`,B.value=ee);try{y=await Lt(e,$?.activeRepositoryId)}catch{y=[]}if(ie!==b)return;B.innerHTML=Ct(y,ee),B.value=ee;let ue=y.find(re=>re.canonicalRef===ee);if(C.textContent=ue?[ue.description,ue.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!ee){O=[],h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{O=await At(e,ee)}catch{O=[]}if(ie!==b)return;h.innerHTML=_t(O,U,!1,"sch")}catch{}},_=()=>{Kt(F,$,{adapterName:K.value,model:u?.getValue()||""},{onSelectTier:(J,ae)=>{if(K.value==="auto")Z("auto",J);else if(ae.isConfigured){let G=($?.adapters||[]).find(ie=>ie.name.toLowerCase()===ae.adapterName.toLowerCase());G&&(K.value=G.name),Z(K.value,ae.model)}else Z(K.value,J),A(`${J.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定实际 Harness 与模型`);_()},onOpenTierConfig:s})},Z=(J,ae)=>{if(!$)return;let G=J==="auto",ie=G?nt($):J,ee=$.modelsByAdapter?.[ie]||[],ue=ae??(G?"flash":$.config.defaultModel||ee[0]?.modelId||"pro");u?u.setState({boardState:$,adapterName:J,value:ue,includeTierOptions:G}):u=ft(Y,{transport:e,boardState:$,adapterName:J,value:ue,allowEmpty:!1,includeTierOptions:G,allowCustom:!0,onChange:()=>_()}),_()},se=(J,ae,G)=>{if(!$)return;let ie=nt($),ee=$.adapters||[],ue=[`<option value="auto">自动（跟随用户档位 / 默认环境：${a(ie)}）</option>`,...ee.map(Se=>`<option value="${a(Se.name)}">${a(Se.displayName||Se.name)} (${Se.isAvailable?"就绪":"未连"})</option>`)];J&&J!=="auto"&&!ee.some(Se=>Se.name===J)&&ue.push(`<option value="${a(J)}">${a(J)}</option>`),K.innerHTML=ue.join("");let re=J||ie;K.value=re,Z(re,ae);let de=[...new Set(["default",...$.config?.verifyPresets||[],"skip"])];x.innerHTML=de.map(Se=>`<option value="${a(Se)}">${Se==="default"?"默认验证":Se==="skip"?"跳过验证":a(Se)}</option>`).join(""),x.value=G||"default";let ke=It($.snapshot?.tags||[]);if(ke.length===0){E.innerHTML='<div class="empty-col">暂无标签</div>';return}E.innerHTML=ke.map(({tag:Se,depth:he})=>`
      <label class="picker-row" style="padding-left:${he*14+4}px;">
        <input type="checkbox" data-sch-tag="${Se.id}" ${d.has(Se.id)?"checked":""} />
        <span class="color-dot" style="background:${a(Se.color)};"></span>
        <span class="picker-text">${a(Se.name)}</span>
      </label>
    `).join(""),E.querySelectorAll("[data-sch-tag]").forEach(Se=>{Se.onchange=()=>{let he=Number(Se.dataset.schTag);Se.checked?d.add(he):d.delete(he)}})},j=()=>{q=null,d=new Set,l.textContent="新建定时任务",o.reset(),p.value="Interval",g.value="60",f.value="0 9 * * *",R.value="",W.value="",T.value="0",k.value="50",D.value="AutoImplement",B.innerHTML='<option value="">— 请选择工作流模板 —</option>',B.value="",O=[],U={},H.value=$?.config.autoMergeByDefault===!1?"false":"true",w.checked=!0,V.checked=!0,M(),S("",!1),se()},te=J=>{if(q=J.id,d=new Set(J.tagIds||[]),l.textContent=`编辑定时任务 #${J.id}：${J.name}`,v.value=J.name,p.value=J.scheduleKind,g.value=String(J.intervalMinutes||60),f.value=J.cronExpression||"0 9 * * *",R.value="",W.value=J.precheckCommand||"",T.value=String(typeof J.precheckTimeoutSeconds=="number"&&J.precheckTimeoutSeconds>=0?J.precheckTimeoutSeconds:0),P.value=J.taskTitleTemplate,L.value=J.taskDescription||"",k.value=String(J.priority),!Array.from(D.options).some(G=>G.value===J.executionMode)&&J.executionMode){let G=document.createElement("option");G.value=J.executionMode,G.textContent=J.executionMode,G.hidden=!0,D.appendChild(G)}D.value=J.executionMode||"AutoImplement";let ae=J.workflowId||"";B.innerHTML=ae?`<option value="">— 请选择工作流模板 —</option><option value="${a(ae)}">${a(ae)}</option>`:'<option value="">— 请选择工作流模板 —</option>',B.value=ae,H.value=J.autoMerge?"true":"false",w.checked=J.enabled,V.checked=J.publishImmediately,U=J.workflowInputs?{...J.workflowInputs}:{},M(),S(ae,!0),se(J.adapterName,J.model,J.verifyPreset)},X=J=>{if(J.scheduleKind==="Cron")return`Cron: ${J.cronExpression||"-"}`;let ae=J.intervalMinutes;return ae%1440===0?`每 ${ae/1440} 天`:ae%60===0?`每 ${ae/60} 小时`:`每 ${ae} 分钟`},oe=J=>{let ae=!!(J.precheckCommand&&J.precheckCommand.trim()),G=J.lastPrecheckOutcome&&J.lastPrecheckOutcome!=="None";if(!ae&&!G&&(J.healthySkipCount||0)<=0)return"";let ie=An(J.lastPrecheckOutcome),ee=J.precheckTimeoutSeconds>0?`${J.precheckTimeoutSeconds}s`:"不限时",ue=J.lastPrecheckAtUtc?`<span class="text-muted">最近检查：${a(De(J.lastPrecheckAtUtc))}</span>`:"",re=ae?`<div class="schedule-precheck-cmd" title="${a(J.precheckCommand)}">命令 (${ee})：${a(J.precheckCommand)}</div>`:"",de=J.lastPrecheckSummary?`<div class="schedule-precheck-summary" title="${a(J.lastPrecheckSummary)}">${a(J.lastPrecheckSummary)}</div>`:"";return`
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
    `},pe=()=>{if(!$)return;let J=$.snapshot?.scheduledTasks||[];if(J.length===0){i.innerHTML='<div class="empty-col" style="padding:14px;">暂无定时任务。可在右侧创建定时巡检、每日构建检查等自动建单规则。</div>';return}i.innerHTML=J.map(G=>{let ie=G.lastTaskStatus?st[G.lastTaskStatus]||G.lastTaskStatus:"已移除",ee=!!(G.lastTaskId&&G.lastTaskStatus&&!["Done","Cancelled"].includes(G.lastTaskStatus)),ue=!!(G.precheckCommand&&G.precheckCommand.trim()),re=An(G.lastPrecheckOutcome),de=G.lastTaskId?`<button type="button" class="link-chip" data-jump-sch-task="${G.lastTaskId}">上次工单 #${G.lastTaskId} [${a(ie)}]</button>`:'<span class="task-id">尚未触发建单</span>',ke=oe(G),Se=G.hasOverlapWarning?`
          <div class="banner banner-err" style="margin-top:6px;">
            <div><strong>⚠ 上次工单未完成，已拦截创建</strong></div>
            <div style="margin-top:3px;">${a(G.overlapWarningMessage||"检测到上次工单未完成，已跳过本次触发。")}</div>
            <div class="action-bar" style="margin-top:6px;">
              ${G.lastTaskId?`<button type="button" class="btn btn-sm" data-jump-sch-task="${G.lastTaskId}">查看阻塞工单 #${G.lastTaskId}</button>`:""}
              <button type="button" class="btn btn-sm" data-clear-sch-warn="${G.id}">消除警告</button>
            </div>
          </div>
        `:"",he=ue||G.lastPrecheckOutcome&&G.lastPrecheckOutcome!=="None"?`<span class="tag ${re.tagClass}">${a(re.label)}</span>`:"",Be=ue||(G.healthySkipCount||0)>0?` · 健康跳过 ${G.healthySkipCount||0} 次`:"";return`
        <div class="schedule-card ${G.hasOverlapWarning||G.lastPrecheckOutcome==="Failed"?"schedule-card-warn":""}">
          <div class="card-top">
            <div>
              <strong>${a(G.name)}</strong>
              <span class="tag ${G.enabled?"tag-hash":""}">${G.enabled?"运行中":"已停用"}</span>
              <span class="tag tag-schedule">${a(X(G))}</span>
              ${G.executionMode==="Workflow"||G.workflowId?`<span class="tag tag-wf">WF:${a(yt(G.workflowId)||"Workflow")}</span>`:""}
              ${he}
              ${!ue&&ee?'<span class="tag tag-warn">上个工单进行中</span>':""}
            </div>
            <span class="task-id">#${G.id} · 建单 ${G.triggerCount} 次${Be}</span>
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
          ${Se}
        </div>
      `}).join("");let ae=new Map(J.map(G=>[G.id,G]));i.querySelectorAll("[data-jump-sch-task]").forEach(G=>{G.onclick=()=>{xe("scheduleModal"),n(Number(G.dataset.jumpSchTask))}}),i.querySelectorAll("[data-toggle-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.toggleSch),ee=G.dataset.nextEnabled==="true";(async()=>{try{await e.toggleSchedule(ie,ee),A(ee?"定时任务已启用":"定时任务已停用"),await t()}catch(ue){A(`切换失败：${ue.message}`)}})()}}),i.querySelectorAll("[data-trigger-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.triggerSch),ee=G.textContent||"立即触发";G.disabled=!0,G.textContent="执行中…",(async()=>{try{let ue=await e.triggerScheduleNow(ie);A(ue.message||(ue.created?"已触发创建工单":"检查完成")),await t()}catch(ue){A(`触发失败：${ue.message}`)}finally{G.disabled=!1,G.textContent=ee}})()}}),i.querySelectorAll("[data-clear-sch-warn]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.clearSchWarn);(async()=>{try{await e.clearScheduleWarning(ie),A("警告标识已消除"),await t()}catch(ee){A(`消除失败：${ee.message}`)}})()}}),i.querySelectorAll("[data-edit-sch]").forEach(G=>{G.onclick=()=>{let ie=ae.get(Number(G.dataset.editSch));ie&&te(ie)}}),i.querySelectorAll("[data-del-sch]").forEach(G=>{G.onclick=()=>{let ie=Number(G.dataset.delSch);(async()=>{try{await e.deleteSchedule(ie),A("定时任务已删除"),q===ie&&j(),await t()}catch(ee){A(`删除失败：${ee.message}`)}})()}})};p.onchange=M,D.onchange=()=>{S(void 0,!0)},B.onchange=()=>{U={},S(B.value,!1)},K.onchange=()=>{let J=K.value,ae=u?.getValue()||"",G=J==="auto"?nt($):J,ie=$?.modelsByAdapter?.[G]||[],ee=J==="auto"||ie.some(ue=>ue.modelId.toLowerCase()===ae.toLowerCase());Z(J,ee?ae:ie[0]?.modelId||ae)},R.onchange=()=>{R.value&&(f.value=R.value)};let z=()=>{u?.destroy(),u=null,xe("scheduleModal")};return We({id:"scheduleModal",onClose:z}),document.getElementById("closeScheduleModalBtn").onclick=z,document.getElementById("resetScheduleFormBtn").onclick=()=>j(),o.addEventListener("submit",J=>{J.preventDefault(),(async()=>{try{if(D.value==="Workflow"&&!B.value){A("选择工作流编排模式时请选择工作流模板");return}let ae;if(D.value==="Workflow"&&B.value){let re={...U,...ht(h)};for(let de of O)if(de.required&&!(re[de.name]??"").trim()){A(`请填写工作流必填参数：${de.name}`);return}ae=zt(re)}let G=W.value.trim(),ie=Number(T.value),ee=Number.isFinite(ie)&&T.value.trim()!==""?Math.max(0,Math.round(ie)):0,ue={name:v.value.trim(),enabled:w.checked,scheduleKind:p.value,intervalMinutes:Number(g.value)||60,cronExpression:p.value==="Cron"?f.value.trim():null,taskTitleTemplate:P.value.trim(),taskDescription:L.value.trim(),priority:Number(k.value)||50,executionMode:D.value,workflowId:D.value==="Workflow"?B.value:null,clearWorkflowId:q!==null&&D.value!=="Workflow",...D.value==="Workflow"&&ae?{workflowInputs:ae}:{},clearWorkflowInputs:q!==null&&(D.value!=="Workflow"||!ae),autoMerge:H.value==="true",adapterName:K.value,model:u?.getValue()||"pro",verifyPreset:x.value,tagIds:[...d],publishImmediately:V.checked,precheckCommand:G||null,clearPrecheckCommand:q!==null&&!G,precheckTimeoutSeconds:ee};q!==null?(await e.updateSchedule(q,ue),A("定时任务已更新")):(await e.createSchedule(ue),A("定时任务已创建")),j(),await t()}catch(ae){A(`保存定时任务失败：${ae.message}`)}})()}),{open(J){$=J,j(),pe(),Re("scheduleModal",{focusSelector:"#schName"})},refresh(J){$=J,r.classList.contains("hidden")||(u?.setState({boardState:J}),_(),pe())}}}function dl(e){return e.length===0?'<div class="text-faint" style="font-size:11px;">该工作流未声明额外 inputs 参数，可直接启动。</div>':`<div class="wf-inputs-grid">${e.map(n=>{let s=n.defaultValue??"",r=n.required?' <span style="color:var(--err);">*</span>':"",i=n.description?`<span class="text-faint" style="font-size:11px;">${a(n.description)}</span>`:"";return`
      <label class="field">
        <span>${a(n.name)}${r} <code class="text-faint">(${a(n.type||"string")})</code></span>
        <input type="text" data-wf-input="${a(n.name)}" value="${a(s)}" placeholder="${a(n.defaultValue??`输入 ${n.name}`)}" />
        ${i}
      </label>
    `}).join("")}</div>`}function Yo(e,t={}){let n=document.getElementById("sessionLocalModal"),s=document.getElementById("closeSessionLocalModalBtn"),r=document.getElementById("wfLocalRefreshBtn"),i=document.getElementById("wfLocalActiveOnly"),o=document.getElementById("wfLocalToggleLaunchBtn"),l=document.getElementById("wfLocalLaunchWrap"),v=document.getElementById("wfLocalLaunchForm"),p=document.getElementById("wfLocalLaunchWfId"),c=document.getElementById("wfLocalLaunchMeta"),m=document.getElementById("wfLocalLaunchInputsHost"),g=document.getElementById("wfLocalLaunchSubmitBtn"),f=document.getElementById("wfLocalRunList"),R=document.getElementById("wfLocalDetailHost"),W=[],T=null,P=null,L=new Map,k=new Map,D=new Map,I=new Map,B=new Map,C=new Map,h=[],H=[],F=0,K=null,Y="graph",x=()=>{K&&(K.destroy(),K=null)},E=(U,b)=>`${U}:${b?.run?.currentExecutionId||b?.run?.currentStepId||""}`,w=U=>{let b=`${U}:`;for(let M of[...L.keys()])(M===U||M.startsWith(b))&&L.delete(M);for(let M of[...k.keys()])(M===U||M.startsWith(b))&&k.delete(M)},V=U=>{let b=U.filter(S=>!S.isTerminal).length,M=U.filter(S=>S.waitingApproval||S.status==="WaitingApproval").length;t.onCountsChanged?.(b,M)},$=async U=>{let b=++F,M=U!==void 0?U:p.value;try{h=await Lt(e,null)}catch{h=[]}if(b!==F)return;let S=h.filter(Z=>(!Z.kind||Z.kind==="Workflow")&&!Z.hasCommandVerify);p.innerHTML=Ct(S,M,"— 选择可轻量运行的工作流 —"),p.value=M;let _=S.find(Z=>Z.canonicalRef===M);if(c.textContent=_?.description||"",!M){H=[],m.innerHTML="",m.classList.add("hidden");return}m.classList.remove("hidden"),m.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载参数定义…</div>';try{H=await At(e,M)}catch{H=[]}b===F&&(m.innerHTML=dl(H))},q=()=>{let U=i.checked?W.filter(b=>!b.isTerminal):W;if(U.length===0){f.innerHTML=`<div class="empty-col" style="padding:14px;">${i.checked?"暂无进行中的轻量流程（可取消勾选“仅看活跃”查看历史记录，或点击“+ 启动轻量流程”）。":"暂无 session_local 轻量流程记录。无需关联 Git 仓库即可随时启动。"}</div>`;return}f.innerHTML=U.map(b=>{let M=tn(b.status),S=T===b.runId,_=b.waitingApproval||b.status==="WaitingApproval";return`
        <button type="button" class="wf-lib-item ${S?"is-selected":""}${_?" is-approval-item":""}" data-local-run="${a(b.runId)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(b.workflowName||yt(b.workflowId))}</strong>
            <span class="tag ${M.cls}">${a(M.label)}</span>
          </div>
          <div class="wf-lib-item-ref mono">${a(b.runId)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">步数 ${b.totalStepsExecuted}</span>
            ${b.currentStepId?`<span class="tag tag-plan">当前: ${a(b.currentStepId)}</span>`:""}
            <span class="text-faint" style="font-size:10.5px;">${a(De(b.updatedAtUtc))}</span>
          </div>
        </button>
      `}).join(""),f.querySelectorAll("[data-local-run]").forEach(b=>{b.onclick=()=>{let M=b.dataset.localRun;M&&u(M)}})},d=()=>{let U=document.getElementById("wfLocalApprovalNote");if(U&&T&&D.set(T,U.value),!P?.run){R.dataset.wfLocalSig!=="__empty__"&&(x(),R.dataset.wfLocalSig="__empty__",R.innerHTML='<div class="empty-col" style="padding:20px;">选择左侧一条轻量工作流运行以查看步骤进度、提示词或执行人工审批。</div>');return}let{run:b,currentPrompt:M}=P,S=Array.isArray(P.executions)?P.executions:[],_=b.waitingApproval||b.status==="WaitingApproval",Z=E(b.runId,P),se=P.pendingApproval||L.get(Z)||null,j=k.get(Z),te=I.get(b.runId),X=B.get(b.runId),oe=C.get(b.workflowId),pe=tn(b.status),z=P.maxTotalSteps||oe?.preview?.maxTotalSteps||50,J=JSON.stringify({runId:b.runId,status:b.status,isTerminal:b.isTerminal,waitingApproval:_,currentStepId:b.currentStepId,currentExecutionId:b.currentExecutionId,totalStepsExecuted:b.totalStepsExecuted,maxSteps:z,lastError:b.lastError,outcomeSummary:b.outcomeSummary,execLen:S.length,lastExecStatus:S[S.length-1]?.status,lastExecEnded:S[S.length-1]?.endedAtUtc,loopDomains:b.loopDomainIterations,hasPreview:!!oe?.preview?.nodes?.length,approvalStep:se?.stepId,approvalNonce:se?.approvalNonce||"",requireNoteOnReject:!!se?.requireNoteOnReject,approvalErr:j,analyticsRounds:te?.rounds?.length??-1,analyticsTokens:te?`${te.totalInputTokens}:${te.totalOutputTokens}:${te.totalCachedTokens}:${te.totalEstimatedCostUsd}`:"",analyticsErr:X||"",promptStep:M?.stepId,promptText:M?.fullPrompt||M?.prompt||"",viewMode:Y});if(R.dataset.wfLocalSig===J)return;x(),R.dataset.wfLocalSig=J;let ae="";if(_){let he=se?.approvalNonce||"",Be=se?.prompt||M?.prompt||"工作流暂停在人工审批关卡，请审阅当前阶段输出后批准或驳回。",Me=D.get(b.runId)||"";ae=`
        <div class="wf-approval-card">
          <div class="wf-approval-head">
            <span class="wf-approval-title">⚠ 人工审批关卡 (${a(se?.stepId||b.currentStepId||"approval")})</span>
            ${se?.requireNoteOnReject?'<span class="tag tag-warn">驳回必填说明</span>':""}
          </div>
          <div class="wf-approval-prompt">${a(Be)}</div>
          <textarea id="wfLocalApprovalNote" rows="2" placeholder="${se?.requireNoteOnReject?"填写审批备注（驳回时必须填写原因）...":"填写审批备注或驳回原因..."}">${a(Me)}</textarea>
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
      `}let G=new Map(S.map(he=>[he.stepId,he])),ie=oe?.preview?.nodes?.length?oe.preview.nodes.map(he=>({id:he.id,label:he.label||he.id,kind:he.kind,parallelBranchIds:he.parallelBranchIds})):S.reduce((he,Be)=>(Be.stepId.includes("/")&&he.some(Me=>Me.id===Be.stepId.split("/")[0])||he.some(Me=>Me.id===Be.stepId)||he.push({id:Be.stepId,label:Be.stepId,kind:Be.stepKind}),he),[]),ee=ie.length>0?`<div class="wf-progress-strip">${ie.map((he,Be)=>{let Me=G.get(he.id),Ae=b.currentStepId===he.id,Ue=Me?.status||"Pending";Ae&&_?Ue="WaitingApproval":Ae&&b.status==="WaitingVerify"&&(!Me||Me.status==="Pending"||Me.status==="Running")?Ue="WaitingVerify":Ae&&b.status==="WaitingMerge"&&(!Me||Me.status==="Pending"||Me.status==="Running")?Ue="WaitingMerge":Ae&&b.status==="Running"&&(!Me||Me.status==="Pending")&&(Ue="Running");let Ce=bt(Ue),Ve=Me&&(Me.globalAttempt>1||Me.loopIteration>0)?`<span class="wf-step-iter">#${Me.globalAttempt}${Me.loopIteration>0?`/L${Me.loopIteration}`:""}</span>`:"",$e="";if(he.kind.toLowerCase()==="parallel"){let Ee=he.parallelBranchIds?.length?he.parallelBranchIds:[...new Set(S.filter(N=>N.stepId.startsWith(`${he.id}/`)).map(N=>N.stepId))];Ee.length>0&&($e=`<span class="wf-step-iter">⑂${Ee.filter(ne=>{let ve=G.get(ne);return ve&&(ve.status==="Completed"||ve.status==="Done"||ve.status==="Skipped")}).length}/${Ee.length}</span>`)}return`
            ${Be>0?'<span class="wf-step-arrow">→</span>':""}
            <div class="wf-step-pill ${Ce.cls}${Ae?" is-current":""}">
              <span>${Ce.icon}</span>
              <span class="wf-step-name">${a(he.label)}</span>
              <span class="wf-step-kind">${a(he.kind)}</span>
              ${$e}
              ${Ve}
            </div>
          `}).join("")}</div>`:'<div class="text-faint" style="font-size:11.5px;">暂无步骤节点数据</div>',re=Object.entries(b.loopDomainIterations||{}).map(([he,Be])=>`<span class="tag tag-wf">🔁 ${a(he)}: ${Be}</span>`).join(" "),de=S.slice(-15).reverse().map(he=>{let Be=bt(he.status),Me=he.error||he.summary||"";return`
        <div class="wf-exec-row">
          <span class="wf-exec-badge ${Be.cls}">${Be.icon} ${a(he.stepId)}</span>
          <span class="tag">${a(he.stepKind)}</span>
          <span class="tag">${he.loopIteration>0?`循环#${he.loopIteration}`:`第${he.globalAttempt}次`}</span>
          ${he.verdict?`<span class="tag">结论:${a(he.verdict)}</span>`:""}
          ${he.nextStepId?`<span class="tag">→ ${a(he.nextStepId)}</span>`:""}
          ${Me?`<div class="wf-exec-note">${a(Me)}</div>`:""}
        </div>
      `}).join(""),ke=!!oe?.preview?.nodes?.length,Se=ke&&Y==="graph";if(R.innerHTML=`
      <div class="wf-local-detail-head">
        <div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <strong>${a(b.workflowName||b.workflowId)}</strong>
            <span class="tag ${pe.cls}">${a(pe.label)}</span>
            <button type="button" class="btn btn-xs" id="wfLocalCopyIdBtn" title="复制 Run ID">${a(b.runId)}</button>
          </div>
          <div class="text-faint" style="font-size:11px;margin-top:3px;">
            模板: <code>${a(b.workflowId)}</code> · 步数 ${b.totalStepsExecuted}/${z}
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
      ${ae}

      <div class="section">
        <div class="section-head">
          <h3>步骤进度</h3>
          <div class="action-bar" style="gap:6px;">
            <div class="wf-loop-domains">${re||'<span class="text-faint">无循环迭代</span>'}</div>
            ${ke?`<button type="button" class="btn btn-xs" id="wfLocalToggleGraphBtn">${Se?"精简条":"图视图"}</button>`:""}
          </div>
        </div>
        ${Se?'<div id="wfLocalGraphHost"></div>':ee}
      </div>

      ${M&&!b.isTerminal?`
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
          <h3>执行历史 (${S.length})</h3>
        </div>
        <div class="wf-exec-list">${de||'<div class="text-faint" style="font-size:11.5px;">暂无执行记录</div>'}</div>
      </div>

      ${as(te,{loading:!te&&!X,error:X,refreshBtnId:"wfLocalRefreshAnalyticsBtn",budgetExceededTriggered:b.budgetExceededTriggered})}
    `,document.getElementById("wfLocalToggleGraphBtn")?.addEventListener("click",()=>{Y=Y==="graph"?"strip":"graph",delete R.dataset.wfLocalSig,d()}),document.getElementById("wfLocalRefreshAnalyticsBtn")?.addEventListener("click",()=>{e.getWorkflowAnalytics({runId:b.runId,includeRounds:!0}).then(he=>{I.set(b.runId,he),B.delete(b.runId),T===b.runId&&(delete R.dataset.wfLocalSig,d())}).catch(he=>{B.set(b.runId,he.message),T===b.runId&&(delete R.dataset.wfLocalSig,d())})}),Se&&oe?.preview){let he=document.getElementById("wfLocalGraphHost");he&&(K=$n(he,{mode:"runtime",direction:"LR",readOnly:!0}),K.render(on(oe.preview),{direction:"LR",readOnly:!0,fitIfFirst:!0,runtimeOverlay:{run:b,executions:S,currentPrompt:M,isApprovalWait:_}}))}if(document.getElementById("wfLocalCopyIdBtn")?.addEventListener("click",()=>{Oe(b.runId,"已复制 session_local Run ID")}),document.getElementById("wfLocalViewTplBtn")?.addEventListener("click",()=>{O(),t.onOpenLibrary?.(b.workflowId)}),document.getElementById("wfLocalCancelRunBtn")?.addEventListener("click",()=>{(async()=>{if(await Fe(`确定取消轻量流程 ${b.runId} 吗？`,"取消轻量流程","确认取消",!0))try{await e.cancelSessionLocalWorkflow(b.runId,"用户在轻量流程面板取消运行"),A(`已取消 ${b.runId}`),await y(b.runId)}catch(Be){A(`取消失败：${Be.message}`)}})()}),_){let he=document.getElementById("wfLocalApprovalNote");he&&(he.oninput=()=>D.set(b.runId,he.value)),document.getElementById("wfLocalRefreshNonceBtn")?.addEventListener("click",()=>{w(b.runId),delete R.dataset.wfLocalSig,u(b.runId)});let Be=async Me=>{try{let Ae=P?.pendingApproval||L.get(E(b.runId,P)),Ue=Ae?.approvalNonce;if(!Ue){A("尚未获取到审批凭证 (approvalNonce)");return}let Ce=document.getElementById("wfLocalApprovalNote"),Ve=Ce?.value.trim()||void 0;if(!Me&&Ae?.requireNoteOnReject&&!Ve){A("该审批步骤要求驳回时必须填写原因说明"),Ce?.focus();return}await e.resolveWorkflowApproval(b.runId,{approved:Me,approvalNonce:Ue,note:Ve}),D.delete(b.runId),w(b.runId),delete R.dataset.wfLocalSig,A(Me?"已批准轻量流程继续执行":"已驳回轻量流程当前步骤"),await y(b.runId)}catch(Ae){A(`审批失败：${Ae.message}`),w(b.runId),delete R.dataset.wfLocalSig,await u(b.runId)}};document.getElementById("wfLocalApproveBtn")?.addEventListener("click",()=>{Be(!0)}),document.getElementById("wfLocalRejectBtn")?.addEventListener("click",()=>{Be(!1)})}},u=async U=>{try{T=U,q();let b=await e.getWorkflowRun(U);if(T!==U)return;if(!b?.run)throw new Error("工作流运行详情数据不完整");P=b;let M=b.run.waitingApproval||b.run.status==="WaitingApproval",S=E(U,b);if(!M)w(U);else if(b.pendingApproval?.approvalNonce)L.set(S,b.pendingApproval),k.delete(S);else if(!L.get(S)?.approvalNonce)try{let _=await e.getWorkflowApproval(U);T===U&&(L.set(S,_),k.delete(S))}catch(_){k.set(S,_.message)}if(b.run.workflowId&&!C.has(b.run.workflowId))try{let _=await e.validateWorkflow(b.run.workflowId);C.set(b.run.workflowId,_)}catch{}try{let _=await e.getWorkflowAnalytics({runId:U,includeRounds:!0});T===U&&(I.set(U,_),B.delete(U))}catch(_){T===U&&B.set(U,_.message)}T===U&&d()}catch(b){x(),delete R.dataset.wfLocalSig,R.innerHTML=`<div class="banner banner-err">读取运行详情失败：${a(b.message)}</div>`}},y=async U=>{try{W=(await e.listWorkflowRuns({carrier:"session_local",limit:50})).runs||[],V(W),q();let M=U||(T&&W.some(S=>S.runId===T)?T:null)||W.find(S=>!S.isTerminal)?.runId||W[0]?.runId||null;M?await u(M):(T=null,P=null,d())}catch(b){f.innerHTML=`<div class="banner banner-err">${a(b.message)}</div>`}},O=()=>{x(),xe("sessionLocalModal")};return We({id:"sessionLocalModal",onClose:O}),s.onclick=O,r.onclick=()=>{y()},i.onchange=q,o.onclick=()=>{let U=l.classList.contains("hidden");l.classList.toggle("hidden",!U),U&&$()},p.onchange=()=>{$(p.value)},v.addEventListener("submit",U=>{U.preventDefault(),(async()=>{let b=p.value;if(!b){A("请选择要启动的工作流模板");return}let M=ht(m);for(let S of H)if(S.required&&!(M[S.name]??"").trim()){A(`请填写必填参数：${S.name}`);return}g.disabled=!0,g.textContent="启动中…";try{let _=(await e.startSessionLocalWorkflow({workflowId:b,inputs:Object.keys(M).length>0?M:void 0})).run?.runId;l.classList.add("hidden"),A(_?`已启动轻量流程 ${_}`:"已启动轻量流程"),await y(_)}catch(S){A(`启动失败：${S.message}`)}finally{g.disabled=!1,g.textContent="启动 wfl_* 运行"}})()}),{async open(U){Re("sessionLocalModal");try{U?(l.classList.remove("hidden"),await $(U)):l.classList.add("hidden"),await y()}catch(b){A(`打开轻量流程面板失败：${b.message}`)}},async refreshBadge(){try{let U=await e.listWorkflowRuns({carrier:"session_local",activeOnly:!0,limit:30});V(Array.isArray(U?.runs)?U.runs:[])}catch{}},async refreshIfOpen(){try{n.classList.contains("hidden")?await this.refreshBadge():await y()}catch{}},resetCaches(){x(),C.clear(),L.clear(),k.clear(),D.clear(),I.clear(),B.clear(),T=null,P=null,W=[],delete R.dataset.wfLocalSig},close:O}}var cl=600,ul=18e4,ln=new Set(["Checking","Downloading","Verifying","Extracting","Pulling","Draining","Switching"]),pl=new Set(["Downloading","Verifying","Extracting","Pulling","Draining"]);function at(e){let t=(e||"").trim();return t?/^v\d/i.test(t)?t:/^\d/.test(t)?`v${t}`:t:"dev"}function hs(e){if(e==null||!Number.isFinite(e)||e<0)return"-";if(e<1024)return`${Math.round(e)} B`;let t=e/1024;if(t<1024)return`${t.toFixed(1)} KB`;let n=t/1024;return n<1024?`${n.toFixed(1)} MB`:`${(n/1024).toFixed(2)} GB`}function ml(e){return e==null||!Number.isFinite(e)||e<=0?"":`${hs(e)}/s`}function fl(e,t){if(t||e.state==="Switching")return{title:e.stageMessage||"正在切换新版服务并自动重连...",meta:"切换中",percent:null,indeterminate:!0};switch(e.state){case"Checking":return{title:e.stageMessage||"正在检查更新...",meta:"检查中",percent:null,indeterminate:!0};case"Downloading":{let n=e.progressPercent!==null&&Number.isFinite(e.progressPercent)?Math.max(0,Math.min(100,e.progressPercent)):null,s=hs(e.downloadedBytes),r=e.totalBytes?` / ${hs(e.totalBytes)}`:"",i=ml(e.bytesPerSecond);return{title:[n!==null?`下载中 ${Math.round(n)}%`:"下载中",`${s}${r}${i?` (${i})`:""}`].join(" · "),meta:n!==null?`${Math.round(n)}%`:s,percent:n,indeterminate:n===null}}case"Verifying":return{title:e.stageMessage||"校验 SHA256...",meta:"校验中",percent:null,indeterminate:!0};case"Extracting":return{title:e.stageMessage||"解压发行包...",meta:"解压中",percent:null,indeterminate:!0};case"Pulling":return{title:e.stageMessage||"拉取最新源码...",meta:"拉取中",percent:null,indeterminate:!0};case"Draining":return{title:e.stageMessage||"等待在途队列排空...",meta:"排空中",percent:null,indeterminate:!0};default:return{title:e.stageMessage||"处理中...",meta:"",percent:e.progressPercent,indeterminate:e.progressPercent===null}}}function Xo(e,t){let n=document.getElementById("updateModalBody"),s=document.getElementById("closeUpdateModalBtn"),r=null,i=!1,o=!1,l=!1,v=!1,p=!1,c=null,m=!1,g=null,f=null,R=!1,W=null,T=null,P,L=!1,k=!1,D=(d,u)=>{if(!d)return!1;if(u!==null&&d.finishedAtUtc){let y=Date.parse(d.finishedAtUtc);if(Number.isFinite(y)&&y<u-5e3)return!1}return!0},I=()=>{xe("updateModal")};We({id:"updateModal",onClose:I}),s.onclick=I;let B=(d,u)=>{R===d&&!u||(R=d,d&&W===null?W=Date.now():d||(W=null),t.onReconnectingChange(d,u))},C=()=>{P!==void 0&&(window.clearTimeout(P),P=void 0)},h=()=>{C(),P=window.setTimeout(()=>{K()},cl)},H=d=>{r=d,c=null,t.onStatusLoaded?.(d)},F=d=>{let u=f,y=D(d.lastResult,u)?d.lastResult:null,O=y?d:{...d,lastResult:null};if(C(),m=!1,g=null,f=null,T=null,B(!1),H(O),q(),y&&(y.rolledBack||!y.succeeded)){let b=y.message||(y.rolledBack?`更新失败并已自动回滚至 ${at(y.fromVersion)}`:`更新未成功（${at(y.fromVersion)} → ${at(y.toVersion)}）`);A(b,{isError:!0,durationMs:12e3});return}let U=at(y?.toVersion||O.currentVersion);e.mode==="web"?(e.dismissUpdateResult().catch(()=>{}),A(`已热更新至 ${U}，正在加载最新界面...`),window.setTimeout(()=>{window.location.reload()},800)):(t.onUpdateCompleted?.(O),A(`已更新至 ${U}，重新打开看板面板可加载最新界面`,{durationMs:8e3}))};async function K(){if(!L){L=!0;try{let d=await e.getUpdateStatus();if(m&&g&&d.bootId&&d.bootId!==g){F(d);return}if(H(d),d.state==="Switching"){m=!0,g||(g=d.bootId),f===null&&(f=Date.now()),B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),q(),h();return}if(ln.has(d.state)){q(),h();return}C();let u=m;m=!1,g=null,f=null,B(!1),q(),u&&d.state==="Failed"&&d.errorMessage&&A(`更新失败：${d.errorMessage}`,{isError:!0})}catch{if(m||R||r?.state==="Switching"){if(R||B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),(W?Date.now()-W:0)>=ul){C(),m=!1,B(!1),T="等待新版服务重连超时（180 秒）。请检查本地 AgentBoard 服务进程状态或查看运行日志。",q(),A(T,{isError:!0});return}q(),h()}else C()}finally{L=!1}}}function Y(){C(),h()}async function x(){i=!0,c=null,Mt("updateModal")&&q();try{let d=await e.getUpdateStatus();return H(d),ln.has(d.state)&&(d.state!=="Checking"&&(m=!0,g||(g=d.bootId),f===null&&(f=Date.now())),d.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Y()),d}catch(d){return c=d.message||"读取更新状态失败",null}finally{i=!1,Mt("updateModal")&&q()}}async function E(){if(!(o||m||R)){o=!0,T=null,c=null,q();try{let d=await e.checkForUpdates();H(d),d.state==="Failed"&&d.errorMessage?A(`检查更新失败：${d.errorMessage}`,{isError:!0}):d.lastCheck&&(d.lastCheck.hasUpdate?A(`发现新版本 ${at(d.lastCheck.latestVersion)}`):A("当前已是最新版本"))}catch(d){let u=d.message||"检查更新失败";c=u,A(`检查更新失败：${u}`,{isError:!0})}finally{o=!1,q()}}}async function w(){if(!r||!r.lastCheck?.canApply||m||R)return;let d=r.activeMergeCount>0||r.activeTestCount>0;if(!(p&&d&&!await Fe(`当前仍有 ${r.activeMergeCount} 个在途合并与 ${r.activeTestCount} 个在途测试。强制立即切换将中断正在运行的队列任务，确认继续吗？`,"确认强制立即切换","强制切换并更新",!0))){g=r.bootId,m=!0,f=Date.now(),T=null,c=null,q();try{let u=await e.applyUpdate(p);if(H(u),u.bootId&&g&&u.bootId!==g){F(u);return}u.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),ln.has(u.state)?(q(),Y()):(m=!1,g=null,f=null,q(),u.state==="Failed"&&u.errorMessage&&A(`启动热更新失败：${u.errorMessage}`,{isError:!0}))}catch(u){let y=u.message||"触发更新失败";m=!1,g=null,f=null,c=y,q(),A(`触发更新失败：${y}`,{isError:!0})}}}async function V(){if(!l){l=!0,q();try{let d=await e.cancelUpdate();H(d),ln.has(d.state)||(C(),m=!1,g=null,f=null,B(!1)),A("已请求取消更新")}catch(d){A(`取消更新失败：${d.message}`,{isError:!0})}finally{l=!1,q()}}}async function $(){if(!v){v=!0,q();try{let d=await e.dismissUpdateResult();H(d)}catch(d){A(`关闭更新结果提示失败：${d.message}`,{isError:!0})}finally{v=!1,q()}}}function q(){if(!Mt("updateModal"))return;if(i&&!r){n.innerHTML='<div class="text-muted" style="padding:18px 4px;text-align:center;font-size:12px;">正在读取当前版本与更新状态...</div>';return}if(!r){n.innerHTML=`
        <div class="banner banner-err">${a(c||"暂时无法获取更新状态")}</div>
        <div class="action-bar" style="justify-content:flex-end;">
          <button type="button" id="updateRetryLoadBtn" class="btn btn-primary btn-sm">重新读取</button>
        </div>
      `;let re=n.querySelector("#updateRetryLoadBtn");re&&(re.onclick=()=>{x()});return}let d=r,u=d.installMode==="ReleaseBundle",y=u?'<span class="tag tag-hash">预编译自包含包</span>':'<span class="tag">Git 源码模式</span>',O=dt(d.currentCommit),U=o||R||ln.has(d.state),b=R||ln.has(d.state),M=!R&&pl.has(d.state),S=u?`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;">
            <span class="text-muted" style="font-size:11px;">当前更新源：</span>
            <span class="mono" style="font-size:11px;word-break:break-all;">${a(d.effectiveFeedUrl||d.defaultFeedUrl||"默认 GitHub Releases")}</span>
          </div>
          <button type="button" id="updateEditFeedBtn" class="btn btn-xs" ${U?"disabled":""}>修改更新源</button>
        </div>
      `:`
        <div class="update-feed-row">
          <div style="min-width:0;flex:1;font-size:11.5px;">
            <span class="text-muted">当前分支与上游：</span>
            <span class="mono">${a(d.gitBranch||"未知分支")}${d.gitUpstream?` → ${a(d.gitUpstream)}`:"（未配置追踪上游）"}</span>
          </div>
        </div>
      `,_="";if(d.lastResult){let re=d.lastResult,ke=re.rolledBack||!re.succeeded?"banner-err":"banner-ok",Se=re.rolledBack?`上次更新失败，已自动回滚至 ${at(re.fromVersion)}`:re.succeeded?`已成功更新：${at(re.fromVersion)} → ${at(re.toVersion)}`:`上次更新未成功（${at(re.fromVersion)} → ${at(re.toVersion)}）`;_=`
        <div class="banner ${ke} update-result-banner">
          <div style="min-width:0;flex:1;">
            <div><strong>${a(Se)}</strong></div>
            ${re.message?`<div style="margin-top:3px;line-height:1.45;word-break:break-word;">${a(re.message)}</div>`:""}
            <div style="margin-top:3px;font-size:11px;opacity:0.85;">时间：${a(De(re.finishedAtUtc))}</div>
          </div>
          <button type="button" id="updateDismissResultBtn" class="btn btn-xs" ${v?"disabled":""}>知道了</button>
        </div>
      `}let Z=T||c||(d.state==="Failed"?d.errorMessage:null),se=Z?`<div class="banner banner-err">${a(Z)}</div>`:"",j="";if(b){let re=fl(d,R),de=re.percent!==null?`${Math.max(2,Math.min(100,re.percent))}%`:"100%",ke=R||d.state==="Switching"?"test-progress-fill is-merge":"test-progress-fill is-running",Se=R||d.state==="Switching"?"test-progress-box test-progress-detail is-merge-active":"test-progress-box test-progress-detail is-running",he=R||d.state==="Switching"?`<div class="text-muted" style="font-size:11.5px;">新版服务正在重启，预计 2~10 秒自动重连${d.installMode==="GitSource"?"（源码模式需重新编译，耗时较长请耐心等待）":""}...</div>`:"";j=`
        <div class="${Se}">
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
      `}let te="",X=d.lastCheck;if(X&&!R&&d.state!=="Switching")if(!X.hasUpdate)te=`
          <div class="banner banner-ok">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
              <span>✓ 当前已是最新版本（<span class="mono">${a(at(X.currentVersion))}</span>）</span>
              <span style="font-size:11px;opacity:0.85;">检查于 ${a(De(X.checkedAtUtc))}</span>
            </div>
          </div>
        `;else{let re=[];X.assetSizeBytes&&re.push(`<span class="tag">包体积 ${a(hs(X.assetSizeBytes))}</span>`),X.latestCommit&&re.push(`<span class="tag mono">${a(dt(X.latestCommit))}</span>`),!u&&X.behindCount>0&&re.push(`<span class="tag tag-hash">落后 ${X.behindCount} 提交</span>`),!u&&X.aheadCount>0&&re.push(`<span class="tag tag-warn">领先 ${X.aheadCount} 提交</span>`),!u&&X.dirtyFileCount>0&&re.push(`<span class="tag tag-warn">未提交改动 ${X.dirtyFileCount} 项</span>`),X.publishedAtUtc&&re.push(`<span class="text-muted" style="font-size:11px;">发布于 ${a(De(X.publishedAtUtc))}</span>`);let de=d.activeMergeCount>0||d.activeTestCount>0?`
            <div class="info-callout" style="font-size:11.5px;margin-top:8px;">
              当前有 <strong>${d.activeMergeCount}</strong> 个在途合并、<strong>${d.activeTestCount}</strong> 个在途测试，默认将等待当前在途任务排空后切换。
            </div>
          `:"",ke=X.canApply?"":`
            <div class="banner banner-warn" style="margin-top:8px;">
              ⚠ 暂不可自动热更新：${a(X.blockedReason||"当前环境状态不满足自动更新条件")}
            </div>
          `,Se=X.canApply&&!b?`
            <label class="checkbox-inline" style="margin-top:10px;font-size:12px;color:var(--text);">
              <input type="checkbox" id="updateForceDuringMergeCb" ${p?"checked":""} />
              <span>强制立即切换（不等待在途合并/测试排空）</span>
            </label>
          `:"";te=`
          <div class="section">
            <div class="section-head">
              <h3>发现新版本</h3>
              <span class="text-muted" style="font-size:11px;">检查于 ${a(De(X.checkedAtUtc))}</span>
            </div>
            <div class="update-compare-bar">
              <span class="mono">${a(at(X.currentVersion))}</span>
              <span class="text-muted">→</span>
              <strong class="mono" style="color:var(--accent);">${a(at(X.latestVersion))}</strong>
              ${re.join("")}
            </div>
            ${X.releaseNotes?`<pre class="update-notes-pre">${a(X.releaseNotes)}</pre>`:""}
            ${de}
            ${ke}
            ${Se}
          </div>
        `}else!X&&!b&&(te=`
        <div class="text-muted" style="font-size:12px;padding:4px 2px;">
          AgentBoard 不会在后台静默访问外网检查更新；请点击下方「检查更新」手动查询最新版本。
        </div>
      `);let oe=!!(X?.hasUpdate&&X?.canApply&&!U),pe=!!X?.hasUpdate;n.innerHTML=`
      <div class="section">
        <div class="update-info-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="update-version-pill">${a(at(d.currentVersion))}</span>
            ${O?`<span class="tag mono" title="${a(d.currentCommit)}">${a(O)}</span>`:""}
            ${y}
          </div>
          ${d.builtAtUtc?`<span class="text-muted" style="font-size:11px;">构建于 ${a(De(d.builtAtUtc))}</span>`:""}
        </div>
        ${d.installDirectory?`<div class="text-muted mono" style="font-size:11px;margin-top:5px;word-break:break-all;">安装目录：${a(d.installDirectory)}</div>`:""}
        ${S}
      </div>

      ${_}
      ${se}
      ${j}
      ${te}

      <div class="update-footer-bar">
        <button type="button" id="updateCheckBtn" class="btn btn-sm" ${U?"disabled":""}>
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
    `;let z=n.querySelector("#updateEditFeedBtn");z&&(z.onclick=()=>{I(),t.onOpenUpdateFeedSettings()});let J=n.querySelector("#updateDismissResultBtn");J&&(J.onclick=()=>{$()});let ae=n.querySelector("#updateCancelBtn");ae&&(ae.onclick=()=>{V()});let G=n.querySelector("#updateForceDuringMergeCb");G&&(G.onchange=()=>{p=G.checked});let ie=n.querySelector("#updateCheckBtn");ie&&(ie.onclick=()=>{E()});let ee=n.querySelector("#updateApplyBtn");ee&&(ee.onclick=()=>{w()});let ue=n.querySelector("#updateCloseFootBtn");ue&&(ue.onclick=I)}return{open(){Re("updateModal"),q(),x()},close:I,async loadInitialStatus(){try{let d=await e.getUpdateStatus();if(H(d),ln.has(d.state)&&(d.state!=="Checking"&&(m=!0,g=d.bootId,f===null&&(f=Date.now())),d.state==="Switching"&&B(!0,"新版服务正在重启，预计 2~10 秒自动重连..."),Y()),!k&&d.lastResult){k=!0;let u=d.lastResult;u.rolledBack?A(`上次更新失败，已自动回滚至 ${at(u.fromVersion)}${u.message?`：${u.message}`:""}`,{isError:!0,durationMs:12e3}):u.succeeded?A(`已成功热更新至 ${at(u.toVersion)}`,{durationMs:6e3}):A(`上次更新未完成：${u.message||"请打开软件更新查看详情"}`,{isError:!0,durationMs:1e4})}return d}catch{return null}}}}var gl=600,Zo=6e4;function hl(e){if(!e)return"-";let t=Date.parse(e);if(!Number.isFinite(t))return"-";let n=Math.max(0,Math.floor((Date.now()-t)/1e3));if(n<60)return`${n} 秒`;let s=Math.floor(n/60);if(s<60)return`${s} 分钟`;let r=Math.floor(s/60),i=s%60;if(r<24)return i>0?`${r} 小时 ${i} 分钟`:`${r} 小时`;let o=Math.floor(r/24),l=r%24;return l>0?`${o} 天 ${l} 小时`:`${o} 天`}function ei(e,t){let n=document.getElementById("systemModalBody"),s=document.getElementById("closeSystemModalBtn"),r=null,i=!1,o=null,l=null,v="normal",p=null,c=null,m=null,g,f=!1,R=()=>{xe("systemModal")};We({id:"systemModal",onClose:R}),s.onclick=R;let W=()=>{g!==void 0&&(window.clearTimeout(g),g=void 0)},T=(H,F)=>{v=H,t.onLifecycleModeChange(H,F)},P=()=>{W(),g=window.setTimeout(()=>{L()},gl)};async function L(){if(!(f||v!=="restarting")){f=!0;try{let H=await e.getSystemStatus();if(p&&H.bootId&&H.bootId!==p){W(),r=H,o=null,m=null,p=null,c=null,l=null,T("normal"),e.resumeAutoSync(),Mt("systemModal")&&h(),A(`AgentBoard 已重启完成（PID ${H.pid}）`),await t.onRestartCompleted();return}if((c?Date.now()-c:0)>=Zo){W(),m="等待 AgentBoard 重启超时（60 秒），请检查本地服务进程或运行日志。",T("normal"),Mt("systemModal")&&h(),A(m,{isError:!0});return}P()}catch{if((c?Date.now()-c:0)>=Zo){W(),m="等待 AgentBoard 重新上线超时（60 秒），请检查本地服务进程状态。",T("normal"),Mt("systemModal")&&h(),A(m,{isError:!0});return}P()}finally{f=!1}}}async function k(){if(v!=="restarting"){i=!0,o=null,Mt("systemModal")&&h();try{r=await e.getSystemStatus(),o=null,m=null,v==="stopped"&&(T("normal"),e.resumeAutoSync(),await t.onRestartCompleted())}catch(H){o=H.message||"无法连接到 AgentBoard 服务"}finally{i=!1,Mt("systemModal")&&h()}}}function D(H){if(!H)return"";let F=[];return H.runningTaskCount>0&&F.push(`${H.runningTaskCount} 个进行中工单`),H.activeMergeCount>0&&F.push(`${H.activeMergeCount} 个在途合并`),H.activeTestCount>0&&F.push(`${H.activeTestCount} 个在途测试`),F.join("、")}async function I(){if(l||v==="restarting")return;let H=D(r),F=H?`当前仍有 ${H}。重启会优雅停止服务并重新拉起（外部 AI 会话不会被强制中止，但本机在途合并/测试将被中断）。确定立即重启 AgentBoard 吗？`:"确定要重启 AgentBoard 后台服务吗？服务将在数秒内重新上线并自动恢复连接。";if(await Fe(F,"重启 AgentBoard","确认重启",!1)){l="restart",o=null,m=null,p=r?.bootId||null,h();try{let Y=await e.restartSystem();!p&&Y.bootId&&(p=Y.bootId),l=null,c=Date.now(),T("restarting","AgentBoard 服务正在重启，预计 2~10 秒自动重连..."),h(),P()}catch(Y){l=null;let x=Y.message||"发起重启失败";o=x,h(),A(`重启失败：${x}`,{isError:!0})}}}async function B(){if(l||v==="restarting")return;let H=D(r),F=H?`当前仍有 ${H}。关闭后 AgentBoard 服务将完全停止，看板将变为离线状态，本机在途合并/测试队列将被中断。确定要关闭 AgentBoard 吗？`:"确定要关闭 AgentBoard 后台服务吗？关闭后看板将离线，直到您再次手动启动或通过客户端拉起服务。";if(await Fe(F,"关闭 AgentBoard","确认关闭",!0)){l="shutdown",o=null,m=null,h();try{await e.shutdownSystem(),l=null,W(),e.stopAutoSync(),T("stopped","AgentBoard 服务已关闭，已暂停自动同步。"),h(),A("已发送关闭指令，AgentBoard 服务正在停止")}catch(Y){l=null;let x=Y.message||"发起关闭失败";o=x,h(),A(`关闭失败：${x}`,{isError:!0})}}}async function C(){if(!i){i=!0,o=null,h();try{let H=await e.getSystemStatus();r=H,T("normal"),e.resumeAutoSync(),A(`已重新连接到 AgentBoard（PID ${H.pid}）`),await t.onRestartCompleted()}catch(H){o=H.message||"服务尚未启动，暂时无法连接",A("AgentBoard 服务尚未运行",{isError:!0})}finally{i=!1,Mt("systemModal")&&h()}}}function h(){let H=r,F=v==="restarting",K=v==="stopped",Y=!!H?.isUpdating,x=F||K||Y||l!==null,E=H?`
        <div class="detail-card">
          <div class="update-info-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="update-version-pill">${a(at(H.version))}</span>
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
              <span title="启动于 ${a(De(H.startedAtUtc))}">${a(hl(H.startedAtUtc))}</span>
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
      `:i?'<div class="detail-card text-muted" style="font-size:12px;">正在读取 AgentBoard 系统运行状态...</div>':"",w="";if(F)w=`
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
      `;else if(K)w=`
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
      `;else if(Y)w=`
        <div class="banner banner-warn">
          当前正在执行软件更新，为避免中断更新流程，已暂时锁定重启与关闭操作。
        </div>
      `;else{let O=D(H);O&&(w=`
          <div class="banner banner-warn">
            当前检测到活跃负载：<strong>${a(O)}</strong>。重启或关闭不会中止外部 AI 会话，但会中断本机在途合并/测试队列。
          </div>
        `)}let V=m||o,$=V?`<div class="banner banner-err">${a(V)}</div>`:"";n.innerHTML=`
      <div class="stack-sm">
        ${E}
        ${w}
        ${$}

        <div class="system-action-grid">
          <div class="system-action-card">
            <div class="system-action-title">${fe("refresh",14)}<span>重启 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止当前服务进程并以相同监听地址重新启动后台守护进程，界面将自动重连。
            </p>
            <button type="button" id="systemRestartBtn" class="btn btn-primary btn-sm" ${x?"disabled":""}>
              ${fe("refresh",13)}<span>${l==="restart"?"正在重启...":"重启服务"}</span>
            </button>
          </div>

          <div class="system-action-card system-action-card-danger">
            <div class="system-action-title">${fe("power",14)}<span>关闭 AgentBoard</span></div>
            <p class="system-action-desc">
              优雅停止本地 AgentBoard 后台服务进程并暂停看板自动轮询，彻底释放端口与资源。
            </p>
            <button type="button" id="systemShutdownBtn" class="btn btn-danger btn-sm" ${x?"disabled":""}>
              ${fe("power",13)}<span>${l==="shutdown"?"正在关闭...":"关闭服务"}</span>
            </button>
          </div>
        </div>

        <div class="update-footer-bar">
          <span class="text-muted" style="font-size:11px;">
            ${K?"服务当前处于已关闭状态":"仅本机回环地址允许执行系统控制操作"}
          </span>
          <div class="action-bar">
            <button type="button" id="systemRefreshBtn" class="btn btn-sm" ${i||F?"disabled":""}>
              ${fe("refresh",12)}<span>${i?"刷新中...":"刷新状态"}</span>
            </button>
          </div>
        </div>
      </div>
    `;let q=n.querySelector("#systemRestartBtn");q&&(q.onclick=()=>{I()});let d=n.querySelector("#systemShutdownBtn");d&&(d.onclick=()=>{B()});let u=n.querySelector("#systemRefreshBtn");u&&(u.onclick=()=>{k()});let y=n.querySelector("#systemReconnectBtn");y&&(y.onclick=()=>{C()})}return{open(){Re("systemModal"),h(),v!=="restarting"&&v!=="stopped"&&k()},reconnect(){return C()},getMode(){return v}}}var dn=["#b83232","#d14b3e","#c86428","#b47b2b","#7c5a3c","#2e8555","#1b7a78","#2b6cb0","#6a4ca8","#a63a6e","#5d6670","#8c7b68"];function ti(e,t="#b83232"){let n=e.trim();if(/^#[0-9a-fA-F]{6}$/.test(n))return n.toLowerCase();if(/^#[0-9a-fA-F]{3}$/.test(n)){let s=n[1],r=n[2],i=n[3];return`#${s}${s}${r}${r}${i}${i}`.toLowerCase()}return t}function ni(e,t={}){let n=ti(t.initialColor||dn[0]);e.innerHTML=`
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
  `;let s=e.querySelector(".color-native-input"),r=e.querySelector(".color-swatch-preview"),i=e.querySelector(".color-hex-input"),o=Array.from(e.querySelectorAll("[data-preset-color]")),l=(v,p)=>{n=ti(v,n),s.value=n,i.value=n,r.style.background=n;for(let c of o)c.classList.toggle("is-active",(c.dataset.presetColor||"").toLowerCase()===n);p&&t.onChange?.(n)};s.addEventListener("input",()=>{l(s.value,!0)}),i.addEventListener("input",()=>{let v=i.value.trim();/^#[0-9a-fA-F]{6}$/.test(v)&&l(v,!0)}),i.addEventListener("blur",()=>{l(i.value,!0)});for(let v of o)v.onclick=()=>{l(v.dataset.presetColor||n,!0)};return{getValue:()=>n,setValue:v=>l(v,!1)}}function si(e,t){let n=document.getElementById("tagModal"),s=document.getElementById("tagTreeList"),r=document.getElementById("tagForm"),i=document.getElementById("tagFormTitle"),o=document.getElementById("tagName"),l=document.getElementById("tagParent"),v=document.getElementById("tagColorPickerHost"),p=document.getElementById("tagDesc"),c=document.getElementById("tagDefaultModelHost"),m=document.getElementById("tagDefaultPreset"),g=document.getElementById("tagDefaultWalkthrough"),f=document.getElementById("tagDefaultWorkflowId"),R=document.getElementById("tagWorkflowMeta"),W=document.getElementById("tagWorkflowInputsHost"),T=document.getElementById("tagPromptHint"),P=document.getElementById("tagSortOrder"),L=document.getElementById("tagDeletePolicy"),k=ni(v,{initialColor:dn[0]}),D=null,I=null,B=null,C=[],h=[],H={},F=0,K=async($=!0,q)=>{try{let d=++F;H=$?{...H,...ht(W)}:{};let u=q!==void 0?q||"":f.value;u&&!Array.from(f.options).some(O=>O.value===u)&&(f.innerHTML=`<option value="">（不指定 / 继承父级或默认）</option><option value="${a(u)}">${a(u)}</option>`,f.value=u);try{C=await Lt(e,D?.activeRepositoryId)}catch{C=[]}if(d!==F)return;f.innerHTML=Ct(C,u,"（不指定 / 继承父级或默认）"),f.value=u;let y=C.find(O=>O.canonicalRef===u);if(R.textContent=y?[y.description,y.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):"",!u){h=[],W.classList.add("hidden"),W.innerHTML="";return}W.classList.remove("hidden"),W.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{h=await At(e,u)}catch{h=[]}if(d!==F)return;W.innerHTML=_t(h,H,!1,"tag")}catch{}},Y=($,q="")=>{if(!D)return;let d=It(D.snapshot?.tags||[]);l.innerHTML=['<option value="">（根级标签）</option>',...d.filter(O=>O.tag.id!==$).map(O=>`<option value="${O.tag.id}">${"　".repeat(O.depth)}${a(O.tag.name)}</option>`)].join("");let u=nt(D);B?B.setState({boardState:D,adapterName:u,value:q,includeTierOptions:!0}):B=ft(c,{transport:e,boardState:D,adapterName:u,value:q,allowEmpty:!0,emptyLabel:"（不指定 / 继承父级或全局默认）",includeTierOptions:!0,allowCustom:!0});let y=[...new Set(["default",...D.config?.verifyPresets||[],"skip"])];m.innerHTML=['<option value="">（不指定 / 继承父级或默认）</option>',...y.map(O=>`<option value="${a(O)}">${O==="default"?"默认验证":O==="skip"?"跳过验证":a(O)}</option>`)].join("")},x=($=null)=>{I=null,i.textContent=$?`新建子标签（父标签 #${$}）`:"新建标签",r.reset(),k.setValue(dn[0]),P.value="0",g.value="",H={},f.innerHTML='<option value="">（不指定 / 继承父级或默认）</option>',f.value="",Y(null,""),l.value=$?String($):"",K(!1,"")},E=$=>{I=$.id,i.textContent=`编辑标签 #${$.id}：${$.name}`,Y($.id,$.defaultModel||""),o.value=$.name,l.value=$.parentId?String($.parentId):"",k.setValue($.color||dn[0]),p.value=$.description||"",m.value=$.defaultVerifyPreset||"",g.value=$.defaultRequireWalkthrough===!0?"true":$.defaultRequireWalkthrough===!1?"false":"",H=$.defaultWorkflowInputs?{...$.defaultWorkflowInputs}:{},T.value=$.promptHint||"",P.value=String($.sortOrder||0),K(!0,$.defaultWorkflowId||"")},w=()=>{if(!D)return;let $=D.snapshot?.tags||[],q=It($);if(q.length===0){s.innerHTML='<div class="empty-col" style="padding:14px;">暂无标签。可在右侧创建如“总单 / 架构 / 策划 / 编码 / 资产”等树形分类。</div>';return}s.innerHTML=q.map(({tag:u,depth:y})=>`
      <div class="tag-tree-row" style="padding-left:${y*16+8}px;">
        <div class="tag-tree-info">
          <span class="color-dot" style="background:${a(u.color)};"></span>
          <strong>${a(u.name)}</strong>
          ${u.defaultModel?`<span class="tag">${a(u.defaultModel)}</span>`:""}
          ${u.defaultVerifyPreset?`<span class="tag">${a(u.defaultVerifyPreset)}</span>`:""}
          ${u.defaultWorkflowId?`<span class="tag tag-wf">WF:${a(yt(u.defaultWorkflowId))}</span>`:""}
          ${u.defaultRequireWalkthrough===!0?'<span class="tag tag-warn">需WT</span>':u.defaultRequireWalkthrough===!1?'<span class="tag">免WT</span>':""}
        </div>
        <div class="action-bar">
          <button type="button" class="btn btn-sm" data-add-child="${u.id}">+子</button>
          <button type="button" class="btn btn-sm" data-edit-tag="${u.id}">改</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-tag="${u.id}">删</button>
        </div>
      </div>
    `).join("");let d=new Map((D.snapshot?.tags||[]).map(u=>[u.id,u]));s.querySelectorAll("[data-add-child]").forEach(u=>{u.onclick=()=>x(Number(u.dataset.addChild))}),s.querySelectorAll("[data-edit-tag]").forEach(u=>{u.onclick=()=>{let y=d.get(Number(u.dataset.editTag));y&&E(y)}}),s.querySelectorAll("[data-del-tag]").forEach(u=>{u.onclick=()=>{let y=Number(u.dataset.delTag);(async()=>{try{await e.deleteTag(y,L.value),A("标签已移除"),I===y&&x(),await t()}catch(O){A(`删除失败：${O.message}`)}})()}})},V=()=>{B?.destroy(),B=null,xe("tagModal")};return We({id:"tagModal",onClose:V}),document.getElementById("closeTagModalBtn").onclick=V,document.getElementById("resetTagFormBtn").onclick=()=>x(),f.onchange=()=>{H={},K(!1,f.value)},document.getElementById("seedDefaultTagsBtn").onclick=()=>{(async()=>{try{let $=await e.seedDefaultTags();A($.createdCount>0?`已补充导入 ${$.createdCount} 个默认标签`:"默认标签已全部存在，无需重复导入"),await t()}catch($){A(`导入默认标签失败：${$.message}`)}})()},r.addEventListener("submit",$=>{$.preventDefault(),(async()=>{try{let q=l.value?Number(l.value):null,d={name:o.value.trim(),color:k.getValue()||dn[0],description:p.value.trim(),sortOrder:Number(P.value)||0},u=B?.getValue()||"",y=f.value?zt({...H,...ht(W)}):void 0;I!==null?(q!==null?d.parentId=q:d.clearParentId=!0,u?d.defaultModel=u:d.clearDefaultModel=!0,m.value?d.defaultVerifyPreset=m.value:d.clearDefaultVerifyPreset=!0,g.value==="true"?d.defaultRequireWalkthrough=!0:g.value==="false"?d.defaultRequireWalkthrough=!1:d.clearDefaultRequireWalkthrough=!0,f.value?(d.defaultWorkflowId=f.value,y?d.defaultWorkflowInputs=y:d.clearDefaultWorkflowInputs=!0):(d.clearDefaultWorkflowId=!0,d.clearDefaultWorkflowInputs=!0),T.value.trim()?d.promptHint=T.value.trim():d.clearPromptHint=!0,await e.updateTag(I,d),A("标签已更新")):(q!==null&&(d.parentId=q),u&&(d.defaultModel=u),m.value&&(d.defaultVerifyPreset=m.value),g.value==="true"?d.defaultRequireWalkthrough=!0:g.value==="false"&&(d.defaultRequireWalkthrough=!1),f.value&&(d.defaultWorkflowId=f.value,y&&(d.defaultWorkflowInputs=y)),T.value.trim()&&(d.promptHint=T.value.trim()),await e.createTag(d),A("标签已创建")),x(),await t()}catch(q){A(`保存标签失败：${q.message}`)}})()}),{open($){D=$,x(),w(),Re("tagModal",{focusSelector:"#tagName"})},refresh($){D=$,n.classList.contains("hidden")||(B?.setState({boardState:$}),w())}}}function ai(e,t,n){let s=document.getElementById("taskModal"),r=document.getElementById("taskModalTitle"),i=document.getElementById("taskForm"),o=document.getElementById("inTitle"),l=document.getElementById("inDesc"),v=document.getElementById("inPriority"),p=document.getElementById("inMode"),c=document.getElementById("taskAutoMergeWrap"),m=document.getElementById("taskManualNotice"),g=document.getElementById("taskAiConfigWrap"),f=document.getElementById("taskWalkthroughWrap"),R=document.getElementById("taskWorkflowLockNotice"),W=document.getElementById("taskWorkflowWrap"),T=document.getElementById("inWorkflowId"),P=document.getElementById("inWorkflowMeta"),L=document.getElementById("inWorkflowInputsHost"),k=document.getElementById("inAutoMerge"),D=document.getElementById("inParentTask"),I=document.getElementById("taskTierShortcutHost"),B=document.getElementById("inAdapter"),C=document.getElementById("inModelSelectorHost"),h=document.getElementById("inPreset"),H=document.getElementById("inRequireWalkthrough"),F=document.getElementById("publishFieldWrap"),K=document.getElementById("inPublish"),Y=document.getElementById("tagPicker"),x=document.getElementById("depSearchInput"),E=document.getElementById("depShowDone"),w=document.getElementById("depSelectedChips"),V=document.getElementById("depPicker"),$=document.getElementById("submitTaskBtn"),q=document.getElementById("taskAddImgBtn"),d=document.getElementById("taskAddFileBtn"),u=document.getElementById("taskAttImageInput"),y=document.getElementById("taskAttFileInput"),O=document.getElementById("taskAttDropZone"),U=document.getElementById("taskAttEmptyHint"),b=document.getElementById("taskAttList"),M=null,S=null,_=new Set,Z=new Set,se=[],j=new Set,te=0,X=!1,oe=!1,pe=!1,z=!1,J=!1,ae=null,G=!0,ie="",ee=null,ue=[],re=[],de={},ke=0;H.onchange=()=>{pe=!0};let Se=()=>!!S?.workflowRunId,he=()=>!!(S&&(S.workflowRunId||!["Draft","Blocked","Queued"].includes(S.status))),Be=l.placeholder||"",Me=()=>{let ye=p.value==="Manual";m.classList.toggle("hidden",!ye),c.classList.toggle("hidden",ye),g.classList.toggle("hidden",ye),f.classList.toggle("hidden",ye),l.placeholder=ye?`面向人类的操作指引（支持 Markdown 标题、列表、代码块、勾选框等），例如：
## 操作步骤
1. 审核上游改动与数据库迁移脚本
2. 在控制台完成配置或推送受保护分支
3. 完成后点击「确认完成」并备注结果`:Be},Ae=async(ye=!0,me)=>{try{let Te=p.value==="Workflow",He=Se();if(R.classList.toggle("hidden",!He),p.disabled=he(),T.disabled=He,Me(),W.classList.toggle("hidden",!Te),!Te){P.textContent="",L.classList.add("hidden"),L.innerHTML="";return}let Ie=++ke;de=ye?{...de,...ht(L)}:{};let Ne=me!==void 0?me||"":T.value||S?.workflowId||"";Ne&&!Array.from(T.options).some(we=>we.value===Ne)&&(T.innerHTML=`<option value="">— 请选择工作流模板 —</option><option value="${a(Ne)}">${a(Ne)}</option>`,T.value=Ne);try{ue=await Lt(e,M?.activeRepositoryId)}catch{ue=[]}if(Ie!==ke)return;T.innerHTML=Ct(ue,Ne),T.value=Ne;let be=ue.find(we=>we.canonicalRef===Ne);if(P.textContent=be?[be.description,be.hasCommandVerify?"含 command 验证":""].filter(Boolean).join(" · "):Ne?"":"请选择要执行的工作流模板",!Ne){re=[],L.classList.add("hidden"),L.innerHTML="";return}L.classList.remove("hidden"),L.innerHTML='<div class="text-faint" style="font-size:11px;">正在加载工作流参数定义…</div>';try{re=await At(e,Ne)}catch{re=[]}if(Ie!==ke)return;L.innerHTML=_t(re,de,He,"task")}catch{}},Ue=()=>{Kt(I,M,{adapterName:B.value,model:ae||ee?.getValue()||""},{onSelectTier:(me,Te)=>{if(X=!0,G=!1,ae=me,Te.isConfigured){if(M?.adapters?.some(He=>He.name.toLowerCase()===Te.adapterName.toLowerCase())){let He=M.adapters.find(Ie=>Ie.name.toLowerCase()===Te.adapterName.toLowerCase()).name;B.value=He}N(B.value,Te.model)}else N(B.value,me),A(`${me.toUpperCase()} 档位尚未自定义，可在「用户配置」中绑定专属 Harness 与模型`);Ue()},onOpenTierConfig:n?()=>{n()}:void 0});let ye=I.querySelector(".tier-shortcut-bar");if(ye&&M){let me=nt(M),Te=M.config?.defaultModel||"pro",He=document.createElement("button");He.type="button",He.className=`btn btn-xs${G?" btn-primary":""}`,He.title=`跟随当前默认配置（${me} / ${Te}），默认配置变更时未开始工单会自动同步`,He.textContent=G?"✓ 跟随默认":"跟随默认",He.onclick=()=>{X=!0,G=!0,ae=null,B.value=me,N(me,Te)},ye.appendChild(He)}},Ce=()=>JSON.stringify({title:o.value,desc:l.value,priority:v.value,mode:p.value,workflowId:T.value,workflowInputs:p.value==="Workflow"?{...de,...ht(L)}:{},autoMerge:k.value,parent:D.value,adapter:B.value,model:ee?.getValue()||"",preset:h.value,walkthrough:H.checked,publish:K.checked,deps:[..._].sort((ye,me)=>ye-me),tags:[...Z].sort((ye,me)=>ye-me),attIds:se.map(ye=>ye.id)}),Ve=()=>s.classList.contains("hidden")?!1:te>0||j.size>0?!0:Ce()!==ie,$e=()=>{U.classList.toggle("hidden",se.length>0||te>0);let ye=te>0?`<span class="tag tag-wait">⏳ 正在上传 ${te} 个附件...</span>`:"";b.innerHTML=os(se,e)+ye,yn(b,se,e,{onRemovePending:async me=>{se=se.filter(Te=>Te.id!==me.id),$e(),j.has(me.id)&&(j.delete(me.id),await e.deleteAttachment(me.id).catch(()=>{}))}})},Ee=async ye=>{if(ye.length!==0){te+=ye.length,$e();try{let me=await Wn(ye,e,{maxCount:50,currentCount:se.length});for(let Te of me)se.push(Te),j.add(Te.id);me.length>0&&A(`已添加 ${me.length} 个附件`)}catch(me){A(`上传附件失败：${me.message}`)}finally{te=Math.max(0,te-ye.length),$e()}}};q.onclick=()=>{u.value="",u.click()},d.onclick=()=>{y.value="",y.click()},u.onchange=()=>{let ye=u.files?Array.from(u.files):[];ye.length>0&&Ee(ye)},y.onchange=()=>{let ye=y.files?Array.from(y.files):[];ye.length>0&&Ee(ye)},Qt(O,ye=>{Ee(ye)}),Qt(l,ye=>{Ee(ye)}),l.addEventListener("paste",ye=>{let me=vn(ye.clipboardData);me.length>0&&(ye.preventDefault(),Ee(me))});let N=(ye,me)=>{if(!M)return;let Te=M.modelsByAdapter?.[ye]||[],He=me||Te[0]?.modelId||"";ee?ee.setState({boardState:M,adapterName:ye,value:He}):ee=ft(C,{transport:e,boardState:M,adapterName:ye,value:He,allowEmpty:!1,includeTierOptions:!1,allowCustom:!0,allowSaveCustom:!0,onChange:()=>{X=!0,G=!1,ae=null,Ue()}}),Ue()},ne=()=>{if(!M)return;let ye=It(M.snapshot.tags||[]);if(ye.length===0){Y.innerHTML='<span class="task-id">暂无标签（可在顶部“标签管理”创建类型标签）</span>';return}Y.innerHTML=ye.map(({tag:me,depth:Te})=>{let He=Z.has(me.id)?"checked":"",Ie=[me.defaultModel?`模型:${me.defaultModel}`:"",me.defaultVerifyPreset?`验证:${me.defaultVerifyPreset}`:"",me.defaultWorkflowId?`工作流:${me.defaultWorkflowId}`:"",me.defaultRequireWalkthrough===!0?"需WT":me.defaultRequireWalkthrough===!1?"免WT":""].filter(Boolean).join(" · ");return`
        <label class="picker-row" style="padding-left:${Te*14+4}px;">
          <input type="checkbox" value="${me.id}" ${He} />
          <span class="color-dot" style="background:${a(me.color)};"></span>
          <span>${a(me.name)}</span>
          ${Ie?`<span class="task-id">(${a(Ie)})</span>`:""}
        </label>
      `}).join(""),Y.querySelectorAll('input[type="checkbox"]').forEach(me=>{me.onchange=()=>{let Te=Number(me.value);me.checked?Z.add(Te):Z.delete(Te),!S&&M&&ve(M.snapshot?.tags||[])}})},ve=ye=>{let me=new Map(ye.map(be=>[be.id,be])),Te=null,He=null,Ie=null,Je=null,Ne=null;for(let be of Z){let we=be,rt=new Set;for(;we&&!rt.has(we);){rt.add(we);let ze=me.get(we);if(!ze)break;!Te&&ze.defaultModel&&(Te=ze.defaultModel),!He&&ze.defaultVerifyPreset&&(He=ze.defaultVerifyPreset),!Je&&ze.defaultWorkflowId?(Je=ze.defaultWorkflowId,ze.defaultWorkflowInputs&&Object.keys(ze.defaultWorkflowInputs).length>0&&(Ne={...ze.defaultWorkflowInputs})):!Ne&&ze.defaultWorkflowInputs&&Object.keys(ze.defaultWorkflowInputs).length>0&&(Ne={...ze.defaultWorkflowInputs}),Ie===null&&typeof ze.defaultRequireWalkthrough=="boolean"&&(Ie=ze.defaultRequireWalkthrough),we=ze.parentId}}if(!X&&Te){let be=nn(Te);if(be&&M){G=!1,ae=be;let we=Dn(M,be);if(we.isConfigured){let rt=(M.adapters||[]).find(ze=>ze.name.toLowerCase()===we.adapterName.toLowerCase());rt&&(B.value=rt.name),N(B.value,we.model)}else N(B.value,Te)}else G=!1,ae=null,N(B.value,Te)}else if(!X&&!Te&&M){G=!0,ae=null;let be=nt(M);B.value=be,N(be,M.config?.defaultModel||"pro")}if(!oe&&He&&(h.value=He),!pe){let be=!!D.value;H.checked=be?!1:Ie!==null?Ie:!!M?.config?.requireWalkthroughByDefault}!z&&!J&&(Je?(p.value="Workflow",de=Ne?{...Ne}:{},Ae(!0,Je)):p.value==="Workflow"&&(p.value="AutoImplement",T.value="",de={},Ae(!1,"")))},ge=()=>{if(!M)return;let ye=M.snapshot?.tasks||[],me=new Map((M.snapshot?.tags||[]).map(be=>[be.id,be])),Te=new Map(ye.map(be=>[be.id,be])),He=x.value.trim().toLowerCase(),Ie=E.checked,Je=S?.id??-1;_.size===0?w.innerHTML='<span class="task-id">未选择前置工单</span>':(w.innerHTML=[..._].map(be=>{let we=Te.get(be),rt=we?`#${we.id} ${we.title}`:`#${be}`;return`<span class="chip">#${be} ${a(we?we.title.slice(0,22):"")}<button type="button" class="chip-x" data-remove-dep="${be}" title="${a(rt)}">×</button></span>`}).join(""),w.querySelectorAll("[data-remove-dep]").forEach(be=>{be.onclick=()=>{_.delete(Number(be.dataset.removeDep)),ge()}}));let Ne=ye.filter(be=>!be.isArchived&&be.id!==Je&&be.status!=="Cancelled").filter(be=>Ie||be.status!=="Done"||_.has(be.id)).filter(be=>{if(!He)return!0;let we=He.startsWith("#")?He.slice(1):He,rt=(be.tagIds||[]).map(ze=>me.get(ze)?.name||"").join(" ").toLowerCase();return String(be.id).includes(we)||be.title.toLowerCase().includes(He)||(st[be.status]||be.status).toLowerCase().includes(He)||rt.includes(He)}).sort((be,we)=>{let rt=be.status==="Done"?1:0,ze=we.status==="Done"?1:0;return rt!==ze?rt-ze:we.id-be.id});V.innerHTML=Ne.length>0?Ne.slice(0,80).map(be=>{let we=_.has(be.id)?"checked":"";return`
            <label class="picker-row">
              <input type="checkbox" value="${be.id}" ${we} />
              <span class="status-badge st-${a(be.status)}">${a(st[be.status]||be.status)}</span>
              <span class="task-key task-key-sm">#${be.id}</span>
              <span class="picker-text">${a(be.title)}</span>
            </label>
          `}).join(""):'<span class="task-id" style="padding:4px;">无匹配的前置工单</span>',V.querySelectorAll('input[type="checkbox"]').forEach(be=>{be.onchange=()=>{let we=Number(be.value);be.checked?_.add(we):_.delete(we),ge()}})};B.onchange=()=>{X=!0,G=!1,ae=null;let ye=B.value,me=ee?.getValue()||"",Te=M?.modelsByAdapter?.[ye]||[],He=Te.some(Ie=>Ie.modelId.toLowerCase()===me.toLowerCase());N(ye,He?me:Te[0]?.modelId||me)},h.onchange=()=>{oe=!0},p.onchange=()=>{z=!0,Ae(!0)},T.onchange=()=>{J=!0,de={},Ae(!1,T.value)},D.onchange=()=>{!S&&M&&ve(M.snapshot?.tags||[])},x.oninput=ge,E.onchange=ge;let Le=(ye,me,Te,He,Ie,Je)=>{M=ye,B.innerHTML=(ye.adapters||[]).map(we=>`<option value="${a(we.name)}">${a(we.displayName||we.name)} (${we.isAvailable?"就绪":"未连"})</option>`).join(""),B.value=He;let Ne=[...new Set(["default",...ye.config?.verifyPresets||[],"skip"])];h.innerHTML=Ne.map(we=>`<option value="${a(we)}">${we==="default"?"默认验证":we==="skip"?"跳过验证":a(we)}</option>`).join(""),h.value=Ne.includes(Je)?Je:"default";let be=(ye.snapshot?.tasks||[]).filter(we=>!we.isArchived&&we.id!==me&&we.status!=="Cancelled");D.innerHTML=['<option value="">（无父工单 / 顶层工单）</option>',...be.map(we=>`<option value="${we.id}">#${we.id} [${a(st[we.status]||we.status)}] ${a(we.title)}</option>`)].join(""),D.value=Te?String(Te):"",N(He,Ie),x.value="",E.checked=!1,ne(),ge()},_e=(ye,me=null,Te)=>{S=null,X=!1,oe=!1,pe=!1,z=!1,J=!1,G=!0,ae=null,_=new Set,Z=new Set,se=[],j=new Set,te=0,re=[],de={},r.textContent=me?`派发子工单（父工单 #${me}）`:"新建工单",$.textContent="创建工单",F.classList.remove("hidden"),i.reset(),v.value="50",p.value="AutoImplement",p.disabled=!1,T.disabled=!1,T.innerHTML='<option value="">— 请选择工作流模板 —</option>',T.value="",k.value=ye.config.autoMergeByDefault?"true":"false",H.checked=me?!1:!!ye.config.requireWalkthroughByDefault,K.checked=!0,Le(ye,null,me,nt(ye),ye.config.defaultModel||"pro","default"),Ae(!1,""),$e(),Te?.title&&(o.value=Te.title),Te?.description&&(l.value=Te.description),ie=Ce(),Re("taskModal",{focusSelector:"#inTitle"})},ot=(ye,me,Te)=>{if(S=me,X=!1,oe=!0,pe=!0,z=!0,J=!!me.workflowId,re=[],de=me.workflowInputs?{...me.workflowInputs}:{},G=me.modelSource==="default",ae=me.modelSource?.startsWith("tier:")?nn(me.modelSource.slice(5)):null,_=new Set(me.dependencyIds||[]),Z=new Set(me.tagIds||[]),se=Te?[...Te]:[],j=new Set,te=0,r.textContent=`编辑工单 #${me.id} · r${me.revision??1}`,$.textContent="保存修改",F.classList.add("hidden"),o.value=me.title,l.value=me.description,v.value=String(me.priority),!Array.from(p.options).some(Je=>Je.value===me.executionMode)&&me.executionMode){let Je=document.createElement("option");Je.value=me.executionMode,Je.textContent=me.executionMode,Je.hidden=!0,p.appendChild(Je)}p.value=me.executionMode||"AutoImplement";let Ie=me.workflowId||"";if(T.innerHTML=Ie?`<option value="">— 请选择工作流模板 —</option><option value="${a(Ie)}">${a(Ie)}</option>`:'<option value="">— 请选择工作流模板 —</option>',T.value=Ie,k.value=me.autoMerge?"true":"false",H.checked=!!me.requireWalkthrough,Le(ye,me.id,me.parentTaskId??null,me.adapterName,me.model,me.verifyPreset),Ae(!0,Ie),$e(),ie=Ce(),Re("taskModal",{focusSelector:"#inTitle"}),!Te){let Je=me.id;e.getTask(Je).then(Ne=>{if(S?.id===Je&&Ne?.detail?.attachments){let be=se.filter(we=>j.has(we.id));se=[...Ne.detail.attachments,...be],$e(),ie=Ce()}}).catch(()=>{})}},jt=()=>{let ye=[...j];j.clear();for(let me of ye)e.deleteAttachment(me).catch(()=>{})},mt=()=>{jt(),ee?.destroy(),ee=null,xe("taskModal"),S=null,se=[]};return We({id:"taskModal",onClose:mt,hasUnsavedChanges:Ve,unsavedMessage:"工单表单存在未保存的修改或附件，已阻止误触关闭（可点“取消”放弃）"}),document.getElementById("closeTaskModalBtn").onclick=mt,document.getElementById("cancelTaskModalBtn").onclick=mt,i.addEventListener("submit",ye=>{ye.preventDefault(),(async()=>{try{let me=B.value,Te=ee?.getValue()||"",He=p.value==="Manual",Ie=!!ee?.isCustomValue(),Je=!!ee?.shouldSaveCustom();if(!He&&!Te){A("请选择或输入有效的模型 ID");return}if(!He&&Ie&&Je&&await e.saveModel(me,Te,Te,"开单时保存的自定义模型"),te>0){A("请等待附件上传完成后再提交");return}let Ne=D.value,be=Ne?Number(Ne):void 0,we=se.map(Ht=>Ht.id),rt=Se();if(p.value==="Workflow"&&!T.value&&!rt){A("选择工作流编排模式时必须指定工作流模板");return}let ze;if(!rt&&p.value==="Workflow"&&T.value){let Ht={...de,...ht(L)};for(let In of re)if(In.required&&!(Ht[In.name]??"").trim()){A(`请填写工作流必填参数：${In.name}`);return}ze=zt(Ht)}let Ge={title:o.value.trim(),description:l.value.trim(),priority:Number(v.value),executionMode:p.value,autoMerge:k.value==="true",requireWalkthrough:H.checked,verifyPreset:h.value,dependencyIds:[..._],tagIds:[...Z],attachmentIds:we};if(S)rt||he()?delete Ge.executionMode:p.value==="Workflow"&&T.value?(Ge.workflowId=T.value,ze?Ge.workflowInputs=ze:S.workflowInputs&&Object.keys(S.workflowInputs).length>0&&(Ge.clearWorkflowInputs=!0)):(S.workflowId&&(Ge.clearWorkflowId=!0),S.workflowInputs&&Object.keys(S.workflowInputs).length>0&&(Ge.clearWorkflowInputs=!0)),X&&(G?Ge.useDefaultModel=!0:ae?(Ge.adapterName="auto",Ge.model=ae):(Ge.adapterName=me,Ge.model=Te)),be?Ge.parentTaskId=be:Ge.clearParentTaskId=!0,["Draft","Blocked","Queued","Failed"].includes(S.status)||S.executionMode==="Manual"&&S.status==="Waiting"&&S.waitKind==="HumanAction"||delete Ge.dependencyIds,typeof S.revision=="number"&&S.revision>0&&(Ge.expectedRevision=S.revision),await e.updateTask(S.id,Ge),j.clear(),A(`工单 #${S.id} 已保存修改`);else{G||(ae?(Ge.adapterName="auto",Ge.model=ae):X&&(Ge.adapterName=me,Ge.model=Te)),be&&(Ge.parentTaskId=be),p.value==="Workflow"&&T.value&&(Ge.workflowId=T.value,ze&&(Ge.workflowInputs=ze)),Ge.publishImmediately=K.checked;let Ht=await e.createTask(Ge);j.clear(),A(`已创建工单 #${Ht.id}`)}mt(),await t()}catch(me){await gt(me,{actionLabel:S?`保存工单 #${S.id}`:"保存工单",onRefresh:async()=>{mt(),await t()}})||A(`操作失败：${me.message}`)}})()}),{openCreate:_e,openEdit:ot,refresh:ye=>{M=ye,s.classList.contains("hidden")||(ee?.setState({boardState:ye}),Ue())},close:mt}}function oi(e,t){let n=document.getElementById("testProfilerBody"),s=document.getElementById("profTabRadarBtn"),r=document.getElementById("profTabSlowBtn"),i=document.getElementById("profTabSmartBtn"),o=document.getElementById("profRefreshBtn"),l=document.getElementById("closeTestProfilerBtn"),v="radar",p=null,c=null,m=null,g="",f="",R=!1,W="Tools/Testing/SmartTest.json",T=!1,P=()=>{s.classList.toggle("active",v==="radar"),r.classList.toggle("active",v==="slow"),i.classList.toggle("active",v==="smart")},L=()=>{if(P(),T&&!p&&v!=="smart"){n.innerHTML='<div class="empty-col" style="padding:28px;">正在加载测试性能画像与瓶颈诊断...</div>';return}v==="radar"?k():v==="slow"?D():I()},k=()=>{if(!p){n.innerHTML='<div class="empty-col" style="padding:24px;">暂无历史性能画像，运行一次托管测试后将自动采集 .trx / JUnit / go-json 数据。</div>';return}let F=p.latestProfile,K=p.activeDiagnostics||[],Y=p.recentRuns||[],x=(p.flakyTests||[]).filter(U=>U.flakyTransitions>0).length,E=F?`${Number(F.effectiveParallelism??0).toFixed(2)}x (${Math.round(Number(F.parallelismEfficiencyRatio??0)*100)}%)`:"-",w=F?Qe(F.wallDurationMs):"-",V=F?`${F.totalCases} 项（${F.failedCases} 失败）`:"暂无明细",$=K.length>0?K.map(U=>`
            <div class="prof-diag-card ${U.severity==="Error"?"prof-diag-err":U.severity==="Warning"?"prof-diag-warn":"prof-diag-info"}">
              <div class="prof-diag-head">
                <span class="tag">${a(U.code)}</span>
                <strong>${a(U.title)}</strong>
              </div>
              <div class="prof-diag-msg">${a(U.message)}</div>
              ${U.suggestion?`<div class="prof-diag-sug">💡 ${a(U.suggestion)}</div>`:""}
            </div>
          `).join(""):'<div class="banner" style="margin-bottom:10px;">✓ 当前未发现明显的分片失衡、串行瓶颈或耗时回归告警。</div>',q=Array.isArray(F?.stepProfiles)?F.stepProfiles:[],d=F&&q.length>0?`
        <div class="prof-section-head"><span>最近一轮步骤并行度画像（#${F.taskId} · ${a(F.runId)}）</span></div>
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
              ${q.map(U=>`
                <tr class="${U.isSerialBottleneck?"is-bottleneck-row":""}">
                  <td title="${a(U.stepCommand)}">${U.isSerialBottleneck?"⚠ ":""}${a(U.shortLabel)}</td>
                  <td>${a(Qe(U.wallDurationMs))}</td>
                  <td>${U.cumulativeCaseDurationMs>0?a(Qe(U.cumulativeCaseDurationMs)):"-"}</td>
                  <td>${U.allocatedCores} 核</td>
                  <td>${(U.effectiveParallelism??0)>0?`${Number(U.effectiveParallelism??0).toFixed(2)}x`:"-"}</td>
                  <td>${U.totalCases>0?`${U.totalCases}${U.failedCases>0?` (${U.failedCases}失)`:""}`:"-"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:"",u=Math.max(1,...Y.map(U=>U.wallDurationMs)),y=Y.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>近期运行耗时趋势（近 ${Y.length} 次）</span></div>
        <div class="prof-trend-list">
          ${Y.slice().reverse().map(U=>{let b=Math.max(4,Math.round(U.wallDurationMs/u*100));return`
              <div class="prof-trend-row">
                <span class="mono" style="min-width:92px;">#${U.taskId} · ${a(U.verifyPreset)}</span>
                <div class="prof-bar-track"><div class="prof-bar-fill ${U.failedCases>0?"is-fail":""}" style="width:${b}%;"></div></div>
                <span class="mono" style="min-width:110px;text-align:right;">${a(Qe(U.wallDurationMs))} · ${Number(U.effectiveParallelism??0).toFixed(1)}x</span>
              </div>
            `}).join("")}
        </div>
      `:"";n.innerHTML=`
      <div class="prof-kpi-grid">
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">最近挂钟耗时</div>
          <div class="prof-kpi-val">${a(w)}</div>
          <div class="prof-kpi-sub">${a(V)}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">有效并行度</div>
          <div class="prof-kpi-val">${a(E)}</div>
          <div class="prof-kpi-sub">${F?`配额 ${F.allocatedCores} 核`:"等待首次报告"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">活跃瓶颈告警</div>
          <div class="prof-kpi-val">${K.length}</div>
          <div class="prof-kpi-sub">${p.configHealth?.hotReloaded?"已热重载配置":"配置同步中"}</div>
        </div>
        <div class="prof-kpi-card">
          <div class="prof-kpi-label">波动不稳定用例</div>
          <div class="prof-kpi-val">${x}</div>
          <div class="prof-kpi-sub">跨次通败翻转计数</div>
        </div>
      </div>

      <div class="prof-section-head">
        <span>诊断告警与优化建议</span>
        <button type="button" class="btn btn-primary btn-xs" id="profCreateOptTaskBtn">+ 基于瓶颈新建优化工单</button>
      </div>
      <div class="stack-sm">${$}</div>
      ${d}
      ${y}
    `;let O=document.getElementById("profCreateOptTaskBtn");O&&(O.onclick=()=>{let U=[];if(K.length>0){U.push("## 检测到的测试瓶颈告警");for(let b of K)U.push(`- [${b.code}] ${b.title}: ${b.message}${b.suggestion?`（建议：${b.suggestion}）`:""}`);U.push("")}if((p?.slowestSuites||[]).length>0){U.push("## Top 慢测试套件/类");for(let b of(p?.slowestSuites||[]).slice(0,8))U.push(`- ${b.suiteKey}: 中位 ${(b.medianDurationMs/1e3).toFixed(1)}s（占比 ${b.sharePercent}% / ${b.caseCount} 用例）`)}H(),t("优化高耗时测试套件与并行分片效率",U.join(`
`)||"基于 AgentBoard 测试画像分析并优化慢测与串行瓶颈。")})},D=()=>{let F=p?.slowestSuites||[],K=p?.latestProfile?.topSlowCases||[],Y=p?.flakyTests||[],x=p?.configHealth||c?.configHealth,E=x?.advisorySlowClassMs??3e4,w=x?.advisorySlowCaseMs??5e3,V=F.length>0?`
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
              ${F.map(d=>{let u=d.deltaVsBaselineMs?`${d.deltaVsBaselineMs>0?"+":""}${Qe(d.deltaVsBaselineMs)}`:"-",y=(d.deltaVsBaselineMs??0)>2e3?'style="color:var(--warn);font-weight:600;"':"",O=d.latestDurationMs>0?d.latestDurationMs:d.medianDurationMs,U=E>0&&O>=E,b=U?`<span class="prof-slow-badge" title="超过慢类告警阈值 ${a(Qe(E))}">慢类短板</span>`:"";return`
                  <tr class="${U?"is-bottleneck-row":""}">
                    <td class="mono">${a(d.suiteKey)}${b}</td>
                    <td>${a(Qe(d.medianDurationMs))}</td>
                    <td>${a(Qe(d.latestDurationMs))}</td>
                    <td ${y}>${a(u)}</td>
                    <td>${d.caseCount}</td>
                    <td>${Number(d.sharePercent??0).toFixed(1)}%</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:'<div class="empty-col">尚未采集到套件级耗时记录。</div>',$=K.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>最近一次运行最慢单用例 (Top ${K.length})</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>测试类 / 套件</th><th>用例名</th><th>耗时</th><th>结果</th></tr>
            </thead>
            <tbody>
              ${K.map(d=>{let u=w>0&&d.durationMs>=w,y=u?`<span class="prof-slow-badge" title="超过超慢单用例阈值 ${a(Qe(w))}">超慢用例</span>`:"";return`
                  <tr class="${u?"is-bottleneck-row":""}">
                    <td class="mono">${a(d.suiteKey)}</td>
                    <td class="mono">${a(d.caseName)}${y}</td>
                    <td>${a(Qe(d.durationMs))}</td>
                    <td>${a(d.outcome)}</td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:"",q=Y.length>0?`
        <div class="prof-section-head" style="margin-top:12px;"><span>并发不稳定与频繁失败用例追踪</span></div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>用例</th><th>翻脸次</th><th>通 / 败</th><th>最新摘要</th></tr>
            </thead>
            <tbody>
              ${Y.map(d=>`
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
      ${V}
      ${$}
      ${q}
    `},I=()=>{let F=c?.configHealth||p?.configHealth,K=F?`${F.status}${F.hotReloaded?" · 已热重载":""}`:"未检测",Y=c?.previewSteps||[],x=(m?.projectGraph?.length?m.projectGraph:c?.projectGraph)||[],E=m?JSON.stringify(m.recommendedSmartTest,null,2):"";n.innerHTML=`
      <div class="prof-diag-card prof-diag-info" style="margin-bottom:10px;">
        <div class="prof-diag-head">
          <strong>当前仓库智能测试健康状态：${a(K)}</strong>
          ${F?.preset?`<span class="tag">preset: ${a(F.preset)}</span>`:""}
          ${F?.dynamicShardingEnabled?'<span class="tag tag-hash">动态装箱已开启</span>':""}
        </div>
        <div class="prof-diag-msg mono">
          主配置：${a(F?.configSourcePath||"无磁盘 .agentboard.json")} · 外置分片：${a(F?.externalSmartTestPath||"未独立外置")}
        </div>
        ${F?.warnings?.length?`<div class="prof-diag-sug" style="color:var(--warn);">⚠ ${F.warnings.map(a).join("；")}</div>`:""}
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
          <input id="profForceFullCb" type="checkbox" ${R?"checked":""} />
          <span>强制全量</span>
        </label>
        <div class="action-bar" style="padding-top:16px;">
          <button type="button" class="btn btn-sm" id="profRunPreviewBtn">预览展开步骤</button>
          <button type="button" class="btn btn-primary btn-sm" id="profGenerateDraftBtn">自动扫描生成方案</button>
        </div>
      </div>

      ${Y.length>0?`
        <div class="prof-section-head" style="margin-top:10px;">
          <span>预览展开结果（共 ${Y.length} 步${c?.detectedPreset?` · 识别生态 ${a(c.detectedPreset)}`:""}）</span>
        </div>
        <div class="prof-table-wrap">
          <table class="prof-table">
            <thead>
              <tr><th>#</th><th>标签</th><th>并行批次 / 核配额</th><th>展开命令</th></tr>
            </thead>
            <tbody>
              ${Y.map(y=>`
                <tr>
                  <td>${y.index}</td>
                  <td>${a(y.shortLabel)}</td>
                  <td class="mono">${y.parallelBatchId?a(y.parallelBatchId):"串行"}${y.overrideMaxCpuCores?` · ${y.overrideMaxCpuCores}核(off=${y.overrideCoreStartOffset??0})`:""}</td>
                  <td class="mono" style="word-break:break-all;">${a(y.command)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `:""}

      ${x.length>0?`
        <div class="prof-section-head" style="margin-top:10px;"><span>自动解析的项目依赖图（${x.length} 个模块）</span></div>
        <div class="prof-table-wrap" style="max-height:160px;">
          <table class="prof-table">
            <thead><tr><th>模块</th><th>类型</th><th>目录前缀</th><th>受影响测试</th></tr></thead>
            <tbody>
              ${x.slice(0,20).map(y=>{let O=Array.isArray(y.coveredTestIds)?y.coveredTestIds:[];return`
                  <tr>
                    <td><strong>${a(y.name)}</strong></td>
                    <td>${y.isTestProject?"🧪 测试":"源码"}</td>
                    <td class="mono">${a(y.directoryPrefix||y.relativePath)}</td>
                    <td class="mono">${O.length>0?a(O.join(", ")):"-"}</td>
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
            <input id="profWritePathInput" type="text" class="mono" value="${a(W)}" style="width:210px;padding:3px 7px;font-size:11.5px;" />
            <button type="button" class="btn btn-sm" id="profCopyDraftBtn">复制 JSON</button>
            <button type="button" class="btn btn-primary btn-sm" id="profWriteDraftBtn">写入仓库文件</button>
          </div>
        </div>
        ${(m.notes||[]).length>0?`<div class="banner" style="margin-bottom:6px;font-size:11.5px;">${(m.notes||[]).map(a).join("<br>")}</div>`:""}
        <pre class="log-file-pre mono" style="max-height:220px;">${a(E)}</pre>
      `:""}
    `;let w=document.getElementById("profPresetSelect");w.value=g,w.onchange=()=>{g=w.value};let V=document.getElementById("profChangedPathsInput");V.onchange=()=>{f=V.value};let $=document.getElementById("profForceFullCb");$.onchange=()=>{R=$.checked},document.getElementById("profRunPreviewBtn").onclick=()=>{C()},document.getElementById("profGenerateDraftBtn").onclick=()=>{h(!1)};let q=document.getElementById("profWritePathInput");q&&(q.onchange=()=>{W=q.value.trim()||"Tools/Testing/SmartTest.json"});let d=document.getElementById("profCopyDraftBtn");d&&E&&(d.onclick=()=>{Oe(E,"已复制推荐 SmartTest JSON")});let u=document.getElementById("profWriteDraftBtn");u&&(u.onclick=()=>{(async()=>{let y=(q?.value||W).trim()||"Tools/Testing/SmartTest.json";await Fe(`确定将自动生成的推荐分片配置写入仓库文件 ${y} 吗？`,"写入 SmartTest 配置文件","确认写入")&&await h(!0,y)})()})},B=async()=>{T=!0;try{L(),p=await e.getTestProfiler(15,15)}catch(F){A(`加载测试性能画像失败：${F.message}`)}finally{T=!1;try{L()}catch(F){A(`渲染测试性能画像失败：${F.message}`)}}},C=async()=>{try{let F=f.split(/[,;\n]/).map(K=>K.trim()).filter(Boolean);c=await e.previewSmartTest({preset:g||void 0,changedPaths:F.length>0?F:void 0,forceFull:R}),L()}catch(F){A(`预览智能分片失败：${F.message}`)}},h=async(F,K)=>{try{m=await e.generateSmartTest({preset:g||void 0,writeFile:F,outputPath:K||W}),F?(A(m.writtenFilePath?`已写入 ${m.writtenFilePath}`:"已写入推荐配置文件"),await C()):L()}catch(Y){A(`生成推荐分片配置失败：${Y.message}`)}},H=()=>{xe("testProfilerModal")};return We({id:"testProfilerModal",onClose:H}),l.onclick=H,o.onclick=()=>{v==="smart"?C():B()},s.onclick=()=>{v="radar",L()},r.onclick=()=>{v="slow",L()},i.onclick=()=>{v="smart",L(),c||C()},{open:async()=>{v="radar",Re("testProfilerModal"),await B()},reset:()=>{p=null,c=null,m=null},close:H}}var vl=new Set(["Draft","Blocked","Queued"]),yl=new Set(["Planning","Running","Waiting","MergeQueued"]),bl=new Set(["Done","Cancelled"]),ii=8,ct=null;function Tn(e){ct&&ct.container===e&&(e.removeEventListener("scroll",ct.onScroll),e.removeEventListener("click",ct.onClick),e.removeEventListener("keydown",ct.onKeyDown),ct.resizeObserver&&ct.resizeObserver.disconnect(),ct.scrollRafId!==null&&window.cancelAnimationFrame(ct.scrollRafId),ct.measureRafId!==null&&window.cancelAnimationFrame(ct.measureRafId),ct=null),delete e.dataset.vboardMounted}function ui(e,t){let n=ct;if(!n||n.container!==e)return;let s=n.items.findIndex(i=>i.kind==="section-head"&&i.section===t);if(s<0)return;let r=Math.max(0,(n.offsets[s]??0)-8);e.scrollTo({top:r,behavior:"smooth"})}function Xs(e,t){let n=ct;if(!n||n.container!==e)return!1;let s=n.items.findIndex(l=>l.kind==="task-row"&&l.task.id===t);if(s<0)return!1;let r=n.offsets[s]??0,i=e.clientHeight||window.innerHeight||640,o=Math.max(0,r-Math.round(i*.25));return e.scrollTo({top:o,behavior:"smooth"}),_n(n,!1),!0}function pi(e,t,n,s){let{snapshot:r,mergeQueue:i}=t,o=Array.isArray(r?.tasks)?r.tasks:[],l=Array.isArray(r?.tags)?r.tags:[],v=new Map(l.map(u=>[u.id,u])),p=new Map;for(let u of r?.scheduledTasks||[])if(u.hasOverlapWarning&&u.lastTaskId){let y=p.get(u.lastTaskId)||[];y.push(u),p.set(u.lastTaskId,y)}let c=new Set(r?.staleSessionTaskIds||[]),m=r?.sessionActivities||{},g=r?.unreadMessageCounts||{},f=Bl(o,r?.subtaskProgressByTaskId),R=uo(t.testQueue),W=po(i),T=i?.active??null,P=new Map(o.map(u=>[u.id,u])),L=r?.statusEnteredAtUtcByTaskId||{},k={boardState:t,taskById:P,tagById:v,blockingSchedulesByTaskId:p,staleSet:c,sessionActivities:m,unreadCounts:g,subtaskProgressMap:f,testRunByTaskMap:R,mergeEntryByTaskMap:W,activeMerge:T,statusEnteredAtByTask:L,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds},D=u=>!u.isArchived&&(u.status==="Failed"||u.status==="PlanReady"||u.status==="Waiting"&&(u.waitKind==="WorkflowApproval"||u.waitKind==="HumanAction")),I=o.filter(D).sort((u,y)=>{let O=li(u,L),U=li(y,L);return O-U||u.id-y.id}),B=o.filter(u=>!u.isArchived&&!D(u)),C=di(B),h=ci(C),H=B.filter(u=>vl.has(u.status)).length,F=B.filter(u=>yl.has(u.status)).length,K=B.filter(u=>bl.has(u.status)).length,Y=B.filter(u=>u.status==="Done").map(u=>u.id),x=o.filter(u=>!!u.isArchived),E=n.archivedSectionExpanded?x.length:r.archivedTaskCount??x.length,w=n.archivedSectionExpanded?di(x,"desc"):[],V=ci(w),$=wl(e,k,s),q=e.clientWidth||window.innerWidth||1024;$.lastContainerWidth>0&&Math.abs(q-$.lastContainerWidth)>12&&$.measuredHeights.clear(),$.lastContainerWidth=q,$.ctx=k,$.callbacks=s,$.mainParentIds=h,$.archivedParentIds=V,$.doneIds=Y,$.sectionTaskIds={attention:I.map(u=>u.id),main:B.map(u=>u.id),archived:n.archivedSectionExpanded?x.map(u=>u.id):[]};let d=kl({attentionTasks:I,mainTasksCount:B.length,mainForest:C,mainParentIds:h,notStartedCount:H,inProgressCount:F,completedCount:K,doneIds:Y,archivedCountDisplay:E,archivedForest:w,archivedParentIds:V,archivedExpanded:n.archivedSectionExpanded,collapsedTaskIds:n.collapsedTaskIds,selectedTaskIds:n.selectedTaskIds,sectionTaskIds:$.sectionTaskIds,containerWidth:q});$.orderedVisibleTaskIds=d.filter(u=>u.kind==="task-row").map(u=>u.task.id),$.items=d,Zs($),_n($,!0)}function wl(e,t,n){if(ct&&ct.container===e&&e.dataset.vboardMounted==="1")return ct;Tn(e),e.className="board-vertical",e.dataset.vboardMounted="1",e.innerHTML=`
    <div class="vboard-spacer">
      <div class="vboard-window"></div>
    </div>
  `;let s=e.querySelector(".vboard-spacer"),r=e.querySelector(".vboard-window"),i={container:e,spacerEl:s,windowEl:r,items:[],offsets:[0],totalHeight:0,measuredHeights:new Map,lastContainerWidth:e.clientWidth||window.innerWidth||1024,lastRenderStart:-1,lastRenderEnd:-1,ctx:t,callbacks:n,mainParentIds:[],archivedParentIds:[],doneIds:[],sectionTaskIds:{attention:[],main:[],archived:[]},orderedVisibleTaskIds:[],scrollRafId:null,measureRafId:null,resizeObserver:null,onScroll:()=>{i.scrollRafId===null&&(i.scrollRafId=window.requestAnimationFrame(()=>{i.scrollRafId=null,_n(i,!1)}))},onClick:o=>Tl(o,i),onKeyDown:o=>Ml(o,i)};return e.addEventListener("scroll",i.onScroll,{passive:!0}),e.addEventListener("click",i.onClick),e.addEventListener("keydown",i.onKeyDown),typeof ResizeObserver<"u"&&(i.resizeObserver=new ResizeObserver(()=>{let o=e.clientWidth||0;o>0&&Math.abs(o-i.lastContainerWidth)>12?(i.lastContainerWidth=o,i.measuredHeights.clear(),Zs(i),_n(i,!0)):_n(i,!1)}),i.resizeObserver.observe(e)),ct=i,i}function kl(e){let t=[],{attentionTasks:n,mainTasksCount:s,mainForest:r,mainParentIds:i,notStartedCount:o,inProgressCount:l,completedCount:v,doneIds:p,archivedCountDisplay:c,archivedForest:m,archivedParentIds:g,archivedExpanded:f,collapsedTaskIds:R,selectedTaskIds:W,sectionTaskIds:T,containerWidth:P}=e,L=B=>{let C=T[B]||[];if(C.length===0)return"";let h=C.filter(K=>W.has(K)).length,H=h>0&&h===C.length,F=h>0&&h<C.length;return`
      <label class="section-select-wrap" data-section-select-wrap="${B}" title="${H?"取消全选本分区工单":`全选本分区全部 ${C.length} 条工单`}">
        <input type="checkbox" class="section-select-check${F?" is-partial":""}" data-section-select="${B}" ${H?"checked":""} />
      </label>
    `},k=n.filter(B=>B.status==="Failed").length,D=n.filter(B=>B.status==="PlanReady").length;t.push({kind:"section-head",key:"head:attention",section:"attention",estimatedHeight:46,isSolo:!1,hasItems:n.length>0,isCollapsed:!1,html:`
      <div class="board-section-head">
        <div class="board-section-title-group">
          ${L("attention")}
          <span class="section-accent-pip is-attention"></span>
          <h2 class="board-section-title">需介入 · 待审核</h2>
          <span class="section-count ${n.length>0?"is-alert":""}">${n.length}</span>
          ${k>0?`<span class="tag tag-err">需介入 ${k}</span>`:""}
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
          ${p.length>0?`
            <button type="button" class="btn btn-sm" id="bulkArchiveDoneBtn" title="将当前全部已完成工单（含子单）归档">
              ${fe("archive",13)}<span>归档已完成 (${p.length})</span>
            </button>
          `:""}
        </div>
      </div>
    `});let I=ri(r,R);if(I.length===0?t.push({kind:"section-empty",key:"empty:main",section:"main",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无未开始、进行中或已完成工单</span></div>'}):I.forEach((B,C)=>{t.push({kind:"task-row",key:`task:main:${B.node.task.id}`,section:"main",task:B.node.task,depth:B.depth,hasChildren:B.hasChildren,isExpanded:B.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:B.node.parentInSameSection,isLastInSection:C===I.length-1,estimatedHeight:Ys(B.node.task,P)})}),t.push({kind:"section-gap",key:"gap:after-main",estimatedHeight:14}),t.push({kind:"section-head",key:"head:archived",section:"archived",estimatedHeight:f?48:44,isSolo:!f,hasItems:f&&m.length>0,isCollapsed:!f,html:`
      <div id="archivedSection" class="board-section-head board-section-head-clickable" data-action="toggle-archived-section" role="button" tabindex="0" aria-expanded="${f?"true":"false"}">
        <div class="board-section-title-group">
          ${f?L("archived"):""}
          <span class="section-collapse-caret">${fe(f?"chevron-down":"chevron-right",15)}</span>
          <span class="section-accent-pip is-archived"></span>
          <h2 class="board-section-title">已归档</h2>
          <span class="section-count">${c}</span>
          <span class="text-faint">${f?"按父子关系 · 顶层按单号倒序":"默认收起 · 点击展开历史工单"}</span>
        </div>
        <div class="board-section-actions">
          ${f&&g.length>0?`
            <button type="button" class="btn btn-ghost btn-xs" id="expandAllArchivedTreeBtn">${fe("chevron-down",12)}<span>展开</span></button>
            <button type="button" class="btn btn-ghost btn-xs" id="collapseAllArchivedTreeBtn">${fe("chevron-right",12)}<span>收起</span></button>
          `:""}
        </div>
      </div>
    `}),f){let B=ri(m,R);B.length===0?t.push({kind:"section-empty",key:"empty:archived",section:"archived",estimatedHeight:42,isLastInSection:!0,html:'<div class="section-empty-inline"><span>暂无匹配的已归档工单</span></div>'}):B.forEach((C,h)=>{t.push({kind:"task-row",key:`task:arch:${C.node.task.id}`,section:"archived",task:C.node.task,depth:C.depth,hasChildren:C.hasChildren,isExpanded:C.isExpanded,isTreeSection:!0,showEnteredWait:!1,parentInSameSection:C.node.parentInSameSection,isLastInSection:h===B.length-1,estimatedHeight:Ys(C.node.task,P)})})}return t}function Ys(e,t){let n=e.status==="Failed"&&!!e.lastError||e.status==="PlanReady"&&!!e.planSummary;return t<=720?n?122:106:t<=1080?n?96:80:n?68:52}function Zs(e){let t=new Array(e.items.length+1);t[0]=0;for(let n=0;n<e.items.length;n++){let s=e.items[n],r=e.measuredHeights.get(s.key)??s.estimatedHeight;t[n+1]=t[n]+r}e.offsets=t,e.totalHeight=t[e.items.length]??0,e.spacerEl.style.height=`${Math.max(0,Math.round(e.totalHeight))}px`}function $l(e,t,n){if(n<=0)return 0;let s=0,r=n-1;for(;s<r;){let i=s+r+1>>1;e[i]<=t?s=i:r=i-1}return s}function _n(e,t){let n=e.items.length;if(n===0){e.windowEl.innerHTML="",e.lastRenderStart=-1,e.lastRenderEnd=-1;return}let s=Math.max(0,e.container.scrollTop),r=Math.max(200,e.container.clientHeight||window.innerHeight||640),i=s+r,o=$l(e.offsets,s,n),l=o;for(;l<n-1&&e.offsets[l+1]<i;)l++;let v=Math.max(0,o-ii),p=Math.min(n-1,l+ii);if(!t&&v===e.lastRenderStart&&p===e.lastRenderEnd)return;e.lastRenderStart=v,e.lastRenderEnd=p;let c=[];for(let g=v;g<=p;g++)c.push(xl(e.items[g],e.ctx));let m=e.offsets[v]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(m)}px, 0)`,e.windowEl.innerHTML=c.join(""),rn(),Sl(e,v)}function Sl(e,t){e.measureRafId!==null&&window.cancelAnimationFrame(e.measureRafId),e.measureRafId=window.requestAnimationFrame(()=>{e.measureRafId=null;let n=e.windowEl.children;if(!n.length)return;let s=e.offsets[t]??0,r=!1;for(let l=0;l<n.length;l++){let v=n[l],p=v.dataset.vkey;if(!p)continue;let c=v.offsetHeight;if(c>0){let m=e.measuredHeights.get(p);(m===void 0||Math.abs(m-c)>=1)&&(e.measuredHeights.set(p,c),r=!0)}}if(!r)return;Zs(e);let i=e.offsets[t]??0;e.windowEl.style.transform=`translate3d(0, ${Math.round(i)}px, 0)`;let o=i-s;e.container.scrollTop>0&&Math.abs(o)>=1&&Math.abs(o)<160&&(e.container.scrollTop=Math.max(0,e.container.scrollTop+o))})}function xl(e,t){if(e.kind==="section-gap")return`<div class="vrow-section-gap" data-vkey="${a(e.key)}"></div>`;if(e.kind==="section-head"){let l=`vsec-${e.section}`,v=e.isSolo?"is-last-in-section":"",p=e.hasItems?"is-has-items":"is-empty",c=e.isCollapsed?"is-collapsed":"";return`<div class="vrow-item vrow-section-head ${l} ${p} ${c} ${v}" data-vkey="${a(e.key)}">${e.html}</div>`}if(e.kind==="section-empty"){let l=`vsec-${e.section}`,v=e.isLastInSection?"is-last-in-section":"";return`<div class="vrow-item vrow-section-empty ${l} ${v}" data-vkey="${a(e.key)}">${e.html}</div>`}let n=Math.min(e.depth,6),s="";for(let l=0;l<n;l++)s+='<span class="vtree-guide" aria-hidden="true"></span>';let r=Il(e.task,t,{depth:e.depth,hasChildren:e.hasChildren,isExpanded:e.isExpanded,isTreeSection:e.isTreeSection,showEnteredWait:e.showEnteredWait,parentInSameSection:e.parentInSameSection}),i=`vsec-${e.section}`,o=e.isLastInSection?"is-last-in-section":"";return`
    <div class="vrow-item vrow-task-wrap ${i} ${o}" data-vkey="${a(e.key)}">
      <div class="vtree-indent-row">
        ${s}
        <div class="vtree-card-slot">${r}</div>
      </div>
    </div>
  `}function Tl(e,t){let n=e.target;if(!n)return;let s=n.closest("[data-section-select]");if(s){e.stopPropagation();let T=s.dataset.sectionSelect,P=t.sectionTaskIds[T]||[];t.callbacks.onToggleSectionSelection(P,s.checked);return}if(n.closest("[data-section-select-wrap]")){e.stopPropagation();return}let i=n.closest(".card-select-check");if(i){e.stopPropagation(),t.callbacks.onToggleTaskSelection(Number(i.dataset.taskId),i.checked,e.shiftKey,t.orderedVisibleTaskIds);return}if(n.closest(".card-select-wrap")){e.stopPropagation();return}let l=n.closest(".card-open-folder-btn");if(l){e.stopPropagation(),t.callbacks.onOpenTaskFolder(Number(l.dataset.taskId));return}let v=n.closest("[data-toggle-tree]");if(v){e.stopPropagation(),t.callbacks.onToggleTreeNode(Number(v.dataset.toggleTree));return}let p=n.closest(".card-force-wake");if(p){e.stopPropagation(),t.callbacks.onForceWake(Number(p.dataset.taskId));return}let c=n.closest(".card-archive-btn");if(c){e.stopPropagation(),t.callbacks.onArchiveTask(Number(c.dataset.taskId),c.dataset.nextArchived==="true");return}let m=n.closest(".card-approve-btn");if(m){e.stopPropagation(),t.callbacks.onApprovePlan(Number(m.dataset.taskId));return}let g=n.closest(".card-complete-manual-btn");if(g){e.stopPropagation(),t.callbacks.onCompleteManualTask(Number(g.dataset.taskId));return}let f=n.closest(".card-retry-btn");if(f){e.stopPropagation(),t.callbacks.onRetryTask(Number(f.dataset.taskId));return}let R=n.closest(".card-start-now-btn");if(R){e.stopPropagation(),t.callbacks.onStartTaskNow(Number(R.dataset.taskId));return}if(n.closest("#expandAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!1);return}if(n.closest("#collapseAllMainTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.mainParentIds,!0);return}if(n.closest("#expandAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!1);return}if(n.closest("#collapseAllArchivedTreeBtn")){e.stopPropagation(),t.callbacks.onSetTreeCollapsedAll(t.archivedParentIds,!0);return}if(n.closest("#bulkArchiveDoneBtn")){e.stopPropagation();let T=[...t.doneIds];if(T.length===0)return;(async()=>await Fe(`确定将当前看板中全部 ${T.length} 条已完成工单（含其关联子单）归档吗？`,"批量归档已完成工单","确认归档")&&t.callbacks.onBulkArchiveDone(T))();return}if(n.closest('[data-action="toggle-archived-section"]')){t.callbacks.onToggleArchivedSection();return}let W=n.closest(".task-row-card");if(W&&W.dataset.taskId){let T=Number(W.dataset.taskId);if(e.ctrlKey||e.metaKey){e.preventDefault(),t.callbacks.onToggleTaskSelection(T,!t.ctx.selectedTaskIds.has(T),!1,t.orderedVisibleTaskIds);return}t.callbacks.onSelectTask(T)}}function Ml(e,t){let n=e.target;if(n&&!(e.key!=="Enter"&&e.key!==" ")){if(n.dataset.action==="toggle-archived-section"){e.preventDefault(),t.callbacks.onToggleArchivedSection();return}n.classList.contains("task-row-card")&&n.dataset.taskId&&(e.preventDefault(),t.callbacks.onSelectTask(Number(n.dataset.taskId)))}}function ri(e,t){let n=[],s=(r,i)=>{for(let o of r){let l=o.children.length>0,v=!t.has(o.task.id);n.push({node:o,depth:i,hasChildren:l,isExpanded:v}),l&&v&&s(o.children,i+1)}};return s(e,0),n}function li(e,t){let n=t[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,s=new Date(n).getTime();return Number.isFinite(s)?s:0}function di(e,t="asc"){let n=new Map(e.map(c=>[c.id,c])),s=new Map,r=[];for(let c of e)if(c.parentTaskId&&n.has(c.parentTaskId)&&c.parentTaskId!==c.id){let m=s.get(c.parentTaskId)||[];m.push(c),s.set(c.parentTaskId,m)}else r.push(c);let i=t==="desc"?(c,m)=>m.id-c.id:(c,m)=>c.id-m.id;r.sort(i);for(let c of s.values())c.sort((m,g)=>m.id-g.id);let o=new Set,l=(c,m)=>{o.add(c.id);let g=s.get(c.id)||[],f=[];for(let R of g)o.has(R.id)||f.push(l(R,!0));return{task:c,children:f,parentInSameSection:m}},v=r.map(c=>l(c,!1)),p=e.filter(c=>!o.has(c.id)).sort(i);for(let c of p)o.has(c.id)||v.push(l(c,!1));return v}function ci(e){let t=[],n=s=>{for(let r of s)r.children.length>0&&(t.push(r.task.id),n(r.children))};return n(e),t}function Il(e,t,n){let s=t.blockingSchedulesByTaskId.get(e.id)||[],r=e.executionMode==="Manual",i=e.status==="Waiting"&&e.waitKind==="HumanAction",o=e.executionMode==="Workflow"||!!(e.workflowId||e.workflowRunId),l=e.status==="Waiting"&&e.waitKind==="WorkflowApproval",v=e.status==="Waiting"&&e.waitKind==="UserPaused",p=t.boardState.workflowRunStatusByTaskId?.[String(e.id)],c=t.sessionActivities[String(e.id)],m=o&&(p==="WaitingVerify"||c?.kind==="WaitingTest"),g=o&&(p==="WaitingMerge"||c?.kind==="WaitingMerge"),f=o&&(l||m||g||p==="WaitingApproval"||p==="WaitingVerify"||p==="WaitingMerge"||c?.kind==="WaitingTest"||c?.kind==="WaitingMerge"||c?.kind==="WaitingDispatch"||e.status==="Running"&&!e.sessionId),R=f||v||r?!1:t.staleSet.has(e.id),W=(f||v||r)&&c&&(c.kind==="SuspectedStale"||c.kind==="SessionNotFound")?void 0:c,T=t.unreadCounts[String(e.id)]||0,P=t.boardState.snapshot.attachmentCounts?.[String(e.id)]||0,L=t.boardState.snapshot.mergeLockTaskId===e.id,k=t.testRunByTaskMap.get(e.id),D=v?"card-st-UserPaused":i?"card-st-HumanAction":`card-st-${e.status}`,I=e.status==="Failed"?"task-key-err":e.status==="PlanReady"||l||i?"task-key-warn":"",B=s.length>0?"card-schedule-warn":"",C=e.isArchived?"card-is-archived":"",h=t.selectedTaskIds.has(e.id),H=h?"card-is-selected":"",F="";n.isTreeSection&&(n.hasChildren?F=`
        <button type="button" class="tree-toggle-btn" data-toggle-tree="${e.id}" aria-expanded="${n.isExpanded?"true":"false"}" title="${n.isExpanded?"收起子单":"展开子单"}">
          ${fe(n.isExpanded?"chevron-down":"chevron-right",14)}
        </button>
      `:F='<span class="tree-toggle-spacer" aria-hidden="true"></span>');let K="";if(e.status==="Failed"&&e.lastError){let q=Zn(e.lastError);q?.isTransientNetwork?K=`<div class="row-excerpt row-excerpt-warn" title="${a(q.hint)}">🌐 ${a(q.label)}（代码无异常）：${a(e.lastError)}</div>`:K=`<div class="row-excerpt row-excerpt-err" title="${a(e.lastError)}">${q?`[${a(q.label)}] `:""}${a(e.lastError)}</div>`}else if(e.status==="PlanReady"&&e.planSummary)K=`<div class="row-excerpt row-excerpt-warn" title="${a(e.planSummary)}">${a(e.planSummary)}</div>`;else if(i&&e.description){let q=e.description.split(/\r?\n/).map(d=>d.replace(/^[#>*\-\s]+/,"").trim()).find(Boolean);q&&(K=`<div class="row-excerpt row-excerpt-warn" title="${a(q)}">${a(q)}</div>`)}let Y=[];if(n.showEnteredWait){let q=t.statusEnteredAtByTask[String(e.id)]||e.updatedAtUtc||e.createdAtUtc,d=Math.max(0,(Date.now()-new Date(q).getTime())/1e3);Y.push(`
      <span class="telemetry-pill ${e.status==="Failed"?"is-err":"is-warn"}" title="进入当前状态时间">
        ${fe("clock",12)}
        <span data-live-since="${a(q)}" data-live-prefix="已等待 ">已等待 ${a(Ke(d))}</span>
      </span>
    `)}if(e.status==="Waiting")if(v){let q=e.waitReason?e.waitReason.length>22?`${e.waitReason.slice(0,22)}…`:e.waitReason:"待恢复续跑";Y.push(`
        <span class="telemetry-pill is-paused" title="${a(e.waitReason||"工单已休眠，恢复全部后自动续跑")}">
          ${fe("moon",12)}
          <span>💤 已休眠 · ${a(q)}</span>
        </span>
      `)}else if(l)Y.push(`
        <span class="telemetry-pill is-warn" title="${a(e.waitReason||"工作流挂起等待人工审批")}">
          ${fe("check",12)}
          <span>待人工审批</span>
        </span>
      `);else if(i)Y.push(`
        <span class="telemetry-pill is-warn" title="人工参与工单已就绪，请打开详情查看操作指引并确认完成">
          ${fe("check",12)}
          <span>👤 待人工处理</span>
        </span>
      `);else{let q=e.waitingForTaskIds?.length?e.waitingForTaskIds.map(d=>`#${d}`).join(","):"信箱";Y.push(`
        <span class="telemetry-pill is-wait" title="${a(e.waitReason||"协作挂起等待")}">
          ${fe("clock",12)}
          <span>等 ${a(q)} · ${a(ss(e.waitTimeoutAtUtc))}</span>
        </span>
      `)}let x=cs(t.subtaskProgressMap.get(e.id),"row");if(x&&Y.push(x),e.status==="MergeQueued"){let q=t.activeMerge&&t.activeMerge.taskId===e.id?t.activeMerge:null,d=t.mergeEntryByTaskMap.get(e.id),u=us(q,d,k);u&&Y.push(`<div class="row-progress-slot">${u}</div>`)}else{let q=Nn(k,e.status,!0);q&&Y.push(`<div class="row-progress-slot">${q}</div>`)}let E=Pl(W,R);E&&Y.push(E);let w=[];e.parentTaskId&&!n.parentInSameSection&&w.push(`<span class="tag tag-parent" title="所属父工单 #${e.parentTaskId}">${fe("arrow-up",10)}#${e.parentTaskId}</span>`),T>0&&w.push(`<span class="tag tag-msg">${fe("mail",11)}<span>${T}</span></span>`),P>0&&w.push(`<span class="tag" title="含 ${P} 个附件">${fe("paperclip",11)}<span>${P}</span></span>`),e.requireWalkthrough?w.push(e.walkthroughDocPath?`<span class="tag tag-hash" title="已提交 Walkthrough：${a(e.walkthroughDocPath)}">${fe("check",11)}<span>WT</span></span>`:`<span class="tag tag-warn" title="完成前必须填写 Walkthrough 文档">${fe("file-text",11)}<span>需WT</span></span>`):e.walkthroughDocPath&&w.push(`<span class="tag" title="Walkthrough：${a(e.walkthroughDocPath)}">${fe("file-text",11)}<span>WT</span></span>`),L&&w.push(`<span class="tag tag-warn">${fe("lock",11)}<span>合并锁</span></span>`);for(let q of s)w.push(`<span class="tag tag-err" title="${a(q.overlapWarningMessage||"")}">${fe("alert",11)}<span>阻塞:${a(q.name)}</span></span>`);if(r&&w.push('<span class="tag tag-manual" title="人工参与工单：不自动调度 AI，需人工处理并确认完成">👤 人工参与</span>'),e.executionMode==="PlanOnly"&&e.status!=="PlanReady"&&w.push('<span class="tag tag-plan">仅Plan</span>'),o){let q=yt(e.workflowId)||"Workflow";w.push(`<span class="tag tag-wf" title="工作流：${a(e.workflowId||"Workflow")}${e.workflowRunId?` (${a(e.workflowRunId)})`:""}">WF:${a(q)}</span>`),m?w.push('<span class="tag tag-plan">Verify步骤</span>'):g?w.push('<span class="tag tag-plan">Merge步骤</span>'):!l&&e.workflowRunId&&e.status==="Running"&&!e.sessionId&&w.push('<span class="tag">流程调度中</span>')}e.dependencyIds?.length&&["Draft","Blocked","Queued"].includes(e.status)&&w.push(`<span class="tag">前置 ${e.dependencyIds.slice(0,2).map(q=>`#${q}`).join(",")}${e.dependencyIds.length>2?"…":""}</span>`),e.mergedCommitHash&&(e.status==="Done"||e.isArchived)?w.push(`<span class="tag tag-hash">${a(dt(e.mergedCommitHash))}</span>`):e.deliveredBranchHash&&(e.status==="Done"||e.isArchived)&&w.push(`<span class="tag tag-branch">分支@${a(dt(e.deliveredBranchHash))}</span>`);let V=(e.tagIds||[]).map(q=>t.tagById.get(q)).filter(q=>!!q);for(let q of V.slice(0,2))w.push(`<span class="tag tag-custom" style="border-color:${a(q.color)};color:${a(q.color)};">${a(q.name)}</span>`);V.length>2&&w.push(`<span class="tag">+${V.length-2}</span>`);let $=[];return $.push(`<button type="button" class="btn btn-ghost btn-xs card-open-folder-btn" data-task-id="${e.id}" title="打开工单 #${e.id} 文件空间">${fe("folder",12)}</button>`),!e.isArchived&&El(e,t)&&$.push(`<button type="button" class="btn btn-primary btn-xs card-start-now-btn" data-task-id="${e.id}" title="立即开始执行">${fe("play",11)}<span>立即执行</span></button>`),!e.isArchived&&(e.status==="Failed"||e.status==="Cancelled")&&$.push(`<button type="button" class="btn btn-primary btn-xs card-retry-btn" data-task-id="${e.id}">${fe("rotate-ccw",11)}<span>重新激活</span></button>`),!e.isArchived&&e.status==="PlanReady"&&$.push(`<button type="button" class="btn btn-success btn-xs card-approve-btn" data-task-id="${e.id}">${fe("check",11)}<span>批准开工</span></button>`),!e.isArchived&&i&&$.push(`<button type="button" class="btn btn-success btn-xs card-complete-manual-btn" data-task-id="${e.id}" title="快速确认该人工参与工单已完成（点击卡片可查看完整操作说明、填写备注或拉起 AI 协助会话）">${fe("check",11)}<span>确认完成</span></button>`),!e.isArchived&&e.status==="Waiting"&&e.waitKind!=="WorkflowApproval"&&e.waitKind!=="UserPaused"&&e.waitKind!=="HumanAction"&&$.push(`<button type="button" class="btn btn-warn btn-xs card-force-wake" data-task-id="${e.id}">${fe("zap",11)}<span>唤醒</span></button>`),!e.isArchived&&(e.status==="Done"||e.status==="Cancelled")&&$.push(`<button type="button" class="btn btn-ghost btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="true" title="归档此工单">${fe("archive",12)}<span>归档</span></button>`),e.isArchived&&$.push(`<button type="button" class="btn btn-xs card-archive-btn" data-task-id="${e.id}" data-next-archived="false" title="取消归档并恢复回看板">${fe("archive-restore",12)}<span>恢复</span></button>`),`
    <article class="task-row-card ${D} ${B} ${C} ${H}" data-task-id="${e.id}" tabindex="0">
      <div class="row-left">
        <label class="card-select-wrap" title="多选工单（支持 Shift 连选 / Ctrl 点击）">
          <input type="checkbox" class="card-select-check" data-task-id="${e.id}" ${h?"checked":""} />
        </label>
        ${F}
        <span class="task-key ${I}">#${e.id}</span>
        <span class="tag tag-rev mono" title="工单乐观并发修订号 r${e.revision??1}">r${e.revision??1}</span>
        <span class="status-badge st-${a(v?"UserPaused":i?"HumanAction":e.status)}">${a(es(e.status,e.waitKind))}</span>
        <div class="row-title-wrap">
          <div class="row-title" title="${a(e.title)}">${a(e.title)}</div>
          ${K}
        </div>
      </div>
      <div class="row-center">
        ${Y.join("")}
      </div>
      <div class="row-right">
        <div class="row-meta">${w.join("")}</div>
        <span class="row-model-hint" title="${r?`优先级 P${e.priority} · 人工参与（不自动调度 AI）`:`优先级 P${e.priority} · 模型 ${a(e.model)}`}">P${e.priority} · ${r?"人工参与":a(e.model)}</span>
        ${$.length>0?`<div class="row-actions">${$.join("")}</div>`:""}
      </div>
    </article>
  `}function Bl(e,t){let n=new Map;if(t){for(let[r,i]of Object.entries(t)){let o=Number(r);Number.isFinite(o)&&i&&i.totalCount>0&&n.set(o,i)}return n}let s=new Map;for(let r of e){if(!r.parentTaskId)continue;let i=s.get(r.parentTaskId)||[];i.push(r),s.set(r.parentTaskId,i)}for(let[r,i]of s.entries()){let o=ds(i);o&&n.set(r,o)}return n}function El(e,t){if(e.status!=="Queued"||e.executionMode==="Manual"||t.boardState.snapshot.activeSlotCount>=t.boardState.snapshot.maxConcurrency)return!1;let n=e.dependencyIds||[];for(let s of n){let r=t.taskById.get(s);if(r&&r.status!=="Done"&&r.status!=="Cancelled")return!1}return!0}function Pl(e,t){let n=e?.detail?` title="${a(e.detail)}"`:"";switch(e?.kind){case"WaitingTest":return`<span class="tag tag-wait"${n}>${fe("flask",11)}<span>等待测试</span></span>`;case"WaitingMerge":return`<span class="tag tag-wait"${n}>${fe("git-merge",11)}<span>等待合入</span></span>`;case"WaitingCollab":return`<span class="tag tag-wait"${n}>${fe("clock",11)}<span>等待协作</span></span>`;case"WaitingDispatch":return`<span class="tag tag-wait"${n}>${fe("clock",11)}<span>等待派发</span></span>`;case"SubagentActive":{let s=e.runningSubagentCount>0?`(${e.runningSubagentCount})`:e.subagentCount>0?`(${e.subagentCount})`:"";return`<span class="tag tag-branch"${n}>${fe("bot",11)}<span>子代理${s}</span></span>`}case"SessionNotFound":return`<span class="tag tag-err"${n}>${fe("alert",11)}<span>会话失联</span></span>`;case"SuspectedStale":return`<span class="tag tag-err"${n}>${fe("alert",11)}<span>疑卡住</span></span>`;default:return t?`<span class="tag tag-err">${fe("alert",11)}<span>疑卡住</span></span>`:""}}var ea=[{key:"active",label:"活跃执行槽",color:"var(--info)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeExecutionCount},{key:"test",label:"测试并发槽",color:"var(--purple)",strokeWidth:2.1,swatchClass:"legend-swatch",pick:e=>e.activeTestCount??0},{key:"testQueued",label:"测试排队长度",color:"var(--accent)",strokeWidth:2,dashArray:"4 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.queuedTestCount??0},{key:"waiting",label:"协作等待",color:"var(--orange)",strokeWidth:1.9,dashArray:"6 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.waitingCount},{key:"merge",label:"合并队列",color:"var(--cyan)",strokeWidth:1.9,dashArray:"3 2.5",swatchClass:"legend-swatch legend-swatch-dotted",pick:e=>e.mergeQueuedCount},{key:"planReady",label:"待审核",color:"var(--warn)",strokeWidth:1.8,dashArray:"9 3 2 3",swatchClass:"legend-swatch legend-swatch-dashed",pick:e=>e.planReadyCount}],ta=[6e4,2*6e4,5*6e4,10*6e4,15*6e4,30*6e4,60*6e4,2*36e5,6*36e5,12*36e5,24*36e5],na=80,cn=new Set,kt="full",mi="",fi=0,gi=0,et=0,ut=0,sa=0,zn=null;function Kn(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${(e/1e3).toFixed(1)}k`:String(e)}function Cl(e){if(!e||e.totalEntries<=0)return"";let t=(e.byModel||[]).slice(0,3).map(r=>`<span class="badge badge-muted" title="输入 ${(r.inputTokens??0).toLocaleString()} / 输出 ${(r.outputTokens??0).toLocaleString()} / 缓存 ${(r.cachedTokens??0).toLocaleString()}">${a(r.key)}: ${Kn(r.totalTokens??0)}</span>`).join(" "),n=(e.byPhase||[]).slice(0,3).map(r=>`<span class="badge badge-info">${a(r.key)} (${r.entryCount})</span>`).join(" "),s=e.totalEstimatedCostUsd>0?`<span class="tl-kpi-item">估算费用 <strong style="color:var(--ok);">$${e.totalEstimatedCostUsd.toFixed(4)}</strong></span>`:"";return`
    <section class="tl-kpi-strip" id="tlLedgerStrip" aria-label="Token 与费用台账">
      <div class="tl-kpi-items" style="flex-wrap:wrap;">
        <span class="tl-kpi-item">台账记录 <strong>${e.totalEntries}</strong> <span class="text-faint">(${e.distinctTaskCount} 单)</span></span>
        <span class="tl-kpi-item">累计 Token <strong style="color:var(--accent);">${Kn(e.totalTokens)}</strong> <span class="text-faint">(入 ${Kn(e.totalInputTokens)} / 出 ${Kn(e.totalOutputTokens)}${e.totalCachedTokens>0?` / 缓存 ${Kn(e.totalCachedTokens)}`:""})</span></span>
        ${s}
        ${t?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">模型:</span> ${t}</span>`:""}
        ${n?`<span class="tl-kpi-item" style="gap:4px;"><span class="text-faint">阶段:</span> ${n}</span>`:""}
      </div>
    </section>
  `}var Ll=[{key:"24h",label:"24小时"},{key:"today",label:"今天"},{key:"7d",label:"7天"},{key:"30d",label:"30天"},{key:"all",label:"全部"}];function Al(e,t,n){let s=Math.max(6e4,t-e),r=Math.max(3,Math.min(10,Math.floor(n/108))),i=s/r,o=ta[ta.length-1];for(let c of ta)if(c>=i){o=c;break}let l=s>=16*36e5||new Date(e).getDate()!==new Date(t).getDate(),v=Math.ceil(e/o)*o,p=[];for(let c=v;c<=t;c+=o){let m=(c-e)/s*100;m>=0&&m<=100&&p.push({ms:c,pct:m,label:ns(c,l)})}return(p.length===0||p[0].pct>14)&&p.unshift({ms:e,pct:0,label:ns(e,l)}),p[p.length-1].pct<86&&p.push({ms:t,pct:100,label:ns(t,l)}),p}function hi(e,t,n,s){zn&&(zn.disconnect(),zn=null),e.className="timeline-page";let r=Array.isArray(n)?n:[],i=Array.isArray(t?.tasks)?t.tasks:[],o=new Map(r.map(j=>[j.id,j])),l=new Date(t.windowStartUtc).getTime(),v=Math.max(l+6e4,new Date(t.windowEndUtc).getTime()),p=`${s.rangePreset}|${s.includeArchived}`;mi!==p||ut<=et||et<l-12e4||ut>v+3e5?(mi=p,et=l,ut=v):Math.abs(ut-gi)<9e4&&Math.abs(et-fi)<9e4?(et=l,ut=v):(et=Math.max(l,Math.min(et,v-6e4)),ut=Math.min(v,Math.max(et+6e4,ut))),fi=l,gi=v;let c=t.excludedArchivedTaskCount??0,m=Ll.map(j=>`
    <button type="button" class="view-btn ${s.rangePreset===j.key?"active":""}" data-tl-range="${j.key}">${j.label}</button>
  `).join(""),g=s.includeArchived?'<button type="button" class="btn btn-xs tl-archive-toggle is-active" id="tlToggleArchivedBtn" title="当前已纳入已归档工单，点击排除">含已归档</button>':`<button type="button" class="btn btn-xs tl-archive-toggle" id="tlToggleArchivedBtn" title="点击将历史已归档工单纳入统计">不含归档${c>0?` (${c})`:""}</button>`,f=ea.map(j=>`
      <button type="button" class="legend-item legend-toggle ${cn.has(j.key)?"is-hidden":""}" data-series-toggle="${j.key}" title="点击开关该曲线">
        <i class="${j.swatchClass}" style="border-top-color:${j.color};"></i>
        <span>${a(j.label)}</span>
      </button>
    `).join(""),R=["Queued","Planning","PlanReady","Running","Waiting","MergeQueued","Failed"].map(j=>`
    <span class="legend-item">
      <i class="legend-dot" style="background:${mn[j]};"></i>
      ${a(st[j])}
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
        ${g}
      </div>
    </section>

    ${Cl(s.ledgerReport)}

    <section class="tl-workspace" id="tlWorkspace">
      <div class="tl-toolbar">
        <div class="legend-bar">
          ${f}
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
  `;let W=e.querySelector("#tlWorkspace"),T=e.querySelector("#tlChartBand"),P=e.querySelector("#tlYAxisCol"),L=e.querySelector("#tlChartWrap"),k=e.querySelector("#tlTopAxisTrack"),D=e.querySelector("#tlTopTicks"),I=e.querySelector("#tlBottomTicks"),B=e.querySelector("#tlScroll"),C=e.querySelector("#tlRowsHost"),h=e.querySelector("#tlCrosshairLine"),H=e.querySelector("#tlCrosshairPill"),F=e.querySelector("#tlChartTooltip"),K=Date.now(),Y=t.concurrencySeries||[],x=Y.map(j=>new Date(j.atUtc).getTime()),E=[],w=()=>k.getBoundingClientRect(),V=()=>window.innerWidth<=640?60:44,$=()=>{let j=Math.max(240,k.clientWidth||640);E=Al(et,ut,j);let te=E.map((X,oe)=>`<span class="tl-tick-label ${oe===0&&X.pct<4?"is-first":oe===E.length-1&&X.pct>96?"is-last":""}" style="left:${X.pct.toFixed(3)}%;">${a(X.label)}</span>`).join("");D.innerHTML=te,I.innerHTML=te},q=()=>{if(kt==="collapsed")return;let j=Math.max(240,Math.floor(L.clientWidth||k.clientWidth||640)),te=kt==="mini"?64:154,X=10,pe=Math.max(24,te-X-8),z=Math.max(1,ut-et),J=ea.filter($e=>!cn.has($e.key)),ae=Y.reduce(($e,Ee)=>Math.max($e,Ee.activeExecutionCount,Ee.activeTestCount??0,Ee.queuedTestCount??0,Ee.waitingCount,Ee.mergeQueuedCount,Ee.planReadyCount),0),G=Math.max(t.maxConcurrency+1,(t.maxConcurrentTestRuns??0)+1,ae+1,2),ie=$e=>($e-et)/z*j,ee=$e=>X+pe-$e/G*pe;P.innerHTML=`<span>${G}</span>${kt==="full"?`<span>${Math.round(G/2)}</span>`:""}<span>0</span>`;let ue=pe/G,re=Math.min(3.2,Math.max(1.8,ue*.22)),de=X+2,ke=X+pe-1.5,Se=new Map;for(let $e of J)Se.set($e.key,new Array(Y.length));for(let $e=0;$e<Y.length;$e++){let Ee=Y[$e],N=new Map;for(let ne of J){let ve=ne.pick(Ee),ge=N.get(ve)||[];ge.push(ne),N.set(ve,ge)}for(let[ne,ve]of N.entries()){let ge=ee(ne),Le=ve.length;for(let _e=0;_e<Le;_e++){let ot=ge;Le>1?ot=ne===0?ke-(Le-1-_e)*re:ge+(_e-(Le-1)/2)*re:ne===0&&(ot=ke),Se.get(ve[_e].key)[$e]=Math.max(de,Math.min(ke,ot))}}}let he=$e=>{if(Y.length===0)return"";let Ee=Se.get($e.key);if(!Ee||Ee.length===0)return"";let N=`M ${ie(x[0]).toFixed(1)} ${Ee[0].toFixed(1)}`;for(let ne=1;ne<Y.length;ne++){let ve=Ee[ne-1].toFixed(1),ge=ie(x[ne]).toFixed(1),Le=Ee[ne].toFixed(1);N+=` L ${ge} ${ve} L ${ge} ${Le}`}return N},Be=()=>{if(Y.length===0||cn.has("active"))return"";let $e=`M ${ie(x[0]).toFixed(1)} ${ee(Y[0].activeExecutionCount).toFixed(1)}`;for(let ve=1;ve<Y.length;ve++){let ge=ee(Y[ve-1].activeExecutionCount).toFixed(1),Le=ie(x[ve]).toFixed(1),_e=ee(Y[ve].activeExecutionCount).toFixed(1);$e+=` L ${Le} ${ge} L ${Le} ${_e}`}let Ee=ie(x[Y.length-1]).toFixed(1),N=ie(x[0]).toFixed(1),ne=(X+pe).toFixed(1);return`${$e} L ${Ee} ${ne} L ${N} ${ne} Z`},Me=E.map($e=>{let Ee=$e.pct/100*j;return`<line x1="${Ee.toFixed(1)}" y1="${X}" x2="${Ee.toFixed(1)}" y2="${(X+pe).toFixed(1)}" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />`}).join(""),Ae=[0,Math.round(G/2),G].filter(($e,Ee,N)=>N.indexOf($e)===Ee).map($e=>{let Ee=ee($e);return`<line x1="0" y1="${Ee.toFixed(1)}" x2="${j}" y2="${Ee.toFixed(1)}" stroke="currentColor" stroke-opacity="0.1" stroke-width="1" />`}).join(""),Ue=ee(t.maxConcurrency),Ce=Be(),Ve=J.map($e=>{let Ee=he($e);if(!Ee)return"";let N=$e.dashArray?` stroke-dasharray="${$e.dashArray}"`:"";return`<path d="${Ee}" fill="none" stroke="${$e.color}" stroke-width="${$e.strokeWidth}"${N} stroke-linejoin="round" stroke-linecap="round" />`}).join("");L.innerHTML=`
      <svg width="${j}" height="${te}" viewBox="0 0 ${j} ${te}" class="concurrency-svg" preserveAspectRatio="none">
        ${Ae}
        ${Me}
        <line x1="0" y1="${Ue.toFixed(1)}" x2="${j}" y2="${Ue.toFixed(1)}" stroke="#f26874" stroke-dasharray="5 4" stroke-width="1.2" />
        ${Ce?`<path d="${Ce}" fill="rgba(94,139,255,0.14)" />`:""}
        ${Ve}
      </svg>
    `},d=()=>{let j=i.length;if(j===0){C.style.paddingTop="0px",C.style.paddingBottom="0px",C.innerHTML='<div class="empty-col" style="padding:36px;">当前筛选时间窗口内暂无工单阶段记录。</div>';return}let te=V(),X=Math.max(1,ut-et),oe=j>na,pe=0,z=j;if(oe){let G=B.clientHeight||480,ie=Math.ceil(G/te);pe=Math.max(0,Math.floor(B.scrollTop/te)-8),z=Math.min(j,pe+ie+16),C.style.paddingTop=`${pe*te}px`,C.style.paddingBottom=`${Math.max(0,j-z)*te}px`}else C.style.paddingTop="0px",C.style.paddingBottom="0px";let J=E.map(G=>`<span class="gantt-gridline" style="left:${G.pct.toFixed(3)}%;"></span>`).join(""),ae=i.slice(pe,z);C.innerHTML=ae.map(G=>{let ie=(G.tagIds||[]).slice(0,1).map(re=>{let de=o.get(re);return de?`<span class="tag tag-custom" style="border-color:${a(de.color)};color:${a(de.color)};">${a(de.name)}</span>`:""}).join(""),ee=(G.spans||[]).map(re=>{let de=new Date(re.startedAtUtc).getTime(),ke=re.endedAtUtc?new Date(re.endedAtUtc).getTime():K;if(ke<=et||de>=ut)return"";let Se=Math.max(et,de),he=Math.min(ut,ke);if(he<=Se)return"";let Be=(Se-et)/X*100,Me=Math.max(.45,(he-Se)/X*100),Ae=mn[re.status]||"#64748b",Ue=Math.max(0,(ke-de)/1e3),Ce=`${st[re.status]||re.status}（第 ${re.attempt} 次）
${De(re.startedAtUtc)} ~ ${re.endedAtUtc?De(re.endedAtUtc):"进行中"}
耗时：${Ke(Ue)}${re.note?`
说明：${re.note}`:""}`;return`<div class="gantt-seg" style="left:${Be.toFixed(3)}%;width:${Me.toFixed(3)}%;background:${Ae};" title="${a(Ce)}"></div>`}).join(""),ue=G.currentStatus==="Failed"?"task-key-err":G.currentStatus==="PlanReady"?"task-key-warn":"";return`
        <div class="gantt-row" data-task-id="${G.taskId}">
          <div class="gantt-label">
            <div class="gantt-title-line">
              <span class="task-key task-key-sm ${ue}">#${G.taskId}</span>
              <span class="gantt-title" title="${a(G.title)}">${a(G.title)}</span>
            </div>
            <div class="gantt-sub">
              <span class="status-badge st-${a(G.currentStatus)}" style="padding:1px 6px;font-size:10px;">${a(st[G.currentStatus]||G.currentStatus)}</span>
              ${ie}
            </div>
          </div>
          <div class="gantt-track">
            ${J}
            <div class="gantt-bar-wrap">${ee}</div>
          </div>
        </div>
      `}).join("")},u=()=>{$(),q(),d()},y=(j,te)=>{let X=w(),oe=W.getBoundingClientRect();if(X.width<=0)return;let pe=j-X.left;if(pe<0||pe>X.width){O();return}let z=X.left-oe.left+pe,J=(kt==="collapsed"?k:T).getBoundingClientRect().top-oe.top,ae=B.getBoundingClientRect().bottom-oe.top;h.style.top=`${Math.max(0,Math.round(J))}px`,h.style.height=`${Math.max(0,Math.round(ae-J))}px`,h.style.transform=`translateX(${z.toFixed(1)}px)`,h.classList.remove("hidden");let G=pe/X.width,ie=et+G*(ut-et);H.textContent=Ms(ie);let ee=Math.max(58,Math.min(X.width-58,pe));if(H.style.left=`${ee.toFixed(0)}px`,H.classList.remove("hidden"),te&&Y.length>0&&kt!=="collapsed"){let ue=0;for(let Me=0;Me<x.length&&x[Me]<=ie;Me++)ue=Me;let re=Y[ue],de=ea.map(Me=>`
        <div class="chart-tooltip-row" ${cn.has(Me.key)?'style="opacity:0.4;"':""}>
          <span class="chart-tooltip-name"><i class="legend-dot" style="background:${Me.color};"></i>${a(Me.label)}</span>
          <span class="chart-tooltip-val">${Me.pick(re)}</span>
        </div>
      `).join("");F.innerHTML=`
        <div class="chart-tooltip-time">${a(Ms(ie))}</div>
        ${de}
      `,F.classList.remove("hidden");let ke=F.offsetWidth||180,Se=T.getBoundingClientRect().top-oe.top+8,he=z+12,Be=he+ke>oe.width-8?Math.max(8,z-ke-12):he;F.style.top=`${Math.round(Se)}px`,F.style.left=`${Math.round(Be)}px`}else F.classList.add("hidden")},O=()=>{h.classList.add("hidden"),H.classList.add("hidden"),F.classList.add("hidden")},U=(j,te=.5)=>{let X=Math.max(6e4,v-l),oe=ut-et,pe=Math.min(X,6e4),z=Math.max(pe,Math.min(X,oe*j)),ae=et+oe*te-z*te,G=ae+z;ae<l&&(ae=l,G=Math.min(v,ae+z)),G>v&&(G=v,ae=Math.max(l,G-z)),et=ae,ut=G,u()},b=()=>{et=l,ut=v,u()},M=e.querySelector("#tlToggleArchivedBtn");M&&(M.onclick=()=>s.onToggleIncludeArchived()),e.querySelectorAll("[data-tl-range]").forEach(j=>{j.onclick=()=>{let te=j.dataset.tlRange;te&&te!==s.rangePreset&&s.onChangeRangePreset(te)}}),e.querySelectorAll("[data-series-toggle]").forEach(j=>{j.onclick=()=>{let te=j.dataset.seriesToggle;cn.has(te)?(cn.delete(te),j.classList.remove("is-hidden")):(cn.add(te),j.classList.add("is-hidden")),q()}}),e.querySelectorAll("[data-chart-mode]").forEach(j=>{j.onclick=()=>{kt=j.dataset.chartMode||"full",e.querySelectorAll("[data-chart-mode]").forEach(te=>te.classList.toggle("active",te===j)),T.classList.toggle("is-mini",kt==="mini"),T.classList.toggle("is-collapsed",kt==="collapsed"),u()}}),e.querySelector("#tlZoomInBtn").onclick=()=>U(.6),e.querySelector("#tlZoomOutBtn").onclick=()=>U(1.65),e.querySelector("#tlZoomResetBtn").onclick=()=>b(),k.ondblclick=()=>b();let S=null,_=0,Z=0;k.onmousedown=j=>{S=j.clientX,_=et,Z=ut;let te=oe=>{if(S===null)return;let pe=Math.max(1,k.clientWidth),z=oe.clientX-S,J=Z-_,ae=-(z/pe)*J,G=_+ae,ie=Z+ae;G<l&&(G=l,ie=l+J),ie>v&&(ie=v,G=Math.max(l,v-J)),et=G,ut=ie,u()},X=()=>{S=null,window.removeEventListener("mousemove",te),window.removeEventListener("mouseup",X)};window.addEventListener("mousemove",te),window.addEventListener("mouseup",X)};let se=(j,te)=>{if(te&&!j.ctrlKey&&!j.metaKey)return;j.preventDefault();let X=w(),oe=X.width>0?Math.max(0,Math.min(1,(j.clientX-X.left)/X.width)):.5;U(j.deltaY>0?1.35:.74,oe)};if(k.addEventListener("wheel",j=>se(j,!1),{passive:!1}),W.addEventListener("wheel",j=>se(j,!0),{passive:!1}),L.onmousemove=j=>y(j.clientX,!0),B.onmousemove=j=>y(j.clientX,!1),W.onmouseleave=()=>O(),C.onclick=j=>{let te=j.target.closest(".gantt-row");te&&te.dataset.taskId&&s.onSelectTask(Number(te.dataset.taskId))},B.onscroll=()=>{sa=B.scrollTop,i.length>na&&d()},u(),B.scrollTop=sa,i.length>na&&sa>0&&d(),typeof ResizeObserver<"u"){let j=Math.floor(k.clientWidth);zn=new ResizeObserver(()=>{let te=Math.floor(k.clientWidth);te>0&&Math.abs(te-j)>=6&&(j=te,u())}),zn.observe(k)}}var wi="agentboard.workflow.nodes.v1",vs="agentboard.workflow.clipboard.v1",Ut=null,aa=new Set,vi=!1;function en(e){return JSON.parse(JSON.stringify(e))}function Rl(e){if(!e||typeof e!="object")return!1;let t=e;return t.type===wi&&t.version===1&&Array.isArray(t.steps)&&t.steps.length>0}function oa(){for(let e of aa)try{e()}catch{}}function ki(e){if(aa.add(e),!vi&&typeof window<"u"){vi=!0;try{window.addEventListener("storage",t=>{t.key===vs&&(Ut=$i(),oa())})}catch{}}return()=>{aa.delete(e)}}function $i(){try{let e=window.localStorage.getItem(vs);if(!e)return null;let t=JSON.parse(e);return Rl(t)?t:null}catch{return null}}function Gn(){if(Ut)return Ut;let e=$i();return e&&(Ut=e),Ut}function Si(){Ut=null;try{window.localStorage.removeItem(vs)}catch{}oa()}function xi(e){Ut=en(e);try{window.localStorage.setItem(vs,JSON.stringify(Ut))}catch{}try{typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function"&&navigator.clipboard.writeText(JSON.stringify(Ut,null,2)).catch(()=>{})}catch{}oa()}function Dl(e){let t=[],n=(s,r,i,o)=>{let l=(r||"").trim();l&&t.push({edgeKind:s,target:l,branchName:i,exitName:o})};n("next",e.next),n("onApprove",e.onApprove),n("onReject",e.onReject),n("onPass",e.onPass),n("onFail",e.onFail),n("onMergeFail",e.onMergeFail),n("onMaxIterations",e.onMaxIterations);for(let s of e.branches||[])n("decisionBranch",s.target,s.name);for(let[s,r]of Object.entries(e.exits||{}))n("subflowExit",r,void 0,s);return t}function Hl(e){let t=new Set,n=JSON.stringify(e),s=/\{\{\s*inputs\.([a-zA-Z0-9_-]+)/g,r;for(;(r=s.exec(n))!==null;)t.add(r[1]);let i=o=>{if(!o)return;let l=/\binputs\.([a-zA-Z0-9_-]+)/g,v;for(;(v=l.exec(o))!==null;)t.add(v[1])};for(let o of e){i(o.when);for(let l of o.parallelBranches||[])i(l.when)}return t}function ia(e,t,n){let s=new Set(t),r=(e.steps||[]).filter(P=>s.has(P.id));if(r.length===0)return null;let i=new Map,o=new Map;for(let P of r)i.set(P.id,0),o.set(P.id,[]);let l=[];for(let P of r)for(let L of Dl(P))s.has(L.target)?L.target!==P.id&&(o.get(P.id).push(L.target),i.set(L.target,(i.get(L.target)||0)+1)):kn(L.target)||l.push({fromStepId:P.id,edgeKind:L.edgeKind,branchName:L.branchName,exitName:L.exitName,originalTarget:L.target});let v=r.filter(P=>(i.get(P.id)||0)===0).map(P=>P.id),p=[],c=[...v],m=new Set(c),g=new Map(i);for(;c.length>0;){let P=c.shift();p.push(P);for(let L of o.get(P)||[]){let k=(g.get(L)||1)-1;g.set(L,k),k<=0&&!m.has(L)&&(m.add(L),c.push(L))}}for(let P of r)m.has(P.id)||p.push(P.id);let f=new Map(r.map(P=>[P.id,P])),R=p.map(P=>en(f.get(P))),W=Hl(R),T={};for(let P of W)e.inputs&&e.inputs[P]&&(T[P]=en(e.inputs[P]));return{type:wi,version:1,copiedAtUtc:new Date().toISOString(),sourceWorkflowRef:n||e.id||"draft",steps:R,referencedInputs:T,entryStepIds:v.length>0?v:[R[0].id],danglingEdges:l}}function yi(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function bi(e,t){if(t[e])return t[e];let n=e.indexOf("/");if(n>0){let s=e.slice(0,n);if(t[s])return`${t[s]}${e.slice(n)}`}return e}function Ti(e,t){let n=Object.keys(t).filter(o=>t[o]!==o);if(n.length===0)return e;n.sort((o,l)=>l.length-o.length);let s=new RegExp(`(\\{\\{\\s*steps\\.)(${n.map(yi).join("|")})(\\.|\\/|\\s*\\}\\})`,"g"),r=new RegExp(`(\\bsteps\\.)(${n.map(yi).join("|")})(\\.|\\/)`,"g"),i=(o,l)=>{if(typeof o=="string"){let v=o.replace(s,(p,c,m,g)=>`${c}${t[m]||m}${g}`);return l==="expression"&&(v=v.replace(r,(p,c,m,g)=>`${c}${t[m]||m}${g}`)),v}if(Array.isArray(o))return l==="stepIds"?o.map(v=>typeof v=="string"?bi(v,t):i(v)):o.map(v=>i(v));if(o&&typeof o=="object"){let v={};for(let[p,c]of Object.entries(o))p==="againstStepId"&&typeof c=="string"?v[p]=bi(c,t):v[p]=i(c,p);return v}return o};return i(e)}function Wl(e,t){let n=e.replace(/[^a-zA-Z0-9_-]/g,"_")||"step";if(!t.has(n))return t.add(n),n;let s=n.replace(/_\d+$/,""),r=2;for(;t.has(`${s}_${r}`);)r++;let i=`${s}_${r}`;return t.add(i),i}function Mi(e,t,n={}){let s=en(e);s.steps=s.steps||[],s.inputs=s.inputs||{};let r=new Set(s.steps.map(L=>L.id)),i=new Set(r),o=new Set(t.steps.map(L=>L.id)),l={};for(let L of t.steps)l[L.id]=Wl(L.id,i);let v={},p=(L,k,D,I,B)=>{let C=v[L]||[];C.push({fromStepId:L,edgeKind:k,branchName:I,exitName:B,originalTarget:D,suggestedTarget:r.has(D)?D:void 0}),v[L]=C},c=(L,k,D,I,B)=>{let C=(D||"").trim();if(C){if(kn(C))return C;if(o.has(C))return l[C];p(L,k,C,I,B)}},m=[];for(let L of t.steps){let k=Ti(en(L),l),D=l[L.id];if(k.id=D,k.next&&(k.next=c(D,"next",k.next)),k.onApprove&&(k.onApprove=c(D,"onApprove",k.onApprove)),k.onReject&&(k.onReject=c(D,"onReject",k.onReject)),k.onPass&&(k.onPass=c(D,"onPass",k.onPass)),k.onFail&&(k.onFail=c(D,"onFail",k.onFail)),k.onMergeFail&&(k.onMergeFail=c(D,"onMergeFail",k.onMergeFail)),k.onMaxIterations&&(k.onMaxIterations=c(D,"onMaxIterations",k.onMaxIterations)),Array.isArray(k.branches)&&(k.branches=k.branches.map(I=>({...I,target:c(D,"decisionBranch",I.target,I.name)||""}))),k.exits&&typeof k.exits=="object"){let I={};for(let[B,C]of Object.entries(k.exits)){let h=c(D,"subflowExit",C,void 0,B);h&&(I[B]=h)}k.exits=I}m.push(k)}let g=null,f=t.entryStepIds[0]?l[t.entryStepIds[0]]:m[0]?.id;if(n.anchorStepId&&f){let L=s.steps.find(k=>k.id===n.anchorStepId);if(L){let k=$t(L.kind);k==="agent"||k==="parallel"?(L.next=f,g=L.id):k==="approval"?(L.onApprove=f,g=L.id):(k==="verify"||k==="publish")&&(L.onPass=f,g=L.id)}}s.steps.push(...m),!s.entry&&f&&(s.entry=f);let R=[];for(let[L,k]of Object.entries(t.referencedInputs||{}))s.inputs[L]||(s.inputs[L]=en(k),R.push(L));let W=Object.entries(l).filter(([L,k])=>L!==k).length,T=Object.values(v).reduce((L,k)=>L+k.length,0),P=[`已粘贴 ${m.length} 个节点`];return W>0&&P.push(`重命名 ${W} 个冲突 ID`),R.length>0&&P.push(`自动导入 ${R.length} 个 inputs`),g&&P.push(`已接在 ${g} 后`),T>0&&P.push(`${T} 条外部悬空边待连线`),{nextDef:s,pastedStepIds:m.map(L=>L.id),renamedMap:l,importedInputNames:R,danglingByStep:v,anchoredFrom:g,summary:P.join(" · ")}}function Ii(e,t,n,s){let r=ia(e,t,e.id);if(!r||r.steps.length===0)return null;let i=new Set(r.steps.map(p=>p.id)),o=[],l=p=>{let c=p.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"done";return o.includes(c)||o.push(c),c},v=en(r.steps).map(p=>{let c=(m,g,f)=>{let R=(g||"").trim();return R?i.has(R)||kn(R)?R:l(f||(m==="onFail"||m==="onReject"?"fail":"done")):void 0};if(p.next&&(p.next=c("next",p.next)),p.onApprove&&(p.onApprove=c("onApprove",p.onApprove)),p.onReject&&(p.onReject=c("onReject",p.onReject)),p.onPass&&(p.onPass=c("onPass",p.onPass)),p.onFail&&(p.onFail=c("onFail",p.onFail)),p.onMergeFail&&(p.onMergeFail=c("onMergeFail",p.onMergeFail)),p.onMaxIterations&&(p.onMaxIterations=c("onMaxIterations",p.onMaxIterations)),p.exits&&typeof p.exits=="object"){let m={};for(let[g,f]of Object.entries(p.exits)){let R=c("subflowExit",f,g);R&&(m[g]=R)}p.exits=m}return Array.isArray(p.branches)&&(p.branches=p.branches.map(m=>{let g={...m,target:c("decisionBranch",m.target,m.name)||l(m.name||"done")};return delete g.startsNewRound,g})),p});return o.length===0&&o.push("done"),{schemaVersion:1,id:n,name:s||n,description:`从 ${e.id||"workflow"} 提取的子流程`,kind:"subflow",entry:r.entryStepIds[0]||v[0].id,maxTotalSteps:25,inputs:r.referencedInputs,exits:o,steps:v}}function Bi(e,t,n){let s=n.trim();if(!s||s===t)return e;let r={[t]:s},i=Ti(en(e),r);i.entry===t&&(i.entry=s),i.budgets?.onBudgetExceeded===t&&(i.budgets={...i.budgets,onBudgetExceeded:s});for(let o of i.steps||[]){if(o.id===t&&(o.id=s),o.next===t&&(o.next=s),o.onApprove===t&&(o.onApprove=s),o.onReject===t&&(o.onReject=s),o.onPass===t&&(o.onPass=s),o.onFail===t&&(o.onFail=s),o.onMergeFail===t&&(o.onMergeFail=s),o.onMaxIterations===t&&(o.onMaxIterations=s),Array.isArray(o.branches))for(let l of o.branches)l.target===t&&(l.target=s);if(o.exits)for(let l of Object.keys(o.exits))o.exits[l]===t&&(o.exits[l]=s)}return i}var Fl=[["artifact_exists","artifact_exists (产物存在)"],["required_outputs","required_outputs (必填产物)"],["verdict","verdict (审阅结论)"],["reviewer_independent","reviewer_independent (独立审阅)"],["test_passed","test_passed (测试通过)"],["workspace_clean","workspace_clean (工作区干净)"],["has_changes","has_changes (存在有效改动)"],["scope_compliant","scope_compliant (范围合规)"],["expression","expression (安全表达式)"]];function it(e){return e?e.trim().replace(/([a-z0-9])([A-Z])/g,"$1_$2").replace(/-/g,"_").toLowerCase():""}var qe=(e,t)=>e.map(([n,s])=>`<option value="${a(n)}"${t===n?" selected":""}>${a(s)}</option>`).join(""),Ye=(e,t,n,s,r={})=>`<label class="field"><span>${e}</span><input id="${t}" type="${r.type||"text"}"${r.cls?` class="${r.cls}"`:""} value="${a(String(n))}"${r.ph?` placeholder="${a(r.ph)}"`:""}${r.min!==void 0?` min="${r.min}"`:""}${r.max!==void 0?` max="${r.max}"`:""}${s?" disabled":""}/></label>`,je=(e,t,n,s,r="")=>`<label class="field"><span>${e}</span><select${t?` id="${t}"`:""}${r?` ${r}`:""}${s?" disabled":""}>${n}</select></label>`;function Dt(e,t,n){let s=(t||"").trim(),r=[["","— 未连接 —"]],i=new Set(["","$escalate","$fail"]);for(let o of e.steps||[])o.id!==n&&(i.add(o.id),r.push([o.id,o.title?`${o.id} (${o.title})`:o.id]));if(e.kind?.toLowerCase()==="subflow")for(let o of e.exits||[])i.add(o),r.push([o,`出口: ${o}`]);return r.push(["$escalate","$escalate (人工介入)"],["$fail","$fail (失败终止)"]),s&&!i.has(s)&&r.push([s,`${s} (未定义)`]),qe(r,s)}function Ei(e){let t=e.trim();if(t){if(/^\d+(\.\d+)?$/.test(t)){let n=Number(t);if(Number.isFinite(n))return n}return t}}function Pi(e,t,n,s){let r=e||[],i=r.map(v=>`<span class="wf-skill-tag"><span>${a(v)}</span>${n?"":`<button type="button" class="wf-tag-x" data-rm-skill="${a(v)}" data-skill-prefix="${s}">×</button>`}</span>`).join(""),o=t.filter(v=>!r.includes(v.canonicalRef)&&!r.includes(v.bareId)),l=!n&&r.length<8?`<select class="wf-mini-select" data-add-skill="${s}"><option value="">+ 添加 Skill (${r.length}/8)…</option>${o.map(v=>`<option value="${a(v.canonicalRef)}">[${a(v.layer)}] ${a(v.name||v.bareId)} (${(v.byteLength/1024).toFixed(1)}KB)</option>`).join("")}</select><div class="wf-insp-row" style="margin-top:3px;"><input type="text" class="mono" data-add-custom-skill-input="${s}" placeholder="或输入动态模板如 {{inputs.skill}}" /><button type="button" class="btn btn-xs" data-add-custom-skill-btn="${s}">+ 模板</button></div>`:"";return`<div class="wf-skill-picker"><div class="wf-skill-chips">${i||'<span class="text-faint" style="font-size:11px;">未挂载 Skill</span>'}</div>${l}</div>`}function Ci(e,t,n){let s=e||{},r=t?" disabled":"";return`<div class="wf-insp-subbox"><label class="checkbox-inline"><input id="${n}KnowEnabled" type="checkbox"${s.enabled?" checked":""}${r}/><strong>启用仓库经验注入 (knowledge)</strong></label>`+(s.enabled?'<div class="wf-insp-row" style="margin-top:6px;">'+je("模式 (mode)",`${n}KnowMode`,qe([["","search (默认检索)"],["search","search (动态检索)"],["pinned","pinned (固定前缀缓存)"]],it(s.mode)),t)+je("范围 (scope)",`${n}KnowScope`,qe([["","repo (默认仓库)"],["repo","repo (仅仓库)"],["task","task (仅任务)"],["task_first","task_first (任务优先)"]],it(s.scope)),t)+'</div><div class="wf-insp-row">'+je("来源 (sourceKind)",`${n}KnowSource`,qe(["all","lesson","task","audit","workflow"].map(i=>[i,i]),s.sourceKind||"all"),t)+Ye("分类 (category)",`${n}KnowCategory`,s.category||"",t,{cls:"mono",ph:"如 architecture"})+'</div><div class="wf-insp-row">'+Ye("条数",`${n}KnowMaxItems`,s.maxItems??5,t,{type:"number",min:1,max:20})+Ye("字节",`${n}KnowMaxBytes`,s.maxBytes??2048,t,{type:"number",min:256,max:16384})+"</div>"+Ye("查询词 (query)",`${n}KnowQuery`,s.query||"",t,{ph:"默认按任务标题检索"}):"")+"</div>"}function ra(e,t,n){let s=t?" disabled":"",r=e.map((i,o)=>{let l=it(i.kind||"artifact_exists")||"artifact_exists",v="";if(l==="artifact_exists")v=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${a(i.artifactPath||"")}" placeholder="artifactPath (如 plan.md)"${s}/><div class="wf-insp-row"><select data-ck-field="pathScope" data-ck-idx="${o}"${s}>${qe([["","scope: storage"],["workspace","workspace"],["auto","auto"]],it(i.pathScope))}</select><label class="checkbox-inline"><input type="checkbox" data-ck-field="nonEmpty" data-ck-idx="${o}"${i.nonEmpty?" checked":""}${s}/>非空</label></div><div class="wf-insp-row"><input type="number" min="0" data-ck-field="minBytes" data-ck-idx="${o}" value="${a(i.minBytes!=null?String(i.minBytes):"")}" placeholder="minBytes (可选)"${s}/><input type="number" min="1" data-ck-field="maxBytes" data-ck-idx="${o}" value="${a(i.maxBytes!=null?String(i.maxBytes):"")}" placeholder="maxBytes (防膨胀上限)"${s}/></div>`;else if(l==="verdict")v=`<input type="text" class="mono" data-ck-field="artifactPath" data-ck-idx="${o}" value="${a(i.artifactPath||"")}" placeholder="产物路径 (可选)"${s}/><div class="wf-insp-row"><input type="text" data-ck-field="passValues" data-ck-idx="${o}" value="${a((i.passValues||[]).join(","))}" placeholder="passValues"${s}/><input type="text" data-ck-field="failValues" data-ck-idx="${o}" value="${a((i.failValues||[]).join(","))}" placeholder="failValues"${s}/></div>`;else if(l==="reviewer_independent"){let p=i.requireCandidateMatchMode!=null?String(i.requireCandidateMatchMode).toLowerCase():"";v=`<input type="text" class="mono" data-ck-field="againstStepId" data-ck-idx="${o}" value="${a(i.againstStepId||"")}" placeholder="againstStepId (如 implement)"${s}/><input type="text" class="mono" data-ck-field="stepIds" data-ck-idx="${o}" value="${a((i.stepIds||[]).join(", "))}" placeholder="stepIds 逗号分隔 (如 dual_review/a, dual_review/b)"${s}/><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-ck-field="requireDistinctReviewers" data-ck-idx="${o}"${i.requireDistinctReviewers!==!1?" checked":""}${s}/>多审阅者互异</label><select data-ck-field="requireCandidateMatchMode" data-ck-idx="${o}"${s}>${qe([["","候选指纹: 默认"],["auto","auto"],["true","true (强制匹配)"],["false","false (不要求)"]],p)}</select></div>`}else l==="test_passed"?v=`<input type="text" data-ck-field="verifyPreset" data-ck-idx="${o}" value="${a(i.verifyPreset||"")}" placeholder="verifyPreset (默认 default)"${s}/>`:l==="expression"&&(v=`<input type="text" class="mono" data-ck-field="expression" data-ck-idx="${o}" value="${a(i.expression||"")}" placeholder="安全布尔表达式"${s}/>`);return`<div class="wf-check-card" data-ck-group="${n}"><div class="wf-insp-row"><select data-ck-field="kind" data-ck-idx="${o}"${s}>${qe(Fl,l)}</select>${t?"":`<button type="button" class="btn btn-ghost btn-xs" data-ck-rm="${o}" data-ck-group="${n}">✕</button>`}</div>${v}</div>`}).join("");return`<div class="wf-checks-list" data-ck-container="${n}">${r||'<div class="text-faint" style="font-size:11px;">尚未配置检查项</div>'}${t?"":`<button type="button" class="btn btn-xs" data-ck-add="${n}">+ 添加确定性检查</button>`}</div>`}function Li(e){let t=[],n=()=>{for(let p of t)try{p.destroy()}catch{}t=[]},s=(p,c,m,g,f)=>{let R=p.querySelector(`[data-ck-container="${c}"]`);R&&(R.querySelector(`[data-ck-add="${c}"]`)?.addEventListener("click",()=>{f.onMutate(W=>g(W,[...m(W),{kind:"artifact_exists",artifactPath:"",nonEmpty:!0}]))}),R.querySelectorAll(`[data-ck-rm][data-ck-group="${c}"]`).forEach(W=>{W.onclick=()=>{let T=Number(W.dataset.ckRm);f.onMutate(P=>g(P,m(P).filter((L,k)=>k!==T)))}}),R.querySelectorAll("[data-ck-field]").forEach(W=>{W.onchange=()=>{let T=Number(W.dataset.ckIdx),P=W.dataset.ckField;f.onMutate(L=>{let k=[...m(L)];if(P==="kind"){let D=W.value.trim()||"artifact_exists";k[T]=D==="artifact_exists"?{kind:D,artifactPath:"",nonEmpty:!0}:{kind:D}}else{let D={...k[T]||{kind:"artifact_exists"}};if(P==="nonEmpty")D.nonEmpty=W.checked;else if(P==="requireDistinctReviewers")D.requireDistinctReviewers=W.checked;else if(P==="minBytes"||P==="maxBytes"){let I=W.value.trim(),B=I===""?void 0:Number(I);D[P]=B!==void 0&&Number.isFinite(B)&&B>=0?Math.floor(B):void 0}else if(P==="passValues"||P==="failValues"||P==="stepIds"){let I=W.value.split(",").map(B=>B.trim()).filter(Boolean);D[P]=I.length>0?I:void 0}else D[P]=W.value.trim()||void 0;k[T]=D}g(L,k)})}}))},r=(p,c,m,g,f,R)=>{if(f.readOnly){c&&(c.innerHTML=`<div class="mono text-muted" style="font-size:11.5px;">${a(g||"继承默认模型")}</div>`);return}p&&Kt(p,f.boardState,{adapterName:m||"auto",model:g||""},{onSelectTier:W=>R(W),onOpenTierConfig:f.onOpenUserTierConfig}),c&&t.push(ft(c,{transport:f.transport,boardState:f.boardState,adapterName:m||f.boardState?.config?.defaultAdapter||"antigravity",value:g||"",allowEmpty:!0,emptyLabel:"继承默认 / 不指定",includeTierOptions:!0,allowCustom:!0,allowSaveCustom:!1,onChange:W=>R(W||void 0)}))},i=(p,c,m,g)=>{e.querySelector(`#${p}KnowEnabled`)?.addEventListener("change",R=>{let W=R.target.checked;g.onMutate(T=>{m(T,W?{...c(T)||{},enabled:!0}:void 0)})});let f=(R,W)=>{let T=e.querySelector(`#${p}${R}`);T&&(T.onchange=()=>g.onMutate(P=>{let L={...c(P)||{},enabled:!0};W(L,T.value),m(P,L)}))};f("KnowMode",(R,W)=>{R.mode=W||void 0}),f("KnowScope",(R,W)=>{R.scope=W||void 0}),f("KnowSource",(R,W)=>{R.sourceKind=W||void 0}),f("KnowCategory",(R,W)=>{R.category=W.trim()||void 0}),f("KnowMaxItems",(R,W)=>{let T=Number(W);R.maxItems=Number.isFinite(T)&&T>=1?Math.floor(T):5}),f("KnowMaxBytes",(R,W)=>{let T=Number(W);R.maxBytes=Number.isFinite(T)&&T>=256?Math.floor(T):2048}),f("KnowQuery",(R,W)=>{R.query=W.trim()||void 0})},o=p=>{let{def:c,readOnly:m,skills:g,schema:f}=p,R=m?" disabled":"",W=c.defaults||{},T=W.knowledge||{},P=c.contextPrefix||{},L=c.budgets||{},k=(c.kind||"").toLowerCase()==="subflow",D=Object.entries(c.inputs||{}),I=c.exits||[],B=f?.availableAdapters?.length?f.availableAdapters:(p.boardState?.adapters||[]).map(x=>x.name),C=f?.verifyPresets?.length?f.verifyPresets:p.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],h=(c.steps||[]).some(x=>$t(x.kind)==="verify"&&(x.verifyMode==="Command"||(x.mode||"").toLowerCase()==="command"));if(e.innerHTML=`<div class="wf-insp-head"><div><strong>流程属性</strong><span class="text-faint" style="margin-left:6px;">${c.steps?.length||0} 步骤</span></div><div class="action-bar">${m?'<button type="button" class="btn btn-primary btn-xs" id="wfInspForkBtn">派生副本编辑</button>':""}${p.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">`+(m?'<div class="banner banner-info" style="font-size:11.5px;">内置模板只读。可多选节点复制，或点击「派生副本编辑」。</div>':"")+(h?'<div class="banner banner-warn" style="font-size:11.5px;">⚠ 含 <code>verify(command)</code>：MCP 禁止保存，仅限 Web 看板人工授信保存。</div>':"")+'<div class="wf-insp-sec"><div class="wf-insp-sec-title">基本信息</div>'+Ye("名称","wfMetaName",c.name||"",m)+`<div class="wf-insp-row">${Ye("流程 ID","wfMetaId",c.id||"",m,{cls:"mono"})}${je("类型","wfMetaKind",qe([["workflow","主流程 (workflow)"],["subflow","子流程 (subflow)"]],(c.kind||"workflow").toLowerCase()),m)}</div><div class="wf-insp-row">${je("入口步骤","wfMetaEntry",qe((c.steps||[]).map(x=>[x.id,x.id]),c.entry||""),m)}${Ye("最大步数","wfMetaMaxSteps",c.maxTotalSteps??50,m,{type:"number",min:1,max:1e3})}</div><label class="field"><span>描述</span><textarea id="wfMetaDesc" rows="2"${R}>${a(c.description||"")}</textarea></label></div>`+(k?"":`<div class="wf-insp-sec"><div class="wf-insp-sec-title">运行预算控制 (budgets)</div><div class="wf-insp-row">${Ye("最大 Token（数字或 {{inputs.*}}）","wfBudgetTokens",L.maxTotalTokens??"",m,{cls:"mono",ph:"如 300000 或 {{inputs.maxTokens}}"})}${Ye("最大估算成本 USD","wfBudgetCost",L.maxEstimatedCostUsd??"",m,{cls:"mono",ph:"如 2.5 或 {{inputs.maxCost}}"})}</div>`+je("超预算跳转 (onBudgetExceeded)","wfBudgetExceeded",Dt(c,L.onBudgetExceeded),m)+"</div>")+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">稳定前缀注入 (contextPrefix · Prompt Cache)</div><label class="field"><span>文件列表（逗号或换行分隔，最多 5 个仓内相对路径）</span><textarea id="wfCtxPrefixFiles" rows="2" class="mono" style="font-size:11px;" placeholder="AGENTS.md, docs/spec.md"${R}>${a((P.files||[]).join(`
`))}</textarea></label><div class="wf-insp-row">${Ye("最大字节 (maxBytes)","wfCtxPrefixMaxBytes",P.maxBytes??"",m,{type:"number",min:256,max:32768,ph:"默认 6144"})}<label class="checkbox-inline" style="margin-top:14px;"><input id="wfCtxPrefixHint" type="checkbox"${P.includeMissingHint?" checked":""}${R}/>缺失文件提示</label></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">默认运行配置 (defaults)</div><div id="wfDefTierHost"></div><div id="wfDefModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${je("默认 Adapter","wfDefAdapter",qe([["","自动"],...B.map(x=>[x,x])],W.adapter||""),m)}${je("VerifyPreset","wfDefVerifyPreset",qe([["","默认"],...C.map(x=>[x,x])],W.verifyPreset||""),m)}</div><div class="wf-insp-row">${je("Workspace","wfDefWorkspace",qe([["","未指定"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],it(W.workspace)),m)}${je("Session","wfDefSession",qe([["","未指定"],["reuse","reuse"],["fresh","fresh"]],it(W.session)),m)}</div><div class="field" style="margin-top:6px;"><span>默认 Skills（冻结在稳定前缀区）</span>${Pi(W.skills||[],g,m,"defaults")}</div>`+Ci(T,m,"wfDef")+`</div><div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">输入参数 (inputs)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddInputBtn">+ 新增</button>'}</div><div class="wf-kv-list">`+(D.length===0?'<div class="text-faint" style="font-size:11px;">暂无 inputs</div>':D.map(([x,E])=>`<div class="wf-kv-card" data-input-name="${a(x)}"><div class="wf-insp-row"><input type="text" class="mono" data-in-rename="${a(x)}" value="${a(x)}" style="max-width:110px;font-size:11.5px;font-weight:600;"${R}/><select data-in-field="type"${R}>${qe([["string","string"],["boolean","boolean"],["number","number"]],E.type||"string")}</select><label class="checkbox-inline"><input type="checkbox" data-in-field="required"${E.required?" checked":""}${R}/>必填</label>${m?"":`<button type="button" class="btn btn-ghost btn-xs" data-rm-input="${a(x)}">✕</button>`}</div><div class="wf-insp-row"><input type="text" data-in-field="default" value="${a(E.default??"")}" placeholder="默认值"${R}/><input type="text" data-in-field="description" value="${a(E.description||"")}" placeholder="说明"${R}/></div></div>`).join(""))+"</div></div>"+(k?`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">子流程出口 (exits)</span>${m?"":'<button type="button" class="btn btn-xs" id="wfAddExitBtn">+ 出口</button>'}</div><div class="wf-skill-chips">${I.map(x=>`<span class="wf-skill-tag mono">${a(x)}${m?"":`<button type="button" class="wf-tag-x" data-rm-exit="${a(x)}">×</button>`}</span>`).join("")||'<span class="text-faint" style="font-size:11px;">暂无出口</span>'}</div></div>`:"")+"</div>",e.querySelector("#wfInspForkBtn")?.addEventListener("click",()=>p.onForkWorkflow()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>p.onCloseSheet?.()),r(e.querySelector("#wfDefTierHost"),e.querySelector("#wfDefModelHost"),W.adapter||"",W.model||"",p,x=>{p.onMutate(E=>{E.defaults={...E.defaults||{},model:x}})}),m)return;let H=(x,E)=>{let w=e.querySelector(`#${x}`);w&&(w.onchange=()=>p.onMutate(V=>E(V,w.value)))},F=x=>{x.budgets&&x.budgets.maxTotalTokens==null&&x.budgets.maxEstimatedCostUsd==null&&!x.budgets.onBudgetExceeded&&(x.budgets=void 0)},K=x=>{x.contextPrefix&&(!x.contextPrefix.files||x.contextPrefix.files.length===0)&&x.contextPrefix.maxBytes==null&&!x.contextPrefix.includeMissingHint&&(x.contextPrefix=void 0)};H("wfMetaName",(x,E)=>{x.name=E.trim()}),H("wfMetaId",(x,E)=>{E.trim()&&(x.id=E.trim())}),H("wfMetaKind",(x,E)=>{x.kind=E,E==="subflow"&&((!x.exits||x.exits.length===0)&&(x.exits=["done"]),x.budgets=void 0)}),H("wfMetaEntry",(x,E)=>{x.entry=E}),H("wfMetaMaxSteps",(x,E)=>{let w=Number(E);x.maxTotalSteps=Number.isFinite(w)&&w>0?w:50}),H("wfMetaDesc",(x,E)=>{x.description=E.trim()}),H("wfBudgetTokens",(x,E)=>{x.budgets={...x.budgets||{},maxTotalTokens:Ei(E)??null},F(x)}),H("wfBudgetCost",(x,E)=>{x.budgets={...x.budgets||{},maxEstimatedCostUsd:Ei(E)??null},F(x)}),H("wfBudgetExceeded",(x,E)=>{x.budgets={...x.budgets||{},onBudgetExceeded:E.trim()||void 0},F(x)}),H("wfCtxPrefixFiles",(x,E)=>{let w=E.split(/[\n,]/).map(V=>V.trim()).filter(Boolean).slice(0,5);x.contextPrefix={...x.contextPrefix||{},files:w},K(x)}),H("wfCtxPrefixMaxBytes",(x,E)=>{let w=E.trim()===""?void 0:Number(E);x.contextPrefix={...x.contextPrefix||{},maxBytes:w!==void 0&&Number.isFinite(w)?Math.floor(w):void 0},K(x)}),e.querySelector("#wfCtxPrefixHint")?.addEventListener("change",x=>{let E=x.target.checked;p.onMutate(w=>{w.contextPrefix={...w.contextPrefix||{},includeMissingHint:E||void 0},K(w)})}),H("wfDefAdapter",(x,E)=>{x.defaults={...x.defaults||{},adapter:E||void 0}}),H("wfDefVerifyPreset",(x,E)=>{x.defaults={...x.defaults||{},verifyPreset:E||void 0}}),H("wfDefWorkspace",(x,E)=>{x.defaults={...x.defaults||{},workspace:E||void 0}}),H("wfDefSession",(x,E)=>{x.defaults={...x.defaults||{},session:E||void 0}}),i("wfDef",x=>x.defaults?.knowledge,(x,E)=>{x.defaults={...x.defaults||{},knowledge:E}},p);let Y=x=>{let E=x.trim();E&&p.onMutate(w=>{let V=[...w.defaults?.skills||[]];!V.includes(E)&&V.length<8&&V.push(E),w.defaults={...w.defaults||{},skills:V}})};e.querySelector('[data-add-skill="defaults"]')?.addEventListener("change",x=>{Y(x.target.value)}),e.querySelector('[data-add-custom-skill-btn="defaults"]')?.addEventListener("click",()=>{let x=e.querySelector('[data-add-custom-skill-input="defaults"]');x?.value.trim()&&Y(x.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="defaults"]').forEach(x=>{x.onclick=()=>p.onMutate(E=>{E.defaults={...E.defaults||{},skills:(E.defaults?.skills||[]).filter(w=>w!==x.dataset.rmSkill)}})}),e.querySelector("#wfAddInputBtn")?.addEventListener("click",()=>{p.onMutate(x=>{x.inputs=x.inputs||{};let E=Object.keys(x.inputs).length+1;for(;x.inputs[`param_${E}`];)E++;x.inputs[`param_${E}`]={type:"string",required:!1,default:"",description:""}})}),e.querySelectorAll("[data-rm-input]").forEach(x=>{x.onclick=()=>p.onMutate(E=>{E.inputs&&delete E.inputs[x.dataset.rmInput]})}),e.querySelectorAll("[data-input-name]").forEach(x=>{let E=x.dataset.inputName,w=x.querySelector("[data-in-rename]");w&&(w.onchange=()=>{let V=w.value.trim();if(!V||V===E){w.value=E;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(V)){A("输入参数名仅支持字母、数字、下划线和短横线"),w.value=E;return}if(c.inputs&&c.inputs[V]!==void 0){A(`输入参数 '${V}' 已存在`),w.value=E;return}p.onMutate($=>{if(!$.inputs||$.inputs[E]===void 0)return;let q={};for(let[d,u]of Object.entries($.inputs))q[d===E?V:d]=u;$.inputs=q})}),x.querySelectorAll("[data-in-field]").forEach(V=>{V.onchange=()=>p.onMutate($=>{$.inputs=$.inputs||{};let q={...$.inputs[E]||{type:"string"}},d=V.dataset.inField;d==="required"?q.required=V.checked:d==="default"?q.default=V.value===""?void 0:V.value:d==="type"?q.type=V.value:d==="description"&&(q.description=V.value.trim()||void 0),$.inputs[E]=q})})}),e.querySelector("#wfAddExitBtn")?.addEventListener("click",()=>{p.onMutate(x=>{x.exits=[...x.exits||[]];let E=x.exits.length+1;for(;x.exits.includes(`exit_${E}`);)E++;x.exits.push(`exit_${E}`)})}),e.querySelectorAll("[data-rm-exit]").forEach(x=>{x.onclick=()=>p.onMutate(E=>{E.exits=(E.exits||[]).filter(w=>w!==x.dataset.rmExit)})})},l=(p,c)=>{let{def:m,readOnly:g,skills:f,schema:R,subflows:W}=p,T=g?" disabled":"",P=$t(c.kind),L=p.danglingByStep[c.id]||[],k=R?.availableAdapters?.length?R.availableAdapters:(p.boardState?.adapters||[]).map(d=>d.name),D=R?.verifyPresets?.length?R.verifyPresets:p.boardState?.config?.verifyPresets||["default","affected","fast","docs-only"],I=R?.checkPresets||[],B=it(c.verifyMode||c.mode||"test_queue")||"test_queue",C=it(c.deliverMode||c.mode||"auto")||"auto",h=it(c.publishMode||c.mode||"push_branch")||"push_branch",H=[...Object.keys(m.inputs||{}).map(d=>`{{inputs.${d}}}`),...(m.steps||[]).filter(d=>d.id!==c.id).slice(0,4).map(d=>`{{steps.${d.id}.summary}}`),"{{task.title}}","{{task.branch}}","{{run.storageDir}}","{{run.round}}","{{run.lastCheckpointId}}"],F=L.length>0?`<div class="banner banner-warn wf-dangling-banner"><div style="font-weight:600;margin-bottom:4px;">⚠ 跨流程粘贴产生 ${L.length} 条悬空出边</div>${L.map((d,u)=>`<div class="wf-dangling-row"><span><code>${a(d.edgeKind)}</code> 原→<code>${a(d.originalTarget)}</code></span><div class="action-bar">${!g&&d.suggestedTarget?`<button type="button" class="btn btn-primary btn-xs" data-dangling-connect="${u}">一键连向 ${a(d.suggestedTarget)}</button>`:""}${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-dangling-dismiss="${u}">忽略</button>`}</div></div>`).join("")}</div>`:"",K=P==="agent"||P==="decision"?`<div class="wf-insp-row" style="margin-top:4px;">${je("自动注入 Diff (includeDiff)","wfStepIncludeDiff",qe([["","none (不注入)"],["round","round (本轮增量)"],["cumulative","cumulative (相对基线累计)"]],it(c.includeDiff)),g)}${Ye("Diff 上限字节","wfStepDiffMaxBytes",c.diffMaxBytes??"",g,{type:"number",min:1024,max:65536,ph:"默认 16384"})}</div>`:"",Y="";if(P==="agent"){let d=c.outputs||[];Y=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">模型与执行环境</div><div id="wfStepTierHost"></div><div id="wfStepModelHost" style="margin-top:6px;"></div><div class="wf-insp-row" style="margin-top:6px;">${je("Adapter","wfStepAdapter",qe([["","继承"],...k.map(u=>[u,u])],c.adapter||""),g)}${je("Workspace","wfStepWorkspace",qe([["","继承"],["inherit","inherit"],["read_only","read_only"],["isolated","isolated"]],it(c.workspace)),g)}${je("Session","wfStepSession",qe([["","继承"],["reuse","reuse"],["fresh","fresh"]],it(c.session)),g)}</div><div class="field" style="margin-top:6px;"><span>挂载 Skills（支持 {{inputs.*}} 动态模板）</span>${Pi(c.skills||[],f,g,"step")}</div>`+Ci(c.knowledge,g,"wfStep")+K+'</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">Prompt 提示词与变量芯片</div>'+(g?"":`<div class="wf-var-chips">${H.map(u=>`<button type="button" class="wf-var-chip mono" data-insert-var="${a(u)}">${a(u)}</button>`).join("")}</div>`)+`<textarea id="wfStepPrompt" rows="5" class="mono" style="font-size:11.5px;" placeholder="输入步骤执行提示词..."${T}>${a(c.prompt||"")}</textarea><div class="wf-insp-row">${je("证据类型","wfStepEvidence",qe(["","none","plan","review","code","walkthrough","artifact"].map(u=>[u,u||"默认"]),it(c.evidenceKind)),g)}${je("治理桥接","wfStepBridge",qe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(u=>[u,u||"无"]),it(c.governanceBridge)),g)}</div><div class="wf-insp-subbox"><div class="wf-insp-sec-head"><span style="font-size:11.5px;font-weight:600;">声明产物 (outputs)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddOutputBtn">+ 产物</button>'}</div>`+(d.map((u,y)=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-out-path="${y}" value="${a(u.path)}" placeholder="plan.md"${T}/><label class="checkbox-inline"><input type="checkbox" data-out-req="${y}"${u.required!==!1?" checked":""}${T}/>必填</label>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-out-rm="${y}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">无显式声明产物</div>')+`</div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">确定性退出门禁 (exitConditions)</div><div class="wf-insp-row">${je("匹配模式","wfExitMatch",qe([["all","all (全部满足)"],["any","any (任一满足)"]],(c.exitConditions?.match||"all").toLowerCase()),g)}${Ye("最大拒退","wfExitMaxRej",c.exitConditions?.maxRejections??3,g,{type:"number",min:1,max:10})}</div>${ra(c.exitConditions?.checks||[],g,"exit")}</div>`}else if(P==="parallel"){let d=c.parallelBranches||[],u=it(c.joinMode||"all")||"all";Y=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">并行只读扇出 (parallel · ${d.length}/6)</span>${!g&&d.length<6?'<button type="button" class="btn btn-xs" id="wfAddParallelBranchBtn">+ 分支</button>':""}</div><div class="banner banner-info" style="font-size:11px;margin:0;">所有并行分支强制以 <code>read_only</code> + <code>fresh</code> 独立会话执行；可通过 <code>steps.${a(c.id)}/&lt;branchId&gt;.*</code> 引用分支结果。</div>`+je("汇合策略 (joinMode)","wfParallelJoinMode",qe([["all","all (等待全部完成)"],["fail_fast","fail_fast (遇失败立即中止其余)"]],u),g)+'<div class="wf-kv-list" style="margin-top:4px;">'+(d.length===0?'<div class="text-faint" style="font-size:11px;">至少需要 1 个并行分支</div>':d.map((y,O)=>`
              <details class="wf-parallel-branch-editor" ${O===0?"open":""}>
                <summary>
                  <span class="mono">⑂ ${a(y.id||`branch_${O+1}`)}</span>
                  <span class="text-muted" style="font-size:10.5px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(y.title||"")}</span>
                  ${y.model?`<span class="tag">${a(y.model)}</span>`:""}
                  ${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-pb-rm="${O}" title="删除分支">✕</button>`}
                </summary>
                <div class="wf-parallel-branch-body">
                  <div class="wf-insp-row">
                    <label class="field"><span>分支 ID</span><input type="text" class="mono" data-pb-field="id" data-pb-idx="${O}" value="${a(y.id)}"${T}/></label>
                    <label class="field"><span>标题</span><input type="text" data-pb-field="title" data-pb-idx="${O}" value="${a(y.title||"")}" placeholder="独立评审 A"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>Adapter</span><input type="text" class="mono" data-pb-field="adapter" data-pb-idx="${O}" value="${a(y.adapter||"")}" placeholder="继承或 {{inputs.*}}"${T}/></label>
                    <label class="field"><span>Model</span><input type="text" class="mono" data-pb-field="model" data-pb-idx="${O}" value="${a(y.model||"")}" placeholder="pro / flash / {{inputs.*}}"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>条件 (when)</span><input type="text" class="mono" data-pb-field="when" data-pb-idx="${O}" value="${a(y.when||"")}" placeholder="可选 inputs.* 表达式"${T}/></label>
                    <label class="field"><span>includeDiff</span><select data-pb-field="includeDiff" data-pb-idx="${O}"${T}>${qe([["","继承/none"],["none","none"],["round","round"],["cumulative","cumulative"]],it(y.includeDiff))}</select></label>
                    <label class="field"><span>diffMaxBytes</span><input type="number" min="1024" max="65536" data-pb-field="diffMaxBytes" data-pb-idx="${O}" value="${a(y.diffMaxBytes!=null?String(y.diffMaxBytes):"")}" placeholder="16384"${T}/></label>
                  </div>
                  <div class="wf-insp-row">
                    <label class="field"><span>证据类型</span><select data-pb-field="evidenceKind" data-pb-idx="${O}"${T}>${qe(["","none","plan","review","code","walkthrough","artifact"].map(U=>[U,U||"默认"]),it(y.evidenceKind))}</select></label>
                    <label class="field"><span>治理桥接</span><select data-pb-field="governanceBridge" data-pb-idx="${O}"${T}>${qe(["","none","submit_plan","update_plan","record_review","record_parent_audit","record_lesson"].map(U=>[U,U||"无"]),it(y.governanceBridge))}</select></label>
                  </div>
                  <label class="field"><span>Skills（逗号分隔，支持 {{inputs.*}}）</span><input type="text" class="mono" data-pb-field="skills" data-pb-idx="${O}" value="${a((y.skills||[]).join(", "))}" placeholder="可选"${T}/></label>
                  <label class="field"><span>声明产物路径（逗号分隔）</span><input type="text" class="mono" data-pb-field="outputs" data-pb-idx="${O}" value="${a((y.outputs||[]).map(U=>U.path).join(", "))}" placeholder="review-a.md"${T}/></label>
                  <label class="field"><span>分支提示词 (prompt)</span><textarea rows="3" class="mono" style="font-size:11px;" data-pb-field="prompt" data-pb-idx="${O}" placeholder="输入该并行分支的独立审阅/分析指令..."${T}>${a(y.prompt||"")}</textarea></label>
                  <div class="wf-insp-subbox">
                    <span style="font-size:11px;font-weight:600;">分支退出门禁 (exitConditions)</span>
                    ${ra(y.exitConditions?.checks||[],g,`pb_exit_${O}`)}
                  </div>
                </div>
              </details>
            `).join(""))+"</div></div>"}else if(P==="approval")Y=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">人工审批配置</div><label class="field"><span>审批提示说明</span><textarea id="wfStepPrompt" rows="3"${T}>${a(c.prompt||"")}</textarea></label>${Ye("关联产物路径（逗号分隔）","wfStepArtifacts",(c.artifactPaths||[]).join(", "),g,{cls:"mono",ph:"plan.md, review.md"})}<label class="checkbox-inline"><input id="wfStepReqNote" type="checkbox"${c.requireNoteOnReject?" checked":""}${T}/>驳回时必须填写原因说明</label></div>`;else if(P==="verify"){let d=c.checks?.length?c.checks:c.check?.checks||[],u=[["","— 选择预设 —"],...I.map(y=>[y.name,y.description?`${y.name} · ${y.description}`:y.name])];c.checkPreset&&!I.some(y=>y.name===c.checkPreset)&&u.push([c.checkPreset,c.checkPreset]),Y='<div class="wf-insp-sec"><div class="wf-insp-sec-title">服务端验证配置 (verify)</div>'+je("验证模式 (mode)","wfVerifyMode",qe([["test_queue","test_queue (托管测试队列)"],["check_preset","check_preset (受信任预设)"],["check","check (确定性门禁)"],["command","command (自定义命令 · 需授信)"]],B),g)+(B==="command"?'<div class="banner banner-warn" style="font-size:11px;">MCP 通道禁止保存 verify(command)，建议使用 check_preset 或在 Web 看板授信保存。</div>':"")+(B==="test_queue"?`<div class="wf-insp-row">${je("VerifyPreset","wfStepVerifyPreset",qe([["","默认"],...D.map(y=>[y,y])],c.verifyPreset||""),g)}${Ye("Filter","wfStepFilter",c.filter||"",g,{cls:"mono"})}</div>`:"")+(B==="check_preset"?je("CheckPreset","wfStepCheckPreset",qe(u,c.checkPreset||""),g):"")+(B==="check"?`${je("匹配模式","wfVerifyMatch",qe([["all","all"],["any","any"]],(c.match||c.check?.match||"all").toLowerCase()),g)}${ra(d,g,"verify")}`:"")+(B==="command"?`${Ye("命令 (command)","wfStepCommand",c.command||"",g,{cls:"mono"})}<div class="wf-insp-row">${Ye("工作目录","wfStepWorkDir",c.workingDirectory||"",g,{cls:"mono"})}${Ye("超时(秒)","wfStepTimeout",c.timeoutSeconds??300,g,{type:"number",min:5,max:3600})}</div>`:"")+"</div>"}else if(P==="decision"){let d=c.branches||[];Y=`<div class="wf-insp-sec"><div class="wf-insp-sec-head"><span class="wf-insp-sec-title">决策分支 (branches)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddBranchBtn">+ 分支</button>'}</div><label class="field"><span>决策说明</span><textarea id="wfStepPrompt" rows="2"${T}>${a(c.prompt||"")}</textarea></label>`+K+'<div class="wf-kv-list">'+(d.map((u,y)=>`<div class="wf-kv-card"><div class="wf-insp-row"><input type="text" class="mono" data-br-field="name" data-br-idx="${y}" value="${a(u.name)}" placeholder="分支名"${T}/><select data-br-field="role" data-br-idx="${y}"${T}>${qe([["pass","pass"],["fail","fail"],["escalate","escalate"]],(u.role||"pass").toLowerCase())}</select>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-br-rm="${y}">✕</button>`}</div><div class="wf-insp-row"><select data-br-field="target" data-br-idx="${y}"${T}>${Dt(m,u.target,c.id)}</select></div><div class="wf-insp-row"><label class="checkbox-inline"><input type="checkbox" data-br-field="countsTowardLoop" data-br-idx="${y}"${u.countsTowardLoop??u.role?.toLowerCase()==="fail"?" checked":""}${T}/>计入循环</label><label class="checkbox-inline"><input type="checkbox" data-br-field="startsNewRound" data-br-idx="${y}"${u.startsNewRound?" checked":""}${T}/>开启新轮次 (startsNewRound)</label></div></div>`).join("")||'<div class="text-faint" style="font-size:11px;">暂无分支</div>')+"</div></div>"}else if(P==="publish")Y=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">分阶段分支交付 (publish · 非终态)</div>${je("发布模式","wfPublishMode",qe([["push_branch","push_branch (推任务分支)"],["merge_branch","merge_branch (合入目标分支并推)"]],h),g)}<div class="wf-insp-row">${Ye("目标分支","wfStepTargetBranch",c.targetBranch||"",g,{cls:"mono",ph:"dev / {{inputs.stageBranch}}"})}${Ye("远端分支","wfStepRemoteBranch",c.remoteBranch||"",g,{cls:"mono"})}</div></div>`;else if(P==="deliver")Y=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">终态交付配置 (deliver)</div>${je("交付模式","wfDeliverMode",qe([["auto","auto"],["merge_queue","merge_queue"],["branch_only","branch_only"],["complete","complete"]],C),g)}<div class="wf-insp-row">${Ye("目标分支","wfStepTargetBranch",c.targetBranch||"",g,{cls:"mono",ph:"默认主干"})}${Ye("Walkthrough","wfStepWalkthrough",c.walkthroughPath||"",g,{cls:"mono"})}</div><label class="checkbox-inline"><input id="wfStepPushBranch" type="checkbox"${c.pushBranch?" checked":""}${T}/>自动推送分支 (pushBranch)</label><label class="field"><span>总结模板</span><textarea id="wfStepSummaryTpl" rows="2"${T}>${a(c.summaryTemplate||"")}</textarea></label></div>`;else if(P==="subflow"){let d=[["","— 选择子流程 —"],...W.map(y=>[y.canonicalRef,`${y.name||y.bareId} (${y.canonicalRef})`])];c.uses&&!W.some(y=>y.canonicalRef===c.uses||y.bareId===c.uses)&&d.push([c.uses,c.uses]);let u=Object.entries(c.exits||{});Y=`<div class="wf-insp-sec"><div class="wf-insp-sec-title">子流程调用 (subflow)</div>${je("引用子流程 (uses)","wfStepUses",qe(d,c.uses||""),g)}<div class="wf-insp-sec-head" style="margin-top:6px;"><span style="font-size:11.5px;font-weight:600;">出口映射 (exits)</span>${g?"":'<button type="button" class="btn btn-xs" id="wfAddSfExitBtn">+ 映射</button>'}</div>${u.map(([y,O])=>`<div class="wf-insp-row" style="margin-top:4px;"><input type="text" class="mono" data-sf-exit-rename="${a(y)}" value="${a(y)}" style="max-width:96px;"${T}/><select data-sf-exit="${a(y)}"${T}>${Dt(m,O,c.id)}</select>${g?"":`<button type="button" class="btn btn-ghost btn-xs" data-sf-exit-rm="${a(y)}">✕</button>`}</div>`).join("")||'<div class="text-faint" style="font-size:11px;">尚未配置出口映射</div>'}</div>`}let x=P!=="subflow"?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">检查点与宿主资源锁 (checkpoint / resourceLock)</div><div class="wf-insp-row">${je("检查点 (checkpoint)","wfStepCheckpoint",qe([["","none (不保存)"],["before","before (步前)"],["after","after (步后)"],["both","both (步前后)"]],it(c.checkpoint)),g)}${Ye("检查点标签","wfStepCheckpointLabel",c.checkpointLabel||"",g,{cls:"mono",ph:"可选，如 round-{{run.round}}"})}</div>`+Ye("宿主互斥资源锁 (resourceLock)","wfStepResourceLock",c.resourceLock||"",g,{cls:"mono",ph:"如 gpu-0 或 {{inputs.benchLock}}"})+"</div>":"",E="";if(P==="agent"||P==="parallel"?E=je("下一步 (next)","",Dt(m,c.next,c.id),g,'data-edge-field="next"'):P==="approval"?E=`<div class="wf-insp-row">${je("批准 (onApprove)","",Dt(m,c.onApprove,c.id),g,'data-edge-field="onApprove"')}${je("驳回 (onReject)","",Dt(m,c.onReject,c.id),g,'data-edge-field="onReject"')}</div>`:P==="verify"||P==="publish"?E=`<div class="wf-insp-row">${je("通过 (onPass)","",Dt(m,c.onPass,c.id),g,'data-edge-field="onPass"')}${je("失败 (onFail)","",Dt(m,c.onFail,c.id),g,'data-edge-field="onFail"')}</div>`:P==="deliver"&&(E=je("合入失败 (onMergeFail)","",Dt(m,c.onMergeFail,c.id),g,'data-edge-field="onMergeFail"')),e.innerHTML=`<div class="wf-insp-head"><div style="min-width:0;display:flex;align-items:center;gap:6px;"><strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(c.title||c.id)}</strong><span class="tag">${a(P)}</span></div><div class="action-bar"><button type="button" class="btn btn-xs" id="wfStepCopyBtn">复制</button>${g?"":'<button type="button" class="btn btn-danger btn-xs" id="wfStepDelBtn">删除</button>'}${p.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div></div><div class="wf-insp-body">${F}<div class="wf-insp-sec"><div class="wf-insp-sec-title">步骤标识与类型</div><div class="wf-insp-row">${Ye("步骤 ID（级联重命名）","wfStepId",c.id,g,{cls:"mono"})}${je("类型","wfStepKind",qe(["agent","parallel","approval","verify","decision","publish","deliver","subflow"].map(d=>[d,d]),P),g)}</div><div class="wf-insp-row">${Ye("显示标题","wfStepTitle",c.title||"",g,{ph:"步骤标题"})}${Ye("条件跳过 (when)","wfStepWhen",c.when||"",g,{cls:"mono",ph:"inputs.skip != 'true'"})}</div></div>`+Y+x+`<div class="wf-insp-sec"><div class="wf-insp-sec-title">连线与循环上限</div>${E}<div class="wf-insp-row" style="margin-top:4px;">${Ye("最大循环","wfStepMaxIter",c.maxIterations??"",g,{type:"number",min:1,max:50,ph:"无限制"})}${je("超限逃逸","",Dt(m,c.onMaxIterations,c.id),g,'data-edge-field="onMaxIterations"')}</div></div></div>`,e.querySelector("#wfStepCopyBtn")?.addEventListener("click",()=>p.onCopySelection()),e.querySelector("#wfStepDelBtn")?.addEventListener("click",()=>p.onDeleteSelection()),e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>p.onCloseSheet?.()),e.querySelectorAll("[data-dangling-connect]").forEach(d=>{d.onclick=()=>{let u=L[Number(d.dataset.danglingConnect)];u?.suggestedTarget&&p.onResolveDangling(c.id,u,u.suggestedTarget)}}),e.querySelectorAll("[data-dangling-dismiss]").forEach(d=>{d.onclick=()=>p.onDismissDangling(c.id,Number(d.dataset.danglingDismiss))}),P==="agent"&&r(e.querySelector("#wfStepTierHost"),e.querySelector("#wfStepModelHost"),c.adapter||m.defaults?.adapter||"",c.model||"",p,d=>{p.onMutate(u=>{let y=u.steps.find(O=>O.id===c.id);y&&(y.model=d)})}),g)return;let w=d=>{p.onMutate(u=>{let y=u.steps.find(O=>O.id===c.id);y&&d(y)})},V=e.querySelector("#wfStepId");V&&(V.onchange=()=>{let d=V.value.trim();if(!(!d||d===c.id)){if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(d)){A("步骤 ID 仅支持字母、数字、下划线和短横线"),V.value=c.id;return}if(m.steps.some(u=>u.id===d)){A(`步骤 ID '${d}' 已存在`),V.value=c.id;return}p.onMutate(u=>{let y=Bi(u,c.id,d);u.entry=y.entry,u.budgets=y.budgets,u.steps=y.steps}),p.onSelectSteps([d])}});let $=(d,u)=>{let y=e.querySelector(`#${d}`);y&&(y.onchange=()=>w(O=>u(O,y.value)))};$("wfStepKind",(d,u)=>{d.kind=u,d.mode=void 0,d.verifyMode=void 0,d.deliverMode=void 0,d.publishMode=void 0,u==="verify"?d.mode="test_queue":u==="deliver"?d.mode="auto":u==="publish"?d.mode="push_branch":u==="parallel"&&(d.joinMode=d.joinMode||"all",(!d.parallelBranches||d.parallelBranches.length===0)&&(d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更。"},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更。"}]))}),$("wfStepTitle",(d,u)=>{d.title=u.trim()||void 0}),$("wfStepWhen",(d,u)=>{d.when=u.trim()||void 0}),$("wfStepAdapter",(d,u)=>{d.adapter=u||void 0}),$("wfStepWorkspace",(d,u)=>{d.workspace=u||void 0}),$("wfStepSession",(d,u)=>{d.session=u||void 0}),$("wfStepPrompt",(d,u)=>{d.prompt=u||void 0}),$("wfStepEvidence",(d,u)=>{d.evidenceKind=u||void 0}),$("wfStepBridge",(d,u)=>{d.governanceBridge=u||void 0}),$("wfStepCheckpoint",(d,u)=>{d.checkpoint=u||void 0}),$("wfStepCheckpointLabel",(d,u)=>{d.checkpointLabel=u.trim()||void 0}),$("wfStepIncludeDiff",(d,u)=>{d.includeDiff=u||void 0}),$("wfStepDiffMaxBytes",(d,u)=>{let y=u.trim()===""?void 0:Number(u);d.diffMaxBytes=y!==void 0&&Number.isFinite(y)&&y>=1024?Math.floor(y):void 0}),$("wfStepResourceLock",(d,u)=>{d.resourceLock=u.trim()||void 0}),$("wfParallelJoinMode",(d,u)=>{d.joinMode=u||"all"}),$("wfStepArtifacts",(d,u)=>{d.artifactPaths=u.split(",").map(y=>y.trim()).filter(Boolean)}),$("wfVerifyMode",(d,u)=>{d.mode=u,d.verifyMode=void 0}),$("wfStepVerifyPreset",(d,u)=>{d.verifyPreset=u||void 0}),$("wfStepFilter",(d,u)=>{d.filter=u.trim()||void 0}),$("wfStepCheckPreset",(d,u)=>{d.checkPreset=u||void 0}),$("wfVerifyMatch",(d,u)=>{d.match=u}),$("wfStepCommand",(d,u)=>{d.command=u.trim()||void 0}),$("wfStepWorkDir",(d,u)=>{d.workingDirectory=u.trim()||void 0}),$("wfStepTimeout",(d,u)=>{d.timeoutSeconds=Number(u)||void 0}),$("wfPublishMode",(d,u)=>{d.mode=u,d.publishMode=void 0}),$("wfDeliverMode",(d,u)=>{d.mode=u,d.deliverMode=void 0}),$("wfStepTargetBranch",(d,u)=>{d.targetBranch=u.trim()||void 0}),$("wfStepRemoteBranch",(d,u)=>{d.remoteBranch=u.trim()||void 0}),$("wfStepWalkthrough",(d,u)=>{d.walkthroughPath=u.trim()||void 0}),$("wfStepSummaryTpl",(d,u)=>{d.summaryTemplate=u||void 0}),$("wfStepUses",(d,u)=>{d.uses=u||void 0}),$("wfStepMaxIter",(d,u)=>{let y=Number(u);d.maxIterations=Number.isFinite(y)&&y>=1?y:void 0}),$("wfExitMatch",(d,u)=>{d.exitConditions={...d.exitConditions||{},match:u}}),$("wfExitMaxRej",(d,u)=>{d.exitConditions={...d.exitConditions||{},maxRejections:Number(u)||3}}),e.querySelector("#wfStepReqNote")?.addEventListener("change",d=>w(u=>{u.requireNoteOnReject=d.target.checked})),e.querySelector("#wfStepPushBranch")?.addEventListener("change",d=>w(u=>{u.pushBranch=d.target.checked})),e.querySelectorAll("[data-insert-var]").forEach(d=>{d.onclick=()=>{let u=e.querySelector("#wfStepPrompt"),y=d.dataset.insertVar||"";if(!u||!y)return;let O=u.selectionStart??u.value.length,U=u.selectionEnd??u.value.length;u.value=u.value.slice(0,O)+y+u.value.slice(U),u.focus(),u.setSelectionRange(O+y.length,O+y.length),w(b=>{b.prompt=u.value})}});let q=d=>{let u=d.trim();u&&w(y=>{let O=[...y.skills||[]];!O.includes(u)&&O.length<8&&O.push(u),y.skills=O})};e.querySelector('[data-add-skill="step"]')?.addEventListener("change",d=>{q(d.target.value)}),e.querySelector('[data-add-custom-skill-btn="step"]')?.addEventListener("click",()=>{let d=e.querySelector('[data-add-custom-skill-input="step"]');d?.value.trim()&&q(d.value)}),e.querySelectorAll('[data-rm-skill][data-skill-prefix="step"]').forEach(d=>{d.onclick=()=>w(u=>{u.skills=(u.skills||[]).filter(y=>y!==d.dataset.rmSkill)})}),P==="agent"&&i("wfStep",d=>d.steps.find(u=>u.id===c.id)?.knowledge,(d,u)=>{let y=d.steps.find(O=>O.id===c.id);y&&(y.knowledge=u)},p),P==="parallel"&&(e.querySelector("#wfAddParallelBranchBtn")?.addEventListener("click",()=>w(d=>{let u=[...d.parallelBranches||[]];if(u.length>=6)return;let y=u.length+1;for(;u.some(O=>O.id===`branch_${y}`);)y++;u.push({id:`branch_${y}`,title:`并行分支 ${y}`,workspace:"read_only",session:"fresh",prompt:"请独立完成分析并汇报结果。"}),d.parallelBranches=u})),e.querySelectorAll("[data-pb-rm]").forEach(d=>{d.onclick=u=>{u.preventDefault(),u.stopPropagation();let y=Number(d.dataset.pbRm);w(O=>{O.parallelBranches=(O.parallelBranches||[]).filter((U,b)=>b!==y)})}}),e.querySelectorAll("[data-pb-field]").forEach(d=>{d.onchange=()=>{let u=Number(d.dataset.pbIdx),y=d.dataset.pbField,O=d.value;w(U=>{let b=[...U.parallelBranches||[]],M=b[u];if(M){if(y==="id"){let S=O.trim();if(!S||!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(S)){A("分支 ID 仅支持字母、数字、下划线和短横线"),d.value=M.id;return}if(b.some((_,Z)=>Z!==u&&_.id===S)){A(`并行分支 ID '${S}' 已存在`),d.value=M.id;return}M.id=S}else if(y==="diffMaxBytes"){let S=O.trim()===""?void 0:Number(O);M.diffMaxBytes=S!==void 0&&Number.isFinite(S)&&S>=1024?Math.floor(S):void 0}else y==="skills"?M.skills=O.split(",").map(S=>S.trim()).filter(Boolean).slice(0,8):y==="outputs"?M.outputs=O.split(",").map(S=>S.trim()).filter(Boolean).map(S=>({path:S,required:!0})):y==="prompt"?M.prompt=O||void 0:M[y]=O.trim()||void 0;U.parallelBranches=b}})}}),(c.parallelBranches||[]).forEach((d,u)=>{s(e,`pb_exit_${u}`,y=>y.steps.find(O=>O.id===c.id)?.parallelBranches?.[u]?.exitConditions?.checks||[],(y,O)=>{let U=y.steps.find(b=>b.id===c.id)?.parallelBranches?.[u];U&&(U.exitConditions=O.length>0?{...U.exitConditions||{},checks:O}:void 0)},p)})),e.querySelector("#wfAddOutputBtn")?.addEventListener("click",()=>w(d=>{d.outputs=[...d.outputs||[],{path:"artifact.md",required:!0}]})),e.querySelectorAll("[data-out-path]").forEach(d=>{d.onchange=()=>w(u=>{u.outputs?.[Number(d.dataset.outPath)]&&(u.outputs[Number(d.dataset.outPath)].path=d.value.trim())})}),e.querySelectorAll("[data-out-req]").forEach(d=>{d.onchange=()=>w(u=>{u.outputs?.[Number(d.dataset.outReq)]&&(u.outputs[Number(d.dataset.outReq)].required=d.checked)})}),e.querySelectorAll("[data-out-rm]").forEach(d=>{d.onclick=()=>w(u=>{u.outputs=(u.outputs||[]).filter((y,O)=>O!==Number(d.dataset.outRm))})}),s(e,"exit",d=>d.steps.find(u=>u.id===c.id)?.exitConditions?.checks||[],(d,u)=>{let y=d.steps.find(O=>O.id===c.id);y&&(y.exitConditions=u.length>0?{...y.exitConditions||{},checks:u}:void 0)},p),s(e,"verify",d=>{let u=d.steps.find(y=>y.id===c.id);return u?.checks?.length?u.checks:u?.check?.checks||[]},(d,u)=>{let y=d.steps.find(O=>O.id===c.id);y&&(y.checks=u,y.check=void 0)},p),e.querySelector("#wfAddBranchBtn")?.addEventListener("click",()=>w(d=>{d.branches=[...d.branches||[],{name:`branch_${(d.branches?.length||0)+1}`,target:"",role:"pass"}]})),e.querySelectorAll("[data-br-rm]").forEach(d=>{d.onclick=()=>w(u=>{u.branches=(u.branches||[]).filter((y,O)=>O!==Number(d.dataset.brRm))})}),e.querySelectorAll("[data-br-field]").forEach(d=>{d.onchange=()=>w(u=>{let y=u.branches?.[Number(d.dataset.brIdx)];if(!y)return;let O=d.dataset.brField;O==="countsTowardLoop"?y.countsTowardLoop=d.checked:O==="startsNewRound"?y.startsNewRound=d.checked||void 0:O==="name"?y.name=d.value.trim():O==="role"?y.role=d.value:O==="target"&&(y.target=d.value)})}),e.querySelector("#wfAddSfExitBtn")?.addEventListener("click",()=>w(d=>{d.exits={...d.exits||{}};let u=Object.keys(d.exits).length+1,y=u===1?"done":`exit_${u}`;for(;d.exits[y]!==void 0;)u++,y=`exit_${u}`;d.exits[y]=""})),e.querySelectorAll("[data-sf-exit-rename]").forEach(d=>{d.onchange=()=>{let u=d.dataset.sfExitRename,y=d.value.trim();if(!y||y===u){d.value=u;return}if(!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(y)){A("出口名仅支持字母、数字、下划线和短横线"),d.value=u;return}if(c.exits&&c.exits[y]!==void 0){A(`出口 '${y}' 已存在`),d.value=u;return}w(O=>{if(!O.exits||O.exits[u]===void 0)return;let U={};for(let[b,M]of Object.entries(O.exits))U[b===u?y:b]=M;O.exits=U})}}),e.querySelectorAll("[data-sf-exit]").forEach(d=>{d.onchange=()=>w(u=>{u.exits={...u.exits||{},[d.dataset.sfExit]:d.value}})}),e.querySelectorAll("[data-sf-exit-rm]").forEach(d=>{d.onclick=()=>w(u=>{u.exits&&delete u.exits[d.dataset.sfExitRm]})}),e.querySelectorAll("[data-edge-field]").forEach(d=>{d.onchange=()=>w(u=>{u[d.dataset.edgeField]=d.value||void 0})})},v=p=>{let{def:c,selectedStepIds:m,readOnly:g,skills:f}=p,R=new Set(m),W=(c.steps||[]).filter(P=>R.has(P.id)),T=W.filter(P=>$t(P.kind)==="agent").length;e.innerHTML=`<div class="wf-insp-head"><strong>已多选 ${W.length} 个节点</strong>${p.onCloseSheet?'<button type="button" class="btn btn-xs wf-sheet-back-btn" id="wfInspBackBtn">← 返回画布</button>':""}</div><div class="wf-insp-body"><div class="wf-skill-chips">${W.map(P=>`<span class="tag mono">${a(P.id)}</span>`).join("")}</div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量操作</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-primary btn-sm" id="wfMultiCopyBtn">📋 复制 (${W.length})</button><button type="button" class="btn btn-sm" id="wfMultiSubflowBtn">⧉ 另存子流程</button>${g?"":'<button type="button" class="btn btn-danger btn-sm" id="wfMultiDelBtn">删除选中</button>'}</div></div>`+(!g&&T>0?`<div class="wf-insp-sec"><div class="wf-insp-sec-title">批量模型档位 (${T} Agent)</div><div class="action-bar" style="flex-wrap:wrap;"><button type="button" class="btn btn-xs" data-batch-tier="pro">Pro</button><button type="button" class="btn btn-xs" data-batch-tier="flash">Flash</button><button type="button" class="btn btn-xs" data-batch-tier="lite">Lite</button><button type="button" class="btn btn-ghost btn-xs" data-batch-tier="">清除</button></div></div><div class="wf-insp-sec"><div class="wf-insp-sec-title">批量追加 Skill</div><select id="wfBatchAddSkill" class="wf-mini-select"><option value="">选择 Skill…</option>${f.map(P=>`<option value="${a(P.canonicalRef)}">[${a(P.layer)}] ${a(P.name||P.bareId)}</option>`).join("")}</select></div>`:"")+"</div>",e.querySelector("#wfInspBackBtn")?.addEventListener("click",()=>p.onCloseSheet?.()),e.querySelector("#wfMultiCopyBtn")?.addEventListener("click",()=>p.onCopySelection()),e.querySelector("#wfMultiSubflowBtn")?.addEventListener("click",()=>p.onSaveAsSubflow()),e.querySelector("#wfMultiDelBtn")?.addEventListener("click",()=>p.onDeleteSelection()),e.querySelectorAll("[data-batch-tier]").forEach(P=>{P.onclick=()=>{let L=P.dataset.batchTier||void 0;p.onMutate(k=>{for(let D of k.steps)R.has(D.id)&&$t(D.kind)==="agent"&&(D.model=L)}),A(`已批量设置 ${T} 个节点模型档位`)}}),e.querySelector("#wfBatchAddSkill")?.addEventListener("change",P=>{let L=P.target.value;L&&(p.onMutate(k=>{for(let D of k.steps)if(R.has(D.id)&&$t(D.kind)==="agent"){let I=[...D.skills||[]];!I.includes(L)&&I.length<8&&I.push(L),D.skills=I}}),A(`已向 ${T} 个节点追加 Skill`))})};return{render(p){if(n(),p.selectedStepIds.length>1)v(p);else if(p.selectedStepIds.length===1){let c=(p.def.steps||[]).find(m=>m.id===p.selectedStepIds[0]);c?l(p,c):o(p)}else o(p)},destroy(){n()}}}function Ai(e){return e==="Repo"?'<span class="tag tag-branch">Repo</span>':e==="Global"?'<span class="tag tag-plan">Global</span>':'<span class="tag">Builtin</span>'}function Ri(e,t,n={}){let{state:s}=e,r=null,i=null,o=null,l=null,v=null,p=()=>!!(r&&r.querySelector(".wf-studio")),c=()=>{if(!r)return;let h=r.querySelector("#wfStudioList");if(!h)return;let H=s.searchQuery.trim().toLowerCase(),F=s.workflows.filter(K=>!s.includeShadowed&&K.shadowedBy||s.layerFilter&&K.layer!==s.layerFilter||s.kindFilter&&K.kind!==s.kindFilter?!1:H?`${K.canonicalRef} ${K.bareId} ${K.name} ${K.description}`.toLowerCase().includes(H):!0);if(F.length===0){h.innerHTML='<div class="empty-col" style="padding:16px;">未匹配到工作流模板</div>';return}h.innerHTML=F.map(K=>`
        <button type="button" class="wf-lib-item ${s.selectedRef===K.canonicalRef&&!s.isNewDraft?"is-selected":""}" data-studio-ref="${a(K.canonicalRef)}">
          <div class="wf-lib-item-top">
            <strong class="wf-lib-item-name">${a(K.name||K.bareId)}</strong>
            ${Ai(K.layer)}
          </div>
          <div class="wf-lib-item-ref mono">${a(K.canonicalRef)}</div>
          <div class="wf-lib-item-badges">
            <span class="tag">${K.kind==="Subflow"?"子流程":"主流程"}</span>
            ${K.isReadOnly?'<span class="tag">只读</span>':""}
            ${K.hasCommandVerify?'<span class="tag tag-warn">command</span>':""}
            ${K.shadowedBy?`<span class="tag tag-warn">被 ${a(K.shadowedBy)} 遮蔽</span>`:""}
          </div>
        </button>
      `).join(""),h.querySelectorAll("[data-studio-ref]").forEach(K=>{K.onclick=()=>{let Y=K.dataset.studioRef;Y&&e.loadWorkflowByRef(Y)}})},m=()=>{if(!r)return;let h=r.querySelector("#wfClipboardTray");if(!h)return;let H=Gn();if(!H){h.classList.add("hidden"),h.innerHTML="";return}let F=s.selectedStepIds.length===1;h.classList.remove("hidden"),h.innerHTML=`
      <span class="wf-clip-info">📋 已复制 <strong>${H.steps.length}</strong> 个节点 <span class="text-muted mono">(${a(H.sourceWorkflowRef)})</span></span>
      <div class="action-bar" style="gap:4px;">
        <button type="button" class="btn btn-primary btn-xs" id="wfClipPasteBtn" title="智能粘贴到当前工作流 (Ctrl+V)">粘贴 Ctrl+V</button>
        ${F?`<button type="button" class="btn btn-xs" id="wfClipPasteAfterBtn" title="接在所选节点 ${a(s.selectedStepIds[0])} 后粘贴">接在选中后</button>`:""}
        <button type="button" class="btn btn-ghost btn-xs" id="wfClipClearBtn" title="清空节点剪贴板">✕</button>
      </div>
    `,h.querySelector("#wfClipPasteBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!1)}),h.querySelector("#wfClipPasteAfterBtn")?.addEventListener("click",()=>{e.handleSmartPaste(!0)}),h.querySelector("#wfClipClearBtn")?.addEventListener("click",()=>{Si()})},g=()=>{if(!r)return;let h=r.querySelector("#wfDiskConflictBanner");if(h){if(!s.diskConflictSha){h.classList.add("hidden"),h.innerHTML="";return}h.classList.remove("hidden"),h.innerHTML=`
      <span>⚠ 磁盘版本已更新${s.isDirty?"（当前草稿有未保存修改）":""} · 请选择处理方式：</span>
      <div class="action-bar" style="gap:5px;">
        <button type="button" class="btn btn-sm" id="wfReloadDiskBtn">重新加载</button>
        ${s.isDirty?'<button type="button" class="btn btn-warn btn-sm" id="wfForceOverwriteBtn">强制覆盖保存</button>':""}
        <button type="button" class="btn btn-ghost btn-sm" id="wfIgnoreDiskBtn">忽略</button>
      </div>
    `,h.querySelector("#wfReloadDiskBtn")?.addEventListener("click",()=>{s.selectedRef&&e.loadWorkflowByRef(s.selectedRef,!0)}),h.querySelector("#wfForceOverwriteBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!0)}),h.querySelector("#wfIgnoreDiskBtn")?.addEventListener("click",()=>{s.diskConflictIgnoredSha=s.diskConflictSha,s.diskConflictSha=null,g()})}},f=()=>{if(!r)return;let h=r.querySelector("#wfStudioDiagBar");if(!h)return;if(s.diagnostics.length===0){h.classList.add("hidden"),h.innerHTML="";return}let H=s.diagnostics.filter(F=>!F.isWarning).length;h.classList.remove("hidden"),h.innerHTML=`
      <div class="wf-diag-chips">
        ${s.diagnostics.slice(0,6).map(F=>`
          <button type="button" class="wf-diag-chip ${F.isWarning?"is-warn":"is-err"}" data-diag-step="${a(F.stepId||"")}" title="${a(F.message)}">
            ${F.isWarning?"⚠":"✕"} [${a(F.code)}] ${F.stepId?`${a(F.stepId)}: `:""}${a(F.message)}
          </button>
        `).join("")}
        ${s.diagnostics.length>6?`<span class="text-muted" style="font-size:11px;">+${s.diagnostics.length-6} 条诊断</span>`:""}
      </div>
      <span class="text-faint" style="font-size:11px;white-space:nowrap;">${H>0?`${H} 错误`:"仅警告"}</span>
    `,h.querySelectorAll("[data-diag-step]").forEach(F=>{F.onclick=()=>{let K=F.dataset.diagStep?.split("/")[0];!K||!s.draftDef||s.draftDef.steps.some(Y=>Y.id===K)&&(s.selectedStepIds=[K],s.activePane="canvas",D(!1),i?.centerOnNodes([K]))}})},R=()=>{if(!r)return;let h=r.querySelector("#wfStudioTitle"),H=r.querySelector("#wfStudioMeta");h&&(h.innerHTML=`
        <span>${a(s.draftDef?.name||s.draftDef?.id||"未选择工作流")}</span>
        ${s.isDirty?'<span class="wf-dirty-dot" title="有未保存改动">●</span>':""}
        ${Ai(s.loadedLayer)}
        ${s.loadedReadOnly?'<span class="tag">只读</span>':""}
      `),H&&(H.textContent=s.selectedRef||(s.draftDef?`${s.draftScope}:${s.draftDef.id} (草稿)`:""));let F=r.querySelector("#wfUndoBtn"),K=r.querySelector("#wfRedoBtn");F&&(F.disabled=s.loadedReadOnly||s.undoStack.length===0),K&&(K.disabled=s.loadedReadOnly||s.redoStack.length===0);let Y=r.querySelector("#wfSaveBtn"),x=r.querySelector("#wfForkBtn"),E=r.querySelector("#wfDeleteBtn"),w=r.querySelector("#wfRunLocalBtn"),V=r.querySelector("#wfSaveScopeSel");if(Y&&(Y.classList.toggle("hidden",s.loadedReadOnly),Y.disabled=s.hasCommandVerify&&t.mode==="mcp"),x&&x.classList.toggle("hidden",!s.loadedReadOnly),E&&E.classList.toggle("hidden",s.loadedReadOnly||s.isNewDraft||!s.selectedRef),w){let u=!!(s.selectedRef&&!s.isDirty&&s.sessionLocalCompatible&&(s.draftDef?.kind||"workflow").toLowerCase()!=="subflow");w.classList.toggle("hidden",!u)}if(V){V.classList.toggle("hidden",s.loadedReadOnly);let u=V.querySelector('option[value="repo"]');u&&(u.disabled=!s.hasRepoLibrary),V.value=s.draftScope}let $=r.querySelector("#wfTrustBar");if($){$.classList.toggle("hidden",!s.hasCommandVerify||s.loadedReadOnly);let u=$.querySelector("#wfStudioTrustCommandVerify"),y=$.querySelector("#wfStudioTrustHint");u&&(u.disabled=t.mode==="mcp",u.checked=s.trustCommandVerify),y&&(y.textContent=t.mode==="mcp"?"MCP 模式禁止保存 verify(command)，请切换至 Web 看板人工授信保存。":"勾选后将记录人工授信审计日志并允许保存。")}r.querySelectorAll("[data-studio-pane]").forEach(u=>{u.classList.toggle("active",u.dataset.studioPane===s.activePane)}),r.querySelectorAll("[data-graph-mode]").forEach(u=>{u.classList.toggle("active",u.dataset.graphMode===s.graphViewMode)});let q=r.querySelector("#wfDirToggleBtn");q&&(q.textContent=s.direction==="TD"?"方向: 纵向":"方向: 横向");let d=r.querySelector("#wfToolToggleBtn");d&&(d.textContent=s.interactionTool==="pan"?"抓手":"框选"),m()},W=()=>{if(!r)return;let h=r.querySelector("#wfStudioYamlEditor");h&&(h.readOnly=s.loadedReadOnly,document.activeElement!==h&&(h.value=s.draftYaml));let H=r.querySelector("#wfStudioMermaidPre");H&&(H.textContent=s.preview?.mermaid||"（当前工作流尚未编译出 Mermaid 源码）"),f(),R()},T=()=>{if(!r)return;let h=r.querySelector(".wf-studio");h&&(h.classList.toggle("is-lib-open",s.libraryDrawerOpen),h.classList.toggle("is-sheet-open",s.narrowSheetOpen))},P=()=>{if(!o||!s.draftDef)return;let h=s.workflows.filter(H=>H.kind==="Subflow");o.render({transport:t,boardState:s.boardState,def:s.draftDef,selectedStepIds:s.selectedStepIds,readOnly:s.loadedReadOnly,skills:s.skills,schema:s.schema,subflows:h,danglingByStep:s.danglingByStep,onMutate:(H,F)=>{e.mutateDefinition(H,F)},onSelectSteps:H=>{s.selectedStepIds=H,k()},onResolveDangling:(H,F,K)=>e.handleResolveDangling(H,F,K),onDismissDangling:(H,F)=>e.handleDismissDangling(H,F),onCopySelection:()=>e.handleCopySelection(),onDeleteSelection:()=>{e.handleDeleteSelection()},onSaveAsSubflow:()=>{e.handleSaveAsSubflow()},onForkWorkflow:()=>{e.forkCurrentToCustom()},onOpenUserTierConfig:n.onOpenUserTierConfig,onCloseSheet:()=>{s.narrowSheetOpen=!1,T()}})},L=(h=!1)=>{if(r){if(i&&(s.draftDef||s.preview)){let H=s.graphViewMode==="flattened"&&s.preview?on(s.preview,s.draftDef,s.diagnostics):s.draftDef?no(s.draftDef,s.diagnostics,s.danglingByStep):on(s.preview,null,s.diagnostics);i.render(H,{direction:s.direction,readOnly:s.loadedReadOnly||s.graphViewMode==="flattened",selectedStepIds:s.selectedStepIds,selectedEdgeId:s.selectedEdge?.id||null,fitIfFirst:h})}m()}},k=(h=!1)=>{r&&(L(h),P())},D=(h=!1)=>{r&&(r.querySelector("#wfPaneCanvas")?.classList.toggle("hidden",s.activePane!=="canvas"),r.querySelector("#wfPaneYaml")?.classList.toggle("hidden",s.activePane!=="yaml"),r.querySelector("#wfPaneMermaid")?.classList.toggle("hidden",s.activePane!=="mermaid"),c(),R(),g(),W(),k(h),T())},I=()=>`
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
  `,B=h=>{let H=h.querySelector("#wfPaneCanvas"),F=h.querySelector("#wfStudioInspector");i=$n(H,{mode:"studio",direction:s.direction,readOnly:s.loadedReadOnly,initialViewport:s.savedViewport,onSelectionChange:($,q)=>{s.selectedStepIds=$,s.selectedEdge=q,$.length>0&&h.clientWidth<720&&(s.narrowSheetOpen=!0,T()),P(),m()},onConnectPort:($,q,d)=>{e.handleConnectPort($,q,d)},onDeleteEdge:$=>{s.selectedEdge=$,e.handleDeleteSelection()},onNodeDoubleClick:$=>{s.selectedStepIds=[$],s.narrowSheetOpen=!0,T(),P()},onViewportChange:$=>{s.savedViewport=$}}),i.setInteractionTool(s.interactionTool),o=Li(F);let K=h.querySelector("#wfStudioSearch");K.oninput=()=>{s.searchQuery=K.value,c()};let Y=h.querySelector("#wfStudioLayerFilter");Y.onchange=()=>{s.layerFilter=Y.value,c()};let x=h.querySelector("#wfStudioKindFilter");x.onchange=()=>{s.kindFilter=x.value,c()};let E=h.querySelector("#wfStudioIncludeShadowed");E.onchange=()=>{s.includeShadowed=E.checked,c()},h.querySelector("#wfNewFlowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("workflow")}),h.querySelector("#wfNewSubflowBtn")?.addEventListener("click",()=>{e.startNewWorkflow("subflow")}),h.querySelector("#wfRefreshLibBtn")?.addEventListener("click",()=>{Ft(),e.loadCatalog()}),h.querySelector("#wfToggleLibBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!s.libraryDrawerOpen,T()}),h.querySelector("#wfCloseLibDrawerBtn")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfLibBackdrop")?.addEventListener("click",()=>{s.libraryDrawerOpen=!1,T()}),h.querySelector("#wfToggleSheetBtn")?.addEventListener("click",()=>{s.narrowSheetOpen=!s.narrowSheetOpen,T()}),h.querySelector("#wfSaveBtn")?.addEventListener("click",()=>{e.handleSaveWorkflow(!1)}),h.querySelector("#wfForkBtn")?.addEventListener("click",()=>{e.forkCurrentToCustom()}),h.querySelector("#wfDeleteBtn")?.addEventListener("click",()=>{e.handleDeleteWorkflow()}),h.querySelector("#wfRunLocalBtn")?.addEventListener("click",()=>{s.selectedRef&&n.onStartSessionLocal?.(s.selectedRef)}),h.querySelector("#wfSaveScopeSel")?.addEventListener("change",$=>{let q=$.target.value;s.draftScope=q==="repo"&&s.hasRepoLibrary?"repo":"global"}),h.querySelector("#wfStudioTrustCommandVerify")?.addEventListener("change",$=>{s.trustCommandVerify=$.target.checked}),h.querySelectorAll("[data-studio-pane]").forEach($=>{$.onclick=()=>{let q=$.dataset.studioPane;if(q===s.activePane)return;let d=s.activePane==="yaml";s.activePane=q,D(!1),d&&s.isDirty&&e.syncFromYaml()}}),h.querySelectorAll("[data-graph-mode]").forEach($=>{$.onclick=()=>{let q=$.dataset.graphMode;q!==s.graphViewMode&&(s.graphViewMode=q,q==="flattened"&&!s.preview&&s.draftDef?e.syncFromDefinition(!0):(R(),k(!1)))}}),h.querySelector("#wfDirToggleBtn")?.addEventListener("click",()=>{s.direction=s.direction==="TD"?"LR":"TD",R(),k(!1),window.requestAnimationFrame(()=>i?.fitToView())}),h.querySelector("#wfToolToggleBtn")?.addEventListener("click",()=>{s.interactionTool=s.interactionTool==="pan"?"select":"pan",i?.setInteractionTool(s.interactionTool),R()}),h.querySelector("#wfFitBtn")?.addEventListener("click",()=>i?.fitToView()),h.querySelector("#wfZoomInBtn")?.addEventListener("click",()=>i?.zoomBy(1.18)),h.querySelector("#wfZoomOutBtn")?.addEventListener("click",()=>i?.zoomBy(1/1.18)),h.querySelector("#wfUndoBtn")?.addEventListener("click",()=>e.applyUndoRedo("undo")),h.querySelector("#wfRedoBtn")?.addEventListener("click",()=>e.applyUndoRedo("redo"));let w=h.querySelector("#wfAddStepSel");w.onchange=()=>{let $=w.value;w.value="",$&&e.handleAddStep($)};let V=h.querySelector("#wfStudioYamlEditor");V.oninput=()=>{e.cancelPendingSync(),s.draftYaml=V.value,s.loadedReadOnly||(s.isDirty=!0,s.yamlDirtyFromDef=!1,R())},h.querySelector("#wfYamlValidateBtn")?.addEventListener("click",()=>{e.syncFromYaml().then($=>{A($?"YAML 校验通过，已同步画布":"YAML 存在校验错误，请查看诊断条")})}),h.querySelector("#wfYamlCopyBtn")?.addEventListener("click",()=>{Oe(s.draftYaml,"已复制工作流 YAML")}),h.querySelector("#wfCopyMermaidBtn")?.addEventListener("click",()=>{s.preview?.mermaid&&Oe(s.preview.mermaid,"已复制 Mermaid 源码")}),l=ki(()=>{p()&&m()}),v=$=>{if(!p()||Pn()!==null)return;let q=$.target,d=q?.tagName;if(d==="INPUT"||d==="TEXTAREA"||d==="SELECT"||!!q?.isContentEditable){($.ctrlKey||$.metaKey)&&$.key.toLowerCase()==="s"&&($.preventDefault(),e.handleSaveWorkflow(!1));return}let y=$.ctrlKey||$.metaKey,O=$.key.toLowerCase();y&&O==="z"&&!$.shiftKey?($.preventDefault(),e.applyUndoRedo("undo")):y&&O==="z"&&$.shiftKey||y&&O==="y"?($.preventDefault(),e.applyUndoRedo("redo")):y&&O==="c"&&s.selectedStepIds.length>0?($.preventDefault(),e.handleCopySelection()):y&&O==="v"&&Gn()?($.preventDefault(),e.handleSmartPaste(!1)):y&&O==="s"?($.preventDefault(),e.handleSaveWorkflow(!1)):y&&O==="a"&&s.activePane==="canvas"&&s.draftDef?($.preventDefault(),s.selectedStepIds=(s.draftDef.steps||[]).map(U=>U.id),k(!1)):($.key==="Delete"||$.key==="Backspace")&&s.activePane==="canvas"&&!s.loadedReadOnly&&(s.selectedStepIds.length>0||s.selectedEdge)?($.preventDefault(),e.handleDeleteSelection()):!y&&$.key==="0"&&s.activePane==="canvas"?($.preventDefault(),i?.fitToView()):$.key==="Escape"&&(s.narrowSheetOpen?(s.narrowSheetOpen=!1,T()):s.libraryDrawerOpen?(s.libraryDrawerOpen=!1,T()):(s.selectedStepIds.length>0||s.selectedEdge)&&(s.selectedStepIds=[],s.selectedEdge=null,k(!1)))},window.addEventListener("keydown",v)},C=()=>{e.cancelPendingSync(),i&&(s.savedViewport=i.getViewport(),i.destroy(),i=null),o&&(o.destroy(),o=null),l&&(l(),l=null),v&&(window.removeEventListener("keydown",v),v=null),r=null};return{mount(h){C(),r=h,h.className="wf-studio-host",h.innerHTML=I(),B(h)},unmount:C,isMounted:p,renderSidebarList:c,renderClipboardTray:m,renderDiskConflictBanner:g,updateDiagnosticsUi:f,renderToolbarState:R,updateYamlAndMetaUi:W,renderInspectorOnly:P,renderCanvasOnly:L,renderCanvasAndInspector:k,renderAllPanes:D,centerOnNodes(h){i?.centerOnNodes(h)},async flushFocusedInspectorInput(){let h=r?.querySelector("#wfStudioInspector"),H=document.activeElement;h&&H&&h.contains(H)&&(H.blur(),await Promise.resolve())},isInspectorFocused(){let h=r?.querySelector("#wfStudioInspector");return!!(h&&document.activeElement&&h.contains(document.activeElement))},setCatalogError(h){let H=r?.querySelector("#wfStudioList");H&&(H.innerHTML=`<div class="banner banner-err">${a(h)}</div>`)}}}var Ol=50;function Mn(e){return JSON.parse(JSON.stringify(e))}function Nl(e="workflow"){return e==="subflow"?{schemaVersion:1,id:"custom-subflow",name:"自定义子流程",description:"可复用的子流程模板",kind:"subflow",entry:"step_1",maxTotalSteps:20,inputs:{},exits:["done"],steps:[{id:"step_1",title:"执行子步骤",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成子流程任务并汇报结果。",next:"done"}]}:{schemaVersion:1,id:"custom-flow",name:"自定义工作流",description:"多步骤可视化编排工作流",kind:"workflow",entry:"implement",maxTotalSteps:40,inputs:{},steps:[{id:"implement",title:"实现需求",kind:"agent",workspace:"isolated",session:"fresh",prompt:"请完成需求开发并提交改动。",next:"verify_tests"},{id:"verify_tests",title:"运行托管测试",kind:"verify",mode:"test_queue",verifyPreset:"default",maxIterations:3,onMaxIterations:"$escalate",onPass:"deliver_main",onFail:"implement"},{id:"deliver_main",title:"提交交付队列",kind:"deliver",mode:"auto",onMergeFail:"implement"}]}}function la(e){return e?JSON.stringify({repoId:e.activeRepositoryId||"",defaultAdapter:e.config?.defaultAdapter||"",defaultModel:e.config?.defaultModel||"",verifyPresets:e.config?.verifyPresets||[],tiers:e.userConfig?.modelTiers||null,adapters:(e.adapters||[]).map(t=>`${t.name}:${t.isAvailable}:${t.statusSummary||""}`)}):""}function Di(e,t={}){let n={boardState:null,workflows:[],hasRepoLibrary:!1,skills:[],schema:null,skillsLoaded:!1,searchQuery:"",layerFilter:"",kindFilter:"",includeShadowed:!0,selectedRef:null,loadedLayer:"Global",loadedReadOnly:!1,loadedSourceSha256:"",diskConflictSha:null,diskConflictIgnoredSha:null,draftDef:null,draftYaml:"",draftScope:"global",draftHasComments:!1,visualCommentWarned:!1,isDirty:!1,yamlDirtyFromDef:!1,isNewDraft:!1,trustCommandVerify:!1,lastBoardInspectorSig:"",preview:null,diagnostics:[],hasCommandVerify:!1,sessionLocalCompatible:!1,activePane:"canvas",graphViewMode:"author",direction:"TD",interactionTool:"pan",savedViewport:null,selectedStepIds:[],selectedEdge:null,danglingByStep:{},undoStack:[],redoStack:[],libraryDrawerOpen:!1,narrowSheetOpen:!1},s=null,r,i=0,o=()=>!!s?.isMounted(),l=()=>{window.clearTimeout(r),r=void 0,i++},v=()=>{n.draftDef&&(n.undoStack.push({def:Mn(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:Mn(n.danglingByStep)}),n.undoStack.length>Ol&&n.undoStack.shift(),n.redoStack=[])},p=async(E=!1)=>{if(!n.draftDef)return!1;window.clearTimeout(r),r=void 0;let w=async()=>{if(!n.draftDef)return!1;let V=++i;try{let $=await e.serializeWorkflow({definition:n.draftDef,workflowId:n.draftDef.id||"custom-flow",scope:n.draftScope});return V!==i?!1:(n.draftYaml=$.yamlContent||n.draftYaml,n.yamlDirtyFromDef=!1,n.preview=$.preview||null,n.diagnostics=$.diagnostics||[],n.hasCommandVerify=!!$.hasCommandVerify,n.sessionLocalCompatible=!!$.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasOnly(),!0)}catch($){return V!==i||(n.diagnostics=[{code:"SERIALIZE_ERROR",message:$.message}],s?.updateDiagnosticsUi()),!1}};return E?await w():(r=window.setTimeout(()=>{w()},220),!0)},c=async()=>{let E=++i;try{let w=await e.parseWorkflow({yamlContent:n.draftYaml,workflowId:n.draftDef?.id||void 0,scope:n.draftScope});return E!==i?!1:(w.definition&&(n.draftDef=w.definition),n.draftHasComments=!!w.hasComments,n.preview=w.preview||null,n.diagnostics=w.diagnostics||[],n.hasCommandVerify=!!w.hasCommandVerify,n.sessionLocalCompatible=!!w.sessionLocalCompatible,s?.updateYamlAndMetaUi(),s?.renderCanvasAndInspector(),w.valid)}catch(w){return n.diagnostics=[{code:"PARSE_ERROR",message:w.message}],s?.updateDiagnosticsUi(),!1}},m=async(E,w,V={})=>{if(!n.draftDef)return!1;if(n.loadedReadOnly)return A("内置模板只读，请先点击「派生副本」或粘贴时一键派生"),!1;if(n.draftHasComments&&!n.visualCommentWarned&&!V.skipCommentPrompt){if(!await Fe(`该 YAML 包含手工 # 注释。可视化编辑重新序列化后会移除手工注释；如需完整保留注释，请切换至「YAML 源码」标签页直接编辑。

是否继续可视化编辑？`,"YAML 注释保留提示","继续可视化编辑"))return!1;n.visualCommentWarned=!0}return v(),E(n.draftDef),V.nextSelection&&(n.selectedStepIds=V.nextSelection),V.nextDangling&&(n.danglingByStep=V.nextDangling),n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),p(!1),!0},g=E=>{if(!n.draftDef||n.loadedReadOnly)return;let w=E==="undo"?n.undoStack:n.redoStack,V=E==="undo"?n.redoStack:n.undoStack,$=w.pop();$&&(V.push({def:Mn(n.draftDef),selectedStepIds:[...n.selectedStepIds],danglingByStep:Mn(n.danglingByStep)}),n.draftDef=$.def,n.selectedStepIds=$.selectedStepIds,n.danglingByStep=$.danglingByStep,n.selectedEdge=null,n.isDirty=!0,n.yamlDirtyFromDef=!0,s?.renderToolbarState(),s?.renderCanvasAndInspector(),p(!1))},f=async()=>{if(!n.skillsLoaded){n.skillsLoaded=!0;try{let[E,w]=await Promise.all([e.listSkills().catch(()=>null),e.getWorkflowSchema().catch(()=>null)]);E?.skills&&(n.skills=E.skills),w&&(n.schema=w),o()&&s?.renderInspectorOnly()}catch{}}},R=async(E,w=!1)=>{if(!(!w&&n.isDirty&&!await Fe("当前工作流有未保存改动，切换将丢弃草稿。确定切换吗？","未保存改动","丢弃并切换",!0))){l();try{let V=await e.getWorkflow(E);n.selectedRef=V.canonicalRef,n.loadedLayer=V.layer,n.loadedReadOnly=!!V.isReadOnly,n.loadedSourceSha256=V.sourceSha256||"",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftYaml=V.yamlContent||"",n.draftDef=V.definition?Mn(V.definition):null,n.draftHasComments=!!V.hasComments,n.visualCommentWarned=!1,n.draftScope=V.layer==="Repo"&&n.hasRepoLibrary?"repo":"global",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.trustCommandVerify=!1,n.preview=V.preview||null,n.diagnostics=V.diagnostics||[],n.hasCommandVerify=!!V.hasCommandVerify,n.sessionLocalCompatible=typeof V.sessionLocalCompatible=="boolean"?V.sessionLocalCompatible:!!(V.valid&&!V.hasCommandVerify),n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.libraryDrawerOpen=!1,n.narrowSheetOpen=!1,n.draftDef||(n.activePane="yaml"),t.onSelectedRefChange?.(n.selectedRef),o()&&s?.renderAllPanes(!0)}catch(V){A(`加载工作流失败：${V.message}`)}}},W=async E=>{try{let w=await e.listWorkflows({includeShadowed:!0});if(n.workflows=w.workflows||[],n.hasRepoLibrary=!!w.hasRepoLibrary,!n.hasRepoLibrary&&n.draftScope==="repo"&&(n.draftScope="global"),n.selectedRef&&!n.isNewDraft){let $=n.workflows.find(q=>q.canonicalRef===n.selectedRef);$&&n.loadedSourceSha256&&$.sourceSha256&&$.sourceSha256!==n.loadedSourceSha256&&$.sourceSha256!==n.diskConflictIgnoredSha&&(n.diskConflictSha=$.sourceSha256)}o()&&(s?.renderSidebarList(),s?.renderDiskConflictBanner());let V=E||(n.draftDef?null:n.selectedRef||n.workflows[0]?.canonicalRef||null);V&&V!==n.selectedRef?await R(V,!0):V&&!n.draftDef&&await R(V,!0)}catch(w){o()&&s?.setCatalogError(w.message)}},T=async E=>{if(n.isDirty&&!await Fe("当前草稿尚未保存，新建将替换当前编辑区。确定继续吗？","新建工作流","继续新建",!0))return;l();let w=Nl(E);n.selectedRef=null,n.loadedLayer=n.hasRepoLibrary?"Repo":"Global",n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.draftDef=w,n.draftScope=n.hasRepoLibrary?"repo":"global",n.draftHasComments=!1,n.visualCommentWarned=!1,n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.trustCommandVerify=!1,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.savedViewport=null,n.activePane="canvas",n.graphViewMode="author",n.libraryDrawerOpen=!1,t.onSelectedRefChange?.(null),o()&&s?.renderAllPanes(!0),await p(!0)},P=async()=>{if(!n.draftDef)return!1;l();let E=(n.draftDef.id||"custom-flow").replace(/[^a-z0-9/_-]/gi,"-").toLowerCase(),w=E.endsWith("-custom")?`${E}-2`:`${E}-custom`;return n.draftDef=Mn(n.draftDef),n.draftDef.id=w,n.draftDef.name=`${n.draftDef.name||E} (自定义副本)`,n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.graphViewMode="author",n.undoStack=[],n.redoStack=[],t.onSelectedRefChange?.(null),o()&&s?.renderAllPanes(!1),await p(!0),A(`已派生自定义副本 ${w}，可自由编辑并保存`),!0};return{state:n,bindDom(E){s=E},cancelPendingSync:l,syncFromDefinition:p,syncFromYaml:c,mutateDefinition:m,applyUndoRedo:g,loadSkillsAndSchema:f,loadCatalog:W,loadWorkflowByRef:R,startNewWorkflow:T,forkCurrentToCustom:P,handleCopySelection:()=>{if(!n.draftDef||n.selectedStepIds.length===0){A("请先在画布中选中至少 1 个节点");return}let E=ia(n.draftDef,n.selectedStepIds,n.selectedRef||n.draftDef.id||"draft");E&&(xi(E),A(`已复制 ${E.steps.length} 个节点（可跨工作流粘贴）`),s?.renderClipboardTray())},handleSmartPaste:async(E=!1)=>{let w=Gn();if(!w){A("剪贴板为空，请先在任意工作流中复制节点");return}if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe(`当前打开的是只读内置模板 (${n.selectedRef||n.draftDef.id})。
是否一键派生自定义副本并将剪贴板中的 ${w.steps.length} 个节点粘贴进去？`,"派生副本并粘贴","派生并粘贴"))return;await P()}let V=E&&n.selectedStepIds.length===1?n.selectedStepIds[0]:null,$=Mi(n.draftDef,w,{anchorStepId:V}),q={...n.danglingByStep};for(let[u,y]of Object.entries($.danglingByStep))q[u]=[...q[u]||[],...y];await m(u=>{u.entry=$.nextDef.entry,u.inputs=$.nextDef.inputs,u.steps=$.nextDef.steps},"智能粘贴节点",{nextSelection:$.pastedStepIds,nextDangling:q})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes($.pastedStepIds)),A($.summary))},handleDeleteSelection:async()=>{if(!n.draftDef||n.loadedReadOnly)return;if(n.selectedEdge){let w=n.selectedEdge;await m(V=>{let $=V.steps.find(q=>q.id===w.from);$&&(w.kind==="next"&&$.next===w.to?$.next=void 0:w.kind==="onApprove"&&$.onApprove===w.to?$.onApprove=void 0:w.kind==="onReject"&&$.onReject===w.to?$.onReject=void 0:w.kind==="onPass"&&$.onPass===w.to?$.onPass=void 0:w.kind==="onFail"&&$.onFail===w.to?$.onFail=void 0:w.kind==="onMergeFail"&&$.onMergeFail===w.to?$.onMergeFail=void 0:w.kind==="decisionBranch"&&$.branches?$.branches=$.branches.filter(q=>!(q.target===w.to&&(!w.branchName||q.name===w.branchName))):w.kind==="subflowExit"&&$.exits&&w.exitName&&delete $.exits[w.exitName])},"删除连线"),n.selectedEdge=null;return}if(n.selectedStepIds.length===0)return;let E=new Set(n.selectedStepIds);await m(w=>{w.steps=w.steps.filter(V=>!E.has(V.id));for(let V of w.steps)if(V.next&&E.has(V.next)&&(V.next=void 0),V.onApprove&&E.has(V.onApprove)&&(V.onApprove=void 0),V.onReject&&E.has(V.onReject)&&(V.onReject=void 0),V.onPass&&E.has(V.onPass)&&(V.onPass=void 0),V.onFail&&E.has(V.onFail)&&(V.onFail=void 0),V.onMergeFail&&E.has(V.onMergeFail)&&(V.onMergeFail=void 0),V.onMaxIterations&&E.has(V.onMaxIterations)&&(V.onMaxIterations=void 0),V.branches&&(V.branches=V.branches.map($=>E.has($.target)?{...$,target:""}:$)),V.exits)for(let $ of Object.keys(V.exits))E.has(V.exits[$])&&delete V.exits[$];E.has(w.entry)&&(w.entry=w.steps[0]?.id||""),w.budgets?.onBudgetExceeded&&E.has(w.budgets.onBudgetExceeded)&&(w.budgets={...w.budgets,onBudgetExceeded:void 0})},"删除选中步骤",{nextSelection:[]});for(let w of E)delete n.danglingByStep[w]},handleAddStep:async E=>{if(n.draftDef||await T("workflow"),!n.draftDef)return;if(n.loadedReadOnly){if(!await Fe("内置模板只读，是否先派生自定义副本再添加节点？","派生副本","派生副本"))return;await P()}let w=new Set(n.draftDef.steps.map(O=>O.id)),V=1,$=`${E}_${V}`;for(;w.has($);)V++,$=`${E}_${V}`;let d={id:$,title:{agent:"执行步骤",parallel:"并行只读评审",approval:"人工审批",verify:"自动化验证",decision:"分支决策",publish:"分阶段推分支",deliver:"终态交付",subflow:"调用子流程"}[E]||E,kind:E};E==="agent"?(d.workspace="isolated",d.session="fresh",d.prompt="请完成本步骤任务并汇报结果。"):E==="parallel"?(d.joinMode="all",d.parallelBranches=[{id:"reviewer_a",title:"独立评审 A",workspace:"read_only",session:"fresh",prompt:"请独立审查当前变更并输出审查报告。",outputs:[{path:"review-a.md",required:!0}]},{id:"reviewer_b",title:"独立评审 B",workspace:"read_only",session:"fresh",prompt:"请从独立视角审查当前变更并输出审查报告。",outputs:[{path:"review-b.md",required:!0}]}]):E==="verify"?(d.mode="test_queue",d.verifyPreset="default"):E==="publish"?d.mode="push_branch":E==="deliver"?d.mode="auto":E==="decision"?d.branches=[{name:"pass",target:"",role:"pass"},{name:"fail",target:"",role:"fail"}]:E==="subflow"&&(d.uses=n.workflows.find(O=>O.kind==="Subflow")?.canonicalRef||"",d.exits={done:""});let u=n.selectedStepIds.length===1?n.selectedStepIds[0]:null;await m(O=>{if(O.steps.push(d),O.entry||(O.entry=$),u){let U=O.steps.find(b=>b.id===u);if(U){let b=$t(U.kind);(b==="agent"||b==="parallel")&&!U.next?U.next=$:b==="approval"&&!U.onApprove?U.onApprove=$:(b==="verify"||b==="publish")&&!U.onPass&&(U.onPass=$)}}},`添加节点 ${$}`,{nextSelection:[$]})&&(n.activePane="canvas",n.graphViewMode="author",s?.renderAllPanes(!1),window.requestAnimationFrame(()=>s?.centerOnNodes([$])))},handleSaveAsSubflow:async()=>{if(!n.draftDef||n.selectedStepIds.length===0)return;let E=`${(n.draftDef.id||"flow").replace(/[^a-z0-9_-]/gi,"-")}-sub`,w=Ii(n.draftDef,n.selectedStepIds,E,`${n.draftDef.name||"子流程"} · 提取`);w&&(n.isDirty&&!await Fe("将打开新提取的子流程草稿，当前未保存的父流程改动会丢失。确定继续吗？","另存为子流程","继续提取",!0)||(n.selectedRef=null,n.loadedReadOnly=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.draftDef=w,n.draftScope=n.hasRepoLibrary?"repo":"global",n.loadedLayer=n.draftScope==="repo"?"Repo":"Global",l(),n.isDirty=!0,n.yamlDirtyFromDef=!0,n.isNewDraft=!0,n.selectedStepIds=[],n.danglingByStep={},n.undoStack=[],n.redoStack=[],n.activePane="canvas",n.graphViewMode="author",t.onSelectedRefChange?.(null),s?.renderAllPanes(!0),await p(!0),A(`已从选中节点提取子流程 ${w.id}，请确认 exits 后保存`)))},handleSaveWorkflow:async(E=!1)=>{if(n.activePane==="yaml")await c();else if(n.draftDef&&(await s?.flushFocusedInspectorInput(),(n.yamlDirtyFromDef||!n.draftYaml.trim())&&!await p(!0))){A("工作流 YAML 序列化失败，请检查属性配置后重试");return}let w=(n.draftDef?.id||"").trim();if(!w){A("请先在属性检查器或 YAML 中填写有效的流程 ID");return}if(n.draftScope==="repo"&&!n.hasRepoLibrary){A("当前无活跃仓库，请保存至全局库 (Global)"),n.draftScope="global";return}if(n.hasCommandVerify&&e.mode==="mcp"){A("安全策略禁止经 MCP 保存含 verify(command) 的工作流，请在 Web 看板人工授信保存");return}if(n.hasCommandVerify&&!n.trustCommandVerify){A("含 verify(command) 的工作流须先勾选「人工授信 verify(command)」");return}let V=!E&&!n.isNewDraft&&n.selectedRef===`${n.draftScope}:${w}`&&n.loadedSourceSha256?n.loadedSourceSha256:void 0;try{let $=await e.saveWorkflow({workflowId:w,yamlContent:n.draftYaml,scope:n.draftScope,trustCommandVerify:e.mode==="web"&&n.hasCommandVerify&&n.trustCommandVerify,expectedSourceSha256:V});Ft(),n.loadedSourceSha256=$.sourceSha256||"",n.selectedRef=$.canonicalRef,n.loadedLayer=$.layer,n.loadedReadOnly=!1,n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.diskConflictSha=null,n.diskConflictIgnoredSha=null,A(`已保存工作流：${$.canonicalRef}`),t.onSelectedRefChange?.(n.selectedRef),await W($.canonicalRef),await t.onLibraryChanged?.(),s?.renderToolbarState(),s?.renderDiskConflictBanner()}catch($){let q=$;q.status===409||q.code==="WORKFLOW_CONFLICT"||q.message.includes("WORKFLOW_CONFLICT")?(n.diskConflictSha=q.actualSourceSha256||"updated",s?.renderDiskConflictBanner(),A("保存冲突：磁盘上的工作流已被其他会话修改，请选择重新加载或强制覆盖")):A(`保存失败：${q.message}`)}},handleDeleteWorkflow:async()=>{if(!n.selectedRef||n.loadedReadOnly||n.isNewDraft)return;let E=n.loadedLayer==="Repo"?"repo":"global";if(await Fe(`确定删除工作流 ${n.selectedRef} 吗？删除后无法恢复。`,"删除工作流","确认删除",!0)){l();try{await e.deleteWorkflow(n.selectedRef,E),Ft(),A(`已删除工作流：${n.selectedRef}`),n.selectedRef=null,n.draftDef=null,n.isDirty=!1,n.yamlDirtyFromDef=!1,await W(),await t.onLibraryChanged?.()}catch(V){A(`删除失败：${V.message}`)}}},handleConnectPort:(E,w,V)=>{!n.draftDef||n.loadedReadOnly||n.graphViewMode==="flattened"||(m($=>{let q=$.steps.find(d=>d.id===E);if(q){if(w==="next")q.next=V;else if(w==="onApprove")q.onApprove=V;else if(w==="onReject")q.onReject=V;else if(w==="onPass")q.onPass=V;else if(w==="onFail")q.onFail=V;else if(w==="onMergeFail")q.onMergeFail=V;else if(w==="decisionBranch"){q.branches=[...q.branches||[]];let d=q.branches.find(u=>!u.target);d?d.target=V:q.branches.push({name:`to_${V}`,target:V,role:"pass"})}else if(w==="subflowExit"){let d={...q.exits||{}},u=Object.entries(d).find(([,O])=>!O||!String(O).trim()),y=u?u[0]:"done";d[y]=V,q.exits=d}}},`连接 ${E} → ${V}`),n.danglingByStep[E]&&(n.danglingByStep[E]=n.danglingByStep[E].filter($=>$.edgeKind!==w),n.danglingByStep[E].length===0&&delete n.danglingByStep[E]))},handleResolveDangling:(E,w,V)=>{m($=>{let q=$.steps.find(d=>d.id===E);if(q)if(w.edgeKind==="next")q.next=V;else if(w.edgeKind==="onApprove")q.onApprove=V;else if(w.edgeKind==="onReject")q.onReject=V;else if(w.edgeKind==="onPass")q.onPass=V;else if(w.edgeKind==="onFail")q.onFail=V;else if(w.edgeKind==="onMergeFail")q.onMergeFail=V;else if(w.edgeKind==="onMaxIterations")q.onMaxIterations=V;else if(w.edgeKind==="decisionBranch"&&q.branches){let d=q.branches.find(u=>u.name===w.branchName);d&&(d.target=V)}else w.edgeKind==="subflowExit"&&w.exitName&&(q.exits={...q.exits||{},[w.exitName]:V})},"重连悬空边"),n.danglingByStep[E]=(n.danglingByStep[E]||[]).filter($=>$!==w),n.danglingByStep[E].length===0&&delete n.danglingByStep[E]},handleDismissDangling:(E,w)=>{n.danglingByStep[E]=(n.danglingByStep[E]||[]).filter((V,$)=>$!==w),n.danglingByStep[E].length===0&&delete n.danglingByStep[E],s?.renderCanvasAndInspector()},updateBoardState:E=>{if(n.boardState=E,!o())return;let w=la(E);w!==n.lastBoardInspectorSig&&(n.lastBoardInspectorSig=w,!s?.isInspectorFocused()&&s?.renderInspectorOnly())},resetForRepositoryChange:()=>{l(),n.skillsLoaded=!1,n.skills=[],n.schema=null,n.lastBoardInspectorSig="",n.loadedLayer==="Repo"&&(n.selectedRef=null,n.draftDef=null,n.draftYaml="",n.isDirty=!1,n.yamlDirtyFromDef=!1,n.isNewDraft=!1,n.loadedSourceSha256="",n.diskConflictSha=null,n.diskConflictIgnoredSha=null,n.selectedStepIds=[],n.selectedEdge=null,n.danglingByStep={}),o()&&(f(),W())}}}function Hi(e,t={}){let n=Di(e,t),s=Ri(n,e,t);return n.bindDom(s),{async mount(r,i,o){s.unmount(),n.state.boardState=i,n.state.lastBoardInspectorSig=la(i),s.mount(r),n.loadSkillsAndSchema(),n.state.draftDef&&(!o||o===n.state.selectedRef)?(s.renderAllPanes(!1),n.loadCatalog()):await n.loadCatalog(o||n.state.selectedRef)},unmount:s.unmount,updateBoardState(r){n.updateBoardState(r)},async openRef(r){r&&r!==n.state.selectedRef&&await n.loadWorkflowByRef(r)},async refreshCatalogOnly(){s.isMounted()&&await n.loadCatalog()},resetForRepositoryChange(){n.resetForRepositoryChange()},getSelectedRef(){return n.state.selectedRef},hasUnsavedDraft(){return n.state.isDirty}}}function Wi(e){Ao();let t=null,n=null,s=null,r=null,i=Bs(),o=i.view||"board",l=i.ref||null,v=!1,p=!1,c=new Set,m=new Set,g=null,f=!0,R="24h",W=new Map,T=0,P=!1,L="",k="normal",D="",I={timePreset:"all",customFrom:"",customTo:"",filterTerminalOnly:!0,search:"",selectedTagId:null,includeChildTags:!0,includeArchived:!1},B=document.getElementById("mainContent"),C=document.getElementById("batchActionBar"),h=document.getElementById("refreshBtn"),H=document.getElementById("createBtn"),F=document.getElementById("archiveBoxBtn"),K=document.getElementById("sessionLocalBtn"),Y=document.getElementById("sessionLocalBadge"),x=document.getElementById("delegatedBtn"),E=document.getElementById("delegatedBadge"),w=document.getElementById("brickDraftBtn"),V=document.getElementById("brickDraftBadge");Ko();let $=Bo({onLocateTask:N=>{o!=="board"&&(o="board",fn("board"),Ae()),Xs(B,N)||de.refreshAll(!0,!0).then(()=>{Xs(B,N)})},onOpenTaskDetail:N=>{$e(N,!1)},onRollbackCheckpoint:N=>{Ds(N),$e(N,!1).then(()=>{document.getElementById("detailSlotCheckpoints")?.scrollIntoView({behavior:"smooth",block:"center"})})},onReconnect:()=>{e.reconnectLiveStream?.(),de.refreshAll(!0,!1)}}),q=()=>{u(),Ws(),Ft(),Z.reset(),se.reset(),oe.resetCaches(),pe.resetCaches(),z.resetCaches(),p=!1,c.clear(),m.clear(),g=null,W.clear(),I.selectedTagId=null,I.search="",re.resetFilterInputs(),n=null,s=null,de.resetSignatures(),J.resetForRepositoryChange()},d=jo(e,{onRepositoryChanged:async()=>{q(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)}}),u=()=>{r=null,Hs(),xe("detailDrawer")};We({id:"detailDrawer",onClose:u,hasUnsavedChanges:Fs,unsavedMessage:"信箱中有未发送的消息或附件，已阻止点击外侧关闭"}),We({id:"attachModal",onClose:()=>xe("attachModal"),hasUnsavedChanges:()=>{let N=document.getElementById("attachModal");if(!N||N.classList.contains("hidden"))return!1;let ne=document.getElementById("inAttachSessionId").value.trim(),ve=document.getElementById("inAttachTitle").value.trim(),ge=document.getElementById("inAttachDesc").value.trim();return!!(ne||ve||ge)},unsavedMessage:"绑定会话表单有未保存输入，已阻止点击外侧关闭"}),We({id:"perfPlanModal",onClose:()=>xe("perfPlanModal")}),We({id:"fastForwardModal",onClose:()=>xe("fastForwardModal")});let y=()=>{d.open(t,"user")},O=ai(e,async()=>{await de.refreshAll(!1,!0)},y),U=Ea(e,async N=>{N&&(m.clear(),g=null),await de.refreshAll(!1,!0)},y),b=si(e,async()=>{await de.refreshAll(!1,!0)}),M=Jo(e,async()=>{await de.refreshAll(!1,!0)},y),S=bo(e),_=Go(e),Z=oi(e,(N,ne)=>{Ze(t)&&O.openCreate(t,null,{title:N,description:ne})}),se=So(e),j=Xo(e,{onOpenUpdateFeedSettings:()=>{d.open(t,"user")},onReconnectingChange:(N,ne)=>{P=N,L=ne||"新版服务正在重启，预计 2~10 秒自动重连...";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);re.renderSystemAlertBar(ve)},onStatusLoaded:N=>{let ne=document.getElementById("menuUpdateMeta");if(ne){let ve=at(N.currentVersion);ne.textContent=N.lastCheck?.hasUpdate?`${ve} · 有新版`:ve}},onUpdateCompleted:async()=>{await de.refreshAll(!1,!0)}}),te=ei(e,{onLifecycleModeChange:(N,ne)=>{k=N,D=ne||"";let ve=(t?.snapshot?.scheduledTasks||[]).filter(ge=>ge.hasOverlapWarning);re.renderSystemAlertBar(ve)},onRestartCompleted:async()=>{await de.refreshAll(!1,!0)}}),X=Qo(e,async()=>{await de.refreshAll(!1,!0)},N=>{$e(N,!1)},y),oe=Yo(e,{onCountsChanged:(N,ne)=>{let ve=document.getElementById("menuSessionLocalMeta");ve&&(ve.textContent=ne>0?`⚠ ${ne} 待审`:N>0?`${N} 运行`:""),ne>0?(Y.textContent=String(ne),Y.classList.remove("hidden"),K.classList.add("btn-warn")):N>0?(Y.textContent=String(N),Y.classList.remove("hidden"),K.classList.remove("btn-warn")):(Y.classList.add("hidden"),K.classList.remove("btn-warn"))},onOpenLibrary:N=>{ae(N)}}),pe=Da(e,{onPendingCountChanged:N=>{let ne=document.getElementById("menuBrickDraftMeta");ne&&(ne.textContent=N>0?`⚠ ${N} 待审`:""),N>0?(V.textContent=String(N),V.classList.remove("hidden"),w.classList.add("btn-warn")):(V.classList.add("hidden"),w.classList.remove("btn-warn"))},onOpenWorkflowStudio:N=>{ae(N)},onOpenTaskDetail:N=>{$e(N,!1)},onLibraryChanged:async()=>{await de.refreshAll(!0,!1)}}),z=Ua(e,{onCountsChanged:N=>{let ne=document.getElementById("menuDelegationsMeta");ne&&(ne.textContent=N>0?`${N} 活跃`:""),N>0?(E.textContent=String(N),E.classList.remove("hidden")):E.classList.add("hidden")},onOpenWorkflowStudio:N=>{ae(N)}}),J=Hi(e,{onLibraryChanged:async()=>{await de.refreshAll(!1,!0)},onStartSessionLocal:N=>{oe.open(N)},onSelectedRefChange:N=>{o==="workflows"&&fn("workflows",N)},onOpenUserTierConfig:y});function ae(N){N&&(l=N),o!=="workflows"?(o="workflows",fn("workflows",N||J.getSelectedRef()),Ae()):N&&(fn("workflows",N),J.openRef(N))}let G={onSelectTask:N=>{$e(N,!1)},onUpdateRuntime:async(N,ne,ve,ge,Le,_e)=>{try{await e.updateRuntime(N,ne,ve,ge,Le,_e),Le&&A("已手动解除合并独占锁"),_e!==void 0&&A(_e?"已暂停合并与测试队列":"已恢复合并与测试队列"),await de.refreshAll(!1,!0)}catch(ot){A(`更新运行配置失败：${ot.message}`)}},onProbeAntigravity:async()=>{try{let N=await e.probeAntigravity();return A(N.message||(N.connected?"Antigravity 连接正常":"Antigravity 未连接")),await de.refreshAll(!1,!0),N}catch(N){return A(`检测 Antigravity 连接失败：${N.message}`),null}},onConnectAntigravity:async N=>{try{let ne=await e.connectAntigravity(N);return A(ne.message||(ne.connected?"Antigravity 已连接":"Antigravity 连接失败")),ne.connected&&await de.refreshAll(!1,!0),ne}catch(ne){return A(`连接 Antigravity 失败：${ne.message}`),null}},onProbeAdapter:async N=>{try{let ne=await e.probeAdapter(N),ve=ne.connected?`${N} 连接正常`:`${N} 未连接`,ge=typeof ne.syncedModelCount=="number"&&ne.syncedModelCount>0?`（已同步 ${ne.syncedModelCount} 个模型）`:"";return A(`${ne.message||ve}${ge}`),await de.refreshAll(!1,!0),ne}catch(ne){return A(`检测 ${N} 连接失败：${ne.message}`),null}},onRefreshAdapterModels:async N=>{try{let ne=await e.refreshAdapterModels(N),ve=ne.models?.length??0;return A(`已刷新 ${ne.adapterName||N} 模型列表（共 ${ve} 个模型）`),await de.refreshAll(!1,!0),ne}catch(ne){return A(`刷新 ${N} 模型失败：${ne.message}`),null}},onApplyPerformancePreset:async N=>{try{let ne=await e.applyPerformancePreset(N,!1);A(ne.record.succeeded?`已应用性能预设「${ne.record.presetName}」：${ne.record.summary}`:`预设「${ne.record.presetName}」部分失败：${ne.record.errorMessage||ne.record.summary}`),await de.refreshAll(!1,!0),ee.syncStatus(!0)}catch(ne){A(`应用性能预设失败：${ne.message}`)}},onOpenPerformancePlanModal:()=>{re.closeAllPopovers(),Se()},onOpenTestProfilerModal:()=>{re.closeAllPopovers(),Ze(t)&&Z.open(t)},onShowToast:N=>{A(N)}},ie={onSwitchRepo:async N=>{try{let ne=await e.switchRepository(N);A(`已切换仓库：${ne.repository.name}`),q(),await de.refreshAll(!1,!0)}catch(ne){A(`切换仓库失败：${ne.message}`)}},onOpenManager:N=>{d.open(t,N)}},ee=_o(e,{getBoardState:()=>t,onRefreshAll:(N,ne)=>de.refreshAll(N,ne),onToggleDispatchPaused:N=>G.onUpdateRuntime(N)}),re=Vo({getBoardState:()=>t,getActiveView:()=>o,filterState:I,popoverCallbacks:G,repoSwitcherCallbacks:ie,isUpdateReconnecting:()=>P,getUpdateReconnectMessage:()=>L,getSystemLifecycleMode:()=>k,getSystemLifecycleMessage:()=>D,onRenderHibernateControlsAndBanner:()=>ee.renderControlsAndBanner(),onRenderBatchActionBar:()=>{Ta({batchActionBarEl:C,transport:e,getBoardState:()=>t,getActiveView:()=>o,selectedTaskIds:m,clearLastSelectedTaskId:()=>{g=null},getSelectedTaskId:()=>r,onCloseDetailDrawer:u,onOpenBatchEdit:(N,ne)=>U.open(N,ne),onRenderMainView:Ae,onRefreshAll:(N,ne)=>de.refreshAll(N,ne)})},onRenderFollowAgentPopover:()=>$.renderPopover(),onOpenUpdateModal:()=>j.open(),onOpenSystemModal:()=>te.open(),onReconnectSystem:()=>te.reconnect(),onOpenScheduleModal:N=>X.open(N),onOpenDetail:N=>{$e(N,!1)},onOpenRepoManager:(N,ne)=>d.open(N,ne),onTimelineThemeChanged:()=>{o==="timeline"&&t&&n&&Ze(t)&&Ae()},onRefreshAll:(N,ne)=>de.refreshAll(N,ne)}),de=xa(e,{getBoardState:()=>t,setBoardState:N=>{t=N},getTimelineReport:()=>n,setTimelineReport:N=>{n=N},setLedgerReport:N=>{s=N},getActiveView:()=>o,getFilterState:()=>I,getArchivedSectionExpanded:()=>p,getTimelineIncludeArchived:()=>f,getTimelineRangePreset:()=>R,getSelectedTaskId:()=>r,isWorkflowStudioMounted:()=>v,isUpdateReconnecting:()=>P,getSystemLifecycleMode:()=>k,isHibernateTrackingActive:()=>ee.isTrackingActive(),onFollowAgentRepoMeta:N=>$.setRepoMeta(N),liveEventCallbacks:{onConnectionState:N=>$.setConnectionState(N),onConnectedMeta:N=>{typeof N.latestSeq=="number"&&$.setRepoMeta({latestSeq:N.latestSeq})},onActivity:N=>$.handleActivity(N),onResyncRequired:N=>$.handleResyncRequired(N)},onRenderMainView:()=>Ae(),onRenderHeaderAndPopovers:()=>re.renderHeaderAndPopovers(),onSyncHibernateStatus:N=>{ee.syncStatus(N)},onOpenDetailSilent:N=>$e(N,!0),onRefreshWorkflowCatalog:()=>{J.refreshCatalogOnly()},onRefreshSessionLocalIfOpen:()=>{oe.refreshIfOpen(),z.refreshIfOpen(),pe.refreshIfOpen()},onRenderErrorState:(N,ne)=>Me(N,ne),onInitialConnected:()=>{j.loadInitialStatus(),ee.syncStatus(!0)}}),ke={onRefresh:()=>e.getPerformancePlans(),onSetEnabled:async N=>{let ne=await e.setPerformancePlanEnabled(N);return await de.refreshAll(!0,!0),ne},onSavePreset:async N=>{let ne=await e.savePerformancePreset(N);return await de.refreshAll(!0,!0),ne.snapshot},onDeletePreset:async N=>{let ne=await e.deletePerformancePreset(N);return await de.refreshAll(!0,!0),ne},onApplyPreset:async(N,ne)=>{let ve=await e.applyPerformancePreset(N,ne);return await de.refreshAll(!0,!0),ee.syncStatus(!0),ve},onSaveRule:async N=>{let ne=await e.savePerformanceRule(N);return await de.refreshAll(!0,!0),ne.snapshot},onDeleteRule:async N=>{let ne=await e.deletePerformanceRule(N);return await de.refreshAll(!0,!0),ne},onToggleRule:async(N,ne)=>{let ve=await e.togglePerformanceRule(N,ne);return await de.refreshAll(!0,!0),ve.snapshot},onApplyTemplate:async N=>{let ne=await e.applyPerformanceTemplate(N);return await de.refreshAll(!0,!0),ne},onConfirm:(N,ne,ve="确定",ge=!1)=>Fe(ne,N,ve,ge),onShowToast:N=>A(N)};async function Se(){Re("perfPlanModal");try{t?.performancePlan&&pt(t.performancePlan,ke);let N=await e.getPerformancePlans();pt(N,ke)}catch(N){A(`加载性能计划失败：${N.message}`)}}function he(){if(!t||!t.snapshot){A("请先添加或选择一个 Git 仓库");return}let N=document.getElementById("fastForwardTargetHint");N&&(N.textContent=`目标仓库：${t.snapshot.repositoryName} · 本地分支：${t.snapshot.baseBranch}`),document.getElementById("fastForwardCleanUntracked").checked=!1,Re("fastForwardModal")}async function Be(){try{if(!Ze(t)){A("请先添加或选择一个 Git 仓库");return}o!=="board"&&(o="board"),p?Ae():(p=!0,await de.refreshAll(!1,!0)),window.requestAnimationFrame(()=>{ui(B,"archived")})}catch(N){A(`跳转归档区失败：${N.message}`)}}function Me(N,ne){if(t){A(`${N}：${ne}`);return}Tn(B),B.className="tree-page",B.innerHTML=`
      <div style="padding:36px 18px;text-align:center;color:var(--text-muted);">
        <div style="font-size:14px;font-weight:600;color:var(--err);margin-bottom:8px;">${a(N)}</div>
        <div style="font-size:12px;margin-bottom:14px;white-space:pre-wrap;word-break:break-word;">${a(ne)}</div>
        <button id="retryBootBtn" class="btn btn-primary">立即重试</button>
      </div>
    `;let ve=document.getElementById("retryBootBtn");ve&&(ve.onclick=()=>{de.refreshAll(!1,!0)})}function Ae(){if(t){if(re.renderHeaderAndPopovers(),o==="workflows"){C.classList.add("hidden"),Tn(B);let N=l;l=null,v?(J.updateBoardState(t),N&&J.openRef(N)):(v=!0,J.mount(B,t,N)),rn();return}if(v&&(J.unmount(),v=!1),!Ze(t)){C.classList.add("hidden"),Tn(B),Uo(B,t,e,{onRepositoryChanged:async()=>{q(),await de.refreshAll(!1,!0)},onUserConfigUpdated:async()=>{await de.refreshAll(!1,!0)},onOpenWorkflowLibrary:()=>{ae()},onOpenSessionLocal:()=>{oe.open()}});return}o==="board"?pi(B,t,{archivedSectionExpanded:p,collapsedTaskIds:c,selectedTaskIds:m},{onSelectTask:N=>{$e(N,!1)},onToggleTaskSelection:(N,ne,ve,ge)=>{if(ve&&g!==null&&ge.length>0){let Le=ge.indexOf(g),_e=ge.indexOf(N);if(Le>=0&&_e>=0){let ot=Math.min(Le,_e),jt=Math.max(Le,_e);for(let mt=ot;mt<=jt;mt++)ne?m.add(ge[mt]):m.delete(ge[mt])}else ne?m.add(N):m.delete(N)}else ne?m.add(N):m.delete(N);g=N,Ae()},onToggleSectionSelection:(N,ne)=>{for(let ve of N)ne?m.add(ve):m.delete(ve);Ae()},onOpenTaskFolder:N=>{(async()=>{try{let ne=await e.openTaskStorageFolder(N);A(ne.message||`已打开工单 #${N} 文件空间`)}catch(ne){A(`打开文件空间失败：${ne.message}`)}})()},onForceWake:N=>{(async()=>{try{await e.forceWake(N,"用户从看板卡片点击强制唤醒"),A(`工单 #${N} 已强制唤醒`),await de.refreshAll(!1,!0)}catch(ne){A(`强制唤醒失败：${ne.message}`)}})()},onApprovePlan:N=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ve=>ve.id===N);try{await e.approvePlan(N,!0,{expectedRevision:ne?.revision,expectedPlanSha256:ne?.currentPlanSha256??void 0}),A(`工单 #${N} 已批准并开工`),await de.refreshAll(!1,!0)}catch(ve){await gt(ve,{actionLabel:`批准工单 #${N} 方案`,onRefresh:()=>de.refreshAll(!1,!0)})||A(`批准失败：${ve.message}`)}})()},onCompleteManualTask:N=>{(async()=>{let ne=t?.snapshot?.tasks?.find(ge=>ge.id===N);if(await Fe(`确认人工参与工单 #${N}${ne?`《${ne.title}》`:""}已完成并解锁下游依赖工单吗？（如需填写处理备注或拉起 AI 协助会话，请点“取消”后点击卡片进入详情页）`,"确认完成人工工单","确认完成"))try{await e.completeTask(N,"人工确认完成"),A(`人工参与工单 #${N} 已确认完成`),await de.refreshAll(!1,!0)}catch(ge){A(`标记完成失败：${ge.message}`)}})()},onRetryTask:N=>{(async()=>{try{await e.retryTask(N),A(`工单 #${N} 已重新激活`),await de.refreshAll(!1,!0)}catch(ne){A(`重新激活失败：${ne.message}`)}})()},onStartTaskNow:N=>{(async()=>{try{await e.startTaskNow(N),A(`工单 #${N} 已手动开始执行`),await de.refreshAll(!1,!0)}catch(ne){A(`手动开始执行失败：${ne.message}`)}})()},onArchiveTask:(N,ne)=>{(async()=>{try{let ve=await e.archiveTask(N,ne);A(ve.message||(ne?`工单 #${N} 已归档`:`工单 #${N} 已取消归档`)),ne&&r===N&&u(),await de.refreshAll(!1,!0)}catch(ve){A(`归档操作失败：${ve.message}`)}})()},onBulkArchiveDone:N=>{N.length&&(async()=>{A(`正在归档 ${N.length} 条已完成工单...`);try{let ne=await e.archiveTasksBatch(N,!0);r!==null&&N.includes(r)&&u(),A(ne.message||`已归档 ${ne.archivedTaskCount??N.length} 条已完成工单`),await de.refreshAll(!1,!0)}catch(ne){A(`批量归档失败：${ne.message}`)}})()},onToggleTreeNode:N=>{c.has(N)?c.delete(N):c.add(N),Ae()},onSetTreeCollapsedAll:(N,ne)=>{for(let ve of N)ne?c.add(ve):c.delete(ve);Ae()},onToggleArchivedSection:()=>{p=!p,de.refreshAll(!1,!0)}}):(Tn(B),n?hi(B,n,t.snapshot.tags||[],{onSelectTask:N=>{$e(N,!1)},includeArchived:f,onToggleIncludeArchived:()=>{f=!f,de.refreshAll(!1,!0)},rangePreset:I.timePreset!=="all"?I.timePreset==="custom"?"custom":I.timePreset:R,onChangeRangePreset:N=>{R=N,I.timePreset!=="all"&&(I.timePreset="all",re.hideCustomTimeWrap()),de.refreshAll(!1,!0)},ledgerReport:s}):(B.className="tree-page",B.innerHTML='<div class="empty-col" style="padding:32px;">正在加载时间与并行度分析...</div>')),rn(),O.refresh(t),U.refresh(t),b.refresh(t),M.refresh(t),X.refresh(t)}}function Ue(N,ne){if(W.delete(N),W.set(N,ne),W.size>40){let ve=W.keys().next().value;ve!==void 0&&W.delete(ve)}}function Ce(N){let ne=t?.snapshot;if(!ne)return null;let ve=ne.tasks||[],ge=ve.find(Ie=>Ie.id===N);if(!ge)return null;let Le=new Map(ve.map(Ie=>[Ie.id,Ie])),_e=new Map((ne.tags||[]).map(Ie=>[Ie.id,Ie])),ot=ge.parentTaskId?Le.get(ge.parentTaskId)??null:null,jt=ve.filter(Ie=>Ie.parentTaskId===N),mt=ve.filter(Ie=>(Ie.dependencyIds||[]).includes(N)),Jn=(ge.dependencyIds||[]).map(Ie=>Le.get(Ie)).filter(Ie=>!!Ie).map(Ie=>({taskId:Ie.id,title:Ie.title,status:Ie.status,mergedCommitHash:Ie.mergedCommitHash??null})),ye=(ge.tagIds||[]).map(Ie=>_e.get(Ie)).filter(Ie=>!!Ie),me=t?.testQueue,He=[...me?.running||[],...me?.queued||[],...me?.recentCompleted||[]].find(Ie=>Ie.taskId===N)??null;return{detail:{task:ge,parentTask:ot,subtasks:jt,subtaskProgress:ne.subtaskProgressByTaskId?.[String(N)]??null,tags:ye,prerequisites:Jn,dependents:mt,events:[],stageSpans:[],messages:[],attachments:[],workspaceFiles:[],unreadMessageCount:ne.unreadMessageCounts?.[String(N)]??0},sessionOpenHint:"",liveSessionState:null,waiterConnected:(t?.connectedWaiterTaskIds||[]).includes(N),collabWaiterConnected:(t?.connectedCollabWaiterTaskIds||[]).includes(N),mergeWaiterConnected:(t?.connectedMergeWaiterTaskIds||[]).includes(N),pendingMergeRetry:(t?.pendingMergeRetryTaskIds||[]).includes(N),isStaleSession:(ne.staleSessionTaskIds||[]).includes(N),sessionActivity:ne.sessionActivities?.[String(N)]??null,latestTestRun:He}}function Ve(N){if(!N?.detail?.task)throw new Error("工单详情数据不完整");let ne=new Map((t?.snapshot?.tasks||[]).map(Le=>[Le.id,Le])),ve=t?.mergeQueue?.active??null,ge=t?.mergeQueue?.queued?.find(Le=>Le.taskId===N.detail.task.id);vo(N,e,{onRefresh:()=>de.refreshAll(!0,!0),onSelectTask:Le=>{$e(Le,!1)},onEditTask:(Le,_e)=>{t&&O.openEdit(t,Le,_e)},onCreateSubtask:Le=>{t&&O.openCreate(t,Le)},onOpenDocument:Le=>{S.openDocument(Le)},onOpenTaskLogs:Le=>{_.openLiveLogs(Le)},onOpenTestLogFile:Le=>{let _e=Le.startsWith("run-")?`${Le}.log`:`run-${Le}.log`;_.openLogFile("test",_e)},onCloseDrawer:u},{schedules:t?.snapshot?.scheduledTasks||[],allTasksById:ne,activeMerge:ve,mergeQueueEntry:ge,hibernateActive:!!t?.snapshot?.hibernateActive,adapters:t?.adapters||[]}),rn()}async function $e(N,ne){if(ne){let ge=document.getElementById("detailDrawer");if(!ge||ge.classList.contains("hidden"))return}let ve=++T;if(r=N,!ne){let ge=W.get(N),Le=!1;if(ge)try{Ve(ge),Le=!0}catch{W.delete(N)}if(!Le)try{let _e=Ce(N);if(_e){Ve(_e);let ot=document.getElementById("detailSlotEvents");ot&&(ot.innerHTML='<div class="text-muted" style="font-size:11.5px;padding:6px 0;">正在同步完整时间线、消息与附件...</div>')}}catch{}}try{let ge=await e.getTask(N);if(ve!==T||r!==N)return;if(!ge?.detail?.task)throw new Error("服务端返回的工单详情格式异常");Ve(ge),Ue(N,ge)}catch(ge){if(P||k!=="normal")return;!ne&&ve===T&&r===N&&A(`读取详情失败：${ge.message}`)}}h.onclick=()=>{de.refreshAll(!1,!0)},H.onclick=()=>{re.closeAllPopovers(),Ze(t)&&O.openCreate(t,null)},K.onclick=()=>{re.closeAllPopovers(),oe.open()},x.onclick=()=>{re.closeAllPopovers(),z.open()},w.onclick=()=>{re.closeAllPopovers(),pe.open()},F.onclick=()=>{re.closeAllPopovers(),Be()},document.getElementById("menuWorkflowLibraryBtn").onclick=()=>{re.closeAllPopovers(),ae()},document.getElementById("menuBrickDraftBtn").onclick=()=>{re.closeAllPopovers(),pe.open()},document.getElementById("menuDelegationsBtn").onclick=()=>{re.closeAllPopovers(),z.open()},document.getElementById("menuSessionWorkflowsBtn").onclick=()=>{re.closeAllPopovers(),oe.open()},document.getElementById("menuRepoMgrBtn").onclick=()=>{re.closeAllPopovers(),d.open(t,"repos")},document.getElementById("menuPerfPlanBtn").onclick=()=>{re.closeAllPopovers(),Se()},document.getElementById("menuTestProfilerBtn").onclick=()=>{re.closeAllPopovers(),Ze(t)?Z.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuExtensionsBtn").onclick=()=>{re.closeAllPopovers(),se.open(t)},document.getElementById("menuFastForwardMainBtn").onclick=()=>{re.closeAllPopovers(),he()},document.getElementById("menuScheduleBtn").onclick=()=>{re.closeAllPopovers(),Ze(t)?X.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuTagBtn").onclick=()=>{re.closeAllPopovers(),Ze(t)?b.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuMaintBtn").onclick=()=>{re.closeAllPopovers(),Ze(t)?M.open(t):A("请先添加或选择一个 Git 仓库")},document.getElementById("menuLogsBtn").onclick=()=>{re.closeAllPopovers(),_.openLiveLogs()},document.getElementById("menuUpdateBtn").onclick=()=>{re.closeAllPopovers(),j.open()},document.getElementById("menuSystemBtn").onclick=()=>{re.closeAllPopovers(),te.open()},document.getElementById("menuAttachBtn").onclick=()=>{if(re.closeAllPopovers(),!Ze(t)){A("请先添加或选择一个 Git 仓库");return}Re("attachModal",{focusSelector:"#inAttachSessionId"})},document.getElementById("closeAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("cancelAttachBtn").onclick=()=>xe("attachModal"),document.getElementById("closePerfPlanModalBtn").onclick=()=>xe("perfPlanModal"),document.getElementById("closeFastForwardModalBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("cancelFastForwardBtn").onclick=()=>xe("fastForwardModal"),document.getElementById("confirmFastForwardBtn").onclick=()=>{let N=document.getElementById("confirmFastForwardBtn"),ne=document.getElementById("fastForwardCleanUntracked").checked;N.disabled=!0,N.textContent="正在快进...",e.fastForwardMain(ne).then(ve=>(xe("fastForwardModal"),A(ve.message||"本地 main 已快进至远端"),de.refreshAll(!1,!0))).catch(ve=>{A(`快进本地 main 失败：${ve.message}`)}).finally(()=>{N.disabled=!1,N.textContent="确认快进本地 main"})},document.getElementById("closeDetailBtn").onclick=()=>{Xn("detailDrawer","button")};let Ee=N=>{o!==N&&(o=N,fn(N,N==="workflows"?J.getSelectedRef():null),Ae(),N==="timeline"&&de.refreshAll(!1,!0))};document.getElementById("viewBoardBtn").onclick=()=>Ee("board"),document.getElementById("viewTimelineBtn").onclick=()=>Ee("timeline"),document.getElementById("viewWorkflowsBtn").onclick=()=>Ee("workflows"),de.bindHashChange({onOpenWorkflowStudio:N=>ae(N),onSwitchView:N=>Ee(N)}),document.getElementById("attachForm").addEventListener("submit",N=>{N.preventDefault(),(async()=>{try{let ne=await e.attachSession({sessionId:document.getElementById("inAttachSessionId").value.trim(),title:document.getElementById("inAttachTitle").value.trim()||void 0,description:document.getElementById("inAttachDesc").value.trim(),autoCompleteOnIdlePush:document.getElementById("inAttachAutoComplete").checked});document.getElementById("attachForm").reset(),document.getElementById("inAttachAutoComplete").checked=!0,xe("attachModal"),A(`已绑定现有会话为工单 #${ne.id}`),await de.refreshAll(!1,!0)}catch(ne){A(`绑定失败：${ne.message}`)}})()}),window.addEventListener("keydown",N=>{if(N.key==="Escape"){re.closeAllPopovers(),Pn()===null&&m.size>0&&(m.clear(),g=null,Ae());return}if(Pn()!==null)return;let ne=N.target?.tagName;ne==="INPUT"||ne==="TEXTAREA"||ne==="SELECT"||N.ctrlKey||N.metaKey||N.altKey||(N.key==="/"?o!=="workflows"&&(N.preventDefault(),re.focusSearch()):N.key==="1"?Ee("board"):N.key==="2"?Ee("timeline"):N.key==="3"&&Ee("workflows"))}),window.addEventListener("error",N=>{Me("看板脚本运行异常",N.message||"未知脚本错误")}),window.addEventListener("unhandledrejection",N=>{if(P||k!=="normal")return;let ne=N.reason instanceof Error?N.reason.message:String(N.reason??"未知异步错误");Me("看板异步请求异常",ne)}),de.connectAndStart()}function Fi(e,t,n){let s=new Error(e);if(typeof n=="number"&&(s.status=n),!t)return s;let r=t.details&&typeof t.details=="object"?t.details:void 0;typeof t.code=="string"&&t.code.trim()&&(s.code=t.code.trim()),typeof t.actualSourceSha256=="string"&&t.actualSourceSha256.trim()&&(s.actualSourceSha256=t.actualSourceSha256.trim()),typeof t.taskId=="number"?s.taskId=t.taskId:typeof r?.taskId=="number"&&(s.taskId=r.taskId),typeof t.expectedRevision=="number"?s.expectedRevision=t.expectedRevision:typeof r?.expectedRevision=="number"&&(s.expectedRevision=r.expectedRevision),typeof t.currentRevision=="number"?s.currentRevision=t.currentRevision:typeof r?.currentRevision=="number"&&(s.currentRevision=r.currentRevision),typeof t.lastReason=="string"&&(s.lastReason=t.lastReason),typeof t.retryable=="boolean"?s.retryable=t.retryable:typeof r?.retryable=="boolean"&&(s.retryable=r.retryable),typeof t.checkpointId=="string"?s.checkpointId=t.checkpointId:typeof r?.checkpointId=="string"&&(s.checkpointId=r.checkpointId),typeof t.expectedFingerprint=="string"?s.expectedFingerprint=t.expectedFingerprint:typeof r?.expectedFingerprint=="string"&&(s.expectedFingerprint=r.expectedFingerprint),typeof t.currentFingerprint=="string"?s.currentFingerprint=t.currentFingerprint:typeof r?.currentFingerprint=="string"&&(s.currentFingerprint=r.currentFingerprint);let i=Array.isArray(t.divergedFiles)?t.divergedFiles:Array.isArray(r?.divergedFiles)?r.divergedFiles:void 0;return i&&(s.divergedFiles=i.map(String)),r&&(s.details=r),s}function tt(e){let t=new URLSearchParams;for(let[s,r]of Object.entries(e))r==null||r===""||(Array.isArray(r)?r.length>0&&t.set(s,r.join(",")):t.set(s,String(r)));let n=t.toString();return n?`?${n}`:""}var bs="X-AgentBoard-Ui-Token",Et=null,ys=null;function ql(e){let t=(e||"GET").toUpperCase();return t!=="GET"&&t!=="HEAD"&&t!=="OPTIONS"}async function Ul(){return Et||(ys||(ys=(async()=>{try{let e=await fetch("/api/ui/session",{method:"GET",credentials:"same-origin"}),t=e.headers.get(bs);if(t)return Et=t,Et;if(e.ok){let n=await e.json();if(typeof n.uiToken=="string"&&n.uiToken)return Et=n.uiToken,Et}}catch{}finally{ys=null}return Et})()),ys)}async function ce(e,t={}){ql(t.method)&&!Et&&await Ul();let n=new Headers(t.headers);n.has("Content-Type")||n.set("Content-Type","application/json"),Et&&!n.has(bs)&&n.set(bs,Et);let s=await fetch(e,{...t,credentials:t.credentials??"same-origin",headers:n}),r=s.headers.get(bs);r&&(Et=r);let i=await s.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw s.ok?new Error("服务端返回了非 JSON 响应"):new Error(`请求失败（HTTP ${s.status}）`)}if(!s.ok){let l=typeof o.error=="string"&&o.error||`请求失败（HTTP ${s.status}）`;throw Fi(l,o,s.status)}return o}var ws=class{mode="web";eventSource=null;sseReconnectTimer;liveChangeHandler=null;liveCallbacks=null;lastEventSeq=null;hasConnectedOnce=!1;autoSyncStopped=!1;setLiveEventCallbacks(t){this.liveCallbacks=t}reconnectLiveStream(){this.autoSyncStopped&&(this.autoSyncStopped=!1),this.openSse()}openSse(){if(this.autoSyncStopped||!this.liveChangeHandler)return;this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.(this.hasConnectedOnce?"Reconnecting":"Connecting");let t=this.lastEventSeq!==null&&this.lastEventSeq>0?`/api/events?since=${encodeURIComponent(String(this.lastEventSeq))}`:"/api/events",n=new EventSource(t);this.eventSource=n,n.addEventListener("connected",s=>{this.hasConnectedOnce=!0,this.liveCallbacks?.onConnectionState?.("Connected");try{let r=JSON.parse(s.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>0&&(this.lastEventSeq===null||r.latestSeq>this.lastEventSeq)&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onConnectedMeta?.(r)}catch{}}),n.addEventListener("board_activity",s=>{if(!this.autoSyncStopped)try{let r=s,i=JSON.parse(r.data||"{}"),o=typeof i.seq=="number"?i.seq:Number(r.lastEventId||0);if(Number.isFinite(o)&&o>0){if(this.lastEventSeq!==null&&o<=this.lastEventSeq)return;this.lastEventSeq=o,i.seq=o}this.liveCallbacks?.onActivity?.(i)}catch{}}),n.addEventListener("resync_required",s=>{if(!this.autoSyncStopped){try{let r=JSON.parse(s.data||"{}");typeof r.latestSeq=="number"&&r.latestSeq>=0&&(this.lastEventSeq=r.latestSeq),this.liveCallbacks?.onResyncRequired?.(r)}catch{this.liveCallbacks?.onResyncRequired?.({reason:"cursor_out_of_range"})}this.liveChangeHandler?.()}}),n.addEventListener("board_changed",()=>{this.autoSyncStopped||this.liveChangeHandler?.()}),n.onerror=()=>{n.close(),this.eventSource===n&&(this.eventSource=null),this.autoSyncStopped?this.liveCallbacks?.onConnectionState?.("Disconnected"):(this.liveCallbacks?.onConnectionState?.("Reconnecting"),this.sseReconnectTimer=window.setTimeout(()=>this.openSse(),3e3))}}async connect(t,n){this.liveChangeHandler=n,this.autoSyncStopped=!1,this.openSse()}stopAutoSync(){this.autoSyncStopped=!0,this.sseReconnectTimer!==void 0&&(window.clearTimeout(this.sseReconnectTimer),this.sseReconnectTimer=void 0),this.eventSource&&(this.eventSource.close(),this.eventSource=null),this.liveCallbacks?.onConnectionState?.("Disconnected")}resumeAutoSync(){this.autoSyncStopped=!1,this.openSse()}getSnapshot(t){return ce(`/api/board${tt(t)}`)}listArchivedTasks(t){return ce(`/api/tasks/archived${tt(t)}`)}getTask(t){return ce(`/api/tasks/${t}`)}createTask(t){return ce("/api/tasks",{method:"POST",body:JSON.stringify(t)})}updateTask(t,n){return ce(`/api/tasks/${t}`,{method:"PUT",body:JSON.stringify(n)})}batchUpdateTasks(t){return ce("/api/tasks/batch-update",{method:"POST",body:JSON.stringify(t)})}attachSession(t){return ce("/api/tasks/attach-session",{method:"POST",body:JSON.stringify(t)})}publishTask(t){return ce(`/api/tasks/${t}/publish`,{method:"POST"})}switchToNewSession(t){return ce(`/api/tasks/${t}/switch-new-session`,{method:"POST"})}approvePlan(t,n,s){let r={launchNewSession:n};return s?.expectedRevision!==void 0&&(r.expectedRevision=s.expectedRevision),s?.expectedPlanSha256&&(r.expectedPlanSha256=s.expectedPlanSha256),ce(`/api/tasks/${t}/approve-plan`,{method:"POST",body:JSON.stringify(r)})}getTaskGovernance(t){return ce(`/api/tasks/${t}/governance`)}approveExpandScope(t,n){return ce(`/api/tasks/${t}/governance/expand-scope`,{method:"POST",body:JSON.stringify(n)})}listCheckpoints(t){return ce(`/api/tasks/${t}/checkpoints`)}saveCheckpoint(t,n){return ce(`/api/tasks/${t}/checkpoints`,{method:"POST",body:JSON.stringify(n?{label:n}:{})})}rollbackCheckpoint(t,n,s=!1){return ce(`/api/tasks/${t}/checkpoints/rollback`,{method:"POST",body:JSON.stringify({checkpointId:n,...s?{force:!0}:{}})})}submitForMerge(t,n,s=!1,r){return ce(`/api/tasks/${t}/submit-merge`,{method:"POST",body:JSON.stringify({completionSummary:n,acknowledgeMessages:s,...r?.skipTestCheck!==void 0?{skipTestCheck:r.skipTestCheck}:{},...r?.selfReviewSummary!==void 0?{selfReviewSummary:r.selfReviewSummary}:{},...r?.reviewFindings!==void 0?{reviewFindings:r.reviewFindings}:{},...r?.walkthroughDocPath!==void 0?{walkthroughDocPath:r.walkthroughDocPath}:{},...r?.walkthroughContent!==void 0?{walkthroughContent:r.walkthroughContent}:{},...r?.unresolved!==void 0?{unresolved:r.unresolved}:{}})})}completeTask(t,n,s){return ce(`/api/tasks/${t}/complete`,{method:"POST",body:JSON.stringify({completionSummary:n,commitHash:s?.trim()||void 0})})}launchAssistSession(t,n){return ce(`/api/tasks/${t}/launch-assist-session`,{method:"POST",body:JSON.stringify({instruction:n?.instruction?.trim()||void 0,adapterName:n?.adapterName?.trim()||void 0,model:n?.model?.trim()||void 0})})}recordParentAudit(t,n){return ce(`/api/tasks/${t}/governance/parent-audit`,{method:"POST",body:JSON.stringify(n)})}retryTask(t,n){return ce(`/api/tasks/${t}/retry`,{method:"POST",body:JSON.stringify(n?{retryMode:n}:{})})}reopenTask(t,n){return ce(`/api/tasks/${t}/reopen`,{method:"POST",body:JSON.stringify(n)})}startTaskNow(t){return ce(`/api/tasks/${t}/start-now`,{method:"POST"})}requeueTask(t,n){return ce(`/api/tasks/${t}/requeue`,{method:"POST",body:JSON.stringify({reason:n})})}archiveTask(t,n,s=!1){return ce(`/api/tasks/${t}/archive`,{method:"POST",body:JSON.stringify({archived:n,includeSubtasks:s})})}archiveTasksBatch(t,n){return ce("/api/tasks/archive-batch",{method:"POST",body:JSON.stringify({taskIds:t,archived:n})})}cancelTask(t,n,s,r){return ce(`/api/tasks/${t}/cancel`,{method:"POST",body:JSON.stringify({cascadePolicy:n,cleanupWorktree:s,...r?{reason:r}:{}})})}listWorkflows(t={}){return ce(`/api/workflows${tt(t)}`)}getWorkflow(t){return ce(`/api/workflows/item${tt({ref:t})}`)}parseWorkflow(t){return ce("/api/workflows/parse",{method:"POST",body:JSON.stringify(t)})}serializeWorkflow(t){return ce("/api/workflows/serialize",{method:"POST",body:JSON.stringify(t)})}validateWorkflow(t){return ce("/api/workflows/validate",{method:"POST",body:JSON.stringify(typeof t=="string"?{workflowId:t}:t)})}previewWorkflowGraph(t){return ce("/api/workflows/preview-graph",{method:"POST",body:JSON.stringify(t)})}saveWorkflow(t){return ce("/api/workflows/save",{method:"POST",body:JSON.stringify(t)})}deleteWorkflow(t,n){return ce(`/api/workflows/item${tt({ref:t,layer:n})}`,{method:"DELETE"})}listSkills(t={}){return ce(`/api/skills${tt(t)}`)}getWorkflowSchema(){return ce("/api/workflows/schema")}getWorkflowAnalytics(t={}){return ce(`/api/workflows/analytics${tt({workflowId:t.workflowId,runId:t.runId,includeRounds:t.includeRounds!==void 0?String(t.includeRounds):void 0,limit:t.limit,carrier:t.carrier})}`)}listBricks(t={}){return ce(`/api/workflows/bricks${tt(t)}`)}getBrick(t){return ce(`/api/workflows/bricks/item${tt({ref:t})}`)}listDrafts(t={}){return ce(`/api/workflows/drafts${tt(t)}`)}getDraft(t){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}`)}approveDraftForTrial(t,n){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}/approve-trial`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}promoteDraft(t,n){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}/promote`,{method:"POST",body:JSON.stringify({expectedContentSha256:n.expectedContentSha256,targetLayer:n.targetLayer??"repo",approvedBy:n.approvedBy??"user",approvalSource:"user:http_api"})})}rejectDraft(t,n){return ce(`/api/workflows/drafts/${encodeURIComponent(t)}/reject`,{method:"POST",body:JSON.stringify({rejectedBy:n?.rejectedBy??"user",approvalSource:"user:http_api"})})}listDelegations(t={}){return ce(`/api/workflows/delegations${tt(t)}`)}getDelegation(t){return ce(`/api/workflows/delegations/${encodeURIComponent(t)}`)}cancelDelegation(t,n){return ce(`/api/workflows/delegations/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}listWorkflowRuns(t={}){return ce(`/api/workflows/runs${tt({carrier:t.carrier??"session_local",activeOnly:t.activeOnly,limit:t.limit})}`)}startSessionLocalWorkflow(t){return ce("/api/workflows/runs",{method:"POST",body:JSON.stringify(t)})}cancelSessionLocalWorkflow(t,n){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/cancel`,{method:"POST",body:JSON.stringify(n?{reason:n}:{})})}getWorkflowRun(t){return ce(`/api/workflows/runs/${encodeURIComponent(t)}`)}getWorkflowApproval(t){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/approval`)}resolveWorkflowApproval(t,n){return ce(`/api/workflows/runs/${encodeURIComponent(t)}/approval`,{method:"POST",body:JSON.stringify(n)})}forceWake(t,n){return ce(`/api/tasks/${t}/force-wake`,{method:"POST",body:JSON.stringify({reason:n})})}getTimeline(t){return ce(`/api/analytics/timeline${tt(t)}`)}getLedgerAnalytics(t={}){return ce(`/api/analytics/ledger${tt(t)}`)}inspectCommits(t){return ce(`/api/tasks/${t}/commits`)}sendMessage(t,n,s,r){return ce(`/api/tasks/${t}/messages`,{method:"POST",body:JSON.stringify({senderRole:"User",kind:s,content:n,attachmentIds:r&&r.length>0?r:[]})})}ackMessages(t){return ce(`/api/tasks/${t}/messages/ack`,{method:"POST",body:"{}"})}listSteeringNotes(t,n=!1){return ce(`/api/tasks/${t}/steering${n?"?pendingOnly=true":""}`)}steerTask(t,n){return ce(`/api/tasks/${t}/steer`,{method:"POST",body:JSON.stringify(n)})}async uploadAttachment(t,n){let s=new FormData;s.append("file",t,t.name||"attachment"),n?.taskId!==void 0&&s.append("taskId",String(n.taskId)),n?.caption&&s.append("caption",n.caption),n?.relativePath&&s.append("relativePath",n.relativePath),n?.overwrite&&s.append("overwrite","true");let r=await fetch("/api/attachments",{method:"POST",body:s}),i=await r.text(),o={};if(i)try{o=JSON.parse(i)}catch{throw r.ok?new Error("上传附件返回了非 JSON 响应"):new Error(`上传附件失败（HTTP ${r.status}）`)}if(!r.ok)throw new Error(typeof o.error=="string"&&o.error||`上传附件失败（HTTP ${r.status}）`);return o}deleteAttachment(t){return ce(`/api/attachments/${encodeURIComponent(t)}`,{method:"DELETE"})}getCachedAttachmentPreviewUrl(t){return t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`}async getAttachmentPreviewUrl(t){return this.getCachedAttachmentPreviewUrl(t)||`/api/attachments/${encodeURIComponent(t.id)}`}async downloadAttachment(t){let n=t.downloadUrl||`/api/attachments/${encodeURIComponent(t.id)}`,s=document.createElement("a");s.href=`${n}?download=1`,s.download=t.fileName||"attachment",s.rel="noopener",document.body.appendChild(s),s.click(),s.remove()}encodeTaskFileUrl(t,n){let s=n.replace(/\\/g,"/").split("/").map(r=>encodeURIComponent(r)).join("/");return`/api/tasks/${t}/files/${s}`}listTaskFiles(t){return ce(`/api/tasks/${t}/files`)}openTaskStorageFolder(t){return ce(`/api/tasks/${t}/files/open-folder`,{method:"POST"})}readTaskTextFile(t,n){return ce(`${this.encodeTaskFileUrl(t,n)}?asText=true`)}writeTaskTextFile(t,n,s){return ce(this.encodeTaskFileUrl(t,n),{method:"PUT",body:JSON.stringify(s)})}deleteTaskFile(t,n){return ce(this.encodeTaskFileUrl(t,n),{method:"DELETE"})}async getTaskFileUrl(t,n){return this.encodeTaskFileUrl(t,n)}async downloadTaskFile(t,n,s){let r=this.encodeTaskFileUrl(t,n),i=document.createElement("a");i.href=`${r}?download=1`,i.download=s||n.split("/").pop()||"file",i.rel="noopener",document.body.appendChild(i),i.click(),i.remove()}queryLogs(t={}){return ce(`/api/logs${tt(t)}`)}listLogFiles(t="all"){return ce(`/api/logs/files${tt({kind:t})}`)}readLogFileTail(t,n,s=400){return ce(`/api/logs/files/content${tt({kind:t,file:n,tailLines:s})}`)}createTag(t){return ce("/api/tags",{method:"POST",body:JSON.stringify(t)})}updateTag(t,n){return ce(`/api/tags/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteTag(t,n){return ce(`/api/tags/${t}?policy=${encodeURIComponent(n)}`,{method:"DELETE"})}seedDefaultTags(){return ce("/api/tags/seed-defaults",{method:"POST"})}saveModel(t,n,s,r){return ce("/api/models",{method:"POST",body:JSON.stringify({adapterName:t,modelId:n,displayName:s,description:r})})}deleteModel(t,n){return ce(`/api/models/${encodeURIComponent(t)}/${encodeURIComponent(n)}`,{method:"DELETE"})}updateRuntime(t,n,s,r,i,o){return ce("/api/runtime",{method:"PUT",body:JSON.stringify({dispatchPaused:t,maxConcurrency:n,maxConcurrentTestRuns:s,testMaxCpuCores:r,clearMergeLock:i,queuesPaused:o})})}async listOrphanWorktrees(){let t=await ce("/api/maintenance/worktrees");return Array.isArray(t)?t:[]}cleanupOrphanWorktrees(t,n){return ce("/api/maintenance/worktrees/cleanup",{method:"POST",body:JSON.stringify({worktreePaths:t,deleteBranches:n})})}fastForwardMain(t){return ce("/api/maintenance/fast-forward-main",{method:"POST",body:JSON.stringify({cleanUntracked:t})})}getPerformancePlans(){return ce("/api/performance-plans")}setPerformancePlanEnabled(t){return ce("/api/performance-plans/enabled",{method:"PUT",body:JSON.stringify({enabled:t})})}savePerformancePreset(t){return ce("/api/performance-plans/presets",{method:"POST",body:JSON.stringify(t)})}deletePerformancePreset(t){return ce(`/api/performance-plans/presets/${encodeURIComponent(t)}`,{method:"DELETE"})}applyPerformancePreset(t,n=!1){return ce(`/api/performance-plans/presets/${encodeURIComponent(t)}/apply`,{method:"POST",body:JSON.stringify({notify:n})})}savePerformanceRule(t){return ce("/api/performance-plans/rules",{method:"POST",body:JSON.stringify(t)})}deletePerformanceRule(t){return ce(`/api/performance-plans/rules/${encodeURIComponent(t)}`,{method:"DELETE"})}togglePerformanceRule(t,n){return ce(`/api/performance-plans/rules/${encodeURIComponent(t)}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}applyPerformanceTemplate(t=!1){return ce("/api/performance-plans/apply-template",{method:"POST",body:JSON.stringify({replaceExisting:t})})}createSchedule(t){return ce("/api/schedules",{method:"POST",body:JSON.stringify(t)})}updateSchedule(t,n){return ce(`/api/schedules/${t}`,{method:"PUT",body:JSON.stringify(n)})}deleteSchedule(t){return ce(`/api/schedules/${t}`,{method:"DELETE"})}toggleSchedule(t,n){return ce(`/api/schedules/${t}/toggle`,{method:"POST",body:JSON.stringify({enabled:n})})}triggerScheduleNow(t){return ce(`/api/schedules/${t}/trigger`,{method:"POST"})}clearScheduleWarning(t){return ce(`/api/schedules/${t}/clear-warning`,{method:"POST"})}probeAntigravity(){return ce("/api/adapters/antigravity/probe",{method:"POST"})}connectAntigravity(t){return ce("/api/adapters/antigravity/connect",{method:"POST",body:JSON.stringify(t)})}probeAdapter(t){return ce(`/api/adapters/${encodeURIComponent(t)}/probe`,{method:"POST"})}refreshAdapterModels(t){return ce(`/api/adapters/${encodeURIComponent(t)}/models/refresh`,{method:"POST"})}listRepositories(){return ce("/api/repos")}addOrCreateRepository(t){return ce("/api/repos",{method:"POST",body:JSON.stringify(t)})}updateRepositorySettings(t,n){return ce(`/api/repos/${encodeURIComponent(t)}`,{method:"PUT",body:JSON.stringify(n)})}switchRepository(t){return ce(`/api/repos/${encodeURIComponent(t)}/activate`,{method:"POST"})}removeRepository(t,n=!1){return ce(`/api/repos/${encodeURIComponent(t)}${n?"?force=true":""}`,{method:"DELETE"})}updateUserConfig(t){return ce("/api/user-config",{method:"PUT",body:JSON.stringify(t)})}browseFileSystem(t){return ce(`/api/fs/browse${tt({path:t?.path,mode:t?.mode,includeHidden:t?.includeHidden?"true":void 0})}`)}createDirectory(t,n){return ce("/api/fs/mkdir",{method:"POST",body:JSON.stringify({parentPath:t,folderName:n})})}getUpdateStatus(){return ce("/api/update/status")}checkForUpdates(){return ce("/api/update/check",{method:"POST",body:"{}"})}applyUpdate(t=!1){return ce("/api/update/apply",{method:"POST",body:JSON.stringify({forceDuringMerge:t})})}cancelUpdate(){return ce("/api/update/cancel",{method:"POST",body:"{}"})}dismissUpdateResult(){return ce("/api/update/dismiss-result",{method:"POST",body:"{}"})}getSystemStatus(){return ce("/api/system/status")}restartSystem(){return ce("/api/system/restart",{method:"POST",body:"{}"})}shutdownSystem(){return ce("/api/system/stop",{method:"POST",body:"{}"})}getHibernateStatus(t){return ce(`/api/system/hibernate-status${tt({scope:t?.scope||"all",repoId:t?.repoId})}`)}hibernateAll(t){return ce("/api/system/hibernate",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui",drainMergeTimeoutSeconds:t?.drainMergeTimeoutSeconds})})}resumeAll(t){return ce("/api/system/resume",{method:"POST",body:JSON.stringify({scope:t?.scope||"all",repoId:t?.repoId,reason:t?.reason,triggeredBy:"web_ui"})})}getTestProfiler(t=15,n=15){return ce(`/api/tests/profiler${tt({top:t,recentRuns:n})}`)}previewSmartTest(t){return ce(`/api/tests/smart-config/preview${tt({preset:t?.preset,changedPaths:t?.changedPaths,forceFull:t?.forceFull?"true":void 0})}`)}generateSmartTest(t){return ce("/api/tests/smart-config/generate",{method:"POST",body:JSON.stringify(t||{})})}listExtensions(t=!1){return ce(`/api/extensions${tt({includeShadowed:t?"true":void 0})}`)}describeExtension(t){return ce(`/api/extensions/${encodeURIComponent(t)}`)}planExtension(t){return ce("/api/extensions/plan",{method:"POST",body:JSON.stringify(t)})}runExtension(t){return ce("/api/extensions/run",{method:"POST",body:JSON.stringify(t)})}verifyExtension(t){return ce("/api/extensions/verify",{method:"POST",body:JSON.stringify(t)})}listExtensionJobs(t){return ce(`/api/extensions/jobs${tt({extensionRef:t?.extensionRef,taskId:t?.taskId,limit:t?.limit})}`)}};Wi(new ws);})();
